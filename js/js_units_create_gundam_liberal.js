import { loadStorySave } from "../story/story_save.js";
import { buildStoryLiberalUnit } from "../story/story_units.js";

export function isCreateGundamLiberalUnlocked(save = loadStorySave()) {
  return save?.liberal?.unlocked === true || save?.flags?.createGundamLiberalUnlocked === true;
}

export function getCreateGundamLiberalCustomName(save = loadStorySave()) {
  const liberal = save?.liberal || {};
  return String(liberal.customName || liberal.name || "").trim() || "クリエイトガンダムリベラル";
}

export function buildCreateGundamLiberalUnit(save = loadStorySave()) {
  const unit = buildStoryLiberalUnit(save);
  unit.storyOnly = false;
  delete unit.storyLevel;
  delete unit.storyTotalExp;
  delete unit.storyMaxCost;
  return unit;
}
