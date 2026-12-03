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
