import { readBattleResult } from "./js_online_battle_result_sync.js";

// A single in-flight battle mutation per device. Firebase arbitrates concurrent
// devices; on conflict the uncommitted local mutation is discarded.
export function createOnlineActionCommit(ctx) {
  let room = null;
  let prepared = null;
  let pending = null;
  let needsResync = false;

  function refreshRoom() {
    const next = ctx.getOnlineRoomId();
    if (next === room) return;
    room = next;
    prepared = null;
    pending = null;
    needsResync = false;
  }

  function begin(kind = "battle") {
    if (!ctx.isOnlineEnabled() || ctx.isApplyingRemote()) return true;
    refreshRoom();
    if (pending || needsResync) {
      ctx.showPopup(needsResync ? "同期確認中です。通信を再確認してください。" : "通信同期中です。もう一度操作してください。");
      return false;
    }
    const breakthrough = ctx.getBreakthroughState?.();
    if (kind === "battle" && breakthrough?.active && !breakthrough.result?.winnerPlayer) {
      ctx.showPopup("打破賭けを先に解決してください。");
      return false;
    }
    const token = { snapshot: ctx.buildOnlineBattleSnapshot(), sequence: ctx.getSequence(), winner: null };
    if (kind === "battle" && breakthrough?.result?.winnerPlayer) ctx.clearBreakthroughState?.();
    prepared = token;
    Promise.resolve().then(() => { if (prepared === token) prepared = null; });
    return true;
  }

  function deferFinish(winner) {
    if (!ctx.isOnlineEnabled() || ctx.isApplyingRemote() || !prepared) return false;
    prepared.winner = winner;
    return true;
  }

  function sequence(action) { return Number(action?.actionId || 0); }

  function restore(action, backup) {
    const next = action?.payload?.resultVersion === 1 ? readBattleResult(action, ctx.getBattleMode()) : backup?.snapshot;
    if (!next) return false;
    const beforeRemote = ctx.isApplyingRemote();
    ctx.setApplyingRemote(true);
    try {
      ctx.setSequence(action?.payload?.resultVersion === 1 ? sequence(action) : Number(backup.sequence || 0));
      ctx.applyOnlineBattleSnapshot(next, { authoritativeAction: true });
      const winner = action?.payload?.resultWinner || (["battleEnd", "battleEnd2v2"].includes(action?.type) ? action.payload?.winner : null);
      if (winner === "A" || winner === "B") ctx.finishBattle(winner);
      else if (action?.payload?.resultVersion === 1) ctx.checkBattleEnd();
    } finally { ctx.setApplyingRemote(beforeRemote); }
    if (action && action.payload?.resultVersion !== 1 && sequence(action) > Number(backup?.sequence || 0)) {
      ctx.applyReceived(action, null);
    }
    return true;
  }

  function intercept(action, snapshot) {
    refreshRoom();
    if (!action || sequence(action) <= 0) return false;
    if (pending) {
      if (!pending.deferred || sequence(action) >= sequence(pending.deferred.action)) pending.deferred = { action, snapshot };
      return true;
    }
    if (needsResync && action.payload?.resultVersion === 1) {
      try { if (restore(action, null)) needsResync = false; }
      catch (error) { console.error("Online recovery failed", error); }
      return true;
    }
    return false;
  }

  async function publish(roomId, patch) {
    refreshRoom();
    const original = patch?.action;
    if (!original || original.payload?.resultVersion !== 1) return ctx.updateRoom(roomId, patch);
    if (roomId !== room || pending || needsResync) return false;
    const backup = prepared;
    prepared = null;
    const action = {
      ...original,
      actionKey: original.actionKey || `${original.actor}:${original.actionId}:${original.createdAt}:${Math.random()}`,
      payload: { ...original.payload, ...(backup?.winner ? { resultWinner: backup.winner } : {}) }
    };
    const token = { action, backup, deferred: null };
    pending = token;
    const isCurrent = () => pending === token && ctx.getOnlineRoomId() === roomId;
    function accept() {
      pending = null;
      if (token.deferred && sequence(token.deferred.action) > sequence(action)) {
        ctx.applyReceived(token.deferred.action, token.deferred.snapshot);
      }
      if (backup?.winner) ctx.finishBattle(backup.winner);
      else ctx.afterAccepted?.();
      return true;
    }
    function reject(latest, message) {
      if (token.deferred && sequence(token.deferred.action) > sequence(latest)) latest = token.deferred.action;
      pending = null;
      try { needsResync = !restore(latest, backup); }
      catch (error) { needsResync = true; console.error("Online rollback failed", error); }
      ctx.showPopup(message);
      return false;
    }
    try {
      const result = await ctx.commitAction(roomId, action, sequence(action) - 1);
      if (!isCurrent()) return false;
      if (result.committed) {
        // Manual snapshot's older spectator field is retained for compatibility.
        if (patch.battleSnapshot) ctx.updateRoom(roomId, { battleSnapshot: patch.battleSnapshot }).catch(console.warn);
        return accept();
      }
      if (result.action?.actionKey === action.actionKey) return accept();
      return reject(result.action, "同時操作を検出しました。最新の戦闘状態に戻しました。操作をやり直してください。");
    } catch (error) {
      if (!isCurrent()) return false;
      console.error("Online commit failed", error);
      try {
        const latest = (await ctx.readRoom(roomId)).val()?.action || null;
        if (!isCurrent()) return false;
        if (latest?.actionKey === action.actionKey) return accept();
        return reject(latest, "通信エラー：最新の戦闘状態を確認しました。操作をやり直してください。");
      } catch (readError) {
        if (!isCurrent()) return false;
        const result = reject(null, "通信エラー：同期を確認できません。再接続を確認してください。");
        needsResync = true;
        return result;
      }
    }
  }

  return { begin, deferFinish, intercept, publish };
}
