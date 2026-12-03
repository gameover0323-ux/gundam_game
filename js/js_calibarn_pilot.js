// キャリバーン固有のパイロットHP・休息・使用権。
// 確定仕様: Excel データリスト124～133行 + 2026-12-03の確認事項。
// このファイルは戦闘コントローラやDOMに依存しない。
export const CALIBARN_PILOT_MAX_HP = 1000;

export function getCalibarnScore(state) {
  if (state.formId === "score_x") return 9;
  const match = /^score_([0-8])$/.exec(state.formId || "");
  if (!match) throw new Error("キャリバーンの形態IDが不正です: " + state.formId);
  return Number(match[1]);
}

export function ensureCalibarnPilot(state) {
  if (typeof state.calibarnPilotHp !== "number") state.calibarnPilotHp = CALIBARN_PILOT_MAX_HP;
  if (typeof state.calibarnOwnTurn !== "number") state.calibarnOwnTurn = 1;
  if (typeof state.calibarnScoreRightUsed !== "boolean") state.calibarnScoreRightUsed = false;
  if (typeof state.calibarnRestTurns !== "number") state.calibarnRestTurns = 0;
  if (typeof state.calibarnActed !== "boolean") state.calibarnActed = false;
  if (typeof state.calibarnWishUsed !== "boolean") state.calibarnWishUsed = false;
  if (typeof state.calibarnPilotDefeated !== "boolean") state.calibarnPilotDefeated = false;
  if (typeof state.calibarnXOwnTurn !== "number") state.calibarnXOwnTurn = 0;
  return state;
}

export function canCalibarnRaiseScore(state) {
  ensureCalibarnPilot(state);
  return !state.calibarnPilotDefeated && state.calibarnPilotHp > 0 &&
    getCalibarnScore(state) < 9 && state.calibarnOwnTurn % 5 === 0 &&
    !state.calibarnScoreRightUsed;
}

export function useCalibarnScoreRight(state) {
  if (!canCalibarnRaiseScore(state)) return false;
  state.calibarnScoreRightUsed = true;
  markCalibarnAction(state);
  return true;
}

export function markCalibarnAction(state) {
  ensureCalibarnPilot(state);
  if (state.calibarnPilotDefeated) return;
  state.calibarnActed = true;
  state.calibarnRestTurns = 0;
}

export function recoverCalibarnPilot(state, amount) {
  ensureCalibarnPilot(state);
  if (state.calibarnPilotDefeated || state.calibarnPilotHp <= 0) return 0;
  const before = state.calibarnPilotHp;
  state.calibarnPilotHp = Math.min(CALIBARN_PILOT_MAX_HP, before + Math.max(0, Math.floor(Number(amount) || 0)));
  return state.calibarnPilotHp - before;
}

export function spendCalibarnPilot(state, amount) {
  ensureCalibarnPilot(state);
  if (state.calibarnPilotDefeated) return { spent: 0, wish: false, defeated: true };
  const before = state.calibarnPilotHp;
  state.calibarnPilotHp = Math.max(0, before - Math.max(0, Math.floor(Number(amount) || 0)));
  const spent = before - state.calibarnPilotHp;
  if (state.calibarnPilotHp > 0) return { spent, wish: false, defeated: false };
  const score = getCalibarnScore(state);
  // スコアXでは特殊行動がすべて入れ替わるため願いは発動しない。
  if (score >= 5 && score < 9 && !state.calibarnWishUsed) {
    state.calibarnWishUsed = true;
    state.calibarnPilotHp = 200;
    return { spent, wish: true, defeated: false };
  }
  state.calibarnPilotDefeated = true;
  return { spent, wish: false, defeated: true };
}

export function finishCalibarnPilotTurn(state) {
  ensureCalibarnPilot(state);
  if (state.calibarnPilotDefeated) return { spent: 0, recovered: 0, wish: false, defeated: true };
  const score = getCalibarnScore(state);
  let result = { spent: 0, recovered: 0, wish: false, defeated: false };
  if (score === 9) {
    // 端数は切り捨て。Xでは「1人じゃない」は消失する。
    const cost = state.calibarnPilotHp - Math.floor(state.calibarnPilotHp / 2);
    Object.assign(result, spendCalibarnPilot(state, cost));
    state.calibarnXOwnTurn += 1;
  } else if (state.calibarnActed) {
    state.calibarnRestTurns = 0;
    Object.assign(result, spendCalibarnPilot(state, score * 10));
  } else {
    state.calibarnRestTurns += 1;
    const n = state.calibarnRestTurns;
    // 1ターン目は維持消費なし・回復なし。2ターン目は10+20。
    const recovery = n === 1 ? 0 : n === 2 ? 30 : n * 10;
    result.recovered = recoverCalibarnPilot(state, recovery);
  }
  state.calibarnOwnTurn += 1;
  state.calibarnScoreRightUsed = false;
  state.calibarnActed = false;
  return result;
}

// QTEに現在残っている攻撃の属性だけを転記する。
// 命中時の固有効果・会心結果・予約処理まで複製しない。
export function copyCalibarnAttackAttributes(attack) {
  const options = { type: attack.type, source: "精神混濁" };
  for (const key of ["beam", "cannotEvade", "ignoreReduction", "ignoreDefense",
    "addedBeam", "addedCannotEvade", "addedIgnoreReduction", "psychommu", "funnel",
    "dragoon", "incom", "specialAttribute", "moonlightButterfly", "minEvadeRequired"]) {
    if (attack[key] !== undefined) options[key] = attack[key];
  }
  return options;
}
