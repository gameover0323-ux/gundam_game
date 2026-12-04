export function createTurnActionController(ctx) {
  function canOperateOnlinePlayer() {
    if (!ctx.isOnlineEnabled()) return true;

    if (ctx.isOnlineSpectator && ctx.isOnlineSpectator()) {
      return false;
    }

    return ctx.getCurrentPlayer() === ctx.getOnlineMyPlayer();
  }

  function executeSlot() {
    if (!canOperateOnlinePlayer()) {
      ctx.showPopup("相手のターンです");
      return;
    }

    if (ctx.beginOnlineAction && !ctx.beginOnlineAction()) return;
    return ctx.executeSlotRaw();
  }

  function simulateSlot() {
    if (ctx.isOnlineEnabled()) { ctx.showPopup("オンライン対戦では出目シミュレーションを使用できません"); return; }
    return ctx.simulateSlotRaw();
  }

  function endTurn() {
    if (!canOperateOnlinePlayer()) {
      ctx.showPopup("相手のターンです");
      return;
    }

    const beforePlayer = ctx.getCurrentPlayer();

    if (
      ctx.shouldBlockManualEndTurn &&
      ctx.shouldBlockManualEndTurn(beforePlayer)
    ) {
      const message =
        ctx.getManualEndTurnBlockMessage
          ? ctx.getManualEndTurnBlockMessage()
          : "CPUの行動権が残っています。";

      ctx.showPopup(message);
      return;
    }

    if (ctx.beginOnlineAction && !ctx.beginOnlineAction()) return;
    const result = ctx.endTurnRaw();

    if (ctx.isOnlineEnabled() && beforePlayer !== ctx.getCurrentPlayer()) {
      ctx.publishOnlineEndTurnAction(beforePlayer);
    }

    return result;
  }

  return {
    canOperateOnlinePlayer,
    executeSlot,
    simulateSlot,
    endTurn
  };
}
