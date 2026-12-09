import { isCalibarnStormStopped } from "./js_calibarn_data_storm.js";

export function createSpecialActionController(ctx) {
  function getActorUnitKey(playerKey, actor) {
    const team = ctx.getTeam?.(playerKey) || ctx.twoVtwoAdapter?.getOwnerTeam?.(playerKey);
    if (!team || !actor) return null;
    if (team.unit1 === actor) return "unit1";
    if (team.unit2 === actor) return "unit2";
    return null;
  }

  function getSpecialAttackScope(playerKey, actor) {
    const ownerUnitKey = getActorUnitKey(playerKey, actor);

    if (!ownerUnitKey) {
      return {
        ownerUnitKey: null,
        currentAttackContext: ctx.getCurrentAttackContext(),
        currentAttack: ctx.getCurrentAttack()
      };
    }

    const contexts = typeof ctx.getCurrentAttackContexts === "function"
      ? ctx.getCurrentAttackContexts()
      : [];

    const matchedContext = Array.isArray(contexts)
  ? contexts.find(context =>
      context &&
      context.ownerPlayer === playerKey &&
      (
        context.attacker === actor ||
        (ownerUnitKey && context.ownerUnitKey === ownerUnitKey)
      )
    )
  : null;

    if (!matchedContext?.groupId) {
      return {
        ownerUnitKey,
        currentAttackContext: ctx.getCurrentAttackContext(),
        currentAttack: ctx.getCurrentAttack()
      };
    }

    const allAttacks = Array.isArray(ctx.getCurrentAttack?.())
      ? ctx.getCurrentAttack()
      : [];

    const scopedAttacks = allAttacks.filter(attack => attack.groupId === matchedContext.groupId);

    return {
      ownerUnitKey,
      currentAttackContext: matchedContext,
      currentAttack: scopedAttacks.length > 0 ? scopedAttacks : allAttacks
    };
  }

  function normalizeCanExecuteArgs(special, thirdArg = null, fourthArg = null) {
    const thirdIsSpecialKey = typeof thirdArg === "string";
    return {
      specialKey: thirdIsSpecialKey ? thirdArg : special?.key || null,
      stateOverride: thirdIsSpecialKey ? fourthArg : thirdArg
    };
  }

  function canExecuteSpecialForPlayer(playerKey, special, thirdArg = null, fourthArg = null) {
    if (!special || special.actionType === "auto") {
      return false;
    }

    if (ctx.hasPendingChoice()) {
      return false;
    }

    const args = normalizeCanExecuteArgs(special, thirdArg, fourthArg);
    const actor = args.stateOverride || ctx.getPlayerState(playerKey);
    if (!actor || isCalibarnStormStopped(actor)) return false;

    const resolvedSpecialKey = args.specialKey || special.key || null;
    if (!resolvedSpecialKey) return false;

    const scope = getSpecialAttackScope(playerKey, actor);
    const scopedAttack = scope.currentAttack || [];
    const scopedContext = scope.currentAttackContext || null;

    const timing = special.timing || "self";
    const activeQte = ctx.getCurrentAttackContext();
    const isInterrupt = activeQte?.interruptAttack === true;
    const isQteDefender = isInterrupt ? playerKey === activeQte.enemyPlayer : playerKey !== ctx.getCurrentPlayer();
    const isQteAttacker = isInterrupt ? playerKey === activeQte.ownerPlayer : playerKey === ctx.getCurrentPlayer();

    if (
      special.effectType === "jegan_request_arms" &&
      ctx.getCurrentAttack().length > 0 &&
      isQteDefender
    ) {
      const availability = ctx.executeUnitCanUseSpecial(actor, resolvedSpecialKey, {
        ownerPlayer: playerKey,
        enemyPlayer: ctx.getOpponentPlayer(playerKey),
        enemyState: ctx.getPlayerState(ctx.getOpponentPlayer(playerKey)),
        ownerUnitKey: scope.ownerUnitKey,
        currentAttackContext: scopedContext,
        currentAttack: scopedAttack,
        twoVtwoAdapter: ctx.twoVtwoAdapter || null
      });

      return availability.allowed !== false;
    }

    let timingAllowed = false;

    if (special.effectType === "barbatos_combo") {
      const ownTurn = playerKey === ctx.getCurrentPlayer();
      const noQte = ctx.getCurrentAttack().length === 0;
      const ownQte = !isInterrupt && scopedContext?.ownerPlayer === playerKey &&
        (!scope.ownerUnitKey || scopedContext.ownerUnitKey === scope.ownerUnitKey || scopedContext.attacker === actor) &&
        scopedAttack.some(attack => !scopedContext.groupId || attack.groupId === scopedContext.groupId);
      timingAllowed = ownTurn && (noQte || ownQte);
    } else if (timing === "self") {
      timingAllowed = playerKey === ctx.getCurrentPlayer() && ctx.getCurrentAttack().length === 0;
    } else if (timing === "reaction") {
      timingAllowed = isQteDefender && ctx.getCurrentAttack().length > 0;
    } else if (timing === "attack") {
      timingAllowed = isQteAttacker && ctx.getCurrentAttack().length > 0;
    }

    if (!timingAllowed) {
      return false;
    }

    const checkAvailability = () => ctx.executeUnitCanUseSpecial(actor, resolvedSpecialKey, {
        ownerPlayer: playerKey,
        enemyPlayer: ctx.getOpponentPlayer(playerKey),
        enemyState: ctx.getPlayerState(ctx.getOpponentPlayer(playerKey)),
        ownerUnitKey: scope.ownerUnitKey,
        currentAttackContext: scopedContext,
        currentAttack: scopedAttack,
        twoVtwoAdapter: ctx.twoVtwoAdapter || null
      });
    // Unicorn and Calibarn query the shared evade via the adapter themselves.
    const availability = /^(unicorn_|calibarn_)/.test(String(special.effectType || ""))
      ? checkAvailability()
      : ctx.withUnifiedEvadeForCheck(playerKey, actor, checkAvailability);

    return availability.allowed !== false;
  }

  function handleChoiceRequest(requestChoice) {
    if (!requestChoice) return;
    ctx.setPendingChoice({ ...requestChoice });
    ctx.redrawBattleBoards();
    ctx.renderPendingChoice();
  }

  function executeSpecial(ownerPlayer, specialKey) {
    if (ctx.isOnlineEnabled()) {
      if (ctx.isOnlineSpectator && ctx.isOnlineSpectator()) {
        ctx.showPopup("観戦中は特殊行動を実行できません");
        return;
      }

      if (ownerPlayer !== ctx.getOnlineMyPlayer()) {
        ctx.showPopup("相手側の特殊行動は操作できません");
        return;
      }
    }

    if (ctx.beginOnlineAction && !ctx.beginOnlineAction()) return;
    const result = ctx.executeSpecialRaw(ownerPlayer, specialKey);
    ctx.publishOnlineSpecialAction(ownerPlayer, specialKey);
    return result;
  }

  function resolvePendingChoice(selectedValue) {
    const choice = ctx.getPendingChoice();

    if (ctx.isOnlineEnabled()) {
      if (ctx.isOnlineSpectator && ctx.isOnlineSpectator()) {
        ctx.showPopup("観戦者は選択操作できません");
        return;
      }

      if (choice) {
        const ownerPlayer = choice.ownerPlayer;
        if (ownerPlayer !== ctx.getOnlineMyPlayer()) {
          ctx.showPopup("選択権のあるプレイヤーのみ操作できます");
          return;
        }
      }
    }

    if (!choice) return;
    if (ctx.beginOnlineAction && !ctx.beginOnlineAction()) return;
    const result = ctx.resolvePendingChoiceRaw(selectedValue);
    ctx.publishOnlineChoiceAction(choice, selectedValue);
    return result;
  }

  return {
    canExecuteSpecialForPlayer,
    handleChoiceRequest,
    executeSpecial,
    resolvePendingChoice
  };
}
