import * as THREE from 'three';
import { SCENES } from './story.js';
const MUSIC_FILES=import.meta.glob('./assets/music/*.ogg',{query:'?url',import:'default'}); // lazy: only current stage+boss fetched
import bgRooftop from './assets/bg-rooftop.webp';
import bgAlley from './assets/bg-alley.webp';
import bgWarehouse from './assets/bg-warehouse.webp';
import keyArt from './assets/key-art.webp';
import sheetKai from './assets/sprites/kai.webp';
import sheetSpike from './assets/sprites/spike.webp';
import sheetCobra from './assets/sprites/cobra.webp';
import sheetGorate from './assets/sprites/gorate.webp';
import sheetWarden from './assets/sprites/warden.webp';
import sheetCutter from './assets/sprites/cutter.webp';
import sheetLandlord from './assets/sprites/landlord.webp';
import sheetVex from './assets/sprites/vex.webp';
import sheetBruno from './assets/sprites/bruno.webp';
import sheetIbu from './assets/sprites/ibu.webp';
import sheetRara from './assets/sprites/rara.webp';
import bgSubway from './assets/bg-subway.webp';
import bgDojo from './assets/bg-dojo.webp';
import propBarrel from './assets/props/barrel.webp';
import propCrate from './assets/props/crate.webp';
import propBat from './assets/props/bat.webp';
import propPipe from './assets/props/pipe.webp';
import propChain from './assets/props/chain.webp';
import propKatana from './assets/props/katana.webp';
import propBottle from './assets/props/bottle.webp';
import propWrench from './assets/props/wrench.webp';
import propCone from './assets/props/cone.webp';
import propTrashcan from './assets/props/trashcan.webp';
import propBox from './assets/props/box.webp';
import propFood from './assets/props/food.webp';
import propLunchbag from './assets/props/lunchbag.webp';
import propBook from './assets/props/book.webp';
import propParcel from './assets/props/parcel.webp';
import propSoda from './assets/props/soda.webp';
import propMedkit from './assets/props/medkit.webp';
import propCrowbar from './assets/props/crowbar.webp';
import propBrick from './assets/props/brick.webp';
import runKai from './assets/run/kai.webp';
import runSpike from './assets/run/spike.webp';
import runCobra from './assets/run/cobra.webp';
import runVex from './assets/run/vex.webp';
import runGorate from './assets/run/gorate.webp';
import runBruno from './assets/run/bruno.webp';
import runWarden from './assets/run/warden.webp';
import runCutter from './assets/run/cutter.webp';
import runLandlord from './assets/run/landlord.webp';
import kaiWeaponsB from './assets/weapons/kai-b.webp';
import kaiWeaponsA from './assets/weapons/kai-a.webp';
import kaiWeaponsC from './assets/weapons/kai-c.webp';
import vexWeaponsB from './assets/weapons/vex-b.webp';
import vexWeaponsA from './assets/weapons/vex-a.webp';
import vexWeaponsC from './assets/weapons/vex-c.webp';
import portKai from './assets/portraits/kai.webp';
import portSpike from './assets/portraits/spike.webp';
import portCobra from './assets/portraits/cobra.webp';
import portGorate from './assets/portraits/gorate.webp';
import portVex from './assets/portraits/vex.webp';
import portBruno from './assets/portraits/bruno.webp';
import portWarden from './assets/portraits/warden.webp';
import portCutter from './assets/portraits/cutter.webp';
import portLandlord from './assets/portraits/landlord.webp';
import portIbu from './assets/portraits/ibu.webp';
import portRara from './assets/portraits/rara.webp';
import armedSpike from './assets/armed/spike.webp';
import armedCobra from './assets/armed/cobra.webp';
import armedGorate from './assets/armed/gorate.webp';
import armedBruno from './assets/armed/bruno.webp';
import armedWarden from './assets/armed/warden.webp';
import armedCutter from './assets/armed/cutter.webp';
import armedLandlord from './assets/armed/landlord.webp';
import armedRunKai from './assets/armed-run/kai.webp';
import armedRunSpike from './assets/armed-run/spike.webp';
import armedRunCobra from './assets/armed-run/cobra.webp';
import armedRunGorate from './assets/armed-run/gorate.webp';
import armedRunBruno from './assets/armed-run/bruno.webp';
import armedRunVex from './assets/armed-run/vex.webp';
import armedRunWarden from './assets/armed-run/warden.webp';
import armedRunCutter from './assets/armed-run/cutter.webp';
import armedRunLandlord from './assets/armed-run/landlord.webp';
import specialKai from './assets/special/kai.webp';
import specialVex from './assets/special/vex.webp';
const PORTRAITS={kai:portKai,spike:portSpike,cobra:portCobra,gorate:portGorate,vex:portVex,bruno:portBruno,warden:portWarden,cutter:portCutter,landlord:portLandlord,ibu:portIbu,rara:portRara};

// NIGHT SHIFT BRAWL — Three.js orthographic 320x180, programmatic pixel atlas.
const BOOT = performance.now();
const bootProgress=(pct,msg)=>{ try{ if(typeof window!=='undefined'&&window.__bootProgress)window.__bootProgress(pct,msg); }catch(e){} };
const bootFail=msg=>{ try{ if(typeof window!=='undefined'&&window.__bootFail)window.__bootFail(msg); }catch(e){} };
bootProgress(12,'STARTING ENGINE…');
const W = 320, H = 180, STEP = 1 / 60;
const PAL = {
  ink:'#12121c', bone:'#e8e0d0', red:'#c03030', gold:'#d8a43c', concrete:'#4a4a58',
  skin:'#e0a878', skinD:'#b87a4e', hair:'#f2ede2', dark:'#23232f', blue:'#31517a',
  blueL:'#4a76a8', brown:'#6e4a2f', yellow:'#e0b83c', grey:'#8a8a96', green:'#3f7a4a',
  teal:'#2f6e6a', purple:'#5a3a6e', white:'#ffffff'
};
const $ = id => document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a), irand=(a,b)=>Math.floor(rand(a,b+1));
const dist2=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.6);

// ---------- renderer / scene ----------
const canvas = $('game');
let renderer;
try{
  renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'default', failIfMajorPerformanceCaveat:false});
}catch(e){
  bootFail('WebGL cannot run in this browser: '+(e&&e.message||e));
  throw e;
}
renderer.setPixelRatio(1);
renderer.setSize(W*3,H*3,false);
if(canvas.addEventListener)canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault(); bootFail('Graphics (WebGL) lost - device memory full. Close other tabs and try again.');
});
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b1e33); // never pure black, even pre-texture
const camera = new THREE.OrthographicCamera(0,W,H,0,-10,10);
camera.position.z = 5;

function fit(){
  const s = Math.min(innerWidth/W, innerHeight/H);
  const el = $('stage');
  el.style.width = Math.floor(W*s)+'px'; el.style.height = Math.floor(H*s)+'px';
  el.style.fontSize = Math.max(7, Math.floor(H*s/34))+'px';
}
addEventListener('resize', fit); fit();

// ---------- sprite atlas (drawn in code, 24-colour ramp) ----------
const CELL_W=80, CELL_H=96, COLS=16, ATLAS_W=1280, ATLAS_H=768; // v77: was 2048x2048, cloned per particle slot = huge GPU uploads
const atlasCanvas = document.createElement('canvas');
atlasCanvas.width=ATLAS_W; atlasCanvas.height=ATLAS_H;
const actx = atlasCanvas.getContext('2d');
actx.imageSmoothingEnabled = false;
const FRAMES = {};
let frameIndex = 0;

const CHARS = {
  kai:     {skin:PAL.skin, hair:PAL.hair, top:PAL.red,   bottom:PAL.dark,  shoe:PAL.bone, bulk:1,   hairStyle:'spike'},
  spike:   {skin:PAL.skinD,hair:PAL.brown,top:PAL.blue,  bottom:PAL.brown, shoe:PAL.dark, bulk:1.05,hairStyle:'mohawk'},
  cobra:   {skin:PAL.skin, hair:PAL.ink,  top:PAL.yellow,bottom:PAL.dark,  shoe:PAL.red,  bulk:.88, hairStyle:'bandana'},
  gorate:  {skin:PAL.skinD,hair:PAL.ink,  top:PAL.grey,  bottom:PAL.dark,  shoe:PAL.brown,bulk:1.45,hairStyle:'bald'},
  warden:  {skin:PAL.skin, hair:PAL.ink,  top:PAL.dark,  bottom:PAL.ink,   shoe:PAL.ink,  bulk:1.2, hairStyle:'bald', coat:true},
  cutter:  {skin:PAL.bone, hair:PAL.purple,top:PAL.purple,bottom:PAL.ink, shoe:PAL.bone, bulk:.85, hairStyle:'spike'},
  landlord:{skin:PAL.skinD,hair:PAL.grey, top:PAL.brown, bottom:PAL.concrete,shoe:PAL.ink,bulk:1.7, hairStyle:'flat'}
};
const POSES = ['idle0','idle1','idle2','idle3','walk0','walk1','walk2','walk3','walk4','walk5','punch1','punch2','punch3','kick','jump','hurt','down','grab','windup','swing','throw','block','dash','special'];

function px(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); }

