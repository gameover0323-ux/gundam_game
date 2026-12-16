import { tr } from "./js_i18n_battle.js";
import { setOnlineRoomStatus } from "./js_online_display.js";
import { lookupOnlinePass } from "./js_online_firebase.js";
import { isOnlinePass } from "./js_online_pass_policy.js";
const el = id => document.getElementById(id);

export function bindOnlinePassUi(ctx) {
  const controller = mode => mode === "online2v2" ? ctx.online2v2RoomController : ctx.onlineRoomController;
  const modeSelect = el("onlineHostMode");
  const passInput = el("onlinePassInput");
  const card = el("onlinePassCard");
  const lobby = el("onlineRoom");
  let busy = false, waiting = null, nextAttempt = 0, failures = 0, interval = null;
  const errorMessage = message => ctx.showPopup(tr(message));
  const isVisible = () => lobby.style.display !== "none" && (lobby.style.display !== "" || lobby.classList.contains("active"));
  const randomActive = () => {
    const panel = el("randomMatchPanel");
    return panel && panel.style.display !== "none";
  };
  function syncButtons() {
    for (const id of ["createOnlineRoomBtn","joinOnlineRoomBtn","joinOnlinePassBtn","spectateOnlineRoomBtn","randomSpectateRoomBtn","randomMatchBtn","onlineHostMode","onlineRoomIdInput","onlinePassInput"]) {
      const node = el(id);
      if (node) node.disabled = busy || !!waiting;
    }
    el("backFromOnlineRoomBtn").disabled = busy;
  }
  function clearPass() {
    clearInterval(interval); interval = null;
    card.hidden = true;
    el("onlinePassValue").textContent = "";
  }
  function updateRemaining() {
    if (card.hidden) return;
    const seconds = Math.max(0, Math.ceil((Number(card.dataset.expiresAt) - Date.now()) / 1000));
    el("onlinePassRemaining").textContent = seconds ? tr("残り時間") + " " + Math.floor(seconds / 60) + ":" +
      String(seconds % 60).padStart(2,"0") : tr("パスの有効期限が切れました。招待URLは引き続き利用できます。");
    el("copyOnlinePassBtn").disabled = seconds === 0;
  }
  function resetLobby() {
    waiting = null; clearPass();
    el("onlineInviteUrl").textContent = "";
    el("onlineRoomIdInput").value = "";
    passInput.value = "";
    el("onlineLegacyDetails").open = false;
    setOnlineRoomStatus(el("onlineRoomStatus"), "部屋未作成");
    syncButtons();
  }
  function openLobby(mode, focus = false) {
    resetLobby();
    ctx.setBattleMode(mode); modeSelect.value = mode;
    ctx.showScreen("onlineRoom");
    if (focus) passInput.focus();
  }
  ctx.startOnline1v1Btn?.addEventListener("click", () => openLobby("online1v1"));
  ctx.startOnline2v2Btn?.addEventListener("click", () => openLobby("online2v2"));
  el("startOnlinePassBtn").addEventListener("click", () => openLobby("online1v1", true));
  modeSelect.addEventListener("change", () => ctx.setBattleMode(modeSelect.value));
  const modeFromUrl = new URLSearchParams(location.search).get("mode");
  if (["online1v1","online2v2"].includes(modeFromUrl)) modeSelect.value = modeFromUrl;
  async function run(task) {
    if (busy || waiting) return;
    if (randomActive()) { errorMessage("ランダムマッチを終了してから操作してください"); return; }
    busy = true; syncButtons();
    try { await task(); }
    catch (error) { console.error(error); errorMessage("通信エラー。もう一度お試しください"); }
    finally { busy = false; syncButtons(); }
  }
  ctx.createOnlineRoomBtn?.addEventListener("click", () => run(async () => {
    const mode = modeSelect.value;
    ctx.setBattleMode(mode);
    const selected = controller(mode);
    const result = mode === "online2v2" ? await selected.createOnline2v2Room() : await selected.createOnlineRoom();
    if (!result || !isVisible()) return;
    waiting = selected;
    if (result.reservation) {
      card.hidden = false;
      el("onlinePassValue").textContent = result.reservation.code;
      card.dataset.expiresAt = String(result.reservation.expiresAt);
      updateRemaining();
      interval = setInterval(updateRemaining, 1000);
    } else {
      el("onlineLegacyDetails").open = true;
      errorMessage("オンラインパスを発行できません。従来の招待URLをご利用ください");
    }
  }));
  ctx.joinOnlineRoomBtn?.addEventListener("click", () => run(async () => {
    const mode = ctx.getBattleMode();
    const selected = controller(mode);
    if (mode === "online2v2") await selected.joinOnline2v2Room();
    else await selected.joinOnlineRoom();
  }));
  passInput.addEventListener("input", () => { passInput.value = passInput.value.replace(/[^0-9]/g,"").slice(0,4); });
  function joinByPass() {
    const code = passInput.value;
    if (!isOnlinePass(code)) { errorMessage("4桁のオンラインパスを入力してください"); return; }
    if (Date.now() < nextAttempt) { errorMessage("少し待ってから再入力してください"); return; }
    return run(async () => {
      nextAttempt = Date.now() + 1500;
      const match = await lookupOnlinePass(code);
      if (!match) {
        if (++failures >= 5) { nextAttempt = Date.now() + 30000; failures = 0; }
        errorMessage("パスが無効、期限切れ、または参加済みです");
        return;
      }
      ctx.setBattleMode(match.mode); modeSelect.value = match.mode;
      const selected = controller(match.mode);
      const success = match.mode === "online2v2" ? await selected.joinOnline2v2Room(match) : await selected.joinOnlineRoom(match);
      if (success) failures = 0;
    });
  }
  el("joinOnlinePassBtn").addEventListener("click", joinByPass);
  passInput.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); joinByPass(); } });
  el("copyOnlinePassBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(el("onlinePassValue").textContent); errorMessage("コピーしました"); }
    catch { errorMessage("表示された番号を長押ししてコピーしてください"); }
  });
  ctx.backFromOnlineRoomBtn?.addEventListener("click", async () => {
    if (busy) return;
    busy = true; syncButtons();
    try {
      if (waiting && !(await waiting.cancelWaitingRoom())) {
        errorMessage("部屋を終了できませんでした。通信状態をご確認ください"); return;
      }
      resetLobby(); ctx.showTitle();
    } catch (error) { console.error(error); errorMessage("通信エラー。もう一度お試しください"); }
    finally { busy = false; syncButtons(); }
  });
  document.addEventListener("gbs-display-language-change", updateRemaining);
  new MutationObserver(() => {
    if (!isVisible()) { waiting = null; clearPass(); syncButtons(); }
  }).observe(lobby, { attributes:true, attributeFilter:["style","class"] });
}
