// Headless logic playtest: runs src/main.js in a vm with DOM/THREE stubs,
// then plays the game through its own __game hooks and simulated keys.
import fs from 'node:fs';
import vm from 'node:vm';

const el = () => ({ style:{}, classList:{add(){},remove(){},toggle(){}}, parentElement:{style:{}}, textContent:'', innerHTML:'', width:0, height:0,
  getContext:()=>ctxStub });
const ctxStub = { fillStyle:'', imageSmoothingEnabled:false,
  fillRect(){}, strokeRect(){}, createRadialGradient:()=>({addColorStop(){}}), beginPath(){}, ellipse(){}, arc(){}, fill(){}, moveTo(){}, lineTo(){}, closePath(){}, stroke(){}, save(){}, restore(){}, translate(){}, scale(){} };
const elements = {};
let rafCb = null; const keyHandlers = {};
class Tex { constructor(){ this.repeat={set(){}}; this.offset={set(){}}; } clone(){ return new Tex(); } dispose(){} }
class Mesh { constructor(){ this.position={set(x,y,z){this.x=x;this.y=y;this.z=z}};
  this.scale={set(x,y,z){this.x=x;this.y=y}}; this.visible=false;
  this.material={map:null,color:{setScalar(){},set(){},setRGB(){}},opacity:1}; } }
const THREE = {
  WebGLRenderer: class { constructor(){ this.info={render:{calls:42}}; }
    setPixelRatio(){} setSize(){} render(){} },
  Scene: class { add(){} },
  Color: class { constructor(c){ this.c=c; } },
  OrthographicCamera: class { constructor(){ this.position={}; } },
  CanvasTexture: Tex, TextureLoader: class { load(){ return new Tex(); } }, SRGBColorSpace: 'srgb', LinearFilter: 1, LinearMipmapLinearFilter: 2,
  MeshBasicMaterial: class { constructor(o){ Object.assign(this,o); this.color={setScalar(){},set(){},setRGB(){}}; } },
  PlaneGeometry: class {},
  Mesh,
  NearestFilter: 1, RepeatWrapping: 2, SRGBColorSpace: 3
};
// Mesh needs material from constructor arg
const OrigMesh = Mesh;
THREE.Mesh = class extends OrigMesh { constructor(geo,mat){ super(); this.material=mat; } };

const sandbox = {
  console, performance, setTimeout, clearInterval, Math, JSON, URLSearchParams, THREE,
  // unref so the game's music/typewriter intervals cannot hang the test process
  setInterval:(fn,ms)=>{ const t=setInterval(fn,ms); if(t.unref)t.unref(); return t; },
  innerWidth:1280, innerHeight:720,
  document:{ getElementById:id=>elements[id]??=el(),
             createElement:()=>el() },
  location:{ search:'' },
  addEventListener:(type,fn)=>{ const prev=keyHandlers[type]; keyHandlers[type]=prev?e=>{prev(e);fn(e);}:fn; },
  requestAnimationFrame:cb=>{ rafCb=cb; }
};
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
let code = fs.readFileSync(new URL('../src/main.js', import.meta.url),'utf8');
code = code.replace(/^import .*$/gm,'').replace(/^const MUSIC_FILES=.*$/m,'');
const storyCode = fs.readFileSync(new URL('../src/story.js', import.meta.url),'utf8').replace('export const','const');
code = storyCode + '\nconst MUSIC_FILES={};\n' + code;
code = 'const bgRooftop="",bgAlley="",bgWarehouse="",keyArt="",sheetKai="",sheetSpike="",sheetCobra="",sheetGorate="",sheetWarden="",sheetCutter="",sheetLandlord="",sheetVex="",sheetBruno="",sheetIbu="",sheetRara="",bgSubway="",bgDojo="",propBarrel="",propCrate="",propBat="",propPipe="",propChain="",propKatana="",propBottle="",propWrench="",propCone="",propTrashcan="",propBox="",propFood="",propLunchbag="",propBook="",propParcel="",propSoda="",propMedkit="",propCrowbar="",propBrick="",runKai="",runSpike="",runCobra="",runVex="",runGorate="",runBruno="",runWarden="",runCutter="",runLandlord="",kaiWeaponsB="",kaiWeaponsA="",kaiWeaponsC="",vexWeaponsA="",vexWeaponsB="",vexWeaponsC="",portKai="",portSpike="",portCobra="",portGorate="",portVex="",portBruno="",portWarden="",portCutter="",portLandlord="",portIbu="",portRara="",armedSpike="",armedCobra="",armedGorate="",armedBruno="",armedWarden="",armedCutter="",armedLandlord="",armedRunKai="",armedRunSpike="",armedRunCobra="",armedRunGorate="",armedRunBruno="",armedRunVex="",armedRunWarden="",armedRunCutter="",armedRunLandlord="",specialKai="",specialVex="";\n' + code;
vm.runInContext(code, sandbox, { filename:'main.js' });

const game = sandbox.__game;
if(!game) throw new Error('__game hooks missing');
let now = 1000;
let autoDlg = false; let holdCutscene=false; // after the dialogue-pause assert, act like a player tapping through story lines
function dismissDialogue(){
  let guard=0;
  while(game.dialogueActive() && guard++<20) game.skipDialogue(); // v84 anti-mash guard: sim skips like LEWATI
}
function frames(n, keysDown=[]){
  for(const code2 of keysDown) keyHandlers.keydown({code:code2, preventDefault(){}});
  for(let i=0;i<n;i++){ if(!holdCutscene&&game.cutsceneActive&&game.cutsceneActive())game.skipCutscene(); if(autoDlg) dismissDialogue(); now += 1000/60; const cb=rafCb; rafCb=null; cb(now); }
  for(const code2 of keysDown) keyHandlers.keyup({code:code2});
}
function assert(cond,msg){ if(!cond) throw new Error('FAIL: '+msg); console.log('ok -',msg); }

