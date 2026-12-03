import { unitRulesMap } from "./js_unit_rules_index.js";
import { isCalibarnStormStopped } from "./js_calibarn_data_storm.js";

export const EVADE_OVER_CAP_LIMIT = 25;
export const EVADE_TEMP_OVER_CAP_BONUS = 10;

function sortSlotKeys(slotKeys) {
  return [...slotKeys].sort((a, b) => {
    const aNum = Number(String(a).replace(/^slot/, ""));
    const bNum = Number(String(b).replace(/^slot/, ""));
    return aNum - bNum;
  });
}

function normalizeSlots(slotSource) {
  const slots = {};

  if (Array.isArray(slotSource)) {
    slotSource.forEach((slot, index) => {
      const key = `slot${index + 1}`;
      slots[key] = {
        ...slot,
        key,
        ex: false
      };
    });
  } else {
    Object.entries(slotSource || {}).forEach(([key, slot]) => {
      slots[key] = {
        ...slot,
        key,
        ex: false
      };
    });
  }

  return slots;
}

function normalizeSlotOrder(slotKeys, explicitOrder = null) {
  if (Array.isArray(explicitOrder) && explicitOrder.length > 0) {
    return explicitOrder.filter((slotKey) => slotKeys.includes(slotKey));
  }

  return sortSlotKeys(slotKeys);
}

function normalizeSpecials(specialArray) {
  const specials = {};
  const specialOrder = [];

  specialArray.forEach((special, index) => {
    const key = `special${index + 1}`;
    specialOrder.push(key);
    specials[key] = {
      ...special,
      key
    };
  });

  return { specials, specialOrder };
}

function cloneSlots(slots) {
  const cloned = {};

  Object.keys(slots).forEach((slotKey) => {
    cloned[slotKey] = { ...slots[slotKey] };
  });

  return cloned;
}

function cloneSpecials(specials, specialOrder) {
  const cloned = {};

  specialOrder.forEach((specialKey) => {
    cloned[specialKey] = { ...specials[specialKey] };
  });

  return cloned;
}

function buildFallbackForms(unit) {
  return {
    base: {
      name: unit.name,
      hp: unit.hp,
      evadeMax: unit.evadeMax,
      rollableSlotOrder: null,
      ownedSlotOrder: null,
      slots: unit.slots || [],
      specials: unit.specials || []
    }
  };
}

function normalizeForms(unit) {
  const rawForms =
    unit.forms && Object.keys(unit.forms).length > 0
      ? unit.forms
      : buildFallbackForms(unit);

  const forms = {};
  const formOrder = [];

  Object.entries(rawForms).forEach(([formId, formData]) => {
    const slots = normalizeSlots(formData.slots || []);
    const slotKeys = Object.keys(slots);

    const ownedSlotOrder = normalizeSlotOrder(
      slotKeys,
      formData.ownedSlotOrder || null
    );

    const rollableSlotOrder = normalizeSlotOrder(
      slotKeys,
      formData.rollableSlotOrder || null
    );

    const { specials, specialOrder } = normalizeSpecials(formData.specials || []);

    forms[formId] = {
      formId,
      name: formData.name ?? unit.name,
      hp: typeof formData.hp === "number" ? formData.hp : unit.hp,
      evadeMax:
        typeof formData.evadeMax === "number" ? formData.evadeMax : unit.evadeMax,
      slots,
      ownedSlotOrder,
      rollableSlotOrder,
      specials,
      specialOrder
    };

    formOrder.push(formId);
  });

  return { forms, formOrder };
}

export function getCurrentFormData(state) {
  return state.forms[state.formId] || null;
}

function getAbsoluteEvadeCap(state) {
  return typeof state?.overEvadeAbsoluteMax === "number"
    ? Math.max(0, Number(state.overEvadeAbsoluteMax))
    : EVADE_OVER_CAP_LIMIT;
}

function getTemporaryEvadeCap(state) {
  return getAbsoluteEvadeCap(state) + EVADE_TEMP_OVER_CAP_BONUS;
}

function getBaseEvadeMax(state) {
  return Math.max(0, Number(state?.evadeMax || 0));
}

