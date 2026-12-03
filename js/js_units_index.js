import { buildCreateGundamLiberalUnit } from "./js_units_create_gundam_liberal.js";


import { gundam_mc } from "./js_units_gundam_mc.js";
import { z_gundam } from "./js_units_z_gundam.js";
import { shining_gundam } from "./js_units_shining_gundam.js";
import { wing_zero } from "./js_units_wing_zero.js";
import { v2_gundam } from "./js_units_v2_gundam.js";
import { strike_gundam } from "./js_units_strike_gundam.js";
import { freedom_gundam } from "./js_units_freedom_gundam.js";
import { exia } from "./js_units_exia.js";
import { unicorn_gundam } from "./js_units_unicorn_gundam.js";
import { g_self } from "./js_units_g_self.js";
import { barbatos } from "./js_units_barbatos.js";
import { aerial } from "./js_units_aerial.js";
import { jegan_d_type } from "./js_units_jegan_d_type.js";
import { zudah } from "./js_units_zudah.js";
import { calibarn } from "./js_units_calibarn.js";
//ボス機体//
import { devil_gundam } from "./js_units_devil_gundam.js";
import { extreme_gundam } from "./js_units_extreme_gundam.js";


//2vsボス機体//
import {
  frost_brothers,
  frost_brothers_vasago_cb,
  frost_brothers_ashtaron_hc
} from "./js_units_frost_brothers.js";


//初心者向け//
import { cpu_zaku_ii_soldier } from "./js_units_cpu_zaku_ii_soldier.js";
import { cpu_gouf } from "./js_units_cpu_gouf.js";
import { cpu_mobile_ginn } from "./js_units_cpu_mobile_ginn.js";

//CPU専用機体//
import { cpu_gundam_mc } from "./js_units_cpu_gundam_mc.js";
import { cpu_z_gundam } from "./js_units_cpu_z_gundam.js";
import { cpu_shining_gundam } from "./js_units_cpu_shining_gundam.js";
import { cpu_wing_zero } from "./js_units_cpu_wing_zero.js";
import { cpu_v2_gundam } from "./js_units_cpu_v2_gundam.js";
import { cpu_strike_gundam } from "./js_units_cpu_strike_gundam.js";
import { cpu_freedom_gundam } from "./js_units_cpu_freedom_gundam.js";
import { cpu_exia } from "./js_units_cpu_exia.js";
import { cpu_unicorn_gundam } from "./js_units_cpu_unicorn_gundam.js";
import { cpu_g_self } from "./js_units_cpu_g_self.js";
import { cpu_barbatos } from "./js_units_cpu_barbatos.js";
import { cpu_aerial } from "./js_units_cpu_aerial.js";
import { cpu_jegan_d_type } from "./js_units_cpu_jegan_d_type.js";
import { cpu_zudah } from "./js_units_cpu_zudah.js";
import { cpu_calibarn } from "./js_units_cpu_calibarn.js";

//デバッグ権限//
import { daisy_ogre_ciel } from "./js_units_daisy_ogre_ciel.js";

//ストーリー解禁//
import { proto_create_gundam } from "./js_units_proto_create_gundam.js";
import { training_machine } from "./js_units_training_machine.js";
import { story_zaku_ii_gene } from "./js_units_story_zaku_ii_gene.js";
import { story_zaku_ii_denim } from "./js_units_story_zaku_ii_denim.js";
import { story_gundam } from "./js_units_story_gundam.js";
import { story_ball } from "./js_units_story_ball.js";
import { story_gm } from "./js_units_story_gm.js";
import {
  storyChapter3Units,
  story_leo,
  story_aries,
  story_tallgeese,
  story_graze,
  story_schwalbe_graze,
  story_graze_ritter,
  story_graze_ein,
  story_guncannon,
  story_guntank,
  story_gyan,
  story_gouf_chapter3,
  story_psycho_gundam,
  story_death_army,
  story_gunbarrel_dagger
} from "./js_units_story_chapter3.js";



export const unitList = [
  gundam_mc,
  z_gundam,
  shining_gundam,
  wing_zero,
  v2_gundam,
  strike_gundam,
  freedom_gundam,
  exia,
  unicorn_gundam,
  g_self,
  barbatos,
  aerial,
  jegan_d_type,
  zudah,
  calibarn
];

export const bossList = [
  devil_gundam,
  extreme_gundam
];

export const twoVsBossList = [ frost_brothers ];

export const twoVsBossUnitList = [
  frost_brothers_vasago_cb,
  frost_brothers_ashtaron_hc
];


export const cpuList = [
  cpu_gundam_mc,
  cpu_z_gundam,
  cpu_shining_gundam,
  cpu_wing_zero,
  cpu_v2_gundam,
  cpu_strike_gundam,
  cpu_freedom_gundam,
  cpu_exia,
  cpu_unicorn_gundam,
  cpu_g_self,
  cpu_barbatos,
  cpu_aerial,
  cpu_jegan_d_type,
  cpu_zudah,
  cpu_calibarn
];

export const cpuBeginnerList = [
  cpu_zaku_ii_soldier,
  cpu_gouf,
  cpu_mobile_ginn
];

export const debugUnitList = [
  daisy_ogre_ciel,
  proto_create_gundam,
  training_machine,
  story_zaku_ii_gene,
  story_gundam,
  story_zaku_ii_denim,
  story_ball,
  story_gm,
  ...storyChapter3Units
];


export const allUnitList = [
  ...unitList,
  ...bossList,
  ...twoVsBossList,
  ...twoVsBossUnitList,
  ...cpuBeginnerList,
  ...cpuList,
  ...debugUnitList,
  buildCreateGundamLiberalUnit()
];
