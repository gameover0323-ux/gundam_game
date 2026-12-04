// Acting device executes the battle rules once; the receiver adopts the result.
export function withBattleResult(ctx, payload = {}) {
  const snapshot = ctx.buildOnlineBattleSnapshot();
  if (!snapshot) throw new Error("Online battle snapshot unavailable");
  return { ...payload, resultVersion: 1, resultSnapshotJson: JSON.stringify(snapshot) };
}
export function readBattleResult(action, mode) {
  if (action?.payload?.resultVersion !== 1) return null;
  const snapshot = JSON.parse(action.payload.resultSnapshotJson);
  const validStates = mode === "online2v2"
    ? snapshot?.teamA?.unit1 && snapshot?.teamB?.unit1
    : snapshot?.playerAState && snapshot?.playerBState;
  if (!validStates || snapshot.mode !== mode ||
      !["A", "B"].includes(snapshot.currentPlayer) ||
      !Array.isArray(snapshot.currentAttack) ||
      !Array.isArray(snapshot.currentAttackContexts)) {
    throw new Error("Invalid online battle result");
  }
  return snapshot;
}
// Capture Japanese source text, not the translated DOM.
export function createBattleDisplayCapture() {
  let last = null;
  return {
    capture(kind, notice = "", message = "") { last = { kind, notice, message }; },
    clear() { last = null; },
    get() { return last ? { ...last } : null; }
  };
}