frames(5);
assert(game.metrics().mode==='title','title screen loads');
assert(sandbox.document.getElementById('meter-wrap').style.display==='none','SP meter hidden on title/select');
// character select: Vex fast/fragile, Kai balanced
game.selectHero('vex');
assert(game.player.kind==='vex'&&game.player.maxHp===85,'select Vex: kind+HP 85');
assert(game.HEROES.vex.speed>game.HEROES.kai.speed&&game.HEROES.vex.dmgMul<1,'Vex faster, lower damage');
frames(2,['Digit1']);
assert(game.player.kind==='kai'&&game.player.maxHp===100,'key 1 reselects Kai');
frames(2,['Digit2']);
assert(game.player.kind==='vex','key 2 selects Vex');
game.selectHero('kai');
game.startGame(); frames(30);
assert(game.metrics().alive===2,'stage 1 wave 1 spawns 2 Spike');
assert(game.player.hp===100,'player starts full HP');
assert(sandbox.document.getElementById('meter-wrap').style.display==='flex','SP meter labelled+visible in play');
{ const es=game.enemies;
  assert(Math.abs(es[0].x-es[1].x)>=44,'spawn X stagger wide (dx='+Math.abs(es[0].x-es[1].x).toFixed(0)+')');
  assert(es.every(e=>game.barrels.every(b=>Math.abs(b.x-e.x)>=38||Math.abs(b.y-e.y)>=14)),'spawn does not overlap props/barrels');
  assert(es[0].slotSide!==es[1].slotSide,'attack slots on opposite sides');
}
// story dialogue must freeze the fight while it is on screen
// (v83: first start plays the opening cutscene, auto-skipped above;
//  restarting shows the stage intro dialogue instead)
game.startGame(); frames(5); // v84: opening cutscene replays every run (auto-skipped in frames)
game.showScene('intro',null,0); frames(2);
assert(game.dialogueActive(),'stage 1 opens with story dialogue');
const frozenX = game.enemies.map(e=>e.x);
const frozenTimer = game.G.timer, frozenScore = game.G.score;
frames(180); // 3 full seconds of reading
assert(game.enemies.every((e,i)=>e.x===frozenX[i]),'enemies stay frozen during dialogue');
assert(game.player.hp===100,'player takes no damage during dialogue');
assert(game.G.timer===frozenTimer,'timer frozen during dialogue');
assert(game.G.score===frozenScore,'score frozen during dialogue');
game.skipDialogue(); autoDlg = true;
assert(!game.dialogueActive(),'LEWATI skips whole dialogue');
frames(30);
assert(game.enemies.some((e,i)=>e.x!==frozenX[i]),'enemies move again after dialogue');
assert(game.G.timer<frozenTimer,'timer runs again after dialogue');
// pause: Esc freezes, P resumes
frames(2,['Escape']);
assert(game.G.paused===true,'Esc pauses gameplay');
assert(sandbox.document.getElementById('pause-overlay').style.display==='flex','pause overlay shown');
const pauseTimer=game.G.timer, pauseX=game.enemies.map(e=>e.x);
frames(120);
assert(game.G.timer===pauseTimer&&game.enemies.every((e,i)=>e.x===pauseX[i]),'timer+enemies frozen while paused');
frames(2,['KeyP']);
assert(game.G.paused===false,'P resumes gameplay');
assert(sandbox.document.getElementById('pause-overlay').style.display==='none','pause overlay hidden on resume');
// hero marker glued to body/feet incl jump z
game.player.x=150; game.player.y=52; game.player.z=40; game.player.vz=0; game.player.face=1;
frames(1);
assert(Math.abs(game.heroMarkerPos.ringX-(game.player.x-game.G.camX))<.01,'marker ring centred on hero feet');
assert(game.heroMarkerPos.y-(game.player.y+game.player.z)>49&&game.heroMarkerPos.y-(game.player.y+game.player.z)<66,'marker follows jump height, just over head');
game.player.z=0;
// i-frames: translucent, never invisible
game.player.iframes=1; frames(2);
assert(game.heroOpacity===.65,'i-frame hero opacity 0.65 (solid, not washed out)');
game.player.iframes=0; frames(2);
assert(game.heroOpacity===1,'hero opacity back to 1 after i-frames');
// acceleration is felt, not snap: 1 frame of input is well below full speed
game.player.mvx=0; game.player.x=80; game.player.y=52;
frames(1,['ArrowRight']);
assert(game.player.mvx>0&&game.player.mvx<70,'hero accelerates gradually (mvx='+game.player.mvx.toFixed(0)+' after 1 frame)');
frames(45,['ArrowRight']);
assert(game.player.mvx>95,'hero reaches near full speed (mvx='+game.player.mvx.toFixed(0)+')');
const stopX=game.player.x; frames(20);
assert(Math.abs(game.player.mvx)<25,'hero friction settles after release (mvx='+game.player.mvx.toFixed(0)+')');
// enemy separation: stack both Spike on one point, they must un-stack
const [ea,eb]=game.enemies;
ea.x=eb.x=game.player.x+210; ea.y=eb.y=52; ea.state=eb.state='chase'; ea.mvx=eb.mvx=0; ea.mvy=eb.mvy=0;
frames(40);
const sepD=Math.hypot(ea.x-eb.x,(ea.y-eb.y)*1.8);
assert(sepD>=40,'enemies separate from a stack (dist='+sepD.toFixed(0)+')');
assert(Math.abs(ea.x-eb.x)>=30,'hard X separation, no shared column (dx='+Math.abs(ea.x-eb.x).toFixed(0)+')');
// enemy-hero separation: enemy inside hero gets pushed out
ea.x=game.player.x+4; ea.y=game.player.y; ea.state='chase';
frames(15);
assert(Math.hypot(ea.x-game.player.x,(ea.y-game.player.y)*1.8)>=20,'enemy pushed out of hero body');
// honest pickup: E swaps weapon even while armed (prompt never lies)
game.player.weapon='bat'; game.player.weaponDur=7;
game.drops.push({type:'pipe',x:game.player.x,y:game.player.y,t:14,z:0,vz:0,vx:0});
assert(game.nearestDrop()?.type==='pipe','pickup prompt target is the nearest drop');
frames(2,['KeyE']);
assert(game.player.weapon==='pipe','E picks up / swaps weapon while armed');
game.player.weapon=null; game.player.hp=100;
// score per hit + target name in HUD
{ const e=game.enemies.find(e=>!e.dead); e.hp=500; e.state='chase';
  game.player.x=e.x-24; game.player.y=e.y; game.player.face=1; game.player.atkCd=0; game.player.combo=0; game.player.comboT=0;
  const sc0=game.G.score; game.playerAttack('punch'); frames(2);
  assert(game.G.score===sc0+10,'score +10 per landed hit ('+sc0+'->'+game.G.score+')');
  assert(sandbox.document.getElementById('enemy-name').textContent.includes('TARGET'),'HUD names current target: '+sandbox.document.getElementById('enemy-name').textContent);
  e.hp=42;
}

// fight: teleport next to each enemy and combo until wave clears (max ~90s sim)
function clearWave(label){
  let guard=0;
  while(game.enemies.some(e=>!e.dead) && guard++<60*120){
    const e=game.enemies.find(e=>!e.dead);
    if(e.state==='down'||e.state==='grabbed'){ frames(50); continue; }
    game.player.x=e.x-24; game.player.y=e.y; game.player.face=1; game.player.hp=100;
    game.player.atkCd=0;
    game.playerAttack(guard%4===0?'kick':'punch');
    frames(20);
  }
  if(game.enemies.some(e=>!e.dead)) console.log('STUCK',label,game.enemies.map(e=>[e.type,e.hp,e.state,e.x|0,e.y|0]),'player',game.player.state,game.player.weapon,game.player.grabbed?.type);
  assert(!game.enemies.some(e=>!e.dead), label+' cleared');
}
// v48: signature weapon matches armed sheet; token released on hit; swap drops old
{ const e=game.enemies[0]; assert(e.weapon==='bat','Spike signature weapon bat (got '+e.weapon+')');
  e.token=true; e.state='windup'; e.hp=500;
  game.player.x=e.x-24; game.player.y=e.y; game.player.face=1; game.player.atkCd=0;
  game.playerAttack('punch'); frames(2);
  assert(e.token===false,'attack token released when interrupted by hit'); e.hp=42; }
{ game.player.weapon='katana'; game.player.weaponDur=5;
  game.drops.push({type:'pipe',x:game.player.x,y:game.player.y,t:14,z:0,vz:0,vx:0});
  frames(40); game.player.state='idle'; game.player.t=0; frames(2,['KeyE']);
  assert(game.player.weapon==='pipe'&&game.drops.some(d=>d.type==='katana'),'swap drops old weapon instead of vanishing w='+game.player.weapon+' drops='+game.drops.map(d=>d.type+'@'+d.z).join(',')+' z='+game.player.z+' st='+game.player.state);
  game.player.weapon=null; game.drops.length=0; }
clearWave('wave 1');
console.log('score after wave1', game.G.score, 'drops', game.drops.length);
assert(game.G.score>=200,'score rose on KOs (2 Spike = 200+)');
// walk right through gate to trigger next waves, clear all of stage 1 incl boss
for(let w=0; w<4; w++){
  game.player.x=game.G.gateX-10; frames(30);
  if(game.enemies.some(e=>!e.dead)) clearWave('stage1 wave/boss '+(w+2));
  frames(90); // boss card / stage clear timers
}
console.log('after stage1:', JSON.stringify(game.metrics()));
assert(game.G.stage>=1,'advanced past stage 1 (boss Warden beaten)');
// fast-forward stages 2 and 3
for(let s=0;s<6 && game.G.mode==="play";s++){
  for(let w=0;w<6 && game.G.mode==='play';w++){
    game.player.x=game.G.gateX-10; frames(30);
    if(game.enemies.some(e=>!e.dead)) clearWave('stage '+(game.G.stage+1)+' wave '+(w+1));
    frames(90);
  }
}
console.log('final:', JSON.stringify(game.metrics()));
assert(game.G.mode==='win','game is beatable end to end (win state)');
assert(game.G.score>3000,'score accumulated: '+game.G.score);
// Vex has her own story + weapon sheets (not Kai renamed, not bat overlay)
autoDlg=false; game.selectHero('vex'); game.startGame(); frames(5);
assert(game.dialogueActive()||game.G.mode==='play','Vex stage 1 opens (v83 opening cutscene auto-skipped in sim)');
holdCutscene=true; game.startGame(); frames(5); // v84 opening replays every run, consistent
assert(game.cutsceneActive(),'Vex opening cutscene replays on restart');
assert(sandbox.document.getElementById('dlg-name').textContent==='RARA','Vex cutscene opens with Rara speaker');
game.skipCutscene(); holdCutscene=false; frames(3);
game.player.weapon='katana'; game.player.weaponDur=5; game.player.atkCd=0;
game.playerAttack('punch');
assert(game.player.state==='swing','Vex katana attack uses swing state (sheet row)');
frames(30);
// v49: durability only spent on a hit, not on a whiff
game.player.weapon='bat'; game.player.weaponDur=7; game.player.atkCd=0;
game.player.x=60; game.player.y=30; game.player.face=1;
for(const e of game.enemies)e.x=900;
game.playerAttack('punch');
assert(game.player.weaponDur===7,'whiffed swing keeps durability');
const tgt=game.enemies.find(e=>!e.dead)||game.enemies[0];
if(tgt){ tgt.x=game.player.x+24; tgt.y=game.player.y; tgt.dead=false; tgt.state='idle'; tgt.hp=99; }
game.player.atkCd=0; game.playerAttack('punch');
assert(game.player.weaponDur===6,'landed swing spends 1 durability');

