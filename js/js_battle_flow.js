import { startDaisyTurnStartAttacks } from "./js_daisy_turn_start.js";
import { tr } from "./js_i18n_battle.js";
import { isCalibarnStormSideStopped, suppressCalibarnStormActions, tickCalibarnStormSide, applyCalibarnWitchHalfHp } from "./js_calibarn_data_storm.js";
import { runCpuCalibarnTurnStart } from "./js_unit_rules_cpu_calibarn.js";

export function createBattleFlow(ctx) {
  function ensureActionState(state) {
    if (!state) return;

    if (typeof state.baseActionCount !== "number") {
      state.baseActionCount = 1;
    }

    if (typeof state.actionCount !== "number") {
      state.actionCount = state.baseActionCount;
    }
  }

  function resetActionCount(state) {
    if (!state) return;
    ensureActionState(state);
    state.actionCount = state.baseActionCount;
  }

  function canConsumeAction(state, amount = 1) {
    if (!state) return false;
    ensureActionState(state);

    if (
      ctx.twoVtwoAdapter &&
      ctx.isTeamBattleMode &&
      ctx.isTeamBattleMode()
    ) {
      const ownerPlayer = ctx.getCurrentPlayer();
      return ctx.twoVtwoAdapter.canConsumeAction(ownerPlayer, state, amount);
    }

    return state.actionCount >= amount;
  }

  function consumeActionCount(state, amount = 1) {
    if (!state) return;
    ensureActionState(state);

    if (ctx.getIsTestMode()) {
      return;
    }

    if (
      ctx.twoVtwoAdapter &&
      ctx.isTeamBattleMode &&
      ctx.isTeamBattleMode()
    ) {
      const ownerPlayer = ctx.getCurrentPlayer();
      ctx.twoVtwoAdapter.consumeAction(ownerPlayer, state, amount);
      return;
    }

    state.actionCount = Math.max(0, state.actionCount - amount);
  }

  function clampEvadeToMax(state) {
    if (!state || typeof state.evadeMax !== "number") return;

    const baseMax = state.evadeMax;
    const absoluteMax = typeof state.overEvadeAbsoluteMax === "number"
      ? state.overEvadeAbsoluteMax
      : 25;

    let clampMax = baseMax;

    if (state.overEvadeMode) {
      const redCap = typeof state.overEvadeCap === "number"
        ? state.overEvadeCap
        : baseMax;

      clampMax = Math.min(Math.max(baseMax, redCap), absoluteMax);
    }

    if (state.evade > clampMax) {
      state.evade = clampMax;
    }

    if (state.evade < 0) {
      state.evade = 0;
    }

    if (state.evade <= baseMax) {
      state.overEvadeMode = false;
      state.overEvadeCap = baseMax;
      state.overEvadeBaseMax = baseMax;
    } else {
      state.overEvadeMode = true;
      state.overEvadeCap = clampMax;
      state.overEvadeBaseMax = baseMax;
    }

    state.evadeGoldCap = state.overEvadeCap;
    state.evadeRedCap = state.overEvadeCap;
  }

  function clampTeamEvadeToMax(team) {
    if (!team) return;

    if (team.unit1) {
      clampEvadeToMax(team.unit1);
    }

    if (team.unit2) {
      clampEvadeToMax(team.unit2);
    }
  }

  function isAliveUnit(unit) {
    return unit && Number(unit.hp || 0) > 0 && unit.isDefeated !== true;
  }

  function pickRandomAliveUnitKey(team) {
    if (!team) return "unit1";

    const aliveKeys = ["unit1", "unit2"].filter((unitKey) => {
      return isAliveUnit(team[unitKey]);
    });

    if (aliveKeys.length <= 0) return "unit1";
    return aliveKeys[Math.floor(Math.random() * aliveKeys.length)];
  }

function setupCpu2v2TurnStart() {
    if (
      !ctx.getBattleMode ||
      !["vscpu2v2", "challenge2v2"].includes(ctx.getBattleMode()) ||
      ctx.getCurrentPlayer() !== "B"
    ) {
      return;
    }

    const cpuTeam = ctx.getTeam("B");

    if (cpuTeam) {
      const lockedFocus =
        ctx.twoVtwoTauntSystem &&
        typeof ctx.twoVtwoTauntSystem.getLockedFocusUnitKey === "function"
          ? ctx.twoVtwoTauntSystem.getLockedFocusUnitKey("B")
          : null;

      if (lockedFocus && cpuTeam[lockedFocus] && isAliveUnit(cpuTeam[lockedFocus])) {
        cpuTeam.focusUnitKey = lockedFocus;
        cpuTeam.activeUnitKey = lockedFocus;
      } else if (
        !ctx.twoVtwoTauntSystem ||
        typeof ctx.twoVtwoTauntSystem.canChangeFocus !== "function" ||
        ctx.twoVtwoTauntSystem.canChangeFocus("B")
      ) {
        const nextFocus = pickRandomAliveUnitKey(cpuTeam);
        cpuTeam.focusUnitKey = nextFocus;
        cpuTeam.activeUnitKey = nextFocus;
      }
    }

    const teamStartResult =
      typeof ctx.executeTeamTurnStartRules === "function"
        ? ctx.executeTeamTurnStartRules("B")
        : null;

    if (
      teamStartResult?.message &&
      typeof ctx.appendBattleNotice === "function"
    ) {
      ctx.appendBattleNotice(teamStartResult.message);
    }

    if (
      ctx.twoVtwoTauntSystem &&
      typeof ctx.twoVtwoTauntSystem.tryCpuAutoUse === "function"
    ) {
      const result = ctx.twoVtwoTauntSystem.tryCpuAutoUse("B");

      if (
        result?.message &&
        typeof ctx.appendBattleNotice === "function"
      ) {
        ctx.appendBattleNotice(result.message);
      }
    }
  }

  function executeSlot() {
    if (ctx.hasPendingChoice()) {
      ctx.renderPendingChoice();
      return;
    }

    if (ctx.getCurrentAttack?.().length > 0) { ctx.renderAttackChoices(); return; }
    if (startDaisyTurnStartAttacks(ctx)) {
      ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
      return;
    }
    const attacker = ctx.getPlayerState(ctx.getCurrentPlayer());
    if (!attacker) return;
    if (isCalibarnStormSideStopped(ctx, ctx.getCurrentPlayer())) {
      suppressCalibarnStormActions(ctx, ctx.getCurrentPlayer());
      ctx.showPopup("データストーム：このターンは行動停止");
      ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
      return;
    }

    const reservedStarted =
      ctx.processReservedActionsForTrigger &&
      ctx.processReservedActionsForTrigger(ctx.getCurrentPlayer(), "turn_start");

    if (reservedStarted) {
      ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
      return;
    }

    if (attacker.pendingReservedAttacks && attacker.pendingReservedAttacks.length > 0) {
      attacker.pendingReservedAttacks.forEach((reserved) => {
        reserved.delay = Number(reserved.delay || 0) - 1;
      });

      const readyIndex = attacker.pendingReservedAttacks.findIndex((reserved) => Number(reserved.delay || 0) <= 0);

      if (readyIndex >= 0) {
        const reserved = attacker.pendingReservedAttacks.splice(readyIndex, 1)[0];
        ctx.setCurrentAction(`${attacker.name} の予約攻撃`, reserved.label || "予約攻撃");
        ctx.setCurrentAttack(reserved.attacks || []);
        ctx.setCurrentAttackContext({
          ownerPlayer: ctx.getCurrentPlayer(),
          enemyPlayer: ctx.getOpponentPlayer(ctx.getCurrentPlayer()),
          slotKey: null,
          slotNumber: null,
          slotLabel: reserved.label || "予約攻撃",
          slotDesc: reserved.desc || "",
          totalCount: (reserved.attacks || []).length,
          hitCount: 0,
          evadeCount: 0,
          reservedAttack: true
        });
        ctx.redrawBattleBoards();
        ctx.renderAttackChoices();
        ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
        return;
      }
    }

    if (!attacker) return;

    ensureActionState(attacker);

    if (Number(attacker.pendingActionPenalty || 0) > 0) {
      const penalty = Math.min(attacker.actionCount, Number(attacker.pendingActionPenalty || 0));
      attacker.pendingActionPenalty = Math.max(0, Number(attacker.pendingActionPenalty || 0) - penalty);
      attacker.actionCount = Math.max(0, attacker.actionCount - penalty);

      ctx.redrawBattleBoards();
      ctx.renderAttackLogText(`${attacker.name} は行動不能：行動権-${penalty}`);

      if (!canConsumeAction(attacker, 1)) {
        ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
        return;
      }
    }

    if (!canConsumeAction(attacker, 1)) {
      ctx.showPopup("残り行動数が足りない");
      ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
      return;
    }

    const rollableSlotKeys = ctx.getRollableSlotKeys(attacker);
    if (!Array.isArray(rollableSlotKeys) || rollableSlotKeys.length === 0) {
      ctx.showPopup("使用可能なスロットがない");
      ctx.onSlotActionResolved?.(ctx.getCurrentPlayer(), null);
      return;
    }

    const ownerPlayer = ctx.getCurrentPlayer();
    const isAutoEnemyTurn =
      typeof ctx.isChallengeMode === "function" &&
      ctx.isChallengeMode() &&
      ownerPlayer === "B";

    if (
      isAutoEnemyTurn &&
      typeof ctx.executeCpuAutoSlotBatch === "function" &&
      Number(attacker.actionCount || 0) > 1
    ) {
      const handled = ctx.executeCpuAutoSlotBatch(ownerPlayer);
      if (handled) {
        return;
      }
    }

    const slotKey = rollableSlotKeys[
      Math.floor(Math.random() * rollableSlotKeys.length)
    ];

    const started = ctx.startSlotAction(ownerPlayer, slotKey);
    if (!started) {
      ctx.onSlotActionResolved?.(ownerPlayer, slotKey);
      return;
    }

    consumeActionCount(attacker, 1);

    if (ctx.onSlotActionResolved) {
      ctx.onSlotActionResolved(ownerPlayer, slotKey);
    }

    ctx.redrawBattleBoards();
  }

  function simulateSlot() {
    const attacker = ctx.getPlayerState(ctx.getCurrentPlayer());
    if (!attacker) return;

    const slotKey = ctx.getRandomSlotKey(attacker);
    const slot = ctx.getSlotByKey(attacker, slotKey);
    if (!slot) return;

    attacker.lastSlotKey = slotKey;

    ctx.showPopup(`出目: ${slot.label}`);
  }

  function endTurn() {
    if (ctx.hasPendingChoice()) {
      ctx.renderPendingChoice();
      return;
    }

    if (ctx.getCurrentAttack && ctx.getCurrentAttack().length > 0) {
      ctx.renderAttackChoices();
      ctx.showPopup("QTEを解決してからターン終了してください");
      return;
    }

    if (startDaisyTurnStartAttacks(ctx)) return;
    const actorPlayer = ctx.getCurrentPlayer();
    const enemyPlayer = ctx.getOpponentPlayer(actorPlayer);
    const actor = ctx.getPlayerState(actorPlayer);
    const enemyState = ctx.getPlayerState(enemyPlayer);

    if (!actor || !enemyState) return;

    actor.shieldActive = false;
    enemyState.shieldActive = false;

    // 離脱解除・追加装甲は発動したターンの終了まで。分散時も非選択機を含めて解除。
    const escapeUnits = [actor, enemyState];
    if (ctx.isTeamBattleMode?.()) {
      for (const player of [actorPlayer, enemyPlayer]) {
        const team = ctx.getTeam?.(player);
        if (team) escapeUnits.push(team.unit1, team.unit2);
      }
    }
    for (const unit of escapeUnits) {
      if (unit?.exiaAvalancheEscapeActive) unit.exiaAvalancheEscapeActive = false;
      if (unit?.unitId === "barbatos") unit.barbatosExtraArmorActive = false;
    }

let turnEndResult = { redraw: false, message: null, requestChoice: null };

if (ctx.isTeamBattleMode && ctx.isTeamBattleMode()) {
  const actorTeam = ctx.getTeam ? ctx.getTeam(actorPlayer) : null;

  if (actorTeam) {
    clampTeamEvadeToMax(actorTeam);

    if (ctx.twoVtwoTauntSystem && typeof ctx.twoVtwoTauntSystem.tickTeam === "function") {
      ctx.twoVtwoTauntSystem.tickTeam(actorTeam);
    }

    const teamUnits = [actorTeam.unit1, actorTeam.unit2].filter(Boolean);
    const turnEndMessages = [];

    teamUnits.forEach((unit) => {
      if (typeof ctx.tickCriticalBoosts === "function") {
        ctx.tickCriticalBoosts(unit);
      }

      unit.lastSlotKey = null;

      const result = ctx.executeUnitTurnEnd(unit, {
        ownerPlayer: actorPlayer,
        enemyPlayer,
        enemyPlayerLabel: `PLAYER ${enemyPlayer}`,
        enemyPredictableSlotKeys: ctx.getPredictableSlotKeys(enemyState),
        twoVtwoAdapter: ctx.twoVtwoAdapter || null
      });

      if (result?.message) turnEndMessages.push(result.message);

      if (!turnEndResult.requestChoice && result?.requestChoice) {
        turnEndResult.requestChoice = result.requestChoice;
      }

      turnEndResult.redraw = turnEndResult.redraw || !!result?.redraw;
    });

    turnEndResult.message = turnEndMessages.join("\n") || null;
  } else {
    clampEvadeToMax(actor);

    if (typeof ctx.tickCriticalBoosts === "function") {
      ctx.tickCriticalBoosts(actor);
    }

    actor.lastSlotKey = null;

    turnEndResult = ctx.executeUnitTurnEnd(actor, {
      ownerPlayer: actorPlayer,
      enemyPlayer,
      enemyPlayerLabel: `PLAYER ${enemyPlayer}`,
      enemyPredictableSlotKeys: ctx.getPredictableSlotKeys(enemyState),
      twoVtwoAdapter: ctx.twoVtwoAdapter || null
    });
  }
} else {
  clampEvadeToMax(actor);

  if (typeof ctx.tickCriticalBoosts === "function") {
    ctx.tickCriticalBoosts(actor);
  }

  actor.lastSlotKey = null;

  turnEndResult = ctx.executeUnitTurnEnd(actor, {
    ownerPlayer: actorPlayer,
    enemyPlayer,
    enemyPlayerLabel: `PLAYER ${enemyPlayer}`,
    enemyPredictableSlotKeys: ctx.getPredictableSlotKeys(enemyState),
    twoVtwoAdapter: ctx.twoVtwoAdapter || null
  });
}

    // 行動停止中も既存のターン終了処理を完了させてから残数を減らす。
    const witchResult = applyCalibarnWitchHalfHp(ctx, actorPlayer);
    if (witchResult.message) turnEndResult.message = [turnEndResult.message, witchResult.message].filter(Boolean).join("\n");
    tickCalibarnStormSide(ctx, actorPlayer);

    actor.isConfusedTurn = false;
    actor.confuseHits = 0;

    ctx.clearBattleNotice();
    ctx.clearCurrentAction();
    ctx.clearPendingChoice();

    ctx.setCurrentAttack([]);
    ctx.setCurrentAttackContext(null);
    ctx.setCurrentAttackContexts([]);

    ctx.setCurrentPlayer(enemyPlayer);

    // パイロットHP0・水星の魔女など、攻撃QTE外での撃墜も判定する。
    if (ctx.checkBattleEnd?.()) {
      ctx.redrawBattleBoards();
      return;
    }

    if (ctx.getCurrentPlayer() === "A") {
      ctx.setCurrentTurn(ctx.getCurrentTurn() + 1);
    }

    if (ctx.isTeamBattleMode()) {
      const nextTeam = ctx.getTeam(ctx.getCurrentPlayer());

      if (nextTeam) {
        nextTeam.modeChangeLockedThisTurn = false;
        nextTeam.activeUnitKey = nextTeam.focusUnitKey || "unit1";

        resetActionCount(nextTeam.unit1);
        if (nextTeam.unit2) resetActionCount(nextTeam.unit2);

        if (
          ctx.twoVtwoAdapter &&
          typeof ctx.twoVtwoAdapter.resetUnifiedActionCount === "function"
        ) {
          ctx.twoVtwoAdapter.resetUnifiedActionCount(nextTeam);
        }

        if (nextTeam.mode === "unified") {
          if (nextTeam.unit1) nextTeam.unit1.actionCount = 0;
          if (nextTeam.unit2) nextTeam.unit2.actionCount = 0;
        }

        if (!suppressCalibarnStormActions(ctx, ctx.getCurrentPlayer())) {
          const cpuNotice = !turnEndResult.requestChoice ? runCpuCalibarnTurnStart(ctx, ctx.getCurrentPlayer()) : null;
          if (cpuNotice) turnEndResult.message = [turnEndResult.message, cpuNotice].filter(Boolean).join("\n");
          if (!isCalibarnStormSideStopped(ctx, ctx.getCurrentPlayer())) setupCpu2v2TurnStart();
        }
      }
    } else {
      const nextActor = ctx.getPlayerState(ctx.getCurrentPlayer());
      resetActionCount(nextActor);
      if (!suppressCalibarnStormActions(ctx, ctx.getCurrentPlayer()) && !turnEndResult.requestChoice) {
        const cpuNotice = runCpuCalibarnTurnStart(ctx, ctx.getCurrentPlayer());
        if (cpuNotice) turnEndResult.message = [turnEndResult.message, cpuNotice].filter(Boolean).join("\n");
      }
    }

    const attackLog = document.getElementById("attackLog");
    if (attackLog) {
      const stormMessage = isCalibarnStormSideStopped(ctx, ctx.getCurrentPlayer()) ? "データストーム：全行動権無効（ターン送り可能）" : null;
      const rawLog = [turnEndResult.message, stormMessage].filter(Boolean);
      ctx.captureTurnEndLog?.(rawLog.join("\n") || "バトル開始待機中");
      attackLog.textContent = rawLog.map(tr).join("\n") || "バトル開始待機中";
    }

    ctx.redrawBattleBoards();

    if (turnEndResult.requestChoice) {
      ctx.handleChoiceRequest(turnEndResult.requestChoice);
      return;
    }

    if (startDaisyTurnStartAttacks(ctx)) return;

    if (ctx.isChallengeMode && ctx.isChallengeMode() && ctx.getCurrentPlayer() === "B" && !isCalibarnStormSideStopped(ctx, "B")) {
      if (ctx.isTeamBattleMode && ctx.isTeamBattleMode() && ctx.executeTeamSlot) {
        ctx.executeTeamSlot();
        return;
      }

      executeSlot();
      return;
    }
  }

  return {
    ensureActionState,
    resetActionCount,
    canConsumeAction,
    consumeActionCount,
    clampEvadeToMax,
    clampTeamEvadeToMax,
    executeSlot,
    simulateSlot,
    endTurn
  };
}