function seg(c,x1,y1,x2,y2,w,col){
  c.strokeStyle=PAL.ink; c.lineWidth=w+3; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  c.strokeStyle=col; c.lineWidth=w;
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
}
function shade(hex,f){
  const n=parseInt(hex.slice(1),16);
  const r=clamp(((n>>16)&255)*f,0,255)|0,g=clamp(((n>>8)&255)*f,0,255)|0,b=clamp((n&255)*f,0,255)|0;
  return `rgb(${r},${g},${b})`;
}
// Skeletal pose: joint positions in cell space, facing right, ground y=90.
function poseJoints(pose,b){
  const bob={idle0:0,idle1:-1.5,idle2:-2,idle3:-1}[pose]??0;
  const J={hip:[40,58+bob],sh:[43,36+bob],head:[47,24+bob],
    eF:[52,44+bob],hF:[58,38+bob],eB:[34,45+bob],hB:[40,40+bob],
    kF:[47,73],fF:[52,90],kB:[33,73],fB:[27,90],lean:3};
  if(pose.startsWith('walk')){
    const ph=+pose.slice(4)/6*Math.PI*2, sw=Math.sin(ph), lift=Math.max(0,Math.cos(ph));
    J.hip[1]+=Math.abs(Math.sin(ph*2))*-1.5; J.sh[1]+=Math.abs(Math.sin(ph*2))*-1.5; J.head[1]+=Math.abs(Math.sin(ph*2))*-1.5;
    J.kF=[40+sw*11,72-lift*4]; J.fF=[40+sw*16,90-lift*7];
    J.kB=[40-sw*11,72-Math.max(0,-Math.cos(ph))*4]; J.fB=[40-sw*16,90-Math.max(0,-Math.cos(ph))*7];
    J.eF=[50-sw*6,45]; J.hF=[55-sw*8,40]; J.eB=[36+sw*6,45]; J.hB=[41+sw*8,41];
  }
  if(pose==='punch1'){J.lean=7;J.sh=[46,36];J.head=[50,24];J.eF=[58,36];J.hF=[72,35];J.eB=[36,44];J.hB=[43,39];J.kF=[48,72];J.fF=[55,90];J.kB=[31,74];J.fB=[24,90];}
  if(pose==='punch2'){J.lean=8;J.sh=[46,38];J.head=[50,26];J.eF=[57,42];J.hF=[71,43];J.eB=[35,42];J.hB=[42,36];J.kF=[47,73];J.fF=[54,90];J.kB=[30,73];J.fB=[23,90];}
  if(pose==='punch3'||pose==='swing'){J.lean=11;J.sh=[48,35];J.head=[53,23];J.eF=[60,31];J.hF=[75,28];J.eB=[34,46];J.hB=[38,52];J.kF=[49,71];J.fF=[58,90];J.kB=[29,75];J.fB=[20,90];}
  if(pose==='kick'){J.lean=-6;J.sh=[38,35];J.head=[42,23];J.kF=[56,52];J.fF=[74,46];J.kB=[38,73];J.fB=[36,90];J.eF=[46,30];J.hF=[54,24];J.eB=[30,44];J.hB=[24,50];}
  if(pose==='jump'){J.hip=[40,52];J.sh=[44,31];J.head=[48,19];J.kF=[50,64];J.fF=[46,76];J.kB=[32,66];J.fB=[26,76];J.eF=[53,24];J.hF=[60,16];J.eB=[34,38];J.hB=[28,44];}
  if(pose==='hurt'){J.lean=-9;J.sh=[36,37];J.head=[38,24];J.eF=[48,30];J.hF=[56,22];J.eB=[28,32];J.hB=[20,26];J.kF=[46,73];J.fF=[52,90];J.kB=[30,73];J.fB=[24,90];}
  if(pose==='grab'||pose==='throw'){J.lean=8;J.sh=[46,36];J.head=[50,24];J.eF=[56,40];J.hF=[68,40];J.eB=[50,48];J.hB=[62,48];J.kF=[48,72];J.fF=[55,90];J.kB=[31,74];J.fB=[24,90];}
  if(pose==='windup'){J.lean=-5;J.sh=[39,35];J.head=[43,23];J.eF=[50,24];J.hF=[44,12];J.eB=[32,45];J.hB=[38,40];J.kF=[47,72];J.fF=[53,90];J.kB=[31,74];J.fB=[25,90];}
  if(pose==='block'){J.lean=1;J.eF=[52,40];J.hF=[54,30];J.eB=[46,46];J.hB=[50,36];J.kF=[46,73];J.fF=[51,90];J.kB=[32,73];J.fB=[26,90];}
  if(pose==='dash'){J.lean=16;J.hip=[36,60];J.sh=[46,40];J.head=[52,30];J.kF=[48,72];J.fF=[58,88];J.kB=[26,70];J.fB=[14,84];J.eF=[54,48];J.hF=[62,54];J.eB=[38,50];J.hB=[30,58];}
  if(pose==='special'){J.lean=6;J.sh=[45,34];J.head=[49,22];J.eF=[58,26];J.hF=[70,18];J.eB=[32,42];J.hB=[22,48];J.kF=[54,58];J.fF=[70,62];J.kB=[36,74];J.fB=[34,90];}
  J.hip[0]=40+(J.hip[0]-40)*b; return J;
}
function drawChar(c, ox, oy, ch, pose){
  const b=ch.bulk;
  if(pose==='down'){
    // sprawled body, detailed
    seg(c,ox+16,oy+84,ox+38,oy+80,11,ch.bottom);
    seg(c,ox+20,oy+88,ox+42,oy+86,10,shade(ch.bottom,.7));
    px(c,ox+10,oy+82,9,6,ch.shoe); px(c,ox+13,oy+86,9,5,ch.shoe);
    seg(c,ox+36,oy+81,ox+56,oy+79,15,ch.top);
    seg(c,ox+50,oy+80,ox+64,oy+88,7,ch.skin);
    seg(c,ox+48,oy+76,ox+60,oy+70,7,shade(ch.skin,.8));
    c.fillStyle=PAL.ink; c.beginPath(); c.arc(ox+62,oy+76,10,0,7); c.fill();
    c.fillStyle=ch.skin; c.beginPath(); c.arc(ox+62,oy+76,8.5,0,7); c.fill();
    px(c,ox+56,oy+66,13,6,ch.hair); px(c,ox+64,oy+73,3,3,PAL.ink);
    return;
  }
  const J=poseJoints(pose,b);
  const P=a=>[ox+a[0],oy+a[1]];
  const [hip,sh,head,eF,hF,eB,hB,kF,fF,kB,fB]=[J.hip,J.sh,J.head,J.eF,J.hF,J.eB,J.hB,J.kF,J.fF,J.kB,J.fB].map(P);
  const darkTop=shade(ch.top,.62), darkBot=shade(ch.bottom,.65), darkSkin=shade(ch.skin,.78);
  // far limbs (darker)
  seg(c,...hip,...kB,11*b,darkBot); seg(c,...kB,...fB,10*b,darkBot);
  px(c,fB[0]-3,fB[1]-4,13,6,shade(ch.shoe,.7));
  seg(c,...sh,...eB,10*b,darkTop); seg(c,...eB,...hB,8*b,darkSkin);
  c.fillStyle=darkSkin; c.beginPath(); c.arc(hB[0],hB[1],5,0,7); c.fill();
  // coat tails behind torso
  if(ch.coat){ c.fillStyle=PAL.ink; c.beginPath();
    c.moveTo(sh[0]-11*b,sh[1]); c.lineTo(hip[0]-16*b,oy+88); c.lineTo(hip[0]-2,oy+88); c.lineTo(sh[0]+2,sh[1]+8); c.fill();
    c.fillStyle=shade(ch.top,1.15); c.beginPath();
    c.moveTo(sh[0]-9*b,sh[1]+2); c.lineTo(hip[0]-13*b,oy+86); c.lineTo(hip[0]-3,oy+86); c.lineTo(sh[0],sh[1]+8); c.fill(); }
  // torso: tapered jacket polygon with shading + chest + zipper
  const tw=13*b;
  c.fillStyle=PAL.ink; c.beginPath();
  c.moveTo(sh[0]-tw-2,sh[1]-4); c.lineTo(sh[0]+tw+2,sh[1]-2); c.lineTo(hip[0]+tw*.8+2,hip[1]+4); c.lineTo(hip[0]-tw*.8-2,hip[1]+4); c.closePath(); c.fill();
  c.fillStyle=ch.top; c.beginPath();
  c.moveTo(sh[0]-tw,sh[1]-3); c.lineTo(sh[0]+tw,sh[1]-1); c.lineTo(hip[0]+tw*.8,hip[1]+3); c.lineTo(hip[0]-tw*.8,hip[1]+3); c.closePath(); c.fill();
  c.fillStyle=darkTop; c.beginPath();
  c.moveTo(sh[0]-tw,sh[1]-3); c.lineTo(sh[0]-tw*.25,sh[1]-2); c.lineTo(hip[0]-tw*.3,hip[1]+3); c.lineTo(hip[0]-tw*.8,hip[1]+3); c.closePath(); c.fill();
  c.fillStyle=shade(ch.top,1.35); c.fillRect(sh[0]+tw*.45,sh[1],3,hip[1]-sh[1]);
  // open chest / shirt V
  c.fillStyle=PAL.dark; c.beginPath();
  c.moveTo(sh[0]-3,sh[1]-2); c.lineTo(sh[0]+6,sh[1]-1); c.lineTo(sh[0]+1,hip[1]-4); c.closePath(); c.fill();
  px(c,hip[0]-tw*.85,hip[1]+1,tw*1.7,5,PAL.ink); // belt
  px(c,hip[0]-2,hip[1]+1,6,5,PAL.gold); // buckle
  // near leg
  seg(c,...hip,...kF,12*b,ch.bottom); seg(c,...kF,...fF,11*b,shade(ch.bottom,1.12));
  px(c,fF[0]-3,fF[1]-4,14,6,ch.shoe); px(c,fF[0]-3,fF[1]-4,14,2,PAL.bone);
  // head: profile face, jaw, ear, eye, brow, mouth
  c.fillStyle=PAL.ink; c.beginPath(); c.arc(head[0],head[1],11.5,0,7); c.fill();
  c.fillStyle=ch.skin; c.beginPath(); c.arc(head[0],head[1],10,0,7); c.fill();
  px(c,head[0]+7,head[1]+1,5,5,ch.skin); // nose bridge/jaw
  px(c,head[0]+4,head[1]-2,4,4,PAL.ink); // eye
  px(c,head[0]+2,head[1]-6,7,2.5,PAL.ink); // brow
  px(c,head[0]+5,head[1]+6,6,2,shade(ch.skin,.55)); // mouth
  px(c,head[0]-3,head[1]+1,4,5,shade(ch.skin,.85)); // ear
  // hair styles
  c.fillStyle=ch.hair;
  if(ch.hairStyle==='spike'){
    c.beginPath(); const hx=head[0],hy=head[1];
    c.moveTo(hx-11,hy+2); c.lineTo(hx-14,hy-10); c.lineTo(hx-6,hy-6); c.lineTo(hx-7,hy-17);
    c.lineTo(hx+1,hy-9); c.lineTo(hx+4,hy-19); c.lineTo(hx+8,hy-9); c.lineTo(hx+15,hy-14);
    c.lineTo(hx+12,hy-4); c.lineTo(hx+16,hy+1); c.lineTo(hx+8,hy+1); c.lineTo(hx-4,hy-3); c.closePath(); c.fill();
  } else if(ch.hairStyle==='mohawk'){
    c.beginPath(); c.moveTo(head[0]-3,head[1]-8); c.lineTo(head[0]+1,head[1]-20);
    c.lineTo(head[0]+6,head[1]-19); c.lineTo(head[0]+7,head[1]-7); c.closePath(); c.fill();
  } else if(ch.hairStyle==='bandana'){
    px(c,head[0]-11,head[1]-10,22,7,PAL.red); px(c,head[0]-11,head[1]-10,22,2,'#e05050');
    seg(c,head[0]-10,head[1]-6,head[0]-19,head[1]+4,4,PAL.red);
    seg(c,head[0]-9,head[1]-4,head[0]-16,head[1]+8,3.5,shade(PAL.red,.8));
    px(c,head[0]+6,head[1]-9,5,5,PAL.bone);
  } else if(ch.hairStyle==='flat'){
    px(c,head[0]-11,head[1]-12,22,8,ch.hair); px(c,head[0]-11,head[1]-12,22,3,shade(ch.hair,1.3));
  } else { // bald shine + angry brow ridge
    px(c,head[0]-6,head[1]-10,11,4,'rgba(255,255,255,.4)');
  }
  // near arm + fist with knuckles
  seg(c,...sh,...eF,11*b,ch.top); seg(c,...eF,...hF,9*b,ch.skin);
  c.fillStyle=PAL.ink; c.beginPath(); c.arc(hF[0],hF[1],6.5,0,7); c.fill();
  c.fillStyle=ch.skin; c.beginPath(); c.arc(hF[0],hF[1],5.2,0,7); c.fill();
  px(c,hF[0]+1,hF[1]-4,2,3,shade(ch.skin,.7)); px(c,hF[0]+4,hF[1]-3,2,3,shade(ch.skin,.7));
  // motion arcs on strikes
  if(['punch3','swing','kick','special'].includes(pose)){
    c.strokeStyle='rgba(232,224,208,.85)'; c.lineWidth=3; c.beginPath();
    c.arc(ox+44,oy+44,34,-.9,.5); c.stroke();
    c.strokeStyle='rgba(216,164,60,.7)'; c.lineWidth=2; c.beginPath();
    c.arc(ox+44,oy+44,39,-.7,.35); c.stroke();
  }
}
for(const [name,ch] of Object.entries(CHARS)){
  for(const pose of POSES){
    const col=frameIndex%COLS, row=Math.floor(frameIndex/COLS);
    drawChar(actx, col*CELL_W, row*CELL_H, ch, pose);
    FRAMES[name+':'+pose]={col,row};
    frameIndex++;
  }
}
// weapon / prop frames
function propFrame(name, draw){
  const col=frameIndex%COLS, row=Math.floor(frameIndex/COLS);
  draw(actx, col*CELL_W, row*CELL_H);
  FRAMES[name]={col,row}; frameIndex++;
}
propFrame('bat',(c,x,y)=>{ seg(c,x+16,y+66,x+58,y+58,9,PAL.brown); seg(c,x+48,y+60,x+64,y+57,13,'#8a5f36'); });
propFrame('pipe',(c,x,y)=>{ seg(c,x+16,y+66,x+62,y+60,6,PAL.grey); px(c,x+56,y+54,10,11,PAL.concrete); });
propFrame('crate',(c,x,y)=>{ px(c,x+18,y+44,44,44,PAL.brown); px(c,x+18,y+44,44,6,'#8a5f36'); px(c,x+18,y+82,44,6,'#8a5f36'); px(c,x+37,y+44,6,44,'#8a5f36'); px(c,x+18,y+63,44,5,'#54371e'); px(c,x+18,y+44,44,3,PAL.ink); });
propFrame('spark',(c,x,y)=>{ px(c,x+36,y+44,8,8,PAL.bone); px(c,x+24,y+47,32,3,PAL.gold); px(c,x+38,y+32,4,32,PAL.gold); });
propFrame('shadow',(c,x,y)=>{ c.fillStyle='rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(x+40,y+88,24,6,0,0,Math.PI*2); c.fill(); });

propFrame('barrel',(c,x,y)=>{ px(c,x+24,y+40,32,48,'#31517a'); px(c,x+24,y+40,32,6,'#4a76a8'); px(c,x+24,y+58,32,5,PAL.ink); px(c,x+24,y+76,32,5,PAL.ink); px(c,x+30,y+46,5,36,'rgba(255,255,255,.25)'); px(c,x+24,y+40,32,3,PAL.ink); });
propFrame('food',(c,x,y)=>{ px(c,x+22,y+62,36,8,PAL.bone); px(c,x+28,y+50,24,13,'#c97a3a'); px(c,x+33,y+44,14,8,'#e0a878'); px(c,x+52,y+40,5,14,PAL.bone); px(c,x+30,y+54,4,4,PAL.red); px(c,x+42,y+56,4,4,PAL.green); });
const atlasTex = new THREE.CanvasTexture(atlasCanvas);
atlasTex.magFilter = THREE.NearestFilter; atlasTex.minFilter = THREE.NearestFilter;
atlasTex.generateMipmaps = false; atlasTex.colorSpace = THREE.SRGBColorSpace;

// ---------- lazy textures: nothing downloads until first needed ----------
// Boot used to TextureLoader().load() every sheet/prop/background at once
// (~20MB, hundreds of cloned GPU textures) — mobile sat on blank black.
// Now each source is a placeholder until ensure() is called for the stage/
// character/prop actually on screen; failures keep the placeholder and the
// game keeps running instead of dying on a black screen.
// v74: placeholders are VISIBLE art, never transparent/black. The v73
// transparent placeholder + 12s boot cap let gameplay start on a slow
// phone while ~10MB of PNGs were still downloading: HUD/marker/shadow
// rendered over a black void. Now assets are WebP (~6x smaller), the
// boot gate waits for essentials, loads are queued+retried, and if a
// texture is ever late the player sees a painted stand-in, not black.
function _silhouette(c,x,y,w,h,col){
  c.fillStyle='#12121c';
  const limb=(x1,y1,x2,y2,lw)=>{ c.strokeStyle='#12121c'; c.lineWidth=lw+5; c.lineCap='round';
    c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
    c.strokeStyle=col; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  limb(x+w*.5,y+h*.62,x+w*.3,y+h*.96,w*.15); // legs in a stance
  limb(x+w*.5,y+h*.62,x+w*.72,y+h*.96,w*.15);
  limb(x+w*.5,y+h*.34,x+w*.78,y+h*.5,w*.13); // arms, front fist up
  limb(x+w*.5,y+h*.34,x+w*.24,y+h*.56,w*.13);
  c.fillStyle=col; c.beginPath(); // tapered torso
  c.moveTo(x+w*.3,y+h*.3); c.lineTo(x+w*.7,y+h*.3); c.lineTo(x+w*.62,y+h*.66); c.lineTo(x+w*.38,y+h*.66); c.closePath(); c.fill();
  c.strokeStyle='#12121c'; c.lineWidth=4; c.stroke();
  c.fillStyle='#e0a878'; c.beginPath(); c.arc(x+w*.54,y+h*.16,w*.16,0,7); c.fill(); c.stroke();
  c.fillStyle=col; c.beginPath(); c.arc(x+w*.5,y+h*.1,w*.17,Math.PI,0); c.fill(); // hair cap
}
function makePlaceholder(kind,W,H,phCols){
  // EXACT real-image size is mandatory: three.js allocates immutable
  // texStorage2D at placeholder size, and a different-sized image can
  // never upload into it (GL silently keeps the placeholder forever).
  // That was the v73 black world: 2x2 transparent placeholder rendered
  // at title, real sheets could never replace it on a slow phone.
  const cv=document.createElement('canvas');
  cv.width=W||512; cv.height=H||512;
  try{
    const c=cv.getContext('2d');
    const sx=cv.width/640, sy=cv.height/360;
    if(kind==='bg'){
      c.scale(sx,sy);
      const sky=['#232a52','#1d2347','#171c3a','#12162e'];
      sky.forEach((col,i)=>{ c.fillStyle=col; c.fillRect(0,i*62,640,62); });
      c.fillStyle='#e8e0d0'; c.beginPath(); c.arc(520,64,30,0,7); c.fill();
      c.fillStyle='#1d2347'; c.beginPath(); c.arc(536,54,26,0,7); c.fill();
      for(let x=0;x<640;x+=52){ const h=70+((x*37)%90);
        c.fillStyle='#141830'; c.fillRect(x,262-h,46,h);
        c.fillStyle='#d8a43c';
        for(let wy=270-h;wy<248;wy+=16)for(let wx=x+7;wx<x+38;wx+=14)
          if((wx*wy)%3)c.fillRect(wx,wy,6,8); }
      c.fillStyle='#33334a'; c.fillRect(0,262,640,98);
      c.fillStyle='#565668'; c.fillRect(0,262,640,5);
      c.fillStyle='#26263a'; for(let x=0;x<640;x+=64)c.fillRect(x,262,4,98);
    } else if(kind==='prop'){
      c.scale(cv.width/128,cv.height/128);
      c.fillStyle='#8a5f36'; c.fillRect(18,30,92,84);
      c.fillStyle='#6e4a2f'; c.fillRect(18,30,92,12); c.fillRect(18,102,92,12);
      c.fillRect(58,30,12,84); c.strokeStyle='#3a2812'; c.lineWidth=5;
      c.strokeRect(20,32,88,80);
    } else {
      // sheet 4x4 / strip 2 rows / armed 4x1: one silhouette per cell so
      // any UV slice shows a figure, whatever frame is requested
      const cols=phCols||4, rows=kind==='sheet'?4:kind==='strip'?2:1;
      const cw=cv.width/cols, ch=cv.height/rows;
      for(let r=0;r<rows;r++)for(let col=0;col<cols;col++)
        _silhouette(c,col*cw+cw*.11,r*ch+ch*.06,cw*.78,ch*.89,(r+col)%2?'#c03030':'#d8a43c');
    }
  }catch(e){}
  return cv;
}
const _placeholders={};
function placeholderFor(kind,w,h,cols){
  const key=(kind||'sheet')+'_'+w+'x'+h+'_'+(cols||4);
  if(!_placeholders[key])_placeholders[key]=makePlaceholder(kind||'sheet',w,h,cols);
  return _placeholders[key];
}
const lazyStats={started:0,loaded:0,failed:0};
// limited-concurrency queue: 30 parallel large-image decodes on a phone
// spike memory and fail silently; 4 at a time lands reliably
let _loadActive=0; const _loadQueue=[];
function _pumpQueue(){
  while(_loadActive<4&&_loadQueue.length){
    const job=_loadQueue.shift(); _loadActive++;
    job().then(()=>{ _loadActive--; _pumpQueue(); },
               ()=>{ _loadActive--; _pumpQueue(); });
  }
}
function lazyTexture(src,phKind,phW,phH,phCols){
  const base=new THREE.CanvasTexture(placeholderFor(phKind,phW,phH,phCols));
  base.colorSpace=THREE.SRGBColorSpace; base.magFilter=THREE.LinearFilter;
  base.minFilter=THREE.LinearFilter; base.generateMipmaps=false;
  const lazy={src,base,clones:[],started:false,loaded:false,failed:false,promise:null,
    cloneTex(){ const t=base.clone(); t.needsUpdate=true; t.generateMipmaps=false;
      t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearFilter; lazy.clones.push(t); return t; },
    ensure(){
      if(lazy.promise)return lazy.promise;
      lazy.started=true; lazyStats.started++;
      if(!src||typeof Image==='undefined'){ lazy.loaded=true; lazyStats.loaded++; lazy.promise=Promise.resolve(true); return lazy.promise; }
      lazy.promise=new Promise(resolve=>{
        let attempts=0;
        const attempt=()=>new Promise(done=>{
          attempts++;
          const img=new Image(); img.decoding='async';
          let settled=false;
          const stall=setTimeout(()=>{ if(!settled){ settled=true; img.onerror&&img.onerror(); } },15000); // stalled load must not hang boot forever
          img.onload=()=>{ if(settled)return; settled=true; clearTimeout(stall);
            const apply=()=>{ lazy.loaded=true; lazyStats.loaded++;
              // dispose first: frees immutable texStorage allocated at
              // placeholder size so the real image reallocates cleanly
              base.image=img; if(base.dispose)base.dispose(); base.needsUpdate=true;
              for(const t of lazy.clones){ t.image=img; if(t.dispose)t.dispose(); t.needsUpdate=true; }
              resolve(true); done(); };
            if(img.decode)img.decode().then(apply,apply); else apply();
          };
          img.onerror=()=>{ clearTimeout(stall);
            if(attempts<3){ setTimeout(()=>{ _loadQueue.push(attempt); _pumpQueue(); done(); },450*attempts); }
            else{ lazy.failed=true; lazyStats.failed++; resolve(false); done(); } // visible placeholder stays
          };
          img.src=attempts>1?src+(src.includes('?')?'&':'?')+'r='+attempts:src;
        });
        _loadQueue.push(attempt); _pumpQueue();
      });
      return lazy.promise;
    }};
  return lazy;
}
function makeSprite(w=54,h=64){
  const tex = atlasTex.clone(); tex.needsUpdate = true;
  tex.repeat.set(CELL_W/ATLAS_W, CELL_H/ATLAS_H);
  const mat = new THREE.MeshBasicMaterial({map:tex, transparent:true, alphaTest:.08, depthWrite:false, depthTest:false, side:THREE.DoubleSide});
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w,h), mat);
  mesh.visible = false; scene.add(mesh);
  return {mesh, tex, mat, frame:''};
}
function setFrame(spr, name){
  if(spr.frame===name) return; spr.frame=name;
  const f = FRAMES[name]; if(!f) return;
  spr.tex.offset.set(f.col*CELL_W/ATLAS_W, 1-(f.row+1)*CELL_H/ATLAS_H);
}

// ---------- AI sprite sheets (4x4 poses, magenta-keyed) ----------
const SHEET_SRC={kai:sheetKai,spike:sheetSpike,cobra:sheetCobra,gorate:sheetGorate,
  warden:sheetWarden,cutter:sheetCutter,landlord:sheetLandlord,vex:sheetVex,bruno:sheetBruno,ibu:sheetIbu,rara:sheetRara};
const CHAR_H={kai:62,spike:63,cobra:61,gorate:72,warden:80,cutter:68,landlord:88,vex:63,bruno:70,ibu:58,rara:54};
const sheetTex={};
for(const [name,src] of Object.entries(SHEET_SRC)) sheetTex[name]=lazyTexture(src,'sheet',1024,1024);
const POSE_CELL={punch1:3,punch2:4,punch3:5,kick:6,jump:7,hurt:8,down:9,windup:10,
  swing:11,block:12,dash:13,special:14,grab:15,throw:15};
function poseCell(pose,kind){
  if(kind==='ibu'||kind==='rara'){ // family sheets: walk row2, offer/wave/clap/hug cells
    if(pose.startsWith('walk'))return 4+(+pose.slice(4)%4);
    return {idle0:1,offer:2,wave:3,worried:kind==='ibu'?13:3,hurt:10,clap:11,hug:kind==='ibu'?14:12,hold:kind==='ibu'?12:13}[pose]??1;
  }
  if(pose.startsWith('idle'))return 0;
  if(pose.startsWith('walk'))return [1,1,0,2,2,0][+pose.slice(4)%6];
  // defective generated cells never shown: cobra swing c11 rubber arm
  // looping over the head, gorate block c12 head swallowed by giant arms
  if(kind==='cobra'&&pose==='swing')return 5;
  if(kind==='gorate'&&pose==='block')return 0;
  // v80: spike swing c11 giant overhead arm, cobra block c12 headless back view
  if(kind==='spike'&&pose==='swing')return 5;
  if(kind==='cobra'&&pose==='block')return 0;
  return POSE_CELL[pose]??0;
}
const charPools={};
for(const kind of Object.keys(SHEET_SRC)){
  charPools[kind]=[];
  for(let i=0;i<6;i++){
    const tex=sheetTex[kind].cloneTex(); tex.repeat.set(.248,.248);
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    mesh.visible=false; scene.add(mesh);
    charPools[kind].push({mesh,tex,mat});
  }
}
const RUN_SRC={kai:runKai,spike:runSpike,cobra:runCobra,vex:runVex,gorate:runGorate,
  bruno:runBruno,warden:runWarden,cutter:runCutter,landlord:runLandlord};
// Actual figure counts in the generated sheets (repacked into uniform
// 288x256 cells by scripts/repack-run-sheets.py). These are NOT all 8:
// slicing spike's 11 figures as 8 frames cut bodies in half.
// v74: strips repacked into 2 rows (scripts/optimize-assets.py) so no
// texture exceeds 2560px — 4224px strips exceed many mobile GPUs'
// 4096 MAX_TEXTURE_SIZE and could never render there.
const RUN_FRAMES={kai:8,spike:8,cobra:9,vex:10,gorate:9,bruno:9,warden:9,cutter:8,landlord:8};
const runPools={}, runTex={};
for(const [kind,src] of Object.entries(RUN_SRC)){
  const base=lazyTexture(src,'strip',Math.ceil(RUN_FRAMES[kind]/2)*288,512,Math.ceil(RUN_FRAMES[kind]/2)); runTex[kind]=base;
  runPools[kind]=[];
  for(let i=0;i<6;i++){
    const tex=base.cloneTex(); tex.repeat.set(1/Math.ceil(RUN_FRAMES[kind]/2),.5);
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    mesh.visible=false; scene.add(mesh);
    runPools[kind].push({mesh,tex,mat});
  }
}
// Armed-run sheets: generated per character holding their signature
// weapon (identity checked vs base sprite, grip in fist every frame),
// repacked uniform 384x256 cells. Overlay weapons while running are
// BANNED — anchor never followed the fist per frame.
const ARMED_RUN_SRC={kai:armedRunKai,spike:armedRunSpike,cobra:armedRunCobra,
  gorate:armedRunGorate,bruno:armedRunBruno,vex:armedRunVex,warden:armedRunWarden,cutter:armedRunCutter,landlord:armedRunLandlord};
const ARMED_RUN_FRAMES={kai:8,spike:11,cobra:9,gorate:9,bruno:9,vex:8,warden:9,cutter:8,landlord:8};
const armedRunPools={}, armedRunTex={};
for(const [kind,src] of Object.entries(ARMED_RUN_SRC)){
  const base=lazyTexture(src,'strip',Math.ceil(ARMED_RUN_FRAMES[kind]/2)*384,512,Math.ceil(ARMED_RUN_FRAMES[kind]/2)); armedRunTex[kind]=base;
  armedRunPools[kind]=[];
  for(let i=0;i<6;i++){
    const tex=base.cloneTex(); tex.repeat.set(1/Math.ceil(ARMED_RUN_FRAMES[kind]/2),.5);
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    mesh.visible=false; scene.add(mesh);
    armedRunPools[kind].push({mesh,tex,mat});
  }
}
// Dedicated SP sheets (v79): 8 generated frames per hero — charge,
// twist, lift, two airborne spinning kicks, sweep, landing, recovery.
// Identity checked against base sprites; magenta-keyed, bleed cleaned.
const SPECIAL_SRC={kai:specialKai,vex:specialVex};
const SPECIAL_DUR=.92, SPECIAL_FRAMES=8;
const specialPools={}, specialTex={};
for(const [kind,src] of Object.entries(SPECIAL_SRC)){
  const base=lazyTexture(src,'strip',1536,512,4); specialTex[kind]=base;
  const tex=base.cloneTex(); tex.repeat.set(.25,.5);
  const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
  mesh.visible=false; scene.add(mesh);
  specialPools[kind]={mesh,tex,mat};
}
function specialFrame(t){ // t = seconds remaining
  const el=SPECIAL_DUR-t;
  return el<.15?0:el<.27?1:el<.38?2:el<.50?3:el<.62?4:el<.74?5:el<.84?6:7;
}
const WEAPON_ROW={bottle:0,wrench:1,brick:2,soda:3,katana:0,chain:1,pipe:2,crowbar:3,bat:0}; // crate held as prop overhead, never a sheet figure
const WEAPON_SHEET={bottle:'b',wrench:'b',brick:'b',soda:'b',katana:'a',chain:'a',pipe:'a',crowbar:'a',bat:'c'};
const kaiWeaponPool=[];
const weaponTex={};
for(const [src,heroKind] of [[kaiWeaponsB,'kai'],[kaiWeaponsA,'kai'],[kaiWeaponsC,'kai'],[vexWeaponsB,'vex'],[vexWeaponsA,'vex'],[vexWeaponsC,'vex']]){
  const sheetName=(src===kaiWeaponsB||src===vexWeaponsB)?'b':(src===kaiWeaponsA||src===vexWeaponsA)?'a':'c';
  const base=lazyTexture(src,'sheet',1024,1024); weaponTex[heroKind+sheetName]=base;
  for(let i=0;i<3;i++){
    const tex=base.cloneTex(); tex.repeat.set(.248,.248);
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    mesh.visible=false; scene.add(mesh);
    kaiWeaponPool.push({mesh,tex,mat,kind:heroKind,sheet:(src===kaiWeaponsB||src===vexWeaponsB)?'b':(src===kaiWeaponsA||src===vexWeaponsA)?'a':'c'});
  } }
let kaiWeaponIdx=0;
const ARMED_SRC={spike:armedSpike,cobra:armedCobra,gorate:armedGorate,bruno:armedBruno,warden:armedWarden,cutter:armedCutter,landlord:armedLandlord}; // v86: every boss has a dedicated armed sheet; no enemy Vex
const armedPools={}, armedTex={};
for(const [kind,src] of Object.entries(ARMED_SRC)){
  const base=lazyTexture(src,'armed',1024,256); armedTex[kind]=base;
  armedPools[kind]=[];
  for(let i=0;i<5;i++){
    const tex=base.cloneTex(); tex.repeat.set(.248,.992);
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    mesh.visible=false; scene.add(mesh);
    armedPools[kind].push({mesh,tex,mat});
  }
}
const charIdxByKind={};
let lastHeroOpacity=1;
const HERO_SIGNATURE={kai:'bat',vex:'katana'};
// state-transition smoothing: pose category changes get a 90ms lean/dip
// settle instead of a hard cut between differently-drawn sheets
const poseTrans={}; const actorKeys=new WeakMap(); let actorKeySeq=0;
function actorKey(o){ if(!actorKeys.has(o))actorKeys.set(o,'e'+(++actorKeySeq)); return actorKeys.get(o); }
let currentActorKey='hero';
function transEase(key,pose){
  const cat=pose.startsWith('walk')?'walk':pose.startsWith('idle')?'idle':pose;
  const rec=poseTrans[key];
  if(!rec||rec.cat!==cat){ poseTrans[key]={cat,t:G.time}; return 0; }
  return clamp((G.time-rec.t)/0.09,0,1);
}
function drawCharSprite(kind,x,y,z,face,pose,flash,blink,walkT=0,weapon=null,atkT=0,hero=false){
  if(sheetTex[kind])sheetTex[kind].ensure();
  if(pose.startsWith('walk')){ if(weapon&&armedRunTex[kind])armedRunTex[kind].ensure(); else if(runTex[kind])runTex[kind].ensure(); }
  if(weapon&&armedTex[kind])armedTex[kind].ensure();
  if(hero&&weapon&&weaponTex[kind+WEAPON_SHEET[weapon]])weaponTex[kind+WEAPON_SHEET[weapon]].ensure();
  if(hero&&pose==='special'&&specialTex[kind])specialTex[kind].ensure();
  if(hero&&pose==='special'&&specialPools[kind]){
    const spr=specialPools[kind], frame=specialFrame(atkT), el=SPECIAL_DUR-atkT;
    spr.tex.offset.set((frame%4)*.25,frame<4?.5:0); spr.tex.needsUpdate=true;
    const h=CHAR_H[kind]||64, lane=1.18-y/300;
    // airborne arc through the two spinning-kick frames, grounded charge/landing
    const arc=el<.27?0:el>.74?0:Math.sin((el-.27)/.47*Math.PI)*17;
    const charge=frame===0?1+Math.sin(G.time*55)*.018:1; // trembling charge
    spr.mesh.visible=true; spr.mat.opacity=blink?.65:1; lastHeroOpacity=spr.mat.opacity;
    spr.mesh.scale.set(face*h*1.5*lane*charge,h*lane/charge,1);
    if(spr.mesh.rotation)spr.mesh.rotation.z=0;
    spr.mesh.position.set(x-G.camX,y+z+arc+h/2-9,clamp(y/40,-1,2));
    spr.mesh.renderOrder=152;
    if(flash>0)spr.mat.color.setScalar(3.2);
    else if(kind==='vex')spr.mat.color.setRGB(1.25,.78,1.18); else spr.mat.color.setRGB(1.22,1.08,.82);
    charIdxByKind[kind]=(charIdxByKind[kind]||0)+1;
    return;
  }
  if(weapon&&!hero&&armedPools[kind]&&(pose.startsWith('idle')||pose==='windup'||pose==='swing'||pose==='hurt')){
    const idx=charIdxByKind[kind]||0; if(idx>=armedPools[kind].length)return;
    charIdxByKind[kind]=idx+1;
    const spr=armedPools[kind][idx];
    const frame=pose==='hurt'?1:pose.startsWith('idle')?0:pose.startsWith('walk')?1:pose==='windup'?2:3;
    spr.tex.offset.set(frame*.25+.001,.004);
    const h=CHAR_H[kind]||64;
    spr.mesh.visible=true; spr.mat.opacity=blink?.65:1; if(hero)lastHeroOpacity=spr.mat.opacity;
    const bob=pose.startsWith('idle')?Math.sin(G.time*6+walkT)*1.4:0;
    const AC={gorate:1.16,cobra:1.13,cutter:1.22,landlord:1.14}[kind]||1; // v87 armed-idle figure height comp (cutter/landlord shrank 22%)
    const ws=((pose==='windup'||pose==='swing')?1.3:1)*AC; // baked windup weapon reads as mini club: stretch to run/idle length
    spr.mesh.scale.set(face*h*ws*(1.18-y/300),h*(pose==='windup'||pose==='swing'?1.08:1)*AC*(1.18-y/300),1);
    if(spr.mesh.rotation)spr.mesh.rotation.z=0;
    spr.mesh.position.set(x-G.camX,y+z+h/2-9+bob,clamp(y/40,-1,2));
    spr.mesh.renderOrder=hero?150:10+Math.round(80-y);
    if(flash>0)spr.mat.color.setScalar(3.2);else if(kind==='warden')spr.mat.color.setRGB(1.45,1.5,1.65);else if(hero&&kind==='vex')spr.mat.color.setRGB(1.3,.72,1.2);else spr.mat.color.setScalar(1);
    return;
  }
  if(hero&&(kind==='kai'||kind==='vex')&&(pose==='swing'||pose==='idle0')&&weapon in WEAPON_ROW){
    const spr=kaiWeaponPool.find(w=>w.kind===kind&&w.sheet===WEAPON_SHEET[weapon]&&!w.mesh.visible)||kaiWeaponPool[0];
    kaiWeaponIdx++;
    const pr=clamp((0.32-atkT)/0.32,0,1);
    const STYLE={bat:'arc',pipe:'arc',katana:'diag',chain:'whirl',wrench:'chop',crowbar:'chop',bottle:'smash',brick:'throw',soda:'throw',crate:'throw'}[weapon]||'arc';
    const frame=pose==='idle0'?0:
      STYLE==='diag'?[0,0,2,3][clamp(Math.floor(pr*4),0,3)]:      // katana: hold draw, fast diagonal cut
      STYLE==='whirl'?[0,1,2,1][clamp(Math.floor(pr*4),0,3)]:     // chain: circular whirl, loops back
      STYLE==='chop'?[1,1,2,3][clamp(Math.floor(pr*4),0,3)]:      // wrench/crowbar: raised, vertical chop
      STYLE==='smash'?[0,1,2,2][clamp(Math.floor(pr*4),0,3)]:     // bottle: overhead smash, shatter hold
      clamp(Math.floor(pr*4),0,3);                                // bat/pipe horizontal arc, throws
    const row=WEAPON_ROW[weapon];
    spr.tex.offset.set(frame*.25+.001,1-(row+1)*.25+.001); spr.tex.needsUpdate=true;
    const h=CHAR_H[kind];
    spr.mesh.visible=true; spr.mat.opacity=blink?.65:1; if(hero)lastHeroOpacity=spr.mat.opacity;
    const arc=pose==='swing'?Math.sin(pr*Math.PI):0;
    const rot=pose!=='swing'?0:face*({arc:-.22*arc,diag:-.34*pr,whirl:Math.sin(pr*Math.PI*2)*.18,chop:.3*Math.sin(pr*Math.PI),smash:.26*arc,throw:-.12*arc}[STYLE]||0);
    const ox=pose==='swing'?face*({arc:5*arc,diag:7*pr,whirl:2*arc,chop:1,smash:3*arc,throw:4*pr}[STYLE]||0):0;
    const oy=pose==='swing'?({arc:2*arc,diag:-3*pr,whirl:3*arc,chop:5*arc,smash:4*arc,throw:2*arc}[STYLE]||0):0;
    // scale so the FIGURE matches unarmed height exactly (measured idle
    // figure px vs base sheet: kai base 234, vex base 231) — no morphing
    // bigger when holding a weapon; weapon may read slightly shorter.
    const HS=({kai:{katana:1.03,chain:1.02,pipe:1.02,crowbar:1.04,bottle:.94,
        wrench:.95,brick:.96,soda:.95,bat:1.05,crate:1.02},
      vex:{katana:1.14,chain:1.10,pipe:1.14,crowbar:1.11,bottle:1.13,
        wrench:1.10,brick:1.08,soda:1.11,bat:1.20,crate:1.06}}[kind]||{})[weapon]||1;
    spr.mesh.scale.set(face*h*HS*(1.18-y/300),h*HS*(1.18-y/300),1);
    if(spr.mesh.rotation)spr.mesh.rotation.z=rot;
    spr.mesh.position.set(x-G.camX+ox,y+z+h*HS/2-9+oy,clamp(y/40,-1,2));
    spr.mesh.renderOrder=151; // hero weapon in front of every enemy
    if(flash>0)spr.mat.color.setScalar(3.2);else if(kind==='warden')spr.mat.color.setRGB(1.45,1.5,1.65);else if(hero&&kind==='vex')spr.mat.color.setRGB(1.3,.72,1.2);else spr.mat.color.setScalar(1);
    charIdxByKind[kind]=(charIdxByKind[kind]||0)+1;
    return;
  }
  if(pose.startsWith('walk')&&(weapon&&armedRunPools[kind]||runPools[kind])){
    const armed=!!(weapon&&armedRunPools[kind]&&!(hero&&weapon==='crate')&&(!hero||weapon===HERO_SIGNATURE[kind])); // hero non-signature: unarmed run + real weapon prop in fist, never signature sheet
    const pool=armed?armedRunPools[kind]:runPools[kind];
    const idx=charIdxByKind[kind]||0; if(idx>=pool.length)return;
    charIdxByKind[kind]=idx+1;
    const spr=pool[idx];
    const nFrames=armed?ARMED_RUN_FRAMES[kind]:(RUN_FRAMES[kind]||8);
    const frame=Math.floor(walkT*1.5)%nFrames;
    const cols=Math.ceil(nFrames/2); // 2-row repack: top row v=.5, bottom v=0
    spr.tex.offset.set((frame%cols)/cols,frame<cols?.5:0); spr.tex.needsUpdate=true;
    const h=CHAR_H[kind]||64;
    // body bob synced to the stride so the run reads as weight shifting,
    // not a cutout gliding; the held-weapon prop uses the same phase
    const bob=Math.abs(Math.sin(walkT*4.5))*1.6;
    spr.mesh.visible=true; spr.mat.opacity=blink?.65:1; if(hero)lastHeroOpacity=spr.mat.opacity;
    const te=transEase(currentActorKey,pose), dip=0.97+0.03*te;
    const RS=(armed?{bruno:.92,cobra:.93,landlord:.93,gorate:.91,spike:.93,warden:.95,cutter:1.0,kai:1.03,vex:1.0}:{bruno:.87,gorate:.91,spike:.93,cobra:.93,warden:.95,landlord:.96,vex:1.0,cutter:1.01,kai:1.03})[kind]||1.0;
    spr.mesh.scale.set(face*h*RS*((armed?384:288)/256)*(1.18-y/300)/dip,h*RS*(1.18-y/300)*dip,1);
    if(spr.mesh.rotation)spr.mesh.rotation.z=face*0.05*(1-te);
    spr.mesh.position.set(x-G.camX, y+z+h/2-9+bob, clamp(y/40,-1,2));
    spr.mesh.renderOrder=hero?150:10+Math.round(80-y);
    if(flash>0)spr.mat.color.setScalar(3.2);else if(kind==='warden')spr.mat.color.setRGB(1.45,1.5,1.65);else if(hero&&kind==='vex')spr.mat.color.setRGB(1.3,.72,1.2);else spr.mat.color.setScalar(1);
    return;
  }
  const pool=charPools[kind]; if(!pool)return;
  const idx=charIdxByKind[kind]||0; if(idx>=pool.length)return;
  charIdxByKind[kind]=idx+1;
  const spr=pool[idx];
  const cell=poseCell(pose,kind);
  spr.tex.offset.set((cell%4)*.25+.001, 1-(Math.floor(cell/4)+1)*.25+.001);
  const h=CHAR_H[kind]||64, bob=pose.startsWith('idle')?Math.sin(G.time*6)*1.2:0;
  spr.mesh.visible=true; spr.mat.opacity=blink?.65:1; if(hero)lastHeroOpacity=spr.mat.opacity;
  const te2=transEase(currentActorKey,pose), dip2=0.97+0.03*te2;
  spr.mesh.scale.set(face*h*(1.18-y/300)/dip2,h*(1.18-y/300)*dip2,1);
  if(spr.mesh.rotation)spr.mesh.rotation.z=face*0.05*(1-te2);
  spr.mesh.position.set(x-G.camX, y+z+h/2-9+bob, clamp(y/40,-1,2));
  spr.mesh.renderOrder=hero?150:10+Math.round(80-y);
  if(flash>0)spr.mat.color.setScalar(3.2);else if(kind==='warden')spr.mat.color.setRGB(1.45,1.5,1.65);else if(hero&&kind==='vex')spr.mat.color.setRGB(1.3,.72,1.2);else spr.mat.color.setScalar(1);
}
// grounded prop sprites (AI-generated, alpha)
const PROP_SRC={barrel:propBarrel,crate:propCrate,bat:propBat,pipe:propPipe,chain:propChain,
  katana:propKatana,bottle:propBottle,wrench:propWrench,cone:propCone,trashcan:propTrashcan,
  box:propBox,food:propFood,lunchbag:propLunchbag,book:propBook,parcel:propParcel,soda:propSoda,medkit:propMedkit,crowbar:propCrowbar,brick:propBrick};
// longest-dimension length in world units (hero ~62 tall): a bat is ~2/3 body
// everywhere — floor, idle hand and swing all read the same size
const PROP_H={barrel:34,crate:24,bat:30,pipe:30,chain:20,katana:34,bottle:15,wrench:22,cone:26,
  trashcan:32,box:28,food:16,lunchbag:18,book:20,parcel:22,soda:13,medkit:17,crowbar:30,brick:16};
const propTex={};
const PROP_DIMS={barrel:[157,235],crate:[206,212],bat:[246,48],pipe:[238,64],chain:[235,240],
  katana:[256,53],bottle:[256,240],wrench:[250,95],cone:[207,233],trashcan:[198,232],
  box:[218,249],food:[219,131],lunchbag:[219,256],book:[243,256],parcel:[256,183],soda:[102,193],medkit:[229,132],crowbar:[256,75],brick:[232,135]};
for(const [name,src] of Object.entries(PROP_SRC))
  propTex[name]=lazyTexture(src,'prop',...(PROP_DIMS[name]||[256,256]));
const propPools={};
for(const name of Object.keys(PROP_SRC)){
  propPools[name]=[];
  for(let i=0;i<14;i++){
    const mat=new THREE.MeshBasicMaterial({map:propTex[name].cloneTex(),transparent:true,alphaTest:.05,depthWrite:false,depthTest:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    mesh.visible=false; scene.add(mesh);
    propPools[name].push({mesh,mat});
  }
}
const propIdx={};
// shadow ellipse texture
const shadowCv=document.createElement('canvas'); shadowCv.width=128; shadowCv.height=32;
{ const c=shadowCv.getContext('2d');
  c.fillStyle='rgba(0,0,0,.5)';
  c.beginPath(); c.ellipse(64,16,60,13,0,0,7); c.fill();
  c.fillStyle='rgba(0,0,0,.35)';
  c.beginPath(); c.ellipse(64,16,44,9,0,0,7); c.fill(); }
const shadowTex=new THREE.CanvasTexture(shadowCv);
const shadowSprites=[];
for(let i=0;i<48;i++){
  const mat=new THREE.MeshBasicMaterial({map:shadowTex,color:0x000000,transparent:true,opacity:1,depthWrite:false,depthTest:false});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(48,12),mat);
  mesh.visible=false; mesh.renderOrder=9; scene.add(mesh);
  shadowSprites.push(mesh);
}
let shadowSprIdx=0;
function drawShadow(x,y,w=46,dy=-2){
  if(shadowSprIdx>=shadowSprites.length)return;
  const m=shadowSprites[shadowSprIdx++];
  m.visible=true; m.scale.set(w/46,.72,1); // flat contact ellipse on the floor
  m.renderOrder=8+Math.round(80-y); // under own actor, over floor/back lanes, never lost
  m.position.set(x-G.camX,y+dy,-1);
}
// actor feet sit at y-9 (sprite centre y+h/2-9); floor props must share
// that exact base line or they float above the lane / stick to the parapet
const FLOOR_BASE_DY=-9;
// grip point in texture space (fraction of w/h from centre, x right, y up):
// bat/wrench art has handle on the RIGHT, barrel/head on the left;
// pipe/katana/crowbar grip is the LEFT end; chain/bottle grip near the top.
const GRIP_PT={bat:[.38,0],wrench:[.12,0],pipe:[-.35,0],katana:[-.42,0],crowbar:[-.42,0],
  chain:[0,.42],bottle:[0,.3],brick:[0,0],soda:[0,.1],crate:[0,0]};
const HELD_FLIP={bat:-1,wrench:-1}; // handle-right art flipped so barrel/head faces forward
// front-fist position measured on the run sheets (288x256 cells, facing
// right): [dx,dz] in world units from actor origin, before lane scaling.
// Cobra frames 0-3 punch the arm fully forward, fist much further out.
const RUN_FIST={kai:[19,33],spike:[19,33],cobra:[21,33],vex:[19,33],gorate:[22,37],
  bruno:[21,35],warden:[21,39],cutter:[21,35],landlord:[23,41]};
function fistAnchor(kind,walkT,y){
  const f=RUN_FIST[kind]||[20,30], lane=1.18-y/300;
  let dx=f[0],dz=f[1];
  if(kind==='cobra'&&(Math.floor(walkT*1.5)%9)<4){ dx+=9; dz+=4; }
  const bob=Math.abs(Math.sin(walkT*4.5))*1.6+Math.sin(walkT*9)*.8; // fist bob follows stride
  return [dx*lane,(dz+bob)*lane];
}
function heldRot(weapon,face,walkT=0){
  if(weapon==='chain')return Math.sin(walkT*4.5)*.16*face; // coil sways under fist
  if(weapon==='bottle')return -.18*face;
  if(weapon==='brick'||weapon==='soda'||weapon==='crate')return 0;
  return -.5*face; // long weapons diagonal forward-down from the fist
}
function drawPropSprite(name,x,y,z=0,flip=1,front=false,scale=1,rot=0,held=false,opacity=1){
  const pool=propPools[name]; if(!pool)return;
  const idx=propIdx[name]||0; if(idx>=pool.length)return;
  propIdx[name]=idx+1;
  if(propTex[name])propTex[name].ensure(); const spr=pool[idx], img=propTex[name]&&propTex[name].base.image;
  const len=(PROP_H[name]||20)*scale, ar=img&&img.width?img.width/img.height:1;
  const w=ar>=1?len:len*ar, h=ar>=1?len/ar:len;
  spr.mesh.visible=true;
  const effFlip=held?flip*(HELD_FLIP[name]||1):flip;
  spr.mesh.scale.set(effFlip*w,h,1);
  // held: the grip POINT of the art sits exactly in the fist (anchor x,y+z);
  // centre = anchor - R(rot) * (effFlip*gx*w, gy*h)
  const gp=held?(GRIP_PT[name]||[0,0]):[0,0];
  const lx=effFlip*gp[0]*w, ly=gp[1]*h;
  const ox=held?-(Math.cos(rot)*lx-Math.sin(rot)*ly):0;
  const oy=held?-(Math.sin(rot)*lx+Math.cos(rot)*ly):0;
  spr.mesh.position.set(x-G.camX+ox, y+z+(held?0:h/2-2)+oy, clamp(y/40,-1,2));
  spr.mesh.renderOrder=(front?40:6)+Math.round(80-y); if(spr.mesh.rotation)spr.mesh.rotation.z=rot;
  spr.mat.opacity=opacity;
}

// ---------- stage backgrounds (programmatic canvas textures) ----------
function bgTexture(kind, layer){
  const cv=document.createElement('canvas'); cv.width=640; cv.height=180;
  const c=cv.getContext('2d'); c.imageSmoothingEnabled=false;
  const sky=['#0d1020','#141830','#1d2140','#2a2a4a'];
  if(layer===0){
    sky.forEach((col,i)=>px(c,0,i*28,640,28,col));
    for(let i=0;i<90;i++) px(c,irand(0,638),irand(2,80),2,2,PAL.bone);
    if(kind===0){ // rooftop moon + skyline
      c.fillStyle=PAL.bone; c.beginPath(); c.arc(520,42,22,0,7); c.fill();
      c.fillStyle='#141830'; c.beginPath(); c.arc(532,36,19,0,7); c.fill();
      for(let x=0;x<640;x+=46){ const h=irand(38,86); px(c,x,128-h,42,h,'#191c30');
        for(let wy=134-h;wy<120;wy+=11) for(let wx=x+5;wx<x+36;wx+=11) if(Math.random()<.45) px(c,wx,wy,5,6,Math.random()<.7?PAL.gold:PAL.bone); }
    } else if(kind===1){ // alley walls + neon
      px(c,0,20,640,112,'#1c1a26');
      for(let y=28;y<128;y+=14){ px(c,0,y,640,2,'#12121c'); for(let x=(y%28?0:22);x<640;x+=44) px(c,x,y,2,14,'#12121c'); }
      px(c,70,34,120,26,PAL.ink); px(c,76,40,108,4,PAL.red); px(c,76,48,70,4,'#ff7a5a');
      px(c,430,26,96,22,PAL.ink); px(c,436,32,84,4,PAL.teal); px(c,436,40,50,4,PAL.bone);
      px(c,250,18,60,44,'#23232f'); px(c,258,26,44,28,'#2e3a4a');
    } else { // warehouse interior
      px(c,0,0,640,132,'#1a1a22');
      for(let x=20;x<640;x+=120){ px(c,x,0,26,132,'#2a2a36'); px(c,x,0,4,132,'#3a3a4a'); }
      for(let x=60;x<640;x+=120){ px(c,x,14,54,30,'#33404e'); px(c,x+4,18,46,22,'#46586a'); px(c,x+25,14,3,30,PAL.ink); }
      px(c,0,96,640,4,PAL.gold);
    }
  } else {
    // near layer: floor + props, transparent above horizon
    px(c,0,118,640,62,kind===2?'#33333f':'#2c2c38');
    for(let x=0;x<640;x+=40){ px(c,x,118,2,62,'#1c1c26'); }
    for(let y=132;y<180;y+=16) px(c,0,y,640,2,'#22222e');
    px(c,0,118,640,3,'#565668');
    if(kind===0){ // railing + vents + pipes
      for(let x=6;x<640;x+=28) px(c,x,88,3,32,PAL.concrete);
      px(c,0,88,640,3,PAL.grey); px(c,0,102,640,2,PAL.concrete);
      px(c,90,96,54,24,'#3a3a48'); px(c,96,101,42,3,PAL.ink); px(c,96,107,42,3,PAL.ink);
      px(c,470,92,70,28,'#3a3a48'); px(c,478,98,54,3,PAL.ink); px(c,478,105,54,3,PAL.ink);
      px(c,300,78,10,42,PAL.concrete); px(c,296,74,18,8,PAL.grey);
    } else if(kind===1){ // dumpsters, crates, fire escape
      for(const dx of [60,430]){ px(c,dx,92,74,30,'#2f4a3a'); px(c,dx-3,88,80,7,'#3f6a4e'); px(c,dx+8,100,58,3,'#1e3328'); }
      px(c,240,100,30,20,PAL.brown); px(c,248,84,26,18,'#8a5f36');
      for(let x=520;x<630;x+=18) px(c,x,52,3,44,PAL.concrete);
      px(c,515,52,120,3,PAL.grey); px(c,515,72,120,2,PAL.concrete);
    } else { // crates + forklift silhouette
      for(const [cx2,cy2,s] of [[70,86,36],[112,96,28],[470,82,42],[520,98,26]]){
        px(c,cx2,cy2,s,s,PAL.brown); px(c,cx2,cy2,s,5,'#8a5f36'); px(c,cx2,cy2+s-5,s,5,'#54371e'); px(c,cx2+s/2-2,cy2,5,s,'#8a5f36'); }
      px(c,270,96,52,24,PAL.gold); px(c,282,78,26,20,'#b8872e'); px(c,326,72,5,50,PAL.concrete); px(c,326,116,26,4,PAL.grey);
      c.fillStyle=PAL.ink; c.beginPath(); c.arc(284,124,9,0,7); c.arc(314,124,9,0,7); c.fill();
    }
  }
  const t=new THREE.CanvasTexture(cv);
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter; t.generateMipmaps=false;
  t.wrapS=THREE.RepeatWrapping; t.colorSpace=THREE.SRGBColorSpace;
  return t;
}
const BG_IMAGES=[bgRooftop,bgAlley,bgWarehouse,bgSubway,bgDojo];
const BG_DIMS=[[1600,900],[1600,800],[1600,900],[1600,900],[1600,900]];
const bgLazy=BG_IMAGES.map((src,i)=>{ const l=lazyTexture(src,'bg',...BG_DIMS[i]); l.base.wrapS=THREE.RepeatWrapping; l.base.repeat.set(2,1); return l; }); // v86: 640-wide plane tiles 16:9 art twice, no horizontal stretch
const bgImageTex=bgLazy.map(l=>l.base);
function setPortrait(el,kind){
  if(!el||!el.dataset||el.dataset.kind===kind)return;
  el.dataset.kind=kind; el.textContent='';
  el.style.backgroundImage=`url(${PORTRAITS[kind]||portKai})`;
  el.style.backgroundSize='cover';
  el.style.backgroundPosition='center top';
}
setPortrait(document.getElementById('p-portrait'),'kai');
document.getElementById('overlay').style.backgroundImage=
  `linear-gradient(180deg,rgba(10,10,18,.18),rgba(10,10,18,.86)),url(${keyArt})`;
document.getElementById('overlay').style.backgroundSize='cover';
document.getElementById('overlay').style.backgroundPosition='center';
// v76 portrait: dimmed key art behind the stage strip + touch controls,
// so the phone screen is a poster, not a black void around a thin strip
{ const wrap=document.getElementById('wrap');
  if(wrap&&wrap.style){ wrap.style.backgroundImage=
    `linear-gradient(180deg,rgba(7,7,13,.82),rgba(7,7,13,.94)),url(${keyArt})`;
    wrap.style.backgroundSize='cover'; wrap.style.backgroundPosition='center'; } }
const bgLayers=[];
for(let i=0;i<2;i++){
  const tex=i===0?bgImageTex[0]:bgTexture(0,i); tex.repeat.set(1,1);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(640,180),
    new THREE.MeshBasicMaterial({map:tex,transparent:i===1,depthWrite:false}));
  m.position.set(160,90,i===0?-4:-3); scene.add(m);
  if(i===1)m.visible=false;
  bgLayers.push({mesh:m,tex});
}
function setStageBg(kind){
  if(bgLazy[kind])bgLazy[kind].ensure();
  bgLayers[0].tex=bgImageTex[kind]; bgLayers[0].mesh.material.map=bgImageTex[kind];
  bgLayers[0].mesh.material.needsUpdate=true;
  const old=bgLayers[1].tex; bgLayers[1].tex=bgTexture(kind,1);
  bgLayers[1].mesh.material.map=bgLayers[1].tex; bgLayers[1].mesh.material.needsUpdate=true; old.dispose();
}

// ---------- audio: file music + noise-only SFX ----------
// Music is six generated instrumental OGG loops (one per stage + boss).
// There is deliberately no pitched synth music/beep/lead/arp in the game code:
// periodic synth patterns kept being heard as a voice saying "thank you".
let audioCtx=null, muted=false;
const MUSIC_TRACKS=['rooftop','alley','warehouse','station','dojo'];
const MUSIC_BOSS='boss';
const musicBuffers={}, musicLoading={}, musicFailed={};
let musicSource=null, musicGain=null, musicKey='', musicWantedKey='';
function desiredMusicKey(){
  return (G.bossSpawned&&enemies.some(e=>!e.dead))||enemies.some(e=>!e.dead&&TYPES[e.type]?.boss) ? MUSIC_BOSS : (MUSIC_TRACKS[G.stage]||MUSIC_TRACKS[0]);
}
function ensureMusicGain(){
  if(!audioCtx)return null;
  if(!musicGain){ musicGain=audioCtx.createGain(); musicGain.gain.value=0; musicGain.connect(audioCtx.destination); }
  return musicGain;
}
function resolveAssetUrl(entry){
  if(!entry)return Promise.resolve(null);
  if(typeof entry==='string')return Promise.resolve(entry);
  try{ return Promise.resolve(entry()).then(m=>(m&&m.default)||m||null).catch(()=>null); }
  catch(e){ return Promise.resolve(null); }
}
function loadMusicBuffer(key){
  if(musicBuffers[key])return Promise.resolve(musicBuffers[key]);
  if(musicLoading[key])return musicLoading[key];
  if(musicFailed[key]&&performance.now()-musicFailed[key]<20000)return Promise.resolve(null); // retry after 20s, never a hot loop
  if(!audioCtx||typeof fetch==='undefined')return Promise.resolve(null);
  // lazy glob: only this track's chunk/URL resolves, nothing at boot;
  // any fetch/decode failure (OGG unsupported etc.) = silence, game runs on
  musicLoading[key]=resolveAssetUrl(MUSIC_FILES['./assets/music/'+key+'.ogg'])
    .then(url=>{ if(!url)throw new Error('no music url'); return fetch(url); })
    .then(r=>{ if(!r.ok)throw new Error('music '+r.status); return r.arrayBuffer(); })
    .then(data=>audioCtx.decodeAudioData(data))
    .then(buf=>{ musicBuffers[key]=buf; delete musicLoading[key]; updateMusic(); return buf; })
    .catch(()=>{ delete musicLoading[key]; musicFailed[key]=performance.now(); return null; });
  return musicLoading[key];
}
function stopMusicSource(fade=0){
  if(!musicSource)return;
  const src=musicSource, g=src._gain;
  try{ src.onended=null;
    if(fade>0&&g&&audioCtx){ g.gain.setTargetAtTime(0,audioCtx.currentTime,fade/3); setTimeout(()=>{try{src.stop();src.disconnect();g.disconnect();}catch(e){}},fade*1000+150); }
    else { src.stop(); src.disconnect(); if(g)g.disconnect(); }
  }catch(e){}
  musicSource=null; musicKey='';
}
function updateMusic(){
  if(!audioCtx||typeof audioUnlocked==='undefined'||!audioUnlocked)return;
  const gain=ensureMusicGain(); if(!gain)return;
  const key=desiredMusicKey(); musicWantedKey=key;
  const audible=(G.mode==='play'||G.mode==='cutscene')&&!G.paused&&!muted;
  const target=!audible?0:(typeof dialogueActive==='function'&&(dialogueActive()||(typeof cutsceneActive==='function'&&cutsceneActive())) ? .05 : .32);
  try{ gain.gain.setTargetAtTime(target,audioCtx.currentTime,.12); }catch(e){ gain.gain.value=target; }
  if(!audible&&musicKey&&musicKey!==key)stopMusicSource();
  if(!audible)return;
  // Preload the boss and next-stage loops so transitions do not fall silent.
  if(key!==MUSIC_BOSS)loadMusicBuffer(MUSIC_BOSS);
  if(G.stage+1<MUSIC_TRACKS.length)loadMusicBuffer(MUSIC_TRACKS[G.stage+1]);
  if(musicKey===key&&musicSource)return;
  if(!musicBuffers[key]){ loadMusicBuffer(key); return; }
  stopMusicSource(.45); // v87 crossfade stage<->boss, no hard cut
  try{
    const src=audioCtx.createBufferSource();
    src.buffer=musicBuffers[key]; src.loop=true; // exact-length instrumental file loop
    const sg=audioCtx.createGain(); sg.gain.value=0; sg.gain.setTargetAtTime(1,audioCtx.currentTime,.15);
    src.connect(sg); sg.connect(gain); src._gain=sg; src.start();
    musicSource=src; musicKey=key;
  }catch(e){ musicSource=null; musicKey=''; }
}
setInterval(updateMusic,250);
// SFX: loud layered impacts (noise snap + short body thump + whoosh).
// v74 punch was a 0.07-gain lowpassed noise puff under loud music —
// inaudible on a phone speaker. Impacts now peak near 0.8 through a
// master gain, with midrange snap a phone speaker can actually reproduce.
// Still no melodic/two-note contours anywhere (voice-artifact hunt v67-72).
let sfxGain=null; const sfxStats={count:0,last:'',peak:0};
function ensureSfxGain(){
  if(!audioCtx)return null;
  if(!sfxGain){ sfxGain=audioCtx.createGain(); sfxGain.gain.value=.9;
    // v76 limiter: recorded weapon-hit peaked at 1.0 (clipping) — a fast
    // compressor keeps impacts loud on phone speakers without distortion
    try{ const comp=audioCtx.createDynamicsCompressor();
      comp.threshold.value=-14; comp.knee.value=6; comp.ratio.value=12;
      comp.attack.value=.002; comp.release.value=.12;
      sfxGain.connect(comp); comp.connect(audioCtx.destination);
    }catch(e){ sfxGain.connect(audioCtx.destination); } }
  return sfxGain;
}
function sfxCtx(){
  if(muted)return null;
  try{ audioCtx ??= new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; }
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
  return ensureSfxGain()?audioCtx:null;
}
function noiseBurst(dur,vol,freq,type='bandpass',q=.8){
  const ctx=sfxCtx(); if(!ctx)return;
  try{ const n=Math.max(1,ctx.sampleRate*dur|0), buf=ctx.createBuffer(1,n,ctx.sampleRate),
    d=buf.getChannelData(0); for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
    const src=ctx.createBufferSource(); src.buffer=buf;
    const f=ctx.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q;
    const g=ctx.createGain(); const duck=(typeof dialogueActive==='function'&&dialogueActive())?.35:1;
    g.gain.setValueAtTime(vol*duck,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+dur);
    src.connect(f); f.connect(g); g.connect(sfxGain); src.start();
    sfxStats.count++; sfxStats.peak=Math.max(sfxStats.peak,vol*duck);
  }catch(e){}
}
function thump(f0,f1,dur,vol){
  const ctx=sfxCtx(); if(!ctx)return;
  try{ const o=ctx.createOscillator(), g=ctx.createGain();
    o.type='sine'; o.frequency.setValueAtTime(f0,ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),ctx.currentTime+dur);
    const duck=(typeof dialogueActive==='function'&&dialogueActive())?.35:1;
    g.gain.setValueAtTime(vol*duck,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+dur);
    o.connect(g); g.connect(sfxGain); o.start(); o.stop(ctx.currentTime+dur+.02);
    sfxStats.count++; sfxStats.peak=Math.max(sfxStats.peak,vol*duck);
  }catch(e){}
}
function whoosh(vol=.22){
  const ctx=sfxCtx(); if(!ctx)return;
  try{ const dur=.14, n=ctx.sampleRate*dur|0, buf=ctx.createBuffer(1,n,ctx.sampleRate),
    d=buf.getChannelData(0); for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
    const src=ctx.createBufferSource(); src.buffer=buf;
    const f=ctx.createBiquadFilter(); f.type='bandpass'; f.Q.value=1.4;
    f.frequency.setValueAtTime(500,ctx.currentTime);
    f.frequency.exponentialRampToValueAtTime(2400,ctx.currentTime+dur);
    const g=ctx.createGain(); g.gain.value=vol;
    src.connect(f); f.connect(g); g.connect(sfxGain); src.start();
    sfxStats.count++; sfxStats.last='whoosh';
  }catch(e){}
}
function perc(dur=.05,vol=.05,hi=true){ noiseBurst(dur,Math.min(.85,vol*7),hi?5200:900,hi?'highpass':'bandpass'); }
const SFX={
  punch:()=>{ sfxStats.last='punch'; noiseBurst(.1,.92,950); thump(160,52,.13,.82); whoosh(.1); },
  kick:()=>{ sfxStats.last='kick'; noiseBurst(.11,.8,750); thump(115,42,.15,.8); },
  weapon:()=>{ sfxStats.last='weapon'; noiseBurst(.1,.85,2100); noiseBurst(.16,.5,4200,'highpass'); thump(180,60,.12,.6); },
  heavy:()=>{ sfxStats.last='heavy'; noiseBurst(.16,.9,650); thump(100,36,.2,.9); },
  whiff:()=>whoosh(.2),
  hurt:()=>{ sfxStats.last='hurt'; noiseBurst(.1,.65,900); thump(190,70,.12,.55); },
  block:()=>{ sfxStats.last='block'; noiseBurst(.07,.6,2600); thump(260,120,.07,.4); },
  pickup:()=>{ sfxStats.last='pickup'; noiseBurst(.07,.55,3200,'highpass'); thump(420,660,.09,.35); },
  down:()=>{ sfxStats.last='down'; noiseBurst(.22,.85,420,'lowpass'); thump(90,32,.26,.9); },
  jump:()=>whoosh(.13),
  boss:()=>{ sfxStats.last='boss'; noiseBurst(.35,.85,300,'lowpass'); thump(70,34,.4,.9); },
  clear:()=>{ sfxStats.last='clear'; noiseBurst(.18,.6,3400,'highpass'); thump(330,520,.18,.45); },
  specialCharge:()=>{ sfxStats.last='specialCharge'; thump(90,420,.34,.5); whoosh(.16); },
  specialHit:()=>{ sfxStats.last='specialHit'; noiseBurst(.14,.95,620); thump(105,34,.2,.95); whoosh(.24); }
};