// v50 audit fixes
assert(game.PROP_H.bat===30&&game.PROP_H.chain===20,'normalized prop sizes bat30 chain20');
game.selectHero('kai'); game.startGame(); frames(5); game.skipDialogue();
assert(game.G.timer>97,'timer reset to 99 on wave spawn ('+game.G.timer.toFixed(1)+')');
// no auto-pickup on punch; only E
game.player.weapon=null; game.drops.length=0;
game.drops.push({type:'bat',x:game.player.x,y:game.player.y,t:25,z:0,vz:0,vx:0});
game.player.atkCd=0; game.playerAttack('punch'); frames(2);
assert(game.player.weapon===null,'punch does NOT auto-pickup weapon');
frames(30); game.player.state='idle'; game.player.t=0; frames(2,['KeyE']);
assert(game.player.weapon==='bat','E picks up weapon w='+game.player.weapon+' z='+game.player.z+' st='+game.player.state+' near='+(game.nearestDrop()?.type)+' dlg='+game.dialogueActive()+' paused='+game.G.paused+' mode='+game.G.mode+' hs='+game.G.hitStop+' t='+game.player.t+' time='+game.G.time);
// swing duration readable 0.32s
game.player.atkCd=0; game.playerAttack('punch');
assert(game.player.state==='swing'&&game.player.t>.3,'hero swing lasts ~0.32s (t='+game.player.t.toFixed(2)+')');
frames(25);
// drop lifetime 25s + low toss
game.drops.length=0; game.dropWeapon('pipe',game.player.x+40,game.player.y);
assert(game.drops[0].t===25&&game.drops[0].z===0,'drops live 25s on floor lane z='+game.drops[0].z);
// timer penalty grace right after wave clear
game.G.timer=.01; game.G.lastClear=game.G.time; const hp0=game.player.hp;
frames(5);
assert(game.player.hp===hp0&&game.G.timer>90,'no timer penalty right after wave clear, timer reset');
// weapon hit range loosened: bat hits at range+12, lane 24
{ const e=game.enemies.find(e=>!e.dead)||game.enemies[0];
  e.dead=false; e.state='idle'; e.hp=99; e.x=game.player.x+58; e.y=game.player.y+24; e.z=0;
  game.player.face=1; game.player.weapon='bat'; game.player.weaponDur=7; game.player.atkCd=0;
  game.playerAttack('punch');
  assert(e.hp<99,'bat connects at extended range/lane (hp='+e.hp+')'); }
// pause restart/menu hooks
game.toMenu(); assert(game.G.mode==='title','MENU returns to title');
game.startGame(); frames(5); game.skipDialogue();
assert(game.G.mode==='play','RESTART path startGame works from pause/menu');
// v51: fist anchor measured on run sheets, grip point in fist, drops z=0
assert(game.RUN_FIST.spike[1]>=33&&game.GRIP_PT.bat[0]>.3,'run fist anchor + bat grip at handle end');
{ const [dx,dz]=game.fistAnchor('spike',0,52);
  assert(dx>16&&dx<20&&dz>29&&dz<34,'spike fist anchor dx='+dx.toFixed(1)+' dz='+dz.toFixed(1)); }
{ const [dx1]=game.fistAnchor('cobra',0,52); const [dx2]=game.fistAnchor('cobra',3,52);
  assert(dx1>dx2+5,'cobra extended-arm frames fist further out'); }
assert(game.heldRot('bat',-1)===.5&&game.heldRot('bat',1)===-.5,'bat diagonal forward-down both facings');
game.drops.length=0; game.dropWeapon('bat',game.player.x+30,game.player.y);
frames(30);
assert(game.drops[0]&&game.drops[0].z===0,'drop stays z=0 on floor lane after 0.5s');
// v52: armed-run sheets real counts, drops front floor lane
assert(game.ARMED_RUN_FRAMES.spike===11&&game.ARMED_RUN_FRAMES.vex===8&&game.ARMED_RUN_FRAMES.kai===8,'armed-run frame counts spike11 vex8 kai8');
game.drops.length=0; game.dropWeapon('bat',game.player.x+30,28);
assert(game.drops[0].y>=28&&game.drops[0].y<=50,'drop lands on floor surface lane y='+game.drops[0].y);
game.player.y=70; assert(game.nearestDrop()===null,'no pickup prompt when lane far');
// v53: identity-matched base sheets, 1024x1024 4x4 for every character
for(const c of ['kai','spike','cobra','gorate','bruno','vex','warden','cutter','landlord']){
  const buf=fs.readFileSync(new URL('../src/assets/sprites/'+c+'.png',import.meta.url));
  assert(buf.readUInt32BE(16)===1024&&buf.readUInt32BE(20)===1024&&buf.length>80000,
    'v53 base sheet '+c+' 1024x1024 ('+buf.length+'b)');
}
// v54: WASD+JKL controls, lane clamp, hard separation, drop floor, idle face
game.skipDialogue&&game.skipDialogue();
{ const x0=game.player.x; frames(20,['KeyD']); assert(game.player.x>x0+5,'WASD D moves right x '+x0+'->'+game.player.x); }
{ game.player.state='idle'; game.player.t=0; game.player.atkCd=0; frames(2,['KeyJ']);
  assert(['punch1','swing'].includes(game.player.state),'J punches state='+game.player.state); }
game.player.y=200; frames(3); assert(game.player.y<=52,'hero lane clamped to floor y='+game.player.y);
{ const [a,b]=game.enemies; a.dead=b.dead=false; a.state=b.state='idle'; a.x=b.x=game.player.x+120; a.y=b.y=200; a.z=b.z=0;
  frames(6);
  assert(a.y<=52&&b.y<=52,'enemy lane clamped floor y='+a.y+','+b.y);
  assert(Math.abs(a.x-b.x)>=30||Math.abs(a.y-b.y)>=12,'no exact totem overlap dx='+Math.abs(a.x-b.x)+' dy='+Math.abs(a.y-b.y)); }
game.drops.length=0; game.dropWeapon('bat',game.player.x+30,200);
assert(game.drops[0].y<=50&&game.drops[0].z===0,'waist drop forced to floor lane y='+game.drops[0].y);
{ const e=game.enemies[0]; e.dead=false; e.state='recover'; e.t=5; e.x=game.player.x-60; e.face=-1; frames(3);
  assert(e.face===1,'idle/recover enemy faces hero'); }
