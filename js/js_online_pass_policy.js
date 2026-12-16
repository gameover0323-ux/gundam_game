export const ONLINE_PASS_TTL = 600000;
export const isOnlinePass = value => typeof value === "string" && /^[0-9]{4}$/.test(value);
export function reservePassValue(current, roomId, mode, now) {
  if (current && Number(current.expiresAt) > now) return;
  return { roomId, mode, expiresAt: now + ONLINE_PASS_TTL };
}
export function isWaitingRoom(room, mode) {
  return !!room && room.meta?.mode === mode && room.meta?.status === "waiting" &&
    room.players?.A?.joined === true && room.players.A.left !== true && room.players?.B?.joined !== true;
}
export function isPassForRoom(room, pass, now) {
  return isOnlinePass(pass) && room?.meta?.onlinePass === pass && Number(room.meta.onlinePassExpiresAt) > now;
}
export function claimGuestValue(room, mode, pass, guest, now) {
  if (room == null) return null; // Allow Firebase to retry with server data.
  if (!isWaitingRoom(room, mode) || (pass != null && !isPassForRoom(room, pass, now))) return;
  const meta = { ...room.meta, status: "selecting", updatedAt: now };
  delete meta.onlinePass;
  delete meta.onlinePassExpiresAt;
  return { ...room, meta, players: { ...room.players, B: { ...room.players.B, ...guest,
    joined: true, ready: false, left: false, lastSeen: now } } };
}
export function cancelWaitingValue(room, mode, now) {
  if (room == null) return null;
  if (!isWaitingRoom(room, mode)) return;
  const meta = { ...room.meta, status: "cancelled", updatedAt: now };
  delete meta.onlinePass;
  delete meta.onlinePassExpiresAt;
  return { ...room, meta, players: { ...room.players, A: { ...room.players.A, left: true } } };
}
