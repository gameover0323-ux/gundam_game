// Recruitment notifications are pointers to live waiting tickets.
export const WAITING_LEASE_MS = 90000;
export const WAITING_HEARTBEAT_MS = 20000;
export function isLiveRandomMatchTicket(ticket, now = Date.now()) {
  const updatedAt = Number(ticket?.updatedAt || 0);
  return ticket?.presenceVersion === 1 && ticket.status === "waiting" &&
    Number.isFinite(updatedAt) && updatedAt > 0 &&
    updatedAt <= now + 30000 && now - updatedAt < WAITING_LEASE_MS;
}
export function createRandomMatchInviteWatcher(ctx) {
  let generation = 0, unsubscribe = null, timer = null, activeId = null, watchedId = null;
  const memory = new Map();
  function seen(profileId, id, mark = false) {
    const key = "gbs_seen_match_invites:" + profileId;
    let list = memory.get(key) || [];
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(saved)) list = [...new Set([...list, ...saved.filter(x => typeof x === "string")])].slice(-128);
    } catch {}
    const known = list.includes(id);
    if (mark && !known) {
      list = [...list, id].slice(-128);
      memory.set(key, list);
      try { localStorage.setItem(key, JSON.stringify(list)); } catch {}
    }
    return known;
  }
  function stop() {
    generation++;
    unsubscribe?.();
    unsubscribe = null;
    clearTimeout(timer);
    timer = null;
    if (activeId) ctx.dismiss(activeId);
    activeId = null;
    watchedId = null;
  }
  function matches(data, ticket) {
    return ticket?.ticketId === data.id && ticket.profileId === data.profileId && isLiveRandomMatchTicket(ticket);
  }
  function watch(data) {
    if (data?.id && data.id === watchedId && data.status === "recruiting") return;
    stop();
    if (!data?.id || data.status !== "recruiting" || !data.profileId) return;
    const id = data.id, token = generation;
    watchedId = id;
    unsubscribe = ctx.listenTicket(id, ticket => {
      if (token !== generation) return;
      clearTimeout(timer);
      if (!matches(data, ticket)) {
        if (activeId === id) ctx.dismiss(id);
        activeId = null;
        return;
      }
      timer = setTimeout(() => {
        if (token !== generation) return;
        if (activeId === id) ctx.dismiss(id);
        activeId = null;
      }, Math.max(0, Number(ticket.updatedAt) + WAITING_LEASE_MS - Date.now()));
      const profileId = ctx.getProfileId();
      if (!profileId || profileId === data.profileId || !ctx.canReceive(data) || seen(profileId, id)) return;
      if (ctx.show(data) !== false) {
        activeId = id;
        seen(profileId, id, true);
      }
    });
  }
  async function confirm(data) {
    try { return matches(data, await ctx.readTicket(data.id)); }
    catch { return false; }
  }
  return { watch, stop, confirm };
}
