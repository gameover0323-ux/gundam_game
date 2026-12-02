// Per-unit QTE accounting. Resolve unit identity from the live team after snapshot sync.
export function getTeamAttackGroup(ctx, attack) {
  if (!attack?.groupId || typeof ctx.getCurrentAttackContexts !== "function") return null;
  return (ctx.getCurrentAttackContexts() || []).find(group => group.groupId === attack.groupId) || null;
}

export function getLiveAttackUnit(ctx, context, attack = null) {
  const ownerPlayer = attack?.ownerPlayer || context?.ownerPlayer || ctx.getCurrentPlayer?.();
  const ownerUnitKey = attack?.ownerUnitKey || context?.ownerUnitKey;
  const team = ownerPlayer && ctx.getTeam?.(ownerPlayer);
  return (ownerUnitKey && team?.[ownerUnitKey]) || ctx.getPlayerState(ownerPlayer);
}

export function recordTeamAttackOutcome(ctx, attack, outcome, defender, damage = 0) {
  const group = getTeamAttackGroup(ctx, attack);
  if (!group || group === ctx.getCurrentAttackContext()) return;
  if (!Array.isArray(group.resolvedAttacks)) group.resolvedAttacks = [];
  group.resolvedAttacks.push({ ...attack });
  if (outcome === "evade") {
    group.evadeCount = Number(group.evadeCount || 0) + 1;
  } else if (outcome === "hit") {
    group.hitCount = Number(group.hitCount || 0) + 1;
    group.damageDealt = Number(group.damageDealt || 0) + Number(damage || 0);
    const team = ctx.getTeam?.(group.enemyPlayer);
    if (team?.unit1 === defender) group.lastHitTargetUnitKey = "unit1";
    if (team?.unit2 === defender) group.lastHitTargetUnitKey = "unit2";
  }
}

export function getLiveActionTarget(ctx, context) {
  // Single-hit actions (including Light and Wave) apply to the unit that actually took the hit.
  const team = ctx.getTeam?.(context.enemyPlayer);
  if (context.totalCount === 1 && context.hitCount === 1 && context.lastHitTargetUnitKey && team?.[context.lastHitTargetUnitKey]) {
    return team[context.lastHitTargetUnitKey];
  }
  return ctx.getCombatTargetState(context.enemyPlayer);
}
