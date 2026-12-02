// Shared stock rules: base maximum, persistent red cap, and temporary stock.
export const EVADE_OVER_CAP_LIMIT = 25;
// Kept as an export for callers of the former API. Gold is now a hard cap.
export const EVADE_TEMP_OVER_CAP_BONUS = 0;
const stock = value => Math.min(EVADE_OVER_CAP_LIMIT, Math.max(0, Math.floor(Number(value) || 0)));

export function normalizeEvadeCapState(state) {
  if (!state) return;
  const base = stock(state.evadeMax);
  const previousBase = stock(state.overEvadeBaseMax ?? base);
  const current = stock(typeof state.evade === "number" ? state.evade : base);
  // A lower base may preserve only stock that was valid before the change.
  const previousCap = Math.max(previousBase, stock(state.overEvadeCap), stock(state.evadeRedCap));
  const cap = Math.max(base, Math.min(current, previousCap));
  state.evadeMax = base;
  state.evade = current;
  state.overEvadeBaseMax = base;
  state.overEvadeAbsoluteMax = EVADE_OVER_CAP_LIMIT;
  state.evadeGoldCap = EVADE_OVER_CAP_LIMIT;
  state.overEvadeCap = cap;
  state.evadeRedCap = cap;
  state.overEvadeMode = cap > base;
}

export function setEvadeMax(state, maximum) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evadeMax = stock(maximum);
  normalizeEvadeCapState(state);
}

export function addEvade(state, amount) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evade = stock(state.evade + Math.max(0, Number(amount) || 0));
  normalizeEvadeCapState(state);
}

export function reduceEvade(state, amount = 1) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evade = stock(state.evade - Math.max(0, Number(amount) || 0));
  normalizeEvadeCapState(state);
}

export function doubleEvadeRedCap(state) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evade = stock(state.evade * 2);
  state.overEvadeCap = Math.max(state.evadeMax, state.evade);
  state.evadeRedCap = state.overEvadeCap;
  normalizeEvadeCapState(state);
}

export function clampGoldEvadeAtTurnEnd(state) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evade = Math.min(state.evade, state.overEvadeCap);
  normalizeEvadeCapState(state);
}
