// Delay counts completed owner turns, never slot-button presses.
export function tickReservedActionsAtTurnEnd(state) {
  if (!state) return;
  for (const action of state.pendingReservedActions || []) {
    if (action.trigger === "turn_start") action.delay = Math.max(0, Number(action.delay || 0) - 1);
  }
  for (const attack of state.pendingReservedAttacks || []) {
    attack.delay = Math.max(0, Number(attack.delay || 0) - 1);
  }
}

export function takeReadyReservedAction(state, trigger = "turn_start") {
  const list = state?.pendingReservedActions;
  const index = list?.findIndex(action => action.trigger === trigger && Number(action.delay || 0) <= 0) ?? -1;
  if (index >= 0) return list.splice(index, 1)[0];
  if (trigger !== "turn_start") return null;
  const legacy = state?.pendingReservedAttacks;
  const legacyIndex = legacy?.findIndex(action => Number(action.delay || 0) <= 0) ?? -1;
  if (legacyIndex < 0) return null;
  const action = legacy.splice(legacyIndex, 1)[0];
  return { ...action, type: "attack", legacyReservedAttack: true };
}