function getPersistentEvadeCap(state) {
  const baseMax = getBaseEvadeMax(state);
  const absoluteMax = getAbsoluteEvadeCap(state);

  return Math.min(
    Math.max(
      baseMax,
      Number(state?.overEvadeCap || baseMax),
      Number(state?.evadeRedCap || baseMax)
    ),
    absoluteMax
  );
}

export function normalizeEvadeCapState(state) {
  if (!state) return;

  const baseMax = getBaseEvadeMax(state);
  const absoluteMax = getAbsoluteEvadeCap(state);

  if (typeof state.evade !== "number") {
    state.evade = baseMax;
  }

  state.evade = Math.max(0, Number(state.evade || 0));
  state.overEvadeBaseMax = baseMax;
  state.overEvadeAbsoluteMax = absoluteMax;
  state.evadeGoldCap = absoluteMax;

  const persistentCap = getPersistentEvadeCap(state);

  state.overEvadeCap = persistentCap;
  state.evadeRedCap = persistentCap;
  state.overEvadeMode = persistentCap > baseMax;
}

export function addEvade(state, amount) {
  if (!state) return;

  normalizeEvadeCapState(state);

  const add = Math.max(0, Number(amount || 0));
  state.evade = Math.max(0, Number(state.evade || 0) + add);

  normalizeEvadeCapState(state);
}

export function doubleEvadeRedCap(state) {
  if (!state) return;

  normalizeEvadeCapState(state);

  const absoluteMax = getAbsoluteEvadeCap(state);
  const temporaryMax = getTemporaryEvadeCap(state);
  const beforeEvade = Math.max(0, Number(state.evade || 0));
  const nextEvade = Math.min(beforeEvade * 2, temporaryMax);
  const nextCap = Math.min(nextEvade, absoluteMax);

  state.evade = nextEvade;
  state.overEvadeCap = nextCap;
  state.evadeRedCap = nextCap;
  state.evadeGoldCap = absoluteMax;
  state.overEvadeMode = nextCap > getBaseEvadeMax(state);

  normalizeEvadeCapState(state);
}

export function reduceEvade(state, amount = 1) {
  if (!state) return;

  normalizeEvadeCapState(state);

  const consume = Math.max(0, Number(amount || 0));
  state.evade = Math.max(0, Number(state.evade || 0) - consume);

  const baseMax = getBaseEvadeMax(state);
  const absoluteMax = getAbsoluteEvadeCap(state);
  const persistentCap = getPersistentEvadeCap(state);
  const current = Math.max(0, Number(state.evade || 0));

  if (persistentCap > baseMax) {
    const nextCap = Math.min(Math.max(baseMax, current), persistentCap, absoluteMax);
    state.overEvadeCap = nextCap;
    state.evadeRedCap = nextCap;
    state.overEvadeMode = nextCap > baseMax;
  }

  normalizeEvadeCapState(state);
}

function clampGoldEvadeAtTurnEnd(state) {
  if (!state) return;

  normalizeEvadeCapState(state);

  const baseMax = getBaseEvadeMax(state);
  const absoluteMax = getAbsoluteEvadeCap(state);
  const persistentCap = getPersistentEvadeCap(state);
  const current = Math.max(0, Number(state.evade || 0));

  const turnEndCap = Math.min(Math.max(baseMax, persistentCap), absoluteMax);

  if (current > absoluteMax) {
    state.evade = absoluteMax;
  } else if (current > persistentCap) {
    state.evade = turnEndCap;
  }

  normalizeEvadeCapState(state);
}

export function doubleEvadeRedCapWithContext(state, context = {}) {
  const adapter = context?.twoVtwoAdapter || null;
  const ownerPlayer = context?.ownerPlayer || null;

  if (
    adapter?.applyToUnifiedPartners &&
    ownerPlayer &&
    adapter.isUnifiedOwner?.(ownerPlayer)
  ) {
    adapter.applyToUnifiedPartners(ownerPlayer, unit => {
      doubleEvadeRedCap(unit);
    });
    return true;
  }

  doubleEvadeRedCap(state);
  return true;
}