// ---------- input ----------
const keys={}, pressed={};
if(typeof navigator!=='undefined' && navigator.maxTouchPoints>0 && document.body) document.body.classList.add('touch');
// v88 touch input rewrite (user: hero moves by itself, HIT dead).
// Root cause of the old per-button handlers: pointerup was only heard
// ON the button. Slide a thumb off a button and lift outside it (or
// the button hides under dialogue / moves on rotate) and the button
// never got pointerup: the direction stayed true forever (hero walks
// by itself) and a stuck-true KeyZ meant later HIT taps never became
// `pressed` again (HIT dead). Now every pointer is tracked globally
// on window: down/move/up/cancel anywhere, hit-tested per move, and
// keys are recomputed from the live pointer map + keyboard set, so a
// release can never be missed and no key can stick.
const touchPointers=new Map(); // pointerId -> key code | null (slid off)
const keyboardKeys=new Set();
function syncKeys(){
  const want=new Set(keyboardKeys);
  for(const code of touchPointers.values())if(code)want.add(code);
  for(const code of want)keys[code]=true;
  for(const code in keys)if(!want.has(code))keys[code]=false;
}
function clearAllInput(){
  touchPointers.clear(); keyboardKeys.clear();
  for(const k in pressed)delete pressed[k];
  syncKeys();
}
function touchBtnAt(x,y){
  const el=document.elementFromPoint&&document.elementFromPoint(x,y);
  const btn=el&&el.closest?el.closest('#touch-ui .tbtn'):null;
  return btn?btn.dataset.key:null;
}
addEventListener('pointerdown',e=>{
  const btn=e.target&&e.target.closest?e.target.closest('#touch-ui .tbtn'):null;
  if(!btn)return;
  e.preventDefault();
  const code=btn.dataset.key;
  touchPointers.set(e.pointerId,code);
  pressed[code]=true; // every fresh finger on a button is a fresh press
  syncKeys();
},{passive:false});
addEventListener('pointermove',e=>{
  if(!touchPointers.has(e.pointerId))return;
  e.preventDefault();
  const code=touchBtnAt(e.clientX,e.clientY); // slide thumb between buttons / off
  if(code!==touchPointers.get(e.pointerId)){
    touchPointers.set(e.pointerId,code);
    if(code)pressed[code]=true;
    syncKeys();
  }
},{passive:false});
const releasePointer=e=>{
  if(!touchPointers.has(e.pointerId))return;
  touchPointers.delete(e.pointerId);
  syncKeys();
};
addEventListener('pointerup',releasePointer);
addEventListener('pointercancel',releasePointer);
// Belt and braces: when the last finger leaves the glass, no touch key
// may survive, even if a pointerup was swallowed by the browser/OS.
const touchGone=e=>{ if(e.touches&&e.touches.length===0){ touchPointers.clear(); syncKeys(); } };
addEventListener('touchend',touchGone,{passive:true});
addEventListener('touchcancel',touchGone,{passive:true});
const _tui=document.getElementById('touch-ui');
if(_tui&&_tui.addEventListener)_tui.addEventListener('contextmenu',e=>e.preventDefault());
const _ov=document.getElementById('overlay');
if(_ov.addEventListener)_ov.addEventListener('pointerdown',e=>{
  if(e.target&&e.target.closest&&e.target.closest('.hero-card'))return; // selecting, not starting
  if(G.mode==='title'||G.mode==='over'||G.mode==='win') pressed.Enter=true;
});
const _sb=document.getElementById('start-btn');
if(_sb&&_sb.addEventListener)_sb.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); pressed.Enter=true; });
addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter'].includes(e.code)) e.preventDefault();
  if(!keyboardKeys.has(e.code)) pressed[e.code]=true;
  keyboardKeys.add(e.code); syncKeys();
});
addEventListener('keyup',e=>{ keyboardKeys.delete(e.code); syncKeys(); });
let windowFocused=true;
function onWindowBlur(){ windowFocused=false;
  clearAllInput();
  if(typeof stopBlips==='function')stopBlips();
  if(G.mode==='play'&&!dialogueActive())setPaused(true);
}
addEventListener('blur',onWindowBlur);
addEventListener('focus',()=>{windowFocused=true;});
if(typeof document!=='undefined'&&document.addEventListener)
  document.addEventListener('visibilitychange',()=>{ if(document.hidden)onWindowBlur(); else windowFocused=true; });

