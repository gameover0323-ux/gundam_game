// キャリバーン：機体データのみ（未登録・専用rules未接続）
// 出典: ガンダムのボードゲーム.xlsx / データリスト C124:AQ133
// 確定変更: スコアX回避上限30→25、スコアを機体名に表示、パイロットHP0は自身のみ撃墜。
// TODO: 専用rules接続・CPU・全機体停止・オンライン同期・称号登録は未実装。
// 特殊行動のtimingは接続時の設計案。スロット7/8は通常抽選外。

const COMMON_SPECIALS = [
  {"name": "命の代償", "effectType": "calibarn_pilot_cost", "timing": "auto", "actionType": "auto", "desc": "パーメットスコアは特殊行動2で管理。\nパイロットHPの初期値は1000。\n機体ダメージを受けると、ダメージ数値に関わらず1回につき10減少する。\n5ターン毎、パーメットスコアを自発的に1ずつ上昇可能。\nHPが残っていても、パイロットHPが0になれば自身が撃墜される。"},
  {"name": "パーメットスコア", "effectType": "calibarn_score_up", "timing": "self", "actionType": "instant", "desc": "パーメットスコアの上昇で性能が強化される。自分の5、10、15…ターン目に1回だけ任意上昇できる。使用権は次のターンへ持ち越せない。覚悟とは独立。\n0=変化なし\n1=HP100追加.ｽﾛｯﾄ性能1.5倍.パイロットHP毎-10\n2=HP200追加.ｽﾛｯﾄ性能2倍.回避最大4パイロットHP毎-20\n3=HP300追加.ｽﾛｯﾄ性能2倍.回避最大6パイロットHP毎-30\n4=HP400追加.ｽﾛｯﾄ性能2.5倍.回避最大8パイロットHP毎-40\n5=HP500追加.ｽﾛｯﾄ性能2.5倍.回避最大10パイロットHP毎-50\n6=HP600追加.ｽﾛｯﾄ性能3倍.回避最大14パイロットHP毎-60\n7=HP700追加.ｽﾛｯﾄ性能3倍軽減不可.回避最大18.常に2回行動パイロットHP毎-70\n8=HP800追加.ｽﾛｯﾄ性能4倍軽減不可.回避最大24.常に2回行動パイロットHP毎-80\n9=パーメットスコアXへ移行。"},
  {"name": "1人じゃない", "effectType": "calibarn_rest", "timing": "auto", "actionType": "auto", "desc": "スロット行動・回避等をせず放棄したターンは、初回から維持消費なし。行動不能時にも適用。2ターン目に初回分も加算して回復し、以降は10×放棄継続ターンずつ回復する。\n1ターン目=0\n2ターン目=10+20\n3ターン目=30\n4ターン目=40…"},
  {"name": "精神混濁", "effectType": "calibarn_mental_confusion", "timing": "attack", "actionType": "instant", "desc": "パーメットスコアが3以上の時、命中した攻撃のダメージの半分の数値分、パイロットHPが回復する。\nまた、パイロットHPの数値を1消費毎に1ダメージの追加ダメージ、一度に最大100ダメージの単発攻撃を追加する。属性は現在使用している武装から引き継ぐ。"},
  {"name": "叶えたい願い", "effectType": "calibarn_wish", "timing": "auto", "actionType": "auto", "desc": "パーメットスコアが5以上の時、パイロットHPが0になる時、1度だけ200まで回復する。"},
];