function setBaseFromCurrentForm(state) {
  const form = getCurrentFormData(state);
  if (!form) return;

  state.baseName = form.name;
  state.name = form.name;

  state.ownedSlotOrder = [...form.ownedSlotOrder];
  state.rollableSlotOrder = [...form.rollableSlotOrder];
  state.specialOrder = [...form.specialOrder];

  state.baseSlots = cloneSlots(form.slots);
  state.baseSpecials = cloneSpecials(form.specials, form.specialOrder);

  state.slots = cloneSlots(state.baseSlots);
  state.specials = cloneSpecials(state.baseSpecials, state.specialOrder);
}

function setFormCore(state, nextFormId, options = {}) {
  const nextForm = state.forms[nextFormId];
  if (!nextForm) return false;

  const preserveHp = options.preserveHp !== false;
  const preserveEvade = options.preserveEvade !== false;

  const prevHp = state.hp;
  const prevEvade = state.evade;

  state.formId = nextFormId;

  setBaseFromCurrentForm(state);

  state.maxHp = nextForm.hp;
  state.evadeMax = nextForm.evadeMax;

  if (preserveHp) {
    state.hp = Math.min(prevHp, state.maxHp);
  } else {
    state.hp = state.maxHp;
  }

  if (preserveEvade) {
    state.evade = Math.max(0, prevEvade);
  } else {
    state.evade = state.evadeMax;
    state.overEvadeCap = state.evadeMax;
    state.evadeRedCap = state.evadeMax;
  }

  normalizeEvadeCapState(state);

  return true;
}

function resetSlotToBase(state, slotKey) {
  const base = state.baseSlots[slotKey];
  if (!base) return;

  state.slots[slotKey] = { ...base };
}

function resetAllSlotsToBase(state) {
  Object.keys(state.baseSlots).forEach((slotKey) => {
    resetSlotToBase(state, slotKey);
  });
}

function resetSpecialToBase(state, specialKey) {
  const base = state.baseSpecials[specialKey];
  if (!base) return;

  state.specials[specialKey] = { ...base };
}

function resetAllSpecialsToBase(state) {
  state.specialOrder.forEach((specialKey) => {
    resetSpecialToBase(state, specialKey);
  });
}

function applyDerivedStateResult(state, derived) {
  state.name = state.baseName;
  state.statusList = [];

  resetAllSlotsToBase(state);
  resetAllSpecialsToBase(state);

  const currentForm = getCurrentFormData(state);
  if (currentForm) {
    state.evadeMax = currentForm.evadeMax;
    state.ownedSlotOrder = [...currentForm.ownedSlotOrder];
    state.rollableSlotOrder = [...currentForm.rollableSlotOrder];
  }

  if (!derived) {
    normalizeEvadeCapState(state);
    return;
  }

  if (derived.name) {
    state.name = derived.name;
  }

  if (Array.isArray(derived.status)) {
    state.statusList = [...derived.status];
  }

  if (typeof derived.evadeMax === "number") {
    state.evadeMax = derived.evadeMax;
  }

  normalizeEvadeCapState(state);

  if (Array.isArray(derived.ownedSlotOrder)) {
    state.ownedSlotOrder = [...derived.ownedSlotOrder];
  }

  if (Array.isArray(derived.rollableSlotOrder)) {
    state.rollableSlotOrder = [...derived.rollableSlotOrder];
  }

  if (derived.slots) {
    Object.entries(derived.slots).forEach(([slotKey, slotData]) => {
      const current = state.slots[slotKey];
      if (!current) return;

      state.slots[slotKey] = {
        ...current,
        ...slotData
      };
    });
  }

  if (derived.specials) {
    Object.entries(derived.specials).forEach(([specialKey, specialData]) => {
      const current = state.specials[specialKey];

      if (current) {
        state.specials[specialKey] = {
          ...current,
          ...specialData,
          key: specialKey
        };
        return;
      }

      state.specials[specialKey] = {
        ...specialData,
        key: specialKey
      };

      if (!state.specialOrder.includes(specialKey)) {
        state.specialOrder.push(specialKey);
      }
    });
  }
}

