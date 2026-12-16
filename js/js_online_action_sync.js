import { withBattleResult, readBattleResult } from "./js_online_battle_result_sync.js";

export function createOnlineActionSync(ctx) {
  function publishOnlineCriticalBoostAction(ownerPlayer) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;
    if (ownerPlayer !== ctx.getOnlineMyPlayer()) return;

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: ownerPlayer,
        type: "criticalBoost",
        payload: withBattleResult(ctx),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
  }

  function publishOnlineChoiceAction(choice, selectedValue) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;
    if (!choice || choice.ownerPlayer !== ctx.getOnlineMyPlayer()) return;

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: choice.ownerPlayer,
        type: "choice",
        payload: withBattleResult(ctx, {
          source: choice.source || null,
          choiceType: choice.choiceType || null,
          selectedValue
        }),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
  }

  function publishOnlineSpecialAction(ownerPlayer, specialKey) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;
    if (ownerPlayer !== ctx.getOnlineMyPlayer()) return;

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: ownerPlayer,
        type: "special",
        payload: withBattleResult(ctx, { specialKey }),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
  }

  function publishOnlineQteAction(kind, index) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: ctx.getOnlineMyPlayer(),
        type: "qte",
        payload: withBattleResult(ctx, { kind, index }),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
  }

  function publishOnlineEndTurnAction(actorPlayer) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;
    if (actorPlayer !== ctx.getOnlineMyPlayer()) return;

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: actorPlayer,
        type: "endTurn",
        payload: withBattleResult(ctx),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
  }

 function publishOnlineSlotAction(ownerPlayer, slotKey) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;
    if (ownerPlayer !== ctx.getOnlineMyPlayer()) return;

    const currentAttack =
      typeof ctx.getCurrentAttack === "function"
        ? ctx.getCurrentAttack()
        : [];

    const syncedAttacks = Array.isArray(currentAttack)
      ? currentAttack.map((attack) => ({ ...attack }))
      : [];

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: ownerPlayer,
        type: "slot",
        payload: withBattleResult(ctx, {
          slotKey,
          attacks: syncedAttacks
        }),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
 }

  function publishOnlineBattleEnd(winnerPlayer) {
    if (!ctx.isOnlineEnabled()) return;
    if (ctx.isApplyingRemote()) return;

    const actionId = ctx.nextOnlineActionSeq();
    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action: {
        actionId,
        actor: winnerPlayer,
        type: "battleEnd",
        payload: withBattleResult(ctx, { winner: winnerPlayer }),
        createdAt: Date.now()
      },
      "meta/updatedAt": Date.now()
    });
  }

  function applyOnlineAction(action, battleSnapshot = null) {
    if (!ctx.isOnlineEnabled() || !action) return;
    if (!Number.isSafeInteger(action.actionId)) return;
    if (action.actionId <= ctx.getLastAppliedActionId()) return;

    // Versioned results are authoritative even if the last action was ours
    // (e.g. after rebuilding local state). Legacy actions are still replayed only remotely.
    const authoritative = action.payload?.resultVersion === 1;
    if (!authoritative) {
      ctx.setLastAppliedActionId(action.actionId);
      ctx.setOnlineActionSeq(Math.max(ctx.getOnlineActionSeq(), action.actionId));
      if (action.actor === ctx.getOnlineMyPlayer()) return;
    }

    ctx.setApplyingRemote(true);

    try {
      if (action.payload?.resultVersion === 1) {
        ctx.applyOnlineBattleSnapshot(readBattleResult(action, "online1v1"), { authoritativeAction: true });
        ctx.setLastAppliedActionId(action.actionId);
        ctx.setOnlineActionSeq(Math.max(ctx.getOnlineActionSeq(), action.actionId));
        const winner = action.payload.resultWinner || (action.type === "battleEnd" ? action.payload.winner : null);
        if (winner === "A" || winner === "B") ctx.finishBattle(winner);
        else if (["slot", "special", "choice", "qte", "endTurn"].includes(action.type)) ctx.checkBattleEnd();
        return;
      }
      if (action.type === "manualSnapshot") {
        if (battleSnapshot) ctx.applyOnlineBattleSnapshot(battleSnapshot, { authoritativeAction: true });
        return;
      }
      if (action.type === "criticalBoost") {
        const actor = ctx.getPlayerState(action.actor);
        if (!actor) return;

        ctx.spendEvadeForCritical(actor);
        ctx.redrawBattleBoards();
        return;
      }

      if (action.type === "slot") {
        const slotKey = action.payload?.slotKey;
        if (!slotKey) return;

        const actor = ctx.getPlayerState(action.actor);
        if (!actor) return;

        ctx.ensureActionState(actor);
     const started = ctx.startSlotAction(action.actor, slotKey);

        if (started) {
          const syncedAttacks = action.payload?.attacks;

          if (
            Array.isArray(syncedAttacks) &&
            typeof ctx.getCurrentAttack === "function"
          ) {
            const currentAttack = ctx.getCurrentAttack();

            if (Array.isArray(currentAttack)) {
              currentAttack.splice(
                0,
                currentAttack.length,
                ...syncedAttacks.map((attack) => ({ ...attack }))
              );
            }
          }

          ctx.consumeActionCount(actor, 1);
          ctx.redrawBattleBoards();
        }

        return;
      }

      if (action.type === "special") {
        const specialKey = action.payload?.specialKey;
        if (!specialKey) return;
        ctx.executeSpecialRaw(action.actor, specialKey);
        return;
      }

      if (action.type === "choice") {
        ctx.resolvePendingChoiceRaw(action.payload?.selectedValue);
        return;
      }

      if (action.type === "qte") {
        const kind = action.payload?.kind;
        const index = action.payload?.index;

        if (kind === "hit") {
          ctx.takeHitRaw(index);
          ctx.checkBattleEnd();
        } else if (kind === "evade") {
          ctx.evadeAttackRaw(index);
        } else if (kind === "supportDefense") {
          ctx.supportDefenseAttackRaw(index);
          ctx.checkBattleEnd();
        }

        return;
      }

      if (action.type === "battleEnd") {
        const winner = action.payload?.winner;
        if (!winner) return;
        ctx.finishBattle(winner);
        return;
      }

      if (action.type === "endTurn") {
        ctx.endTurnRaw();
      }
    } catch (error) {
      console.error("オンライン1on1同期エラー", error);
      ctx.showPopup?.("同期データを適用できません。手動同期を行ってください。");
    } finally {
      ctx.setApplyingRemote(false);
    }
  }

  return {
    publishOnlineCriticalBoostAction,
    publishOnlineChoiceAction,
    publishOnlineSpecialAction,
    publishOnlineQteAction,
    publishOnlineEndTurnAction,
    publishOnlineSlotAction,
    publishOnlineBattleEnd,
    applyOnlineAction
  };
}
