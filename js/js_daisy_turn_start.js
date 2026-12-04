import { takeDaisyTurnStartAttacks } from "./js_unit_rules_daisy_ogre_ciel.js";

// Daisy's scheduled damage is a QTE at owner-turn start, not a slot action.
export function startDaisyTurnStartAttacks(ctx) {
  if (ctx.hasPendingChoice() || ctx.getCurrentAttack().length > 0) return false;
  const ownerPlayer = ctx.getCurrentPlayer();
  const enemyPlayer = ctx.getOpponentPlayer(ownerPlayer);
  const team = ctx.isTeamBattleMode?.() ? ctx.getTeam(ownerPlayer) : null;
  const units = team ? [["unit1", team.unit1], ["unit2", team.unit2]] : [[null, ctx.getPlayerState(ownerPlayer)]];
  const attacks = [], groups = [];
  for (const [ownerUnitKey, unit] of units) {
    const due = takeDaisyTurnStartAttacks(unit);
    if (!due.length) continue;
    const groupId = team ? "daisy_burn_" + ownerPlayer + "_" + ownerUnitKey : null;
    const group = { groupId, ownerPlayer, ownerUnitKey, enemyPlayer,
      slotKey: null, slotNumber: null, slotLabel: "焼夷弾 継続ダメージ",
      slotDesc: "20ダメージ 格闘", totalCount: due.length, hitCount: 0, evadeCount: 0 };
    groups.push(group);
    attacks.push(...due.map(attack => ({ ...attack, ownerPlayer, ownerUnitKey, groupId })));
  }
  if (!attacks.length) return false;
  ctx.setCurrentAction("PLAYER " + ownerPlayer + " の予約アクション", "焼夷弾 継続ダメージ");
  ctx.setCurrentAttack(attacks);
  ctx.setCurrentAttackContext(team ? { ownerPlayer, enemyPlayer, slotKey: null, slotNumber: null,
    totalCount: attacks.length, hitCount: 0, evadeCount: 0 } : groups[0]);
  ctx.setCurrentAttackContexts(team ? groups : []);
  ctx.redrawBattleBoards();
  ctx.renderAttackChoices();
  return true;
}
