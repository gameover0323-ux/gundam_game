// CPU専用データ。機体性能はプレイアブルと共通、手動特殊行動は置き換える。
// 全機体停止の自動使用は後段で接続する。未登録。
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
    desc: "パイロットHPを管理し、5ターン毎のスコア上昇、精神混濁、虹色の光、GUND-ビット連携を自動判断する。"
  }];
});