// ---------- game data ----------
const TYPES={
  spike:{name:'SPIKE',hp:42,speed:34,dmg:6,score:100,scale:1,range:30,windup:.55,cd:1.5,weapon:'bat'},
  cobra:{name:'COBRA',hp:34,speed:62,dmg:6,score:150,scale:.96,range:28,windup:.28,cd:1.1,weapon:'wrench'},
  gorate:{name:'GORATE',hp:95,speed:24,dmg:14,score:300,scale:1.18,range:34,windup:.7,cd:1.9,weapon:'chain',heavy:true},
  bruno:{name:'BRUNO',hp:120,speed:27,dmg:15,score:350,scale:1.22,range:36,windup:.62,cd:1.8,weapon:'wrench',heavy:true},
  warden:{name:'WARDEN',hp:340,speed:40,dmg:18,score:1500,scale:1.35,range:42,windup:.52,cd:1.05,weapon:'crowbar',boss:true,heavy:true,poise:58},
  cutter:{name:'CUTTER',hp:300,speed:82,dmg:14,score:2000,scale:1.12,range:36,windup:.38,cd:.8,weapon:'katana',boss:true,poise:40},
  landlord:{name:'THE LANDLORD',hp:500,speed:27,dmg:23,score:3000,scale:1.55,range:48,windup:.72,cd:1.35,weapon:'bat',boss:true,heavy:true,poise:82}
};
const STAGES=[
  {name:'STAGE 1 - ROOFTOP', bg:0, length:1500, boss:'warden',
   waves:[['spike','spike'],['spike','spike','cobra'],['cobra','spike','spike'],['spike','cobra','gorate']]},
  {name:'STAGE 2 - ALLEY', bg:1, length:1500, boss:'cutter',
   waves:[['cobra','cobra','spike'],['spike','gorate','cobra'],['cobra','cobra','cobra','spike'],['gorate','cobra','spike','cobra']]},
  {name:'STAGE 3 - WAREHOUSE', bg:2, length:1500, boss:'warden',
   waves:[['gorate','cobra','spike'],['cobra','gorate','spike'],['gorate','bruno','spike'],['cobra','spike','gorate','bruno']]},
  {name:'STAGE 4 - STATION', bg:3, length:1500, boss:'cutter',
   waves:[['cobra','cobra','spike'],['bruno','cobra','spike'],['cobra','gorate','bruno'],['bruno','cobra','spike','gorate']]},
  {name:'STAGE 5 - DOJO', bg:4, length:1500, boss:'landlord',
   waves:[['cobra','bruno','spike'],['gorate','cobra','bruno'],['bruno','bruno','cobra'],['cobra','gorate','bruno','spike']]}
];
const WEAPONS={
  bat:{name:'BAT',dmg:16,range:46,dur:7,knock:150,cd:.42},
  pipe:{name:'PIPE',dmg:12,range:40,dur:8,knock:70,cd:.28,stunned:.9},
  crate:{name:'CRATE',dmg:20,range:200,dur:1,knock:180,cd:.4,thrown:true},
  chain:{name:'CHAIN',dmg:13,range:52,dur:6,knock:110,cd:.36},
  katana:{name:'KATANA',dmg:18,range:48,dur:5,knock:90,cd:.34}, // v86: was 2x DPS outlier
  bottle:{name:'BOTTLE',dmg:14,range:36,dur:2,knock:80,cd:.26,stunned:.6},
  wrench:{name:'WRENCH',dmg:15,range:38,dur:8,knock:120,cd:.34},
  crowbar:{name:'CROWBAR',dmg:17,range:44,dur:7,knock:140,cd:.38},
  brick:{name:'BRICK',dmg:18,range:200,dur:1,knock:160,cd:.4,thrown:true},
  soda:{name:'SODA CAN',dmg:10,range:200,dur:1,knock:60,cd:.32,thrown:true,stunned:.5}
};
const DROP_WEAPONS=['bat','pipe','chain','katana','bottle','wrench','crowbar','brick','soda','crate'];

// ---------- state ----------
const G={
  mode:'title', stage:0, wave:-1, camX:0, gateX:0, score:0, lives:3, timer:99,
  hitStop:0, shake:0, msgT:0, bossCardT:0, time:0, stageT:0, clearT:0,
  firstFrameMs:0, jsMs:0, fps:60, debug:false, bossSpawned:false, goArrow:false, meter:0, hits:0, hitsT:0, paused:false, lastGain:0
};
const HEROES={
  kai:{name:'KAI',maxHp:100,speed:104,dmgMul:1,cdMul:1},
  vex:{name:'VEX',maxHp:85,speed:134,dmgMul:.82,cdMul:.82}
};
const player={kind:'kai',x:70,y:44,z:0,vx:0,vy:0,vz:0,mvx:0,mvy:0,hp:100,maxHp:100,face:1,state:'idle',t:0,
  combo:0,comboT:0,atkCd:0,dashCd:0,iframes:0,flash:0,weapon:null,weaponDur:0,grabbed:null,walkT:0,dead:false,spHit1:false,spHit2:false,guard:100};
let enemies=[], drops=[], projectiles=[], sparks=[], particles=[], barrels=[];
const LANE_MIN=26,LANE_MAX=52; // floor only: feet y-9<=43, ring y-2<=50, below parapet face on every stage bg
const sprPool=[]; for(let i=0;i<36;i++) sprPool.push(makeSprite());
const shadowPool=[]; for(let i=0;i<20;i++){ const s=makeSprite(34,42); setFrame(s,'shadow'); shadowPool.push(s); }

function showMsg(text,dur=1.4){ const m=$('message'); m.textContent=text; m.style.opacity=1; G.msgT=Math.min(dur,1.2);
  if(m.classList)m.classList.toggle('cut-label',G.mode==='cutscene'); } // scene captions small, fight banners big
function addSpark(x,y,z=26){ sparks.push({x,y,z,t:.12}); }
function addParticles(x,y,n=8,col=null){ for(let i=0;i<n;i++) particles.push({x,y,z:rand(14,32),vx:rand(-45,45),vy:rand(-8,8),vz:rand(0,42),t:rand(.15,.32),col}); }
function findSpawnSpot(x,y){
  // never spawn stacked on another enemy or inside a barrel/prop;
  // try lane shifts before X shifts so wave X-stagger survives
  const offs=[[0,0],[0,16],[0,-16],[58,0],[-58,0],[58,16],[-58,-16],[116,0],[-116,0],[116,16],[174,0]];
  for(const [ox,oy] of offs){
    const cx=clamp(x+ox,30,STAGES[G.stage].length-30), cy=clamp(y+oy,LANE_MIN,LANE_MAX);
    const hitEnemy=enemies.some(o=>!o.dead&&Math.abs(o.x-cx)<48&&Math.abs(o.y-cy)<15);
    const hitProp=barrels.some(b=>!b.dead&&Math.abs(b.x-cx)<42&&Math.abs(b.y-cy)<15);
    if(!hitEnemy&&!hitProp)return [cx,cy];
  }
  return [clamp(x,30,STAGES[G.stage].length-30),clamp(y,LANE_MIN,LANE_MAX)];
}
function spawnEnemy(type,x,y){
  if(type==='vex'||!TYPES[type])type='cobra'; // v85 hard guard: Vex is hero-only, never an enemy
  const d=TYPES[type];
  [x,y]=findSpawnSpot(x,y??rand(32,50));
  const slotIdx=enemies.filter(o=>!o.dead).length;
  const e={kind:type,type,x,y,z:0,vx:0,vy:0,vz:0,mvx:0,mvy:0,hp:d.hp,maxHp:d.hp,face:-1,
    slotSide:d.boss?1:(slotIdx%2===0?1:-1), slotLane:d.boss?0:[-10,8,-4,11,-11,5][slotIdx%6],
    state:'enter',t:0,atkCd:rand(1,1.9),flash:0,iframes:0,stunned:0,downT:0,walkT:rand(0,9),
    weapon:{spike:'bat',cobra:'wrench',gorate:'chain',bruno:'wrench',warden:'crowbar',cutter:'katana',landlord:'bat'}[type]||'bat',hasWeapon:true,phase:1,minionsCalled:false,token:false,dead:false,hitDone:false,poise:0,poiseMax:d.poise||0,specialCd:2.2,atkKind:'normal',comboLeft:0,blockCd:0};
  enemies.push(e); return e;
}
function spawnWave(){
  const st=STAGES[G.stage];
  G.wave++;
  if(G.wave>=st.waves.length){ spawnBoss(); return; }
  G.gateX = 320 + G.wave*300;
  const comp=st.waves[G.wave];
  comp.forEach((type,i)=>{
    // wide X stagger + distinct lanes; findSpawnSpot also clears props/enemies
    spawnEnemy(type, clamp(player.x+185+i*58,30,st.length-30), [32,48,38,52][i%4]);
  });
  G.timer=99; G.lastClear=G.time;
  G.pendingWaveMsg='WAVE '+(G.wave+1); // shown after any dialogue that follows, never expires behind it
  if(G.wave===2)showScene('mid'); // mid-stage story beat, fight freezes
}
function spawnBoss(){
  G.timer=99; G.lastClear=G.time;
  G.msgT=0; $('message').style.opacity=0; // boss banner only: no WAVE/stage banner doubled over it
  const st=STAGES[G.stage];
  G.bossSpawned=true; G.gateX=st.length-60;
  const b=spawnEnemy(st.boss, Math.min(player.x+150,G.camX+255,st.length-70), 46);
  // repeat bosses return stronger: stage3 Warden / stage4 Cutter are
  // rematches, not the same easy fight with a new background
  const rematch=(G.stage===2||G.stage===3)?1.35:1; // final Landlord already tuned, no double-scale
  if(rematch>1){ b.maxHp=b.hp=Math.round(b.maxHp*rematch); b.poiseMax=Math.round(b.poiseMax*1.25); b.dmgMul=1.18; }
  b.state='bossintro'; b.t=.45;
  $('boss-card-name').textContent=TYPES[st.boss].name;
  $('boss-card').style.display='flex'; G.bossCardT=1.2; SFX.boss();
  $('boss-bar-wrap').style.display='none'; $('boss-name').textContent=TYPES[st.boss].name;
  showScene('boss'); // boss intro dialogue; bossintro state waits behind it
}
// ---------- story dialogue: animated portraits + voice blips (no dub) ----------
let dlgLines=[],dlgIdx=0,dlgChars=0,dlgTimer=null,dlgOnEnd=null,dlgSpeakerKind=null,dlgGuardAt=0;
let audioUnlocked=false, dlgShownAt=0, blipCount=0, blipNodes=[];
const VOICE_BLIP={kai:[520,'square'],vex:[740,'triangle'],spike:[300,'sawtooth'],cobra:[380,'square'],
  gorate:[210,'sawtooth'],bruno:[190,'triangle'],warden:[240,'square'],cutter:[460,'triangle'],landlord:[168,'sawtooth'],ibu:[430,'triangle'],rara:[880,'sine']};
function unlockAudio(){ audioUnlocked=true;
  try{ audioCtx ??= new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended')audioCtx.resume(); updateMusic(); }catch(e){} }
addEventListener('pointerdown',unlockAudio);
addEventListener('touchstart',unlockAudio,{passive:true});
addEventListener('keydown',unlockAudio);
function dialogueActive(){ return dlgIdx<dlgLines.length; }
function sceneLines(scene,stage=G.stage){
  const hero=player.kind==='vex'?'vex':'kai';
  if(scene==='ending')return SCENES[hero+'Ending']||[];
  return SCENES[hero]?.[stage]?.[scene]||[];
}
function dialogueVisible(){
  const d=$('dialogue');
  return dialogueActive()&&!!d&&d.style.display==='flex';
}
function stopBlips(){ for(const n of blipNodes){ try{n.stop()}catch(e){} } blipNodes=[]; }
function voiceBlip(kind,expr){
  if(muted||!audioUnlocked||!windowFocused||(typeof document!=='undefined'&&document.hidden)||!(dialogueVisible()||(typeof cutsceneVisible==='function'&&cutsceneVisible())))return;
  try{ audioCtx ??= new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const [base,wave]=VOICE_BLIP[kind]||VOICE_BLIP.kai;
    const mul=expr==='angry'?1.18:expr==='happy'?1.12:expr==='sad'||expr==='hurt'?.88:expr==='shock'?1.3:expr==='smug'?.94:1;
    const t=audioCtx.currentTime, o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=wave; o.frequency.setValueAtTime(base*mul*(0.94+Math.random()*0.12),t);
    o.frequency.exponentialRampToValueAtTime(base*mul*0.82,t+0.055);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.045,t+0.008);
    g.gain.exponentialRampToValueAtTime(0.0001,t+0.06);
    o.connect(g); g.connect(ensureSfxGain()||audioCtx.destination); o.start(t); o.stop(t+0.07);
    blipNodes.push(o); o.onended=()=>{ blipNodes=blipNodes.filter(n=>n!==o); };
    blipCount++;
  }catch(e){}
}
function showScene(scene,onEnd=null,stage=G.stage){
  const lines=sceneLines(scene,stage);
  if(!lines.length){ if(onEnd)onEnd(); return false; }
  dlgLines=lines; dlgIdx=0; dlgOnEnd=onEnd; dlgShownAt=performance.now(); delete pressed.Enter; delete pressed.Space;
  if(typeof document!=='undefined'&&document.body&&document.body.classList)
    document.body.classList.add('dialogue-on');
  const bars=$('dlg-bars'); if(bars&&bars.classList)bars.classList.add('on');
  renderDialogue(); return true;
}
function showDialogue(idx){ return showScene('intro',null,idx); }
function endDialogue(){
  if(dlgTimer){ clearInterval(dlgTimer); dlgTimer=null; }
  stopBlips();
  const d=$('dialogue'); if(d){ d.style.display='none'; if(d.classList)d.classList.remove('speaking'); }
  const bars=$('dlg-bars'); if(bars&&bars.classList)bars.classList.remove('on');
  if(typeof document!=='undefined'&&document.body&&document.body.classList)
    document.body.classList.remove('dialogue-on');
  dlgSpeakerKind=null;
  const cb=dlgOnEnd; dlgOnEnd=null; if(cb)cb();
}
function setDlgPortrait(kind){ const el=$('dlg-portrait'); if(!el)return;
  el.style.backgroundImage=`url(${PORTRAITS[kind]||portKai})`;
  // Ibu/Rara portraits are transparent with a small face bbox: zoom in
  const fam=(kind==='ibu'||kind==='rara');
  el.style.backgroundSize=fam?'240%':'cover'; el.style.backgroundPosition=fam?'50% 0%':'center top'; }
function renderDialogue(){
  const line=dlgLines[dlgIdx]; if(!line)return;
  dlgShownAt=performance.now(); // per-line guard: fight tap mash cannot skip story
  const [kind,name,text,en,expr]=line;
  dlgSpeakerKind=kind;
  const d=$('dialogue'); if(!d)return;
  d.style.display='flex';
  if(d.classList){ d.className='expr-'+(expr||'idle')+' speaking'; }
  d.style.animation='none'; void d.offsetWidth; d.style.animation='';
  setDlgPortrait(kind);
  $('dlg-name').textContent=name+((kind!==player.kind&&kind!=='ibu'&&kind!=='rara'&&!enemies.some(e=>!e.dead&&e.type===kind))?' · OFF-SCREEN':''); // v87 boss intro voice before boss spawns
  const enEl=$('dlg-en'); if(enEl)enEl.textContent='';
  dlgChars=0; $('dlg-text').textContent='';
  if(dlgTimer)clearInterval(dlgTimer);
  dlgTimer=setInterval(()=>{
    if(!windowFocused||document.hidden)return;
    dlgChars++;
    if(dlgChars%3===0&&!/\s/.test(text[dlgChars-1]||''))voiceBlip(kind,expr);
    $('dlg-text').textContent=text.slice(0,dlgChars);
    if(enEl)enEl.textContent=(en||'').slice(0,Math.ceil((en||'').length*dlgChars/Math.max(1,text.length))); // EN reveals with ID typewriter, no spoiler
    if(dlgChars>=text.length){ clearInterval(dlgTimer); dlgTimer=null;
      if(d.classList)d.classList.remove('speaking'); }
  },18);
}
function advanceDialogue(){
  if(!dialogueActive())return;
  if(performance.now()-dlgGuardAt<450)return;
  const text=dlgLines[dlgIdx][2];
  if(dlgChars<text.length){ dlgGuardAt=performance.now();
    stopBlips(); dlgChars=text.length; $('dlg-text').textContent=text; const _en=$('dlg-en'); if(_en)_en.textContent=dlgLines[dlgIdx][3]||'';
    if(dlgTimer){ clearInterval(dlgTimer); dlgTimer=null; }
    const d=$('dialogue'); if(d&&d.classList)d.classList.remove('speaking');
    return;
  }
  dlgIdx++;
  if(!dialogueActive())endDialogue(); else renderDialogue();
}
function skipDialogue(suppressCallback=false){
  if(!dialogueActive())return;
  dlgIdx=dlgLines.length;
  if(suppressCallback)dlgOnEnd=null; // menu/restart must not trigger clear->next-stage
  endDialogue();
}
addEventListener('keydown',e=>{
  if((e.code==='Enter'||e.code==='Space')&&typeof cutsceneActive==='function'&&cutsceneActive()){
    if(e.preventDefault)e.preventDefault(); delete pressed.Enter; delete pressed.Space;
    if(!e.repeat)advanceCutscene(); return; }
  if(dlgIdx<dlgLines.length&&(e.code==='Enter'||e.code==='Space')){ if(e.preventDefault)e.preventDefault(); delete pressed.Enter; delete pressed.Space; if(!e.repeat&&performance.now()-dlgShownAt>=450)advanceDialogue(); }
});
{ const _stage=typeof document!=='undefined'&&document.getElementById('stage');
  if(_stage&&_stage.addEventListener)_stage.addEventListener('click',e=>{
    if(typeof cutsceneActive==='function'&&cutsceneActive()&&!(e.target&&e.target.closest&&e.target.closest('#dialogue')))advanceCutscene(); });
  const _dlg=typeof document!=='undefined'&&document.getElementById('dialogue');
  if(_dlg&&_dlg.addEventListener)_dlg.addEventListener('click',()=>{
    if(typeof cutsceneActive==='function'&&cutsceneActive()){ advanceCutscene(); return; }
    if(performance.now()-dlgShownAt<450)return; // start tap fall-through guard
    advanceDialogue(); });
  const _skip=typeof document!=='undefined'&&document.getElementById('dlg-skip');
  if(_skip&&_skip.addEventListener)_skip.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); if(typeof cutsceneActive==='function'&&cutsceneActive())skipCutscene(); else skipDialogue(); });
 }
