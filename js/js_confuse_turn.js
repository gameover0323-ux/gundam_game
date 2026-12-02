// Attack-nullification stock applies to the next owner turn only.
export function beginConfusedTurn(state) {
  if (!state) return;
  const stock = Math.max(0, Math.floor(Number(state.confuseStock || 0)));
  state.confuseStock = 0;
  state.confuseHits = stock;
  state.isConfusedTurn = stock > 0;
}

export function endConfusedTurn(state) {
  if (!state) return;
  state.confuseHits = 0;
  state.isConfusedTurn = false;
}

export function hasConfusedAttack(state) {
  return !!state?.isConfusedTurn && Number(state.confuseHits || 0) > 0;
}