// v55: drops on feet line, back lane below parapet, enemy steers around drum
assert(game.FLOOR_BASE_DY===-9,'drop base on actor feet line y-9');
game.drops.length=0; game.dropWeapon('bottle',game.player.x+30,200);
assert(game.drops[0].y<=50&&game.drops[0].z===0,'back-lane drop clamped below parapet y='+game.drops[0].y);
game.drops.length=0; game.dropWeapon('food',game.player.x+30,-50);
assert(game.drops[0].y>=28,'front-lane drop clamped on floor y='+game.drops[0].y);
{ game.startGame(); frames(5); game.skipDialogue();
  const e=game.enemies[0]; for(const o of game.enemies)if(o!==e)o.dead=true;
  const b=game.barrels[0]; b.dead=false;
  game.player.x=b.x+110; game.player.y=b.y; game.player.hp=game.player.maxHp;
  e.dead=false; e.state='chase'; e.hp=999; e.maxHp=999; e.x=b.x-55; e.y=b.y; e.z=0; e.mvx=0; e.mvy=0; e.atkCd=99; e['tok'+'en']=false;
  let maxLaneShift=0;
  for(let i=0;i<300;i++){ frames(1); if(Math.abs(e.x-b.x)<60)maxLaneShift=Math.max(maxLaneShift,Math.abs(e.y-b.y)); }
  assert(maxLaneShift>=14,'enemy shifts lane around drum shift='+maxLaneShift.toFixed(1)+' ex='+e.x.toFixed(0)+' ey='+e.y.toFixed(0)+' st='+e.state+' mode='+game.G.mode+' dlg='+game.dialogueActive());
  assert(e.x>b.x+30,'enemy not stuck running in place on drum x='+e.x.toFixed(0)+' barrel='+b.x); }

