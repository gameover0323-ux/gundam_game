// ステップ2: キャリバーン自身の処理。まだ index に登録しないこと。
// 全機体停止、オンライン同期、CPUは後段で接続。
import { setForm, addEvade } from "./js_unit_runtime.js";
import { createAttack } from "./js_battle_system.js";
import { deployCalibarnStorm, isCalibarnStormStopped } from "./js_calibarn_data_storm.js";
import {
  getCalibarnScore, ensureCalibarnPilot, canCalibarnRaiseScore,
  markCalibarnAction, recoverCalibarnPilot,
  spendCalibarnPilot, finishCalibarnPilotTurn, copyCalibarnAttackAttributes
} from "./js_calibarn_pilot.js";

const noChange = () => ({ redraw: false, message: null });
const allowed = (value, message = null) => ({ allowed: value, message: value ? null : message });
const handled = (message, extra = {}) => ({ handled: true, redraw: true, message, ...extra });
const alive = state => state && state.hp > 0 && !state.isDefeated && !state.calibarnPilotDefeated;

function adapterOf(context) { return context.twoVtwoAdapter || null; }
function isUnified(context) { return !!adapterOf(context)?.isUnifiedOwner?.(context.ownerPlayer); }
function getEvade(state, context) {
  return adapterOf(context)?.getEvade?.(context.ownerPlayer, state) ?? Number(state.evade || 0);
}
function getActions(state, context) {
  return adapterOf(context)?.getActionCount?.(context.ownerPlayer, state) ?? Number(state.actionCount || 0);
}
function spendEvade(state, amount, context) {
  if (adapterOf(context)?.consumeEvade && context.ownerPlayer) return adapterOf(context).consumeEvade(context.ownerPlayer, state, amount);
  if (Number(state.evade || 0) < amount) return false;
  state.evade -= amount;
  return true;
}
function healMachine(state, amount, context) {
  if (adapterOf(context)?.heal && context.ownerPlayer) return adapterOf(context).heal(context.ownerPlayer, state, amount);
  const before = state.hp;
  state.hp = Math.min(state.maxHp, before + amount);
  return state.hp - before;
}
function gainEvade(state, amount, context) {
  if (adapterOf(context)?.addTeamEvade && context.ownerPlayer) return adapterOf(context).addTeamEvade(context.ownerPlayer, state, amount);
  addEvade(state, amount);
  return amount;
}

function setCalibarnBaseActions(state, count, context, adjustCurrent = true) {
  const adapter = adapterOf(context);
  if (adapter?.setUnitBaseActionFloor && context.ownerPlayer) {
    adapter.setUnitBaseActionFloor(context.ownerPlayer, state, count, adjustCurrent);
    return;
  }
  const old = Number(state.baseActionCount || 1);
  state.baseActionCount = count;
  state.unifiedBaseActionFloor = count;
  if (adjustCurrent) state.actionCount = Math.max(0, Number(state.actionCount || 0) + count - old);
}

function raiseScore(state, context) {
  const score = getCalibarnScore(state);
  if (score >= 9) return false;
  const beforeMax = state.maxHp;
  const next = score === 8 ? "score_x" : `score_${score + 1}`;
  if (!setForm(state, next, { preserveHp: true, preserveEvade: true })) return false;
  // HP「追加」: 既存の被ダメージを維持し、最大HP増加分だけ回復。
  // 統合型の加算は既存adapter.healを経由する。
  healMachine(state, Math.max(0, state.maxHp - beforeMax), context);
  if (next === "score_x") state.calibarnXOwnTurn = 1;
  setCalibarnBaseActions(state, next === "score_7" || next === "score_8" ? 2 : 1, context);
  return true;
}

function pilotResult(state, result, context, message) {
  const messages = [message];
  if (result.wish) messages.push("叶えたい願い：パイロットHP200まで回復");
  if (result.defeated) {
    messages.push("パイロットHP0：キャリバーン撃墜");
    // 統合解除によるHP配分後、自身だけを撃墜する。
    if (isUnified(context)) {
      if (!adapterOf(context)?.defeatUnit?.(context.ownerPlayer, state)) {
        throw new Error("キャリバーン：統合中の単機撃墜に失敗");
      }
    } else {
      state.hp = 0;
      state.isDefeated = true;
      state.actionCount = 0;
    }
  }
  return messages.filter(Boolean).join(" / ") || null;
}

