// CPUキャリバーン：プレイアブル共通処理と自動戦術
// 既存機体のCPU特性と同様、プレイアブルの固有処理を再利用する。
// 以下の判断値はCPU戦術であり、Excelの性能値を変更するものではない。
import {
  getCalibarnDerivedState, tryCalibarnManualScoreUp, activateCalibarnRainbow,
  getCalibarnWitchChoices, activateCalibarnWitchStorm, activateCalibarnExtremeStorm,
  onCalibarnAfterSlotResolved, onCalibarnResolveChoice, onCalibarnActionResolved,
  onCalibarnDamaged, modifyCalibarnEvadeAttempt, onCalibarnTurnEnd
} from "./js_unit_rules_calibarn.js";
import {
  ensureCalibarnPilot, getCalibarnScore, canCalibarnRaiseScore, spendCalibarnPilot,
  markCalibarnAction, copyCalibarnAttackAttributes
} from "./js_calibarn_pilot.js";
import { createAttack } from "./js_battle_system.js";
import { isCalibarnStormStopped } from "./js_calibarn_data_storm.js";

const aliveCpu = state => state && state.hp > 0 && !state.isDefeated && !state.calibarnPilotDefeated;
function cpuEvade(state, context) {
  return context.twoVtwoAdapter?.getEvade?.(context.ownerPlayer, state) ?? Number(state.evade || 0);
}

// 時限強化・多行動・維持費のある敵ほど行動停止の価値が高い。
// 戦術用の評価点であり、機体の性能値には影響しない。
function stormPressure(unit) {
  if (!aliveCpu(unit)) return 0;
  let score = Math.max(0, Number(unit.baseActionCount || 1) - 1) * 2;
  score += Object.values(unit.stateEffects || {}).filter(effect => effect?.boost === true && Number(effect.turns || 0) > 0).length * 2;
  if (unit.aerialOrbitalNextTurn) score += 4;
  if (unit.formId === "score_six" && unit.aerialScoreSixTurns > 0) score += 2;
  if (["exia", "cpu_exia"].includes(unit.unitId) && ["trans_am", "avalanche_trans_am"].includes(unit.formId)) score += 4;
  if (["g_self", "cpu_g_self"].includes(unit.unitId) && ["perfect", "high_torque"].includes(unit.formId)) score += 3;
  return score;
}

// QTEの途中ではなく、行動権リセット直後に判断する。
export function runCpuCalibarnTurnStart(ctx, ownerPlayer) {
  if (ownerPlayer !== "B" || !["vscpu1v1", "vscpu2v2"].includes(ctx.getBattleMode?.())) return null;
  const enemyPlayer = ctx.getOpponentPlayer(ownerPlayer);
  const teamMode = ctx.isTeamBattleMode?.();
  const team = teamMode ? ctx.getTeam(ownerPlayer) : null;
  const enemyTeam = teamMode ? ctx.getTeam(enemyPlayer) : null;
  const own = (team ? [team.unit1, team.unit2] : [ctx.getPlayerState(ownerPlayer)]).filter(aliveCpu);
  const enemies = (enemyTeam ? [enemyTeam.unit1, enemyTeam.unit2] : [ctx.getPlayerState(enemyPlayer)]).filter(aliveCpu);
  const messages = [];
  for (const state of own) {
    if (state.unitId !== "cpu_calibarn" || isCalibarnStormStopped(state)) continue;
    ensureCalibarnPilot(state);
    const context = { ownerPlayer, enemyPlayer, enemyState: enemies[0], twoVtwoAdapter: ctx.twoVtwoAdapter || null };
    const score = getCalibarnScore(state);
    if (score < 9 && state.calibarnPilotHp < score * 20 + 50 && score >= 3 && team?.mode !== "unified" && state.hp >= state.maxHp * 0.35) {
      state.actionCount = 0;
      messages.push("CPUキャリバーン：パイロットHP温存のため行動放棄");
      continue;
    }
    if (canCalibarnRaiseScore(state) && state.calibarnPilotHp >= (score === 8 ? 256 : 150)) {
      const raised = tryCalibarnManualScoreUp(state, context);
      if (raised.redraw) messages.push("CPU：" + raised.message);
    }
    if (getCalibarnScore(state) !== 9 || !enemies.length) continue;
    const advantage = enemies.reduce((sum, unit) => sum + stormPressure(unit), 0) - own.filter(unit => unit !== state).reduce((sum, unit) => sum + stormPressure(unit), 0);
    const choices = getCalibarnWitchChoices(state);
    // 両方の展開を狙うが、持続ターン中の自滅は避ける。
    const next = choices.find(choice => choice.value === "slot7") || choices.find(choice => choice.value === "slot8");
    const duration = next?.value === "slot7" ? 2 : 3;
    const hp = state.calibarnPilotHp;
    if (next && hp >= 2 ** duration && (advantage >= 2 || state.calibarnPharactUsed || state.calibarnSchwarzetteUsed || state.calibarnXOwnTurn >= 3)) {
      const result = activateCalibarnWitchStorm(state, next.value, context);
      if (result.redraw) { messages.push("CPU：" + result.message); break; }
    }
    if (advantage >= 3 && hp >= 16 && Number(state.calibarnExtremeStormUsed || 0) < 3) {
      const result = activateCalibarnExtremeStorm(state, context);
      if (result.redraw) { messages.push("CPU：" + result.message); break; }
    }
  }
  return messages.join(" / ") || null;
}