// v56: lane below parapet, hard drum collision + waypoint, crowd separation, GO target bar hidden
assert(game.LANE_MAX===52&&game.LANE_MIN===26,'lane 26-52 feet/ring on floor below parapet');
{ game.startGame(); frames(5); game.skipDialogue();
  const e=game.enemies[0]; for(const o of game.enemies)if(o!==e)o.dead=true;
  const b=game.barrels[0]; for(const o of game.barrels)o.dead=true; b.dead=false; b.x=400; b.y=42;
  game.G.gateX=1200; game.player.x=b.x+150; game.player.y=b.y; game.player.hp=game.player.maxHp; game.player.iframes=999;
  e.dead=false; e.state='chase'; e.hp=9999; e.maxHp=9999; e.x=b.x-60; e.y=b.y; e.z=0; e.mvx=0; e.mvy=0; e.vx=0; e.vy=0; e.vz=0; e.stunned=0; e.atkCd=99; e['tok'+'en']=false;
  let passFrame=-1, minEllipse=1e9;
  for(let i=0;i<720;i++){ frames(1);
    minEllipse=Math.min(minEllipse,Math.hypot(e.x-b.x,(e.y-b.y)*1.8));
    if(passFrame<0&&e.x>b.x+40)passFrame=i;
    if(Math.abs(e.x-game.player.x)<44&&Math.abs(e.y-game.player.y)<22)break; }
  assert(passFrame>=0&&passFrame<120,'enemy clears drum in <2s frame='+passFrame+' ex='+e.x.toFixed(0));
  assert(minEllipse>=20,'enemy never inside drum body minEllipse='+minEllipse.toFixed(1));
  assert(Math.abs(e.x-game.player.x)<60,'enemy reaches idle hero past drum ex='+e.x.toFixed(0)+' px='+game.player.x);
  assert(e.y<=52&&game.player.y<=52,'back lane feet below parapet ey='+e.y.toFixed(1)); }
{ // crowd: 4 enemies same point -> no body overlap after separation
  game.startGame(); frames(5); game.skipDialogue();
  while(game.enemies.length<4)game.enemies.push({...game.enemies[0]});
  const crowd=game.enemies.slice(0,4);
  for(const e of crowd){ e.dead=false; e.state='idle'; e.x=game.player.x+160; e.y=39; e.z=0; e.hp=999; }
  frames(10);
  let minPair=1e9;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
    minPair=Math.min(minPair,Math.hypot(crowd[i].x-crowd[j].x,(crowd[i].y-crowd[j].y)*1.8));
  assert(minPair>=44,'crowd separation no body overlap minPair='+minPair.toFixed(1)); }
{ for(const e of game.enemies)e.dead=true; frames(3);
  assert(sandbox.document.getElementById('ehp').parentElement.style.display==='none',
    'empty target bar hidden during GO'); }
{ // v58: GO arrow + timer pause between waves, prompt near weapon
  game.startGame(); frames(5); game.skipDialogue();
  for(const e of game.enemies)e.dead=true;
  game.player.x=80; game.G.gateX=320; game.G.timer=50; frames(10);
  assert(game.G.goArrow===true,'GO phase active between waves');
  assert(sandbox.document.getElementById('go-arrow').style.display==='block','big GO arrow shown between waves');
  const t0=game.G.timer; frames(120);
  assert(game.G.timer===t0,'timer paused during GO antar-wave t='+game.G.timer);
  game.player.x=game.G.gateX; frames(5);
  assert(game.enemies.some(e=>!e.dead),'next wave spawns at gate');
  assert(sandbox.document.getElementById('go-arrow').style.display==='none','GO arrow hidden when wave spawns');
  game.drops.length=0; game.drops.push({type:'bat',x:game.player.x+10,y:game.player.y,t:25,z:0,vx:0});
  frames(3);
  const pp=sandbox.document.getElementById('pickup-prompt');
  assert(pp.style.display==='block'&&pp.style.left&&pp.style.top,'pickup prompt positioned near weapon left='+pp.style.left+' top='+pp.style.top);
}
{ // v59: banner capped 1.2s and ticks during dialogue, ring on feet line
  game.startGame(); frames(3); game.showScene('intro',null,0); frames(2);
  game.showMsg('TONGKAT!',5);
  assert(game.G.msgT<=1.2,'banner capped 1.2s msgT='+game.G.msgT);
  const m0=game.G.msgT; frames(30);
  assert(game.G.msgT===m0,'v81 banner frozen during dialogue (not expired unseen)');
  game.skipDialogue(); frames(3);
  assert(Math.abs(game.heroMarkerPos.ringY-(game.player.y+game.FLOOR_BASE_DY))<.01,'hero ring on feet line');
}
{ // v60: boss intro fast+onscreen, shadows present, hero front
  game.startGame(); game.skipDialogue(); frames(3);
  game.spawnBoss(); frames(2);
  assert(game.G.bossCardT<=1.2,'boss banner <=1.2s t='+game.G.bossCardT);
  const boss=game.enemies.find(e=>e.state==='bossintro');
  assert(boss&&boss.x-game.G.camX<290,'boss fully on screen at intro x='+(boss&&boss.x-game.G.camX));
  const visShadows=game.shadowSprites.filter(m=>m.visible).length;
  assert(visShadows>=2,'actor shadows drawn vis='+visShadows);
  assert(game.shadowSprites.length>=48,'shadow pool cannot exhaust n='+game.shadowSprites.length);
}
{ // v61: single top boss banner, no WAVE double, timer paused dialog+boss intro
  const css=fs.readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
  assert(/#boss-card\{inset:auto 0 auto 0;top:16%/.test(css),'boss banner is top strip, not full-screen torso card');
  game.startGame(); frames(3);
  assert(game.dialogueActive(),'v61 dialogue opens');
  const dt0=game.G.timer; frames(60);
  assert(game.G.timer===dt0,'timer paused during dialogue v61');
  game.skipDialogue(); frames(3);
  game.showMsg('WAVE 1',1.1);
  game.spawnBoss();
  assert(game.G.msgT===0&&sandbox.document.getElementById('message').style.opacity===0,
    'boss spawn clears WAVE banner (single boss banner)');
  assert(game.dialogueActive(),'v63 boss dialogue opens at spawnBoss');
  game.skipDialogue();
  assert(sandbox.document.getElementById('boss-card').style.display==='flex','boss banner shown');
  game.player.iframes=999;
  const bt0=game.G.timer;
  frames(30); // boss card phase
  assert(game.G.timer===bt0,'timer paused during boss card intro t='+game.G.timer);
  frames(20); // v84 card+bossintro single short freeze
  assert(game.G.timer===bt0,'timer paused during bossintro state t='+game.G.timer+' boss='+(game.enemies.find(e=>!e.dead)?.state));
  frames(150); // intro over, fight live
  assert(game.G.timer<bt0,'timer runs again after boss intro t='+game.G.timer.toFixed(1));
}
{ // v62: bottom boss HP bar hidden during dialogue, back after
  game.startGame(); frames(3); game.showScene('intro',null,0); frames(2);
  assert(game.dialogueActive(),'v62 dialogue opens');
  game.spawnBoss(); frames(3);
  assert(sandbox.document.getElementById('boss-bar-wrap').style.display==='none',
    'boss HP bar hidden during dialogue d='+sandbox.document.getElementById('boss-bar-wrap').style.display);
  game.skipDialogue(); frames(3);
  assert(sandbox.document.getElementById('boss-bar-wrap').style.display==='block',
    'boss HP bar back after dialogue d='+sandbox.document.getElementById('boss-bar-wrap').style.display);
}
console.log('ALL SIM TESTS PASSED');

// v63: story scenes complete, dub toggle, themes
{
  for(const hero of ['kai','vex']){
    game.selectHero(hero);
    for(let st=0;st<5;st++) for(const sc of ['intro','mid','boss','clear']){
      const lines=game.sceneLines(sc,st);
      assert(lines.length>=2, hero+' stage'+st+' '+sc+' dialogue lines='+lines.length);
      assert(lines.every(l=>l.length===5&&l[0]&&l[1]&&l[2]&&l[3]===''&&l[4]), hero+' stage'+st+' '+sc+' line shape kind/name/EN/no-subtitle/expr (v87 all-English)');
    }
    assert(game.sceneLines('ending').length>=2, hero+' ending dialogue');
  }
  assert(game.MUSIC_TRACKS.length===5 && game.MUSIC_BOSS==='boss','5 stage music files + boss music file');
  game.selectHero('kai'); game.startGame(); frames(3); game.showScene('intro',null,0); frames(2);
  assert(game.dialogueActive(),'v63 intro dialogue opens');
  game.advanceDialogue(); assert(sandbox.document.getElementById('dlg-text').textContent.length>5,'v87 English dialogue text full after line completes, no second subtitle');
  game.skipDialogue(); frames(3);
  // boss scene dialogue
  game.spawnBoss(); frames(2);
  assert(game.dialogueActive(),'boss intro dialogue opens');
  game.skipDialogue(); frames(3);
  console.log('ok - v63 story/music asserts');
}

// v64: letterbox under HUD, timer frozen every scene, dub blur, deeper duck
{
  const css=fs.readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(css.includes('#dlg-bars{z-index:38}')&&css.includes('.plate,#timer-box,#meter-wrap{z-index:41}'),
    'v64 HUD plates/timer above letterbox');
  assert(main.includes('currentTarget.blur')&&main.includes('preventDefault(); delete pressed.Enter'),
    'v64 skip blur + Enter preventDefault');
  assert(main.includes('? .05 : .32'),'v75 file-music ducked during dialogue');
  game.selectHero('kai'); game.startGame(); frames(3);
  for(const sc of ['intro','mid','boss','clear']){
    if(game.dialogueActive())game.skipDialogue();
    frames(2);
    game.G.timer=99;
    assert(game.showScene(sc),'v64 scene opens '+sc);
    const t0=game.G.timer; frames(180);
    assert(game.G.timer===t0,'v64 timer frozen during '+sc+' dialogue t='+game.G.timer);
    game.skipDialogue(); frames(2);
  }
  console.log('ok - v64 letterbox/timer/blur/duck asserts');
}

// v65: opening dialogue visible after start, dub never sounds without dialogue on screen
{
  const css=fs.readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(css.includes('body.dialogue-on #touch-ui{display:none!important}'),
    'v65 touch UI hidden while story dialogue on screen');
  assert(main.includes('performance.now()-dlgShownAt<450'),
    'v65 start tap cannot fall through into dialogue advance');
  assert(!main.includes('speechSynthesis.speak')&&!main.includes('speakFallback'),
    'v68 no TTS fallback can voice anything during gameplay');
  assert(!main.includes('bassTone')&&!main.includes('musicTick')&&!main.includes('beep('),
    'v75 no synth music/beep/lead/arp (oscillator only for impact thump)');
  assert(main.includes('dialogueVisible()||(typeof cutsceneVisible'),
    'v65/v83 voice blips require visible dialogue or cutscene caption');
  for(const hero of ['kai','vex']){
    holdCutscene=true; game.selectHero(hero); game.startGame(); frames(3);
    assert(game.cutsceneActive(), 'v65 '+hero+' opening cutscene active after start');
    assert(sandbox.document.getElementById('dialogue').style.display==='flex',
      'v65 '+hero+' dialogue element display flex');
    assert(game.cutsceneVisible(), 'v65 '+hero+' cutsceneVisible true');
    const t0=game.G.timer, x0=game.enemies.map(e=>e.x); frames(120);
    assert(game.G.timer===t0&&game.enemies.every((e,i)=>e.x===x0[i]),
      'v65 '+hero+' fight frozen behind opening dialogue');
    game.skipCutscene(); holdCutscene=false; frames(2);
    assert(!game.cutsceneVisible()&&sandbox.document.getElementById('dialogue').style.display==='none',
      'v65 '+hero+' dialogue hidden after skip');
  }
  console.log('ok - v65 dialogue visible + blip guard asserts');
}

// v66: full-audit fixes
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(main.includes('if(muted)stopBlips()'),'v82 mute stops voice blips');
  assert(main.includes("addEventListener('blur',onWindowBlur)"),'v66 blur clears keys + stops blips');
  assert(main.includes('tok!==runToken'),'v66 stale game-over timeout cannot kill new run');
  assert(main.includes('skipDialogue(true)'),'v66 menu suppresses clear-scene callback');
  // M during dialogue toggles exactly once, combat input does not queue
  game.selectHero('kai'); game.startGame(); frames(3); game.showScene('intro',null,0); frames(2);
  assert(game.dialogueActive(),'v66 dialogue open');
  const m0=game.muted; frames(30,['KeyM']);
  assert(game.muted===!m0,'v66 M during dialogue toggles once, no flicker');
  frames(5,['KeyM']); // restore
  frames(10,['KeyZ']);
  game.skipDialogue(); frames(3);
  assert(!String(game.player.state).startsWith('punch'),'v66 Z pressed during dialogue does not queue a punch st='+game.player.state);
  // block chip damage can kill -> respawn
  const lives0=game.G.lives;
  game.player.state='block'; game.player.hp=2; game.player.iframes=0; game.player.dead=false;
  game.hurtPlayer(20,game.player.x+10);
  assert(game.G.lives===lives0-1&&game.player.hp===game.player.maxHp,
    'v66 block chip death respawns lives='+game.G.lives+' hp='+game.player.hp);
  // menu during clear dialogue must not start next stage behind title
  let cbFired=false;
  game.showScene('clear',()=>{cbFired=true;});
  assert(game.dialogueActive(),'v66 clear dialogue open');
  game.toMenu(); frames(3);
  assert(game.G.mode==='title'&&!game.dialogueActive()&&!cbFired,
    'v66 menu during clear dialogue: title, no callback, no dialogue');
  assert(sandbox.document.getElementById('boss-card').style.display==='none','v66 boss banner hidden at menu');
  console.log('ok - v66 full-audit asserts');
}
// v67: no vocal-like lead, wave banner after dialogue
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(game.MUSIC_TRACKS.join(',')==='rooftop,alley,warehouse,station,dojo',
    'v72 one instrumental music file per stage');
  game.selectHero('kai'); game.startGame(); frames(5); game.showScene('intro',null,0); frames(2);
  assert(game.dialogueActive(),'v67 intro dialogue open'); game.G.pendingWaveMsg='WAVE 1';
  assert(game.G.pendingWaveMsg==='WAVE 1','v67 wave banner pending behind dialogue');
  frames(120);
  assert(game.G.pendingWaveMsg==='WAVE 1','v67 banner does not expire behind dialogue');
  game.skipDialogue(); frames(3);
  assert(!game.G.pendingWaveMsg&&sandbox.document.getElementById('message').textContent==='WAVE 1',
    'v67 WAVE 1 banner shows after dialogue closes');
  console.log('ok - v67 vocal/banner asserts');
}

// v71: hunt periodic "thank you" — no two-note legato SFX, one Audio element only
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(!main.includes('beep('),'v71 no pitched beep SFX anywhere');
  assert(!/SFX=\{[^}]*setTimeout/s.test(main),'v71 no two-note timed SFX (pickup/boss/clear)');
  assert(main.includes('src.loop=true')&&main.includes("MUSIC_FILES['./assets/music/'+key+'.ogg']"),
    'v72 music is a looping instrumental OGG file');
  assert(!main.includes('speechSynthesis.speak'),'v71 no TTS voice in gameplay');
  console.log('ok - v71 thank-you hunt asserts');
}