function getSlotKeysByBaseOrder(baseOrder, slots) {
  return baseOrder.filter((slotKey) => !!slots[slotKey]);
}

export function getSlotByKey(state, slotKey) {
  return state.slots[slotKey];
}

export function getSlotNumberFromKey(slotKey) {
  return Number(String(slotKey).replace(/^slot/, ""));
}

export function getOwnedSlotKeys(state) {
  return getSlotKeysByBaseOrder(state.ownedSlotOrder || [], state.slots);
}

export function getRollableSlotKeys(state) {
  return getSlotKeysByBaseOrder(state.rollableSlotOrder || [], state.slots);
}

export function getPredictableSlotKeys(state) {
  return getOwnedSlotKeys(state);
}

export function getCurrentlyVisibleSlotKeys(state) {
  return getRollableSlotKeys(state);
}

export function getRandomSlotKey(state) {
  const rollableSlotKeys = getRollableSlotKeys(state);
  const slotIndex = Math.floor(Math.random() * rollableSlotKeys.length);
  return rollableSlotKeys[slotIndex];
}

export function setForm(state, nextFormId, options = {}) {
  return setFormCore(state, nextFormId, options);
}

export function getStateEffect(state, effectId) {
  return state.stateEffects[effectId] || null;
}

export function setStateEffect(state, effectId, effectData = {}) {
  state.stateEffects[effectId] = {
    id: effectId,
    ...(state.stateEffects[effectId] || {}),
    ...effectData
  };

  // A fresh boost activation has a deterministic, snapshot-safe identity.
  if (effectData.boost === true) {
    state.boostActivationSeq = Number(state.boostActivationSeq || 0) + 1;
    state.stateEffects[effectId].boostActivationId = state.boostActivationSeq;
  }
  return state.stateEffects[effectId];
}

export function clearStateEffect(state, effectId) {
  delete state.stateEffects[effectId];
}

export function isBoostStateEffect(effect) {
  return !!effect && effect.boost === true;
}

export function hasBoostStateEffect(state) {
  if (!state || !state.stateEffects) return false;
  return Object.values(state.stateEffects).some(isBoostStateEffect);
}

export function getBoostStateEffects(state) {
  if (!state || !state.stateEffects) return [];
  return Object.values(state.stateEffects).filter(isBoostStateEffect);
}

export function clearBoostStateEffects(state, options = {}) {
  if (!state || !state.stateEffects) {
    return {
      cleared: [],
      changed: false
    };
  }

  const {
    excludeIds = [],
    includeNonBoost = false
  } = options;

  const excludeSet = new Set(excludeIds);
  const cleared = [];

  Object.entries(state.stateEffects).forEach(([effectId, effect]) => {
    if (excludeSet.has(effectId)) return;

    const shouldClear =
      includeNonBoost === true ||
      isBoostStateEffect(effect);

    if (!shouldClear) return;

    cleared.push({
      id: effectId,
      effect
    });

    delete state.stateEffects[effectId];
  });

  return {
    cleared,
    changed: cleared.length > 0
  };
}

export function executeUnitDispelBoostState(target, source, context = {}) {
  if (!target) {
    return {
      handled: false,
      changed: false,
      message: null
    };
  }

  const rules = unitRulesMap[target.unitId];

  if (rules && rules.onDispelBoostState) {
    return rules.onDispelBoostState(target, source, context);
  }

  const result = clearBoostStateEffects(target);

  return {
    handled: true,
    changed: result.changed,
    cleared: result.cleared,
    message: result.changed
      ? `${target.name}の強化状態が解除された！`
      : null
  };
}

export function decrementStateEffectTurns(state) {
  Object.keys(state.stateEffects).forEach((effectId) => {
    const effect = state.stateEffects[effectId];
    if (!effect) return;
    if (typeof effect.turns !== "number") return;

    effect.turns--;

    if (effect.turns <= 0) {
      delete state.stateEffects[effectId];
    }
  });
}