export const calibarn = {
  id: "calibarn",
  name: "ガンダムキャリバーン",
  defaultFormId: "score_0",
  forms: {
    // Excel 行124（No.47）
    score_0: {
      name: "ガンダムキャリバーン(パーメットスコア0)",
      hp: 300,
      evadeMax: 2,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×2回", "desc": "20ダメージ×2回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 2, "beam": true}},
        slot2: {"label": "バルカン砲 10ダメージ×3回", "desc": "10ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 10, "count": 3}},
        slot3: {"label": "回避 +1", "desc": "回避ストック+1", "effect": {"type": "evade", "amount": 1}},
        slot4: {"label": "回復 20", "desc": "HP20回復", "effect": {"type": "heal", "amount": 20}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP30回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 30, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 40ダメージ", "desc": "40ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 40, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行125（No.47.1）
    score_1: {
      name: "ガンダムキャリバーン(パーメットスコア1)",
      hp: 400,
      evadeMax: 2,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×3回", "desc": "20ダメージ×3回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 3, "beam": true}},
        slot2: {"label": "バルカン砲 15ダメージ×3回", "desc": "15ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 15, "count": 3}},
        slot3: {"label": "回避 +2", "desc": "回避ストック+2", "effect": {"type": "evade", "amount": 2}},
        slot4: {"label": "回復 30", "desc": "HP30回復", "effect": {"type": "heal", "amount": 30}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP45回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 45, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 60ダメージ", "desc": "60ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 60, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行126（No.47.2）
    score_2: {
      name: "ガンダムキャリバーン(パーメットスコア2)",
      hp: 500,
      evadeMax: 4,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×4回", "desc": "20ダメージ×4回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 4, "beam": true}},
        slot2: {"label": "バルカン砲 20ダメージ×3回", "desc": "20ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 20, "count": 3}},
        slot3: {"label": "回避 +2", "desc": "回避ストック+2", "effect": {"type": "evade", "amount": 2}},
        slot4: {"label": "回復 40", "desc": "HP40回復", "effect": {"type": "heal", "amount": 40}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP60回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 60, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 80ダメージ", "desc": "80ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 80, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行127（No.47.3）
    score_3: {
      name: "ガンダムキャリバーン(パーメットスコア3)",
      hp: 600,
      evadeMax: 6,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×4回", "desc": "20ダメージ×4回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 4, "beam": true}},
        slot2: {"label": "バルカン砲 20ダメージ×3回", "desc": "20ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 20, "count": 3}},
        slot3: {"label": "回避 +2", "desc": "回避ストック+2", "effect": {"type": "evade", "amount": 2}},
        slot4: {"label": "回復 40", "desc": "HP40回復", "effect": {"type": "heal", "amount": 40}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP60回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 60, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 80ダメージ", "desc": "80ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 80, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行128（No.47.4）
    score_4: {
      name: "ガンダムキャリバーン(パーメットスコア4)",
      hp: 700,
      evadeMax: 8,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×5回", "desc": "20ダメージ×5回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 5, "beam": true}},
        slot2: {"label": "バルカン砲 25ダメージ×3回", "desc": "25ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 25, "count": 3}},
        slot3: {"label": "回避 +3", "desc": "回避ストック+3", "effect": {"type": "evade", "amount": 3}},
        slot4: {"label": "回復 50", "desc": "HP50回復", "effect": {"type": "heal", "amount": 50}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP75回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 75, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 100ダメージ", "desc": "100ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 100, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行129（No.47.5）
    score_5: {
      name: "ガンダムキャリバーン(パーメットスコア5)",
      hp: 800,
      evadeMax: 10,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×5回", "desc": "20ダメージ×5回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 5, "beam": true}},
        slot2: {"label": "バルカン砲 25ダメージ×3回", "desc": "25ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 25, "count": 3}},
        slot3: {"label": "回避 +3", "desc": "回避ストック+3", "effect": {"type": "evade", "amount": 3}},
        slot4: {"label": "回復 50", "desc": "HP50回復", "effect": {"type": "heal", "amount": 50}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP75回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 75, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 100ダメージ", "desc": "100ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 100, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行130（No.47.6）
    score_6: {
      name: "ガンダムキャリバーン(パーメットスコア6)",
      hp: 900,
      evadeMax: 14,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×6回", "desc": "20ダメージ×6回。格闘、ビーム", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 6, "beam": true}},
        slot2: {"label": "バルカン砲 30ダメージ×3回", "desc": "30ダメージ×3回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 30, "count": 3}},
        slot3: {"label": "回避 +3", "desc": "回避ストック+3", "effect": {"type": "evade", "amount": 3}},
        slot4: {"label": "回復 60", "desc": "HP60回復", "effect": {"type": "heal", "amount": 60}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP90回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 90, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 120ダメージ", "desc": "120ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 120, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行131（No.47.7）
    score_7: {
      name: "ガンダムキャリバーン(パーメットスコア7)",
      hp: 1000,
      evadeMax: 18,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×6回", "desc": "20ダメージ×6回。格闘、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 6, "beam": true, "ignoreReduction": true, "addedIgnoreReduction": true}},
        slot2: {"label": "バルカン砲 30ダメージ×3回", "desc": "30ダメージ×3回。射撃、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 30, "count": 3, "ignoreReduction": true, "addedIgnoreReduction": true}},
        slot3: {"label": "回避 +3", "desc": "回避ストック+3", "effect": {"type": "evade", "amount": 3}},
        slot4: {"label": "回復 60", "desc": "HP60回復", "effect": {"type": "heal", "amount": 60}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP90回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 90, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 120ダメージ", "desc": "120ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 120, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行132（No.47.8）
    score_8: {
      name: "ガンダムキャリバーン(パーメットスコア8)",
      hp: 1100,
      evadeMax: 24,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      slots: {
        slot1: {"label": "ビームサーベル 20ダメージ×8回", "desc": "20ダメージ×8回。格闘、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "melee", "damage": 20, "count": 8, "beam": true, "ignoreReduction": true, "addedIgnoreReduction": true}},
        slot2: {"label": "バルカン砲 40ダメージ×3回", "desc": "40ダメージ×3回。射撃、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 40, "count": 3, "ignoreReduction": true, "addedIgnoreReduction": true}},
        slot3: {"label": "回避 +4", "desc": "回避ストック+4", "effect": {"type": "evade", "amount": 4}},
        slot4: {"label": "回復 80", "desc": "HP80回復", "effect": {"type": "heal", "amount": 80}},
        slot5: {"label": "覚悟", "desc": "パーメットスコア+1、パイロットHP120回復。", "effect": {"type": "custom", "customType": "calibarn_resolve", "pilotHeal": 120, "scoreIncrease": 1}},
        slot6: {"label": "バリアブルロッドライフル 160ダメージ", "desc": "160ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 160, "count": 1, "beam": true, "ignoreReduction": true}},
      },
      specials: COMMON_SPECIALS
    },

    // Excel 行133（No.47.9）
    score_x: {
      name: "ガンダムキャリバーン(パーメットスコアX)",
      hp: 1500,
      evadeMax: 25,
      rollableSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"],
      ownedSlotOrder: ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6", "slot7", "slot8"],
      slots: {
        slot1: {"label": "回復 100＋回避5", "desc": "HP100回復＋回避ストック+5。", "effect": {"type": "custom", "customType": "calibarn_x_heal_evade", "healAmount": 100, "evadeAmount": 5}},
        slot2: {"label": "ビームサーベル 100ダメージ×2回", "desc": "100ダメージ×2回。格闘、ビーム、必中", "effect": {"type": "attack", "attackType": "melee", "damage": 100, "count": 2, "beam": true, "cannotEvade": true}},
        slot3: {"label": "バルカン砲 10ダメージ×10回", "desc": "10ダメージ×10回。射撃", "effect": {"type": "attack", "attackType": "shoot", "damage": 10, "count": 10}},
        slot4: {"label": "バリアブルロッドライフル 200ダメージ", "desc": "200ダメージ。射撃、ビーム、軽減不可", "effect": {"type": "attack", "attackType": "shoot", "damage": 200, "count": 1, "beam": true, "ignoreReduction": true}},
        slot5: {"label": "バリアブルロッドライフル乱射 50ダメージ×6回", "desc": "50ダメージ×6回。射撃、ビーム", "effect": {"type": "attack", "attackType": "shoot", "damage": 50, "count": 6, "beam": true}},
        slot6: {"label": "GUND-ビットフルバースト", "desc": "20ダメージ×所持回避数。射撃、ビーム。", "effect": {"type": "custom", "customType": "calibarn_x_full_burst", "damagePerEvade": 20, "attackType": "shoot", "beam": true}},
        slot7: {"label": "ファラクトデータストーム展開", "desc": "敵味方全機体が2ターン行動不能。", "effect": {"type": "custom", "customType": "calibarn_x_pharact_storm", "stopTurns": 2}},
        slot8: {"label": "シュバルゼッテデータストーム展開", "desc": "敵味方全機体が3ターン行動不能。", "effect": {"type": "custom", "customType": "calibarn_x_schwarzette_storm", "stopTurns": 3}},
      },
      specials: [
        {"name": "エリクト", "effectType": "calibarn_x_ericht", "timing": "self", "actionType": "instant", "desc": "パイロットHPの減少が毎ターン半減に変わり、スロット行動の代わりに残った数値を1=1回の10ダメージ攻撃に転用可能。一度に20回まで使用可能。ただし、0になると自身が撃墜される。"},
        {"name": "GUND-ビット連携", "effectType": "calibarn_x_gundbit_link", "timing": "self", "actionType": "instant", "desc": "所持回避数を消費して、1につき20ダメージの攻撃が可能。"},
        {"name": "虹色の光", "effectType": "calibarn_x_rainbow", "timing": "self", "actionType": "instant", "desc": "回避数を5消費して、3ターン間2回行動できる。"},
        {"name": "極大データストーム", "effectType": "calibarn_x_storm", "timing": "self", "actionType": "instant", "desc": "戦闘中3回まで使用可能。自分と味方・敵を含む全機体を1ターン行動停止させる。複数行動権もすべて無効化し、スロット・任意特殊行動は実行されなかった扱いとなる。強化残りターン・維持消費などのターン経過処理は継続する。発動前に解決した行動は巻き戻さない。"},
        {"name": "水星の魔女", "effectType": "calibarn_x_witch", "timing": "self", "actionType": "instant", "desc": "スコアXの自分3ターン目以降、スロット行動の代わりに\n7.ガンダムファラクトデータストーム展開 敵味方全機体2ターン行動停止\nを1回使用可能。スコアXの自分6ターン目以降、\n8.ガンダムシュバルゼッテデータストーム展開 敵味方全機体3ターン行動停止\nを1回使用可能。解禁後は未使用の間いつでも選択できる。\n7.8.両方使用した直後から、各機体の自分のターン終了時に現在HPが半減する。統合型は統合HPを1回だけ半減。発動元のキャリバーンが撃墜されると効果終了。"},
      ]
    },

  }
};