export function getCpuCalibarnDerivedState(state) {
  const derived = getCalibarnDerivedState(state);
  return { ...derived, status: [...derived.status, "CPU特性：スコア上昇・休息・自動追撃・データストーム"] };
}

export function onCpuCalibarnBeforeSlot(state, slotNumber, context = {}) {
  ensureCalibarnPilot(state);
  if (!aliveCpu(state)) return { cancelSlot: true, message: "撃墜済み" };
  const messages = [];
  const originalForm = state.formId;
  const score = getCalibarnScore(state);
  // 使用権はそのターン限り。生存余力を見て使う。
  if (canCalibarnRaiseScore(state) && state.calibarnPilotHp >= (score === 8 ? 256 : 150)) {
    const result = tryCalibarnManualScoreUp(state, context);
    if (result.redraw) messages.push("CPU：" + result.message);
  }
  // Xでは2回行動による短期決戦を優先する。
  if (getCalibarnScore(state) === 9 && Number(state.calibarnRainbowTurns || 0) === 0 && cpuEvade(state, context) >= 5) {
    const result = activateCalibarnRainbow(state, context);
    if (result.redraw) messages.push("CPU：" + result.message);
  }
  return {
    redraw: messages.length > 0,
    message: messages.join(" / ") || null,
    ...(state.formId !== originalForm ? { modifySlot: slot => state.slots?.[context.slotKey || `slot${slotNumber}`] || slot } : {})
  };
}

export function onCpuCalibarnAfterSlotResolved(state, slotNumber, payload = {}, extraContext = {}) {
  const context = payload.context || { ...extraContext, ...payload };
  const result = onCalibarnAfterSlotResolved(state, slotNumber, payload) || {};
  if (!aliveCpu(state)) return result;
  const resolved = payload.resolveResult || payload;
  const score = getCalibarnScore(state);
  const messages = result.message ? [result.message] : [];
  const appendAttacks = [...(result.appendAttacks || [])];
  if (score >= 3 && score < 9 && resolved.kind === "attack") {
    const attacks = resolved.attacks || [];
    const first = attacks.find(a => a && ["melee", "shoot"].includes(a.type));
    const total = attacks.reduce((sum, a) => sum + Math.max(0, Number(a.damage || 0)), 0);
    // 回復が見込める攻撃にだけ追撃。HP100以下では使用しない。
    const cost = Math.min(100, Math.floor(state.calibarnPilotHp / 4), Math.floor(total / 2), Math.max(0, state.calibarnPilotHp - 100));
    if (first && cost >= 10) {
      spendCalibarnPilot(state, cost);
      markCalibarnAction(state);
      appendAttacks.push(...createAttack(cost, 1, copyCalibarnAttackAttributes(first)));
      messages.push(`CPU精神混濁：パイロットHP-${cost}`);
    }
  }
  if (score === 9 && resolved.kind === "attack") {
    // Xでは回避の半分を追加攻撃へ。回避0では不発。
    const count = Math.floor(cpuEvade(state, context) / 2);
    if (count > 0) {
      const link = onCalibarnResolveChoice(state, { source: "calibarn_x_gundbit_link" }, count, context);
      if (Array.isArray(link.appendAttacks)) {
        appendAttacks.push(...link.appendAttacks);
        messages.push("CPU：" + link.message);
      }
    }
  }
  return { ...result, redraw: !!result.redraw || messages.length > 0, message: messages.join(" / ") || null, appendAttacks };
}

export function onCpuCalibarnActionResolved(attacker, defender, context = {}) {
  return onCalibarnActionResolved(attacker, defender, context);
}
export function onCpuCalibarnDamaged(defender, attacker, context = {}) {
  return onCalibarnDamaged(defender, attacker, context);
}
export function modifyCpuCalibarnEvadeAttempt(defender, attacker, attack, context = {}) {
  return modifyCalibarnEvadeAttempt(defender, attacker, attack, context);
}
export function onCpuCalibarnTurnEnd(state, context = {}) {
  return onCalibarnTurnEnd(state, context);
}