export function tickStateEffectTurns(state) {
  Object.keys(state.stateEffects).forEach((effectId) => {
    const effect = state.stateEffects[effectId];
    if (!effect) return;
    if (typeof effect.turns !== "number") return;

    if (effect.skipNextTick) {
      effect.skipNextTick = false;
      return;
    }

    effect.turns--;

    if (effect.turns <= 0) {
      delete state.stateEffects[effectId];
    }
  });
}

export function hasStateEffect(state, effectId) {
  return !!state.stateEffects[effectId];
}

export function createBattleState(unit) {
  const { forms, formOrder } = normalizeForms(unit);
  const defaultFormId = unit.defaultFormId && forms[unit.defaultFormId] ? unit.defaultFormId : formOrder[0];
  const defaultForm = forms[defaultFormId];
  const initialSlots = cloneSlots(defaultForm.slots);
  const initialSpecials = cloneSpecials(defaultForm.specials, defaultForm.specialOrder);

  return {
    unitId: unit.id,
    battleRecordId: unit.battleRecordId || unit.id,
    battleRecordIgnore: unit.battleRecordIgnore === true,
    bossGroupId: unit.bossGroupId || "",
    trophyCode: unit.trophyCode || "",
    forms,
    formOrder,
    formId: defaultFormId,
    baseName: defaultForm.name,
    name: defaultForm.name,
    hp: defaultForm.hp,
    maxHp: defaultForm.hp,
    evade: defaultForm.evadeMax,
    evadeMax: defaultForm.evadeMax,
    overEvadeMode: false,
    overEvadeCap: defaultForm.evadeMax,
    overEvadeBaseMax: defaultForm.evadeMax,
    overEvadeAbsoluteMax: EVADE_OVER_CAP_LIMIT,
    evadeGoldCap: EVADE_OVER_CAP_LIMIT,
    evadeRedCap: defaultForm.evadeMax,

    criticalBoosts: [],
    criticalRollSeq: 0,

    actionCount: 1,
    baseActionCount: 1,
    shieldCount: 3,
    shieldActive: false,
    slots: initialSlots,
    ownedSlotOrder: [...defaultForm.ownedSlotOrder],
    rollableSlotOrder: [...defaultForm.rollableSlotOrder],
    baseSlots: cloneSlots(defaultForm.slots),
    specials: initialSpecials,
    specialOrder: [...defaultForm.specialOrder],
    baseSpecials: cloneSpecials(defaultForm.specials, defaultForm.specialOrder),
    lastSlotKey: null,
    dualMode: false,
    ntTimer: 0,
    ntGuessSlotKey: null,
    lastDamageTaken: 0,
    confuseHits: 0,
    confuseStock: 0,
    isConfusedTurn: false,
    z_exRifle: false,
    z_hyperMega: false,
    z_usedExRifleThisAction: false,
    z_usedHyperMegaThisAction: false,
    z_bioSlot3Ex: false,
    z_usedBio3ExThisAction: false,
    stateEffects: {},
    storyLevel: Number(unit.storyLevel || 0),
storyCriticalBonusRate: Number(unit.storyCriticalBonusRate || 0),
storyDamageReductionRate: Number(unit.storyDamageReductionRate || 0),
    statusList: []
  };
}

export function getCriticalRate(state) {
  if (!state) return 5;
  const boosts = Array.isArray(state.criticalBoosts) ? state.criticalBoosts : [];
  return 5 + boosts.length * 4 + Number(state.storyCriticalBonusRate || 0);
}

export function spendEvadeForCritical(state) {
  if (!state) return false;

  normalizeEvadeCapState(state);

  if (Number(state.evade || 0) <= 0) return false;

  reduceEvade(state, 1);

  if (!Array.isArray(state.criticalBoosts)) {
    state.criticalBoosts = [];
  }

  state.criticalBoosts.push({ turns: 3 });
  return true;
}

export function tickCriticalBoosts(state) {
  if (!state || !Array.isArray(state.criticalBoosts)) return;

  state.criticalBoosts = state.criticalBoosts
    .map((boost) => ({
      ...boost,
      turns: Number(boost.turns || 0) - 1
    }))
    .filter((boost) => boost.turns > 0);
}

