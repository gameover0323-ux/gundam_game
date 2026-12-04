import { tr, getDisplayLanguage } from "./js_i18n_battle.js";
export function createPlayerStatsUi(ctx) {
  function refreshVisibleTitleLabels() {
    const content = document.getElementById("playerStatsContent");
    if (!content) return;
    for (const button of content.querySelectorAll(".title-chip[data-title-id]")) {
      const id = button.dataset.titleId;
      if (!id || !ctx.getPlayerProfile()?.titles?.unlocked?.[id]) continue;
      button.textContent = "[" + ctx.getTitleName(id) + "]" + (button.classList.contains("equipped-title") ? " ✕" : "");
    }
    for (const button of content.querySelectorAll(".encountered-player-btn[data-profile-id]")) {
      const label = button.querySelector(".encountered-title-label");
      if (!label) continue;
      const ids = ctx.getPlayerProfile()?.encounteredPlayers?.[button.dataset.profileId]?.equippedTitles;
      label.textContent = Array.isArray(ids) && ids.length ? ids.map(id => "[" + ctx.getTitleName(id) + "]").join("") : tr("称号なし");
    }
  }
  document.addEventListener("gbs-display-language-change", refreshVisibleTitleLabels);

  function formatWinLose(record) {
    const win = record?.win || 0;
    const lose = record?.lose || 0;
    const total = win + lose;
    const rate = total > 0 ? Math.round((win / total) * 100) : 0;
    return getDisplayLanguage() === "vi"
      ? `Thắng ${win} · Thua ${lose} · Tỷ lệ thắng ${rate}%`
      : `Win ${win} Lose ${lose} 勝率${rate}%`;
  }

  function getDisplayNameById(unitId) {
    const rawName = ctx.getUnitNameById ? ctx.getUnitNameById(unitId) : unitId;
    if (rawName && rawName !== unitId) return tr(rawName);

    const groups = ctx.getTitleGroups ? ctx.getTitleGroups() : [];
    const group = groups.find(item => item.groupId === unitId);

    if (group?.label) {
      return tr(String(group.label).replace(/(使用|撃破)$/g, ""));
    }

    return unitId;
  }

  function renderDefeatedList(defeated = {}, playerIds = false) {
    const entries = Object.entries(defeated);

    if (entries.length === 0) {
      return `<div class="player-stats-line">${tr("記録なし")}</div>`;
    }

    return entries
      .sort((a, b) => b[1] - a[1])
      .map(([unitId, count]) => `
        <div class="player-stats-line">
          ${playerIds ? unitId : getDisplayNameById(unitId)}：${getDisplayLanguage() === "vi" ? `Đã hạ ${count}` : `${count}撃破`}
        </div>
      `)
      .join("");
  }

  function renderVsList(vs = {}, playerIds = false) {
    const entries = Object.entries(vs);

    if (entries.length === 0) {
      return `<div class="player-stats-line">${tr("記録なし")}</div>`;
    }

    return entries
      .map(([unitId, record]) => {
        return `<div class="player-stats-line">vs ${playerIds ? unitId : getDisplayNameById(unitId)}：${formatWinLose(record)}</div>`;
      })
      .join("");
  }

  function getTwoVtwoBossWinCount(unitStats, bossId) {
    const buckets = [
      unitStats?.twoVtwo?.offline,
      unitStats?.twoVtwo?.cpu,
      unitStats?.twoVtwo?.online
    ];

    return buckets.reduce((sum, bucket) => {
      return sum + Number(bucket?.defeated?.[bossId] || 0);
    }, 0);
  }

  function getUnlockedBossTrophiesForUnit(profile, unitId) {
    const unitStats = profile?.stats?.units?.[unitId] || {};
    const vs = unitStats?.cpu?.vs || {};

    const unlocked = [];

    ctx.getBossTrophyRules().forEach(rule => {
      const normalBossWin = Number(vs?.[rule.bossId]?.win || 0);
      const twoVtwoBossWin = getTwoVtwoBossWinCount(unitStats, rule.bossId);
      const totalWin = normalBossWin + twoVtwoBossWin;

      if (totalWin < Number(rule.unlockAt || 1)) return;

      if (Array.isArray(rule.twoVtwoTrophies)) {
        rule.twoVtwoTrophies.forEach(trophyId => {
          if (!unlocked.includes(trophyId)) unlocked.push(trophyId);
        });
        return;
      }

      if (rule.trophyId && !unlocked.includes(rule.trophyId)) {
        unlocked.push(rule.trophyId);
      }
    });

    return unlocked;
  }

  function getBossTrophyLabel(trophyId) {
    const rules = ctx.getBossTrophyRules();

    const normalRule = rules.find(rule => rule.trophyId === trophyId);
    if (normalRule) return normalRule.label || trophyId;

    const twoVtwoRule = rules.find(rule =>
      Array.isArray(rule.twoVtwoTrophies) &&
      rule.twoVtwoTrophies.includes(trophyId)
    );

    return twoVtwoRule ? trophyId : trophyId;
  }

  function renderEncounteredPlayerList(encounteredPlayers = {}) {
    const entries = Object.entries(encounteredPlayers);

    if (entries.length === 0) {
      return `<div class="player-stats-line">${tr("記録なし")}</div>`;
    }

    return entries
      .sort((a, b) => {
        const aTime = new Date(a[1]?.lastMatchedAt || 0).getTime();
        const bTime = new Date(b[1]?.lastMatchedAt || 0).getTime();
        return bTime - aTime;
      })
      .map(([profileId, data]) => {
        const titles = Array.isArray(data.equippedTitles) && data.equippedTitles.length > 0
          ? data.equippedTitles.map(id => `[${ctx.getTitleName(id)}]`).join("")
          : tr("称号なし");

        return `
          <button class="encountered-player-btn" data-profile-id="${profileId}">
            <span class="encountered-title-label">${titles}</span><br>
            ${data.profileName || profileId}<br>
            ${tr("対戦回数")}：${data.count || 1}
          </button>
        `;
      })
      .join("");
  }

  function showEncounteredPlayerCard(profileId) {
    const profile = ctx.getPlayerProfile();
    const data = profile?.encounteredPlayers?.[profileId];
    if (!data) return;

    const titles = Array.isArray(data.equippedTitles) && data.equippedTitles.length > 0
      ? data.equippedTitles.map(id => `[${ctx.getTitleName(id)}]`).join("")
      : tr("称号なし");

    ctx.showPopup(
      `${tr("プレイヤーカード")}<br>` +
      `ID：${data.profileId}<br>` +
      `${tr("名前")}：${data.profileName || data.profileId}<br>` +
      `${tr("称号")}：${titles}<br>` +
      `${tr("対戦回数")}：${data.count || 1}<br>` +
      `${tr("最終遭遇")}：${data.lastMatchedAt || tr("不明")}`
    );
  }

  async function refreshPlayerAchievementsNow() {
    const profile = ctx.getPlayerProfile();
    if (!profile) return;

    const result = ctx.updatePlayerAchievements(profile);

    if (result?.changed) {
      await ctx.saveCurrentPlayerProfile();
    }

    ctx.updatePlayerCardUi();
  }

  async function renderPlayerStatsPanel() {
    await refreshPlayerAchievementsNow();

    const panel = document.getElementById("playerStatsPanel");
    const content = document.getElementById("playerStatsContent");

    if (!panel || !content) return;

    const profile = ctx.getPlayerProfile();
    if (!profile) {
      ctx.showPopup(tr("ログインしていません"));
      return;
    }

    const stats = profile.stats || {};
    const unitsStats = stats.units || {};
    const defeated = stats.defeated || {};

    const unitSections = Object.entries(unitsStats).map(([unitId, unitStats]) => {
      return `
        <details>
          <summary>
            ${getDisplayNameById(unitId)}
            ${ctx.getUnitTrophyText(profile, unitId)}
            ${tr("使用回数")} ${unitStats.used || 0}
          </summary>

          <div class="player-stats-line">${tr("総合")}：${formatWinLose(unitStats.total)}</div>
          <div class="player-stats-line">${tr("オフライン")}：${formatWinLose(unitStats.offline)}</div>
          <div class="player-stats-line">${tr("オンライン")}：${formatWinLose(unitStats.online)}</div>
          <div class="player-stats-line">CPU：${formatWinLose(unitStats.cpu?.total)}</div>

          <details>
            <summary>${tr("CPU個別戦績")}</summary>
            ${renderVsList(unitStats.cpu?.vs)}
          </details>

          <details>
            <summary>${tr("オフライン対プレイアブル戦績")}</summary>
            ${renderVsList(unitStats.vsPlayable)}
          </details>

          <details>
            <summary>${tr("オンライン対プレイヤーID戦績")}</summary>
            ${renderVsList(unitStats.vsOnlinePlayer, true)}
          </details>

          <details>
            <summary>${tr("2v2戦績")}</summary>
            <div class="player-stats-line">${tr("通常2v2")}：${formatWinLose(unitStats.twoVtwo?.offline?.total)}</div>
            ${renderDefeatedList(unitStats.twoVtwo?.offline?.defeated)}

            <div class="player-stats-line">${tr("CPU2v2")}：${formatWinLose(unitStats.twoVtwo?.cpu?.total)}</div>
            ${renderDefeatedList(unitStats.twoVtwo?.cpu?.defeated)}

            <div class="player-stats-line">${tr("オンライン2v2")}：${formatWinLose(unitStats.twoVtwo?.online?.total)}</div>
            ${renderDefeatedList(unitStats.twoVtwo?.online?.defeated)}
          </details>
        </details>
      `;
    }).join("");

    content.innerHTML = `
      <div class="player-stats-line">ID：${profile.id}</div>
      <div class="player-stats-line">${tr("名前")}：${profile.name}</div>
      <div class="player-stats-line">${tr("登録日")}：${profile.registeredAt}</div>

      <details open>
        <summary>${tr("機体別使用戦績")}</summary>
        ${unitSections || `<div class="player-stats-line">${tr("まだ戦績がありません")}</div>`}
      </details>

      <details>
        <summary>${tr("総合CPU撃破数")}</summary>
        ${renderDefeatedList(defeated.cpu)}
      </details>

      <details>
        <summary>${tr("総合プレイアブル撃破数")}</summary>
        ${renderDefeatedList(defeated.playable)}
      </details>

      <details>
        <summary>${tr("総合ボス撃破数")}</summary>
        ${renderDefeatedList(defeated.boss)}
      </details>

      <details>
        <summary>${tr("総合オンライン撃破数")}</summary>
        ${renderDefeatedList(defeated.onlinePlayer, true)}
      </details>

      <details>
        <summary>${tr("出会ったプレイヤー一覧")}</summary>
        ${renderEncounteredPlayerList(profile.encounteredPlayers)}
      </details>

      <button id="openTitleCustomizeBtn">${tr("プレイヤーカスタム・通知設定")}</button>
    `;

    document.getElementById("openTitleCustomizeBtn")?.addEventListener("click", renderTitleCustomizePanel);

    content.querySelectorAll(".encountered-player-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const profileId = btn.dataset.profileId;
        if (!profileId) return;
        showEncounteredPlayerCard(profileId);
      });
    });

    panel.style.display = "";
  }

  function getUnlockedTitleMap(profile) {
    return profile?.titles?.unlocked || {};
  }

  function renderTitleButtons(titleIds, profile, { hideLocked = false, clickable = true } = {}) {
    const unlocked = getUnlockedTitleMap(profile);

    return titleIds.map(titleId => {
      const isUnlocked = !!unlocked[titleId];
      if (hideLocked && !isUnlocked) return "";

      const label = isUnlocked ? ctx.getTitleName(titleId) : "？？？";
      const disabled = clickable && isUnlocked ? "" : "disabled";

      return `
        <button class="title-chip" data-title-id="${titleId}" ${disabled}>
          [${label}]
        </button>
      `;
    }).join("");
  }

  async function savePlayerCustomizeState() {
    const profile = ctx.getPlayerProfile();
    if (!profile) return;

    try {
      await ctx.saveCurrentPlayerProfile();
      ctx.updatePlayerCardUi();
    } catch (error) {
      console.error(error);
      ctx.showPopup(tr("保存に失敗しました"));
    }
  }

  function sanitizeEquippedBossTrophies(profile) {
  if (!profile) return false;

  if (!profile.equippedTrophies) profile.equippedTrophies = {};
  if (!profile.equippedTrophies.byUnit) profile.equippedTrophies.byUnit = {};

  let changed = false;

  Object.keys(profile.equippedTrophies.byUnit).forEach(unitId => {
    const unlocked = getUnlockedBossTrophiesForUnit(profile, unitId);
    const current = profile.equippedTrophies.byUnit[unitId] || [];
    const filtered = current.filter(trophyId => unlocked.includes(trophyId));

    if (filtered.length !== current.length) {
      profile.equippedTrophies.byUnit[unitId] = filtered;
      changed = true;
    }
  });

  return changed;
  }

  async function renderTitleCustomizePanel() {
    await refreshPlayerAchievementsNow();

    const profile = ctx.getPlayerProfile();
    if (!profile) {
      ctx.showPopup(tr("ログインしていません"));
      return;
    }

    const panel = document.getElementById("playerStatsPanel");
    const content = document.getElementById("playerStatsContent");
    if (!panel || !content) return;

    const unlocked = Object.keys(getUnlockedTitleMap(profile));
    const equipped = Array.isArray(profile.equippedTitles)
      ? profile.equippedTitles
      : [];

    content.innerHTML = `
      <h3>${tr("称号カスタム")}</h3>
      <div class="player-stats-line">${tr("装備中：最大10個")}</div>

      <div class="title-equipped-area">
        ${equipped.length
          ? equipped.map(id => `
              <button class="title-chip equipped-title" data-title-id="${id}">
                [${ctx.getTitleName(id)}] ✕
              </button>
            `).join("")
          : `<div class="player-stats-line">${tr("称号なし")}</div>`
        }
      </div>

      <h4>${tr("取得済み称号")}</h4>
      <div class="title-list-area">
        ${unlocked.map(id => `
          <button class="title-chip owned-title" data-title-id="${id}">
            [${ctx.getTitleName(id)}]
          </button>
        `).join("")}
      </div>

      <hr>

      <div>
        <h3>${tr("ランダムマッチ募集通知")}</h3>
        <div style="font-size:13px; margin-bottom:6px;">
          ${tr("誰かがランダムマッチを募集した時に通知する場面を選びます。")}
        </div>

        <label style="display:block;">
          <input type="checkbox" id="notifyRandomMatchTitle">
          ${tr("タイトル画面")}
        </label>

        <label style="display:block;">
          <input type="checkbox" id="notifyRandomMatchVsCpu">
          ${tr("vsCPU中")}
        </label>

        <label style="display:block;">
          <input type="checkbox" id="notifyRandomMatchVsBoss">
          ${tr("vsボス中")}
        </label>
      </div>

      <hr>

      <div>
        <h3>${tr("プレイヤーカード設定")}</h3>
        <div>${tr("一言コメント（最大20文字・10文字で自動改行）")}</div>
        <input id="playerCommentInput" maxlength="20">
        <button id="savePlayerCommentBtn">${tr("コメント保存")}</button>

        <div style="margin-top:8px;">${tr("お気に入り機体（最大3機）")}</div>
        <div id="favoriteUnitCustomizeArea"></div>
      </div>

      <button id="openTitleListBtn">${tr("称号一覧")}</button>
      <button id="openTrophyCustomizeBtn">${tr("トロフィーカスタム")}</button>
      <button id="backToStatsBtn">${tr("戦績に戻る")}</button>
    `;

    const notify = profile.randomMatchNotify || {
      title: false,
      vsCpu: false,
      vsBoss: false
    };

    const notifyTitle = document.getElementById("notifyRandomMatchTitle");
    const notifyVsCpu = document.getElementById("notifyRandomMatchVsCpu");
    const notifyVsBoss = document.getElementById("notifyRandomMatchVsBoss");

    if (notifyTitle) notifyTitle.checked = notify.title === true;
    if (notifyVsCpu) notifyVsCpu.checked = notify.vsCpu === true;
    if (notifyVsBoss) notifyVsBoss.checked = notify.vsBoss === true;

    [notifyTitle, notifyVsCpu, notifyVsBoss].forEach(input => {
      input?.addEventListener("change", async () => {
        profile.randomMatchNotify = {
          title: notifyTitle?.checked === true,
          vsCpu: notifyVsCpu?.checked === true,
          vsBoss: notifyVsBoss?.checked === true
        };

        await savePlayerCustomizeState();
      });
    });

    const commentInput = document.getElementById("playerCommentInput");
    if (commentInput) {
      commentInput.value = String(profile.comment || "").replace(/\s+/g, "").slice(0, 20);
    }

    document.getElementById("savePlayerCommentBtn")?.addEventListener("click", async () => {
      profile.comment = String(commentInput?.value || "")
        .replace(/\s+/g, "")
        .slice(0, 20);

      await savePlayerCustomizeState();
      renderTitleCustomizePanel();
    });

    const favoriteArea = document.getElementById("favoriteUnitCustomizeArea");
    if (favoriteArea) {
      const selected = ctx.getFavoriteUnitIds(profile);

      favoriteArea.innerHTML = ctx.getUnitList().map(unit => {
        const checked = selected.includes(unit.id) ? "checked" : "";
        return `
          <label style="display:block;">
            <input type="checkbox" class="favorite-unit-check" value="${unit.id}" ${checked}>
            ${tr(unit.name)}${ctx.getUnitTrophyText(profile, unit.id)}
          </label>
        `;
      }).join("");

      favoriteArea.querySelectorAll(".favorite-unit-check").forEach(check => {
        check.addEventListener("change", async () => {
          const ids = Array.from(favoriteArea.querySelectorAll(".favorite-unit-check:checked"))
            .map(input => input.value)
            .slice(0, 3);

          profile.favoriteUnitIds = ids;

          favoriteArea.querySelectorAll(".favorite-unit-check").forEach(input => {
            input.checked = ids.includes(input.value);
          });

          await savePlayerCustomizeState();
          ctx.updatePlayerCardUi();
        });
      });
    }

    content.querySelectorAll(".owned-title").forEach(btn => {
      btn.addEventListener("click", async () => {
        const titleId = btn.dataset.titleId;
        if (!titleId) return;

        if (!profile.equippedTitles) profile.equippedTitles = [];

        if (profile.equippedTitles.includes(titleId)) {
          return;
        }

        if (profile.equippedTitles.length >= 10) {
          ctx.showPopup(tr("装備できる称号は10個までです"));
          return;
        }

        profile.equippedTitles.push(titleId);

        await savePlayerCustomizeState();
        renderTitleCustomizePanel();
      });
    });

    content.querySelectorAll(".equipped-title").forEach(btn => {
      btn.addEventListener("click", async () => {
        const titleId = btn.dataset.titleId;

        profile.equippedTitles = profile.equippedTitles.filter(id => id !== titleId);

        await savePlayerCustomizeState();
        renderTitleCustomizePanel();
      });
    });

    document.getElementById("openTitleListBtn")?.addEventListener("click", renderTitleListPanel);
    document.getElementById("openTrophyCustomizeBtn")?.addEventListener("click", renderTrophyCustomizePanel);
    document.getElementById("backToStatsBtn")?.addEventListener("click", renderPlayerStatsPanel);

    ctx.updatePlayerCardUi();
    panel.style.display = "";
  }

  async function renderTitleListPanel() {
    await refreshPlayerAchievementsNow();

    const profile = ctx.getPlayerProfile();
    if (!profile) return;

    const panel = document.getElementById("playerStatsPanel");
    const content = document.getElementById("playerStatsContent");
    if (!panel || !content) return;

    content.innerHTML = `
      <h3>${tr("称号一覧")}</h3>

      ${ctx.getTitleGroups().map(group => `
        <details>
          <summary>${tr(group.label)}</summary>
          <div class="title-list-area">
            ${renderTitleButtons(group.titleIds, profile, { clickable: true })}
          </div>
        </details>
      `).join("")}

      <button id="backToTitleCustomizeBtn">${tr("称号カスタムに戻る")}</button>
    `;

    content.querySelectorAll(".title-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const titleId = btn.dataset.titleId;
        if (!titleId) return;

        const unlocked = getUnlockedTitleMap(profile);
        if (!unlocked[titleId]) return;

        ctx.showPopup(tr(ctx.getTitleConditionText(titleId)));
      });
    });

    document.getElementById("backToTitleCustomizeBtn")?.addEventListener("click", renderTitleCustomizePanel);

    panel.style.display = "";
  }

  async function renderTrophyCustomizePanel() {
    await refreshPlayerAchievementsNow();

    const profile = ctx.getPlayerProfile();
    if (!profile) return;

    const panel = document.getElementById("playerStatsPanel");
    const content = document.getElementById("playerStatsContent");
    if (!panel || !content) return;

    if (sanitizeEquippedBossTrophies(profile)) {
      await savePlayerCustomizeState();
    }

    const unitStats = profile.stats?.units || {};

    const unitSections = Object.keys(unitStats)
      .map(unitId => {
        const unlockedTrophies = getUnlockedBossTrophiesForUnit(profile, unitId);
       if (!profile.equippedTrophies) profile.equippedTrophies = {};
if (!profile.equippedTrophies.byUnit) profile.equippedTrophies.byUnit = {};

const equippedTrophies = profile.equippedTrophies.byUnit[unitId] || [];

        if (unlockedTrophies.length === 0) {
          return "";
        }

        return `
          <details>
            <summary>${getDisplayNameById(unitId)} ${equippedTrophies.join("")}</summary>
            <div class="trophy-button-area">
              ${unlockedTrophies.map(trophyId => {
                const owned = equippedTrophies.includes(trophyId);
                return `
                  <button class="trophy-toggle-btn" data-unit-id="${unitId}" data-trophy-id="${trophyId}">
                    ${owned ? `[${getBossTrophyLabel(trophyId)}] ON` : `[${getBossTrophyLabel(trophyId)}] OFF`}
                  </button>
                `;
              }).join("")}

              <button class="trophy-clear-btn" data-unit-id="${unitId}">
                ${tr("全部外す")}
              </button>
            </div>
          </details>
        `;
      })
      .join("");

    content.innerHTML = `
      <h3>${tr("トロフィーカスタム")}</h3>
      <div class="player-stats-line">${tr("実際にその機体で撃破したボスのトロフィーだけ装備できます")}</div>

      ${unitSections || `<div class="player-stats-line">${tr("装備可能なボストロフィーがありません")}</div>`}

      <button id="backToTitleCustomizeBtn">${tr("称号カスタムに戻る")}</button>
    `;

    content.querySelectorAll(".trophy-toggle-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const unitId = btn.dataset.unitId;
        const trophyId = btn.dataset.trophyId;

        if (!unitId || !trophyId) return;

        const unlockedTrophies = getUnlockedBossTrophiesForUnit(profile, unitId);
        if (!unlockedTrophies.includes(trophyId)) {
          ctx.showPopup(tr("この機体ではまだ装備できないトロフィーです"));
          return;
        }

        if (!profile.equippedTrophies) profile.equippedTrophies = {};
if (!profile.equippedTrophies.byUnit) profile.equippedTrophies.byUnit = {};
if (!profile.equippedTrophies.byUnit[unitId]) profile.equippedTrophies.byUnit[unitId] = [];

const trophies = profile.equippedTrophies.byUnit[unitId];

if (trophies.includes(trophyId)) {
  profile.equippedTrophies.byUnit[unitId] = trophies.filter(id => id !== trophyId);
} else {
  trophies.push(trophyId);
}

        await savePlayerCustomizeState();
        renderTrophyCustomizePanel();
      });
    });

    content.querySelectorAll(".trophy-clear-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const unitId = btn.dataset.unitId;
        if (!unitId) return;

        if (!profile.equippedTrophies) profile.equippedTrophies = {};
if (!profile.equippedTrophies.byUnit) profile.equippedTrophies.byUnit = {};

profile.equippedTrophies.byUnit[unitId] = [];

        await savePlayerCustomizeState();
        renderTrophyCustomizePanel();
      });
    });

    document.getElementById("backToTitleCustomizeBtn")?.addEventListener("click", renderTitleCustomizePanel);

    panel.style.display = "";
  }

  async function renderAccountListPanel() {
    const panel = document.getElementById("playerStatsPanel");
    const content = document.getElementById("playerStatsContent");
    if (!panel || !content) return;

    const result = await ctx.readAccountListForViewer();
    if (!result.ok) {
      ctx.showPopup(result.message);
      return;
    }

    const rows = result.list.map(profile => `
      <tr>
        <td>${profile.id}</td>
        <td>${profile.name}</td>
        <td>${profile.role}</td>
        <td>${profile.registeredAt}</td>
        <td>${profile.usedTotal}</td>
        <td>${profile.favoriteUnitId ? getDisplayNameById(profile.favoriteUnitId) : "-"}</td>
        <td>${profile.comment || ""}</td>
      </tr>
    `).join("");

    content.innerHTML = `
      <h3>${tr("アカウントリスト")}</h3>
      <div class="player-stats-line">${tr("登録数")}：${result.list.length}</div>
      <table class="account-list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>${tr("名前")}</th>
            <th>${tr("権限")}</th>
            <th>${tr("登録日")}</th>
            <th>${tr("使用回数")}</th>
            <th>${tr("お気に入り")}</th>
            <th>${tr("コメント")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows || `<tr><td colspan="7">${tr("登録アカウントなし")}</td></tr>`}
        </tbody>
      </table>
      <button id="openFeedbackViewerBtn">${tr("意見・要望一覧")}</button>
      <button id="backToStatsFromAccountListBtn">${tr("戦績に戻る")}</button>
    `;

    document.getElementById("openFeedbackViewerBtn")
      ?.addEventListener("click", async () => {
        if (!ctx.renderFeedbackViewer) {
          ctx.showPopup(tr("renderFeedbackViewer が渡されていません"));
          return;
        }

        try {
          await ctx.renderFeedbackViewer();
        } catch (error) {
          console.error(error);
          ctx.showPopup(`${tr("意見・要望一覧の表示に失敗しました：")}${error.message}`);
        }
      });

    document.getElementById("backToStatsFromAccountListBtn")
      ?.addEventListener("click", renderPlayerStatsPanel);

    panel.style.display = "";
  }

  return {
    renderPlayerStatsPanel,
    renderTitleCustomizePanel,
    renderTitleListPanel,
    renderTrophyCustomizePanel,
    renderAccountListPanel,
    refreshPlayerAchievementsNow
  };
}
