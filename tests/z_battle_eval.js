// Headless evaluation only; never loaded by index.html.
// Strategies make decisions from current public battle state, not future rolls.
import * as r from "../js/js_unit_runtime.js";
import * as bs from "../js/js_battle_system.js";
import { createActionLayer } from "../js/js_action_layer.js";
import { createAttackResolution } from "../js/js_attack_resolution.js";
import { createBattleFlow } from "../js/js_battle_flow.js";
import { createSpecialActionController } from "../js/js_special_action_controller.js";
import { create2v2Adapter } from "../js/js_2on2_adapter.js";
import { createQteController } from "../js/js_qte_controller.js";
import { createBossQteAutoResolver } from "../js/js_boss_qte_auto_resolver.js";
import { createBattleOutcomeController } from "../js/js_battle_outcome_controller.js";
import { hasConfusedAttack } from "../js/js_confuse_turn.js";

export function createTestBattle(unitA,unitB,challenge=false){
  const states={A:r.createBattleState(unitA),B:r.createBattleState(unitB)};
  let player="A",turn=1,attacks=[],ac=null,acs=[],choice=null,logs=[],actLabel=[],winner=null;
  const adapter=create2v2Adapter({getTeam:()=>null,isTeamBattleMode:()=>false});
  const redraw=()=>Object.values(states).forEach(x=>r.applyUnitDerivedState(x));
  const ctx={...r,getBattleMode:()=>challenge?"challenge1v1":"1v1",getCurrentPlayer:()=>player,setCurrentPlayer:x=>player=x,getCurrentTurn:()=>turn,setCurrentTurn:x=>turn=x,getIsTestMode:()=>false,isTeamBattleMode:()=>false,isChallengeMode:()=>challenge,isUnifiedTeam:()=>false,isOnlineEnabled:()=>false,getTeam:()=>null,getPlayerState:p=>states[p],getPlayerStateRaw:p=>states[p],getCombatTargetState:p=>states[p],getOpponentPlayer:p=>p==="A"?"B":"A",twoVtwoAdapter:adapter,withUnifiedEvadeForCheck:(p,x,f)=>f(),getCurrentAttack:()=>attacks,setCurrentAttack:x=>attacks=x,getCurrentAttackContext:()=>ac,setCurrentAttackContext:x=>ac=x,getCurrentAttackContexts:()=>acs,setCurrentAttackContexts:x=>acs=x,hasPendingChoice:()=>!!choice,getPendingChoice:()=>choice,setPendingChoice:x=>choice=x,clearPendingChoice:()=>choice=null,handleChoiceRequest:x=>choice=x,redrawBattleBoards:redraw,renderAttackChoices:()=>{},renderPendingChoice:()=>{},renderAttackLogText:x=>logs.push(x),appendBattleNotice:x=>logs.push(x),showPopup:x=>logs.push(x),setTurnEndLog:x=>logs.push(x),setCurrentAction:(...x)=>actLabel=x,clearCurrentAction:()=>actLabel=[],clearBattleNotice:()=>{},resolveTakeHit:bs.takeHit,resolveEvadeAttack:bs.evadeAttack,finishBattle:p=>winner=p,handleBattleFinishOverride:p=>{winner=p;return true},publishOnlineSpecialAction:()=>{},publishOnlineChoiceAction:()=>{},publishOnlineQteAction:()=>{},getBattleNotice:()=>"",getCurrentActionHeader:()=>actLabel[0],getCurrentActionLabel:()=>actLabel[1],renderAttackChoicesUI:()=>{}};
  const flow=createBattleFlow(ctx);
  Object.assign(ctx,{ensureActionState:flow.ensureActionState,canConsumeAction:flow.canConsumeAction,consumeActionCount:flow.consumeActionCount});
  const layer=createActionLayer(ctx),resolution=createAttackResolution(ctx);
  Object.assign(ctx,{startSlotAction:layer.startSlotAction,processReservedActionsForTrigger:layer.processReservedActionsForTrigger,executeCpuAutoSlotBatch:layer.executeCpuAutoSlotBatch,executeSpecialRaw:layer.executeSpecial,resolvePendingChoiceRaw:layer.resolvePendingChoice,attackTakeHit:resolution.takeHit,attackEvadeAttack:resolution.evadeAttack,attackSupportDefenseAttack:resolution.supportDefenseAttack,finishCurrentAttackResolutionRaw:resolution.finishCurrentAttackResolution,finishCurrentAttackResolution:resolution.finishCurrentAttackResolution});
  const specials=createSpecialActionController(ctx);
  Object.assign(ctx,{canExecuteSpecialForPlayer:specials.canExecuteSpecialForPlayer,handleChoiceRequest:specials.handleChoiceRequest});
  ctx.checkBattleEnd=createBattleOutcomeController(ctx).checkBattleEnd;
  ctx.autoResolveBossQteIfNeeded=createBossQteAutoResolver(ctx).autoResolveBossQteIfNeeded;
  const qte=createQteController(ctx);ctx.renderAttackChoices=qte.renderAttackChoices;redraw();
  return {states,ctx,flow,specials,qte,redraw,resolution,logs,get player(){return player},get turn(){return turn},get attacks(){return attacks},get ac(){return ac},get choice(){return choice},get actLabel(){return actLabel},get winner(){return winner}};
}

