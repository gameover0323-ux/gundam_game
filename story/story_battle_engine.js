import { createBattleState as createNormalBattleState, getRollableSlotKeys, getSlotByKey, getSlotNumberFromKey, clampGoldEvadeAtTurnEnd } from "../js/js_unit_runtime.js";
import { create2v2TauntController } from "../js/js_2on2_taunt_controller.js";
import { create2v2BreakthroughController } from "../js/js_2on2_breakthrough_controller.js";
import { create2v2Helpers } from "../js/js_2on2_helpers.js";
import { create2v2Adapter } from "../js/js_2on2_adapter.js";
import {
  renderPlayerState,
  renderPlayerState2v2,
  renderAttackChoicesUI,
  renderTeamUnitChoice
} from "../js/js_ui.js";

import { getStoryCreateUnit } from "./story_units.js";
import { training_machine } from "../js/js_units_training_machine.js";

const SLOT_KEYS = ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function randomSlotNumber() {
  return Math.floor(Math.random() * 6) + 1;
}

function getForm(unit) {
  return unit?.forms?.[unit.defaultFormId || "normal"] || unit?.forms?.normal || {};
}

function getSlotLabel(slot) {
  return slot?.label || "未設定";
}

function getSlotDesc(slot) {
  return slot?.desc || slot?.detail || "詳細なし";
}

function getSlotKeyFromNumber(slotNumber) {
  return `slot${Number(slotNumber) || 1}`;
}

function createBattleState(unit, options = {}) {
  const form = getForm(unit);
  const state = createNormalBattleState(unit);
  state.id = unit.id;
  state.storyInternalHp = state.hp;
  state.storyMaskHp = !!form.displayHp || options.maskHp === true;
  state.storyCriticalRate = Number(form.criticalRate ?? options.defaultCriticalRate ?? 5);
  refreshStoryStatus(state);
  return state;
}

function refreshStoryStatus(state) {
  if (!state) return;

  const status = [];
  if (Number(state.storyEnergyMax || 0) > 0) {
    status.push(`EN ${state.storyEnergy}/${state.storyEnergyMax}`);
  }

  state.statusList = status;
}

function updateTeamUnifiedState(team) {
  if (!team) return;
  team.unified = {
    baseHpA: Number(team.unit1?.hp || 0),
    baseHpB: Number(team.unit2?.hp || 0),
    totalDamage: 0, healA: 0, healB: 0,
    baseActionCount: 1, actionCount: 1
  };
}

function makeAttackFromSlot(unit, slotNumber, slot) {
  const effect = slot?.effect || {};
  const count = Math.max(1, Number(effect.count || 1));

  if (effect.type !== "attack") return [];

  return Array.from({ length: count }, (_, index) => ({
    damage: Number(effect.damage || 0),
    type: effect.attackType || "shoot",
    beam: effect.beam === true,
    ignoreReduction: effect.ignoreReduction === true,
    cannotEvade: effect.cannotEvade === true,
    criticalHit: effect.criticalHit === true,
    sourceLabel: `${unit.name}の行動`,
    slotLabel: `${slotNumber}.${getSlotLabel(slot)}`,
    shotIndex: index + 1,
    ownerUnitKey: null
  }));
}

function getSlotTotalDamage(slot) {
  const effect = slot?.effect || {};
  if (effect.type !== "attack") return 0;
  return Number(effect.damage || 0) * Math.max(1, Number(effect.count || 1));
}

function applySimpleSlotEffect(unit, slotNumber, slot) {
  const effect = slot?.effect || {};

  if (effect.type === "evade") {
    const amount = Number(effect.amount || 0);
    unit.evade = Number(unit.evade || 0) + amount;
    return `${unit.name} ${slotNumber}.${getSlotLabel(slot)}\n${unit.name}の回避が${amount}増加`;
  }

  if (effect.type === "heal") {
    const amount = Number(effect.amount || 0);
    const before = Number(unit.hp || 0);
    unit.hp = Math.min(Number(unit.maxHp || before), before + amount);
    unit.storyInternalHp = unit.hp;
    return `${unit.name} ${slotNumber}.${getSlotLabel(slot)}\n${unit.name}のHPを${unit.hp - before}回復`;
  }

  return `${unit.name} ${slotNumber}.${getSlotLabel(slot)}\n効果なし`;
}

