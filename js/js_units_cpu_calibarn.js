// CPU専用データ。機体性能はプレイアブルと共通、手動特殊行動は置き換える。
// CPU戦術は専用rulesを利用する。
import { calibarn } from "./js_units_calibarn.js";

export const cpu_calibarn = structuredClone(calibarn);
cpu_calibarn.id = "cpu_calibarn";
cpu_calibarn.name = "ガンダムキャリバーン";
cpu_calibarn.isCpu = true;
Object.values(cpu_calibarn.forms).forEach(form => {
  form.specials = [{
    name: "CPU特性",
    effectType: "cpu_calibarn_traits",
    timing: "auto",
    actionType: "auto",
    desc: "パイロットHPに応じてスコア上昇・休息・精神混濁を判断する。スコアXでは虹色の光やGUND-ビット連携、データストームを自動使用する。"
  }];
});
