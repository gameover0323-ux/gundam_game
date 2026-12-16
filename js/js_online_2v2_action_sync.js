import { withBattleResult, readBattleResult } from "./js_online_battle_result_sync.js";
export function createOnline2v2ActionSync(ctx) {
  const appliedActionKeys = new Set();

  function getActionKey(action) {
    if (!action) return "";
    if (action.actionKey) return String(action.actionKey);
    return `${action.actor || "unknown"}:${action.actionId ?? "noid"}:${action.createdAt ?? 0}`;
  }

  function canPublish(actor) {
    if (!ctx.isOnlineEnabled()) return false;
    if (ctx.isApplyingRemote()) return false;
    if (ctx.getBattleMode() !== "online2v2") return false;
    if (!ctx.getOnlineRoomId()) return false;
    if (actor && actor !== ctx.getOnlineMyPlayer()) return false;
    return true;
  }

  function collectCriticalResults() {
    const attacks = typeof ctx.getCurrentAttack === "function"
      ? ctx.getCurrentAttack()
      : [];

    if (!Array.isArray(attacks)) return [];

    return attacks.map((attack) => ({
      criticalHit: attack?.criticalHit === true,
      criticalFixed: attack?.criticalFixed === true,
      criticalRate: Number(attack?.criticalRate || 0)
    }));
  }

  function applyCriticalResults(criticalResults) {
    if (!Array.isArray(criticalResults) || criticalResults.length === 0) return;

    const attacks = typeof ctx.getCurrentAttack === "function"
      ? ctx.getCurrentAttack()
      : [];

    if (!Array.isArray(attacks) || attacks.length === 0) return;

    attacks.forEach((attack, index) => {
      const result = criticalResults[index];
      if (!attack || !result) return;

      attack.criticalHit = result.criticalHit === true;
      attack.criticalFixed = result.criticalFixed === true;
      attack.criticalRate = Number(result.criticalRate || 0);
    });

    if (typeof ctx.setCurrentAttack === "function") {
      ctx.setCurrentAttack(attacks);
    }

    ctx.redrawBattleBoards();
    if (typeof ctx.renderAttackChoices === "function") {
      ctx.renderAttackChoices();
    }
  }

  // Legacy receiver for older clients.
  function applyUnicornResult(json) {
    const result = JSON.parse(json);
    if (!result?.teamA?.unit1 || !result?.teamB?.unit1 || !Array.isArray(result.currentAttack)) return false;
    ctx.setTeamA(result.teamA);
    ctx.setTeamB(result.teamB);
    ctx.setCurrentTurn(result.currentTurn);
    ctx.setCurrentPlayer(result.currentPlayer);
    ctx.setCurrentAttack(result.currentAttack);
    ctx.setCurrentAttackContext(result.currentAttackContext || null);
    ctx.setCurrentAttackContexts(result.currentAttackContexts || []);
    ctx.setPendingChoice(result.pendingChoice || null);
    ctx.setBattleNotice(result.battleNotice || "");
    ctx.setCurrentActionHeader(result.currentActionHeader || "");
    ctx.setCurrentActionLabel(result.currentActionLabel || "");
    ctx.redrawBattleBoards();
    if (result.pendingChoice) ctx.renderPendingChoice();
    else if (result.currentAttack.length) ctx.renderAttackChoices();
    else ctx.renderAttackLogText(result.battleNotice || "行動解決済み");
    return true;
  }

  function publishAction(type, actor, payload = {}) {
    if (!canPublish(actor)) return;

    const nextSeq = Number(ctx.getOnlineActionSeq?.() || 0) + 1;
    if (typeof ctx.setOnlineActionSeq === "function") ctx.setOnlineActionSeq(nextSeq);

    const now = Date.now();
    payload = withBattleResult(ctx, payload);
    const action = {
      actionId: nextSeq,
      actionSeq: nextSeq,
      actionKey: `${actor}:${nextSeq}:${now}:${Math.random()}`,
      actor,
      type,
      payload,
      createdAt: now
    };

    appliedActionKeys.add(action.actionKey);
    ctx.setLastAppliedActionId?.(nextSeq);

    return ctx.updateRoom(ctx.getOnlineRoomId(), {
      action,
      "meta/updatedAt": Date.now()
    });
  }

  function publishOnline2v2SnapshotAction(type, actor, payload = {}) {
    return publishAction(type, actor, payload);
  }

  function publishOnline2v2SlotAction(ownerPlayer, slotMode = "team", unitKey = null, slotKeys = null) {
    return publishAction("slot2v2", ownerPlayer, {
      slotMode,
      unitKey,
      slotKeys: slotKeys || null,
      criticalResults: collectCriticalResults()
    });
  }

  function publishOnline2v2SpecialAction(ownerPlayer, specialKey) {
    return publishAction("special2v2", ownerPlayer, { specialKey });
  }

  function publishOnline2v2ChoiceAction(choice, selectedValue) {
    const actor = choice?.ownerPlayer || ctx.getOnlineMyPlayer();
    return publishAction("choice2v2", actor, {
      source: choice?.source || null,
      choiceType: choice?.choiceType || null,
      selectedValue
    });
  }

  function publishOnline2v2QteAction(kind, index) {
    return publishAction("qte2v2", ctx.getOnlineMyPlayer(), { kind, index });
  }

  function publishOnline2v2CriticalBoostAction(ownerPlayer, unitKey = null) {
    return publishAction("criticalBoost2v2", ownerPlayer, { unitKey });
  }

  function publishOnline2v2EndTurnAction(actorPlayer) {
    return publishAction("endTurn2v2", actorPlayer, {});
  }

  function publishOnline2v2BattleEnd(winnerPlayer) {
    return publishAction("battleEnd2v2", winnerPlayer, { winner: winnerPlayer });
  }

  function publishOnline2v2TeamModeAction(ownerPlayer) {
    return publishAction("teamMode2v2", ownerPlayer, {});
  }

  function publishOnline2v2ActiveUnitAction(ownerPlayer, unitKey) {
    return publishAction("activeUnit2v2", ownerPlayer, { unitKey });
  }

  function publishOnline2v2FocusUnitAction(ownerPlayer, unitKey) {
    return publishAction("focusUnit2v2", ownerPlayer, { unitKey });
  }

  function publishOnline2v2TauntAction(ownerPlayer, targetUnitKey) {
    return publishAction("taunt2v2", ownerPlayer, { targetUnitKey });
  }

  function publishOnline2v2DuelAction(ownerPlayer, ownUnitKey) {
    return publishAction("duel2v2", ownerPlayer, { ownUnitKey });
  }

  function publishOnline2v2BreakthroughStartAction(initiatorPlayer) {
    return publishAction("breakthroughStart2v2", initiatorPlayer, { initiatorPlayer });
  }

  function publishOnline2v2BreakthroughBetAction(player, value) {
    return publishAction("breakthroughBet2v2", player, { player, value });
  }

  function publishOnline2v2BreakthroughResultAction(result) {
    return publishAction("breakthroughResult2v2", ctx.getOnlineMyPlayer(), { result });
  }

  function getCriticalTarget(action) {
    const team = ctx.getTeam(action.actor);
    const unitKey = action.payload?.unitKey;
    if (team && unitKey && team[unitKey]) return team[unitKey];
    return ctx.getPlayerState(action.actor);
  }

  function renderRemoteResult(result) {
    const message = result?.message || "";
    if (message && ctx.renderAttackLogText) ctx.renderAttackLogText(message);
    if (message && ctx.showPopup) ctx.showPopup(message);
    ctx.redrawBattleBoards();
  }

  function applyOnline2v2Action(action, battleSnapshot = null) {
    if (!ctx.isOnlineEnabled() || !action) return;
    if (ctx.getBattleMode() !== "online2v2") return;

    const actionKey = getActionKey(action);
    if (!actionKey) return;
    const sequence = Number(action.actionSeq ?? action.actionId ?? 0);
    const previous = Number(ctx.getLastAppliedActionId?.() || 0);
    const authoritative = action.payload?.resultVersion === 1;
    if (authoritative) {
      if (!Number.isSafeInteger(sequence) || sequence <= previous) return;
    } else {
      if (appliedActionKeys.has(actionKey)) return;
      appliedActionKeys.add(actionKey);
      if (sequence > 0) {
        ctx.setOnlineActionSeq?.(Math.max(Number(ctx.getOnlineActionSeq?.() || 0), sequence));
        ctx.setLastAppliedActionId?.(Math.max(previous, sequence));
      }
      if (sequence > 0 && sequence < previous && action.type === "manualSnapshot2v2") return;
      if (action.actor === ctx.getOnlineMyPlayer()) return;
    }

    ctx.setApplyingRemote(true);

    try {
      if (action.payload?.resultVersion === 1) {
        ctx.applyOnlineBattleSnapshot(readBattleResult(action, "online2v2"), { authoritativeAction: true });
        ctx.setOnlineActionSeq?.(Math.max(Number(ctx.getOnlineActionSeq?.() || 0), sequence));
        ctx.setLastAppliedActionId?.(sequence);
        // Breakthrough state and result UI are restored together by the snapshot.
        const winner = action.payload.resultWinner || (action.type === "battleEnd2v2" ? action.payload.winner : null);
        if (winner === "A" || winner === "B") ctx.finishBattle(winner);
        else if (["slot2v2", "special2v2", "choice2v2", "qte2v2", "endTurn2v2"].includes(action.type)) ctx.checkBattleEnd();
        return;
      }
      if (action.type === "manualSnapshot2v2") {
        if (battleSnapshot) ctx.applyOnlineBattleSnapshot(battleSnapshot, { authoritativeAction: true });
        return;
      }
      if (["slot2v2", "special2v2", "qte2v2", "endTurn2v2"].includes(action.type) && typeof action.payload?.resultSnapshotJson === "string") {
        if (applyUnicornResult(action.payload.resultSnapshotJson)) {
          if (["qte2v2", "endTurn2v2"].includes(action.type)) ctx.checkBattleEnd();
          return;
        }
      }
      if (action.type === "criticalBoost2v2") {
        const actor = getCriticalTarget(action);
        if (!actor) return;
        ctx.spendEvadeForCritical(actor);
        ctx.redrawBattleBoards();
        return;
      }

      if (action.type === "slot2v2") {
        const slotMode = action.payload?.slotMode || "team";
        const unitKey = action.payload?.unitKey || null;
        const slotKeys = action.payload?.slotKeys || {};
        const criticalResults = action.payload?.criticalResults || [];

        if (slotMode === "team") {
          ctx.executeTeamSlotRaw(slotKeys, { suppressOnlinePublish: true });
          applyCriticalResults(criticalResults);
          return;
        }

        ctx.executeSingleTeamSlotRaw(unitKey || slotMode, slotKeys, {
          suppressOnlinePublish: true
        });
        applyCriticalResults(criticalResults);
        return;
      }

      if (action.type === "teamMode2v2") {
        ctx.toggleTeamModeRaw(action.actor);
        return;
      }

      if (action.type === "activeUnit2v2") {
        ctx.setActiveUnitRaw(action.actor, action.payload?.unitKey);
        return;
      }

      if (action.type === "focusUnit2v2") {
        ctx.setFocusUnitRaw(action.actor, action.payload?.unitKey);
        return;
      }

      if (action.type === "taunt2v2") {
        const result = ctx.startTauntRaw(action.actor, action.payload?.targetUnitKey);
        renderRemoteResult(result);
        return;
      }

      if (action.type === "duel2v2") {
        const result = ctx.startDuelRaw(action.actor, action.payload?.ownUnitKey);
        renderRemoteResult(result);
        return;
      }

      if (action.type === "breakthroughStart2v2") {
        ctx.renderBreakthroughBetChoiceRaw({
          initiatorPlayer: action.payload?.initiatorPlayer,
          suppressOnlinePublish: true
        });
        return;
      }

      if (action.type === "breakthroughBet2v2") {
        ctx.applyBreakthroughBetRaw(action.payload?.player, action.payload?.value);
        return;
      }

      if (action.type === "breakthroughResult2v2") {
        ctx.renderBreakthroughResultRaw(action.payload?.result);
        return;
      }

      if (action.type === "special2v2") {
        const specialKey = action.payload?.specialKey;
        if (!specialKey) return;
        ctx.executeSpecialRaw(action.actor, specialKey);
        return;
      }

      if (action.type === "choice2v2") {
        ctx.resolvePendingChoiceRaw(action.payload?.selectedValue);
        return;
      }

      if (action.type === "qte2v2") {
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

      if (action.type === "endTurn2v2") {
        ctx.endTurnRaw();
        return;
      }

      if (action.type === "battleEnd2v2") {
        const winner = action.payload?.winner;
        if (winner) ctx.finishBattle(winner);
      }
    } catch (error) {
      console.error("オンライン2on2同期エラー", error);
      ctx.showPopup?.("同期データを適用できません。手動同期を行ってください。");
    } finally {
      ctx.setApplyingRemote(false);
    }
  }

  return {
    publishOnline2v2SnapshotAction,
    publishOnline2v2SlotAction,
    publishOnline2v2SpecialAction,
    publishOnline2v2ChoiceAction,
    publishOnline2v2QteAction,
    publishOnline2v2CriticalBoostAction,
    publishOnline2v2EndTurnAction,
    publishOnline2v2BattleEnd,
    publishOnline2v2TeamModeAction,
    publishOnline2v2ActiveUnitAction,
    publishOnline2v2FocusUnitAction,
    publishOnline2v2TauntAction,
    publishOnline2v2DuelAction,
    publishOnline2v2BreakthroughStartAction,
    publishOnline2v2BreakthroughBetAction,
    publishOnline2v2BreakthroughResultAction,
    applyOnline2v2Action
  };
}