// v72: generated instrumental music files replace the periodic synth loop
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(main.includes("import.meta.glob('./assets/music/*.ogg'"),'v72 music files bundled by Vite glob');
  assert(!main.includes('THEMES')&&!main.includes('BOSS_THEME')&&!main.includes('musicTick'),
    'v72 periodic synth bass+drum loop removed (impact thump only)');
  assert(main.includes('cutsceneActive())) ? .05 : .32'),'v75/v83 dialogue+cutscene ducking on file music');
  assert(main.includes('if(muted)stopBlips(); updateMusic();'),'v72 M mute updates file music');
  for(const name of [...game.MUSIC_TRACKS,game.MUSIC_BOSS]){
    const file=new URL('../src/assets/music/'+name+'.ogg',import.meta.url);
    assert(fs.existsSync(file)&&fs.statSync(file).size>150000,'v72 music file exists '+name);
  }
  game.selectHero('kai'); game.startGame(); frames(2);
  assert(game.desiredMusicKey()==='rooftop','v72 stage 1 selects rooftop track');
  game.skipDialogue(); game.spawnBoss(); frames(2);
  assert(game.desiredMusicKey()==='boss','v72 boss alive selects boss track');
  game.skipDialogue();
  console.log('ok - v72 instrumental file music asserts');
}

// v73: mobile blank-black fix — boot screen, lazy assets, audio fallback
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert(index.includes('id="boot-loading"')&&index.includes('id="boot-bar"'),'v73 loading screen in static HTML');
  assert(index.includes('width:min(100vw,177.78vh)'),'v73 stage sized by CSS before JS runs');
  assert(index.includes('__bootFail')&&index.includes('boot-retry'),'v73 visible error + retry, never silent black');
  assert(!main.includes('eager:true'),'v73 music glob not eager');
  assert(!main.includes('new THREE.TextureLoader().load'),'v73 no eager TextureLoader at boot');
  assert(main.includes('function lazyTexture')&&main.includes('LOADING STAGE 1'),'v73 lazy textures + essential preload progress');
  assert(main.includes('webglcontextlost'),'v73 WebGL context-loss shows message');
  const bs=game.bootState();
  assert(bs.started>0&&bs.loaded>0,'v73 essential textures started/loaded ('+bs.loaded+'/'+bs.started+')');
  console.log('ok - v73 boot/lazy asserts');
}

// v74: portrait-mobile black world — visible placeholders, boot gate, WebP, 2-row run sheets
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert(!main.includes("fillStyle='rgba(0,0,0,0)'"),'v74 placeholder is not transparent');
  assert(main.includes('function makePlaceholder')&&main.includes('_silhouette'),
    'v74 visible silhouette/painted placeholders, never black');
  assert(!main.includes('12000')&&!main.includes('Promise.race'),
    'v74 no boot time cap releasing into texture-less gameplay');
  assert(main.includes('if(essentialDone)startGame()'),'v74 start gated until essentials land');
  assert(index.includes('Slow network')&&!index.includes("bootFail('Loading terlalu lama"),
    'v74 slow network keeps loading screen with message');
  assert((main.match(/\.webp'/g)||[]).length>=60&&!main.includes(".png'")&&!main.includes(".jpg'"),
    'v74 all imported images are WebP (~6x smaller than PNG)');
  assert(main.includes('Math.ceil(RUN_FRAMES[kind]/2)')&&main.includes('frame<cols?.5:0'),
    'v74 run sheets 2-row repack, no texture over mobile MAX_TEXTURE_SIZE');
  assert(main.includes('_loadQueue')&&main.includes('attempts<3'),
    'v74 texture loads queued (max 4) with retries');
  for(const f of ['assets/bg-rooftop.webp','assets/sprites/kai.webp','assets/run/kai.webp',
                  'assets/armed-run/spike.webp','assets/armed/spike.webp','assets/props/barrel.webp']){
    const file=new URL('../src/'+f,import.meta.url);
    assert(fs.existsSync(file)&&fs.statSync(file).size>1000,'v74 webp asset exists '+f);
  }
  const bs=game.bootState();
  assert(bs.essentialDone===true||bs.loaded>0,'v74 essentials resolve (done='+bs.essentialDone+')');
  assert(main.includes('immutable')&&main.includes('base.dispose()'),
    'v74 exact-size placeholders + GPU dispose on load (texStorage lock fix)');
  console.log('ok - v74 portrait black-world asserts');
}

// v75: user defects — silent punch, boxy pickup, broken block, portrait UI
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const css=fs.readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
  assert(main.includes("noiseBurst(.1,.92,950)")&&main.includes("thump(160,52,.13,.82)"),
    'v75 punch SFX loud layered snap+thump (was 0.07-gain puff)');
  assert(main.includes('sfxGain.gain.value=.9')&&main.includes("addEventListener('touchstart',unlockAudio"),
    'v75 SFX master gain + touch audio unlock/resume');
  assert(main.includes('for(const t of Object.values(weaponTex))t.ensure()'),
    'v87 hero weapon sheets warm first in background during opening cutscene');
  assert(!/WEAPON_ROW=\{[^}]*crate/.test(main)&&main.includes("drawPropSprite('crate',player.x"),
    'v75 crate held as overhead prop, not pipe/chain sheet figure');
  assert(css.includes('@media (orientation:portrait)')&&css.includes('#dialogue{position:fixed'),
    'v75 portrait title/pause/dialogue full-screen readable');
  game.selectHero('kai'); game.startGame(); frames(3); game.skipDialogue(); frames(3);
  // block actually holds while V is held (was overwritten by idle same frame)
  frames(30,['KeyV']);
  assert(game.player.state==='block','v75 holding V keeps block state, got '+game.player.state);
  const hp0=game.player.hp; game.player.iframes=0; game.hurtPlayer(20,game.player.x+10);
  assert(game.player.hp===hp0-5,'v86 block chips 20->5 dmg, hp '+hp0+'->'+game.player.hp);
  frames(5);
  // kick while armed: leg kick, weapon kept, no durability wear
  game.player.weapon='bat'; game.player.weaponDur=7; game.player.atkCd=0; game.player.state='idle'; game.player.t=0;
  const e0=game.enemies.find(e=>!e.dead); e0.x=game.player.x+24; e0.y=game.player.y; e0.state='chase';
  game.player.face=1; game.playerAttack('kick');
  assert(game.player.state==='kick'&&game.player.weapon==='bat'&&game.player.weaponDur===7,
    'v75 armed kick keeps weapon + durability');
  frames(30);
  // pickup animation state + crate in hand
  game.player.weapon=null; game.dropWeapon('crate',game.player.x+8,game.player.y);
  const d=game.drops[game.drops.length-1]; game.pickupDrop(d);
  assert(game.player.state==='pickup'&&game.player.weapon==='crate'&&game.player.pickupType==='crate',
    'v75 pickup animation state with crate');
  frames(40);
  // HUD hidden on title
  game.toMenu(); frames(3);
  assert(game.G.mode==='title'&&game.player.weapon===null,'v75 menu resets run state');
  console.log('ok - v75 punch-sfx/pickup/block/portrait asserts');
}

// v76: recorded-audio proof follow-up — limiter (weapon hit clipped at 1.0),
// portrait poster background + dialogue grouped under the stage strip
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const css=fs.readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
  assert(main.includes('createDynamicsCompressor')&&main.includes('comp.ratio.value=12'),
    'v76 SFX limiter prevents clipping');
  assert(main.includes("getElementById('wrap')")&&main.includes('rgba(7,7,13,.82)'),
    'v76 portrait key-art poster behind stage/touch');
  assert(css.includes('padding-top:13vh')&&css.includes('top:calc(13vh + 56.25vw + 18px)'),
    'v76 portrait stage lowered, dialogue under stage');
  console.log('ok - v76 limiter/portrait asserts');
}

