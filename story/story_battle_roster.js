import { loadStorySave, getStoryLevelBattleBonus } from "./story_save.js";
import { STORY_COMPANION_UNITS } from "./story_companion_registry.js";

const clone = value => JSON.parse(JSON.stringify(value));

export function getSelectedStoryCompanion(unit, save = loadStorySave()) {
  if (unit?.id !== "proto_create_gundam" || unit.storyLiberal === true) return null;
  const id = save.createUnits?.proto_create_gundam?.lab?.companion || "none";
  if (id === "none" || save.companionUnits?.[id]?.unlocked !== true) return null;
  const companion = STORY_COMPANION_UNITS.find(candidate => candidate.id === id);
  return companion ? clone(companion) : null;
}

export function decorateStoryUnitForBattle(unit) {
  const result = clone(unit);
  const id = result.storyLiberal === true ? "create_gundam_liberal" : result.id;
  const bonus = getStoryLevelBattleBonus(id);
  result.storyLevel = bonus.level;
  result.storyCriticalBonusRate = bonus.criticalRateBonus;
  result.storyDamageReductionRate = bonus.damageReductionRate;
  return result;
}

// The two sides use the normal team engine even when one side has one unit.
// Online selection is intentionally not changed by this local-only helper.
export function buildLocalSingleBattleSides(unitA, unitB, mode, save = loadStorySave()) {
  if (!["1v1", "vscpu1v1", "challenge1v1"].includes(mode)) return null;
  const companionA = getSelectedStoryCompanion(unitA, save);
  const companionB = mode === "1v1" ? getSelectedStoryCompanion(unitB, save) : null;
  if (!companionA && !companionB) return null;
  return {
    mode: mode === "1v1" ? "2v2" : mode === "vscpu1v1" ? "vscpu2v2" : "challenge2v2",
    allyUnits: [unitA, companionA].filter(Boolean),
    enemyUnits: [unitB, companionB].filter(Boolean)
  };
}
