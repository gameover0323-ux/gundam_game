// CPUキャリバーン基礎戦術（未登録）
// 既存機体のCPU特性と同様、プレイアブルの固有処理を再利用する。
// 以下の判断値はCPU戦術であり、Excelの性能値を変更するものではない。
import {
  getCalibarnDerivedState, tryCalibarnManualScoreUp, activateCalibarnRainbow,
  onCalibarnAfterSlotResolved, onCalibarnResolveChoice, onCalibarnActionResolved,
  onCalibarnDamaged, modifyCalibarnEvadeAttempt, onCalibarnTurnEnd
} from "./js_unit_rules_calibarn.js";
import {
  ensureCalibarnPilot, getCalibarnScore, canCalibarnRaiseScore, spendCalibarnPilot,
  markCalibarnAction, copyCalibarnAttackAttributes
} from "./js_calibarn_pilot.js";
import { createAttack } from "./js_battle_system.js";

const aliveCpu = state => state && state.hp > 0 && !state.isDefeated && !state.calibarnPilotDefeated;
function cpuEvade(state, context) {
  return context.twoVtwoAdapter?.getEvade?.(context.ownerPlayer, state) ?? Number(state.evade || 0);
}

export function getCpuCalibarnDerivedState(state) {
  const derived = getCalibarnDerivedState(state);
  return { ...derived, status: [...derived.status, "CPU特性：スコア上昇・パイロットHP管理・自動追撃"] };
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
