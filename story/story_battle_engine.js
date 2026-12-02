// Chapter 1 choreography only: ordinary battle state, UI and combat are owned by main.
import { getStoryCreateUnit } from "./story_units.js";
import { training_machine } from "../js/js_units_training_machine.js";

const clone = value => JSON.parse(JSON.stringify(value));

export function createStoryBattleEngine(ctx) {
  const battle = ctx.tutorialBattle;
  let active = false;
  let teamMode = false;
  let internal = false;
  let allowed = new Set();
  let handlers = {};
  let playerSlot = null;
  let enemySlot = null;
  let enemyTeamSlots = null;
  let phase = "taunt";
  const board = () => document.getElementById("battle");
  const log = () => document.getElementById("attackLog");
  const emit = (name, payload = {}) => handlers[name]?.(payload);
  const on = (name, handler) => { handlers[name] = handler; };
  const clearHandlers = () => { handlers = {}; };

  function getAction(button) {
    if (button.id === "executeSlotBtn") return teamMode ? "teamSlot" : "slot";
    if (button.id === "executeUnit1SlotBtn" || button.id === "executeUnit2SlotBtn") return "teamSingle";
    if (button.id === "simulateSlotBtn") return "sim";
    if (button.id === "endTurnBtn") return allowed.has("endOnly") ? "endOnly" : "end";
    if (button.id === "storyNext2v2Btn") return "next2v2";
    if (button.closest("#storyBattleExtraPanel")) return "extra";
    if (button.matches(".specialDescBtn")) return "detail";
    if (button.matches(".hitBtn")) return teamMode ? "teamHit" : "hit";
    if (button.matches(".evadeBtn")) return teamMode ? "teamEvade" : "evade";
    if (button.matches(".supportDefenseBtn")) return "cover";
    if (button.matches(".criticalBoostBtn")) return button.closest("#playerA") ? "critical" : "blocked";
    if (button.matches(".teamModeBtn")) return button.closest("#playerA") ? "style" : "blocked";
    if (button.matches(".switchUnitBtn")) return "switch";
    if (button.matches(".focusUnitBtn")) return "focus";
    if (button.matches(".tauntSystemBtn")) {
      const side = button.closest("#playerA") ? "A" : "B";
      if (phase === "taunt" && side === "A") return "taunt";
      if (phase === "duelReady" && side === "B") return "duel";
      if (phase === "duel" && side === "A") return "breakthrough";
      return "blocked";
    }
    if (button.dataset.teamUnitKey) {
      if (phase === "taunt") return button.dataset.teamUnitKey === "unit2" ? "tauntTarget" : "blocked";
      if (phase === "duelReady") return "duelSelected";
    }
    if (button.dataset.breakthroughPlayer) return button.dataset.breakthroughPlayer === "A" && button.dataset.bet === "10" ? "breakthroughBet" : "blocked";
    return "blocked";
  }

  function isAllowed(action) {
    if (action === "detail") return true;
    if (action === "extra") return allowed.has("intro");
    if (action === "teamHit") return allowed.has("hit");
    if (action === "teamEvade") return allowed.has("evade");
    return allowed.has(action);
  }

  function refreshButtons() {
    if (!active) return;
    board()?.querySelectorAll("button").forEach(button => {
      const blocked = !isAllowed(getAction(button));
      // Preserve the shared renderer's native disabled state.
      button.classList.toggle("story-operation-locked", blocked);
      if (blocked) button.setAttribute("aria-disabled", "true");
      else button.removeAttribute("aria-disabled");
    });
  }

  function allow(actions) {
    allowed = new Set(actions || []);
    refreshButtons();
  }

  function clearHighlight() {
    document.querySelectorAll(".story-highlighted").forEach(el => el.classList.remove("story-highlighted"));
  }

  function setHighlight(selector) {
    clearHighlight();
    if (!selector) return;
    const groups = {
      __storyHpLines: ["#playerA,#playerB", "HP:"],
      __storyPlayerAHpLines: ["#playerA", "HP:"],
      __storyEvadeLines: ["#playerA,#playerB", "回避:"],
      __storyPlayerAEnergyLines: ["#playerA", "EN:"]
    };
    const group = groups[selector];
    if (group) {
      document.querySelectorAll(group[0]).forEach(root => {
        root.querySelectorAll("*").forEach(el => {
          if (!el.children.length && el.textContent.trim().startsWith(group[1])) el.classList.add("story-highlighted");
        });
      });
    } else {
      document.querySelectorAll(selector).forEach(el => el.classList.add("story-highlighted"));
    }
  }

  function setLog(text) {
    if (log()) log().textContent = String(text || "");
  }

  function setExtraPanel(html) {
    const panel = document.getElementById("storyBattleExtraPanel");
    if (panel) panel.innerHTML = html;
    refreshButtons();
  }

  function forceNextPlayerSlot(number) { playerSlot = "slot" + number; }
  function forceNextEnemySlot(number) { enemySlot = "slot" + number; }
  function forceNextEnemyTeamSlots(first, second) {
    enemyTeamSlots = { unit1: "slot" + first, unit2: "slot" + second };
  }

  function resolveTrainingDefense() {
    // Practice opponent selects existing QTE responses, never edits HP or evade.
    while (active && battle.getAttacks().length && !battle.hasChoice()) {
      const before = battle.getAttacks().length;
      const attack = battle.getAttacks()[0];
      const defender = battle.getTarget("B");
      if (!attack.cannotEvade && Number(defender?.evade || 0) > 0) battle.evade(0);
      if (battle.getAttacks().length === before) battle.hit(0);
      if (battle.getAttacks().length >= before) break;
    }
  }

  function doPlayerSlot(action) {
    if (battle.getPlayer() !== "A") return;
    const before = battle.getState("A")?.actionCount;
    if (teamMode) {
      const forced = playerSlot ? { unit1: playerSlot, unit2: playerSlot } : {};
      playerSlot = null;
      battle.executeTeamSlot(forced);
    } else {
      const forced = playerSlot;
      playerSlot = null;
      battle.executeSlot(forced);
    }
    resolveTrainingDefense();
    if (!active) return;
    if (battle.getState("A")?.actionCount !== before) emit(action === "teamSlot" ? "teamSlot" : "playerSlot");
  }

  function doEnd(action) {
    const before = battle.getPlayer();
    battle.endTurn();
    if (!active || before === battle.getPlayer()) return;
    if (action === "endOnly") { emit("endOnly"); return; }
    if (battle.getPlayer() !== "B") return;
    if (teamMode) {
      const forced = enemyTeamSlots || { unit1: "slot3", unit2: "slot4" };
      enemyTeamSlots = null;
      battle.executeTeamSlot(forced);
    } else {
      const forced = enemySlot;
      enemySlot = null;
      battle.executeSlot(forced);
    }
    if (active) emit(teamMode ? "teamEnemyTurn" : "enemyTurn");
  }

  function capture(event) {
    if (!active || internal) return;
    const button = event.target.closest?.("button");
    if (!button || !board()?.contains(button)) return;
    const action = getAction(button);
    if (!isAllowed(action)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (["slot", "teamSlot", "end", "endOnly"].includes(action)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (action === "slot" || action === "teamSlot") doPlayerSlot(action);
      else doEnd(action);
      refreshButtons();
      return;
    }
    const beforeAttacks = battle.getAttacks().length;
    const beforeCritical = battle.getCriticalRate(battle.getState("A"));
    const beforeMode = battle.getTeam("A")?.mode;
    // Let the real button handler execute; advance only if its actual state changed.
    queueMicrotask(() => {
      if (!active) return;
      if (["hit", "evade", "teamHit", "teamEvade", "cover"].includes(action)) {
        if (battle.getAttacks().length < beforeAttacks) emit(action);
      } else if (action === "critical") {
        if (battle.getCriticalRate(battle.getState("A")) > beforeCritical) emit("critical");
      } else if (action === "style") {
        if (battle.getTeam("A")?.mode !== beforeMode) emit("style");
      } else if (action === "tauntTarget") {
        if (battle.getTeam("B")?.tauntState?.tauntTargetUnitKey === "unit2") {
          phase = "duelReady";
          battle.endTurn();
          emit("tauntTarget");
        }
      } else if (action === "duelSelected") {
        if (battle.getTeam("A")?.tauntState?.duelActive) {
          phase = "duel";
          emit("duelSelected");
        }
      } else if (action === "breakthroughBet") {
        const opponent = log()?.querySelector('[data-breakthrough-player="B"][data-bet="10"]');
        if (opponent && !opponent.disabled) {
          internal = true;
          try { opponent.click(); } finally { internal = false; }
        }
        if (log()?.querySelector(".breakthroughSummary")) emit("breakthroughBet");
      } else if (["taunt", "duel", "breakthrough"].includes(action)) {
        if (log()?.querySelector(action === "breakthrough" ? "[data-breakthrough-player]" : "[data-team-unit-key]")) emit(action);
      }
      refreshButtons();
    });
  }

  function stop() {
    if (!active) return;
    active = false;
    document.removeEventListener("click", capture, true);
    board()?.querySelectorAll(".story-operation-locked").forEach(button => {
      button.classList.remove("story-operation-locked");
      button.removeAttribute("aria-disabled");
    });
    document.getElementById("storyBattleExtraPanel")?.remove();
    document.getElementById("storyTutorialBattleStyle")?.remove();
    clearHighlight();
    battle.stop();
  }

  function start(two) {
    stop();
    if (!battle) throw new Error("通常戦闘へのチュートリアル接続がありません");
    teamMode = two;
    allowed = new Set();
    handlers = {};
    playerSlot = enemySlot = enemyTeamSlots = null;
    phase = "taunt";
    const proto = getStoryCreateUnit("proto_create_gundam");
    const second = clone(proto);
    second.name = "プロトクリエイトガンダム 2番機";
    Object.assign(second.forms[second.defaultFormId], {
      name: second.name, evadeMax: 1, storyEnergyMax: 100,
      rollableSlotOrder: [...second.forms[second.defaultFormId].rollableSlotOrder].reverse()
    });
    const enemy2 = clone(training_machine);
    enemy2.name = "トレーニングマシン 2番機";
    enemy2.forms[enemy2.defaultFormId].name = enemy2.name;
    battle.start({
      mode: two ? "2v2" : "1v1",
      allyUnits: two ? [proto, second] : [proto],
      enemyUnits: two ? [clone(training_machine), enemy2] : [clone(training_machine)],
      onWin: () => { stop(); ctx.onTutorialBattleEnd?.(); },
      onLose: () => { stop(); ctx.onTutorialBattleEnd?.(); }
    });
    const panel = document.createElement("div");
    panel.id = "storyBattleExtraPanel";
    board().querySelector(".bottom").appendChild(panel);
    const style = document.createElement("style");
    style.id = "storyTutorialBattleStyle";
    style.textContent = "#battle .story-highlighted{outline:3px solid red!important;box-shadow:0 0 10px red!important} #battle .story-operation-locked{opacity:.45;cursor:not-allowed}";
    document.head.appendChild(style);
    active = true;
    document.addEventListener("click", capture, true);
    refreshButtons();
  }

  function renderNext2v2Button() {
    setExtraPanel('<button id="storyNext2v2Btn">次へ</button>');
    document.getElementById("storyNext2v2Btn")?.addEventListener("click", () => emit("next2v2"));
  }

  return {
    renderOneOnOneTraining: () => start(false),
    renderTwoOnTwoTraining: () => start(true),
    stop, allow, on, clearHandlers, setLog, setExtraPanel, setHighlight, clearHighlight,
    forceNextPlayerSlot, forceNextEnemySlot, forceNextEnemyTeamSlots, renderNext2v2Button
  };
}