// ---------- animated story cutscenes (v83) ----------
// In-engine animated scenes, not an external video file: the exact same
// sprites/backgrounds as gameplay, scripted actors, camera pan + parallax,
// typewriter line with per-character voice blips. Opening shows WHY the
// fight happens (Kai delivering his last package -> gang extorting a shop
// -> meal bag snatched -> chase to the rooftop; Vex, Rara, the forged
// debt book, Cutter -> rooftop). Stage transitions show the travel between
// locations instead of teleporting. Skippable; tap/Enter advances one shot
// with the same 700ms anti-leak guard as dialogue.
let cutShots=[],cutIdx=0,cutT=0,cutOnEnd=null,cutTimer=null,cutShownAt=0,cutShakeDone=false,cutChars=0,cutGuardAt=0;
const openingSeen={kai:false,vex:false};
function cutsceneActive(){ return cutIdx<cutShots.length; }
function cutsceneVisible(){ const d=$('dialogue'); return cutsceneActive()&&!!d&&d.style.display==='flex'; }
function cutsceneInfo(){ return {active:cutsceneActive(),shot:cutIdx,total:cutShots.length,
  label:cutShots[cutIdx]?.label||'',line:cutShots[cutIdx]?.line?.[2]||'',t:cutT}; }
const _lerp2=(a,b,t)=>a+(b-a)*t;
const _smooth=t=>{ t=clamp(t,0,1); return t*t*(3-2*t); };
function _segVal(v,frac,delay=0,span=1){
  if(!Array.isArray(v))return v;
  const t=_smooth((frac-delay)/span);
  return _lerp2(v[0],v[1],t);
}
function _atVal(v,frac,fallback){
  if(!Array.isArray(v)||!Array.isArray(v[0]))return v??fallback;
  let out=fallback; for(const [at,val] of v)if(frac>=at)out=val; return out;
}
function openingShots(hero){
  if(hero==='vex')return [
    {bg:1,cam:[0,40],dur:4.8,label:'HOME - RARA WAITS AT THE DOOR',
     actors:[{k:'rara',x:235,y:44,face:-1,pose:'worried'},
             {k:'vex',x:[60,150],y:44,face:1,pose:[[0,'walk0'],[.7,'idle0']],weapon:'katana'}],
     line:['rara','RARA','Vex... the Blackout people came again today. I\u2019m scared.','','sad']},
    {bg:0,cam:[70,10],dur:4.6,label:'BEFORE MIDNIGHT - BLACKOUT ROOFTOP',
     actors:[{k:'vex',x:[215,185],y:44,face:-1,pose:'idle0',weapon:'katana'}],
     line:['vex','VEX','This rooftop was my territory. I guarded it for the Blackout.','','sad']},
    {bg:1,cam:[0,45],dur:5.2,label:'ONE WEEK AGO - SHOP ALLEY',
     actors:[{k:'vex',x:95,y:44,face:1,pose:'idle0'},
             {k:'cutter',x:235,y:44,face:-1,pose:'idle0',weapon:'katana',prop:'book',propScale:.5},
             {k:'spike',x:282,y:38,face:-1,pose:'idle0',weapon:'bat'}],
     props:[{name:'crate',x:150,y:36},{name:'barrel',x:175,y:34}],
     line:['cutter','CUTTER','Your family debt book is mine, Vex. Rara stays safe if you obey.','','smug']},
    {bg:1,cam:[45,95],dur:5.0,label:'A DEBT THAT NEVER EXISTED',
     actors:[{k:'vex',x:[95,125],y:44,face:1,pose:[[0,'idle0'],[.55,'hurt'],[.8,'idle0']]},
             {k:'cutter',x:[235,355],y:44,face:1,pose:[[0,'idle0'],[.45,'walk0']],weapon:'katana',prop:'book',propScale:.5},
             {k:'spike',x:[282,385],y:38,face:1,pose:[[0,'idle0'],[.45,'walk0']],weapon:'bat'}],
     line:['vex','VEX','The debt is forged. You wrote it, then you collect it.','','angry']},
    {bg:0,cam:[0,110],dur:4.8,label:'TONIGHT - VEX QUITS THE GANG',
     actors:[{k:'vex',x:[-35,205],y:44,face:1,pose:'walk0',weapon:'katana'}],
     line:['vex','VEX','Tonight I burn that book. Rara goes free.','','angry']},
    {bg:0,cam:[55,35],dur:4.8,label:'ROOFTOP - THE BLACKOUT GUARD WAITS',
     actors:[{k:'vex',x:[55,110],y:44,face:1,pose:[[0,'walk0'],[.6,'idle0']],weapon:'katana'},
             {k:'spike',x:255,y:44,face:-1,pose:'idle0',weapon:'bat'},
             {k:'spike',x:292,y:37,face:-1,pose:'idle0',weapon:'bat'}],
     line:['spike','SPIKE','The traitor dares come back to our rooftop?','','smug']},
  ];
  return [
    {bg:1,cam:[0,40],dur:4.8,label:'BEFORE THE SHIFT - MOM PACKS LUNCH',
     actors:[{k:'ibu',x:150,y:44,face:1,pose:[[0,'offer'],[.55,'wave']]},
             {k:'kai',x:[228,198],y:44,face:-1,pose:[[0,'idle0'],[.55,'hold']],prop:'lunchbag',propFrom:.55,propDx:16,propDz:30}],
     line:['ibu','MOM','Your lunch, Kai. Fried rice, soft-boiled egg. Be careful out there.','','happy']},
    {bg:1,cam:[0,55],dur:5.0,label:'23:47 - KAI, NIGHT COURIER, LAST PACKAGE',
     actors:[{k:'kai',x:[15,185],y:44,face:1,pose:[[0,'walk0'],[.78,'idle0']],prop:'parcel',propUntil:.78}],
     props:[{name:'crate',x:238,y:36},{name:'crate',x:262,y:34},{name:'barrel',x:222,y:33}],
     line:['kai','KAI','One last package to drop off, then home to Mom\u2019s cooking.','','happy']},
    {bg:1,cam:[35,85],dur:5.2,label:'THE BLACKOUT SHAKES DOWN THE SHOPS',
     actors:[{k:'kai',x:80,y:44,face:1,pose:'idle0'},
             {k:'spike',x:[330,245],y:44,face:-1,pose:[[0,'walk0'],[.55,'idle0']],weapon:'bat'},
             {k:'cobra',x:[365,285],y:38,face:-1,pose:[[0,'walk0'],[.55,'idle0']],weapon:'wrench'}],
     props:[{name:'crate',x:205,y:36},{name:'barrel',x:188,y:33}],
     line:['spike','SPIKE','This week\u2019s tribute. Pay up, or your shop lights go out for good.','','smug']},
    {bg:1,cam:[55,75],dur:4.6,label:'KAI CANNOT JUST WATCH',
     actors:[{k:'kai',x:[80,150],y:44,face:1,pose:[[0,'walk0'],[.6,'idle0']],prop:'lunchbag'},
             {k:'spike',x:245,y:44,face:-1,pose:'idle0',weapon:'bat'},
             {k:'cobra',x:285,y:38,face:-1,pose:'idle0',weapon:'wrench'}],
     line:['kai','KAI','They already pay rent, Spike. Stop shaking down people\u2019s shops.','','angry']},
    {bg:1,cam:[65,85],dur:4.8,label:'MOM’S LUNCH SEIZED AS TRIBUTE',shakeAt:.42,
     actors:[{k:'kai',x:[150,138],y:44,face:1,pose:[[0,'idle0'],[.42,'hurt'],[.75,'idle0']],prop:'lunchbag',propUntil:.42},
             {k:'spike',x:[245,172],y:44,face:-1,pose:[[0,'dash'],[.45,'idle0']],weapon:'bat',prop:'lunchbag',propFrom:.45},
             {k:'cobra',x:285,y:38,face:-1,pose:'idle0',weapon:'wrench'}],
     line:['spike','SPIKE','Your lunch bag will be tonight\u2019s tribute, courier.','','smug']},
    {bg:0,cam:[0,125],dur:4.8,label:'SPIKE FLEES TO THE ROOF - KAI GIVES CHASE',
     actors:[{k:'spike',x:[130,345],y:44,face:1,pose:'walk0',weapon:'bat',prop:'lunchbag',propDx:26,propDz:40},
             {k:'kai',x:[-35,215],y:44,face:1,pose:'walk0'}],
     line:['kai','KAI','That\u2019s my mom\u2019s fried rice, soft-boiled egg and all! Give it back!','','angry']},
    {bg:0,cam:[60,35],dur:4.6,label:'ROOFTOP - NO WAY DOWN FOR SPIKE',
     actors:[{k:'kai',x:[60,112],y:44,face:1,pose:[[0,'walk0'],[.55,'idle0']]},
             {k:'spike',x:255,y:44,face:-1,pose:'idle0',weapon:'bat',prop:'lunchbag',propDx:-24,propDz:38},
             {k:'spike',x:292,y:37,face:-1,pose:'idle0',weapon:'bat'}],
     line:['kai','KAI','Nobody up here will save you, Spike. Give my lunch back.','','angry']},
  ];
}
function transitionShots(hero,fromStage){
  const H=hero, WPN=hero==='vex'?'katana':null;
  const L={
    kai:[['The alley below. The trail of my lunch bag leads here.'],
         ['The dock warehouse. Warden stores the seized goods here.'],
         ['The station. The last train hasn\u2019t left, Mom\u2019s bag is on board.'],
         ['The Landlord\u2019s dojo. The Blackout boss waits inside.']],
    vex:[['Down to the alley. Cutter has the book now.'],
         ['Warden\u2019s warehouse. The forged book is hidden here.'],
         ['The station. The last train hasn\u2019t left, the book is on board.'],
         ['The Landlord\u2019s dojo. Tonight that book burns.']],
  }[hero][fromStage];
  const name=hero==='vex'?'VEX':'KAI';
  const line=[hero,name,L[0],'','angry'];
  const run=(bg,cam,x0,x1,label,extra={})=>({bg,cam,dur:3.4,label,
    actors:[{k:H,x:[x0,x1],y:44,face:1,pose:'walk0',weapon:WPN}],...extra});
  if(fromStage===0)return [
    run(0,[40,130],60,345,'DOWN FROM THE ROOF'),
    {bg:1,cam:[0,45],dur:3.8,label:'LANDING IN THE ALLEY BELOW',
     actors:[{k:H,x:[70,165],y:44,z:[85,0],face:1,pose:[[0,'jump'],[.92,'idle0']],weapon:WPN}],line}];
  if(fromStage===1)return [
    run(1,[30,120],40,345,'THROUGH THE ALLEY TO THE DOCKS'),
    {bg:2,cam:[0,50],dur:3.8,label:'DOCK WAREHOUSE DOOR',
     actors:[{k:H,x:[35,150],y:44,face:1,pose:[[0,'walk0'],[.65,'idle0']],weapon:WPN}],
     props:[{name:'crate',x:225,y:36},{name:'barrel',x:255,y:34}],line}];
  if(fromStage===2)return [
    run(2,[30,120],40,345,'OUT OF THE WAREHOUSE, RUN TO THE STATION'),
    {bg:3,cam:[0,60],dur:3.8,label:'PLATFORM - THE LAST TRAIN IS STILL HERE',
     actors:[{k:H,x:[30,170],y:44,face:1,pose:'walk0',weapon:WPN}],line}];
  return [
    {bg:3,cam:[0,150],dur:4.0,label:'THE LAST TRAIN SPEEDS TO THE DOJO',fx:'speed',
     actors:[{k:H,x:150,y:44,face:1,pose:'idle0',weapon:WPN}],
     line:[hero,name,hero==='kai'?'Hang on, fried rice. Almost there.':'Hang on, Rara. Almost done.',
           hero==='kai'?'Hang on, fried rice. We\u2019re almost there.':'Hang on, Rara. It\u2019s almost over.','sad']},
    {bg:4,cam:[0,50],dur:3.8,label:'ARRIVING AT THE LANDLORD’S DOJO',
     actors:[{k:H,x:[35,150],y:44,face:1,pose:[[0,'walk0'],[.65,'idle0']],weapon:WPN}],line}];
}
function endingShots(hero){
  if(hero==='vex')return [{bg:1,cam:[60,0],dur:4.6,label:'THE FORGED DEBT BOOK BURNS - RARA IS FREE',fx:'embers',
    actors:[{k:'vex',x:[190,110],y:44,face:-1,pose:[[0,'idle0'],[.4,'walk0']],weapon:'katana'}],
    props:[{name:'book',x:215,y:36}],
    line:['vex','VEX','I\u2019m coming home, Rara. Tonight our lights stay on.','','happy']},
   {bg:1,cam:[0,30],dur:4.8,label:'HOME - RARA IS FREE',
    actors:[{k:'rara',x:[245,205],y:44,face:-1,pose:[[0,'wave'],[.5,'hug']]},
            {k:'vex',x:[70,155],y:44,face:1,pose:[[0,'walk0'],[.65,'idle0']]}],
    line:['rara','RARA','You\u2019re home! The lights... our lights stay on!','','happy']},
   {bg:1,cam:[0,30],dur:4.6,label:'A NEW SHIFT',
    actors:[{k:'rara',x:205,y:44,face:-1,pose:'clap'},
            {k:'vex',x:155,y:44,face:1,pose:'idle0'}],
    line:['vex','VEX','The Blackout is finished. My new shift: protecting my own family.','','smug']}];
  return [{bg:1,cam:[60,0],dur:4.6,label:'LUNCH MADE IT HOME - SHIFT OVER',
    actors:[{k:'kai',x:[210,105],y:44,face:-1,pose:'walk0',prop:'lunchbag'}],
    line:['kai','KAI','The bag made it home. Shift over, Mom. I\u2019m coming home.','','happy']},
   {bg:1,cam:[0,30],dur:4.8,label:'HOME - MOM IS WAITING',
    actors:[{k:'ibu',x:[245,205],y:44,face:-1,pose:[[0,'wave'],[.5,'hug']]},
            {k:'kai',x:[70,155],y:44,face:1,pose:[[0,'walk0'],[.65,'idle0']],prop:'lunchbag'}],
    line:['ibu','MOM','You made it home. Come eat, the egg is still soft-boiled.','','happy']},
   {bg:1,cam:[0,30],dur:4.6,label:'TOMORROW NIGHT',
    actors:[{k:'ibu',x:205,y:44,face:-1,pose:'clap'},
            {k:'kai',x:155,y:44,face:1,pose:'idle0',prop:'lunchbag'}],
    line:['kai','KAI','Tomorrow night? Let the Blackout work overtime thinking about me.','','smug']}];
}
function warmCutscene(shots){
  for(const s of shots){ if(bgLazy[s.bg])bgLazy[s.bg].ensure();
    for(const a of s.actors||[]){ const k=a.k==='hero'?player.kind:a.k;
      if(sheetTex[k])sheetTex[k].ensure(); if(runTex[k])runTex[k].ensure();
      if(armedRunTex[k])armedRunTex[k].ensure(); if(armedTex[k])armedTex[k].ensure(); } }
}
function playCutscene(shots,onEnd){
  if(!shots||!shots.length){ if(onEnd)onEnd(); return false; }
  cutShots=shots; cutIdx=0; cutOnEnd=onEnd||null; cutShownAt=performance.now();
  delete pressed.Enter; delete pressed.Space;
  G.mode='cutscene'; setPaused(false);
  enemies=[]; drops=[]; projectiles=[]; sparks=[]; particles=[]; barrels=[];
  G.goArrow=false; G.hits=0; G.hitsT=0; G.msgT=0; $('message').style.opacity=0; G.bossCardT=0; $('boss-card').style.display='none';
  $('boss-bar-wrap').style.display='none'; $('overlay').style.display='none';
  if(document.body&&document.body.classList)document.body.classList.add('dialogue-on');
  const bars=$('dlg-bars'); if(bars&&bars.classList)bars.classList.add('on');
  warmCutscene(shots);
  renderCutShot();
  return true;
}
function renderCutShot(){
  const shot=cutShots[cutIdx]; if(!shot)return;
  cutT=0; cutShakeDone=false; cutShownAt=performance.now(); // tap-leak guard per shot
  setStageBg(shot.bg);
  const line=shot.line, d=$('dialogue'); if(!d)return;
  if(!line){ d.style.display='none'; showMsg(shot.label||'',Math.min(2.6,shot.dur)); }
  else d.style.display='flex';
  if(d.classList)d.className='expr-'+((line&&line[4])||'idle')+' speaking';
  const kind=line?line[0]:player.kind;
  setDlgPortrait(kind);
  $('dlg-name').textContent=line?line[1]:''; if(line&&shot.label)showMsg(shot.label,1.6);
  const enEl=$('dlg-en'); if(enEl)enEl.textContent='';
  const next=$('dlg-next'); if(next)next.textContent='TAP / ENTER - NEXT ▸';
  const text=line?line[2]:'';
  let chars=0; cutChars=0; $('dlg-text').textContent='';
  if(cutTimer)clearInterval(cutTimer);
  cutTimer=setInterval(()=>{
    if(!windowFocused||document.hidden)return;
    chars++; cutChars=chars;
    if(line&&chars%3===0&&!/\s/.test(text[chars-1]||''))voiceBlip(kind,line[4]);
    $('dlg-text').textContent=text.slice(0,chars);
    if(enEl&&line)enEl.textContent=(line[3]||'').slice(0,Math.ceil((line[3]||'').length*chars/Math.max(1,text.length)));
    if(chars>=text.length){ clearInterval(cutTimer); cutTimer=null;
      if(d.classList)d.classList.remove('speaking'); }
  },18);
}
function endCutscene(){
  if(cutTimer){ clearInterval(cutTimer); cutTimer=null; }
  stopBlips();
  cutShots=[]; cutIdx=0; cutT=0;
  const d=$('dialogue'); if(d){ d.style.display='none'; if(d.classList)d.classList.remove('speaking'); }
  const bars=$('dlg-bars'); if(bars&&bars.classList)bars.classList.remove('on');
  if(document.body&&document.body.classList)document.body.classList.remove('dialogue-on');
  const next=$('dlg-next'); if(next)next.textContent='ENTER / TAP - NEXT ▸';
  const cb=cutOnEnd; cutOnEnd=null; if(cb)cb();
}
function cancelCutscene(){ if(cutsceneActive()){ cutOnEnd=null; endCutscene(); } }
function advanceCutscene(){
  if(!cutsceneActive())return;
  if(performance.now()-cutShownAt<450||performance.now()-cutGuardAt<450)return;
  const shot=cutShots[cutIdx], text=shot?.line?.[2]||'';
  if(text&&cutChars<text.length){ cutGuardAt=performance.now(); cutChars=text.length;
    if(cutTimer){clearInterval(cutTimer);cutTimer=null;} stopBlips();
    $('dlg-text').textContent=text; return; }
  stopBlips(); cutIdx++;
  if(!cutsceneActive())endCutscene(); else renderCutShot();
}
function skipCutscene(){ if(cutsceneActive()){ cutIdx=cutShots.length; endCutscene(); } }
function updateCutscene(dt){
  if(!cutsceneActive())return;
  const shot=cutShots[cutIdx];
  cutT+=dt; G.time+=dt;
  const frac=clamp(cutT/shot.dur,0,1);
  if(shot.cam)G.camX=_lerp2(shot.cam[0],shot.cam[1],_smooth(frac));
  if(shot.shakeAt&&!cutShakeDone&&frac>=shot.shakeAt){ cutShakeDone=true; G.shake=.55; perc(.06,.09,false); }
  if(shot.fx==='speed'&&Math.random()<.75)
    particles.push({x:G.camX+330,y:rand(30,52),z:rand(18,95),vx:-rand(190,300),vy:0,vz:0,t:.55,col:'#9fb4d8'});
  if(shot.fx==='embers'&&Math.random()<.6)
    particles.push({x:215+rand(-12,12),y:36,z:rand(4,26),vx:rand(-9,9),vy:0,vz:rand(16,34),t:rand(.5,1.1),col:'#ffb35a'});
  for(const pt of particles){ pt.t-=dt; pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.z+=pt.vz*dt; if(shot.fx!=='embers')pt.vz-=60*dt; if(pt.z<0)pt.z=0; }
  particles=particles.filter(pt=>pt.t>0);
  G.shake=Math.max(0,G.shake-dt*2.4);
  if(cutT>=shot.dur)advanceCutscene();
}
function drawCutscene(){
  const shot=cutShots[cutIdx]; if(!shot)return;
  const frac=clamp(cutT/shot.dur,0,1);
  for(const p of shot.props||[])
    drawPropSprite(p.name,_segVal(p.x,frac),p.y||40,p.z||2,1,false,p.scale||1,p.rot||0,false);
  const actors=[...(shot.actors||[])].sort((a,b)=>(a.y||44)-(b.y||44));
  for(const a of actors){
    const kind=a.k==='hero'?player.kind:a.k;
    const x=_segVal(a.x,frac,a.delay||0,a.span||1);
    const y=a.y||44;
    const z=_segVal(a.z??0,frac)+(a.arc?Math.sin(frac*Math.PI)*a.arc:0);
    const face=_atVal(a.face,frac,1);
    const pose=_atVal(a.pose,frac,'idle0');
    const walkT=cutT*7+(a.phase||0);
    drawActor._key='cut-'+kind+'-'+actors.indexOf(a);
    drawActor(kind,x,y,z,face,pose,(TYPES[kind]?.scale||1),0,false,walkT,a.weapon||null,.3,kind===player.kind);
    const propOn=a.prop&&frac>=(a.propFrom||0)&&frac<=(a.propUntil??1);
    if(propOn)drawPropSprite(a.prop,x+face*(a.propDx||19),y,z+(a.propDz||31),face,true,a.propScale||(a.prop==='parcel'?.82:a.prop==='lunchbag'?.9:.95),a.prop==='parcel'||a.prop==='book'?0:-.12*face,true);
  }
  for(const pt of particles)drawProp('spark',pt.x,pt.y,pt.z,.2,1,1,pt.col);
}

function startStage(idx,opts={}){
  if(cutsceneActive()&&!opts.fromCutscene)cancelCutscene();
  const st=STAGES[idx];
  G.stage=idx; G.wave=-1; G.camX=0; G.gateX=320; G.timer=99; G.bossSpawned=false; G.goArrow=false;
  enemies=[]; drops=[]; projectiles=[]; sparks=[]; particles=[];
  barrels=[{x:240,y:42,hp:22,dead:false,kind:'barrel'},{x:620,y:36,hp:22,dead:false,kind:'trashcan'},
    {x:1010,y:44,hp:22,dead:false,kind:'crate'},{x:1360,y:38,hp:22,dead:false,kind:'box'},
    {x:430,y:34,hp:16,dead:false,kind:'cone'},{x:820,y:34,hp:16,dead:false,kind:'cone'}];
  Object.assign(player,{x:70,y:44,z:0,vx:0,vy:0,vz:0,mvx:0,mvy:0,hp:player.maxHp,face:1,state:'idle',t:0,weapon:opts.keepWeapon?player.weapon:null,weaponDur:opts.keepWeapon?player.weaponDur:0,iframes:0,dead:false,grabbed:null,atkCd:0,dashCd:0,combo:0,comboT:0}); G.hits=0; G.hitsT=0;
  setStageBg(st.bg);
  // warm this stage's cast + boss through the load queue (placeholders
  // are visible art if anything is still late, never black)
  for(const k of new Set([...st.waves.flat(),st.boss])){
    if(sheetTex[k])sheetTex[k].ensure();
    if(runTex[k])runTex[k].ensure();
    if(armedRunTex[k])armedRunTex[k].ensure();
    if(armedTex[k])armedTex[k].ensure();
  }
  const nxt=STAGES[idx+1];
  if(nxt){ if(bgLazy[nxt.bg])bgLazy[nxt.bg].ensure();
    for(const k of new Set([...nxt.waves.flat(),nxt.boss])){
      if(sheetTex[k])sheetTex[k].ensure(); if(runTex[k])runTex[k].ensure();
      if(armedRunTex[k])armedRunTex[k].ensure(); if(armedTex[k])armedTex[k].ensure(); } }
  G.bossCardT=0; $('boss-card').style.display='none';
  $('boss-bar-wrap').style.display='none';
  $('wave-label').textContent=st.name;
  spawnWave();
  if(!opts.skipIntro)showDialogue(idx); // opening cutscene already told stage 1's intro
}
function selectHero(kind){
  if(!HEROES[kind])return;
  player.kind=kind; player.maxHp=HEROES[kind].maxHp; player.hp=player.maxHp;
  const nm=$('p-name'); if(nm)nm.textContent=HEROES[kind].name;
  setPortrait(document.getElementById('p-portrait'),kind);
  for(const k of Object.keys(HEROES)){
    const card=document.getElementById('hero-'+k);
    if(card&&card.classList)card.classList.toggle('selected',k===kind);
  }
}
{ const fk=document.getElementById('face-kai'), fv=document.getElementById('face-vex');
  if(fk)fk.style.backgroundImage=`url(${portKai})`;
  if(fv)fv.style.backgroundImage=`url(${portVex})`;
  for(const k of Object.keys(HEROES)){
    const card=document.getElementById('hero-'+k);
    if(card&&card.addEventListener)card.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); selectHero(k); perc(.04,.04,true); });
  } }
