import { tr } from "./js_i18n_battle.js";
import { setOnlineRoomStatus } from "./js_online_display.js";
import { reserveOnlinePass, claimOnlineRoomGuest, cancelWaitingOnlineRoom } from "./js_online_firebase.js";
export function createOnlineRoomController(ctx) {
  let roomIdMatchActiveRoomId = null;
  let roomIdMatchUnsubscribe = null;
  let roomIdMatchEntering = false;

  function cleanupRoomIdMatchListener() {
    if (typeof roomIdMatchUnsubscribe === "function") {
      roomIdMatchUnsubscribe();
    }
    roomIdMatchUnsubscribe = null;
  }

  function enterRoomIdMatchedRoom(roomId, playerSide) {
    if (!roomId || (playerSide !== "A" && playerSide !== "B")) return;
    if (roomIdMatchEntering && roomIdMatchActiveRoomId === roomId) return;

    roomIdMatchEntering = true;
    roomIdMatchActiveRoomId = roomId;
    cleanupRoomIdMatchListener();

    const onlineRoomStatus = ctx.getOnlineRoomStatus();
    if (onlineRoomStatus) {
      setOnlineRoomStatus(onlineRoomStatus, `オンラインマッチ成立。あなたはPLAYER ${playerSide}です。`);
    }

    enterOnlineSelect();

    ctx.readRoom(roomId).then(snapshot => {
      if (!snapshot.exists()) return;
      applyOnlineRoomData(snapshot.val());
    });

    roomIdMatchUnsubscribe = ctx.listenRoom(roomId, roomData => {
      if (!roomData) return;
      applyOnlineRoomData(roomData);
    });
  }

  function getOnlineProfilePatch(playerKey) {
    const profile = ctx.getPlayerProfile();

    if (!profile) {
      return {
        [`players/${playerKey}/profileId`]: null,
        [`players/${playerKey}/profileName`]: "ゲスト",
        [`players/${playerKey}/equippedTitles`]: []
      };
    }

    return {
      [`players/${playerKey}/profileId`]: profile.id || null,
      [`players/${playerKey}/profileName`]: profile.name || profile.id || "名無し",
      [`players/${playerKey}/equippedTitles`]: Array.isArray(profile.equippedTitles)
        ? profile.equippedTitles
        : []
    };
  }

  async function createOnlineRoom() {
    try {
      await ctx.cleanupOldRooms();
      cleanupRoomIdMatchListener();

      const roomId = ctx.createRoomId();
      roomIdMatchActiveRoomId = roomId;
      roomIdMatchEntering = false;

      const onlineRoomStatus = ctx.getOnlineRoomStatus();
      const onlineInviteUrl = ctx.getOnlineInviteUrl();

      if (onlineRoomStatus) {
        setOnlineRoomStatus(onlineRoomStatus, `部屋作成中...\n部屋ID：${roomId}`);
      }

      const initialRoomData = ctx.buildInitialRoomData({ mode: "online1v1" });
      const profile = ctx.getPlayerProfile();

      Object.assign(initialRoomData.players.A, {
        joined: true,
        ready: false,
        unitId: null,
        profileId: profile?.id || null,
        profileName: profile?.name || profile?.id || "ゲスト",
        equippedTitles: Array.isArray(profile?.equippedTitles)
          ? profile.equippedTitles
          : [],
        lastSeen: Date.now()
      });

      let reservation = null;
      try { reservation = await reserveOnlinePass(roomId, "online1v1"); }
      catch (error) { console.warn("Online pass unavailable; retaining legacy invite", error); }
      if (reservation) {
        initialRoomData.meta.onlinePass = reservation.code;
        initialRoomData.meta.onlinePassExpiresAt = reservation.expiresAt;
      }
      await ctx.writeRoom(roomId, initialRoomData);

      ctx.setOnlineState({
        enabled: true,
        roomId,
        myPlayer: "A",
        isHost: true
      });

      ctx.setOnlineSelectEntered(false);
      ctx.setOnlineBattleStarted(false);

      const inviteUrl = `${location.origin}${location.pathname}?mode=online1v1&room=${roomId}`;

      if (onlineRoomStatus) {
        setOnlineRoomStatus(onlineRoomStatus, `部屋を作成しました。あなたはPLAYER Aです。部屋ID：${roomId}`);
      }

      if (onlineInviteUrl) {
        onlineInviteUrl.textContent = inviteUrl;
      }

      roomIdMatchUnsubscribe = ctx.listenRoom(roomId, roomData => {
        if (!roomData || !ctx.isOnlineEnabled() || ctx.getOnlineRoomId() !== roomId) return;

        const playerBJoined = roomData.players?.B?.joined;
        const status = ctx.getOnlineRoomStatus();

        if (status) {
          setOnlineRoomStatus(status, playerBJoined ? `PLAYER B が参加しました。機体選択へ移動します。部屋ID：${roomId}` : `PLAYER B の参加待ちです。部屋ID：${roomId}`);
        }

        if (playerBJoined) {
          enterRoomIdMatchedRoom(roomId, "A");
        }
      });
      return { roomId, reservation };
    } catch (error) {
      console.error(error);

      const onlineRoomStatus = ctx.getOnlineRoomStatus();
      if (onlineRoomStatus) {
        setOnlineRoomStatus(onlineRoomStatus, "部屋作成に失敗しました");
      }

      ctx.showPopup(`部屋作成エラー：${error.message}`);
    }
  }

  async function joinOnlineRoom(match = null) {
    try {
      await ctx.cleanupOldRooms();
      cleanupRoomIdMatchListener();

      const onlineRoomIdInput = ctx.getOnlineRoomIdInput();
      const onlineRoomStatus = ctx.getOnlineRoomStatus();
      const roomId = match?.roomId || onlineRoomIdInput?.value.trim();

      if (!roomId) {
        ctx.showPopup("部屋IDを入力してください");
        return;
      }

      const snapshot = await ctx.readRoom(roomId);

      if (!snapshot.exists()) {
        ctx.showPopup("部屋が見つかりません");
        return;
      }

      const profileFields = Object.fromEntries(Object.entries(getOnlineProfilePatch("B"))
        .map(([key, value]) => [key.split("/").pop(), value]));
      const claimed = await claimOnlineRoomGuest(roomId, "online1v1", match?.pass ?? null, {
        unitId: null, ...profileFields
      });
      if (!claimed) {
        ctx.showPopup(tr("パスが無効、期限切れ、または参加済みです"));
        return false;
      }

      roomIdMatchActiveRoomId = roomId;
      roomIdMatchEntering = false;

      ctx.setOnlineState({
        enabled: true,
        roomId,
        myPlayer: "B",
        isHost: false
      });

      ctx.setOnlineSelectEntered(false);
      ctx.setOnlineBattleStarted(false);

      if (onlineRoomStatus) {
        setOnlineRoomStatus(onlineRoomStatus, "部屋に参加しました。機体選択へ移動します。");
      }

      enterRoomIdMatchedRoom(roomId, "B");
      return true;
    } catch (error) {
      console.error(error);
      ctx.showPopup(`部屋参加エラー：${error.message}`);
    }
  }

  function bootOnlineFromUrl() {
    const params = new URLSearchParams(location.search);
    const mode = params.get("mode");
    const roomId = params.get("room");

    if (mode !== "online1v1" || !roomId) return;

    ctx.setBattleMode("online1v1");
    ctx.showScreen("onlineRoom");

    const onlineRoomIdInput = ctx.getOnlineRoomIdInput();
    const onlineRoomStatus = ctx.getOnlineRoomStatus();

    if (onlineRoomIdInput) {
      onlineRoomIdInput.value = roomId;
      const legacy = onlineRoomIdInput.closest("details");
      if (legacy) legacy.open = true;
    }

    if (onlineRoomStatus) {
      setOnlineRoomStatus(onlineRoomStatus, "招待URLから部屋IDを読み込みました。「部屋に入る」を押してください。");
    }
  }


function cloneOnlineUnitSnapshot(unit) {
  if (!unit) return null;
  return JSON.parse(JSON.stringify(unit));
}

function getOnlineSelectedUnit(playerData) {
  if (playerData?.unitSnapshot) return playerData.unitSnapshot;
  if (playerData?.unitId) return ctx.getUnitById(playerData.unitId);
  return null;
}

  
  async function selectOnlineUnit(unit) {
    if (!ctx.isOnlineEnabled || !ctx.isOnlineEnabled()) return false;
    if (!unit) return true;

    const roomId = ctx.getOnlineRoomId();
    const myPlayer = ctx.getOnlineMyPlayer();

    if (!roomId || (myPlayer !== "A" && myPlayer !== "B")) {
      ctx.showPopup("オンライン部屋情報が取得できません");
      return true;
    }

    if (myPlayer === "A") {
      ctx.setSelectedUnitA(unit);
    } else {
      ctx.setSelectedUnitB(unit);
    }

    ctx.updateSelectUi();

    await ctx.updateRoom(roomId, {
  [`players/${myPlayer}/unitId`]: unit.id || unit.name,
  [`players/${myPlayer}/unitName`]: unit.name || unit.id,
  [`players/${myPlayer}/unitSnapshot`]: cloneOnlineUnitSnapshot(unit),
  [`players/${myPlayer}/ready`]: true,
  [`players/${myPlayer}/lastSeen`]: Date.now(),
  "meta/status": "selecting",
  "meta/updatedAt": Date.now()
});

    return true;
  }

  function applyOnlineRoomData(roomData) {
    if (!ctx.isOnlineEnabled() || !roomData) return;

    ctx.renderOnlineExtraUi(roomData);
    ctx.applyOnlinePeaceRequest(roomData);
    ctx.applyOnlineMetaResult(roomData);

    const playerA = roomData.players?.A || {};
    const playerB = roomData.players?.B || {};

  const unitA = getOnlineSelectedUnit(playerA);
const unitB = getOnlineSelectedUnit(playerB);

if (unitA) {
  ctx.setSelectedUnitA(unitA);
}

if (unitB) {
  ctx.setSelectedUnitB(unitB);
}

    ctx.updateSelectUi();

    // Initialize before applying received battle state.

    if (
      !ctx.isOnlineSpectator() &&
      !ctx.getOnlineBattleStarted() &&
      playerA.ready &&
      playerB.ready &&
      ctx.getSelectedUnitA() &&
      ctx.getSelectedUnitB()
    ) {
      ctx.saveOnlineEncounteredPlayer(roomData);
      ctx.setOnlineBattleStarted(true);
      ctx.initOnline1v1Battle(ctx.getSelectedUnitA(), ctx.getSelectedUnitB());
    }
    if (!ctx.isOnlineSpectator() && ctx.getOnlineBattleStarted()) {
      ctx.applyOnlineAction(roomData.action, roomData.battleSnapshot || null);
    }
  }

  function enterOnlineSelect() {
    if (ctx.getOnlineSelectEntered()) return;

    ctx.setBattleMode("online1v1");
    ctx.setTeamA(null);
    ctx.setTeamB(null);
    ctx.setSelectedUnitA(null);
    ctx.setSelectedUnitB(null);
    ctx.setSelectingPlayer(ctx.getOnlineMyPlayer() === "B" ? "B" : "A");
    ctx.setOnlineBattleStarted(false);
    ctx.setOnlineSelectEntered(true);
    ctx.showScreen("select");
    ctx.loadUnitButtons();
  }

  function initOnline1v1Battle(unitA, unitB) {
    const playerAState = ctx.createBattleState(unitA);
    const playerBState = ctx.createBattleState(unitB);

    ctx.setPlayerAState(playerAState);
    ctx.setPlayerBState(playerBState);

    ctx.resetActionCount(playerAState);
    ctx.resetActionCount(playerBState);

    ctx.resetBattleRuntimeState({
      currentTurn: 1,
      currentPlayer: "A",
      isTestMode: false,
      onlineBattleFinished: false
    });

    ctx.applyBattleDisplayNames();
    ctx.redrawBattleBoards();
    ctx.ensureOnlineBattleExtraUi();

    const attackLog = document.getElementById("attackLog");
    if (attackLog) {
      attackLog.textContent = tr("オンラインバトル開始");
    }

    ctx.updateDebugButtonVisibility();
    ctx.showScreen("battle");
  }

  async function cancelWaitingRoom() {
    const roomId = ctx.getOnlineRoomId();
    if (!ctx.isOnlineEnabled() || !roomId || ctx.getOnlineMyPlayer() !== "A") return true;
    const cancelled = await cancelWaitingOnlineRoom(roomId, "online1v1");
    if (cancelled) cleanupRoomIdMatchListener();
    return cancelled;
  }

  return {
    cancelWaitingRoom,
    getOnlineProfilePatch,
    createOnlineRoom,
    joinOnlineRoom,
    bootOnlineFromUrl,
    selectOnlineUnit,
    applyOnlineRoomData,
    enterOnlineSelect,
    initOnline1v1Battle
  };
}