export function runBattle(unitA,unitB,{seed=20261202,challenge=false,policy="ms",detail=false}={}){
  let n=seed>>>0,originalRandom=Math.random;
  Math.random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
  try{
  const g=createTestBattle(unitA,unitB,challenge),{flow,specials,qte,ctx,redraw}=g;
  const A=g.states.A,B=g.states.B,history=[],metrics={cancel:0,confuse:0,sure:0,extend:0,bioEntries:0,shield:0,evade:0,boost:0,transform:0,forms:{A:{},B:{}},final:false,heals:{A:0,B:0},perfect:false};
  let prevHp={A:A.hp,B:B.hp},prevForm={A:A.formId,B:B.formId},lastTurn={},lastChange={},lastBoost={},lastGuard={};
  const other=p=>p==="A"?"B":"A";
  const isZ=s=>s.unitId==="z_gundam",isV=s=>s.unitId==="v2_gundam",isG=s=>s.unitId==="g_self";
  function record(action){
    for(const p of ["A","B"]){let s=g.states[p];if(isZ(s)&&s.formId==="bio"&&prevForm[p]!=="bio")metrics.bioEntries++;if(s.formId==="perfect")metrics.perfect=true;metrics.heals[p]+=Math.max(0,s.hp-prevHp[p]);prevHp[p]=s.hp;prevForm[p]=s.formId}
    for(const l of g.logs){const t=String(l);metrics.cancel+=(t.match(/ビームコンフューズ：攻撃無効/g)||[]).length;const m=t.match(/攻撃無効(\d+)回付与/);if(m)metrics.confuse+=Number(m[1]);if(t.includes("次ターン中の攻撃が必中"))metrics.sure++;if(t.includes("3ターン延長"))metrics.extend++}
    if(challenge&&B.unitId==="devil_gundam"&&B.hp<=300)metrics.final=true;
    if(detail)history.push({t:g.turn,p:g.player,action,A:A.hp,AE:A.evade,AF:A.formId,B:B.hp,BE:B.evade,BF:B.formId,AC:A.confuseHits,BC:B.confuseHits,logs:g.logs.slice(-5)});
    g.logs.length=0;
  }
  function spec(p,type,desired){const s=g.states[p],k=s.specialOrder.find(k=>s.specials[k].effectType===type);if(!k||!specials.canExecuteSpecialForPlayer(p,s.specials[k],k))return false;specials.executeSpecial(p,k);if(g.choice){const v=g.choice.choices?.find(x=>x.value===desired);if(!v)throw Error("invalid requested choice "+desired);specials.resolvePendingChoice(v.value)}record(p+" "+type+(desired?" "+desired:""));return true}
  function net(s,x,shield=s.shieldActive){let d=x.special==="extreme_half_current_hp"?Math.floor(s.hp/2):x.damage;if(!x.ignoreReduction){if(shield&&x.special!=="extreme_half_current_hp")d=Math.floor(d/2);if(isZ(s)&&s.formId==="bio"){d=Math.max(0,d-30);if(x.beam)d=Math.floor(d/2)}if(isV(s)&&(s.v2MegaBeamShieldActive||s.v2WingGuardActive||s.v2ShootGuardActive&&x.type==="shoot"))d=0;if(isG(s)){if(s.gselfEmergencyEscapeActive||s.gselfAtmosphericShieldActive||s.gselfPhotonShieldBarrier>0||s.formId==="perfect"&&s.gselfPhotonArmorShieldActive&&x.beam||["reflector","perfect"].includes(s.formId)&&x.beam&&x.type==="shoot"&&s.gselfReflectorStockCount<8)d=0;else {if(s.gselfSpaceShieldActive||s.gselfReflectorShieldActive||s.gselfPhotonArmorShieldActive)d=Math.floor(d/2);if(["reflector","tricky"].includes(s.formId)&&x.beam)d=Math.floor(d/2);if(s.formId==="high_torque")d=Math.max(0,d-10)}}}return d*(x.criticalHit?2:1)}
  function legal(s,x){return !x.cannotEvade&&s.evade>=Math.max(1,x.minEvadeRequired||0)}
  function incoming(){let loops=0;while(g.attacks.length&&!g.winner){if(++loops>150)throw Error("QTE stall");const dp=g.ac?.enemyPlayer||other(g.player),ap=g.ac?.ownerPlayer||other(dp),d=g.states[dp],a=g.states[ap];if(challenge&&dp==="B"){ctx.autoResolveBossQteIfNeeded();record("boss auto");continue}
    if(hasConfusedAttack(a)){qte.takeHit(0);record("攻撃無効");continue}
    const label=g.ac?.slotLabel||"",sum=g.attacks.reduce((n,x)=>n+net(d,x),0),shielded=g.attacks.reduce((n,x)=>n+net(d,x,true),0),all=g.attacks.every(x=>legal(d,x))&&d.evade>=g.attacks.length;
    let threat=sum;if(label==="人馬一神・乱れ突き")threat+=120;if(label==="カルネージストライカー連射")threat+=60;
    const window=ap+":"+g.turn;
    if(lastGuard[dp]!==window){
      if(isV(d)&&!d.v2MegaBeamShieldActive&&d.v2MegaBeamShieldCount>0&&sum>=80&&(!all||sum>=180)&&spec(dp,"v2_mega_beam_shield")){lastGuard[dp]=window;metrics.shield++}
      else if(isG(d)&&sum>=65&&(!all||sum>=150)){let type={space:"gself_space_shield",atmospheric:"gself_atmospheric_shield",reflector:"gself_reflector_shield",perfect:"gself_photon_armor_shield",assault:"gself_emergency_escape"}[d.formId];if(type&&(d.formId!=="assault"||sum>=d.hp)&&spec(dp,type)){lastGuard[dp]=window;metrics.shield++}}
      else if(d.shieldCount>0&&!d.shieldActive&&d.formId!=="wr"&&sum-shielded>=35&&(!all||sum-shielded>=80)&&(sum>=75||threat>=d.hp)){const before=d.shieldCount;if(spec(dp,"shield")&&d.shieldCount<before){lastGuard[dp]=window;metrics.shield++}}
    }
    const len=g.attacks.length,c=g.attacks.map((x,i)=>({x,i,d:net(d,x)})).filter(y=>legal(d,y.x)).sort((a,b)=>b.d-a.d)[0];
    const special=x=>["devil_finger_zero_evade","devil_fang_absorb","devil_head_each_hit","extreme_half_current_hp","gself_photon_torpedo","gself_evade_down_1"].includes(x.special);
    const tach=challenge&&a.formId==="tachyon"&&all,chain=label==="人馬一神・乱れ突き"||label==="カルネージストライカー連射";
    let threshold=d.formId==="bio"?25:35;if(d.evade>=8)threshold=15;if(challenge&&a.unitId==="devil_gundam"&&a.hp<=300)threshold=30;
    // Against Z, never evade an entire bio volley unless avoiding lethal damage; preserve at least one stock by accepting the cheapest hit.
    let dodge=c&&(special(c.x)||tach||chain&&all||c.d>=threshold||threat>=d.hp);
    if(!challenge&&isZ(a)&&a.formId==="bio"&&g.ac?.hitCount===0&&len===1&&d.evade>1&&c?.d<d.hp&&c?.d<=40)dodge=false;
    if(!challenge&&isZ(a)&&a.formId==="bio"&&g.ac?.hitCount===0&&g.attacks.every(x=>legal(d,x))&&d.evade>=len&&len>1){const cheap=g.attacks.map((x,i)=>({i,d:net(d,x)})).sort((a,b)=>a.d-b.d)[0];if(cheap.d<=40&&cheap.d<d.hp){qte.takeHit(cheap.i);record("低威力を受けて回避温存");continue}}
    if(label==="終焉摂理(デスティネイトプラン)"&&g.ac.evadeCount>=3&&threat<d.hp)dodge=false;
    if(dodge){qte.evadeAttack(c.i);if(g.attacks.length<len){metrics.evade++;record(dp+" 回避 "+c.x.damage);continue}}
    qte.takeHit(0);record(dp+" 被弾 "+label);if(g.attacks.length>=len&&g.ac?.slotLabel===label&&!g.winner)throw Error("hit stall "+label)
  }}
  for(let i=0;i<2500&&!g.winner&&g.turn<=150;i++){
    if(g.choice)throw Error("unresolved choice "+g.choice.source);
    if(g.attacks.length){incoming();continue}
    const p=g.player,s=g.states[p],e=g.states[other(p)],turnKey=p+":"+g.turn;
    if(lastTurn[p]!==g.turn){lastTurn[p]=g.turn;metrics.forms[p][s.formId]=(metrics.forms[p][s.formId]||0)+1}
    if(challenge&&p==="B"){if(s.actionCount>0){const before=s.actionCount;flow.executeSlot();record("B "+s.lastSlotKey+" "+g.actLabel[1]);if(s.actionCount<before||g.attacks.length)continue}flow.endTurn();record("B終了");ctx.checkBattleEnd();continue}
    if(s.actionCount>0){
      if(isZ(s)&&s.formId!=="bio"){
        let desired="ms";if(policy==="stock"){if(s.evade<7&&(s.hp>130||s.evade<3))desired="wr";else if(s.formId==="wr"&&s.evade<9)desired="wr"}if(policy==="adaptive"){if(s.evade<3||s.formId==="wr"&&s.evade<7)desired="wr";if(challenge&&e.formId==="ignis"&&e.extremeIgnisMode==="damage"&&s.evade>=3)desired="ms"}if(policy==="crit"){if(s.evade<4||s.formId==="wr"&&s.evade<8)desired="wr"}if(s.formId!==desired&&spec(p,desired==="wr"?"transform_wr":"transform_ms"))metrics.transform++;
      }
      if(isV(s)&&lastChange[p]!==turnKey){
        const stock=s.v2EquipmentStock,available=f=>({v2:[],assault:["assault"],buster:["buster"],cannon:["cannon"],assault_buster:["assault","buster"],assault_buster_cannon:["assault","buster","cannon"]}[f]).every(k=>stock[k]>=3);
        let desired=s.formId;
        if(s.formId==="v2"){if(available("assault_buster")&&s.evade>=3&&s.hp>=260)desired="assault_buster";else if(available("assault")&&s.hp>=160)desired="assault";else if(available("buster")&&s.hp<420)desired="buster";else if(available("cannon")&&e.evade<=2&&s.hp>=180)desired="cannon"}
        else if(s.hp<160&&s.formId!=="buster"&&available("buster"))desired="buster";
        else if(s.formId==="assault"&&available("assault_buster")&&s.evade>=6&&s.hp>=300)desired="assault_buster";
        else if(s.formId!=="v2"&&s.v2WingGuardActive===false&&s.hp<230&&s.formId!=="buster")desired="v2";
        lastChange[p]=turnKey;if(desired!==s.formId&&available(desired)&&spec(p,"v2_change_form",desired))metrics.transform++;
      }
      if(isG(s)&&s.formId!=="perfect"&&lastChange[p]!==turnKey){const u=s.gselfUnlockedPacks;let desired=s.formId;if(u.perfect&&s.hp>=250)desired="perfect";else if(u.reflector&&(!u.assault||e.formId==="bio"||e.evade>=3))desired="reflector";else if(u.assault&&s.hp>=200&&e.formId!=="bio"&&e.evade<=2)desired="assault";else if(!u.reflector)desired="space";else if(!u.tricky)desired="atmospheric";else if(!u.high_torque)desired="tricky";else if(u.reflector)desired="reflector";if(desired=== "reflector"&&u.assault&&!u.high_torque&&s.gselfReflectorStockDamage===0)desired=u.tricky?"tricky":"atmospheric";lastChange[p]=turnKey;if(desired!==s.formId&&u[desired]&&spec(p,"gself_change_pack",desired))metrics.transform++}
      if(isV(s)&&s.formId==="cannon"&&!s.v2CannonIgnoreReductionReady&&s.evade>=2&&e.formId==="bio")spec(p,"v2_cannon_ignore_reduction");
      if(isV(s)&&s.formId==="cannon"&&!s.v2CannonCannotEvadeReady&&s.evade>=6&&e.evade>=2)spec(p,"v2_cannon_cannot_evade");
      if(isG(s)&&s.formId==="perfect"&&!s.gselfPhotonSearcherReady&&s.evade>=6&&e.evade>=2)spec(p,"gself_photon_searcher");
      let reserve=isZ(s)?(policy==="crit"?(s.formId==="bio"?2:4):policy==="stock"?8:policy==="adaptive"?5:99):(isV(s)?7:5);
      if(isZ(s)&&s.formId==="bio"&&policy!=="ms")reserve=challenge&&e.unitId==="devil_gundam"&&e.hp<=300?4:reserve;
      if(!challenge&&isZ(s)&&policy==="ms")reserve=4;
      while(s.actionCount>0&&s.evade>reserve){const old=s.evade;r.spendEvadeForCritical(s);if(s.evade>=old)break;metrics.boost++;redraw();record(p+" 会心上昇")}
      const before=s.actionCount;flow.executeSlot();record(p+" "+s.lastSlotKey+" "+g.actLabel[1]);ctx.checkBattleEnd();if(s.actionCount<before||g.attacks.length)continue;
    }
    if(g.winner)break;
    if(isV(s)&&s.v2LastSlot4Ready&&s.evade>=3&&lastBoost[p]!==turnKey){lastBoost[p]=turnKey;if(spec(p,"v2_multiple_assault"))continue}
    if(isZ(s)&&s.formId==="wr"&&s.shieldCount>0&&s.evade<=2&&s.hp<=200&&policy!=="ms"){if(spec(p,"transform_ms"))metrics.transform++}
    flow.endTurn();record(p+"終了");ctx.checkBattleEnd();
  }
  return {seed,winner:g.winner||"limit",turn:g.turn,hp:{A:A.hp,B:B.hp},forms:{A:A.formId,B:B.formId},metrics,history};
  }finally{Math.random=originalRandom}
}

