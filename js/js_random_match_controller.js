import { setOnlineRoomStatus, displayOnlinePlayerName } from "./js_online_display.js";
import { createRandomMatchInviteWatcher, isLiveRandomMatchTicket, WAITING_HEARTBEAT_MS } from "./js_random_match_presence.js";
import { tr } from "./js_i18n_battle.js";
export function createRandomMatchController(ctx) {
  const randomMatchState = {
    enabled: false,
    ticketId: null,
    sessionId: null,
    playerSide: null,
    waitingUnsubscribe: null,
    sessionUnsubscribe: null,
    enteringRoom: false
  };

  let randomMatchAnnouncementUnsubscribe = null;
  let randomMatchInviteShowing = false;
  let heartbeat = null;
  let searchGeneration = 0;
  let rerollTimer = null;

  function getRandomMatchState() {
    return randomMatchState;
  }

  function getRandomMatchNotifySettings() {
    const notify = ctx.getPlayerProfile()?.randomMatchNotify || {};
    return {
      title: notify.title === true,
      vsCpu: notify.vsCpu === true,
      vsBoss: notify.vsBoss === true
    };
  }

  function getCurrentRandomMatchNotifyScene() {
    const screens = ctx.getScreens();
    const visibleTitle = screens.title && screens.title.style.display !== "none";
    const visibleBattle = screens.battle && screens.battle.style.display !== "none";

    if (visibleTitle) return "title";

    if (visibleBattle) {
      const battleMode = ctx.getBattleMode();
      if (battleMode === "vscpu1v1" || battleMode === "vscpu2v2") return "vsCpu";
      if (battleMode === "challenge1v1" || battleMode === "challenge2v2") return "vsBoss";
    }

    return "";
  }

function canReceiveRandomMatchAnnouncement(data) {
  const profile = ctx.getPlayerProfile();

  if (!profile) return false;
  if (!data || !data.id) return false;

  if (data.status !== "recruiting") return false;

  if (data.profileId && data.profileId === profile.id) return false;
  if (randomMatchInviteShowing && document.getElementById("acceptRandomMatchInviteBtn")) return false;
  if (ctx.isOnlineEnabled() || randomMatchState.enabled) return false;

  const scene = getCurrentRandomMatchNotifyScene();
  if (!scene) return false;

  const settings = getRandomMatchNotifySettings();
  return settings[scene] === true;
}
  
  const inviteWatcher = createRandomMatchInviteWatcher({
    getProfileId: () => ctx.getPlayerProfile()?.id,
    canReceive: canReceiveRandomMatchAnnouncement,
    listenTicket: ctx.listenRandomMatchWaiting,
    readTicket: ctx.readRandomMatchTicket,
    show: showRandomMatchInvitePopup,
    dismiss: dismissRandomMatchInvite
  });

  function listenRandomMatchAnnouncementsOnceReady() {
    if (randomMatchAnnouncementUnsubscribe) return;
    randomMatchAnnouncementUnsubscribe = ctx.listenRandomMatchAnnouncement(data => inviteWatcher.watch(data));
  }

  function dismissRandomMatchInvite(id) {
    const popup = document.getElementById("popup");
    if (popup?.dataset.randomMatchInviteId !== id) return;
    delete popup.dataset.randomMatchInviteId;
    randomMatchInviteShowing = false;
    if (!document.getElementById("acceptRandomMatchInviteBtn")) return;
    popup.style.display = "none";
    popup.innerHTML = "";
  }

  function showRandomMatchInvitePopup(data) {
    const popup = document.getElementById("popup");
    if (!popup) return false;

    randomMatchInviteShowing = true;
    popup.dataset.randomMatchInviteId = data.id;

    popup.innerHTML = `
      <div style="font-weight:bold; margin-bottom:8px;">
        ${tr("誰かがランダムマッチを募集しました。")}
      </div>
      <div style="margin-bottom:10px;">
        ${tr("今すぐ駆けつけますか？")}
      </div>
      <div style="font-size:12px; opacity:0.8; margin-bottom:10px;">
        ${tr("募集者：")}<span id="randomMatchRecruiterName"></span>
      </div>
      <button id="acceptRandomMatchInviteBtn">${tr("はい")}</button>
      <button id="declineRandomMatchInviteBtn">${tr("いいえ")}</button>
    `;

    popup.style.display = "block";
    const recruiter = document.getElementById("randomMatchRecruiterName");
    if (recruiter) recruiter.textContent = data.profileName || tr("プレイヤー");
    document.getElementById("acceptRandomMatchInviteBtn")?.addEventListener("click", async () => {
      const button = document.getElementById("acceptRandomMatchInviteBtn");
      if (button?.disabled) return;
      if (button) button.disabled = true;
      const valid = await inviteWatcher.confirm(data);
      if (popup.dataset.randomMatchInviteId !== data.id) return;
      dismissRandomMatchInvite(data.id);
      if (!valid) { ctx.showPopup(tr("募集は終了しました")); return; }
      if (ctx.isOnlineEnabled() || randomMatchState.enabled || !ctx.getPlayerProfile()) return;
      jumpToRandomMatchFromAnnouncement();
    });
    document.getElementById("declineRandomMatchInviteBtn")?.addEventListener("click", () => dismissRandomMatchInvite(data.id));
    return true;
  }

  function jumpToRandomMatchFromAnnouncement() {
    ctx.abortCurrentBattleWithoutRecordForRandomMatch();

    ctx.setBattleMode("online1v1");
    ctx.showScreen("onlineRoom");

    const onlineRoomStatus = ctx.getOnlineRoomStatus();
    if (onlineRoomStatus) {
      setOnlineRoomStatus(onlineRoomStatus, "ランダムマッチへ駆けつけています…");
    }

    ensureRandomMatchUi();
    startRandomMatch();
  }

  function getRandomMatchProfileData() {
    const profile = ctx.getPlayerProfile();

    return {
      profileId: profile?.id || null,
      profileName: profile?.name || profile?.id || "ゲスト",
      equippedTitles: Array.isArray(profile?.equippedTitles)
        ? profile.equippedTitles
        : []
    };
  }

  function cleanupRandomMatchListeners() {
    if (typeof randomMatchState.waitingUnsubscribe === "function") {
      randomMatchState.waitingUnsubscribe();
    }

    if (typeof randomMatchState.sessionUnsubscribe === "function") {
      randomMatchState.sessionUnsubscribe();
    }

    randomMatchState.waitingUnsubscribe = null;
    randomMatchState.sessionUnsubscribe = null;
  }

  function stopRecruiting(ticketId) {
    clearInterval(heartbeat);
    heartbeat = null;
    if (!ticketId) return;
    ctx.removeRandomMatchWaiting(ticketId).catch(console.warn);
    ctx.clearRandomMatchAnnouncement(ticketId).catch(console.warn);
  }

  function resetRandomMatchState() {
    searchGeneration++;
    clearTimeout(rerollTimer);
    rerollTimer = null;
    cleanupRandomMatchListeners();
    stopRecruiting(randomMatchState.ticketId);

    randomMatchState.enabled = false;
    randomMatchState.ticketId = null;
    randomMatchState.sessionId = null;
    randomMatchState.playerSide = null;
    randomMatchState.enteringRoom = false;

    const panel = document.getElementById("randomMatchPanel");
    if (panel) {
      panel.style.display = "none";
      panel.innerHTML = "";
    }
  }

  function ensureRandomMatchUi() {
    if (!ctx.getPlayerProfile()) {
      return;
    }

    if (document.getElementById("randomMatchBtn")) return;

    const btn = document.createElement("button");
    btn.id = "randomMatchBtn";
    btn.textContent = tr("ランダムマッチ");
    btn.style.margin = "8px";

    const panel = document.createElement("div");
    panel.id = "randomMatchPanel";
    panel.style.display = "none";
    panel.style.margin = "12px 0";
    panel.style.padding = "8px";
    panel.style.border = "2px solid #fff";

    const onlineRoomStatus = ctx.getOnlineRoomStatus();
    const createOnlineRoomBtn = ctx.getCreateOnlineRoomBtn();
    const screens = ctx.getScreens();

    const parent = onlineRoomStatus?.parentNode || screens.onlineRoom;
    if (!parent) return;

    if (createOnlineRoomBtn?.parentNode) {
      createOnlineRoomBtn.parentNode.insertBefore(btn, createOnlineRoomBtn.nextSibling);
    } else {
      parent.appendChild(btn);
    }

    parent.appendChild(panel);

    btn.addEventListener("click", startRandomMatch);
  }

  function renderRandomMatchSearching() {
    const panel = document.getElementById("randomMatchPanel");
    if (!panel) return;

    panel.style.display = "";
    panel.innerHTML = `
      <h3>${tr("ランダムマッチ")}</h3>
      <div id="randomMatchStatus">${tr("マッチング相手を探しています...")}</div>
      <button id="randomMatchCancelBtn">${tr("キャンセル")}</button>
    `;

    document.getElementById("randomMatchCancelBtn")?.addEventListener("click", cancelRandomMatch);
  }

  function getRandomMatchTitleText(playerData) {
    const titleIds = Array.isArray(playerData?.equippedTitles)
      ? playerData.equippedTitles
      : [];

    if (titleIds.length === 0) {
      return tr("称号なし");
    }

    return titleIds.map(id => `[${ctx.getTitleName(id)}]`).join("");
  }

  function renderRandomMatchPlayerLabel(side, playerData) {
    const title = document.getElementById("randomMatchTitles" + side);
    const name = document.getElementById("randomMatchName" + side);
    if (title) title.textContent = getRandomMatchTitleText(playerData);
    if (name) name.textContent = displayOnlinePlayerName(playerData);
  }

  function renderRandomMatchSession(sessionData) {
    const panel = document.getElementById("randomMatchPanel");
    if (!panel || !sessionData) return;

    const side = randomMatchState.playerSide;
    const enemySide = side === "A" ? "B" : "A";
    const myData = sessionData.players?.[side] || {};
    const enemyData = sessionData.players?.[enemySide] || {};
    const myReady = !!myData.ready;
    const enemyReady = !!enemyData.ready;
    const myChat = sessionData.chat?.[side]?.text || "";
    const enemyChat = sessionData.chat?.[enemySide]?.text || "";

    panel.style.display = "";
    panel.innerHTML = `
      <h3>${tr("ランダムマッチ成立")}</h3>

      <div style="margin-bottom:8px;">
        <div>${tr("あなた")}</div>
        <div id="randomMatchTitlesMe"></div><div id="randomMatchNameMe"></div>
      </div>

      <div style="margin-bottom:8px;">
        <div>${tr("対戦相手")}</div>
        <div id="randomMatchTitlesEnemy"></div><div id="randomMatchNameEnemy"></div>
      </div>

      <div style="border-top:1px solid #fff;border-bottom:1px solid #fff;padding:6px;margin:8px 0;text-align:left;">
        <div>${tr("[あなた]")} <span id="randomMatchMyChat"></span></div>
        <div>${tr("[相手]")} <span id="randomMatchEnemyChat"></span></div>
      </div>

      <div>
        <input id="randomMatchChatInput" maxlength="50" placeholder="${tr("生存確認チャット 50文字まで")}">
        <button id="randomMatchChatSendBtn">${tr("送信")}</button>
      </div>

      <div id="randomMatchReadyStatus" style="margin:8px 0;">
        ${myReady ? tr("相手からの返答待ちです") : tr("準備OKを押してください")}
        ${enemyReady ? "<br>" + tr("相手は準備OKです") : ""}
      </div>

      <button id="randomMatchReadyBtn" ${myReady ? "disabled" : ""}>${tr("準備OK")}</button>
      <button id="randomMatchRerollBtn">${tr("再抽選")}</button>
    `;

    renderRandomMatchPlayerLabel("Me", myData);
    renderRandomMatchPlayerLabel("Enemy", enemyData);
    document.getElementById("randomMatchMyChat").textContent = myChat;
    document.getElementById("randomMatchEnemyChat").textContent = enemyChat;
    document.getElementById("randomMatchChatSendBtn")?.addEventListener("click", sendRandomMatchChat);
    document.getElementById("randomMatchReadyBtn")?.addEventListener("click", readyRandomMatch);
    document.getElementById("randomMatchRerollBtn")?.addEventListener("click", rerollRandomMatch);
  }

  async function startRandomMatch() {
    if (randomMatchState.enabled) return;
    resetRandomMatchState();
    const generation = searchGeneration;
    const isCurrent = () => generation === searchGeneration && randomMatchState.enabled;
    randomMatchState.enabled = true;
    try {
      await ctx.cleanupOldRandomMatch();
      if (!isCurrent()) return;
      renderRandomMatchSearching();

      const profile = ctx.getPlayerProfile();
      if (!profile) {
        ctx.showPopup(tr("ランダムマッチはプレイヤー登録・ログイン中のみ利用できます"));
        resetRandomMatchState();
        return;
      }

      const myTicketId = ctx.createRoomId() + "_" + Date.now();
      const myProfile = getRandomMatchProfileData();
      const now = Date.now();

      randomMatchState.ticketId = myTicketId;

      const waitingSnapshot = await ctx.readRandomMatchWaiting();
      if (!isCurrent()) return;

      let opponentTicket = null;
      let opponentTicketId = null;

      if (waitingSnapshot.exists()) {
        waitingSnapshot.forEach(childSnap => {
          if (opponentTicket) return;

          const data = childSnap.val();
          if (!data) return;
          if (childSnap.key === myTicketId) return;
          if (!isLiveRandomMatchTicket(data)) return;
          if (data.profileId === profile.id) return;

          opponentTicket = data;
          opponentTicketId = childSnap.key;
        });
      }

      if (opponentTicket && opponentTicketId) {
        const matched = await createRandomMatchSessionFromTickets({
          opponentTicketId,
          opponentTicket,
          myTicketId,
          myProfile,
          isCurrent
        });
        if (matched || !isCurrent()) return;
      }

      await ctx.writeRandomMatchWaiting(myTicketId, {
        ticketId: myTicketId,
        status: "waiting",
        presenceVersion: 1,
        sessionId: null,
        createdAt: now,
        updatedAt: Date.now(),
        ...myProfile
      });
      if (!isCurrent()) { ctx.removeRandomMatchWaiting(myTicketId).catch(console.warn); return; }

      randomMatchState.waitingUnsubscribe = ctx.listenRandomMatchWaiting(myTicketId, data => {
        if (!isCurrent()) return;
        if (!data) {
          resetRandomMatchState();
          ctx.showPopup(tr("募集は終了しました"));
          return;
        }

        if (data.status === "matched" && data.sessionId) {
          cleanupRandomMatchListeners();
          stopRecruiting(myTicketId);

          randomMatchState.sessionId = data.sessionId;
          randomMatchState.playerSide = "A";

          listenRandomMatchSessionById(data.sessionId);
        }
      });
      if (!isCurrent() || randomMatchState.sessionId) return;
      heartbeat = setInterval(async () => {
        if (!isCurrent() || randomMatchState.sessionId) return;
        try { await ctx.refreshRandomMatchWaiting(myTicketId); } catch (error) { console.warn(error); }
      }, WAITING_HEARTBEAT_MS);
      await ctx.writeRandomMatchAnnouncement({
        id: myTicketId,
        profileId: profile.id,
        profileName: profile.name || profile.id || "プレイヤー",
        status: "recruiting",
        createdAt: now,
        updatedAt: Date.now()
      });
      if (!isCurrent() || randomMatchState.sessionId) await ctx.clearRandomMatchAnnouncement(myTicketId);
    } catch (error) {
      console.error(error);
      if (!isCurrent()) return;
      ctx.showPopup(`${tr("ランダムマッチ開始エラー：")}${error.message}`);
      resetRandomMatchState();
    }
  }

  async function createRandomMatchSessionFromTickets({
    opponentTicketId,
    opponentTicket,
    myTicketId,
    myProfile,
    isCurrent
  }) {
    const sessionId = ctx.createRoomId() + "_" + Date.now();
    const now = Date.now();

    await ctx.writeRandomMatchSession(sessionId, {
      sessionId,
      status: "confirming",
      roomId: null,
      rerollBy: null,
      createdAt: now,
      updatedAt: now,
      players: {
        A: {
          profileId: opponentTicket.profileId || null,
          profileName: opponentTicket.profileName || "ゲスト",
          equippedTitles: Array.isArray(opponentTicket.equippedTitles)
            ? opponentTicket.equippedTitles
            : [],
          ready: false
        },
        B: {
          ...myProfile,
          ready: false
        }
      },
      chat: {
        A: {
          text: "",
          updatedAt: 0
        },
        B: {
          text: "",
          updatedAt: 0
        }
      }
    });

    if (!isCurrent()) {
      await ctx.removeRandomMatchSession(sessionId).catch(console.warn);
      return false;
    }
    const claimed = await ctx.claimRandomMatchWaiting(opponentTicketId, sessionId);
    if (!claimed || !isCurrent()) {
      await ctx.removeRandomMatchSession(sessionId).catch(console.warn);
      return false;
    }
    randomMatchState.sessionId = sessionId;
    randomMatchState.playerSide = "B";
    stopRecruiting(myTicketId);
    ctx.clearRandomMatchAnnouncement(opponentTicketId).catch(console.warn);
    listenRandomMatchSessionById(sessionId);
    return true;
  }

  function listenRandomMatchSessionById(sessionId) {
    cleanupRandomMatchListeners();

    randomMatchState.sessionUnsubscribe = ctx.listenRandomMatchSession(sessionId, sessionData => {
      if (!sessionData) {
        if (randomMatchState.enabled && !randomMatchState.enteringRoom) {
          ctx.showPopup(tr("マッチングが解除されました"));
          resetRandomMatchState();
        }
        return;
      }

      handleRandomMatchSessionUpdate(sessionData);
    });
  }

  function handleRandomMatchSessionUpdate(sessionData) {
    if (!randomMatchState.enabled) return;

    if (sessionData.status === "cancelled") {
      resetRandomMatchState();
      ctx.showPopup(tr("マッチングが解除されました"));
      return;
    }

    if (sessionData.status === "reroll") {
      const rerollBy = sessionData.rerollBy;
      if (rerollBy && rerollBy !== randomMatchState.playerSide) {
        ctx.showPopup(tr("再抽選が選択されました"));
      }

      const oldSessionId = randomMatchState.sessionId;

      resetRandomMatchState();

      const generation = searchGeneration;
      rerollTimer = setTimeout(() => {
        if (generation !== searchGeneration) return;
        if (oldSessionId) {
          ctx.removeRandomMatchSession(oldSessionId).catch(() => {});
        }
        startRandomMatch();
      }, 700);

      return;
    }

    if (sessionData.status === "completed" && sessionData.roomId) {
      enterRandomMatchedRoom(sessionData.roomId);
      return;
    }

    renderRandomMatchSession(sessionData);

    const playerAReady = !!sessionData.players?.A?.ready;
    const playerBReady = !!sessionData.players?.B?.ready;

    if (
      sessionData.status === "confirming" &&
      playerAReady &&
      playerBReady &&
      randomMatchState.playerSide === "A" &&
      !randomMatchState.enteringRoom
    ) {
      createRoomFromRandomMatchSession(sessionData);
    }
  }

  async function sendRandomMatchChat() {
    if (!randomMatchState.sessionId || !randomMatchState.playerSide) return;

    const input = document.getElementById("randomMatchChatInput");
    const text = String(input?.value || "").trim().slice(0, 50);

    await ctx.updateRandomMatchSession(randomMatchState.sessionId, {
      [`chat/${randomMatchState.playerSide}/text`]: text,
      [`chat/${randomMatchState.playerSide}/updatedAt`]: Date.now(),
      updatedAt: Date.now()
    });

    if (input) {
      input.value = "";
    }
  }

  async function readyRandomMatch() {
    if (!randomMatchState.sessionId || !randomMatchState.playerSide) return;

    await ctx.updateRandomMatchSession(randomMatchState.sessionId, {
      [`players/${randomMatchState.playerSide}/ready`]: true,
      updatedAt: Date.now()
    });

    const status = document.getElementById("randomMatchReadyStatus");
    if (status) {
      status.textContent = tr("相手からの返答待ちです");
    }
  }

  async function rerollRandomMatch() {
    if (!randomMatchState.sessionId || !randomMatchState.playerSide) {
      resetRandomMatchState();
      startRandomMatch();
      return;
    }

    await ctx.updateRandomMatchSession(randomMatchState.sessionId, {
      status: "reroll",
      rerollBy: randomMatchState.playerSide,
      updatedAt: Date.now()
    });

    ctx.showPopup(tr("再抽選します"));
  }

  async function cancelRandomMatch() {
    const ticketId = randomMatchState.ticketId;
    const sessionId = randomMatchState.sessionId;

    resetRandomMatchState();

    if (ticketId) {
      await ctx.removeRandomMatchWaiting(ticketId).catch(() => {});
    }

    if (sessionId) {
      await ctx.updateRandomMatchSession(sessionId, {
        status: "cancelled",
        rerollBy: null,
        updatedAt: Date.now()
      }).catch(() => {});
    }
  }

  async function createRoomFromRandomMatchSession(sessionData) {
    if (randomMatchState.enteringRoom) return;
    randomMatchState.enteringRoom = true;

    const roomId = ctx.createRoomId();
    const now = Date.now();

    const initialRoomData = ctx.buildInitialRoomData({ mode: "online1v1" });

    initialRoomData.players.A = {
      ...initialRoomData.players.A,
      joined: true,
      ready: false,
      unitId: null,
      left: false,
      lastSeen: now,
      profileId: sessionData.players?.A?.profileId || null,
      profileName: sessionData.players?.A?.profileName || "ゲスト",
      equippedTitles: Array.isArray(sessionData.players?.A?.equippedTitles)
        ? sessionData.players.A.equippedTitles
        : []
    };

    initialRoomData.players.B = {
      ...initialRoomData.players.B,
      joined: true,
      ready: false,
      unitId: null,
      left: false,
      lastSeen: now,
      profileId: sessionData.players?.B?.profileId || null,
      profileName: sessionData.players?.B?.profileName || "ゲスト",
      equippedTitles: Array.isArray(sessionData.players?.B?.equippedTitles)
        ? sessionData.players.B.equippedTitles
        : []
    };

    initialRoomData.meta.status = "selecting";
    initialRoomData.meta.updatedAt = now;

    await ctx.writeRoom(roomId, initialRoomData);

    await ctx.updateRandomMatchSession(randomMatchState.sessionId, {
      status: "completed",
      roomId,
      updatedAt: Date.now()
    });

    enterRandomMatchedRoom(roomId);
  }

  function enterRandomMatchedRoom(roomId) {
    if (!randomMatchState.enabled) return;

    const playerSide = randomMatchState.playerSide;
    if (playerSide !== "A" && playerSide !== "B") return;

    randomMatchState.enteringRoom = true;

    cleanupRandomMatchListeners();

    ctx.enterRandomMatchedRoom({
      roomId,
      playerSide
    });

    const panel = document.getElementById("randomMatchPanel");
    if (panel) {
      panel.style.display = "none";
      panel.innerHTML = "";
    }
  }

  return {
    getRandomMatchState,
    resetRandomMatchState,
    ensureRandomMatchUi,
    listenRandomMatchAnnouncementsOnceReady,
    startRandomMatch,
    enterRandomMatchedRoom
  };
}