function getOwnAttack(state, context) {
  const group = context.currentAttackContext;
  if (!group || group.ownerPlayer !== context.ownerPlayer) return null;
  const team = adapterOf(context)?.getOwnerTeam?.(context.ownerPlayer);
  const key = team?.unit1 === state ? "unit1" : team?.unit2 === state ? "unit2" : null;
  // 現行scopeは一致グループがない場合に全QTEへフォールバックする。
  // 他機の攻撃を精神混濁に流用させない。
  if (key && group.ownerUnitKey !== key) return null;
  return (context.currentAttack || []).find(attack =>
    (!group.groupId || attack.groupId === group.groupId) &&
    (!key || !attack.ownerUnitKey || attack.ownerUnitKey === key) &&
    attack.source !== "精神混濁" && ["melee", "shoot"].includes(attack.type)
  ) || null;
}

export function getCalibarnDerivedState(state) {
  ensureCalibarnPilot(state);
  const score = getCalibarnScore(state);
  const status = [
    `パーメットスコア：${score === 9 ? "X" : score}`,
    `パイロットHP：${state.calibarnPilotHp}/1000`,
    score === 9 ? "エリクト：毎ターン パイロットHP半減" : `命の代償：行動したターン終了時 HP-${score * 10}`
  ];
  if (score < 9) {
    status.push(`1人じゃない：連続放棄 ${state.calibarnRestTurns}ターン`);
    status.push(canCalibarnRaiseScore(state) ? "パーメットスコア：任意上昇可能" : state.calibarnOwnTurn % 5 === 0 && state.calibarnScoreRightUsed ? "任意上昇：今ターン使用済み" : `任意上昇：${5 - state.calibarnOwnTurn % 5}ターン後（5の倍数の自分ターン）`);
    if (score >= 5) status.push(`叶えたい願い：${state.calibarnWishUsed ? "使用済み" : "未使用"}`);
  }
  if (score === 9) {
    status.push(`スコアX：${state.calibarnXOwnTurn}ターン目`);
    status.push(`虹色の光：残${Number(state.calibarnRainbowTurns || 0)}ターン`);
    status.push(`極大データストーム：残${Math.max(0, 3 - Number(state.calibarnExtremeStormUsed || 0))}回`);
    status.push(`ファラクト：${state.calibarnPharactUsed ? "使用済み" : state.calibarnXOwnTurn >= 3 ? "使用可能" : "スコアX 3ターン目解禁"}`);
    status.push(`シュバルゼッテ：${state.calibarnSchwarzetteUsed ? "使用済み" : state.calibarnXOwnTurn >= 6 ? "使用可能" : "スコアX 6ターン目解禁"}`);
    if (state.calibarnPharactUsed && state.calibarnSchwarzetteUsed) status.push("水星の魔女：毎ターン全機体HP半減");
  }
  return { status };
}

export function canUseCalibarnSpecial(state, specialKey, context = {}) {
  ensureCalibarnPilot(state);
  if (!alive(state)) return allowed(false, "撃墜済み");
  if (isCalibarnStormStopped(state)) return allowed(false, "データストーム：行動停止中");
  const effect = state.specials?.[specialKey]?.effectType;
  if (effect === "calibarn_score_up") return allowed(canCalibarnRaiseScore(state), "5ターン毎の使用権がない");
  if (effect === "calibarn_mental_confusion") return allowed(getCalibarnScore(state) >= 3 && getCalibarnScore(state) < 9 && !!getOwnAttack(state, context), "スコア3以上の自機攻撃時のみ");
  if (getCalibarnScore(state) === 9) {
    if (effect === "calibarn_x_ericht") return allowed(getActions(state, context) >= 1 && state.calibarnPilotHp >= 1, "行動権またはパイロットHP不足");
    if (effect === "calibarn_x_gundbit_link") return allowed(getEvade(state, context) >= 1, "回避不足");
    if (effect === "calibarn_x_rainbow") return allowed(getEvade(state, context) >= 5, "回避5が必要");
    if (effect === "calibarn_x_storm") return allowed(Number(state.calibarnExtremeStormUsed || 0) < 3, "極大データストーム：使用済み");
    if (effect === "calibarn_x_witch") return allowed(getActions(state, context) >= 1 && getCalibarnWitchChoices(state).length > 0, "未解禁・使用済み・行動権不足");
  }
  return allowed(false, "自動効果または使用条件を満たさない");
}