export function createStoryBattleEngine() {
  let root = null;

  let playerA = null;
  let playerB = null;

  let teamA = null;
  let teamB = null;
  let twoVtwoPhase = "taunt";
  
let tutorialCurrentPlayer = "A";
  
  let pendingAttack = null;
  let actionCount = 1;
  let turnCount = 1;

  let forcedPlayerSlots = [];
  let forcedEnemySlots = [];
  let forcedEnemyTeamSlots = [];

  let twoVtwoFreeMode = false;
  let tutorialTeamEnemyTurnCount = 0;

  let allowedActions = new Set();
  let handlers = {};
  const getTeam = side => side === "A" ? teamA : teamB;
  const getOpponentPlayer = side => side === "A" ? "B" : "A";
  const teamHelpers = create2v2Helpers({ getBattleMode: () => "2v2", getTeam });
  const twoVtwoAdapter = create2v2Adapter({ getTeam, isTeamBattleMode: () => true, ...teamHelpers });
  const tutorialTaunt = create2v2TauntController({
    getBattleMode: () => "2v2", getTeam, getOpponentPlayer,
    getCurrentPlayer: () => tutorialCurrentPlayer,
    hasPendingChoice: () => false, hasCurrentAttack: () => !!pendingAttack,
    exitUnified: teamHelpers.exitUnified
  });
  function canUseTutorialTaunt(side) {
    const action = twoVtwoPhase === "taunt" && side === "A" ? "taunt" :
      twoVtwoPhase === "duelReady" && side === "B" ? "duel" :
      twoVtwoPhase === "duel" && side === "A" ? "breakthrough" : null;
    return !!action && isAllowed(action) && tutorialTaunt.canUse(side);
  }

  function emit(name, payload = {}) {
    if (typeof handlers[name] === "function") handlers[name](payload);
  }

  function on(name, handler) {
    handlers[name] = handler;
  }

  function clearHandlers() {
    handlers = {};
  }

  function allow(actions) {
    allowedActions = new Set(actions || []);
    refreshButtons();
  }

  function isAllowed(action) {
  if (allowedActions.has("__tutorial_locked__")) {
    return false;
  }

  if (allowedActions.size === 0) return true;
  return allowedActions.has(action);
  }

  function refreshButtons() {
    const buttonMap = [
      ["storyExecuteSlotBtn", "slot"],
      ["storyTeamSlotBtn", "teamSlot"],
      ["storyUnit1SlotBtn", "teamSingle"],
      ["storyUnit2SlotBtn", "teamSingle"],
      ["storySimulateBtn", "sim"],
      ["storyEndTurnBtn", "end"],
      ["storyNext2v2Btn", "next2v2"]
    ];

    buttonMap.forEach(([id, action]) => {
      const btn = document.getElementById(id);
      if (!btn) return;

      if (id === "storyEndTurnBtn") {
        btn.disabled = allowedActions.size > 0 && !(allowedActions.has("end") || allowedActions.has("endOnly"));
        return;
      }

      btn.disabled = allowedActions.size > 0 && !allowedActions.has(action);
    });

    document.querySelectorAll("#storyBattleRoot .criticalBoostBtn").forEach(btn => {
      btn.disabled = allowedActions.size > 0 && !allowedActions.has("critical");
    });

    document.querySelectorAll("#storyBattleRoot .hitBtn").forEach(btn => {
      btn.disabled = allowedActions.size > 0 && !allowedActions.has("hit");
    });

    document.querySelectorAll("#storyBattleRoot .evadeBtn").forEach(btn => {
      btn.disabled = allowedActions.size > 0 && !allowedActions.has("evade");
    });

    document.querySelectorAll("#storyBattleRoot .supportDefenseBtn").forEach(btn => {
      btn.disabled = allowedActions.size > 0 && !allowedActions.has("cover");
    });

    document.querySelectorAll("#storyBattleRoot .teamModeBtn").forEach(btn => {
      btn.disabled = allowedActions.size > 0 && !allowedActions.has("style");
    });

document.querySelectorAll("#storyBattleRoot .switchUnitBtn").forEach(btn => {
  btn.disabled = allowedActions.size > 0 && !allowedActions.has("switch");
});

document.querySelectorAll("#storyBattleRoot .focusUnitBtn").forEach(btn => {
  btn.disabled = allowedActions.size > 0 && !allowedActions.has("focus");
});
    
    for (const side of ["A", "B"]) {
      document.querySelectorAll("#storyPlayer" + side + " .tauntSystemBtn").forEach(btn => {
        btn.disabled = !canUseTutorialTaunt(side);
      });
    }
    document.querySelectorAll("#storyBattleRoot [data-breakthrough-player]").forEach(btn => {
      btn.disabled = btn.dataset.breakthroughPlayer !== "A" || !isAllowed("breakthroughBet");
    });
  }

  function setLog(text) {
    const log = document.getElementById("storyAttackLog");
    if (log) log.textContent = String(text || "");
  }

  function setExtraPanel(html) {
    const panel = document.getElementById("storyBattleExtraPanel");
    if (panel) panel.innerHTML = html || "";
    refreshButtons();
  }

 function clearHighlight() {
  document.querySelectorAll("#storyBattleRoot .story-highlighted").forEach(el => {
    el.classList.remove("story-highlighted");
  });
}

function highlightSmallTextLine(rootSelector, matcher) {
  const roots = document.querySelectorAll(rootSelector);
  roots.forEach(root => {
    const candidates = [...root.querySelectorAll("*")].filter(el => {
      const text = String(el.textContent || "").trim();
      return el.children.length === 0 && matcher(text);
    });

    candidates.forEach(el => el.classList.add("story-highlighted"));
  });
}

function setHighlight(selector) {
  clearHighlight();
  if (!selector) return;

if (selector === "__storyHpLines") {
  highlightSmallTextLine("#storyPlayerA,#storyPlayerB", text => text.startsWith("HP:"));
  return;
}

if (selector === "__storyPlayerAHpLines") {
  highlightSmallTextLine("#storyPlayerA", text => text.startsWith("HP:"));
  return;
}

if (selector === "__storyEvadeLines") {
  highlightSmallTextLine("#storyPlayerA,#storyPlayerB", text => text.startsWith("回避:"));
  return;
}

if (selector === "__storyPlayerAEvadeLines") {
  highlightSmallTextLine("#storyPlayerA", text => text.startsWith("回避:"));
  return;
}

if (selector === "__storyPlayerAEnergyLines") {
  highlightSmallTextLine("#storyPlayerA", text => text.startsWith("EN "));
  return;
}

  document.querySelectorAll(selector).forEach(el => {
    el.classList.add("story-highlighted");
  });
}
  function forceNextPlayerSlot(slotNumber) {
    forcedPlayerSlots.push(Number(slotNumber));
  }

  function forceNextEnemySlot(slotNumber) {
    forcedEnemySlots.push(Number(slotNumber));
  }

  function forceNextEnemyTeamSlots(unit1SlotNumber, unit2SlotNumber) {
    forcedEnemyTeamSlots.push({
      unit1: Number(unit1SlotNumber),
      unit2: Number(unit2SlotNumber)
    });
  }

  function nextPlayerSlot() {
    return forcedPlayerSlots.length ? forcedPlayerSlots.shift() : randomSlotNumber();
  }

  function nextEnemySlot() {
    return forcedEnemySlots.length ? forcedEnemySlots.shift() : randomSlotNumber();
  }

  function nextEnemyTeamSlots() {
    if (forcedEnemyTeamSlots.length) return forcedEnemyTeamSlots.shift();

    if (forcedEnemySlots.length >= 2) {
      return {
        unit1: forcedEnemySlots.shift(),
        unit2: forcedEnemySlots.shift()
      };
    }

    if (forcedEnemySlots.length === 1) {
      return {
        unit1: forcedEnemySlots.shift(),
        unit2: randomSlotNumber()
      };
    }

    if (!twoVtwoFreeMode && tutorialTeamEnemyTurnCount === 0) {
      return { unit1: 3, unit2: 4 };
    }

    return {
      unit1: randomSlotNumber(),
      unit2: randomSlotNumber()
    };
  }

  function makePlayerHandlers() {
    return {
      getCriticalRate: state => Number(state.storyCriticalRate ?? 5),

      onCriticalBoost: state => {
        if (!isAllowed("critical")) return;
        spendCritical(state);
      },

      onSlotClick: slot => {
        setLog(getSlotDesc(slot));
      },

      onSpecialDesc: special => {
        setLog(special?.desc || "詳細なし");
      },

      onSpecialExec: () => {
        setLog("チュートリアル中は特殊行動の実行を制限しています。");
      },

      canExecuteSpecial: () => false
    };
  }

 function make2v2Handlers(team, side) {
    return {
      getCriticalRate: state => Number(state?.storyCriticalRate ?? 5),

      onCriticalBoost: state => {
        if (!isAllowed("critical")) return;
        spendCritical(state);
      },

      onSlotClick: slot => {
        setLog(getSlotDesc(slot));
      },

      onSpecialDesc: special => {
        setLog(special?.desc || "詳細なし");
      },

      onSpecialExec: () => {
        setLog("チュートリアル中は特殊行動の実行を制限しています。");
      },

      canExecuteSpecial: () => false,
      canChangeFocus: isAllowed("focus") && !pendingAttack && twoVtwoPhase !== "duelReady",
      onSwitchActiveUnit: unitKey => {
        if (!isAllowed("switch") || pendingAttack) return;
        team.activeUnitKey = unitKey;
        redraw2v2();
      },
      onSwitchFocusUnit: unitKey => {
        if (!isAllowed("focus") || pendingAttack || twoVtwoPhase === "duelReady") return;
        team.focusUnitKey = unitKey;
        redraw2v2();
      },
      onToggleTeamMode: () => {
        if (!isAllowed("style") || pendingAttack) return;
        if (team.mode === "unified") teamHelpers.exitUnified(team);
        else teamHelpers.enterUnified(team);
        redraw2v2();
        emit("style");
      },
      canUseTauntSystem: () => canUseTutorialTaunt(side),
      getTauntButtonLabel: () => tutorialTaunt.getButtonLabel(side),
      onTauntSystemButton: () => {
        if (!canUseTutorialTaunt(side)) return;
        if (twoVtwoPhase === "duel") {
          renderBreakthroughChoice();
          emit("breakthrough");
        } else if (twoVtwoPhase === "duelReady") {
          renderDuelChoice();
          emit("duel");
        } else {
          renderTauntChoice();
          emit("taunt");
        }
      },
      isTauntTarget: unitKey => tutorialTaunt.isTauntTarget(side, unitKey),
      isDuelTarget: unitKey => tutorialTaunt.isDuelTarget(side, unitKey)
    };
  }

  function renderOneOnOneTraining({ root: targetRoot, free = false } = {}) {
    root = targetRoot || document.getElementById("storyModeRoot");
    if (!root) return;

    const proto = getStoryCreateUnit("proto_create_gundam");

    teamA = teamB = null;
    playerA = createBattleState(proto, { defaultCriticalRate: 5 });
    playerB = createBattleState(training_machine, { defaultCriticalRate: free ? 5 : 0, maskHp: true });

    pendingAttack = null;
    actionCount = 1;
    turnCount = 1;
    forcedPlayerSlots = [];
    forcedEnemySlots = [];
    forcedEnemyTeamSlots = [];
    allowedActions = new Set();

    root.style.justifyContent = "flex-start";
    root.style.overflowY = "auto";

    root.innerHTML = `
      ${styleBlock()}
      <div id="storyBattleRoot">
        <h2 id="storyTurnText">チャプター1 演習 1on1</h2>
        <h3 id="storyCurrentPlayer">PLAYER A</h3>

        <div class="container">
          <div class="player" id="storyPlayerA"></div>

          <div class="story-center-counters">
            <div class="story-counter-box">
              <div>TURN</div>
              <div id="storyTurnCounterValue">1</div>
            </div>
            <div class="story-counter-box story-action-counter">
              <div>行動</div>
              <div id="storyActionCounterValue">1</div>
            </div>
          </div>

          <div class="player" id="storyPlayerB"></div>
        </div>

        <div class="bottom">
          <div id="storyAttackLog">演習開始待機中</div>

          <button id="storyExecuteSlotBtn">スロット行動実行</button>
          <button id="storySimulateBtn">シミュレーション</button>
          <button id="storyEndTurnBtn">ターン終了</button>

          <div id="storyBattleExtraPanel"></div>
        </div>
      </div>
    `;

    redraw1v1();
    bind1v1Buttons();
    refreshButtons();
  }

  function renderTwoOnTwoTraining({ root: targetRoot, free = false } = {}) {
    root = targetRoot || document.getElementById("storyModeRoot");
    if (!root) return;

    const proto = getStoryCreateUnit("proto_create_gundam");

    playerA = playerB = null;
    const a1 = createBattleState(proto, { defaultCriticalRate: 5 });
    const a2 = createBattleState(proto, { defaultCriticalRate: 5 });
    const b1 = createBattleState(training_machine, { defaultCriticalRate: free ? 5 : 0, maskHp: true });
    const b2 = createBattleState(training_machine, { defaultCriticalRate: free ? 5 : 0, maskHp: true });

    a2.name = "プロトクリエイトガンダム 2番機";
    a2.evade = 1;
    a2.evadeMax = 1;
    a2.storyEnergy = 100;
    a2.storyEnergyMax = 100;
    a2.rollableSlotOrder = [...SLOT_KEYS].reverse();
    a2.baseName = a2.name;
    Object.assign(a2.forms[a2.formId], { name: a2.name, evadeMax: a2.evadeMax, storyEnergyMax: a2.storyEnergyMax, rollableSlotOrder: [...a2.rollableSlotOrder] });
    refreshStoryStatus(a2);

    b2.name = "トレーニングマシン 2番機";
    b2.baseName = b2.name;
    b2.forms[b2.formId].name = b2.name;

    teamA = {
      mode: "split",
      activeUnitKey: "unit1",
      focusUnitKey: "unit1",
      unit1: a1,
      unit2: a2,
      unified: {}
    };

    teamB = {
      mode: "split",
      activeUnitKey: "unit1",
      focusUnitKey: "unit1",
      unit1: b1,
      unit2: b2,
      unified: {}
    };

    twoVtwoPhase = "taunt";
tutorialCurrentPlayer = "A";
pendingAttack = null;
    actionCount = 1;
    turnCount = 1;
    forcedPlayerSlots = [];
    forcedEnemySlots = [];
    forcedEnemyTeamSlots = [];
    twoVtwoFreeMode = !!free;
    tutorialTeamEnemyTurnCount = 0;
    allowedActions = new Set();

    root.style.justifyContent = "flex-start";
    root.style.overflowY = "auto";

    root.innerHTML = `
      ${styleBlock()}
      <div id="storyBattleRoot">
        <h2 id="storyTurnText">チャプター1 演習 2on2</h2>
        <h3 id="storyCurrentPlayer">PLAYER A</h3>

        <div class="container">
          <div class="player" id="storyPlayerA"></div>

          <div class="story-center-counters">
            <div class="story-counter-box">
              <div>TURN</div>
              <div id="storyTurnCounterValue">1</div>
            </div>
            <div class="story-counter-box story-action-counter">
              <div>行動</div>
              <div id="storyActionCounterValue">1</div>
            </div>
          </div>

          <div class="player" id="storyPlayerB"></div>
        </div>

        <div class="bottom">
          <div id="storyAttackLog">2on2演習開始待機中</div>

          <button id="storyTeamSlotBtn">スロット行動実行</button>
          <div id="storySingleTeamActionButtons">
            <button id="storyUnit1SlotBtn">1単独行動</button>
            <button id="storyUnit2SlotBtn">2単独行動</button>
          </div>
          <button id="storySimulateBtn">シミュレーション</button>
          <button id="storyEndTurnBtn">ターン終了</button>

          <div id="storyBattleExtraPanel"></div>
        </div>
      </div>
    `;

    redraw2v2();
    bind2v2Buttons();
    refreshButtons();
  }

  function redraw1v1() {
    if (!playerA || !playerB) return;

    refreshStoryStatus(playerA);
    refreshStoryStatus(playerB);

    const playerAContainer = document.getElementById("storyPlayerA");
    const playerBContainer = document.getElementById("storyPlayerB");

    if (playerAContainer) renderPlayerState(playerA, playerAContainer, "PLAYER A", makePlayerHandlers());
    if (playerBContainer) renderPlayerState(playerB, playerBContainer, "PLAYER B", makePlayerHandlers());

    const action = document.getElementById("storyActionCounterValue");
    if (action) action.textContent = String(actionCount);

    const turn = document.getElementById("storyTurnCounterValue");
    if (turn) turn.textContent = String(turnCount);

    refreshButtons();
  }

  function redraw2v2() {
    const current = document.getElementById("storyCurrentPlayer");
    if (current) current.textContent = "PLAYER " + tutorialCurrentPlayer;
    if (!teamA || !teamB) return;

   [teamA.unit1, teamA.unit2, teamB.unit1, teamB.unit2].forEach(refreshStoryStatus);
updateTeamUnifiedState(teamA);
updateTeamUnifiedState(teamB);
    
    const playerAContainer = document.getElementById("storyPlayerA");
    const playerBContainer = document.getElementById("storyPlayerB");

    if (playerAContainer) renderPlayerState2v2(teamA, playerAContainer, "PLAYER A", make2v2Handlers(teamA, "A"));
    if (playerBContainer) renderPlayerState2v2(teamB, playerBContainer, "PLAYER B", make2v2Handlers(teamB, "B"));

    const action = document.getElementById("storyActionCounterValue");
    if (action) action.textContent = String(actionCount);

    const turn = document.getElementById("storyTurnCounterValue");
    if (turn) turn.textContent = String(turnCount);

    refreshButtons();
  }

  function bind1v1Buttons() {
    document.getElementById("storyExecuteSlotBtn")?.addEventListener("click", () => {
      if (!isAllowed("slot")) return;
      executePlayerSlot();
    });

    document.getElementById("storySimulateBtn")?.addEventListener("click", () => {
      if (!isAllowed("sim")) return;
      simulateSlot();
    });

    document.getElementById("storyEndTurnBtn")?.addEventListener("click", () => {
      if (isAllowed("endOnly")) {
        endOnly();
        return;
      }

      if (!isAllowed("end")) return;
      executeEnemyTurn();
    });
  }

  function bind2v2Buttons() {
  document.getElementById("storyTeamSlotBtn")?.addEventListener("click", () => {
    if (!isAllowed("teamSlot")) return;
    executeTeamSlot(["unit1", "unit2"]);
    emit("teamSlot");
  });

  document.getElementById("storyUnit1SlotBtn")?.addEventListener("click", () => {
    if (!isAllowed("teamSingle")) return;
    executeTeamSlot(["unit1"]);
    emit("teamSingle1");
  });

  document.getElementById("storyUnit2SlotBtn")?.addEventListener("click", () => {
    if (!isAllowed("teamSingle")) return;
    executeTeamSlot(["unit2"]);
    emit("teamSingle2");
  });

  document.getElementById("storySimulateBtn")?.addEventListener("click", () => {
    if (!isAllowed("sim")) return;
    simulateTeamSlot();
  });

  document.getElementById("storyEndTurnBtn")?.addEventListener("click", () => {
    if (isAllowed("endOnly")) {
      endOnly2v2();
      return;
    }

    if (!isAllowed("end")) return;

    if (pendingAttack) {
      setLog("先に表示中の攻撃を処理してください。");
      return;
    }

    executeTeamEnemyTurn();
    emit("teamEnemyTurn");
  });
}

  function simulateSlot() {
    const n = randomSlotNumber();
    const slot = playerA.slots?.[`slot${n}`];
    setLog(`シミュレーション：${n}.${getSlotLabel(slot)}`);
    emit("sim", { slotNumber: n, slot });
  }

  function simulateTeamSlot() {
    const n1 = randomSlotNumber();
    const n2 = randomSlotNumber();

    const slot1 = teamA.unit1.slots?.[getSlotKeyFromNumber(n1)];
    const slot2 = teamA.unit2.slots?.[getSlotKeyFromNumber(n2)];

    setLog(
      `PLAYER A の2on2スロット行動\n` +
      `1機目：${teamA.unit1.name} ${n1}.${getSlotLabel(slot1)} ` +
      `2機目：${teamA.unit2.name} ${n2}.${getSlotLabel(slot2)}`
    );

    emit("sim", { unit1: n1, unit2: n2 });
  }

  function executePlayerSlot() {
    if (pendingAttack) {
      setLog("先に相手の攻撃を処理してください。");
      return;
    }

    if (actionCount <= 0) {
      setLog("行動権がありません。ターン終了してください。");
      return;
    }

    const slotNumber = nextPlayerSlot();
    const slot = playerA.slots?.[`slot${slotNumber}`];
    const effect = slot?.effect || {};

    if (effect.type === "evade") {
      playerA.evade += Number(effect.amount || 0);
      setLog(`PLAYER A の行動\n${slotNumber}.${getSlotLabel(slot)}\n回避+${effect.amount || 0}`);
    } else if (effect.type === "heal") {
      playerA.hp = Math.min(playerA.maxHp, Number(playerA.hp || 0) + Number(effect.amount || 0));
      setLog(`PLAYER A の行動\n${slotNumber}.${getSlotLabel(slot)}\nHPを${effect.amount || 0}回復。`);
    } else if (effect.type === "attack") {
      const count = Number(effect.count || 1);
      let damage = Number(effect.damage || 0) * count;
      let result = "";

      if (!effect.cannotEvade && Number(playerB.evade || 0) >= count) {
        playerB.evade -= count;
        damage = 0;
        result = "\n相手は回避しました。";
      }

      playerB.hp = Math.max(0, Number(playerB.hp || 0) - damage);
      playerB.storyInternalHp = playerB.hp;
      setLog(`PLAYER A の行動\n${slotNumber}.${getSlotLabel(slot)}\n${damage}ダメージ。${result}`);
    } else {
      setLog(`PLAYER A の行動\n${slotNumber}.${getSlotLabel(slot)}\n何も起きません。`);
    }

    actionCount = Math.max(0, actionCount - 1);
    redraw1v1();
    emit("playerSlot", { slotNumber, slot });
  }

  function executeTeamSlot(unitKeys = ["unit1", "unit2"]) {
    if (!teamA || !teamB) return;

    if (pendingAttack) {
      setLog("先に相手の攻撃を処理してください。");
      return;
    }

    if (actionCount <= 0) {
      setLog("行動権がありません。ターン終了してください。");
      return;
    }

    const defender = teamB[teamB.focusUnitKey || "unit1"];
    const lines = ["PLAYER A の2on2スロット行動"];
    let totalDamage = 0;

    unitKeys.forEach(unitKey => {
      const unit = teamA[unitKey];
      if (!unit) return;

      const slotNumber = nextPlayerSlot();
      const slot = unit.slots?.[getSlotKeyFromNumber(slotNumber)];
      const effect = slot?.effect || {};
      const unitLabel = unitKey === "unit1" ? "1機目" : "2機目";

      lines.push(`${unitLabel}：${unit.name} ${slotNumber}.${getSlotLabel(slot)}`);

      if (effect.type === "attack") {
        const damage = getSlotTotalDamage(slot);
        totalDamage += damage;
        lines.push(`${unit.name} ${slotNumber}.${getSlotLabel(slot)}\n→${damage}ダメージ`);
      } else {
        lines.push(applySimpleSlotEffect(unit, slotNumber, slot));
      }
    });

    if (defender && totalDamage > 0) {
      defender.hp = Math.max(0, Number(defender.hp || 0) - totalDamage);
      defender.storyInternalHp = defender.hp;
      lines.push(`合計${totalDamage}ダメージを与えた。`);
    }

    actionCount = Math.max(0, actionCount - 1);
    setLog(lines.join("\n"));
    redraw2v2();
  }

  function executeEnemyTurn() {
    actionCount = 1;
    turnCount += 1;

    const slotNumber = nextEnemySlot();
    const slot = playerB.slots?.[`slot${slotNumber}`];
    const effect = slot?.effect || {};

    if (effect.type === "evade") {
      playerB.evade = Math.min(playerB.evadeMax, Number(playerB.evade || 0) + Number(effect.amount || 0));
      setLog(`トレーニングマシンの行動\n${slotNumber}.${getSlotLabel(slot)}\n回避が増えました。`);
      redraw1v1();
      emit("enemyTurn", { slotNumber, slot });
      return;
    }

    const attacks = makeAttackFromSlot(playerB, slotNumber, slot);

    pendingAttack = {
      mode: "1v1",
      attacks,
      header: "トレーニングマシンの行動",
      label: `${slotNumber}.${getSlotLabel(slot)}`,
      canSupportDefense: false
    };

    renderPendingAttackChoices();

    redraw1v1();
    emit("enemyTurn", { slotNumber, slot });
    refreshButtons();
  }

  function executeTeamEnemyTurn() {
    if (!teamA || !teamB) return;

    actionCount = 1;
    turnCount += 1;

    const forced = nextEnemyTeamSlots();
    const isTutorialFirstTeamEnemyTurn = !twoVtwoFreeMode && tutorialTeamEnemyTurnCount === 0;

    const n1 = Number(forced.unit1 || 1);
    const n2 = Number(forced.unit2 || 1);

    tutorialTeamEnemyTurnCount += 1;

    const slot1 = teamB.unit1.slots?.[getSlotKeyFromNumber(n1)];
    const slot2 = teamB.unit2.slots?.[getSlotKeyFromNumber(n2)];

    let unit1Attacks = makeAttackFromSlot(teamB.unit1, n1, slot1).map(attack => ({
      ...attack,
      ownerUnitKey: "unit1"
    }));

    let unit2Attacks = makeAttackFromSlot(teamB.unit2, n2, slot2).map(attack => ({
      ...attack,
      ownerUnitKey: "unit2"
    }));

    if (isTutorialFirstTeamEnemyTurn) {
      unit1Attacks = unit1Attacks.map(attack => ({
        ...attack,
        cannotEvade: false
      }));

      unit2Attacks = unit2Attacks.map(attack => ({
        ...attack,
        cannotEvade: true
      }));

      if (!unit1Attacks.length) {
        unit1Attacks = [{
          damage: 5,
          type: "shoot",
          cannotEvade: false,
          ignoreReduction: false,
          beam: false,
          criticalHit: false,
          sourceLabel: `${teamB.unit1.name}の行動`,
          slotLabel: `${n1}.${getSlotLabel(slot1)}`,
          shotIndex: 1,
          ownerUnitKey: "unit1"
        }];
      }

      if (!unit2Attacks.length) {
        unit2Attacks = [{
          damage: 5,
          type: "melee",
          cannotEvade: true,
          ignoreReduction: false,
          beam: false,
          criticalHit: false,
          sourceLabel: `${teamB.unit2.name}の行動`,
          slotLabel: `${n2}.${getSlotLabel(slot2)}`,
          shotIndex: 1,
          ownerUnitKey: "unit2"
        }];
      }
    }

    pendingAttack = {
      mode: "2v2",
      attacks: [...unit1Attacks, ...unit2Attacks],
      focusTeam: teamA,
      targetUnitKey: teamA.focusUnitKey || "unit1",
      header: "PLAYER B の2on2スロット行動",
      label: `1番機：${n1}.${getSlotLabel(slot1)} / 2番機：${n2}.${getSlotLabel(slot2)}`,
      canSupportDefense: teamA.mode !== "unified"
    };

    renderPendingAttackChoices();

    redraw2v2();
    refreshButtons();
  }

  function renderPendingAttackChoices(battleNotice = "") {
    if (!pendingAttack) return;

    renderStoryAttackChoicesUI({
      currentAttack: pendingAttack.attacks || [],
      battleNotice,
      currentActionHeader: pendingAttack.header,
      currentActionLabel: pendingAttack.label,
      onHit: index => {
        if (!isAllowed("hit")) return;
        resolveHit(index);
      },
      onEvade: index => {
        if (!isAllowed("evade")) return;
        resolveEvade(index);
      },
      onSupportDefense: index => {
        if (!isAllowed("cover")) return;
        resolveSupportDefense(index);
      },
      canSupportDefense: pendingAttack.canSupportDefense
    });
  }

  function resolveHit(index = 0) {
    if (!pendingAttack) return;

    const attack = pendingAttack.attacks[index];
    if (!attack) return;

    let damage = Number(attack.damage || 0);
    if (attack.criticalHit) damage *= 2;

    if (pendingAttack.mode === "2v2") {
      const targetTeam = pendingAttack.focusTeam || teamA;
      const targetUnit = targetTeam[targetTeam.focusUnitKey || "unit1"];
      targetUnit.hp = Math.max(0, Number(targetUnit.hp || 0) - damage);
      targetUnit.storyInternalHp = targetUnit.hp;
    } else {
      playerA.hp = Math.max(0, Number(playerA.hp || 0) - damage);
      playerA.storyInternalHp = playerA.hp;
    }

    pendingAttack.attacks.splice(index, 1);

    if (pendingAttack.attacks.length === 0) {
      const mode = pendingAttack.mode;
      pendingAttack = null;
      setLog(`被弾しました。${damage}ダメージ。`);
      if (mode === "2v2") emit("teamHit", { damage });
      else emit("hit", { damage });
    } else {
      renderPendingAttackChoices(`被弾しました。${damage}ダメージ。`);
      emit(pendingAttack.mode === "2v2" ? "teamHit" : "hit", { damage });
    }

    redraw1v1();
    redraw2v2();
  }

  function resolveEvade(index = 0) {
    if (!pendingAttack) return;

    const attack = pendingAttack.attacks[index];
    if (!attack) return;

    if (attack.cannotEvade) {
      renderPendingAttackChoices("必中属性のため回避できません。");
      return;
    }

    const evader = pendingAttack.mode === "2v2"
      ? teamA[teamA.focusUnitKey || "unit1"]
      : playerA;

    if (!evader || Number(evader.evade || 0) <= 0) {
      renderPendingAttackChoices("回避ストックが足りません。");
      return;
    }

    evader.evade -= 1;
    pendingAttack.attacks.splice(index, 1);

    if (pendingAttack.attacks.length === 0) {
      const mode = pendingAttack.mode;
      pendingAttack = null;
      setLog("回避しました。");
      if (mode === "2v2") emit("teamEvade", { attack });
      else emit("evade", { attack });
    } else {
      renderPendingAttackChoices("上の攻撃を回避しました。");
      emit(pendingAttack.mode === "2v2" ? "teamEvade" : "evade", { attack });
    }

    redraw1v1();
    redraw2v2();
  }

  function resolveSupportDefense(index = 0) {
    if (!pendingAttack || pendingAttack.mode !== "2v2") return;

    const attack = pendingAttack.attacks[index];
    if (!attack) return;

    const focusKey = teamA.focusUnitKey || "unit1";
    const partnerKey = focusKey === "unit1" ? "unit2" : "unit1";
    const partner = teamA[partnerKey];

    if (!partner || Number(partner.evade || 0) <= 0) {
      renderPendingAttackChoices("援護防御するパートナーの回避ストックが足りません。");
      return;
    }

    partner.evade -= 1;

    let damage = Math.floor(Number(attack.damage || 0) / 2);
    if (attack.criticalHit) damage *= 2;

    partner.hp = Math.max(0, Number(partner.hp || 0) - damage);
    partner.storyInternalHp = partner.hp;

    pendingAttack.attacks.splice(index, 1);

    if (pendingAttack.attacks.length === 0) {
      pendingAttack = null;
      setLog(`援護防御が成立しました。\n${partner.name}が${damage}ダメージを肩代わりしました。`);
    } else {
      renderPendingAttackChoices(`援護防御が成立しました。\n${partner.name}が${damage}ダメージを肩代わりしました。`);
    }

    redraw2v2();
    emit("cover", { damage, partnerKey });
  }

  function spendCritical(state = playerA) {
    if (!state || Number(state.evade || 0) <= 0) {
      setLog("回避ストックがありません。");
      return;
    }

    const before = Number(state.storyCriticalRate ?? 5);
    state.evade -= 1;
    state.storyCriticalRate = before + 4;

    setLog(`会心率が${before}%→${state.storyCriticalRate}%になりました。`);
    redraw1v1();
    redraw2v2();
    emit("critical", { before, after: state.storyCriticalRate });
  }

  function endOnly() {
    pendingAttack = null;
    actionCount = 1;
    turnCount += 1;
    setLog("ターンを進めました。");
    redraw1v1();
    emit("endOnly");
  }

function endOnly2v2() {
  pendingAttack = null;
  actionCount = 1;
  turnCount += 1;
  setLog("PLAYER A のターンです。");
  redraw2v2();
  emit("endOnly");
}
  
  function renderStoryAttackChoicesUI(options) {
    renderAttackChoicesUI({ ...options, attackLog: document.getElementById("storyAttackLog") });
    refreshButtons();
  }

  function renderNext2v2Button() {
    setExtraPanel(`<button id="storyNext2v2Btn">次へ</button>`);
    document.getElementById("storyNext2v2Btn")?.addEventListener("click", () => {
      if (!isAllowed("next2v2")) return;
      emit("next2v2");
    });
    refreshButtons();
  }

  function renderModeButtons({ on1v1, on2v2, onEnd } = {}) {
    setExtraPanel(`
      <button id="storyFree1v1Btn">1on1</button>
      <button id="storyFree2v2Btn">2on2</button>
      <button id="storyChapter1EndBtn">終了</button>
    `);

    document.getElementById("storyFree1v1Btn")?.addEventListener("click", () => on1v1?.());
    document.getElementById("storyFree2v2Btn")?.addEventListener("click", () => on2v2?.());
    document.getElementById("storyChapter1EndBtn")?.addEventListener("click", () => onEnd?.());
  }

  function renderTauntChoice() {
    renderTeamUnitChoice({
      container: document.getElementById("storyAttackLog"),
      title: "PLAYER B の挑発対象を選択",
      team: teamB,
      canSelect: key => key === "unit2",
      getButtonId: key => key === "unit2" ? "storyTauntTarget2Btn" : "storyTauntTarget1Btn",
      onSelect: key => {
        const result = tutorialTaunt.startTaunt("A", key);
        setLog(result.message);
        if (!result.ok) return;
        twoVtwoPhase = "duelReady";
        tutorialCurrentPlayer = "B";
        redraw2v2();
        emit("tauntTarget");
      }
    });
  }

  function renderDuelChoice() {
    renderTeamUnitChoice({
      container: document.getElementById("storyAttackLog"),
      title: "PLAYER B の決戦機体を選択",
      team: teamB,
      getButtonId: key => key === "unit2" ? "storyDuelUnit2Btn" : "storyDuelUnit1Btn",
      onSelect: key => {
        const result = tutorialTaunt.startDuel("B", key);
        setLog(result.message);
        if (!result.ok) return;
        twoVtwoPhase = "duel";
        redraw2v2();
        emit("duelSelected");
      }
    });
  }

  function renderBreakthroughChoice() {
    for (const team of [teamA, teamB]) {
      for (const unit of [team.unit1, team.unit2]) if (unit) unit.actionCount = actionCount;
    }
    const controller = create2v2BreakthroughController({
      getAttackLog: () => document.getElementById("storyAttackLog"),
      getBattleMode: () => "vscpu2v2",
      canSelectBet: side => side === "A" && isAllowed("breakthroughBet"),
      getTeam, getOpponentPlayer, getRollableSlotKeys, getSlotByKey, getSlotNumberFromKey,
      twoVtwoTauntController: tutorialTaunt, twoVtwoAdapter,
      clampTeamEvadeToMax: team => {
        for (const unit of [team.unit1, team.unit2]) if (unit) clampGoldEvadeAtTurnEnd(unit);
      },
      setCurrentPlayer: side => {
        tutorialCurrentPlayer = side;
        actionCount = Math.max(...[getTeam(side).unit1, getTeam(side).unit2].filter(Boolean).map(unit => Number(unit.actionCount || 0)));
        twoVtwoPhase = "done";
      },
      redrawBattleBoards: redraw2v2,
      onBreakthroughResult: result => emit("breakthroughBet", {
        bet: result.betA, aDamage: result.scoreA, bDamage: result.scoreB,
        bonus: result.winnerPlayer === "A" ? result.bonusTurns : 0
      })
    });
    controller.renderBetChoice();
  }

  function styleBlock() {
    return `
      <style>
        #storyBattleRoot {
          width:100%;
          color:white;
          text-align:center;
        }

        #storyBattleRoot .container {
          align-items:flex-start;
        }

        #storyBattleRoot .story-center-counters {
          display:flex;
          flex-direction:column;
          gap:8px;
          margin:0 4px;
          flex-shrink:0;
        }

        #storyBattleRoot .story-counter-box {
          width:35px;
          height:35px;
          border:1px solid white;
          border-radius:8px;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          font-size:11px;
          line-height:1.2;
        }

        #storyBattleRoot .story-counter-box div:last-child {
          font-size:18px;
          font-weight:bold;
        }

        #storyBattleRoot #storyAttackLog {
          white-space:pre-wrap;
          margin-bottom:8px;
        }

     #storyBattleRoot .story-highlighted {
  outline:3px solid red !important;
  box-shadow:0 0 10px red !important;
}

        #storyBattleRoot .criticalBoostBtn.story-highlighted,
        #storyBattleRoot .hitBtn.story-highlighted,
        #storyBattleRoot .evadeBtn.story-highlighted,
        #storyBattleRoot .supportDefenseBtn.story-highlighted,
        #storyBattleRoot button.story-highlighted {
          color:red !important;
          box-shadow:0 0 10px red !important;
        }

        #storyBattleRoot #storySingleTeamActionButtons {
          margin-top:4px;
        }

        #storyBattleRoot .story-breakthrough-result-lines {
          display:inline-block;
          text-align:left;
          margin-top:8px;
          line-height:1.5;
        }

        #storyBattleRoot .story-breakthrough-bonus {
          color:#ff6666;
          font-weight:bold;
        }
      </style>
    `;
  }

  return {
    renderOneOnOneTraining,
    renderTwoOnTwoTraining,
    renderModeButtons,
    renderNext2v2Button,
    renderBreakthroughChoice,
    setExtraPanel,
    setLog,
    setHighlight,
    clearHighlight,
    forceNextPlayerSlot,
    forceNextEnemySlot,
    forceNextEnemyTeamSlots,
    allow,
    on,
    clearHandlers
  };
}