export function regressionZ(z,devil){
  const tests=[];function test(n,f){try{tests.push({name:n,pass:true,result:f()})}catch(e){tests.push({name:n,pass:false,error:String(e)})}}function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify(a)+" != "+JSON.stringify(b))}
  function hitAll(g){let n=0;while(g.attacks.length&&n++<100)g.qte.takeHit(0)}function roll(g,k){g.flow.executeSlot({forcedSlotKey:k})}function next(g){g.flow.endTurn();g.flow.endTurn()}
  test("confuse: activate, no damage or evade cost, unused expires",()=>{let g=createTestBattle(z,devil),{A,B}=g.states;roll(g,"slot5");next(g);roll(g,"slot5");hitAll(g);eq(B.confuseStock,5);g.flow.endTurn();eq([B.confuseStock,B.confuseHits,B.isConfusedTurn],[0,5,true]);roll(g,"slot1");let n=g.attacks.length;if(!n)throw Error("no attack");let ev=A.evade,hp=A.hp;g.qte.evadeAttack(0);hitAll(g);eq(A.evade,ev);eq(A.hp,hp);eq(B.confuseHits,5-n);g.flow.endTurn();eq([B.confuseHits,B.isConfusedTurn],[0,false]);return {n,damage:0,unusedExpired:true}});
  test("sure hit on first next-turn attack",()=>{let g=createTestBattle(z,devil),{A}=g.states;roll(g,"slot5");next(g);roll(g,"slot4");hitAll(g);next(g);roll(g,"slot6");eq(g.attacks[0].cannotEvade,true);hitAll(g);next(g);eq(r.getStateEffect(A,"z_bio_next_sure_hit")==null,true);return "200 cannotEvade true"});
  test("sure hit expires when next turn skipped",()=>{let g=createTestBattle(z,devil),{A}=g.states;roll(g,"slot5");next(g);roll(g,"slot4");hitAll(g);next(g);eq(r.getStateEffect(A,"z_bio_next_sure_hit").activeForTurn,true);next(g);eq(r.getStateEffect(A,"z_bio_next_sure_hit")==null,true);return true});
  return tests;
}