export function rollCritical(state) {
  return Math.random() * 100 < getCriticalRate(state);
}

export function applyUnitDerivedState(state, context = {}) {
  setBaseFromCurrentForm(state);

  const rules = unitRulesMap[state.unitId];

  let derived = null;

  if (rules && rules.getDerivedState) {
    derived = rules.getDerivedState(state, context);
  }

  applyDerivedStateResult(state, derived);
  if (isCalibarnStormStopped(state)) state.statusList.push(`データストーム：行動停止 残${state.calibarnStormTurns}ターン`);
  const light = getStateEffect(state, "unicorn_light_damage_half");
  if (light && light.turns > 0) {
    state.statusList.push(`光：攻撃ダメージ半減 残${light.turns}ターン`);
  }
}

export function executeUnitSpecial(state, specialKey, context = {}) {
  if (isCalibarnStormStopped(state)) return { handled: true, redraw: false, message: "データストーム：行動停止中" };
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.executeSpecial) {
    return rules.executeSpecial(state, specialKey, context);
  }

  return {
    handled: false,
    message: null
  };
}

export function executeUnitCanUseSpecial(state, specialKey, context = {}) {
  if (isCalibarnStormStopped(state)) return { allowed: false, message: "データストーム：行動停止中" };
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.canUseSpecial) {
    return rules.canUseSpecial(state, specialKey, context);
  }

  return {
    allowed: true,
    message: null
  };
}

export function executeUnitResolveChoice(state, pendingChoice, selectedValue, context = {}) {
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.onResolveChoice) {
    return rules.onResolveChoice(state, pendingChoice, selectedValue, context);
  }

  return {
    handled: false,
    redraw: false,
    message: null
  };
}

export function executeUnitModifyEvadeAttempt(defender, attacker, attack, context = {}) {
  const rules = unitRulesMap[defender.unitId];

  if (rules && rules.modifyEvadeAttempt) {
    return rules.modifyEvadeAttempt(defender, attacker, attack, context);
  }

  return {
    handled: false
  };
}

export function executeUnitTurnEnd(state, context = {}) {
  const beforeEvade = state.evade;
  const beforeCap = state.overEvadeCap;
  const beforeMode = state.overEvadeMode;
  const rules = unitRulesMap[state.unitId];
  const result = rules && rules.onTurnEnd ? rules.onTurnEnd(state, context) : { redraw: false, message: null };
  // Tick only this cross-unit debuff; unit-specific effects retain their own timers.
  const light = getStateEffect(state, "unicorn_light_damage_half");
  if (light) {
    light.turns -= 1;
    if (light.turns <= 0) clearStateEffect(state, "unicorn_light_damage_half");
  }
  clampGoldEvadeAtTurnEnd(state);
  const changed = !!light || beforeEvade !== state.evade || beforeCap !== state.overEvadeCap || beforeMode !== state.overEvadeMode;
  return { ...result, redraw: !!result.redraw || changed };
}

export function executeTeamTurnStartRules(team, context = {}) {
  if (!team) return { redraw: false, message: null };

  const handlers = [];

  [team.unit1, team.unit2].forEach((unit) => {
    const rules = unitRulesMap[unit?.unitId];
    if (!rules || typeof rules.onTeamTurnStart !== "function") return;
    if (!handlers.includes(rules.onTeamTurnStart)) {
      handlers.push(rules.onTeamTurnStart);
    }
  });

  let redraw = false;
  const messages = [];

  handlers.forEach((handler) => {
    const result = handler(team, context) || {};
    if (result.redraw) redraw = true;
    if (result.message) messages.push(result.message);
  });

  return {
    redraw,
    message: messages.join("\n") || null
  };
}

export function executeUnitBeforeSlot(state, rolledSlotNumber, context = {}) {
  if (isCalibarnStormStopped(state)) return { cancelSlot: true, redraw: false, message: "データストーム：行動停止中" };
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.onBeforeSlot) {
    return rules.onBeforeSlot(state, rolledSlotNumber, context);
  }

  return {
    redraw: false,
    message: null
  };
}

