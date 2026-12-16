// Headless logic playtest: runs src/main.js in a vm with DOM/THREE stubs,
// then plays the game through its own __game hooks and simulated keys.
import fs from 'node:fs';
import vm from 'node:vm';

const el = () => ({ style:{}, textContent:'', innerHTML:'', width:0, height:0,
  getContext:()=>ctxStub });
const ctxStub = { fillStyle:'', imageSmoothingEnabled:false,
  fillRect(){}, createRadialGradient:()=>({addColorStop(){}}), beginPath(){}, ellipse(){}, arc(){}, fill(){}, moveTo(){}, lineTo(){}, closePath(){}, stroke(){}, save(){}, restore(){}, translate(){}, scale(){} };
const elements = {};
let rafCb = null; const keyHandlers = {};
class Tex { constructor(){ this.repeat={set(){}}; this.offset={set(){}}; } clone(){ return new Tex(); } dispose(){} }
class Mesh { constructor(){ this.position={set(x,y,z){this.x=x;this.y=y;this.z=z}};
  this.scale={set(x,y,z){this.x=x;this.y=y}}; this.visible=false;
  this.material={map:null,color:{setScalar(){},set(){}},opacity:1}; } }
const THREE = {
  WebGLRenderer: class { constructor(){ this.info={render:{calls:42}}; }
    setPixelRatio(){} setSize(){} render(){} },
  Scene: class { add(){} },
  Color: class { constructor(c){ this.c=c; } },
  OrthographicCamera: class { constructor(){ this.position={}; } },
  CanvasTexture: Tex, TextureLoader: class { load(){ return new Tex(); } }, SRGBColorSpace: 'srgb', LinearFilter: 1, LinearMipmapLinearFilter: 2,
  MeshBasicMaterial: class { constructor(o){ Object.assign(this,o); this.color={setScalar(){},set(){}}; } },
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
code = code.replace(/^import .*$/gm,'');
code = 'const bgRooftop="",bgAlley="",bgWarehouse="",keyArt="",sheetKai="",sheetSpike="",sheetCobra="",sheetGorate="",sheetWarden="",sheetCutter="",sheetLandlord="",sheetVex="",sheetBruno="",bgSubway="",bgDojo="",propBarrel="",propCrate="",propBat="",propPipe="",propChain="",propKatana="",propBottle="",propWrench="",propCone="",propTrashcan="",propBox="",propFood="",propSoda="",propMedkit="",propCrowbar="",propBrick="",runKai="",runSpike="",runCobra="",runVex="",runGorate="",runBruno="",runWarden="",runCutter="",kaiWeaponsB="",kaiWeaponsA="",kaiWeaponsC="",portKai="",portSpike="",portCobra="",portGorate="",portVex="",portBruno="",portWarden="",portCutter="",portLandlord="",armedSpike="",armedCobra="",armedVex="",armedGorate="",armedBruno="",armedWarden="";\n' + code;
vm.runInContext(code, sandbox, { filename:'main.js' });

const game = sandbox.__game;
if(!game) throw new Error('__game hooks missing');
let now = 1000;
let autoDlg = false; // after the dialogue-pause assert, act like a player tapping through story lines
function dismissDialogue(){
  let guard=0;
  while(game.dialogueActive() && guard++<20) game.advanceDialogue(); // complete line, then advance
}
function frames(n, keysDown=[]){
  for(const code2 of keysDown) keyHandlers.keydown({code:code2, preventDefault(){}});
  for(let i=0;i<n;i++){ if(autoDlg) dismissDialogue(); now += 1000/60; const cb=rafCb; rafCb=null; cb(now); }
  for(const code2 of keysDown) keyHandlers.keyup({code:code2});
}
function assert(cond,msg){ if(!cond) throw new Error('FAIL: '+msg); console.log('ok -',msg); }

frames(5);
assert(game.metrics().mode==='title','title screen loads');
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
// story dialogue must freeze the fight while it is on screen
assert(game.dialogueActive(),'stage 1 opens with story dialogue');
const frozenX = game.enemies.map(e=>e.x);
const frozenTimer = game.G.timer, frozenScore = game.G.score;
frames(180); // 3 full seconds of reading
assert(game.enemies.every((e,i)=>e.x===frozenX[i]),'enemies stay frozen during dialogue');
assert(game.player.hp===100,'player takes no damage during dialogue');
assert(game.G.timer===frozenTimer,'timer frozen during dialogue');
assert(game.G.score===frozenScore,'score frozen during dialogue');
dismissDialogue(); autoDlg = true;
assert(!game.dialogueActive(),'dialogue dismisses with advance taps');
frames(30);
assert(game.enemies.some((e,i)=>e.x!==frozenX[i]),'enemies move again after dialogue');
assert(game.G.timer<frozenTimer,'timer runs again after dialogue');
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
assert(sepD>=26,'enemies separate from a stack (dist='+sepD.toFixed(0)+')');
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
console.log('ALL SIM TESTS PASSED');
