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
  const previousCap = Math.max(previousBase, stock(state.overEvadeCap), stock(state.evadeRedCap));
  const previousStock = typeof state.evadeLastStock === "number" ? stock(state.evadeLastStock) : current;
  // Only valid stock carries into a different base. At the same base an
  // explicitly granted red capacity (e.g. doubling a maximum) is allowed.
  let cap = previousCap;
  if (base !== previousBase) {
    cap = Math.min(current, previousCap);
  } else if (typeof state.evadeLastStock !== "number") {
    cap = Math.min(current, previousCap);
  } else if (current < previousStock) {
    // Temporary excess is spent first; only actual consumption of retained stock lowers the red cap.
    cap -= Math.max(0, Math.min(previousStock, previousCap) - Math.min(current, previousCap));
  }
  cap = Math.max(base, stock(cap));
  state.evadeMax = base;
  state.evade = current;
  state.evadeLastStock = current;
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

// Separate from ordinary gains: only rules explicitly granting capacity use this.
export function setPersistentEvadeCap(state, maximum) {
  if (!state) return;
  normalizeEvadeCapState(state);
  const cap = Math.max(state.evadeMax, stock(maximum));
  state.overEvadeCap = cap;
  state.evadeRedCap = cap;
  state.overEvadeMode = cap > state.evadeMax;
}

export function setEvadeStock(state, value) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evade = stock(value);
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
  setEvadeStock(state, state.evade * 2);
  setPersistentEvadeCap(state, Math.max(state.evadeMax, state.evade));
}

export function clampGoldEvadeAtTurnEnd(state) {
  if (!state) return;
  normalizeEvadeCapState(state);
  state.evade = Math.min(state.evade, state.overEvadeCap);
  normalizeEvadeCapState(state);
}
