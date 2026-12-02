// Isolated headless 1on1 regression / chat-play adapter.
 // Not imported by index.html. Combat, forms, QTE, specials and turn rules are the real modules.
import * as runtime from "../js/js_unit_runtime.js";
import * as system from "../js/js_battle_system.js";
import { createActionLayer } from "../js/js_action_layer.js";
import { createAttackResolution } from "../js/js_attack_resolution.js";
import { createBattleFlow } from "../js/js_battle_flow.js";
import { createSpecialActionController } from "../js/js_special_action_controller.js";
import { create2v2Adapter } from "../js/js_2on2_adapter.js";
import { createQteController } from "../js/js_qte_controller.js";
import { shining_gundam } from "../js/js_units_shining_gundam.js";
import { unicorn_gundam } from "../js/js_units_unicorn_gundam.js";

export function createChatDuel({ unitA = shining_gundam, unitB = unicorn_gundam, allowForced = false } = {}) {
  const states = { A: runtime.createBattleState(unitA), B: runtime.createBattleState(unitB) };
  let player = "A", turn = 1, attacks = [], attackContext = null, attackContexts = [];
  let choice = null, logs = [], currentAction = [], winner = null;
  const adapter = create2v2Adapter({ getTeam: () => null, isTeamBattleMode: () => false });
  const redraw = () => Object.values(states).forEach(state => runtime.applyUnitDerivedState(state));
  const ctx = {
    ...runtime,
    getBattleMode: () => "1v1",
    getCurrentPlayer: () => player, setCurrentPlayer: value => { player = value; },
    getCurrentTurn: () => turn, setCurrentTurn: value => { turn = value; },
    getIsTestMode: () => false, isTeamBattleMode: () => false, isChallengeMode: () => false,
    isUnifiedTeam: () => false, isOnlineEnabled: () => false,
    getTeam: () => null, getPlayerState: side => states[side], getCombatTargetState: side => states[side],
    getOpponentPlayer: side => side === "A" ? "B" : "A", twoVtwoAdapter: adapter,
    withUnifiedEvadeForCheck: (side, state, fn) => fn(),
    getCurrentAttack: () => attacks, setCurrentAttack: value => { attacks = value; },
    getCurrentAttackContext: () => attackContext, setCurrentAttackContext: value => { attackContext = value; },
    getCurrentAttackContexts: () => attackContexts, setCurrentAttackContexts: value => { attackContexts = value; },
    hasPendingChoice: () => !!choice, getPendingChoice: () => choice,
    setPendingChoice: value => { choice = value; }, clearPendingChoice: () => { choice = null; },
    handleChoiceRequest: value => { choice = value; }, redrawBattleBoards: redraw,
    renderAttackChoices: () => {}, renderPendingChoice: () => {},
    renderAttackLogText: message => logs.push(message), appendBattleNotice: message => logs.push(message),
    showPopup: message => logs.push(message), setTurnEndLog: message => logs.push(message),
    setCurrentAction: (...values) => { currentAction = values; }, clearCurrentAction: () => { currentAction = []; },
    clearBattleNotice: () => {}, resolveTakeHit: system.takeHit, resolveEvadeAttack: system.evadeAttack,
    finishBattle: side => { winner = side; }, publishOnlineSpecialAction: () => {},
    publishOnlineChoiceAction: () => {}, publishOnlineQteAction: () => {},
    checkBattleEnd: () => {
      if (states.A.hp <= 0) winner = "B";
      else if (states.B.hp <= 0) winner = "A";
      return !!winner;
    },
    autoResolveBossQteIfNeeded: () => false, getBattleNotice: () => "",
    getCurrentActionHeader: () => currentAction[0], getCurrentActionLabel: () => currentAction[1],
    renderAttackChoicesUI: () => {}
  };
  const flow = createBattleFlow(ctx);
  Object.assign(ctx, {
    ensureActionState: flow.ensureActionState, canConsumeAction: flow.canConsumeAction,
    consumeActionCount: flow.consumeActionCount
  });
  const layer = createActionLayer(ctx), resolution = createAttackResolution(ctx);
  Object.assign(ctx, {
    startSlotAction: layer.startSlotAction, processReservedActionsForTrigger: layer.processReservedActionsForTrigger,
    executeSpecialRaw: layer.executeSpecial, resolvePendingChoiceRaw: layer.resolvePendingChoice,
    attackTakeHit: resolution.takeHit, attackEvadeAttack: resolution.evadeAttack,
    attackSupportDefenseAttack: resolution.supportDefenseAttack,
    finishCurrentAttackResolutionRaw: resolution.finishCurrentAttackResolution
  });
  const specials = createSpecialActionController(ctx);
  Object.assign(ctx, {
    canExecuteSpecialForPlayer: specials.canExecuteSpecialForPlayer,
    handleChoiceRequest: specials.handleChoiceRequest
  });
  const qte = createQteController(ctx);
  ctx.renderAttackChoices = qte.renderAttackChoices;
  redraw();

  const snapshot = () => JSON.parse(JSON.stringify({
    turn, player, winner, units: Object.fromEntries(Object.entries(states).map(([side, state]) => [side, {
      name: state.name, form: state.formId, hp: state.hp, maxHp: state.maxHp, evade: state.evade,
      evadeMax: state.evadeMax, critical: runtime.getCriticalRate(state), action: state.actionCount,
      lastSlot: state.lastSlotKey, status: state.statusList,
      slots: state.rollableSlotOrder.map(key => ({ key, label: state.slots[key].label, desc: state.slots[key].desc })),
      specials: state.specialOrder.map(key => ({ key, name: state.specials[key].name,
        enabled: specials.canExecuteSpecialForPlayer(side, state.specials[key], key), desc: state.specials[key].desc }))
    }])), attacks, attackContext, choice, currentAction, logs
  }));

  function act(op) {
    logs = [];
    if (winner) throw new Error("battle finished");
    const index = op.index ?? 0;
    switch (op.type) {
      case "slot":
        if (attacks.length || choice) throw new Error("resolve pending action");
        if (op.forced && !allowForced) throw new Error("forced rolls are regression tests only");
        flow.executeSlot(op.forced ? { forcedSlotKey: op.forced } : {});
        break;
      case "special":
        if (!states[op.side]?.specials?.[op.key]) throw new Error("unknown special");
        specials.executeSpecial(op.side, op.key);
        break;
      case "choice":
        if (!choice) throw new Error("no pending choice");
        if (choice.slotKeys && !choice.slotKeys.includes(op.key)) throw new Error("invalid slot choice");
        if (choice.choices && !choice.choices.some(item => item.value === op.key)) throw new Error("invalid choice");
        specials.resolvePendingChoice(op.key);
        break;
      case "hit":
      case "evade":
        if (!Number.isInteger(index) || !attacks[index]) throw new Error("no attack at index");
        if (op.side && op.side !== attackContext?.enemyPlayer) throw new Error("not defending side");
        if (op.type === "hit") qte.takeHit(index);
        else qte.evadeAttack(index);
        break;
      case "end":
        flow.endTurn();
        break;
      case "critical":
        if (player !== op.side) throw new Error("not current player");
        runtime.spendEvadeForCritical(states[op.side]);
        redraw();
        break;
      case "sim":
        flow.simulateSlot();
        break;
      default: throw new Error("unknown command");
    }
    ctx.checkBattleEnd();
    return snapshot();
  }

  return { snapshot, act };
}

// Seeded replay for isolated tests / conversational continuation only. Never called by the game.
export function replayChatDuel(actions = [], seed = 20261202, options = {}) {
  let n = Number(seed) >>> 0;
  const originalRandom = Math.random;
  Math.random = () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
  try {
    const duel = createChatDuel(options);
    const history = actions.map(action => duel.act(action));
    return { snapshot: duel.snapshot(), history, seed, actions };
  } finally {
    Math.random = originalRandom;
  }
}
