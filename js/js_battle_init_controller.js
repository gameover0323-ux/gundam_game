import { buildLocalSingleBattleSides } from "../story/story_battle_roster.js";

export function createBattleInitController(ctx) {
  function resetCommonBattleRuntime({ logText }) {
    ctx.setCurrentTurn(1);
    ctx.setCurrentPlayer("A");
    ctx.clearCurrentAttackState();
    ctx.setBattleNotice("");
    ctx.setCurrentAction("", "");
    ctx.clearPendingChoice();

    ctx.setTestMode(false);
    ctx.setSelectingPlayer("A");
    ctx.setSelectedUnitA(null);
    ctx.setSelectedUnitB(null);

    ctx.applyBattleDisplayNames();
    ctx.redrawBattleBoards();

    const attackLog = document.getElementById("attackLog");
    if (attackLog) {
      attackLog.textContent = logText;
    }

    ctx.updateDebugButtonVisibility();
    ctx.showScreen("battle");
  }

  function init1v1(unitA, unitB, options = {}) {
    if (options.allowCompanion !== false && expandSingleBattle(unitA, unitB)) return;
    ctx.setTeamA(null);
    ctx.setTeamB(null);
    ctx.setPlayerAState(ctx.createBattleState(unitA));
    ctx.setPlayerBState(ctx.createBattleState(unitB));

    ctx.resetActionCount(ctx.getPlayerAState());
    ctx.resetActionCount(ctx.getPlayerBState());

    resetCommonBattleRuntime({
      logText: "バトル開始待機中"
    });
  }

  function init2v2(unitsA, unitsB) {
    const teamA = ctx.createTeam(unitsA[0], unitsA[1]);
    const teamB = ctx.createTeam(unitsB[0], unitsB[1]);

    teamA.activeUnitKey = "unit1";
    teamA.focusUnitKey = "unit1";
    teamB.activeUnitKey = "unit1";
    teamB.focusUnitKey = "unit1";

    ctx.setTeamA(teamA);
    ctx.setTeamB(teamB);

    ctx.setPlayerAState(teamA.unit1);
    ctx.setPlayerBState(teamB.unit1);

    ctx.resetActionCount(teamA.unit1);
    if (teamA.unit2) ctx.resetActionCount(teamA.unit2);
    ctx.resetActionCount(teamB.unit1);
    if (teamB.unit2) ctx.resetActionCount(teamB.unit2);

    resetCommonBattleRuntime({
      logText: "バトル開始待機中"
    });
  }

  function initChallenge1v1(unitA, bossUnit, options = {}) {
    if (options.allowCompanion !== false && expandSingleBattle(unitA, bossUnit)) return;
    ctx.setTeamA(null);
    ctx.setTeamB(null);
    ctx.setPlayerAState(ctx.createBattleState(unitA));
    ctx.setPlayerBState(ctx.createBattleState(bossUnit));

    ctx.resetActionCount(ctx.getPlayerAState());
    ctx.resetActionCount(ctx.getPlayerBState());

    resetCommonBattleRuntime({
      logText: "チャレンジバトル開始"
    });
  }

  function initChallenge2v2(unitsA, bossUnits) {
    return init2v2(unitsA, bossUnits);
  }

  function expandSingleBattle(unitA, unitB) {
    const mode = ctx.getBattleMode?.();
    if (!["1v1", "vscpu1v1", "challenge1v1"].includes(mode)) return false;
    const roster = buildLocalSingleBattleSides(unitA, unitB, mode);
    if (!roster) return false;
    ctx.setBattleMode(roster.mode);
    init2v2(roster.allyUnits, roster.enemyUnits);
    return true;
  }

  return {
    init1v1,
    init2v2,
    initChallenge1v1,
    initChallenge2v2
  };
}