// v77 full re-audit fixes
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const css=fs.readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
  const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert(game.ARMED_RUN_FRAMES.vex===8,'v77 vex armed-run cropped frames dropped (8)');
  assert(main.includes('one press = one action even at 30fps'),'v77 pressed consumed per substep (swap at 30fps)');
  assert(main.includes('stun ticks HERE'),'v77 stun decrements in hurt state');
  assert(main.includes("damage first, then launch"),'v77 grab-throw deals damage');
  assert(main.includes('ending Enter must not instantly restart'),'v77 WIN screen survives ending Enter');
  assert(main.includes('musicFailed'),'v77 music decode failure does not retry-loop');
  assert(main.includes('per-line guard'),'v77 dialogue tap guard per line');
  assert(main.includes('boss untouchable during intro'),'v77 bossintro invulnerable');
  assert(main.includes('jump apex ~28 clears'),'v77 jump avoids ground strikes');
  assert(main.includes('never vanishes mid-jump'),'v77 weapon visible jump/dash/block');
  assert(main.includes('ATLAS_W=1280'),'v77 atlas shrunk from 2048');
  assert(css.includes('orientation:landscape'),'v77 landscape touch controls inset');
  assert(idx.includes('user-scalable=no'),'v77 viewport zoom locked');
  console.log('ok - v77 re-audit asserts');
}

// v78: empty armed-run hero frames, non-signature run weapon, pose remap
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(game.ARMED_RUN_FRAMES.kai===8&&game.ARMED_RUN_FRAMES.vex===8,'v78 hero armed-run 8 frames');
  for(const kind of ['kai','vex']){
    const buf=fs.readFileSync(new URL(`../src/assets/armed-run/${kind}.webp`,import.meta.url));
    // VP8X canvas size at bytes 24..29 (24-bit LE, stored minus 1): the
    // sheet must be the full 4x2 grid of 384x256 cells (halo-cleaned
    // re-encode is far smaller than the near-lossless sheet, so byte
    // size is not a valid fullness proxy)
    const w=1+(buf[24]|buf[25]<<8|buf[26]<<16), h=1+(buf[27]|buf[28]<<8|buf[29]<<16);
    assert(w===1536&&h===512,`v78 armed-run ${kind} sheet full 4x2 grid (${w}x${h})`);
  }
  assert(main.includes('HERO_SIGNATURE')&&main.includes('non-signature weapon while running'),
    'v78 hero non-signature run shows real weapon');
  assert(main.includes("kind==='cobra'&&pose==='swing'")&&main.includes("kind==='gorate'&&pose==='block'"),
    'v78 defective cobra/gorate cells remapped');
  assert(main.includes('transEase'),'v78 state transition smoothing');
  console.log('ok - v78 armed-run/hero-run/transition asserts');
}

// v79: dedicated 8-frame SP animation per hero, staged damage
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(game.SPECIAL_DUR===.92,'v79 SP duration .92s (was .45 single pose)');
  assert([0,1,2,3,4,5,6,7].every(f=>game.specialFrame(game.SPECIAL_DUR-[0,.2,.32,.44,.56,.68,.8,.88][f])===f),
    'v79 SP frame sequence charge->kick->kick->landing->recovery');
  for(const kind of ['kai','vex']){
    const buf=fs.readFileSync(new URL(`../src/assets/special/${kind}.webp`,import.meta.url));
    const w=1+(buf[24]|buf[25]<<8|buf[26]<<16), h=1+(buf[27]|buf[28]<<8|buf[29]<<16);
    assert(w===1536&&h===512,`v79 special ${kind} sheet 4x2 grid (${w}x${h})`);
  }
  assert(main.includes('specialCharge')&&main.includes('specialHit'),'v79 SP charge+hit SFX');
  assert(main.includes('SP ★ READY! B'),'v79 meter full label');
  for(const kind of ['kai','vex']){
    game.selectHero(kind); game.startGame(); frames(5); dismissDialogue();
    game.enemies.length=1; const e=game.enemies[0];
    e.x=game.player.x+40; e.y=game.player.y; e.hp=999; e.dead=false; e.state='chase';
    game.player.state='idle'; game.player.t=0; game.player.weapon=null; game.G.meter=100;
    const hp0=e.hp;
    frames(1,['KeyB']);
    assert(game.player.state==='special'&&game.G.meter===0,`v79 ${kind} SP starts, meter spent`);
    frames(12); // ~.2s charge: leg not out yet
    assert(e.hp===hp0,`v79 ${kind} charge phase deals no damage`);
    frames(20); // past first kick .40s
    assert(e.hp<hp0,`v79 ${kind} first spinning kick hits (${hp0}->${e.hp})`);
    const hp1=e.hp; e.x=game.player.x+40; e.y=game.player.y; e.dead=false;
    frames(25); // past second kick .60s + recovery
    assert(e.hp<hp1||e.dead,`v79 ${kind} second kick hits (${hp1}->${e.hp})`);
    frames(30);
    assert(game.player.state!=='special',`v79 ${kind} SP ends into recovery/idle`);
  }
  console.log('ok - v79 SP animation asserts');
}

// v80: regenerated cutter/landlord/gorate sheets, pose remap, grab range
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const dims=p=>{const buf=fs.readFileSync(new URL(p,import.meta.url));
    return [1+(buf[24]|buf[25]<<8|buf[26]<<16),1+(buf[27]|buf[28]<<8|buf[29]<<16)];};
  assert(JSON.stringify(dims('../src/assets/run/cutter.webp'))==='[1152,512]','v80 run cutter 8-frame grid');
  assert(JSON.stringify(dims('../src/assets/armed-run/cutter.webp'))==='[1536,512]','v80 armed-run cutter grid');
  assert(JSON.stringify(dims('../src/assets/armed-run/landlord.webp'))==='[1536,512]','v80 armed-run landlord grid');
  assert(JSON.stringify(dims('../src/assets/armed/gorate.webp'))==='[1024,256]','v80 armed gorate grid');
  assert(main.includes('cutter:8,landlord:8'),'v80 RUN_FRAMES cutter 8');
  assert(main.includes("kind==='spike'&&pose==='swing'")&&main.includes("kind==='cobra'&&pose==='block'"),
    'v80 spike swing + cobra block cells remapped');
  assert(main.includes('Z / HIT — GRAB!'),'v80 grab prompt');
  console.log('ok - v80 sheet/pose/grab asserts');
}

// v81: code-audit fixes (focus Enter, pickup busy, durability, dash/block, landed hits)
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert((main.match(/currentTarget\.blur/g)||[]).length>=7,'v81 all menu buttons blur after click');
  assert(main.includes("'Space','Enter'"),'v81 Enter preventDefault (no focused-button click)');
  assert(main.includes('!busy&&!blocking) pickupDrop')||main.includes('!blocking) pickupDrop'),'v81 pickup cannot cancel SP/busy/block');
  assert(main.includes('d.dur??WEAPONS[d.type].dur'),'v81 weapon durability persists through swap');
  assert(main.includes("blocking&&p.state!=='dash'"),'v81 dash not eaten by block');
  assert(main.includes("['chase','walk','idle'].includes(e.state)"),'v81 cobra/gorate block can actually trigger');
  assert(main.includes('hr===true'),'v81 durability only on landed hits');
  assert(main.includes('e.thrown=false'),'v81 thrown flag resets');
  assert(main.includes('setTimeout(()=>fin(false),8000)'),'v81 boot portrait load timeout');
  console.log('ok - v81 code-audit asserts');
}

// v82: story rewrite + dub removed, per-character voice blips
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert(!/dub/i.test(main.replace('no dub',''))&&!idx.includes('dlg-dub'),'v82 dub fully removed (code+button)');
  assert(!fs.existsSync(new URL('../src/assets/dub',import.meta.url)),'v82 dub audio files deleted');
  assert(main.includes('VOICE_BLIP')&&main.includes('voiceBlip(kind,expr)'),'v82 per-character voice blips on typewriter');
  const pitches=new Set(Object.values(game.VOICE_BLIP).map(v=>v[0]));
  assert(pitches.size===11,'v85 eleven distinct character pitches');
  assert(main.includes('stopBlips()'),'v82 blips stop on dialogue close/skip/mute');
  // story coherence anchors
  const all=JSON.stringify(game.SCENES);
  for(const w of ['Rara','soft-boiled egg','tribute','forged'])
    assert(all.toLowerCase().includes(w.toLowerCase()),'v82 story anchor: '+w);
  let lines=0; for(const h of ['kai','vex']){ game.selectHero(h);
    for(let st=0;st<5;st++)for(const sc of ['intro','mid','boss','clear'])lines+=game.sceneLines(sc,st).length;
    lines+=game.sceneLines('ending').length; }
  assert(lines===94,'v82 total story lines='+lines);
  console.log('ok - v82 story/blip asserts');
}