// CPUも同じスコア上昇条件・コスト・形態変更を利用する。
export function tryCalibarnManualScoreUp(state, context = {}) {
  ensureCalibarnPilot(state);
  if (!alive(state) || !canCalibarnRaiseScore(state)) return handled("5ターン毎の使用権がない", { redraw: false });
  if (!raiseScore(state, context)) return handled("スコア上昇失敗", { redraw: false });
  state.calibarnScoreRightUsed = true;
  markCalibarnAction(state);
  return handled(`${state.name}：パーメットスコア上昇`);
}

export function activateCalibarnRainbow(state, context = {}) {
  if (!alive(state) || getCalibarnScore(state) !== 9 || !spendEvade(state, 5, context)) return handled("虹色の光：使用条件を満たしていない", { redraw: false });
  state.calibarnRainbowTurns = 3;
  setCalibarnBaseActions(state, 2, context);
  markCalibarnAction(state);
  return handled("虹色の光：3ターン間2回行動");
}

export function getCalibarnWitchChoices(state) {
  const choices = [];
  if (state.formId !== "score_x") return choices;
  if (state.calibarnXOwnTurn >= 3 && !state.calibarnPharactUsed) choices.push({ label: "7.ファラクトデータストーム展開", value: "slot7" });
  if (state.calibarnXOwnTurn >= 6 && !state.calibarnSchwarzetteUsed) choices.push({ label: "8.シュバルゼッテデータストーム展開", value: "slot8" });
  return choices;
}

export function activateCalibarnExtremeStorm(state, context = {}) {
  ensureCalibarnPilot(state);
  if (Number(state.calibarnExtremeStormUsed || 0) >= 3 || !deployCalibarnStorm(state, context, 1)) return handled("極大データストーム：使用不可", { redraw: false });
  state.calibarnExtremeStormUsed = Number(state.calibarnExtremeStormUsed || 0) + 1;
  return handled(`極大データストーム：全機体1ターン行動停止（残り${3 - state.calibarnExtremeStormUsed}回）`);
}

export function activateCalibarnWitchStorm(state, slotKey, context = {}) {
  ensureCalibarnPilot(state);
  if (!alive(state) || isCalibarnStormStopped(state) || getActions(state, context) < 1 || !getCalibarnWitchChoices(state).some(choice => choice.value === slotKey)) return handled("水星の魔女：使用不可", { redraw: false });
  // スロット行動1回の代わりに展開。展開成功時に残り行動権もすべて無効になる。
  const pharact = slotKey === "slot7";
  if (!deployCalibarnStorm(state, context, pharact ? 2 : 3)) return handled("データストーム：展開不可", { redraw: false });
  state[pharact ? "calibarnPharactUsed" : "calibarnSchwarzetteUsed"] = true;
  const both = state.calibarnPharactUsed && state.calibarnSchwarzetteUsed;
  return handled(`${pharact ? "ファラクト" : "シュバルゼッテ"}データストーム展開：全機体${pharact ? 2 : 3}ターン行動停止${both ? " / 水星の魔女：HP半減開始" : ""}`);
}