export function executeUnitEnemyBeforeSlot(state, rolledSlotNumber, context = {}) {
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.onEnemyBeforeSlot) {
    return rules.onEnemyBeforeSlot(state, rolledSlotNumber, context);
  }

  return {
    redraw: false,
    message: null
  };
}

export function executeUnitAfterSlotResolved(
  state,
  slotNumber,
  resolveResult,
  context = {}
) {
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.onAfterSlotResolved) {
    return rules.onAfterSlotResolved(
      state,
      slotNumber,
      resolveResult,
      context
    );
  }

  return {
    redraw: false,
    message: null
  };
}

export function executeUnitActionResolved(attacker, defender, context = {}) {
  const rules = unitRulesMap[attacker.unitId];

  if (rules && rules.onActionResolved) {
    return rules.onActionResolved(attacker, defender, context);
  }

  return {
    redraw: false,
    message: null
  };
}

export function executeUnitExtraWeaponResult(state, context = {}) {
  const rules = unitRulesMap[state.unitId];

  if (rules && rules.getExtraWeaponResult) {
    return rules.getExtraWeaponResult(state, context);
  }

  return null;
}

export function executeUnitOnDamaged(defender, attacker, context = {}) {
  const rules = unitRulesMap[defender.unitId];
  if (rules && rules.onDamaged) {
    return rules.onDamaged(defender, attacker, context);
  }
  return { redraw: false, message: null };
}

export function executeUnitModifyTakenDamage(defender, attacker, attack, damage, context = {}) {
  // In unified 2on2, use the unit that owns this attack, not the selected unit.
  const attackContext = context.currentAttackContext;
  const ownerPlayer = attack?.ownerPlayer || attackContext?.ownerPlayer || context.attackerPlayer;
  const ownerUnitKey = attack?.ownerUnitKey || attackContext?.ownerUnitKey;
  const ownerTeam = ownerPlayer && context.twoVtwoAdapter?.getOwnerTeam?.(ownerPlayer);
  const source = (ownerUnitKey && ownerTeam?.[ownerUnitKey]) || attacker;
  const light = source?.stateEffects?.unicorn_light_damage_half;
  const weakened = !!light && Number(light.turns || 0) > 0;
  const outgoingDamage = weakened ? Math.floor(damage / 2) : damage;
  const rules = unitRulesMap[defender.unitId];
  const result = rules && rules.modifyTakenDamage
    ? rules.modifyTakenDamage(defender, attacker, attack, outgoingDamage, context)
    : { damage: outgoingDamage, message: null };
  if (!weakened) return result;
  if (typeof result === "number") return result;
  return {
    ...(result || {}),
    damage: typeof result?.damage === "number" ? result.damage : outgoingDamage,
    message: ["光：攻撃ダメージ半減", result?.message].filter(Boolean).join("\n")
  };
}

export function addPendingAttack(state, pendingAttack) {
  if (!state) return;
  if (!Array.isArray(state.pendingAttacks)) state.pendingAttacks = [];

  state.pendingAttacks.push({
    id: pendingAttack.id || `pending_${Date.now()}_${Math.random()}`,
    turns: Number(pendingAttack.turns || 0),
    slot: pendingAttack.slot,
    message: pendingAttack.message || null,
    lockSpecials: pendingAttack.lockSpecials || []
  });
}

export function tickPendingAttacks(state) {
  if (!state || !Array.isArray(state.pendingAttacks)) {
    return { ready: [], messages: [] };
  }

  const ready = [];
  const messages = [];
  const remaining = [];

  state.pendingAttacks.forEach((item) => {
    const next = {
      ...item,
      turns: Number(item.turns || 0) - 1
    };

    if (next.turns <= 0) {
      ready.push(next);
      if (next.message) messages.push(next.message);
    } else {
      remaining.push(next);
    }
  });

  state.pendingAttacks = remaining;
  return { ready, messages };
}

export function hasPendingAttackLock(state, specialEffectType) {
  if (!state || !Array.isArray(state.pendingAttacks)) return false;

  return state.pendingAttacks.some((item) =>
    Array.isArray(item.lockSpecials) &&
    item.lockSpecials.includes(specialEffectType)
  );
}
