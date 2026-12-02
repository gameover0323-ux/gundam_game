// Shared activation for standard shields; special shields can supply their own stock/active keys.
export function canActivateShield(state, { countKey = "shieldCount", activeKey = "shieldActive" } = {}) {
  if (Number(state?.[countKey] || 0) <= 0) return { allowed: false, message: "シールドはもう使えない" };
  if (state?.[activeKey]) return { allowed: false, message: "シールドは既に展開中" };
  return { allowed: true, message: null };
}

export function activateShield(state, options = {}) {
  const { countKey = "shieldCount", activeKey = "shieldActive" } = options;
  const availability = canActivateShield(state, options);
  if (!availability.allowed) return { handled: true, redraw: false, message: availability.message };
  state[countKey] -= 1;
  state[activeKey] = true;
  return { handled: true, redraw: true, message: `${state.name} シールド展開。このターンの被ダメージ半減` };
}

export function executeCommonSpecial(state, specialKey) {
  const special = state.specials[specialKey];

  if (!special) {
    return {
      handled: true,
      redraw: false,
      message: "特殊行動データが見つからない"
    };
  }

  if (special.effectType === "shield") return activateShield(state);

  return {
    handled: false,
    redraw: false,
    message: null
  };
}

// Ordinary shield reduction is identical in normal hits and cover defence.
export function applyShieldDamage(damage, attack, state, activeKey = "shieldActive") {
  return state?.[activeKey] && !attack?.ignoreReduction ? Math.floor(damage / 2) : damage;
}
