// キャリバーン スコアX：戦場効果（接続前）。
// 発動情報は戦闘stateに保持し、モジュールのグローバル変数には保存しない。
// 1v1・分散型・統合型に対応。HP半減は攻撃判定とは独立した現在HP変更。
const whole = value => Math.max(0, Math.floor(Number(value) || 0));
const isCalibarn = unit => ["calibarn", "cpu_calibarn"].includes(unit?.unitId);
const alive = unit => !!unit && unit.hp > 0 && !unit.isDefeated && !unit.calibarnPilotDefeated;

function getSide(ctx, player) {
  const team = ctx.getTeam?.(player) || ctx.twoVtwoAdapter?.getOwnerTeam?.(player);
  if (team) return { team, units: [team.unit1, team.unit2].filter(Boolean) };
  const unit = ctx.getPlayerState?.(player);
  return { team: null, units: unit ? [unit] : [] };
}

export function getCalibarnWitchSources(ctx) {
  const sources = [];
  for (const player of ["A", "B"]) {
    const { team, units } = getSide(ctx, player);
    if (team?.mode === "unified" && ctx.twoVtwoAdapter?.getUnifiedHp(team) <= 0) continue;
    for (const unit of units) {
      if (alive(unit) && isCalibarn(unit) && unit.formId === "score_x" &&
          unit.calibarnPharactUsed === true && unit.calibarnSchwarzetteUsed === true) {
        sources.push({ player, unit });
      }
    }
  }
  return sources;
}

export function applyCalibarnWitchHalfHp(ctx, ownerPlayer) {
  // 発動元が撃墜された場合は即座に効果終了。
  // 複数の生存発動元がいても、1回の自分ターン終了で半減するのは一度だけ。
  if (!getCalibarnWitchSources(ctx).length) return { applied: false, message: null };
  const { team, units } = getSide(ctx, ownerPlayer);
  if (team?.mode === "unified") {
    const adapter = ctx.twoVtwoAdapter;
    if (!adapter?.getUnifiedHp || !adapter?.damageHp) throw new Error("水星の魔女：統合HP adapter 未接続");
    const actor = units.find(alive);
    const hp = whole(adapter.getUnifiedHp(team));
    if (!actor || hp <= 0) return { applied: false, message: null };
    const next = Math.floor(hp / 2);
    adapter.damageHp(ownerPlayer, actor, hp - next);
    return { applied: true, message: `水星の魔女：PLAYER ${ownerPlayer} 統合HP ${hp}→${next}` };
  }
  const messages = [];
  for (const unit of units) {
    if (!alive(unit)) continue;
    const hp = whole(unit.hp);
    unit.hp = Math.floor(hp / 2);
    if (unit.hp <= 0) {
      unit.hp = 0;
      unit.isDefeated = true;
      unit.actionCount = 0;
    }
    messages.push(`${unit.name} HP ${hp}→${unit.hp}`);
  }
  return { applied: messages.length > 0, message: messages.length ? "水星の魔女：" + messages.join(" / ") : null };
}

// 行動停止は機体ごとの自分ターン数で管理。統合型でも同じ残数を保持する。
// 発動した側の現在ターンから数え、すでに解決した行動は巻き戻さない。
export function isCalibarnStormStopped(unit) {
  return whole(unit?.calibarnStormTurns) > 0;
}

export function isCalibarnStormSideStopped(ctx, player) {
  return getSide(ctx, player).units.some(unit => alive(unit) && isCalibarnStormStopped(unit));
}

export function suppressCalibarnStormActions(ctx, player) {
  const { team, units } = getSide(ctx, player);
  if (!units.some(unit => alive(unit) && isCalibarnStormStopped(unit))) return false;
  for (const unit of units) {
    if (isCalibarnStormStopped(unit)) unit.actionCount = 0;
  }
  if (team?.mode === "unified") {
    team.unifiedActionCount = 0;
    if (team.unified) team.unified.actionCount = 0;
  }
  return true;
}

export function deployCalibarnStorm(state, context, turns) {
  const n = whole(turns);
  if (!alive(state) || !isCalibarn(state) || state.formId !== "score_x" || ![1, 2, 3].includes(n) ||
      isCalibarnStormStopped(state)) return false;
  const owner = context.ownerPlayer;
  const enemy = context.enemyPlayer;
  if (!["A", "B"].includes(owner) || !["A", "B"].includes(enemy) || owner === enemy) return false;
  const ctx = {
    twoVtwoAdapter: context.twoVtwoAdapter,
    getTeam: player => context.twoVtwoAdapter?.getOwnerTeam?.(player),
    getPlayerState: player => player === owner ? state : context.enemyState
  };
  const own = getSide(ctx, owner);
  const foe = getSide(ctx, enemy);
  if (!own.units.includes(state) || !foe.units.some(alive)) return false;
  for (const unit of [...own.units, ...foe.units]) {
    if (alive(unit)) unit.calibarnStormTurns = Math.max(whole(unit.calibarnStormTurns), n);
  }
  // 相手側は次のターン開始時にも全行動権を消去する。
  suppressCalibarnStormActions(ctx, owner);
  suppressCalibarnStormActions(ctx, enemy);
  return true;
}

export function tickCalibarnStormSide(ctx, player) {
  const { units } = getSide(ctx, player);
  for (const unit of units) {
    if (isCalibarnStormStopped(unit)) unit.calibarnStormTurns = whole(unit.calibarnStormTurns) - 1;
  }
}