function setPaused(v){
  G.paused=!!v&&G.mode==='play';
  const o=$('pause-overlay'); if(o&&o.style)o.style.display=G.paused?'flex':'none';
}
function togglePause(){ if(G.mode==='play'&&!dialogueActive()){ setPaused(!G.paused); updateMusic(); } }
{ const _pb=typeof document!=='undefined'&&document.getElementById('pause-btn');
  if(_pb&&_pb.addEventListener)_pb.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); togglePause(); });
  const _rb=typeof document!=='undefined'&&document.getElementById('resume-btn');
  if(_rb&&_rb.addEventListener)_rb.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); setPaused(false); });
  const _rs=typeof document!=='undefined'&&document.getElementById('restart-btn');
  if(_rs&&_rs.addEventListener)_rs.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); setPaused(false); startGame(); });
  const _mn=typeof document!=='undefined'&&document.getElementById('menu-btn');
  if(_mn&&_mn.addEventListener)_mn.addEventListener('click',e=>{ e.stopPropagation(); if(e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur(); toMenu(); }); }
let runToken=0;
function toMenu(){
  runToken++; setPaused(false); cancelCutscene(); skipDialogue(true); G.mode='title'; enemies=[]; drops=[];
  G.bossCardT=0; $('boss-card').style.display='none'; $('boss-bar-wrap').style.display='none';
  const o=$('overlay'); o.style.display='flex';
  $('title').innerHTML='NIGHT SHIFT<br/>BRAWL';
  $('subtitle').textContent='ONE NIGHT SHIFT. FIVE STAGES. EVERY THUG IN THE CITY.';
  $('controls').innerHTML='ARROWS/WASD - MOVE · Z/J - PUNCH · E/U - PICK UP · X/K - KICK<br/>C/L - JUMP · SHIFT/I - DASH · V/O - BLOCK · B - SPECIAL (SP FULL) · ESC/P - PAUSE · M - MUSIC';
  $('start-hint').textContent='PRESS ENTER OR TAP START';
  const sb=$('start-btn'); if(sb)sb.innerHTML='▶ &nbsp;START GAME';
  G.score=0; G.lives=3; G.meter=0; G.hits=0; G.timer=99; projectiles=[]; sparks=[]; particles=[];
  player.weapon=null; player.dead=false; player.hp=player.maxHp; player.state='idle'; player.grabbed=null;
  G.bossSpawned=false; G.wave=-1; G.camX=0; G.gateX=320; G.clearT=0; G.hitStop=0; G.shake=0; G.pendingWaveMsg=null; G.goArrow=false; barrels=[];
}
function startGame(){
  runToken++;
  G.score=0; G.lives=3; G.meter=0; G.hits=0; setPaused(false);
  selectHero(player.kind);
  $('overlay').style.display='none';
  openingSeen[player.kind]=true;
  playCutscene(openingShots(player.kind),()=>{ G.mode='play'; startStage(0,{skipIntro:true,fromCutscene:true}); });
}
function gameOver(win){
  delete pressed.Enter; delete pressed.Space; // ending Enter must not instantly restart past WIN screen
  G.paused=false; const _po=$('pause-overlay'); if(_po&&_po.style)_po.style.display='none';
  G.mode=win?'win':'over';
  const o=$('overlay'); o.style.display='flex';
  $('title').innerHTML=win?'SHIFT<br/>COMPLETE!':'GAME<br/>OVER';
  $('subtitle').textContent=(win?'THE CITY IS SAFE TONIGHT. ':HEROES[player.kind].name+' FELL AT '+(STAGES[G.stage]?.name||'')+'. ')+'SCORE '+G.score;
  $('controls').innerHTML='ARROWS/WASD - MOVE · Z/J - PUNCH · E/U - PICK UP · X/K - KICK<br/>C/L - JUMP · SHIFT/I - DASH · V/O - BLOCK · B - SPECIAL (SP FULL) · ESC/P - PAUSE · M - MUSIC';
  $('start-hint').textContent='PRESS ENTER TO PLAY AGAIN';
  const sb=$('start-btn'); if(sb)sb.innerHTML='▶ &nbsp;PLAY AGAIN';
  if(win) SFX.clear();
}

// ---------- combat helpers ----------
function hurtEnemy(e,dmg,knock,opts={}){
  const dir=opts.dir||player.face;
  if(e.dead||e.state==='down'||e.state==='bossintro') return false; // boss untouchable during intro card
  if(e.iframes>0&&!opts.launch) return false; // rise i-frames: no knockdown juggle-lock
  if(!opts.launch&&e.hp>dmg&&(e.blockCd||0)<=0&&(e.type==='cobra'||e.type==='gorate')&&['chase','walk','idle'].includes(e.state)&&Math.random()<.22){ e.blockCd=2.2;
    e.hp=Math.max(1,e.hp-1); addSpark(e.x,e.y,30); SFX.block(); showMsg('BLOCKED!',.4); return 'blocked';
  }
  // v86 boss guard: enraged bosses sometimes block light hits (never
  // heavy/SP/launch), then counter — mashing one button stops working
  if(TYPES[e.type].boss&&e.phase>=2&&!opts.heavyHit&&!opts.launch&&e.blockCd<=0&&['chase','walk','idle','recover'].includes(e.state)&&Math.random()<.3){
    e.hp=Math.max(1,e.hp-1); e.blockCd=2.4; e.atkCd=Math.min(e.atkCd,.28); e.face=player.x>=e.x?1:-1;
    addSpark(e.x-dir*16,e.y,34); SFX.block(); showMsg('BOSS BLOCKED!',.5); return 'blocked';
  }
  e.hp-=dmg; e.flash=.09; if(!TYPES[e.type].boss)e.token=false;
  addSpark(e.x-dir*14,e.y,30); addParticles(e.x-dir*10,e.y,opts.heavyHit?14:7);
  G.score+=10; G.lastGain=10; // small score every landed hit; KO adds the big type bonus below
  G.hits++; G.hitsT=2.2; if(player.state!=='special')G.meter=clamp(G.meter+(opts.heavyHit?7:4),0,100);
  const heavy=TYPES[e.type].heavy;
  if(e.hp<=0){
    e.dead=true; e.state='down'; e.downT=1.6; e.vx=knock*dir; e.vz=opts.launch?85:40;
    G.score+=TYPES[e.type].score; G.lastGain=TYPES[e.type].score; SFX.down();
    if(e.hasWeapon&&e.weapon){ dropWeapon(e.weapon,e.x,e.y); e.hasWeapon=false; }
    G.hitStop=Math.max(G.hitStop,.09); G.shake=Math.min(1,G.shake+.45);
    return true;
  }
  if(TYPES[e.type].boss){
    // v86 poise: bosses take full damage but are NOT interrupted by every
    // hit (that made them stunlock punching bags). Poise damage builds;
    // breaking it downs the boss and opens a real punish window.
    e.poise=(e.poise||0)+dmg*(opts.heavyHit?1.7:1)*(opts.launch?1.35:1);
    if(opts.stunned)e.poise+=18;
    if(e.poise>=(e.poiseMax||50)){
      e.poise=0; e.poiseMax=Math.round((e.poiseMax||50)*1.18); e.token=false; e.comboLeft=0;
      e.state='down'; e.downT=1.05; e.vx=knock*.8*dir; e.vz=70; e.stunned=0;
      if(e.hasWeapon&&e.weapon&&Math.random()<.65){ dropWeapon(e.weapon,e.x,e.y); e.hasWeapon=false; }
      showMsg('GUARD BROKEN: '+TYPES[e.type].name+'!',1); SFX.heavy();
      G.hitStop=Math.max(G.hitStop,.1); G.shake=Math.min(1,G.shake+.55);
    } else {
      e.vx+=knock*.05*dir; // armored: shrug, keep the telegraphed attack coming
      if(opts.stunned)e.stunned=Math.max(e.stunned,Math.min(opts.stunned,.3));
    }
    G.hitStop=Math.max(G.hitStop,opts.heavyHit?.07:.04);
    G.shake=Math.min(1,G.shake+(opts.heavyHit?.35:.15));
    SFX[opts.weaponHit?'weapon':opts.kickHit?'kick':opts.heavyHit?'heavy':'punch']();
    return true;
  }
  if(opts.stunned) e.stunned=Math.max(e.stunned,opts.stunned);
  if(!heavy||opts.forceDown){
    if(opts.launch||dmg>=16){ e.state='down'; e.downT=.85; e.vx=knock*dir; e.vz=opts.launch?95:50; e.token=false;
      if(e.hasWeapon&&e.weapon&&Math.random()<.8){ dropWeapon(e.weapon,e.x,e.y); e.hasWeapon=false; } }
    else { e.state='hurt'; e.t=.28; e.vx=knock*.45*dir; }
  } else { e.state='hurt'; e.t=.16; e.vx=knock*.12*dir; }
  G.hitStop=Math.max(G.hitStop,opts.heavyHit?.085:.055);
  G.shake=Math.min(1,G.shake+(opts.heavyHit?.4:.18));
  SFX[opts.weaponHit?'weapon':opts.kickHit?'kick':opts.heavyHit?'heavy':'punch']();
  return true;
}
function hurtPlayer(dmg,fromX){
  if(player.iframes>0||player.dead||G.mode!=='play') return;
  if(player.state==='block'){ player.guard=(player.guard??100)-dmg*1.6; // v86 guard meter: holding block forever breaks
    if(player.guard<=0){ player.guard=45; player.state='hurt'; player.t=.5; player.hp-=Math.round(dmg*.6);
      player.iframes=.8; showMsg('GUARD BREAK!',.9); SFX.heavy(); addParticles(player.x,player.y,16);
      if(player.hp>0)return; }
    player.hp-=Math.max(1,Math.round(dmg*.25)); player.iframes=Math.max(player.iframes,.35); // one slam = one chip
    player.x+=(player.x<fromX?-1:1)*7; addSpark(player.x,player.y,30); addParticles(player.x,player.y,6);
    SFX.block();
    if(player.hp>0)return; // chip damage can kill: fall through to death below
  } else {
  player.hp-=dmg; player.flash=.1; player.iframes=1.1; player.state='hurt'; player.t=.32;
  player.vx=(player.x<fromX?-1:1)*95;
  G.hitStop=Math.max(G.hitStop,.07); G.shake=Math.min(1,G.shake+.5); SFX.hurt();
  }
  if(player.hp<=0){
    G.lives--;
    if(G.lives<0){ player.dead=true; player.state='down'; const tok=runToken;
      const dieCheck=()=>{ if(tok!==runToken||G.mode!=='play')return; if(G.paused){setTimeout(dieCheck,300);return;} gameOver(false); }; setTimeout(dieCheck,900); }
    else { player.hp=player.maxHp; player.x=Math.max(40,player.x-60); player.iframes=3; for(const e of enemies)if(!e.dead&&e.state!=='bossintro')e.x=clamp(e.x+90,20,STAGES[G.stage].length-56); showMsg('GET UP! x'+G.lives,1.3); }
  }
}
function dropWeapon(type,x,y,dur){ drops.push({type,dur,x:clamp(x,24,STAGES[G.stage].length-24),y:clamp(y,28,50),t:25,vz:0,z:0,vx:rand(-26,26)}); } // always lands on the floor lane, never floats at waist height
function nearestDrop(){
  let best=null,bd=1e9;
  for(const d of drops){ if(d.z>=8)continue;
    if((d.type==='food'||d.type==='medkit')&&player.hp>=player.maxHp&&drops.some(o=>o!==d&&o.type!=='food'&&o.type!=='medkit'&&Math.abs(o.x-player.x)<24&&Math.abs(o.y-player.y)<16))continue;
    const dd=Math.hypot(d.x-player.x,(d.y-player.y)*1.6);
    if(Math.abs(d.x-player.x)<24&&Math.abs(d.y-player.y)<16&&dd<bd){bd=dd;best=d;} }
  return best;
}
function pickupDrop(d){
  if(!d)return false;
  if((d.type==='food'||d.type==='medkit')&&player.hp>=player.maxHp){ showMsg('HP FULL',.6); return false; }
  drops.splice(drops.indexOf(d),1);
  if(d.type==='food'||d.type==='medkit'){
    player.hp=clamp(player.hp+(d.type==='medkit'?55:35),0,player.maxHp); G.score+=200;
    player.state='pickup'; player.t=.3; player.pickupType=d.type; SFX.pickup(); showMsg(d.type==='medkit'?'HP +55':'HP +35',.8); return true;
  }
  if(player.weapon)dropWeapon(player.weapon,player.x-player.face*14,player.y,player.weaponDur);
  player.weapon=d.type; player.weaponDur=d.dur??WEAPONS[d.type].dur;
  player.state='pickup'; player.t=.34; player.pickupType=d.type; SFX.pickup(); addParticles(player.x,player.y,10,0xd8a43c); showMsg(WEAPONS[d.type].name+'!',.7);
  return true;
}
function playerAttack(kind){
  for(const k of ['KeyZ','KeyJ','KeyX','KeyK'])delete inputBuffer[k];
  if(player.atkCd>0||player.state==='hurt'||player.dead) return;
  // pickup context
  if(kind==='punch'&&!player.weapon){
    // NOTE: no auto-pickup on punch — only E / AMBIL picks weapons up
    // grab a stunned / rising enemy
    const g=player.z<=0&&!player.grabbed&&enemies.find(e=>!e.dead&&!TYPES[e.type].boss&&e.state!=='grabbed'&&(e.stunned>0||e.state==='down')&&Math.abs(e.x-player.x)<34&&Math.abs(e.y-player.y)<18);
    if(g&&!player.grabbed){ player.grabbed=g; g.state='grabbed'; g.t=1.6; g.token=false; player.state='grab'; player.t=.2; return; }
  }
  if(player.grabbed){
    const g=player.grabbed; player.grabbed=null;
    g.state='hurt'; // hurtEnemy ignores 'down': damage first, then launch
    hurtEnemy(g,Math.max(1,Math.round(14*HEROES[player.kind].dmgMul)),200,{forceDown:true,launch:true,heavyHit:true});
    if(!g.dead){ g.state='down'; g.downT=1; }
    g.vx=player.face*230; g.vz=110; g.thrown=true;
    player.state='throw'; player.t=.3; player.atkCd=.38; return;
  }
  let dmg,range,cd,knock,opts={};
  if(player.weapon&&kind!=='kick'){
    const w=WEAPONS[player.weapon]; dmg=w.dmg; range=w.range; cd=w.cd; knock=w.knock;
    opts={stunned:w.stunned||0,launch:player.weapon==='bat',heavyHit:true,weaponHit:true};
    player.state='swing'; player.t=.32;
    if(w.thrown){
      projectiles.push({type:player.weapon,x:player.x+player.face*18,y:player.y,z:30,vx:player.face*330,t:1.1,from:'player'});
      player.weapon=null; player.atkCd=cd; SFX.heavy(); return;
    }
  } else if(kind==='kick'){
    dmg=11; range=38; cd=.42; knock=165; opts={launch:true,heavyHit:true,kickHit:true};
    player.state='kick'; player.t=.3; player.combo=0;
  } else {
    player.combo=(player.comboT>0)?(player.combo%3)+1:1; player.comboT=.85;
    dmg=[7,8,13][player.combo-1]; range=34; cd=.3; knock=[55,70,190][player.combo-1];
    opts={launch:player.combo===3,heavyHit:player.combo===3};
    player.state='punch'+player.combo; player.t=.24;
    player.x+=player.face*5;
  }
  const swungWeapon=player.weapon;
  dmg=Math.max(1,Math.round(dmg*HEROES[player.kind].dmgMul));
  player.atkCd=cd*HEROES[player.kind].cdMul;
  let hitAny=false;
  for(const b of barrels){
    if(b.dead)continue;
    const dx=(b.x-player.x)*player.face;
    if(dx>-12&&dx<range+14&&Math.abs(b.y-player.y)<19){
      b.hp-=dmg; hitAny=true; addParticles(b.x,b.y,8);
      if(b.hp<=0){ b.dead=true; G.score+=150; addParticles(b.x,b.y,22); SFX.heavy();
        const roll=Math.random();
        if(roll<.4) drops.push({type:'food',x:b.x,y:clamp(b.y,28,50),t:25,z:0,vz:0,vx:0});
        else if(roll<.55) drops.push({type:'medkit',x:b.x,y:clamp(b.y,28,50),t:25,z:0,vz:0,vx:0});
        else dropWeapon(DROP_WEAPONS[Math.floor(Math.random()*DROP_WEAPONS.length)],b.x,b.y); }
    }
  }
  for(const e of enemies){
    if(e.dead||e.state==='down'||e.state==='grabbed') continue;
    const dx=(e.x-player.x)*player.face;
    if(dx>-12&&dx<range+(player.weapon?16:10)&&Math.abs(e.y-player.y)<(player.weapon?26:23)&&Math.abs((e.z||0)-player.z)<46){
      const hr=hurtEnemy(e,dmg,knock,opts); if(hr===true)hitAny=true; else if(hr==='blocked'&&hitAny!==true)hitAny='blocked';
      if(!player.weapon&&kind==='punch'&&player.combo<3) break; // single target early combo, crowd on finisher/weapon
    }
  }
  if(hitAny&&kind!=='kick'&&swungWeapon==='bottle')addParticles(player.x+player.face*26,player.y,16,0x3fae5a); // green glass shards
  if(hitAny===true&&kind!=='kick'&&swungWeapon&&player.weapon===swungWeapon){ player.weaponDur--; if(player.weaponDur<=0){ showMsg('WEAPON BROKE!',.8); if(swungWeapon==='bottle')addParticles(player.x+player.face*20,player.y,22,0x7ae08a); player.weapon=null; } }
  if(!hitAny) SFX.whiff();
}