export function executeCalibarnSpecial(state, specialKey, context = {}) {
  const availability = canUseCalibarnSpecial(state, specialKey, context);
  if (!availability.allowed) return handled(availability.message, { redraw: false });
  const effect = state.specials[specialKey].effectType;
  if (effect === "calibarn_score_up") {
    return tryCalibarnManualScoreUp(state, context);
  }
  if (effect === "calibarn_mental_confusion") {
    return handled(null, { requestChoice: {
      choiceType: "numberInput", source: "calibarn_mental_confusion", effectType: "calibarn_pilot_cost_append_attack",
      ownerPlayer: context.ownerPlayer, enemyPlayer: context.enemyPlayer, ownerUnitKey: context.ownerUnitKey || null,
      title: "精神混濁：消費するパイロットHP", digits: 3,
      maxValue: Math.min(100, state.calibarnPilotHp), currentValue: ""
    } });
  }
  if (effect === "calibarn_x_ericht" || effect === "calibarn_x_gundbit_link") {
    const ericht = effect === "calibarn_x_ericht";
    const max = Math.floor(ericht ? Math.min(20, state.calibarnPilotHp) : getEvade(state, context));
    return handled(null, { requestChoice: {
      choiceType: "numberInput", source: effect, effectType: effect,
      ownerPlayer: context.ownerPlayer, enemyPlayer: context.enemyPlayer, ownerUnitKey: context.ownerUnitKey || null,
      title: ericht ? "エリクト：消費パイロットHP" : "GUND-ビット連携：消費回避数",
      digits: Math.max(2, String(max).length), maxValue: max, currentValue: ""
    } });
  }
  if (effect === "calibarn_x_rainbow") {
    return activateCalibarnRainbow(state, context);
  }
  if (effect === "calibarn_x_storm") return activateCalibarnExtremeStorm(state, context);
  if (effect === "calibarn_x_witch") return handled(null, { requestChoice: {
    choiceType: "select", source: "calibarn_x_witch",
    ownerPlayer: context.ownerPlayer, enemyPlayer: context.enemyPlayer, ownerUnitKey: context.ownerUnitKey || null,
    title: "水星の魔女：展開するデータストーム", choices: [...getCalibarnWitchChoices(state), { label: "キャンセル", value: "cancel" }]
  } });
  return { handled: false, redraw: false, message: null };
}

export function onCalibarnResolveChoice(state, pendingChoice, selectedValue, context = {}) {
  if (pendingChoice.source === "calibarn_x_witch") {
    if (selectedValue === "cancel") return handled("キャンセル", { redraw: false });
    return activateCalibarnWitchStorm(state, selectedValue, context);
  }
  if (isCalibarnStormStopped(state)) return handled("データストーム：行動停止中", { redraw: false });
  if (["calibarn_x_ericht", "calibarn_x_gundbit_link"].includes(pendingChoice.source)) {
    ensureCalibarnPilot(state);
    if (selectedValue === "cancel" || selectedValue === "" || Number(selectedValue) === 0) return handled("キャンセル", { redraw: false });
    const ericht = pendingChoice.source === "calibarn_x_ericht";
    const count = Number(selectedValue);
    const max = ericht ? Math.min(20, state.calibarnPilotHp) : getEvade(state, context);
    if (!alive(state) || getCalibarnScore(state) !== 9 || !Number.isInteger(count) || count < 1 || count > max || (ericht && getActions(state, context) < 1)) return handled("消費数または使用条件が不正", { redraw: false });
    markCalibarnAction(state);
    if (ericht) {
      // 行動の代わりに消費。0で自身撃墜、撃墜後は攻撃しない。
      const adapter = adapterOf(context);
      if (adapter?.consumeAction && context.ownerPlayer) {
        if (!adapter.consumeAction(context.ownerPlayer, state, 1)) return handled("行動権不足", { redraw: false });
      } else state.actionCount -= 1;
      const paid = spendCalibarnPilot(state, count);
      const message = pilotResult(state, paid, context, `エリクト：パイロットHP-${count}`);
      if (paid.defeated) return handled(message);
      return handled(message, { appendAttacks: createAttack(10, count, { type: "shoot", beam: true, source: "エリクト" }).map(attack => ({ ...attack, ownerPlayer: context.ownerPlayer, ownerUnitKey: context.ownerUnitKey || null })), appendAttackLabel: "エリクト" });
    }
    if (!spendEvade(state, count, context)) return handled("回避不足", { redraw: false });
    return handled(`GUND-ビット連携：回避${count}消費`, { appendAttacks: createAttack(20, count, { type: "shoot", beam: true, source: "GUND-ビット連携" }).map(attack => ({ ...attack, ownerPlayer: context.ownerPlayer, ownerUnitKey: context.ownerUnitKey || null })), appendAttackLabel: "GUND-ビット連携" });
  }
  if (pendingChoice.source !== "calibarn_mental_confusion") return { handled: false };
  ensureCalibarnPilot(state);
  if (selectedValue === "cancel" || selectedValue === "" || Number(selectedValue) === 0) return handled("キャンセル", { redraw: false });
  const cost = Number(selectedValue);
  const attack = getOwnAttack(state, context);
  const score = getCalibarnScore(state);
  if (!alive(state) || score < 3 || score >= 9 || !attack || !Number.isInteger(cost) || cost < 1 || cost > 100 || cost > state.calibarnPilotHp) return handled("精神混濁：選択値または使用条件が不正", { redraw: false });
  // 属性を転記してからパイロットHPを支払う。
  const options = copyCalibarnAttackAttributes(attack);
  markCalibarnAction(state);
  const paid = spendCalibarnPilot(state, cost);
  const message = pilotResult(state, paid, context, `精神混濁：パイロットHP-${cost}`);
  if (paid.defeated) return handled(message); // 撃墜時のQTE終了順は後段で検証。
  return handled(message, { appendAttacks: createAttack(cost, 1, options), appendAttackLabel: "精神混濁" });
}

