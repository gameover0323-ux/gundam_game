import { addEvade } from "./js_unit_runtime.js";
import { createAttack } from "./js_battle_system.js";

function parseSpecial(desc) {
  if (desc.includes("軽減不可")) return "ignoreDefense";
  if (desc.includes("コンフューズ")) return "confuse";
  return null;
}

function parseAttributes(desc) {
  return {
    melee: desc.includes("格闘"),
    shoot: desc.includes("射撃"),
    beam: desc.includes("ビーム"),
    ignoreReduction: desc.includes("軽減不可"),
    evade: /^回避/.test(desc),
    heal: desc.includes("回復")
  };
}

function applyEvade({ actor, ownerPlayer, amount, twoVtwoAdapter }) {
  const value = Number(amount || 0);

  if (twoVtwoAdapter && ownerPlayer) {
    twoVtwoAdapter.addTeamEvade(ownerPlayer, actor, value);
    return value;
  }

  addEvade(actor, value);
  return value;
}

function applyHeal({ actor, ownerPlayer, amount, twoVtwoAdapter }) {
  const value = Number(amount || 0);

  if (twoVtwoAdapter && ownerPlayer) {
    return twoVtwoAdapter.heal(ownerPlayer, actor, value);
  }

  actor.hp = Math.min(actor.maxHp, actor.hp + value);
  return value;
}

function resolveStructuredEffect({ slot, actor, ownerPlayer, twoVtwoAdapter }) {
  const effect = slot?.effect;

  if (!effect || !effect.type) {
    return null;
  }

  if (effect.type === "evade") {
    const amount = applyEvade({
      actor,
      ownerPlayer,
      amount: effect.amount,
      twoVtwoAdapter
    });

    return {
      kind: "evade",
      attacks: [],
      message: `${actor.name} の回避が ${amount} 増加`
    };
  }

  if (effect.type === "heal") {
    const amount = applyHeal({
      actor,
      ownerPlayer,
      amount: effect.amount,
      twoVtwoAdapter
    });

    return {
      kind: "heal",
      attacks: [],
      message: `${actor.name} が ${amount} 回復`
    };
  }

  if (effect.type === "attack") {
    const damage = Number(effect.damage || 0);
    let count = Number(effect.count || 1);

    if (typeof effect.randomCountMax === "number") {
      const min = Number(effect.randomCountMin || 1);
      const max = Number(effect.randomCountMax);
      count = Math.floor(Math.random() * (max - min + 1)) + min;
    }

    const attacks = createAttack(damage, count, {
      type: effect.attackType || "shoot",
      beam: !!effect.beam,
      cannotEvade: !!effect.cannotEvade,
      ignoreReduction: !!effect.ignoreReduction,
      ignoreDefense: !!effect.ignoreDefense,
      psychommu: !!effect.psychommu,
      funnel: !!effect.funnel,
      dragoon: !!effect.dragoon,
      incom: !!effect.incom,
      specialAttribute: effect.specialAttribute || null,
      addedBeam: !!effect.addedBeam,
      addedCannotEvade: !!effect.addedCannotEvade,
      addedIgnoreReduction: !!effect.addedIgnoreReduction,
      special: effect.special || null,
      source: effect.source || slot?.key || null,
      onHit: effect.onHit || null,
      moonlightButterfly: !!effect.moonlightButterfly,
      minEvadeRequired: Number(effect.minEvadeRequired || 0)
    });

    return {
      kind: "attack",
      attacks,
      message: "",
      scalingOnUse: effect.scalingOnUse || null
    };
  }

  if (effect.type === "custom") {
    return {
      kind: "custom",
      attacks: [],
      message: "",
      customEffectId: effect.effectId || effect.customType || null,
      scalingOnUse: effect.scalingOnUse || null
    };
  }

  return {
    kind: "none",
    attacks: [],
    message: ""
  };
}

function resolveLegacyDesc({ desc, actor, ownerPlayer, twoVtwoAdapter }) {
  const result = {
    kind: "none",
    attacks: [],
    message: ""
  };

  if (/^回避/.test(desc)) {
    const ev = parseInt(desc.match(/(\d+)/)[1], 10);

    applyEvade({
      actor,
      ownerPlayer,
      amount: ev,
      twoVtwoAdapter
    });

    result.kind = "evade";
    result.message = `${actor.name} の回避が ${ev} 増加`;
    return result;
  }

  const attr = parseAttributes(desc);

  if (attr.heal) {
    const heal = parseInt(desc.match(/(\d+)/)[1], 10);

    applyHeal({
      actor,
      ownerPlayer,
      amount: heal,
      twoVtwoAdapter
    });

    result.kind = "heal";
    result.message = `${actor.name} が ${heal} 回復`;
    return result;
  }

  if (attr.evade) {
    const ev = parseInt(desc.match(/(\d+)/)[1], 10);

    applyEvade({
      actor,
      ownerPlayer,
      amount: ev,
      twoVtwoAdapter
    });

    result.kind = "evade";
    result.message = `${actor.name} の回避が ${ev} 増加`;
    return result;
  }

  const attacks = [];
  const multi = /(\d+)ダメージ[×x](\d+)/g;
  const single = /(\d+)ダメージ(?![×x\d])/g;

  for (const m of desc.matchAll(multi)) {
    const dmg = parseInt(m[1], 10);
    const count = parseInt(m[2], 10);

    const made = createAttack(dmg, count, {
      beam: attr.beam,
      type: attr.melee ? "melee" : "shoot",
      ignoreReduction: attr.ignoreReduction,
      cannotEvade: desc.includes("必中"),
      special: null,
      source: desc
    });

    if (parseSpecial(desc) === "confuse") {
      made.forEach(a => {
        a.special = "confuse";
      });
    }

    attacks.push(...made);
  }

  for (const m of desc.matchAll(single)) {
    const dmg = parseInt(m[1], 10);

    const made = createAttack(dmg, 1, {
      beam: attr.beam,
      type: attr.melee ? "melee" : "shoot",
      ignoreReduction: attr.ignoreReduction,
      cannotEvade: desc.includes("必中"),
      special: parseSpecial(desc),
      source: desc,
      onHit: null
    });

    attacks.push(...made);
  }

  if (attacks.length === 0) {
    result.kind = "none";
    result.attacks = [];
    result.message = "";
    return result;
  }

  result.kind = "attack";
  result.attacks = attacks;
  result.message = "";
  return result;
}

// Classify only: no HP, evade, RNG or other battle-state changes.
export function getSlotEffectKind(slot) {
  const type = slot?.effect?.type;
  if (type) return ["attack", "heal", "evade", "custom"].includes(type) ? type : "none";
  const desc = slot?.desc || "";
  if (/^回避/.test(desc)) return "evade";
  if (desc.includes("回復")) return "heal";
  return /\d+ダメージ/.test(desc) ? "attack" : "none";
}

export function resolveSlotEffect({
  slot,
  actor,
  ownerPlayer = null,
  twoVtwoAdapter = null
}) {
  const structured = resolveStructuredEffect({
    slot,
    actor,
    ownerPlayer,
    twoVtwoAdapter
  });

  if (structured) {
    return structured;
  }

  return resolveLegacyDesc({
    desc: slot?.desc || "",
    actor,
    ownerPlayer,
    twoVtwoAdapter
  });
}