// ---------- update ----------
let inputConsumed=false; const inputBuffer={};
function buffered(code){ if(pressed[code]){inputBuffer[code]=.18;return true;} return inputBuffer[code]>0; }
function updatePlayer(dt){
  inputConsumed=true;
  const p=player;
  for(const k in inputBuffer)inputBuffer[k]-=dt;
  p.atkCd-=dt; p.comboT-=dt; p.iframes-=dt; p.flash-=dt; p.t-=dt; p.dashCd-=dt;
  if(p.state!=='block')p.guard=Math.min(100,(p.guard??100)+dt*16);
  if(p.comboT<=0) p.combo=0;
  const busy=['punch1','punch2','punch3','kick','swing','grab','pickup','throw','hurt','dash','special'].includes(p.state)&&p.t>0;
  const blocking=(keys.KeyV||keys.KeyO)&&p.z<=0&&!p.dead&&!busy;
  if((buffered('ShiftLeft')||buffered('ShiftRight')||buffered('KeyI'))&&p.dashCd<=0&&p.state!=='hurt'&&!busy&&!p.grabbed&&!p.dead){
    p.state='dash'; p.t=.22; p.dashCd=.55; p.iframes=Math.max(p.iframes,.26);
    p.vx=p.face*320; perc(.09,.05,false); addParticles(p.x,p.y,8);
  }
  if(p.state==='dash'){ p.x+=p.vx*dt; }
  if(blocking&&p.state!=='dash'){ p.state='block'; p.t=.12; p.mvx=0; p.mvy=0; }
  if(buffered('KeyB')&&G.meter>=100&&p.state!=='hurt'&&!p.grabbed&&!p.dead&&!busy){
    // v79: full 8-frame SP — charge (.27s, no damage) -> spinning kick
    // hit 1 -> second kick hit 2 (launch) -> landing/recovery. Damage
    // lands WITH the leg frames, never instantly on button press.
    G.meter=0; p.state='special'; p.t=SPECIAL_DUR; p.spHit1=false; p.spHit2=false;
    p.iframes=Math.max(p.iframes,SPECIAL_DUR+.08); p.mvx=0; p.mvy=0;
    showMsg(p.kind==='vex'?'PHANTOM CYCLONE!':'CYCLONE KICK!',1);
    SFX.specialCharge(); addParticles(p.x,p.y,18,p.kind==='vex'?0x2fd8c8:0xd8a43c);
  }
  if(p.state==='special'&&p.t>0){
    const el=SPECIAL_DUR-p.t, col=p.kind==='vex'?0x2fd8c8:0xd8a43c;
    if(el<.27){ if(Math.random()<.75)addParticles(p.x+rand(-20,20),p.y,2,col); } // charge gather
    else if(el<.74){ p.x+=p.face*46*dt; if(Math.random()<.9)addParticles(p.x,p.y,3,col); } // spin drift + trail
    const strike=(done,at,dmg,knock,down)=>{
      if(done||el<at)return done;
      let hitAny=false;
      for(const e of enemies) if(!e.dead&&Math.abs(e.x-p.x)<74&&Math.abs(e.y-p.y)<30){
        if(hurtEnemy(e,Math.max(1,Math.round(dmg*HEROES[p.kind].dmgMul)),knock,{forceDown:down,launch:down,heavyHit:true,dir:Math.sign(e.x-p.x)||p.face}))hitAny=true; }
      SFX.specialHit(); G.shake=Math.max(G.shake,hitAny?1:.55);
      G.hitStop=Math.max(G.hitStop,hitAny?.07:.03); addParticles(p.x+p.face*22,p.y,hitAny?24:12,col);
      return true;
    };
    p.spHit1=strike(p.spHit1,.40,15,170,false);
    p.spHit2=strike(p.spHit2,.60,15,240,true);
  }
  if(p.state==='special'&&p.t<=0)p.state='idle'; // recovery frame done
  if((buffered('KeyE')||buffered('KeyU'))&&p.z<=0&&!p.dead&&p.state!=='hurt'&&!p.grabbed&&!busy&&!blocking) pickupDrop(nearestDrop());
  let mx=0,my=0;
  const busyNow=['punch1','punch2','punch3','kick','swing','grab','pickup','throw','hurt','dash','special'].includes(p.state)&&p.t>0;
  if(blocking){ /* hold guard: no drift, pose stays block until released */ }
  else if(!busyNow&&p.state!=='special'&&!p.dead){
    if(keys.ArrowLeft||keys.KeyA){mx=-1;p.face=-1;} if(keys.ArrowRight||keys.KeyD){mx=1;p.face=1;}
    if(keys.ArrowUp||keys.KeyW)my=1; if(keys.ArrowDown||keys.KeyS)my=-1;
    const sp=(p.z>0?118:HEROES[p.kind].speed), diag=(mx&&my)?.82:1;
    // eased velocity: Kai accelerates and settles instead of snapping
    // between full speed and a dead stop, and the stride rate follows
    // the actual speed so feet do not skate while starting/stopping
    // ~110ms time constant: clearly felt acceleration/friction, still responsive
    const ease=1-Math.exp(-((mx||my)?9:11)*dt);
    p.mvx=lerp(p.mvx,mx*sp*diag,ease);
    p.mvy=lerp(p.mvy,my*52*diag,ease);
    p.x+=p.mvx*dt; p.y+=p.mvy*dt;
    const speedRatio=clamp(Math.hypot(p.mvx/HEROES[p.kind].speed,p.mvy/52),0,1.15);
    if(mx||my||speedRatio>.12){ p.state=p.z>0?'jump':'walk'; p.walkT+=dt*9*Math.max(speedRatio,.25); }
    else if(p.z<=0&&!busy) p.state='idle';
      if(buffered('KeyZ')||buffered('KeyJ')) playerAttack('punch');
    if(buffered('KeyX')||buffered('KeyK')) playerAttack('kick');
    if((pressed.KeyC||pressed.KeyL)&&p.z<=0){ p.vz=200; p.state='jump'; SFX.jump(); }
  } else {
    // momentum bleeds off through attacks instead of freezing mid-stride
    const decay=Math.exp(-11*dt); p.mvx*=decay; p.mvy*=decay;
    if(p.state!=='dash'){ p.x+=p.mvx*dt; p.y+=p.mvy*dt; }
  }
  if(p.state==='hurt'){ p.x+=p.vx*dt; p.vx*=Math.pow(.001,dt); }
  if(p.z>0||p.vz>0){ p.z+=p.vz*dt; p.vz-=720*dt; if(p.z<=0){p.z=0;p.vz=0;if(!busy)p.state='idle';} }
  const st=STAGES[G.stage];
  const maxX=enemies.some(e=>!e.dead)?Math.min(G.gateX,st.length-24):st.length-24;
  p.x=clamp(p.x,22,maxX); p.y=clamp(p.y,LANE_MIN,LANE_MAX);
  if(p.grabbed){ const g=p.grabbed; g.x=p.x+p.face*22; g.y=p.y; g.z=14; g.t-=dt;
    if(g.t<=0){ p.grabbed=null; g.state='hurt'; g.t=.3; } }
}
function enemyStrike(e){
  const d=TYPES[e.type];
  const dx=(player.x-e.x)*e.face;
  const kind=e.atkKind||'normal';
  const range=(kind==='rush'?54:kind==='slam'?58:d.range)+(e.hasWeapon?10:0);
  const dmgMul=(e.dmgMul||1)*(kind==='slam'?1.15:kind==='rush'?1.1:kind==='phantom'?1.1:1);
  if(kind==='slam'){
    G.shake=Math.min(1,G.shake+.85); addSpark(e.x+e.face*38,e.y,6); addParticles(e.x+e.face*38,e.y,22); SFX.heavy();
    // ground shockwave: jump (z>=10) or leave the lane to avoid — telegraphed .8s
    if(Math.abs(player.x-e.x)<76&&Math.abs(player.y-e.y)<21&&player.z<10)
      hurtPlayer(Math.round(d.dmg*dmgMul),e.x);
    return;
  }
  if(dx>-12&&dx<range&&Math.abs(player.y-e.y)<16&&player.z<22){ // jump apex ~28 clears ground strikes
    hurtPlayer(Math.round((d.dmg+(e.hasWeapon?2:0))*dmgMul),e.x);
  } else SFX.whiff();
}
function updateEnemy(e,dt){
  const d=TYPES[e.type];
  e.flash-=dt; e.atkCd-=dt; e.t-=dt; e.iframes-=dt; e.specialCd=(e.specialCd||0)-dt; e.blockCd=(e.blockCd||0)-dt;
  if(e.poise>0&&e.state!=='down')e.poise=Math.max(0,e.poise-dt*7); // poise regens slowly: sustained pressure breaks it, one poke does not
  // walkT advances only while actually moving (below), so the stride
  // phase never jumps when an enemy resumes from idle/windup/hurt
  if(e.z>0||e.vz>0){ e.z+=e.vz*dt; e.vz-=980*dt; if(e.z<=0){e.z=0;e.vz=0;} }
  if(e.thrown&&e.state==='down'&&Math.abs(e.vx)>60){
    for(const o of enemies){ if(o!==e&&!o.dead&&o.state!=='down'&&Math.abs(o.x-e.x)<24&&Math.abs(o.y-e.y)<14){
      hurtEnemy(o,12,160,{forceDown:true,launch:true,heavyHit:true,dir:Math.sign(e.vx)||1}); e.thrown=false; } }
  }
  switch(e.state){
    case 'bossintro': e.face=player.x>=e.x?1:-1; if(e.t<=0)e.state='chase'; return;
    case 'grabbed': return;
    case 'down':
      e.x=clamp(e.x+e.vx*dt,20,STAGES[G.stage].length-56); e.vx*=Math.pow(.002,dt); e.downT-=dt;
      if(e.downT<=0&&!e.dead){ e.state='chase'; e.iframes=.4; e.thrown=false; }
      return;
    case 'hurt':
      e.x=clamp(e.x+e.vx*dt,20,STAGES[G.stage].length-56); e.vx*=Math.pow(.001,dt);
      if(e.stunned>0){ e.stunned-=dt; e.t=Math.max(e.t,.1); } // stun ticks HERE (was ~8x too long)
      if(e.t<=0&&e.stunned<=0)e.state='chase'; return;
    case 'windup':
      if(e.atkKind!=='rush'&&!TYPES[e.type]?.boss)e.face=player.x>=e.x?1:-1; // v87 boss windup locks facing: sidestep/dash out
      if(e.t<=0){ e.state='strike'; e.t=e.atkKind==='rush'?.26:.16; enemyStrike(e); }
      return;
    case 'strike':
      if(e.atkKind==='rush'){ e.x=clamp(e.x+e.face*285*dt,20,STAGES[G.stage].length-20); e.walkT+=dt*14; addParticles(e.x,e.y,1); }
      if(e.atkKind==='phantom'){ e.x=clamp(e.x+e.face*190*dt,20,STAGES[G.stage].length-20); }
      if(e.t<=0){
        if(e.comboLeft>0){ e.comboLeft--; e.state='windup'; e.face=player.x>=e.x?1:-1;
          e.t=e.type==='cutter'?.34:e.type==='landlord'?.62:.44; return; } // chained boss combo, still telegraphed
        e.state='recover'; e.t=e.type==='cobra'?.32:TYPES[e.type].boss?.42:.55; e.token=false; e.atkKind='normal';
      } return;
    case 'recover': { e.face=player.x>=e.x?1:-1;
      // cobra retreats after jabs
      if(e.type==='cobra'){ e.x-=e.face*70*dt; e.walkT+=dt*12; }
      if(e.t<=0)e.state='chase'; return; }
  }
  if(e.stunned>0){ e.stunned-=dt; e.state='hurt'; e.t=Math.max(e.t,.1); return; }
  // boss phases
  if(d.boss){
    const frac=e.hp/e.maxHp;
    if(e.type==='warden'){
      if(e.phase===1&&frac<.66){ e.phase=2; if(e.hasWeapon){dropWeapon(e.weapon||'crowbar',e.x,e.y);e.hasWeapon=false;} showMsg('WARDEN ENRAGED!',1.2); }
      if(e.phase===2&&frac<.33){ e.phase=3; if(!e.minionsCalled){e.minionsCalled=true;
        spawnEnemy('spike',e.x-120,36); spawnEnemy('spike',e.x+120,48); showMsg('WARDEN CALLS BACKUP!',1.2);} }
    } else if(frac<.5&&e.phase===1){ e.phase=2; e.poise=0; showMsg(d.name+' ENRAGED!',1.1);
      if(e.type==='landlord'&&!e.minionsCalled){ e.minionsCalled=true;
        spawnEnemy('bruno',e.x-130,36); showMsg('LANDLORD CALLS BRUNO!',1.2); } }
  }
  const dx=player.x-e.x, dy=player.y-e.y, adx=Math.abs(dx);
  e.face=dx>=0?1:-1;
  const attackers=enemies.filter(o=>o.token&&!o.dead).length;
  // approach INSIDE attack range (was range+10, so enemies stopped short and never attacked an idle player)
  const wantRange=e.type==='cobra'?d.range-2:d.range-4;
  let tx=player.x+(e.slotSide||1)*wantRange, ty=clamp(player.y+(e.slotLane||0),28,50);
  // v86 boss specials — long telegraphs, locked directions, jump/sidestep
  // answers exist for every one; difficulty comes from patterns, not speed
  if(d.boss&&e.specialCd<=0&&e.atkCd<=0&&(e.token||attackers<2)){
    if(e.type==='cutter'&&adx>64&&adx<205){
      addSpark(e.x,e.y,34); addParticles(e.x,e.y,16,0x9a4ae0);
      e.x=clamp(player.x+(player.face||1)*52,24,STAGES[G.stage].length-24); e.y=player.y;
      e.face=player.x>=e.x?1:-1; addSpark(e.x,e.y,34);
      e.token=true; e.state='windup'; e.atkKind='phantom'; e.t=.5; e.comboLeft=e.phase>=2?1:0;
      e.atkCd=1.15; e.specialCd=4.4; showMsg('PHANTOM SLASH!',.7); return;
    }
    if(e.type==='warden'&&adx>72&&adx<190&&Math.abs(dy)<17){
      e.token=true; e.state='windup'; e.atkKind='rush'; e.t=.58; e.comboLeft=0;
      e.atkCd=1.5; e.specialCd=4.8; showMsg('WARDEN RUSH!',.7); return;
    }
    if(e.type==='landlord'&&adx<82&&Math.abs(dy)<19){
      e.token=true; e.state='windup'; e.atkKind='slam'; e.t=.8; e.comboLeft=e.phase>=2?1:0;
      e.atkCd=1.8; e.specialCd=4.6; showMsg('LANDLORD SLAM - JUMP!',.8); return;
    }
  }
  if(adx<d.range+6&&Math.abs(dy)<16&&e.atkCd<=0&&(e.token||attackers<2)){
    e.token=true; e.state='windup'; e.atkKind='normal';
    e.t=d.windup*(d.boss&&e.phase>=2?.8:1);
    e.comboLeft=d.boss?(e.type==='cutter'?(e.phase>=2?2:1):e.phase>=2?1:0):0;
    e.atkCd=d.cd*rand(.85,1.2); return;
  }
  // warden phase2 shoulder rush / landlord approach
  const speed=d.speed*(d.boss&&e.phase>=2?1.45:1)*(e.type==='cobra'&&adx<130?1.7:1)*(adx>130?2.2:adx>80?1.8:1); // hurry in from far, never stroll/stuck off-screen
  // steering: waypoint AROUND drum/prop — go to a point past it on the
  // side with lane room, so velocity never points into the drum (that was
  // the 45s run-in-place: separation pushed out, steering pushed back in)
  let avoidX=1, avoidY=1;
  for(const b of barrels){
    if(b.dead)continue;
    const dir=Math.sign(tx-e.x||1), ahead=(b.x-e.x)*dir;
    if(ahead>-30&&ahead<78&&Math.abs(b.y-e.y)<24&&Math.abs(tx-b.x)>26){
      const side=b.y>=(LANE_MIN+LANE_MAX)/2?-1:1; // side with room inside lane
      ty=clamp(b.y+side*17,LANE_MIN,LANE_MAX);
      if(ahead>-30)tx=b.x+dir*52; // waypoint past the drum first
      // lane-shift FIRST, creep forward only: full-speed +x into the drum
      // ellipse just grinds (collision cancels it every frame)
      if(Math.abs(e.y-ty)>5){ avoidX=.9; avoidY=2.4; }
    }
  }
  // stuck watchdog: intent to move but barely displaced -> sidestep hard
  e.stuckT=(e.stuckT||0)+dt;
  if(e.stuckT>.5){
    const moved=Math.hypot(e.x-(e.lastX??e.x),(e.y-(e.lastY??e.y))*1.8);
    if(Math.hypot(tx-e.x,(ty-e.y)*1.8)>42&&moved<4){
      e.y=clamp(e.y+(e.y>=(LANE_MIN+LANE_MAX)/2?-17:17),LANE_MIN,LANE_MAX);
      e.mvy=(e.y>=(LANE_MIN+LANE_MAX)/2?-1:1)*speed*.8;
    }
    e.stuckT=0; e.lastX=e.x; e.lastY=e.y;
  }
  const dist=Math.hypot(tx-e.x,(ty-e.y)*1.8);
  const arrive=clamp(dist/70,.25,1); // slow into their slot
  const wantX=(Math.abs(tx-e.x)>3?clamp(tx-e.x,-1,1):0)*speed*arrive*avoidX;
  const wantY=(Math.abs(ty-e.y)>2.5?clamp(ty-e.y,-1,1):0)*speed*.55*arrive*avoidY;
  const ease=1-Math.exp(-8*dt); // ~125ms accel/friction, no snap start/stop
  e.mvx=lerp(e.mvx,wantX,ease); e.mvy=lerp(e.mvy,wantY,ease);
  e.x+=e.mvx*dt; e.y+=e.mvy*dt;
  const spd=Math.hypot(e.mvx,e.mvy*1.8);
  const moving=spd>7;
  if(moving)e.walkT+=dt*(e.type==='cobra'?12:8)*clamp(spd/Math.max(1,speed),.3,1.15);
  e.state=moving?'walk':'idle';
  e.x=clamp(e.x,20,STAGES[G.stage].length-20); e.y=clamp(e.y,LANE_MIN,LANE_MAX);
}
// Strong positional separation: enemies can never stack into one silhouette,
// and nobody stands inside the hero. Ellipse metric matches lane depth.
function separateBodies(){
  const solid=enemies.filter(e=>!e.dead&&e.state!=='grabbed');
  for(let pass=0;pass<4;pass++){
    for(let i=0;i<solid.length;i++)for(let j=i+1;j<solid.length;j++){
      const a=solid[i],b=solid[j];
      if(Math.abs(a.z-b.z)>24)continue;
      let dx=b.x-a.x, dy=(b.y-a.y)*1.8;
      const minD=(TYPES[a.type].heavy||TYPES[b.type].heavy)?60:52;
      let d=Math.hypot(dx,dy);
      if(d>=minD)continue;
      if(d<.01){ dx=(i%2?1:-1); dy=(j%2?1:-1)*.6; d=Math.hypot(dx,dy); }
      const push=(minD-d)/d*.5;
      const aDown=a.state==='down', bDown=b.state==='down';
      const aw=aDown?.25:.5, bw=bDown?.25:.5;
      a.x-=dx*push*aw*2*.5; a.y-=dy/1.8*push*aw*2*.5;
      b.x+=dx*push*bw*2*.5; b.y+=dy/1.8*push*bw*2*.5;
      a.y=clamp(a.y,LANE_MIN,LANE_MAX); b.y=clamp(b.y,LANE_MIN,LANE_MAX);
      a.x=clamp(a.x,20,STAGES[G.stage].length-20); b.x=clamp(b.x,20,STAGES[G.stage].length-20);
      // hard minimum X gap when sharing a lane, so torsos/weapons never stack in one column
      if(Math.abs(a.y-b.y)<13&&Math.abs(b.x-a.x)<44){
        const dir=b.x>=a.x?1:-1, need=(44-Math.abs(b.x-a.x))/2;
        a.x=clamp(a.x-dir*need,20,STAGES[G.stage].length-20);
        b.x=clamp(b.x+dir*need,20,STAGES[G.stage].length-20);
      }
    }
    // HARD prop collision: nobody (enemy or hero) stands inside a drum;
    // push out along ellipse normal and cancel velocity into the prop so
    // steering slides around instead of grinding in place
    for(const e of [...solid,player]){
      if(e.state==='down'||e.dead||(e.z||0)>20)continue;
      for(const b of barrels){
        if(b.dead)continue;
        // box footprint (ellipse needed 22 lane clearance; lane is only 26
        // deep, so a drum at y42 sealed the whole floor). Push out along
        // the smallest penetration axis; lane diff >=12 passes cleanly.
        const hw=b.kind==='cone'?11:(b.kind==='crate'||b.kind==='box')?19:17, hl=12;
        const dx=e.x-b.x, dy=e.y-b.y;
        if(Math.abs(dx)>=hw||Math.abs(dy)>=hl)continue;
        const penX=hw-Math.abs(dx), penY=hl-Math.abs(dy);
        if(penY<=penX){ e.y=clamp(b.y+(dy>=0?hl:-hl),LANE_MIN,LANE_MAX);
          if(Math.sign(e.mvy||0)!==Math.sign(dy||1))e.mvy=0; }
        else { e.x=clamp(b.x+(dx>=0?hw:-hw),20,STAGES[G.stage].length-20);
          if(Math.sign(e.mvx||0)!==Math.sign(dx||1))e.mvx=0; }
      }
    }
    if(!player.dead&&player.z<24){
      for(const e of solid){
        if(e.state==='down')continue;
        let dx=e.x-player.x, dy=(e.y-player.y)*1.8;
        const minD=31; let d=Math.hypot(dx,dy);
        if(d>=minD)continue;
        if(d<.01){ dx=e.face; dy=0; d=1; }
        const push=(minD-d)/d;
        e.x+=dx*push*.72; e.y=clamp(e.y+dy/1.8*push*.72,LANE_MIN,LANE_MAX);
        player.x=clamp(player.x-dx*push*.28,22,STAGES[G.stage].length-24);
        player.y=clamp(player.y-dy/1.8*push*.28,LANE_MIN,LANE_MAX);
      }
    }
  }
  // hard resolve: exact totem overlap is impossible even at walls/dialogue spawn
  for(let i=0;i<solid.length;i++)for(let j=i+1;j<solid.length;j++){
    const a=solid[i],b=solid[j];
    if(Math.abs(a.x-b.x)<40&&Math.abs(a.y-b.y)<12){
      const dir=b.x>=a.x?1:-1;
      b.x=clamp(a.x+dir*44,20,STAGES[G.stage].length-20);
      if(Math.abs(a.x-b.x)<40)b.y=clamp(a.y+(a.y<39?15:-15),LANE_MIN,LANE_MAX);
    }
    a.y=clamp(a.y,LANE_MIN,LANE_MAX); b.y=clamp(b.y,LANE_MIN,LANE_MAX);
  }
}
function updateWorld(dt){
  if(G.bossCardT>0){ G.bossCardT-=dt; if(G.bossCardT<=0)$('boss-card').style.display='none'; }
  // story dialogue freezes the fight: nobody gets beaten up mid-sentence
  if(dialogueActive()){ inputConsumed=true; return; } // presses during story never queue into combat
  G.time+=dt;
  if(G.bossCardT>0){ inputConsumed=true; return; }
  if(G.hitStop>0){ G.hitStop-=dt; return; } // brief: presses survive hit-stop (E pickup)
  const anyAlive=enemies.some(e=>!e.dead);
  const bossIntro=G.bossCardT>0||enemies.some(e=>!e.dead&&e.state==='bossintro');
  if(anyAlive&&!bossIntro&&!dialogueActive())G.timer-=dt; // timer pauses GO phase + boss intro (dialogue returns above)
  if(G.timer<=0&&anyAlive&&!bossIntro&&!dialogueActive()){ G.timer=99;
    const waveJustCleared=!enemies.some(e=>!e.dead)||G.time-(G.lastClear||-99)<3;
    if(!waveJustCleared&&player.state!=='special'&&player.state!=='dash'){ player.iframes=0; hurtPlayer(12,player.x+1); showMsg('TIME’S UP! -12 HP',1.25); } }
  updatePlayer(dt);
  for(const e of enemies) updateEnemy(e,dt);
  separateBodies();
  enemies=enemies.filter(e=>!(e.dead&&e.downT<=-.4));
  for(const d of drops){ d.t-=dt; d.z=0; if(d.vx){d.x+=d.vx*dt; d.vx*=Math.max(0,1-dt*6);} }
  drops=drops.filter(d=>d.t>0);
  for(const pr of projectiles){
    pr.x+=pr.vx*dt; pr.t-=dt;
    for(const e of enemies){ if(!e.dead&&e.state!=='down'&&Math.abs(e.x-pr.x)<22&&Math.abs(e.y-pr.y)<15){
      const pw=WEAPONS[pr.type]||WEAPONS.crate; hurtEnemy(e,Math.max(1,Math.round(pw.dmg*HEROES[player.kind].dmgMul)),pw.knock,{forceDown:true,launch:true,heavyHit:true,stunned:pw.stunned||0,dir:Math.sign(pr.vx)||1}); pr.t=0; break; } }
    if(pr.t>0)for(const b of barrels){ if(!b.dead&&Math.abs(b.x-pr.x)<20&&Math.abs(b.y-pr.y)<16){
      b.hp-=WEAPONS[pr.type]?.dmg||10; addParticles(b.x,b.y,10); pr.t=0;
      if(b.hp<=0){ b.dead=true; G.score+=150; addParticles(b.x,b.y,22); SFX.heavy();
        const roll=Math.random();
        if(roll<.4)drops.push({type:'food',x:b.x,y:clamp(b.y,28,50),t:25,z:0,vz:0,vx:0});
        else if(roll<.55)drops.push({type:'medkit',x:b.x,y:clamp(b.y,28,50),t:25,z:0,vz:0,vx:0});
        else dropWeapon(DROP_WEAPONS[Math.floor(Math.random()*DROP_WEAPONS.length)],b.x,b.y); }
      break; } }
  }
  projectiles=projectiles.filter(p=>p.t>0);
  for(const s of sparks)s.t-=dt; sparks=sparks.filter(s=>s.t>0);
  for(const pt of particles){ pt.t-=dt; pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.z+=pt.vz*dt; pt.vz-=420*dt; if(pt.z<0)pt.z=0; }
  particles=particles.filter(pt=>pt.t>0);
  if(G.hitsT>0){ G.hitsT-=dt; if(G.hitsT<=0)G.hits=0; }
  // wave / stage progression
  const alive=enemies.filter(e=>!e.dead);
  if(alive.length===0)G.lastClear=G.time;
  if(G.mode==='play'&&alive.length===0&&!player.dead){
    if(G.bossSpawned){
      G.clearT+=dt;
      if(G.clearT>.9){ G.clearT=0; G.score+=1000; SFX.clear(); G.bossSpawned=false;
        const last=G.stage>=STAGES.length-1, stg=G.stage;
        showScene('clear',()=>{
          if(last)playCutscene(endingShots(player.kind),()=>gameOver(true));
          else playCutscene(transitionShots(player.kind,stg),()=>{
            G.mode='play'; showMsg('STAGE CLEAR!',1.6); startStage(stg+1,{fromCutscene:true,keepWeapon:true}); });
        },stg); }
    } else if(player.x>=G.gateX-30||G.wave<0){ spawnWave(); }
    else G.goArrow=true;
  } else G.goArrow=false;
  // camera
  const target=clamp(player.x-130+player.face*18,0,STAGES[G.stage].length-W); // slight lookahead toward facing
  G.camX=lerp(G.camX,target,1-Math.pow(.001,dt));
  G.shake=Math.max(0,G.shake-dt*2.4);
}

// ---------- render ----------
function poseFor(e){
  if(e.state==='down'||e.dead)return'down';
  if(e.state==='hurt'||e.stunned>0)return'hurt';
  if(e.state==='windup')return'windup';
  if(e.state==='strike')return e.hasWeapon?'swing':'punch3';
  if(e.state==='grabbed')return'hurt';
  if(e.state==='walk')return'walk'+(Math.floor(e.walkT)%6);
  return 'idle'+(Math.floor(G.time*6+e.walkT)%4);
}
function playerPose(){
  const p=player;
  if(p.dead)return'down';
  if(p.state==='pickup'&&p.t>0)return'grab';
  if(['punch1','punch2','punch3','kick','swing','grab','throw','hurt','dash','block','special'].includes(p.state)&&p.t>0)return p.state;
  if(p.z>4)return'jump';
  if(p.state==='walk')return'walk'+(Math.floor(p.walkT)%6);
  return 'idle'+(Math.floor(G.time*6)%4);
}
let sprIdx=0, shadowIdx=0;
function drawActor(kind,x,y,z,face,pose,scale,flash,blink,walkT=0,weapon=null,atkT=0,hero=false){
  currentActorKey=hero?'hero':(drawActor._key||kind);
  const sx=x-G.camX, sy=y+z;
  if(sx<-50||sx>W+50)return;
  const lunge=(pose==='swing'||pose==='strike'||pose==='windup')?face*7:pose==='down'?face*10:0;
  drawShadow(x+lunge,y,(hero?40:36)*(scale||1),FLOOR_BASE_DY);
  drawCharSprite(kind,x,y,z,face,pose,flash,blink,walkT,weapon,atkT,hero);
}
// hero marker: gold triangle bobbing over the head + gold ground ring, so the
// player is always findable even buried under a crowd of enemies
const markerCv=document.createElement('canvas'); markerCv.width=32; markerCv.height=32;
{ const c=markerCv.getContext('2d');
  c.fillStyle='#12121c'; c.beginPath(); c.moveTo(16,30); c.lineTo(2,6); c.lineTo(30,6); c.closePath(); c.fill();
  c.fillStyle='#d8a43c'; c.beginPath(); c.moveTo(16,26); c.lineTo(6,9); c.lineTo(26,9); c.closePath(); c.fill(); }
const ringCv=document.createElement('canvas'); ringCv.width=128; ringCv.height=32;
{ const c=ringCv.getContext('2d');
  c.strokeStyle='rgba(216,164,60,.95)'; c.lineWidth=5;
  c.beginPath(); c.ellipse(64,16,56,11,0,0,7); c.stroke(); }
function markerMesh(cv,w,h,order){
  const tex=new THREE.CanvasTexture(cv);
  const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
  mesh.visible=false; mesh.renderOrder=order; scene.add(mesh); return mesh;
}
const heroMarker=markerMesh(markerCv,9,9,200);
const heroRing=markerMesh(ringCv,38,10,9);
// swing arc trail: coloured per weapon, wrench arc deliberately smaller
const trailCv=document.createElement('canvas'); trailCv.width=128; trailCv.height=128;
{ const c=trailCv.getContext('2d');
  c.strokeStyle='rgba(255,255,255,.9)'; c.lineCap='round';
  c.lineWidth=13; c.beginPath(); c.arc(64,64,48,-1.15,.75); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=22;
  c.beginPath(); c.arc(64,64,44,-.95,.55); c.stroke(); }
