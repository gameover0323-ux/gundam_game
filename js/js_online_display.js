import { tr } from "./js_i18n_battle.js";
const roomStatusOriginals = new WeakMap();
export function setOnlineRoomStatus(element, original) {
  if (!element) return;
  roomStatusOriginals.set(element, original);
  element.textContent = tr(original);
}
export function refreshOnlineRoomStatus(element) {
  if (!element) return;
  setOnlineRoomStatus(element, roomStatusOriginals.get(element) ?? element.textContent);
}
export function displayOnlinePlayerName(player, fallback = "ゲスト") {
  const name = player?.profileName;
  // Only translate the built-in anonymous guest placeholder, not registered player names.
  if (!name) return tr(fallback);
  if (!player?.profileId && name === "ゲスト") return tr("ゲスト");
  return name;
}
