// 割込攻撃：通常行動のターン・攻撃キュー・各機体の攻撃結果を保ったまま反撃を解決する。
// 退避情報は currentAttackContext 内の純粋なデータとして保持する（オンライン同期対応）。
import { getLiveAttackUnit } from "./js_2on2_attack_context.js";

export function createInterruptAttackController(ctx, { isTeamBattleMode, isUnitDefeated, finishOriginal }) {
  function getUnitKey(player, unit) {
    if (!isTeamBattleMode()) return null;
    const team = ctx.getTeam(player);
    if (team?.unit1 === unit) return "unit1";
    if (team?.unit2 === unit) return "unit2";
    return null;
  }

  function getTarget(context) {
    if (context?.interruptAttack && context.targetUnitKey && isTeamBattleMode()) {
      return ctx.getTeam(context.enemyPlayer)?.[context.targetUnitKey] || null;
    }
    return ctx.getCombatTargetState(context?.enemyPlayer || ctx.getOpponentPlayer(ctx.getCurrentPlayer()));
  }

  function isDeadTarget(player, unit) {
    const team = isTeamBattleMode() ? ctx.getTeam(player) : null;
    return team?.mode === "unified" ? ctx.isSideDefeated(player) : isUnitDefeated(unit);
  }

  function start(request, sourcePlayer, targetPlayer, source, target) {
    if (!request || !Array.isArray(request.attacks) || !request.attacks.length || !source || !target) return false;
    // 撃墜済みの機体を再度反撃対象にしない（相互カウンターの無限連鎖を防ぐ）。
    if (isDeadTarget(targetPlayer, target)) return false;
    const parent = ctx.getCurrentAttackContext();
    const label = request.label || "割込攻撃";
    const attacks = request.attacks.map(attack => ({ ...attack }));
    const suspended = {
      attacks: [...ctx.getCurrentAttack()],
      context: parent || null,
      contexts: [...(ctx.getCurrentAttackContexts() || [])]
    };
    const context = {
      ownerPlayer: sourcePlayer,
      enemyPlayer: targetPlayer,
      ownerUnitKey: getUnitKey(sourcePlayer, source),
      targetUnitKey: getUnitKey(targetPlayer, target),
      sourceName: source.name,
      targetName: target.name,
      turnOwnerPlayer: ctx.getCurrentPlayer(),
      slotKey: "counter",
      slotNumber: null,
      slotLabel: label,
      triggerText: request.triggerText || "",
      totalCount: attacks.length,
      hitCount: 0,
      evadeCount: 0,
      damageDealt: 0,
      counterAttack: true,
      interruptAttack: true,
      allowSupportDefense: request.allowSupportDefense === true,
      winOnDefeat: request.winOnDefeat === true,
      suspended
    };
    ctx.setCurrentAttack(attacks);
    ctx.setCurrentAttackContexts([]);
    ctx.setCurrentAttackContext(context);
    ctx.appendBattleNotice(label + "：割込攻撃発生！");
    ctx.redrawBattleBoards();
    ctx.renderAttackChoices();
    return true;
  }

  function finish(context) {
    if (!context?.interruptAttack || context.interruptResolved) return false;
    if (ctx.getCurrentAttack().length > 0) return true;
    const owner = context.ownerPlayer;
    const enemy = context.enemyPlayer;
    const ownerDead = ctx.isSideDefeated(owner);
    const enemyDead = ctx.isSideDefeated(enemy);
    const label = context.slotLabel || "割込攻撃";
    const result = context.hitCount > 0
      ? label + "：" + Number(context.damageDealt || 0) + "ダメージ"
      : context.evadeCount > 0 ? label + "：回避された" : label + "：攻撃無効";
    ctx.appendBattleNotice(result);
    if (ownerDead || enemyDead) {
      // ラストシューティングの相討ち勝利は反撃解決後に判定する。
      const winner = ownerDead && enemyDead
        ? (context.winOnDefeat && context.hitCount > 0 ? owner : enemy)
        : enemyDead ? owner : enemy;
      ctx.setCurrentAttack([]);
      ctx.setCurrentAttackContexts([]);
      ctx.setCurrentAttackContext({ ownerPlayer: owner, enemyPlayer: enemy, interruptResolved: true, interruptWinner: winner });
      ctx.redrawBattleBoards();
      ctx.renderAttackLogText("割込攻撃解決済み");
      return true;
    }
    const parent = context.suspended || {};
    const originalContext = parent.context || null;
    const originalContexts = parent.contexts || [];
    // 分散型では撃墜された攻撃元の未解決弾だけを除く。相方の弾は残す。
    const aliveSource = (group, attack) => {
      const player = attack?.ownerPlayer || group?.ownerPlayer || originalContext?.ownerPlayer;
      const team = isTeamBattleMode() && player ? ctx.getTeam(player) : null;
      return team?.mode !== "split" || !isUnitDefeated(getLiveAttackUnit(ctx, group || originalContext, attack));
    };
    const remaining = (parent.attacks || []).filter(attack => {
      const group = originalContexts.find(g => g.groupId && g.groupId === attack.groupId);
      return aliveSource(group, attack);
    });
    const remainingContexts = originalContexts.filter(group => aliveSource(group, null));
    ctx.setCurrentAttack(remaining);
    ctx.setCurrentAttackContext(originalContext);
    ctx.setCurrentAttackContexts(remainingContexts);
    ctx.redrawBattleBoards();
    if (remaining.length) {
      ctx.appendBattleNotice("元の攻撃を再開");
      ctx.renderAttackChoices();
    } else {
      finishOriginal();
    }
    return true;
  }

  return { start, finish, getTarget };
}
