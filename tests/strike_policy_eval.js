// Headless round-robin; never imported by the browser game.
// Policy uses current state only. No forced slots or hidden rolls.
import * as r from "../js/js_unit_runtime.js";
import { createTestBattle } from "./z_battle_eval.js";
import { hasConfusedAttack } from "../js/js_confuse_turn.js";

export function runRoundRobinBattle(unitA, unitB, seed, detail=false, aggressive=false, zudahConserve=false, strikePolicy='old', challenge=false) {
 const trained = strikePolicy === "hybrid_stock" || strikePolicy === "hybrid_rush";
 const old=Math.random;let n=seed>>>0;Math.random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
 try {
 const g=createTestBattle(unitA,unitB,challenge),{flow,qte,specials,ctx,redraw}=g;
 let slotStarted=false;
 const startSlotAction=ctx.startSlotAction;
 ctx.startSlotAction=(...args)=>{const result=startSlotAction(...args);slotStarted=!!result;return result;};
 const S=g.states,other=p=>p==="A"?"B":"A",history=[],specialCounts={},forms={A:{},B:{}},heals={A:0,B:0},maxEvade={A:0,B:0},maxAction={A:0,B:0},previousHp={A:S.A.hp,B:S.B.hp},used=new Map(),notices={},turnsSeen={};
 let lastAction="";
 function rec(action){
  lastAction=action;
  for(const p of ["A","B"]){const s=S[p];if(!Number.isFinite(s.hp)||!Number.isFinite(s.evade)||!Number.isFinite(s.actionCount))throw Error("nonfinite state "+s.unitId);heals[p]+=Math.max(0,s.hp-previousHp[p]);previousHp[p]=s.hp;maxEvade[p]=Math.max(maxEvade[p],s.evade);maxAction[p]=Math.max(maxAction[p],s.actionCount)}
  for(const l of g.logs){let t=String(l);if(/行動不能|攻撃無効|強制換装|撃墜|HP1|不発|完全回避|回避不可|デストロイ|覚醒|パーフェクト|自爆|エンジンカット|加速：行動数/.test(t)){const key=t.replace(/\d+/g,"#").slice(0,90);notices[key]=(notices[key]||0)+1}}
  if(detail)history.push({t:g.turn,p:g.player,action,A:S.A.hp,AE:S.A.evade,AF:S.A.formId,AA:S.A.actionCount,B:S.B.hp,BE:S.B.evade,BF:S.B.formId,BA:S.B.actionCount,logs:g.logs.slice(-4)});
  g.logs.length=0;
 }
 function choice(desired){
  const c=g.choice;if(!c)return false;
  const p=c.ownerPlayer||g.player,s=S[p],e=S[other(p)];
  let values=c.slotKeys||c.choices?.map(x=>x.value)||[];
  let value=desired;
  if(c.choiceType==="numberInput"){value=String(Math.min(Number(c.maxValue||0),Math.max(0,Number(desired??0))));}
  else if(!values.includes(value)){
    if(c.source==="nt_prediction")value=values.includes("slot5")?"slot5":values[0];
    else if(c.source==="shining_focus")value=values.includes(s.formId==="base"?"slot6":s.hp<300?"slot2":"slot6")?(s.formId==="base"?"slot6":s.hp<300?"slot2":"slot6"):values[0];
    else if(c.source==="extra_weapon")value=values.includes("slot7")?"slot7":values[0];
    else if(values.includes("cancel"))value="cancel";
    else if(values.length)value=values[0];
  }
  if(value==null)throw Error("choice unsupported "+JSON.stringify(c).slice(0,250));
  specials.resolvePendingChoice(value);rec("choice "+c.source+" "+value);
  if(g.choice===c)throw Error("choice stuck "+c.source);
  return true;
 }
 function count(p,type){return used.get(p+":"+g.turn+":"+type)||0}
 function spec(p,type,desired,limit=1){
  const s=S[p],k=s.specialOrder.find(k=>s.specials[k].effectType===type);
  if(count(p,type)>=limit||!k||!specials.canExecuteSpecialForPlayer(p,s.specials[k],k))return false;
  used.set(p+":"+g.turn+":"+type,count(p,type)+1);
  specials.executeSpecial(p,k);specialCounts[s.unitId+":"+type]=(specialCounts[s.unitId+":"+type]||0)+1;rec(p+" "+type);
  if(g.choice)choice(desired);ctx.checkBattleEnd();return true;
 }
 function estimate(s,x,shield=s.shieldActive){
  let d=Number(x.damage||0),bypass=x.ignoreReduction||x.ignoreDefense;
  if(s.unitId==="strike_gundam"){if(s.strikeLauncherDamageVulnerable)d=Math.ceil(d*1.5);if(!bypass&&!x.beam&&!s.strikePsArmorBroken&&s.strikePsArmor>0)d=Math.min(50,Math.ceil(d/2));}
  if(s.jeganBarrierTurns>0||s.gselfEmergencyEscapeActive||s.gselfAtmosphericShieldActive||s.gselfPhotonShieldBarrier>0||s.v2WingGuardActive||s.aerialCompositeShieldActive||s.exiaAvalancheEscapeActive)return 0;
  if(s.unitId==="g_self"&&(["reflector","perfect"].includes(s.formId)&&x.beam&&x.type==="shoot"&&s.gselfReflectorStockCount<8||s.formId==="perfect"&&s.gselfPhotonArmorShieldActive&&x.beam))return 0;
  if(!bypass){
   if(shield||s.jeganShieldActive||s.unicornShieldActive||s.gselfSpaceShieldActive||s.gselfReflectorShieldActive||s.gselfPhotonArmorShieldActive)d=Math.floor(d/2);
   if(s.unitId==="z_gundam"&&s.formId==="bio"){d=Math.max(0,d-30);if(x.beam)d=Math.floor(d/2)}
   if(s.unitId==="v2_gundam"&&(s.v2MegaBeamShieldActive||s.v2ShootGuardActive&&x.type==="shoot"))d=0;
   if(s.unitId==="g_self"&&["reflector","tricky"].includes(s.formId)&&x.beam)d=Math.floor(d/2);
   if(s.unitId==="g_self"&&s.formId==="high_torque")d=Math.max(0,d-10);
   if(s.unitId==="jegan_d_type"&&s.formId==="escort")d=Math.max(0,d-5);
   if(s.unitId==="barbatos"&&x.beam)d=Math.floor(d/2);
  }
  if(s.unitId==="barbatos"&&s.formId==="decisive")d*=2;
  return d*(x.criticalHit?2:1)
 }
 function legal(s,x){
  if(x.cannotEvade){return s.unitId==="strike_gundam"&&!!r.getStateEffect(s,"strike_seed")&&s.evade>0||s.unitId==="zudah"&&s.evade>=2||s.unitId==="exia"&&(s.formId==="avalanche_trans_am"&&s.evade>=1||s.formId==="avalanche"&&s.evade>s.evadeMax)}
  return s.evade>=Math.max(1,x.minEvadeRequired||0)
 }
 function incoming(){
  let loops=0;
  while(g.attacks.length&&!g.winner){
   if(++loops>200)throw Error("QTE loop "+lastAction);
   const aP=g.ac?.ownerPlayer||g.player,dP=g.ac?.enemyPlayer||other(aP),a=S[aP],d=S[dP];
   if(challenge&&dP==="B"){
    if(a.unitId==="strike_gundam"&&a.formId==="launcher"&&strikePolicy!=="old"){
      const damage=g.attacks.reduce((n,x)=>n+Number(x.damage||0)*(x.criticalHit?2:1),0);
      const need=Math.max(0,d.hp-damage);
      const spend=Math.min(Math.max(0,a.hp-1),Math.ceil(need*2));
      // Against Devil's final form, leave endurance's last HP to the next attack.
      if(spend>0&&(need*2<=a.hp-100||d.hp<=300&&need*2<=a.hp-50)&&spec(aP,"agni_output_unlock",spend))continue;
    }
    if(!qte.confirmBossAttack())throw Error("Boss confirmation stalled");
    rec("boss auto");continue;
   }
   if(hasConfusedAttack(a)){qte.takeHit(0);rec("confused");continue}
   // Attack-window specials, at most once per turn.
   if(a.unitId==="wing_zero"&&a.evade>=3&&a.hp>250&&d.hp<=Math.floor(a.hp/3)&&spec(aP,"buster_unlock",Math.floor(a.hp/3)))continue;
   if(a.unitId==="strike_gundam"&&a.formId==="launcher"&&a.hp>250&&d.hp<120&&spec(aP,"agni_output_unlock",Math.floor(a.hp/3)))continue;
   if(a.unitId==="unicorn_gundam"&&a.formId==="awaken"&&a.evade>=6&&spec(aP,"unicorn_shield_funnel"))continue;
   const all=g.attacks.every(x=>legal(d,x))&&d.evade>=g.attacks.length,sum=g.attacks.reduce((n,x)=>n+estimate(d,x),0),save=sum-g.attacks.reduce((n,x)=>n+estimate(d,x,true),0);
   if(sum>=65&&(!all||sum>=160)){
    let type=null;
    if(d.unitId==="v2_gundam"&&d.v2MegaBeamShieldCount>0&&!d.v2MegaBeamShieldActive)type="v2_mega_beam_shield";
    if(d.unitId==="g_self")type={space:"gself_space_shield",atmospheric:"gself_atmospheric_shield",reflector:"gself_reflector_shield",perfect:"gself_photon_armor_shield",assault:sum>=d.hp?"gself_emergency_escape":null}[d.formId];
    if(d.unitId==="aerial")type="aerial_composite_shield";
    if(d.unitId==="freedom_gundam")type="freedom_shield";
    if(d.unitId==="unicorn_gundam")type="unicorn_shield";
    if(d.unitId==="jegan_d_type"){if(d.formId==="base"&&sum>=Math.min(125,d.hp)&&!d.jeganBarrierTurns)type="jegan_request_arms";else if(d.formId==="ewac"&&sum>=Math.min(130,d.hp)&&!d.pendingReservedActions?.length)type="jegan_ewac_escape";else type="jegan_shield";}
    if(d.unitId==="exia"&&d.formId==="avalanche"&&sum>=d.hp)type="exia_avalanche_escape";
    if(type&&spec(dP,type))continue;
    if(!d.shieldActive&&save>=30&&spec(dP,"shield"))continue;
   }
   const len=g.attacks.length, candidates=g.attacks.map((x,i)=>({x,i,d:estimate(d,x)})).filter(y=>legal(d,y.x)).sort((a,b)=>b.d-a.d),c=candidates[0];
   let threshold=aggressive?40:30;if(d.evade>=8)threshold=15;if(d.formId==="bio")threshold=20;
   if(d.unitId==="aerial"&&d.evade<=1&&d.hp>100)threshold=45;
   if(zudahConserve&&d.unitId==="zudah")threshold=d.hp<=120?20:(d.evade>=8?20:45);
   if(d.unitId==="strike_gundam"&&strikePolicy!=="old")threshold=d.hp<=120?20:d.formId==="sword"?(strikePolicy==="hybrid_stock"?35:strikePolicy==="hybrid_rush"?50:45):(trained?40:30);
   const important=x=>/evade|confuse|stun|cancel|absorb|torpedo/i.test(String(x.special||""));
   if(a.unitId==="z_gundam"&&a.formId==="bio"&&g.ac?.hitCount===0&&all){let cheap=candidates.at(-1);if(cheap&&cheap.d<=30&&cheap.d<d.hp){qte.takeHit(cheap.i);rec("accept low hit");continue}}
   if(c&&(c.d>=threshold||sum>=d.hp||important(c.x))){qte.evadeAttack(c.i);rec(dP+" evade");if(g.attacks.length<len||g.winner)continue;}
   const target=g.attacks[0];qte.takeHit(0);rec(dP+" hit");if(g.attacks.includes(target)&&!g.winner)throw Error("attack not consumed "+lastAction)
  }
 }
 function prepare(p){
  const s=S[p],e=S[other(p)],ev=s.evade,hp=s.hp,ac=s.actionCount,f=s.formId,id=s.unitId;
  if(id==="gundam_mc"&&ac>0){
    if(s.shieldCount===0&&s.gundamMcDualMode!==true&&s.slots.slot4?.effect?.type==="heal"&&spec(p,"toggle_dual_mode"))return true;
    if(ev>=3&&e.hp<=80&&spec(p,"choice_extra_weapon",e.formId==="reflector"?"slot7":"slot8"))return true;
  }
  if(id==="z_gundam"&&ac>0&&f!=="bio"){
    if(f==="wr"&&(ev>=5||hp<200)&&spec(p,"transform_ms"))return true;
    if(f==="ms"&&aggressive&&ev<1&&hp>400&&spec(p,"transform_wr"))return true;
  }
  if(id==="shining_gundam"){
    if(ac>0&&ev>=3&&f==="base"&&spec(p,"spirit_focus","slot6"))return true;
    if(ac>0&&ev>=4&&f==="meikyo"&&(hp<250||e.hp<=200)&&spec(p,"spirit_focus",hp<250?"slot2":"slot5"))return true;
    if(ac<=1&&ev>=(f==="base"?2:3)&&spec(p,"miki_action",null,2))return true;
  }
  if(id==="wing_zero"&&ac>0){
    if(hp<=100&&spec(p,"zero_berserk"))return true;
    if(f==="ms"&&ev<=1&&hp>300&&spec(p,"transform_neo"))return true;
    if(f==="neo"&&ev>=4&&spec(p,"transform_ms"))return true;
  }
  if(id==="v2_gundam"&&ac>0){
    let st=s.v2EquipmentStock||{},available=f=>({v2:[],assault:["assault"],buster:["buster"],cannon:["cannon"],assault_buster:["assault","buster"],assault_buster_cannon:["assault","buster","cannon"]}[f]).every(k=>st[k]>=3),want=f;
    if(f==="v2"){if(available("assault_buster")&&ev>=3&&hp>=260)want="assault_buster";else if(available("assault")&&hp>=160)want="assault";else if(available("buster")&&hp<420)want="buster";else if(available("cannon")&&e.evade<=2&&hp>=180)want="cannon"}
    else if(hp<160&&f!=="buster"&&available("buster"))want="buster";
    else if(f==="assault"&&available("assault_buster")&&ev>=6&&hp>=300)want="assault_buster";
    else if(f!=="v2"&&hp<230&&f!=="buster"&&!s.v2WingGuardActive)want="v2";
    if(want!==f&&available(want)&&spec(p,"v2_change_form",want))return true;
    if(f==="cannon"&&!s.v2CannonIgnoreReductionReady&&ev>=2&&spec(p,"v2_cannon_ignore_reduction"))return true;
    if(f==="cannon"&&!s.v2CannonCannotEvadeReady&&ev>=6&&e.evade>=2&&spec(p,"v2_cannon_cannot_evade"))return true;
  }
  if(id==="strike_gundam"&&strikePolicy!=="old"){
   if(s.strikeRecoilRestThisTurn)return false;
   const seed=!!r.getStateEffect(s,"strike_seed");
   let want=f;
   if(strikePolicy==="launcher")want="launcher";
   if(strikePolicy==="sword"||strikePolicy==="sword_safe"||strikePolicy==="sword_rush")want="sword";
   if(strikePolicy==="aile")want="aile";
   if(strikePolicy==="hybrid"||trained){if(f==="base")want="aile";if(f==="aile"&&seed&&ev>=(strikePolicy==="hybrid_stock"?8:4))want="sword";}
   if(want!==f&&ac>0&&spec(p,"strike_pack_change",want))return true;
   if(f==="sword"&&ac>0&&!s.strikeSwordAwakened&&spec(p,"sword_awaken"))return true;
   if(f==="sword"&&s.strikeSwordAwakened&&ac===0&&ev>= (strikePolicy==="sword_safe"?3:strikePolicy==="sword_rush"||strikePolicy==="hybrid_rush"?1:2)&&spec(p,"short_decisive_battle",null,3))return true;
   if(f==="sword"&&s.strikeSwordAwakened&&e.evade===0&&e.hp<=100&&spec(p,"sword_issen"))return true;
   if(f==="aile"&&ev>=2&&hp<=s.maxHp-20&&spec(p,"os_check"))return true;
   if(f==="launcher"&&ac>0&&ev>=2&&e.evade===0&&e.hp<=200&&spec(p,"agni_full_charge"))return true;
  }
  if(id==="strike_gundam"&&strikePolicy==="old"&&ac>0){
    let want=f==="base"?"aile":f;
    if(f==="aile"&&ev>=3&&e.hp<=200)want="launcher";
    if(f==="launcher"&&hp<200&&e.hp>200)want="aile";
    if(want!==f&&spec(p,"strike_pack_change",want))return true;
    if(f==="aile"&&ev>=2&&hp<=s.maxHp-20&&spec(p,"os_check"))return true;
    if(f==="launcher"&&ev>=2&&e.hp<=210&&spec(p,"agni_full_charge"))return true;
  }
  if(id==="freedom_gundam"){
    if(ev>=s.evadeMax&&spec(p,"freedom_halberd"))return true;
    if(ac<=1&&f==="seed"&&e.hp<=160&&spec(p,"freedom_seed_chase"))return true;
    if(ac===0&&ev>=7&&spec(p,"freedom_barrel_roll"))return true;
  }
  if(id==="exia"){
    if(f==="base"&&ac>0&&hp>=300&&spec(p,"exia_trans_am"))return true;
    if(f==="trans_am"&&hp>160&&ac<=1&&spec(p,"exia_trans_am_overdrive",null,3))return true;
    if(f==="trans_am"&&hp<=110&&spec(p,"exia_trans_am_release"))return true;
    if(f==="base"&&ac>0&&ev>=4&&e.hp<=ev*30&&spec(p,"exia_seven_sword",String(Math.min(7,ev))))return true;
  }
  if(id==="unicorn_gundam"){
    if(f==="unicorn"&&ev>=2&&s.unicornResonanceStock<2&&spec(p,"unicorn_resolve"))return true;
    if(f==="unicorn"&&s.unicornResonanceStock>0&&spec(p,"unicorn_resonance"))return true;
    if(f==="destroy"&&ev>=3&&s.unicornResonanceStock<2&&spec(p,"unicorn_calm"))return true;
    if(f==="destroy"&&s.unicornResonanceStock>0&&spec(p,"unicorn_awaken_try"))return true;
    if(f==="awaken"&&ev>=4&&e.evade===0&&ev*5*s.unicornResonanceStock>=e.hp&&spec(p,"unicorn_ghost_return"))return true;
  }
  if(id==="g_self"&&ac>0){
    let u=s.gselfUnlockedPacks||{},want=f;
    if(f!=="perfect"){if(u.perfect&&hp>=250)want="perfect";else if(u.reflector&&(!u.assault||e.formId==="bio"||e.evade>=3))want="reflector";else if(u.assault&&hp>=200&&e.formId!=="bio"&&e.evade<=2)want="assault";else if(!u.reflector)want="space";else if(!u.tricky)want="atmospheric";else if(!u.high_torque)want="tricky";else if(u.reflector)want="reflector";if(want==="reflector"&&u.assault&&!u.high_torque&&s.gselfReflectorStockDamage===0)want=u.tricky?"tricky":"atmospheric";}
    if(want!==f&&u[want]&&spec(p,"gself_change_pack",want))return true;
    if(f==="perfect"&&!s.gselfPhotonSearcherReady&&ev>=5&&e.evade>=2&&spec(p,"gself_photon_searcher"))return true;
    if(f==="high_torque"&&hp>200&&e.hp<=150&&spec(p,"gself_high_torque_charge"))return true;
  }
  if(id==="barbatos"){
    if(f==="form4"&&ac>0&&hp<440&&hp>200&&spec(p,"barbatos_form6"))return true;
    if(f==="form6"&&hp<=150&&s.barbatosArmorCount===0&&spec(p,"barbatos_decisive"))return true;
    if(f==="form4"&&ev>=3&&s.barbatosLastComboAttack&&spec(p,"barbatos_combo",null,2))return true;
    if(ac>0&&hp>150&&e.evade===0&&e.hp<=90&&spec(p,"barbatos_alaya_cost","slot6"))return true;
    if(f==="decisive"&&ev>=3&&ac===0&&spec(p,"barbatos_full_open"))return true;
  }
  if(id==="aerial"){
    if(ev>=3&&f==="score_six"&&spec(p,"aerial_data_storm_support"))return true;
    if(ev>=2&&e.evade<=1&&spec(p,"aerial_gundbit_link",null,3))return true;
  }
  if(id==="jegan_d_type"){
    if(f==="base"&&ac>0){
      if(s.jeganSlot6Mode==="stark"&&!s.jeganEscortRightUsed&&!s.jeganStarkRightUsed&&spec(p,"jegan_request_arms"))return true;
      if(hp>=405&&!s.jeganLimiterTurns&&spec(p,"jegan_limiter_base"))return true;
    }
    if(f==="escort"&&ev>=3&&ac<=1&&spec(p,"jegan_escort_assault",null,2))return true;
    if(f==="stark"&&ev>=8&&ac<=1&&spec(p,"jegan_stark_accel"))return true;
    if(f==="ewac"){if(s.jeganEwacSlot6Mode!=="support"&&spec(p,"jegan_ewac_analysis"))return true;if(hp>=140&&s.jeganEwacSupportFireCount<3&&!s.jeganEwacSupportFireUsedThisTurn&&spec(p,"jegan_ewac_support_fire"))return true;}
  }
  if(id==="zudah"){
    if(zudahConserve){
      const stack=s.zudahAccelStack||0;
      if(stack>=3){
        if(ac===1+stack&&spec(p,"zudah_engine_cut"))return true;
        if(ac>0&&spec(p,"zudah_feint",null,8))return true;
      }
      if(stack<3&&ac===0&&ev>=12&&spec(p,"zudah_charge",null,2))return true;
    }else if(ac<=1&&ev>=5&&spec(p,"zudah_charge",null,2))return true;
  }
  if(id==="v2_gundam"&&ac===0&&s.v2LastSlot4Ready&&ev>=3&&spec(p,"v2_multiple_assault"))return true;
  return false;
 }
 let steps=0;
 for(;steps<3500&&!g.winner&&g.turn<=150;steps++){
  if(g.choice){choice();continue}
  if(g.attacks.length){incoming();continue}
  const p=g.player,s=S[p],id=s.unitId;
  if(turnsSeen[p]!==g.turn){turnsSeen[p]=g.turn;forms[p][s.formId]=(forms[p][s.formId]||0)+1}
  if(prepare(p))continue;
  if(s.actionCount>0){
   let reserve={z_gundam:4,v2_gundam:7,g_self:5,shining_gundam:5,freedom_gundam:6,exia:6,unicorn_gundam:5,aerial:5,jegan_d_type:s.formId==="stark"?8:3,zudah:5,barbatos:4,wing_zero:4,strike_gundam:4,gundam_mc:3}[id]??4;
   if(aggressive)reserve=Math.max(2,reserve-1);
   if(zudahConserve&&id==="zudah")reserve=aggressive?9:12;
   if(id==="strike_gundam"&&strikePolicy!=="old")reserve=s.formId==="sword"?99:s.formId==="aile"?(trained?99:6):2;
   while(s.evade>reserve){let before=s.evade;r.spendEvadeForCritical(s);if(s.evade>=before)break;redraw();rec(p+" crit")}
   let before=s.actionCount;slotStarted=false;flow.executeSlot();rec(p+" "+s.lastSlotKey+" "+g.actLabel[1]);ctx.checkBattleEnd();if(slotStarted||s.actionCount<before||g.attacks.length||g.choice)continue;
  }
  if(g.winner)break;
  flow.endTurn();rec(p+" end");ctx.checkBattleEnd();
 }
 return {seed,winner:g.winner||"limit",turn:g.turn,steps,hp:{A:S.A.hp,B:S.B.hp},forms,heals,maxEvade,maxAction,specialCounts,notices,history};
 }finally{Math.random=old}
}