export function onCalibarnAfterSlotResolved(state, slotNumber, payload = {}) {
  ensureCalibarnPilot(state);
  if (!alive(state)) return noChange();
  markCalibarnAction(state);
  const context = payload.context || payload;
  const resolved = payload.resolveResult || payload;
  if (resolved.customEffectId === "calibarn_resolve") {
    // 行動時点のスロットを参照し、強化後の回復量には変えない。
    const amount = Number(context.slot?.effect?.pilotHeal ?? state.baseSlots?.slot5?.effect?.pilotHeal);
    if (!Number.isFinite(amount)) return { redraw: true, message: "覚悟：回復量データ未取得" };
    const recovered = recoverCalibarnPilot(state, amount);
    if (!raiseScore(state, context)) return { redraw: true, message: `覚悟：パイロットHP+${recovered}（スコア上昇不可）` };
    return { redraw: true, message: `覚悟：スコア上昇、パイロットHP+${recovered}` };
  }
  if (resolved.customEffectId === "calibarn_x_heal_evade") {
    healMachine(state, 100, context);
    gainEvade(state, 5, context);
    return { redraw: true, message: "HP100回復、回避+5" };
  }
  if (resolved.customEffectId === "calibarn_x_full_burst") {
    const count = Math.max(0, Math.floor(getEvade(state, context)));
    return { redraw: false, appendAttacks: createAttack(20, count, { type: "shoot", beam: true, source: "GUND-ビットフルバースト" }) };
  }
  // slot7/8は水星の魔女の専用選択からのみ展開する。
  return noChange();
}

export function onCalibarnActionResolved(attacker, defender, context = {}) {
  ensureCalibarnPilot(attacker);
  const score = getCalibarnScore(attacker);
  if (!alive(attacker) || score < 3 || score >= 9 || Number(context.hitCount || 0) <= 0) return noChange();
  const recovery = recoverCalibarnPilot(attacker, Math.floor(Math.max(0, Number(context.damageDealt || 0)) / 2));
  return { redraw: recovery > 0, message: recovery > 0 ? `精神混濁：パイロットHP+${recovery}` : null };
}

export function onCalibarnDamaged(defender, attacker, context = {}) {
  ensureCalibarnPilot(defender);
  if (defender.calibarnPilotDefeated) return noChange();
  if (context.supportDefense) markCalibarnAction(defender);
  if (getCalibarnScore(defender) === 9 || Number(defender.lastDamageTaken || 0) <= 0) return noChange();
  const result = spendCalibarnPilot(defender, 10);
  return { redraw: true, message: pilotResult(defender, result, context, "命の代償：パイロットHP-10") };
}

export function modifyCalibarnEvadeAttempt(defender, attacker, attack, context = {}) {
  ensureCalibarnPilot(defender);
  // 通常回避の成功が見込める場合だけ記録する。消費・QTE解決は既存処理へ返す。
  if (alive(defender) && !attack?.cannotEvade && getEvade(defender, context) >= 1) markCalibarnAction(defender);
  return { handled: false };
}

export function onCalibarnTurnEnd(state, context = {}) {
  ensureCalibarnPilot(state);
  if (!alive(state)) return noChange();
  if (getCalibarnScore(state) === 9 && Number(state.calibarnRainbowTurns || 0) > 0) {
    state.calibarnRainbowTurns -= 1;
    if (state.calibarnRainbowTurns === 0) setCalibarnBaseActions(state, 1, context, false);
  }
  const result = finishCalibarnPilotTurn(state);
  const message = result.recovered ? `1人じゃない：パイロットHP+${result.recovered}` : result.spent ? `${getCalibarnScore(state) === 9 ? "エリクト" : "命の代償"}：パイロットHP-${result.spent}` : null;
  return { redraw: true, message: pilotResult(state, result, context, message) };
}
