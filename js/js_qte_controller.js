export function createQteController(ctx) {
  function canOperateQteDefender() {
    if (!ctx.isOnlineEnabled()) return true;

    if (ctx.isOnlineSpectator && ctx.isOnlineSpectator()) {
      return false;
    }

    const context = ctx.getCurrentAttackContext();
    if (!context) return false;

    return context.enemyPlayer === ctx.getOnlineMyPlayer();
  }

  // In a single challenge battle, allow attack-window specials before the boss auto-resolves.
  function hasBossAttackSpecial() {
    const context = ctx.getCurrentAttackContext();
    if (!ctx.isChallengeMode?.() || ctx.isTeamBattleMode() ||
        context?.ownerPlayer !== "A" || context?.enemyPlayer !== "B" ||
        !ctx.getCurrentAttack()?.length || ctx.hasPendingChoice?.()) return false;
    const actor = ctx.getPlayerState?.("A");
    return !!actor?.specialOrder?.some(key => {
      const special = actor.specials?.[key];
      return special?.timing === "attack" && ctx.canExecuteSpecialForPlayer?.("A", special, key);
    });
  }

  function confirmBossAttack(expectedContext = ctx.getCurrentAttackContext()) {
    if (expectedContext !== ctx.getCurrentAttackContext() || ctx.hasPendingChoice?.()) return false;
    const resolved = ctx.autoResolveBossQteIfNeeded();
    if (resolved) ctx.clearBattleNotice();
    return resolved;
  }

  function renderAttackChoices() {
    if (hasBossAttackSpecial()) {
      const attackContext = ctx.getCurrentAttackContext();
      ctx.renderAttackChoicesUI({
        currentAttack: ctx.getCurrentAttack(),
        battleNotice: ctx.getBattleNotice(),
        currentActionHeader: ctx.getCurrentActionHeader(),
        currentActionLabel: ctx.getCurrentActionLabel(),
        onResolveBossAttack: () => confirmBossAttack(attackContext)
      });
      ctx.clearBattleNotice();
      return;
    }

    if (ctx.hasPendingChoice?.()) return;
    if (ctx.autoResolveBossQteIfNeeded()) {
      ctx.clearBattleNotice();
      return;
    }

    ctx.renderAttackChoicesUI({
      currentAttack: ctx.getCurrentAttack(),
      battleNotice: ctx.getBattleNotice(),
      currentActionHeader: ctx.getCurrentActionHeader(),
      currentActionLabel: ctx.getCurrentActionLabel(),
      onHit: (index) => takeHit(index),
      onEvade: (index) => evadeAttack(index),
      onSupportDefense: (index) => supportDefenseAttack(index),
      canSupportDefense: ctx.isTeamBattleMode()
    });

    ctx.clearBattleNotice();
  }

  function takeHit(i) {
    if (!canOperateQteDefender()) {
      ctx.showPopup("防御側プレイヤーのみ操作できます");
      return;
    }

    const result = ctx.attackTakeHit(i);
    ctx.checkBattleEnd();

    ctx.publishOnlineQteAction("hit", i);

    return result;
  }

  function evadeAttack(i) {
    if (!canOperateQteDefender()) {
      ctx.showPopup("防御側プレイヤーのみ操作できます");
      return;
    }

    const result = ctx.attackEvadeAttack(i);

    ctx.publishOnlineQteAction("evade", i);

    return result;
  }

  function supportDefenseAttack(i) {
    if (!canOperateQteDefender()) {
      ctx.showPopup("防御側プレイヤーのみ操作できます");
      return;
    }

    const result = ctx.attackSupportDefenseAttack(i);
    ctx.checkBattleEnd();

    ctx.publishOnlineQteAction("supportDefense", i);

    return result;
  }

  function finishCurrentAttackResolution() {
    return ctx.finishCurrentAttackResolutionRaw();
  }

  return {
    canOperateQteDefender,
    renderAttackChoices,
    confirmBossAttack,
    takeHit,
    evadeAttack,
    supportDefenseAttack,
    finishCurrentAttackResolution
  };
}