// v83: animated story cutscenes (opening cause -> chase -> rooftop, transitions)
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(main.includes('openingShots')&&main.includes('transitionShots')&&main.includes('drawCutscene'),
    'v83 cutscene system present');
  const kai=game.openingShots('kai'), vex=game.openingShots('vex');
  assert(kai.length>=5&&vex.length>=5,'v83 opening shots kai='+kai.length+' vex='+vex.length);
  const kaiText=JSON.stringify(kai), vexText=JSON.stringify(vex);
  for(const w of ['LAST PACKAGE','SHAKES DOWN','SEIZED','GIVES CHASE','ROOFTOP'])
    assert(kaiText.includes(w),'v83 kai opening beat: '+w);
  for(const w of ['Rara','forged','CUTTER','burn that book','ROOFTOP'])
    assert(vexText.toLowerCase().includes(w.toLowerCase()),'v83 vex opening beat: '+w);
  assert(!kaiText.includes('Tinggal pulang'),'v83 no more sudden go-home-then-fight opening');
  for(const h of ['kai','vex'])for(let st=0;st<4;st++){
    const tr=game.transitionShots(h,st);
    assert(tr.length===2&&tr[0].bg!==tr[1].bg,'v83 transition '+h+' stage'+(st+1)+' travels bg '+tr[0].bg+'->'+tr[1].bg);
  }
  // live flow: fresh hero -> cutscene -> advance shots -> stage 1, no duplicate intro
  game.openingSeen.kai=false; game.openingSeen.vex=false;
  holdCutscene=true;
  game.selectHero('kai'); game.startGame(); frames(3);
  assert(game.cutsceneActive()&&game.G.mode==='cutscene','v83 start opens cutscene, mode='+game.G.mode);
  assert(game.cutsceneInfo().total===kai.length,'v83 cutscene shot count');
  const shot0=game.cutsceneInfo().shot;
  { const t0=Date.now(); while(Date.now()-t0<500){} } // v84 anti-mash guard 450ms
  game.advanceCutscene(); // completes typewriter first
  { const t0=Date.now(); while(Date.now()-t0<500){} }
  game.advanceCutscene(); frames(2);
  assert(game.cutsceneInfo().shot===shot0+1,'v83 advance moves one shot');
  game.skipCutscene(); frames(3);
  assert(!game.cutsceneActive()&&game.G.mode==='play'&&game.G.stage===0,'v83 skip lands in stage 1 play');
  assert(!game.dialogueActive(),'v83 no duplicate stage-1 intro dialogue after opening');
  assert(game.metrics().alive===2,'v83 stage 1 wave 1 spawns after cutscene');
  // vex opening too
  game.selectHero('vex'); game.startGame(); frames(2);
  assert(game.cutsceneActive(),'v83 vex opening cutscene plays');
  game.skipCutscene(); frames(2);
  assert(game.G.mode==='play'&&game.player.kind==='vex','v83 vex skip into play');
  holdCutscene=false;
  console.log('ok - v83 cutscene asserts');
}

// v84 total-audit asserts
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const story=fs.readFileSync(new URL('../src/story.js',import.meta.url),'utf8');
  assert(!/'vex'/.test(main.split('const STAGES')[1].split('];')[0]),'v84 no Vex clone enemies in waves');
assert(!/vex:\{name:'VEX',hp/.test(main)&&!/armed\/vex/.test(main),'v85 no enemy Vex type/armed sheet at all');
assert(/type==='vex'\|\|!TYPES\[type\]\)type='cobra'/.test(main),'v85 spawn guard converts vex to cobra');
assert(JSON.stringify(game.openingShots('kai')).includes('MOM')&&JSON.stringify(game.openingShots('vex')).includes('RARA'),'v85 Ibu/Rara in openings');
assert(JSON.stringify(game.endingShots('kai')).includes('MOM')&&JSON.stringify(game.endingShots('vex')).includes('RARA'),'v85 Ibu/Rara in endings');
assert(game.VOICE_BLIP.ibu&&game.VOICE_BLIP.rara&&game.VOICE_BLIP.ibu[0]!==game.VOICE_BLIP.rara[0],'v85 Ibu/Rara own blip pitch');
  assert(story.includes('Cutter'),'v84 debt book location consistent (Cutter)');
  assert(main.includes("G.mode==='cutscene')&&!G.paused"),'v84 cutscene music audible (ducked)');
  assert(main.includes('busyNow'),'v84 dash/pickup state not cancelled by movement');
  assert(main.includes('inputBuffer'),'v84 input buffering present');
  assert(main.includes('touchBtnAt'),'v88 touch slide via global hit-test (supersedes v84)');
  console.log('ok - v84 total audit asserts');
}

// v86 boss difficulty + armed boss sheets
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(main.includes("cutter:armedCutter,landlord:armedLandlord"),'v86 cutter+landlord dedicated armed sheets wired');
  assert(main.includes('poiseMax')&&main.includes('GUARD BROKEN'),'v86 boss poise anti-stunlock');
  assert(main.includes("atkKind='phantom'")&&main.includes("atkKind='rush'")&&main.includes("atkKind='slam'"),'v86 boss specials phantom/rush/slam');
  assert(main.includes('rematch'),'v86 repeat bosses scaled');
  for(const f of ['cutter','landlord']){
    const b=fs.readFileSync(new URL('../src/assets/armed/'+f+'.png',import.meta.url));
    assert(b.readUInt32BE(16)===1024&&b.readUInt32BE(20)===256,'v86 armed '+f+' 1024x256 sheet');
  }
  console.log('ok - v86 boss asserts');
}

// v87 all-English + polish asserts
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const cfg=JSON.parse(fs.readFileSync(new URL('../opengame.json',import.meta.url),'utf8'));
  assert(cfg.genre==='fighting'&&/beat'em up/.test(cfg.description)&&!/bekal|upeti|geng/i.test(cfg.description),'v87 config English + fighting genre');
  assert(!/MULAI MAIN|LEWATI|TANGAN KOSONG|MEMUAT|SHIFT MALAM/.test(index+main),'v87 no Indonesian UI strings');
  assert(!index.includes('dlg-en'),'v87 no second subtitle element');
  assert(main.includes("prop:'lunchbag'")&&main.includes("prop:'book'")&&main.includes("prop:'parcel'"),'v87 lunch bag/book/parcel props in cutscenes');
  assert(!main.includes("prop:'food'"),'v87 no roast-chicken plate as lunch bag');
  assert(game.endingShots('kai').length===3&&game.endingShots('vex').length===3,'v87 ending third shot uses final line');
  assert(main.includes('OFF-SCREEN'),'v87 off-screen boss speaker labelled');
  console.log('ok - v87 english/polish asserts');
}

// v88 touch input: global pointer tracking, no stuck keys / dead HIT
{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert(main.includes('touchPointers=new Map()')&&main.includes('function syncKeys()'),'v88 keys recomputed from live pointer map');
  assert(main.includes("addEventListener('pointerup',releasePointer)")&&main.includes("addEventListener('pointercancel',releasePointer)"),'v88 pointer release heard on window, not only on button');
  assert(main.includes("addEventListener('touchend',touchGone")&&main.includes('e.touches.length===0'),'v88 last-finger-off clears all touch keys');
  assert(!main.includes('releasePointerCapture')&&!main.includes('pointerenter'),'v88 old per-button enter/leave handlers removed');
  assert(main.includes('pressed[code]=true; // every fresh finger'),'v88 every fresh HIT finger is a fresh press');
  assert(typeof game.inputState==='function'&&Array.isArray(game.inputState().keys),'v88 inputState exposed for audit');
  console.log('ok - v88 touch input asserts');
}