const heroTrail=markerMesh(trailCv,64,64,60);
const TRAIL_COL={bat:0xd8a43c,pipe:0xb8c4d4,katana:0xe8f4ff,chain:0x9fb4d8,wrench:0xffc46b,crowbar:0xff7a5a,bottle:0x7ae08a,brick:0xe08a6b,soda:0xff8ab0,crate:0xc98a4a};
const TRAIL_SCALE={wrench:.62,bottle:.7,brick:.7,soda:.66,chain:1.12,katana:1.08};
function drawProp(frame,x,y,z,scale=1,flip=1,opacity=1,col=null){
  const sx=x-G.camX; if(sx<-50||sx>W+50||sprIdx>=sprPool.length)return;
  const spr=sprPool[sprIdx++];
  setFrame(spr,frame); spr.mesh.visible=true;
  spr.mesh.scale.set(flip*scale,scale,1);
  spr.mesh.position.set(sx,y+z+9,clamp(y/40,-1,2)); spr.mesh.renderOrder=5;
  if(col&&spr.mat.color.set)spr.mat.color.set(col);else spr.mat.color.setScalar(1); spr.mat.opacity=opacity;
}
let heroMarkerPos={x:0,y:0,ringX:0,ringY:0};
function drawHero(){
  const kaiSheet=player.weapon in WEAPON_ROW&&playerPose().startsWith('idle');
  const crateHold=player.weapon==='crate'&&playerPose().startsWith('idle');
  drawActor(player.kind,player.x,player.y,player.z,player.face,kaiSheet?'idle0':crateHold?'grab':playerPose(),1,
    player.flash,player.iframes>0.55&&!player.dead,player.walkT,player.weapon,
    playerPose().startsWith('idle')?.32:player.t,true);
  // marker drawn in the same call as the sprite, from the exact same
  // x/y/z, so it can never lag a lunge or a jump. Figure centre in the
  // sheet sits slightly toward facing; head top is ~CHAR_H-9 above feet.
  if(G.mode==='play'&&!player.dead){
    const cx=player.x-G.camX;
    const headY=player.y+player.z+(CHAR_H[player.kind]||62)-9;
    const bobY=Math.sin(G.time*7)*1.6;
    heroMarker.visible=true;
    heroMarker.position.set(cx,headY-2+bobY,3);
    heroRing.visible=true;
    heroRing.position.set(cx,player.y+FLOOR_BASE_DY,-1);
    heroMarkerPos={x:cx,y:headY-2+bobY,ringX:cx,ringY:player.y+FLOOR_BASE_DY};
  } else { heroMarker.visible=false; heroRing.visible=false; }
  if(G.mode==='play'&&player.state==='special'&&player.t>0){
    // SP energy arc: gold Kai / teal Vex, grows on charge, whirls with
    // the spinning-kick frames, fades on landing
    const el=SPECIAL_DUR-player.t, pr=clamp(el/SPECIAL_DUR,0,1);
    const grow=el<.27?.45+el/.27*.55:1;
    const sc=grow*(1.18+.22*Math.sin(pr*Math.PI));
    heroTrail.visible=true;
    heroTrail.material.color.set(player.kind==='vex'?0x2fd8c8:0xffc46b);
    heroTrail.material.opacity=(el<.27?.3+el/.27*.35:Math.sin(clamp((el-.2)/.72,0,1)*Math.PI)*.62);
    heroTrail.scale.set(player.face*sc,sc,1);
    if(heroTrail.rotation)heroTrail.rotation.z=player.face*(2.4-pr*7.5);
    heroTrail.position.set(player.x-G.camX,player.y+player.z+32+(el>.27&&el<.74?Math.sin((el-.27)/.47*Math.PI)*17:0),3);
  }
  else if(G.mode==='play'&&player.weapon&&player.state==='swing'&&player.t>0){
    const pr=clamp((0.32-player.t)/0.32,0,1);
    const sc=(TRAIL_SCALE[player.weapon]||1)*(0.85+0.3*Math.sin(pr*Math.PI));
    heroTrail.visible=true;
    heroTrail.material.color.set(TRAIL_COL[player.weapon]||0xffffff);
    heroTrail.material.opacity=Math.sin(pr*Math.PI)*.85;
    heroTrail.scale.set(player.face*sc,sc,1);
    if(heroTrail.rotation)heroTrail.rotation.z=player.face*(1.15-pr*2.3);
    heroTrail.position.set(player.x-G.camX+player.face*14,player.y+player.z+34,3);
  } else heroTrail.visible=false;
}
let cullFixed=false;
function render(){
  if(!cullFixed){cullFixed=true;scene.traverse&&scene.traverse(o=>{o.frustumCulled=false;});}
  const shx=G.shake>0?rand(-1,1)*G.shake*4:0, shy=G.shake>0?rand(-1,1)*G.shake*2.5:0;
  bgLayers[0].tex.offset.x=G.camX*.00045; // slow sky/moon parallax, stays clear of HUD bgLayers[1].tex.offset.x=G.camX*.00156;
  bgLayers.forEach(l=>l.mesh.position.set(160+shx,90+shy,l.mesh.position.z));
  sprIdx=0; shadowIdx=0; shadowSprIdx=0;
  for(const kind in charPools)for(const sp of charPools[kind])sp.mesh.visible=false;
  for(const kind in runPools)for(const sp of runPools[kind])sp.mesh.visible=false;
  for(const sp of kaiWeaponPool)sp.mesh.visible=false;
  for(const kind in armedPools)for(const sp of armedPools[kind])sp.mesh.visible=false;
  for(const kind in armedRunPools)for(const sp of armedRunPools[kind])sp.mesh.visible=false;
  for(const kind in specialPools)specialPools[kind].mesh.visible=false;
  for(const name in propPools)for(const sp of propPools[name])sp.mesh.visible=false;
  for(const m of shadowSprites)m.visible=false; kaiWeaponIdx=0; for(const k in charIdxByKind)charIdxByKind[k]=0; for(const k in propIdx)propIdx[k]=0;
  if(cutsceneActive()){ heroMarker.visible=false; heroRing.visible=false; heroTrail.visible=false; drawCutscene();
    for(let i=sprIdx;i<sprPool.length;i++)sprPool[i].mesh.visible=false;
    renderer.render(scene,camera); updateHud(); return; }
  for(const b of barrels){ if(!b.dead){ drawShadow(b.x,b.y,34,FLOOR_BASE_DY); drawPropSprite(b.kind||'barrel',b.x,b.y,FLOOR_BASE_DY+2); } }
  for(const d of drops){
    drawShadow(d.x,d.y,Math.max(18,(PROP_H[d.type]||20)*.85),FLOOR_BASE_DY); // shadow exactly under the prop base
    const blink=d.t<3?(Math.floor(G.time*7)%2===0?.3:1):1; // warn before despawn
    drawPropSprite(d.type,d.x,d.y,FLOOR_BASE_DY+2,1,false,1,0,false,blink); // base on feet line y-9, never waist/parapet
  }
  const actors=[...enemies].sort((a,b)=>a.y-b.y);
  let playerDrawn=false;
  for(const e of actors){
    if(!playerDrawn&&player.y-16<=e.y){ drawHero(); playerDrawn=true; } // hero wins same/slightly-front lane
    drawActor._key=actorKey(e); drawActor(e.kind,e.x,e.y,e.z,e.face,poseFor(e),TYPES[e.type].scale,e.state==='windup'?.12:e.flash,false,e.walkT,e.hasWeapon?e.weapon:null,e.t);
    // NO weapon overlay while running: armed-run sheet carries it.
    if(e.hasWeapon&&e.state!=='down'&&!armedPools[e.kind]&&(!poseFor(e).startsWith('walk')||!armedRunPools[e.kind])){
      const [fdx,fdz]=fistAnchor(e.kind,0,e.y);
      drawPropSprite(e.weapon,e.x+e.face*fdx,e.y,e.z+fdz-2,e.face,true,1,(e.state==='windup'?-1.9:e.state==='strike'?.45:heldRot(e.weapon,e.face)),true);
    }
    
  }
  if(!playerDrawn) drawHero();
  
  if(player.weapon&&player.weapon!=='crate'&&player.weapon!==HERO_SIGNATURE[player.kind]&&playerPose().startsWith('walk')){
    // non-signature weapon while running: the REAL weapon, grip point in
    // the run fist, bobbing with the stride (fistAnchor follows walkT)
    const [fdx,fdz]=fistAnchor(player.kind,player.walkT,player.y);
    drawPropSprite(player.weapon,player.x+player.face*fdx,player.y,player.z+fdz-2,player.face,true,1,heldRot(player.weapon,player.face,player.walkT),true);
  }
  if(player.state==='pickup'&&player.t>0&&player.pickupType){
    // dedicated pickup animation: grab pose + the item rises from the
    // floor into the hand (crate overhead) with gold sparkles — never a
    // placeholder box or a wrong sheet figure
    const pr=clamp(1-player.t/.34,0,1), ease=1-Math.pow(1-pr,2);
    const targetZ=player.pickupType==='crate'?34:32;
    drawPropSprite(player.pickupType,player.x+player.face*16,player.y,player.z+2+(targetZ-2)*ease,player.face,true,.85+.15*ease,(1-ease)*-.6*player.face,true);
  }
  else if(player.weapon==='crate'&&playerPose()!=='swing')
    drawPropSprite('crate',player.x+player.face*19,player.y,player.z+34,player.face,true,1,0,true);
  else if(player.weapon&&playerPose()==='kick')
    drawPropSprite(player.weapon,player.x+player.face*17,player.y,player.z+36,player.face,true,1,heldRot(player.weapon,player.face),true);
  else if(player.weapon&&playerPose()==='special'){
    // held weapon whirls around the hero with the spin, grip orbiting —
    // never frozen at a fixed anchor while the body rotates under it
    const el=SPECIAL_DUR-player.t, a=player.face*(el*11);
    drawPropSprite(player.weapon,player.x+Math.cos(a)*24,player.y,player.z+32+Math.sin(a)*15,player.face,true,1,a+1.2,true);
  }
  else if(player.weapon&&['jump','dash','block','grab','throw'].includes(playerPose()))
    drawPropSprite(player.weapon,player.x+player.face*16,player.y,player.z+34,player.face,true,1,heldRot(player.weapon,player.face),true); // never vanishes mid-jump/dash/block
  else if(player.weapon&&(playerPose()==='hurt'||playerPose()==='down'))
    drawPropSprite(player.weapon,player.x+player.face*16,player.y,player.z+14,player.face,true,1,-.5*player.face,true);
  else if(player.weapon&&!(player.weapon in WEAPON_ROW)&&playerPose()!=='swing'&&!playerPose().startsWith('walk'))
    drawPropSprite(player.weapon,player.x+(player.weapon==='crate'?0:player.face*19),player.y,player.z+(player.weapon==='crate'?52:['brick','soda','bottle'].includes(player.weapon)?30:34),player.face,true,1,(playerPose()==='swing'?.55:player.weapon==='bottle'?-.15:-.75)*player.face,player.weapon!=='crate');
  for(const pr of projectiles) drawPropSprite(pr.type,pr.x,pr.y,pr.z,Math.sign(pr.vx));
  for(const s of sparks) drawProp('spark',s.x,s.y,s.z,.24);
  for(const pt of particles) drawProp('spark',pt.x,pt.y,pt.z,.2,1,1,pt.col);
  // GO is a big blinking DOM arrow (updateHud), not a tiny spark
  for(let i=sprIdx;i<sprPool.length;i++)sprPool[i].mesh.visible=false;
  for(const kind in charPools)for(let i=charIdxByKind[kind]||0;i<charPools[kind].length;i++)charPools[kind][i].mesh.visible=false;
  for(const kind in runPools)for(let i=charIdxByKind[kind]||0;i<runPools[kind].length;i++)runPools[kind][i].mesh.visible=false;
  for(const kind in armedRunPools)for(let i=charIdxByKind[kind]||0;i<armedRunPools[kind].length;i++)armedRunPools[kind][i].mesh.visible=false;
  for(const kind in armedPools)for(let i=charIdxByKind[kind]||0;i<armedPools[kind].length;i++)armedPools[kind][i].mesh.visible=false;
  
  for(const name in propPools)for(let i=propIdx[name]||0;i<propPools[name].length;i++)propPools[name][i].mesh.visible=false;
  for(let i=shadowSprIdx;i<shadowSprites.length;i++)shadowSprites[i].visible=false;
  for(let i=shadowIdx;i<shadowPool.length;i++)shadowPool[i].mesh.visible=false;
  renderer.render(scene,camera);
  updateHud();
}
const _plateRight=(typeof document!=='undefined'&&document.querySelector)?document.querySelector('.plate.right'):null;
const _plateLeft=(typeof document!=='undefined'&&document.querySelector)?document.querySelector('.plate.left'):null;
function updateHud(){
  const inPlay=G.mode==='play';
  for(const el of [_plateLeft,_plateRight,$('timer-box')])if(el&&el.style)el.style.display=inPlay?'':'none';
  const ga=$('go-arrow'); if(ga&&ga.style)ga.style.display=(G.goArrow&&G.mode==='play'&&!dialogueActive())?'block':'none';
  $('php').style.width=clamp(player.hp/player.maxHp*100,0,100)+'%';
  $('lives').textContent='×'+Math.max(0,G.lives);
  $('timer').textContent=Math.max(0,Math.ceil(G.timer));
  $('score').textContent='SCORE '+G.score;
  const cb=$('combo'); cb.textContent=G.hits>=2?G.hits+' HITS!':'';
  const nearDrop=nearestDrop();
  const pp=$('pickup-prompt');
  const grabbable=!player.weapon&&!player.grabbed&&enemies.find(e=>!e.dead&&!TYPES[e.type].boss&&e.state!=='grabbed'&&(e.stunned>0||e.state==='down')&&Math.abs(e.x-player.x)<34&&Math.abs(e.y-player.y)<18);
  if(grabbable&&G.mode==='play'&&!player.dead&&player.z<=0&&!dialogueActive()){ pp.style.display='block';
    pp.textContent='Z / HIT — GRAB!'; const px=clamp((grabbable.x-G.camX)/W*100,12,88), py=clamp((1-(grabbable.y+44)/180)*100,18,82);
    pp.style.left=px+'%'; pp.style.top=py+'%'; }
  else if(nearDrop&&G.mode==='play'&&!player.dead&&player.z<=0&&!dialogueActive()){ pp.style.display='block';
    pp.textContent='E / TAKE - '+(WEAPONS[nearDrop.type]?.name||(nearDrop.type==='medkit'?'MEDKIT':'FOOD'));
    const px=clamp((nearDrop.x-G.camX)/W*100,12,88), py=clamp((1-(nearDrop.y+34)/180)*100,18,82);
    pp.style.left=px+'%'; pp.style.top=py+'%'; }
  else pp.style.display='none';
  const mw=$('meter-wrap'); if(mw&&mw.style)mw.style.display=inPlay?'flex':'none';
  const mf=$('meter-fill'); mf.style.width=G.meter+'%';
  const spFull=G.meter>=100;
  mf.style.background=spFull?'#fff3d0':'#d8a43c';
  mf.style.boxShadow=spFull?'0 0 10px 3px rgba(255,196,107,.95)':'none';
  const ml=$('meter-label'); if(ml)ml.textContent=spFull?'SP ★ READY! B':'SP ★';
  $('weapon-label').textContent=player.weapon?WEAPONS[player.weapon].name+' · '+player.weaponDur+'×':'BARE HANDS';
  const boss=enemies.find(e=>TYPES[e.type].boss&&!e.dead);
  const near=boss||enemies.filter(e=>!e.dead).sort((a,b)=>dist2(player,a)-dist2(player,b))[0];
  // hide empty target bar/name/portrait during GO (score row stays)
  for(const id of ['enemy-name','ehp','e-portrait']){ const el=$(id);
    const host=id==='e-portrait'?el:(el&&el.parentElement);
    if(host&&host.style)host.style.display=near?'':'none'; }
  if(_plateRight&&_plateRight.classList)_plateRight.classList.toggle('compact',!near);
  if(near){ $('enemy-name').textContent='TARGET · '+TYPES[near.type].name;
    $('ehp').style.width=clamp(near.hp/near.maxHp*100,0,100)+'%';
    const ep=$('e-portrait'); if(ep&&ep.dataset&&ep.dataset.kind!==near.type)setPortrait(ep,near.type); }
  else { $('enemy-name').textContent=''; $('ehp').style.width='0%'; }
  // bottom boss HP bar hidden while story dialogue is up (name must not bleed through the box)
  $('boss-bar-wrap').style.display=(boss&&!dialogueActive())?'block':'none';
  if(boss)$('boss-hp').style.width=clamp(boss.hp/boss.maxHp*100,0,100)+'%';
  if(G.pendingWaveMsg&&G.mode==='play'&&!dialogueActive()){ showMsg(G.pendingWaveMsg,1.1); G.pendingWaveMsg=null; }
  if(G.msgT>0&&(G.mode==='play'||G.mode==='cutscene')&&!G.paused&&!dialogueActive()){ G.msgT-=frameDt; if(G.msgT<=0)$('message').style.opacity=0; }
  if(G.debug){
    $('debug').style.display='block';
    $('debug').textContent=`FPS ${G.fps.toFixed(0)}  JS ${G.jsMs.toFixed(2)}ms  DRAW ${renderer.info.render.calls}\nFIRST FRAME ${G.firstFrameMs.toFixed(0)}ms  STAGE ${G.stage+1} WAVE ${G.wave+1} ENEMIES ${enemies.filter(e=>!e.dead).length}`;
  } else $('debug').style.display='none';
}

// ---------- main loop: fixed timestep ----------
let acc=0,last=performance.now(),frames=0,fpsT=0,frameDt=STEP;
function loop(now){
  requestAnimationFrame(loop);
  const t0=performance.now();
  let dt=Math.min((now-last)/1000,.1); last=now; frameDt=dt;
  frames++; fpsT+=dt; if(fpsT>=.5){G.fps=frames/fpsT;frames=0;fpsT=0;}
  if(G.mode==='title'||G.mode==='over'||G.mode==='win'){
    if(pressed.Digit1)selectHero('kai');
    if(pressed.Digit2)selectHero('vex');
  }
  if(pressed.Enter&&(G.mode==='title'||G.mode==='over'||G.mode==='win')){
    delete pressed.Enter;
    if(essentialDone)startGame(); // gate: no black texture-less gameplay while essentials download
  }
  if(pressed.KeyM){ muted=!muted; if(muted)stopBlips(); updateMusic(); showMsg(muted?'SUARA MATI':'SUARA NYALA',.8); }
  if(pressed.Backquote) G.debug=!G.debug;
  if((pressed.Escape||pressed.KeyP)&&G.mode==='play') togglePause();
  inputConsumed=false;
  if(G.mode==='cutscene'){ updateCutscene(dt); inputConsumed=true; }
  else if(G.mode==='play'&&!G.paused){
    acc+=dt; let n=0;
    while(acc>=STEP&&n<5){ updateWorld(STEP); acc-=STEP; n++;
      if(inputConsumed)for(const k in pressed)delete pressed[k]; } // one press = one action even at 30fps (2 substeps)
    if(n===5)acc=0;
  } else { G.time+=dt; inputConsumed=true; }
  if(typeof document!=='undefined'&&document.body&&document.body.classList)document.body.classList.toggle('playing',G.mode==='play');
  render();
  if(!G.firstFrameMs)G.firstFrameMs=performance.now()-BOOT;
  const js=performance.now()-t0;
  G.jsMs=G.jsMs?lerp(G.jsMs,js,.05):js;
  if(inputConsumed)for(const k in pressed)delete pressed[k]; // presses survive hit-stop/dialogue/no-step frames
}
requestAnimationFrame(loop);
// hooks for automated playtest / verification
window.__game={G,player,HEROES,SPECIAL_DUR,specialFrame,FLOOR_BASE_DY,ARMED_RUN_FRAMES,selectHero,startGame,toMenu,PROP_H,GRIP_PT,RUN_FIST,fistAnchor,heldRot,dropWeapon,startStage,spawnWave,spawnBoss,playerAttack,hurtPlayer,pickupDrop,nearestDrop,advanceDialogue,skipDialogue,dialogueActive,dialogueVisible,cutsceneActive,cutsceneVisible,cutsceneInfo,advanceCutscene,skipCutscene,openingShots,transitionShots,endingShots,playCutscene,openingSeen,showScene,sceneLines,SCENES,voiceBlip,stopBlips,VOICE_BLIP,get blipCount(){return blipCount},MUSIC_TRACKS,MUSIC_BOSS,desiredMusicKey,updateMusic,togglePause,setPaused,showMsg,
  get muted(){return muted}, audioState:()=>({ctx:audioCtx?audioCtx.state:'none',unlocked:audioUnlocked,sfx:{...sfxStats},music:musicKey,muted,blips:blipCount}), get enemies(){return enemies}, get drops(){return drops}, get barrels(){return barrels},
  LANE_MIN,LANE_MAX,get shadowSprites(){return shadowSprites}, get heroMarkerPos(){return heroMarkerPos}, get heroOpacity(){return lastHeroOpacity},
  bootState:()=>({started:lazyStats.started,loaded:lazyStats.loaded,failed:lazyStats.failed,essentialDone,
    tex:{bg0:[bgLazy[0].loaded,bgLazy[0].base.image&&bgLazy[0].base.image.width],
      kaiSheet:[sheetTex.kai.loaded,sheetTex.kai.base.image&&sheetTex.kai.base.image.width],
      kaiRun:[runTex.kai.loaded,runTex.kai.base.image&&runTex.kai.base.image.width],
      spikeArmedRun:[armedRunTex.spike.loaded,armedRunTex.spike.base.image&&armedRunTex.spike.base.image.width],
      specialKai:[specialTex.kai.loaded,specialTex.kai.base.image&&specialTex.kai.base.image.width],
      specialVex:[specialTex.vex.loaded,specialTex.vex.base.image&&specialTex.vex.base.image.width]}}),
  inputState:()=>({keys:Object.keys(keys).filter(k=>keys[k]),touch:[...touchPointers.entries()],keyboard:[...keyboardKeys]}),
  metrics:()=>({firstFrameMs:G.firstFrameMs,jsMs:G.jsMs,fps:G.fps,drawCalls:renderer.info.render.calls,mode:G.mode,stage:G.stage,wave:G.wave,score:G.score,playerHp:player.hp,alive:enemies.filter(e=>!e.dead).length})};
// ---------- boot: preload ONLY wave-1 essentials, with real progress ----------
// v74: NO time cap. The v73 12s cap released the loading screen into a
// black, texture-less game on slow phones. Essentials are now ~1.2MB of
// WebP and the gate simply waits for them (failures resolve too, with a
// visible placeholder). Everything else loads lazily in the background.
let essentialDone=false;
{
  const cssImg=src=>new Promise(res=>{
    if(!src||typeof Image==='undefined')return res(false);
    const img=new Image(); let done=false; const fin=v=>{if(!done){done=true;res(v);}}; img.onload=()=>fin(true); img.onerror=()=>fin(false); setTimeout(()=>fin(false),8000); img.src=src;
  });
  // v87 true essentials only (~1.2MB): title + opening cutscene + wave 1.
  // Weapon sheets, other cast, later backgrounds warm in background during
  // the ~35s opening cutscene instead of gating first paint on slow phones.
  const jobs=[
    ()=>bgLazy[0].ensure(),
    ()=>cssImg(portKai), ()=>cssImg(portVex), ()=>cssImg(portSpike), ()=>cssImg(PORTRAITS.cutter), ()=>cssImg(PORTRAITS.ibu), ()=>cssImg(PORTRAITS.rara),
    ()=>sheetTex.kai.ensure(), ()=>runTex.kai.ensure(), ()=>armedRunTex.kai.ensure(),
    ()=>sheetTex.vex.ensure(), ()=>runTex.vex.ensure(), ()=>armedRunTex.vex.ensure(),
    ()=>sheetTex.spike.ensure(), ()=>runTex.spike.ensure(),
    ()=>armedTex.spike.ensure(), ()=>armedRunTex.spike.ensure(),
    ()=>sheetTex.ibu.ensure(), ()=>sheetTex.rara.ensure(),
    ...Object.values(specialTex).map(t=>()=>t.ensure()),
    ...Object.keys(propTex).map(n=>()=>propTex[n].ensure()),
  ];
  let done=0;
  bootProgress(25,'LOADING STAGE 1… 0/'+jobs.length);
  Promise.all(jobs.map(j=>Promise.resolve().then(j).catch(()=>false).then(ok=>{
    done++; bootProgress(25+Math.round(done/jobs.length*70),'LOADING STAGE 1… '+done+'/'+jobs.length);
    return ok;
  }))).then(()=>{
    essentialDone=true;
    try{ if(typeof window!=='undefined'&&window.__bootReady)window.__bootReady(); }catch(e){}
    // background warm-up: every remaining cast/boss/background/portrait
    // through the same queue, so no stage transition ever shows placeholders
    for(const t of Object.values(weaponTex))t.ensure(); // pickup sheets before first drop
    for(const k of ['warden','cobra','gorate','bruno','cutter','landlord',...Object.keys(sheetTex)]){
      sheetTex[k].ensure();
      if(runTex[k])runTex[k].ensure();
      if(armedRunTex[k])armedRunTex[k].ensure();
      if(armedTex[k])armedTex[k].ensure();
    }
    for(const l of bgLazy)l.ensure();
    for(const src of Object.values(PORTRAITS))cssImg(src);
    cssImg(keyArt);
  });
}
// playtest params: ?play=1&stage=0&boss=1&debug=1
{
  const q=new URLSearchParams(location.search);
  if(q.has('debug'))G.debug=true;
  if(q.has('play')){ const begin=()=>{ if(!essentialDone){ setTimeout(begin,150); return; }
      startGame(); if(q.has('stage'))startStage(clamp(+q.get('stage')||0,0,STAGES.length-1));
      if(q.has('boss')){ enemies=[]; G.wave=STAGES[G.stage].waves.length; spawnBoss(); } };
    begin(); }
}
