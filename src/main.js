import * as THREE from 'three';

// NIGHT SHIFT BRAWL — Three.js orthographic 320x180, programmatic pixel atlas.
const BOOT = performance.now();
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
const renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
renderer.setPixelRatio(1);
renderer.setSize(W,H,false);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x12121c);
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
const CELL_W=64, CELL_H=80, COLS=16;
const atlasCanvas = document.createElement('canvas');
atlasCanvas.width = atlasCanvas.height = 1024;
const actx = atlasCanvas.getContext('2d');
actx.imageSmoothingEnabled = false;
const FRAMES = {};
let frameIndex = 0;

const CHARS = {
  kai:     {skin:PAL.skin, hair:PAL.hair, top:PAL.red,   bottom:PAL.teal,  shoe:PAL.bone, bulk:1,   hairStyle:'spike'},
  spike:   {skin:PAL.skinD,hair:PAL.brown,top:PAL.blue,  bottom:PAL.brown, shoe:PAL.dark, bulk:1.05,hairStyle:'mohawk'},
  cobra:   {skin:PAL.skin, hair:PAL.ink,  top:PAL.yellow,bottom:PAL.dark,  shoe:PAL.red,  bulk:.88, hairStyle:'bandana'},
  gorate:  {skin:PAL.skinD,hair:PAL.ink,  top:PAL.grey,  bottom:PAL.dark,  shoe:PAL.brown,bulk:1.45,hairStyle:'bald'},
  warden:  {skin:PAL.skin, hair:PAL.ink,  top:PAL.dark,  bottom:PAL.ink,   shoe:PAL.ink,  bulk:1.2, hairStyle:'bald', coat:true},
  cutter:  {skin:PAL.bone, hair:PAL.purple,top:PAL.purple,bottom:PAL.ink, shoe:PAL.bone, bulk:.85, hairStyle:'spike'},
  landlord:{skin:PAL.skinD,hair:PAL.grey, top:PAL.brown, bottom:PAL.concrete,shoe:PAL.ink,bulk:1.7, hairStyle:'flat'}
};
const POSES = ['idle0','idle1','walk0','walk1','walk2','punch1','punch2','punch3','kick','jump','hurt','down','grab','windup','swing','throw'];

function px(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); }

function drawChar(c, ox, oy, ch, pose){
  const b = ch.bulk, cx = ox+32, ground = oy+76;
  const lean = pose==='punch3'?5:pose==='kick'?-3:pose==='hurt'?-4:pose==='windup'?-3:pose==='swing'?6:2;
  const bob = pose==='idle1'?1:pose.startsWith('walk')?-1:0;
  const hipY = ground-26+bob, shY = hipY-18;
  const tw = 15*b; // torso half width
  if(pose==='down'){
    px(c,cx-22,ground-10,34,8,ch.top); px(c,cx+10,ground-12,12,10,ch.skin);
    px(c,cx-30,ground-7,10,5,ch.bottom); px(c,cx-34,ground-6,5,4,ch.shoe);
    px(c,cx-6,ground-14,12,5,ch.skin); return;
  }
  // legs
  const legSwing = pose==='walk0'?7:pose==='walk2'?-7:pose==='jump'?4:pose==='kick'?0:3;
  const legCol = ch.bottom;
  if(pose==='kick'){
    px(c,cx-4,hipY,7,22,legCol); px(c,cx-5,ground-5,9,5,ch.shoe);
    px(c,cx+2,hipY-2,24,7,legCol); px(c,cx+24,hipY-4,8,6,ch.shoe); // extended kick leg
  } else if(pose==='jump'){
    px(c,cx-9,hipY,7,14,legCol); px(c,cx-11,hipY+13,9,5,ch.shoe);
    px(c,cx+3,hipY,7,10,legCol); px(c,cx+3,hipY+9,9,5,ch.shoe);
  } else {
    px(c,cx-9-legSwing*.6,hipY,9,24,legCol); px(c,cx-10-legSwing,ground-4,10,4,ch.shoe);
    px(c,cx+1+legSwing*.6,hipY,9,24,legCol); px(c,cx+2+legSwing,ground-4,10,4,ch.shoe);
  }
  // coat tails
  if(ch.coat){ px(c,cx-tw-3,shY+8,7,34,ch.top); px(c,cx+tw-4,shY+8,6,30,ch.top); }
  // torso (dark outline first for arcade readability)
  px(c,cx-tw+lean-2,shY-2,tw*2+4,24,PAL.ink);
  px(c,cx-tw+lean,shY,tw*2,20,ch.top);
  px(c,cx-tw+lean,shY+16,tw*2,4,PAL.ink); // belt
  px(c,cx-2+lean,shY+2,4,13,ch.skin); // open chest
  px(c,cx-tw+lean,shY,3,20,'rgba(0,0,0,.28)');
  // head (big, arcade proportion)
  const hx = cx-8+lean, hy = shY-17;
  px(c,hx-2,hy-2,21,21,PAL.ink);
  px(c,hx,hy,17,17,ch.skin);
  px(c,hx+13,hy+7,4,4,ch.skin); // nose/jaw toward facing
  px(c,hx+11,hy+6,3,3,PAL.ink); // eye
  px(c,hx+10,hy+12,6,2,PAL.ink); // mouth
  if(ch.hairStyle==='spike'){ px(c,hx-1,hy-5,18,7,ch.hair); px(c,hx+2,hy-9,5,6,ch.hair); px(c,hx+9,hy-8,5,5,ch.hair); px(c,hx-2,hy+1,4,9,ch.hair); }
  if(ch.hairStyle==='mohawk'){ px(c,hx+5,hy-8,7,10,ch.hair); px(c,hx+7,hy-11,4,5,ch.hair); }
  if(ch.hairStyle==='bandana'){ px(c,hx-1,hy-3,19,6,PAL.red); px(c,hx-6,hy+2,6,3,PAL.red); px(c,hx+13,hy-3,5,4,PAL.bone); }
  if(ch.hairStyle==='flat'){ px(c,hx-1,hy-4,18,6,ch.hair); }
  if(ch.hairStyle==='bald'){ px(c,hx+2,hy-2,12,3,'rgba(255,255,255,.35)'); px(c,hx+8,hy+4,8,3,PAL.ink); }
  // arms by pose
  const arm = (x,y,w,h,col=ch.skin)=>px(c,x,y,w,h,col);
  const sleeve=(x,y)=>px(c,x,y,8,8,ch.top);
  if(pose==='punch1'||pose==='punch2'){
    const ext = pose==='punch1'?17:20, ay = pose==='punch1'?shY+4:shY+8;
    sleeve(cx+tw-4+lean,shY+2); arm(cx+tw+lean,ay,ext,6); px(c,cx+tw+ext+lean,ay-1,7,8,ch.skin);
    sleeve(cx-tw-3+lean,shY+2); arm(cx-tw-5+lean,shY+8,6,12);
  } else if(pose==='punch3'||pose==='swing'){
    sleeve(cx+tw-4+lean,shY); arm(cx+tw+lean,shY-2,22,7); px(c,cx+tw+21+lean,shY-3,8,9,ch.skin);
    sleeve(cx-tw-3+lean,shY+3); arm(cx-tw-7+lean,shY+9,7,11);
    // motion arc
    px(c,cx+tw+14,shY-9,16,3,PAL.bone); px(c,cx+tw+24,shY-5,10,3,PAL.bone);
  } else if(pose==='windup'){
    sleeve(cx+tw-4+lean,shY); arm(cx+tw+lean,shY-13,6,14); px(c,cx+tw-1+lean,shY-18,8,8,ch.skin);
    sleeve(cx-tw-3+lean,shY+2); arm(cx-tw-4+lean,shY+8,6,12);
  } else if(pose==='grab'||pose==='throw'){
    sleeve(cx+tw-4+lean,shY+2); arm(cx+tw+lean,shY+5,15,6); px(c,cx+tw+14+lean,shY+4,7,8,ch.skin);
    sleeve(cx-tw-3+lean,shY+2); arm(cx-tw-2+lean,shY+10,13,6);
  } else if(pose==='hurt'){
    sleeve(cx+tw-4+lean,shY); arm(cx+tw+2+lean,shY-8,6,13);
    sleeve(cx-tw-3+lean,shY); arm(cx-tw-8+lean,shY-6,6,12);
  } else if(pose==='jump'||pose==='kick'){
    sleeve(cx+tw-4+lean,shY); arm(cx+tw+3+lean,shY-9,6,13);
    sleeve(cx-tw-3+lean,shY+2); arm(cx-tw-6+lean,shY+7,6,11);
  } else { // idle / walk guard
    const sw = pose==='walk0'?3:pose==='walk2'?-3:0;
    sleeve(cx+tw-4+lean,shY+2); arm(cx+tw+1+lean+sw,shY+8,6,12); px(c,cx+tw+lean+sw,shY+19,7,6,ch.skin);
    sleeve(cx-tw-3+lean,shY+2); arm(cx-tw-5+lean-sw,shY+8,6,12); px(c,cx-tw-6+lean-sw,shY+19,7,6,ch.skin);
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
propFrame('bat',(c,x,y)=>{ px(c,x+18,y+52,34,6,PAL.brown); px(c,x+44,y+50,10,10,'#8a5f36'); px(c,x+16,y+53,6,4,PAL.ink); });
propFrame('pipe',(c,x,y)=>{ px(c,x+18,y+54,32,4,PAL.grey); px(c,x+44,y+52,8,8,PAL.concrete); });
propFrame('crate',(c,x,y)=>{ px(c,x+16,y+38,32,32,PAL.brown); px(c,x+16,y+38,32,5,'#8a5f36'); px(c,x+16,y+65,32,5,'#8a5f36'); px(c,x+29,y+38,5,32,'#8a5f36'); px(c,x+16,y+51,32,4,'#54371e'); });
propFrame('spark',(c,x,y)=>{ px(c,x+28,y+34,8,8,PAL.bone); px(c,x+18,y+37,28,3,PAL.gold); px(c,x+30,y+24,4,28,PAL.gold); px(c,x+22,y+28,5,5,PAL.red); px(c,x+38,y+44,5,5,PAL.red); });
propFrame('shadow',(c,x,y)=>{ c.fillStyle='rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(x+32,y+72,20,5,0,0,Math.PI*2); c.fill(); });

const atlasTex = new THREE.CanvasTexture(atlasCanvas);
atlasTex.magFilter = THREE.NearestFilter; atlasTex.minFilter = THREE.NearestFilter;
atlasTex.generateMipmaps = false; atlasTex.colorSpace = THREE.SRGBColorSpace;

function makeSprite(w=42,h=52){
  const tex = atlasTex.clone(); tex.needsUpdate = true;
  tex.repeat.set(CELL_W/1024, CELL_H/1024);
  const mat = new THREE.MeshBasicMaterial({map:tex, transparent:true, alphaTest:.08, depthWrite:false});
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w,h), mat);
  mesh.visible = false; scene.add(mesh);
  return {mesh, tex, mat, frame:''};
}
function setFrame(spr, name){
  if(spr.frame===name) return; spr.frame=name;
  const f = FRAMES[name]; if(!f) return;
  spr.tex.offset.set(f.col*CELL_W/1024, 1-(f.row+1)*CELL_H/1024);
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
const bgLayers=[];
for(let i=0;i<2;i++){
  const tex=bgTexture(0,i); tex.repeat.set(1,1);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(640,180),
    new THREE.MeshBasicMaterial({map:tex,transparent:i===1,depthWrite:false}));
  m.position.set(160,90,i===0?-4:-3); scene.add(m);
  bgLayers.push({mesh:m,tex});
}
function setStageBg(kind){
  bgLayers.forEach((l,i)=>{ const old=l.tex; l.tex=bgTexture(kind,i); l.mesh.material.map=l.tex; l.mesh.material.needsUpdate=true; old.dispose(); });
}

// ---------- audio (tiny synth, no assets) ----------
let audioCtx=null, muted=false;
function beep(freq,dur=.07,type='square',vol=.05,slide=0){
  if(muted) return;
  try{
    audioCtx ??= new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type; o.frequency.value=freq;
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,freq+slide),audioCtx.currentTime+dur);
    g.gain.setValueAtTime(vol,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+dur);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
const SFX={
  punch:()=>beep(180,.06,'square',.06,-90), heavy:()=>beep(90,.14,'sawtooth',.09,-50),
  hurt:()=>beep(320,.09,'square',.05,-160), pickup:()=>{beep(660,.06,'square',.05);setTimeout(()=>beep(990,.08,'square',.05),60);},
  down:()=>beep(70,.22,'triangle',.1,-30), jump:()=>beep(300,.1,'square',.03,260),
  boss:()=>{beep(98,.4,'sawtooth',.09);setTimeout(()=>beep(147,.4,'sawtooth',.09),220);},
  clear:()=>{[523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.14,'square',.06),i*110));}
};

// ---------- input ----------
const keys={}, pressed={};
addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
  if(!keys[e.code]) pressed[e.code]=true;
  keys[e.code]=true;
});
addEventListener('keyup',e=>keys[e.code]=false);

// ---------- game data ----------
const TYPES={
  spike:{name:'SPIKE',hp:42,speed:34,dmg:9,score:100,scale:1,range:30,windup:.55,cd:1.5,weapon:'bat'},
  cobra:{name:'COBRA',hp:34,speed:62,dmg:6,score:150,scale:.96,range:28,windup:.28,cd:1.1,weapon:'pipe'},
  gorate:{name:'GORATE',hp:95,speed:24,dmg:14,score:300,scale:1.18,range:34,windup:.7,cd:1.9,weapon:'crate',heavy:true},
  warden:{name:'WARDEN',hp:260,speed:36,dmg:16,score:1500,scale:1.35,range:40,windup:.5,cd:1.3,weapon:'pipe',boss:true,heavy:true},
  cutter:{name:'CUTTER',hp:230,speed:74,dmg:12,score:2000,scale:1.12,range:34,windup:.3,cd:.95,weapon:'pipe',boss:true},
  landlord:{name:'THE LANDLORD',hp:380,speed:22,dmg:20,score:3000,scale:1.55,range:46,windup:.8,cd:1.7,weapon:'crate',boss:true,heavy:true}
};
const STAGES=[
  {name:'STAGE 1 — ATAP', bg:0, length:1500, boss:'warden',
   waves:[['spike','spike'],['spike','spike','cobra'],['cobra','spike','spike'],['spike','cobra','gorate']]},
  {name:'STAGE 2 — GANG', bg:1, length:1500, boss:'cutter',
   waves:[['cobra','cobra','spike'],['spike','gorate','cobra'],['cobra','cobra','cobra','spike'],['gorate','cobra','spike','cobra']]},
  {name:'STAGE 3 — GUDANG', bg:2, length:1500, boss:'landlord',
   waves:[['gorate','spike','cobra'],['cobra','gorate','cobra'],['gorate','gorate','spike'],['cobra','cobra','gorate','spike']]}
];
const WEAPONS={
  bat:{name:'TONGKAT',dmg:16,range:46,dur:7,knock:150,cd:.42},
  pipe:{name:'PIPA',dmg:12,range:40,dur:8,knock:70,cd:.28,stunned:.9},
  crate:{name:'PETI',dmg:20,range:200,dur:1,knock:180,cd:.4,thrown:true}
};

// ---------- state ----------
const G={
  mode:'title', stage:0, wave:-1, camX:0, gateX:0, score:0, lives:3, timer:99,
  hitStop:0, shake:0, msgT:0, bossCardT:0, time:0, stageT:0, clearT:0,
  firstFrameMs:0, jsMs:0, fps:60, debug:false, bossSpawned:false, goArrow:false
};
const player={kind:'kai',x:70,y:52,z:0,vx:0,vy:0,vz:0,hp:100,maxHp:100,face:1,state:'idle',t:0,
  combo:0,comboT:0,atkCd:0,iframes:0,flash:0,weapon:null,weaponDur:0,grabbed:null,walkT:0,dead:false};
let enemies=[], drops=[], projectiles=[], sparks=[];
const sprPool=[]; for(let i=0;i<36;i++) sprPool.push(makeSprite());
const shadowPool=[]; for(let i=0;i<20;i++){ const s=makeSprite(34,42); setFrame(s,'shadow'); shadowPool.push(s); }

function showMsg(text,dur=1.4){ const m=$('message'); m.textContent=text; m.style.opacity=1; G.msgT=dur; }
function addSpark(x,y,z=26){ sparks.push({x,y,z,t:.18}); }
function spawnEnemy(type,x,y){
  const d=TYPES[type];
  const e={kind:type,type,x,y:y??rand(34,72),z:0,vx:0,vy:0,vz:0,hp:d.hp,maxHp:d.hp,face:-1,
    state:'enter',t:0,atkCd:rand(.6,1.4),flash:0,iframes:0,stunned:0,downT:0,walkT:rand(0,9),
    weapon:d.weapon,hasWeapon:Math.random()<.75||d.boss,phase:1,minionsCalled:false,token:false,dead:false,hitDone:false};
  enemies.push(e); return e;
}
function spawnWave(){
  const st=STAGES[G.stage];
  G.wave++;
  if(G.wave>=st.waves.length){ spawnBoss(); return; }
  G.gateX = 320 + G.wave*300;
  const comp=st.waves[G.wave];
  comp.forEach((type,i)=>{
    const side=i%2? -1:1;
    spawnEnemy(type, clamp(player.x+side*rand(150,210),30,st.length-30), rand(34,72));
  });
  showMsg('WAVE '+(G.wave+1),1.1);
}
function spawnBoss(){
  const st=STAGES[G.stage];
  G.bossSpawned=true; G.gateX=st.length-60;
  const b=spawnEnemy(st.boss, Math.min(player.x+190,st.length-70), 52);
  b.state='bossintro'; b.t=2;
  $('boss-card-name').textContent=TYPES[st.boss].name;
  $('boss-card').style.display='flex'; G.bossCardT=2; SFX.boss();
  $('boss-bar-wrap').style.display='block'; $('boss-name').textContent=TYPES[st.boss].name;
}
function startStage(idx){
  const st=STAGES[idx];
  G.stage=idx; G.wave=-1; G.camX=0; G.gateX=320; G.timer=99; G.bossSpawned=false; G.goArrow=false;
  enemies=[]; drops=[]; projectiles=[]; sparks=[];
  Object.assign(player,{x:70,y:52,z:0,vx:0,vy:0,vz:0,hp:player.maxHp,face:1,state:'idle',t:0,weapon:null,iframes:0,dead:false,grabbed:null});
  setStageBg(st.bg);
  $('boss-bar-wrap').style.display='none';
  $('wave-label').textContent=st.name;
  showMsg(st.name,1.8);
  spawnWave();
}
function startGame(){
  G.score=0; G.lives=3; G.mode='play';
  $('overlay').style.display='none';
  startStage(0);
}
function gameOver(win){
  G.mode=win?'win':'over';
  const o=$('overlay'); o.style.display='flex';
  $('title').innerHTML=win?'SHIFT<br/>SELESAI!':'GAME<br/>OVER';
  $('subtitle').textContent=(win?'KOTA AMAN MALAM INI. ':'KAI TUMBANG DI '+(STAGES[G.stage]?.name||'')+'. ')+'SKOR '+G.score;
  $('controls').innerHTML='PANAH — GERAK &nbsp;·&nbsp; Z — PUKUL / AMBIL<br/>X — TENDANG &nbsp;·&nbsp; C — LOMPAT';
  $('start-hint').textContent='TEKAN ENTER UNTUK MAIN LAGI';
  if(win) SFX.clear();
}

// ---------- combat helpers ----------
function hurtEnemy(e,dmg,knock,opts={}){
  if(e.dead||e.state==='down') return;
  e.hp-=dmg; e.flash=.09; addSpark(e.x,e.y,30);
  const heavy=TYPES[e.type].heavy;
  if(e.hp<=0){
    e.dead=true; e.state='down'; e.downT=1.6; e.vx=knock*player.face; e.vz=opts.launch?150:70;
    G.score+=TYPES[e.type].score; SFX.down();
    if(e.hasWeapon&&e.weapon) dropWeapon(e.weapon,e.x,e.y);
    G.hitStop=Math.max(G.hitStop,.09); G.shake=Math.min(1,G.shake+.45);
    return;
  }
  if(opts.stunned) e.stunned=Math.max(e.stunned,opts.stunned);
  if(!heavy||opts.forceDown){
    if(opts.launch||dmg>=16){ e.state='down'; e.downT=.85; e.vx=knock*player.face; e.vz=opts.launch?170:90; e.token=false;
      if(e.hasWeapon&&e.weapon&&Math.random()<.8){ dropWeapon(e.weapon,e.x,e.y); e.hasWeapon=false; } }
    else { e.state='hurt'; e.t=.28; e.vx=knock*.45*player.face; }
  } else { e.state='hurt'; e.t=.16; e.vx=knock*.12*player.face; }
  G.hitStop=Math.max(G.hitStop,opts.heavyHit?.085:.055);
  G.shake=Math.min(1,G.shake+(opts.heavyHit?.4:.18));
  SFX[opts.heavyHit?'heavy':'punch']();
}
function hurtPlayer(dmg,fromX){
  if(player.iframes>0||player.dead||G.mode!=='play') return;
  player.hp-=dmg; player.flash=.1; player.iframes=1.1; player.state='hurt'; player.t=.32;
  player.vx=(player.x<fromX?-1:1)*95; player.weapon=null;
  G.hitStop=Math.max(G.hitStop,.07); G.shake=Math.min(1,G.shake+.5); SFX.hurt();
  if(player.hp<=0){
    G.lives--;
    if(G.lives<0){ player.dead=true; player.state='down'; setTimeout(()=>gameOver(false),900); }
    else { player.hp=player.maxHp; player.x=Math.max(40,player.x-60); player.iframes=2.2; showMsg('BANGKIT! ×'+(G.lives+1),1.3); }
  }
}
function dropWeapon(type,x,y){ drops.push({type,x:clamp(x,24,STAGES[G.stage].length-24),y:clamp(y,30,76),t:8,vz:120,z:26,vx:rand(-40,40)}); }
function playerAttack(kind){
  if(player.atkCd>0||player.state==='hurt'||player.dead) return;
  // pickup context
  if(kind==='punch'&&!player.weapon){
    const d=drops.find(d=>Math.abs(d.x-player.x)<20&&Math.abs(d.y-player.y)<13&&d.z<8);
    if(d){ player.weapon=d.type; player.weaponDur=WEAPONS[d.type].dur; drops.splice(drops.indexOf(d),1);
      player.state='grab'; player.t=.18; SFX.pickup(); showMsg(WEAPONS[d.type].name+'!',.7); return; }
    // grab a stunned / rising enemy
    const g=enemies.find(e=>!e.dead&&(e.stunned>0||e.state==='down')&&Math.abs(e.x-player.x)<26&&Math.abs(e.y-player.y)<14);
    if(g&&!player.grabbed){ player.grabbed=g; g.state='grabbed'; g.t=.9; player.state='grab'; player.t=.2; return; }
  }
  if(player.grabbed){
    const g=player.grabbed; player.grabbed=null;
    g.state='down'; g.downT=1; g.vx=player.face*230; g.vz=190; g.thrown=true;
    hurtEnemy(g,14,200,{forceDown:true,launch:true,heavyHit:true});
    player.state='throw'; player.t=.3; player.atkCd=.38; return;
  }
  let dmg,range,cd,knock,opts={};
  if(player.weapon){
    const w=WEAPONS[player.weapon]; dmg=w.dmg; range=w.range; cd=w.cd; knock=w.knock;
    opts={stunned:w.stunned||0,launch:player.weapon==='bat',heavyHit:true};
    player.state='swing'; player.t=.26;
    if(w.thrown){
      projectiles.push({type:'crate',x:player.x+player.face*18,y:player.y,z:30,vx:player.face*330,t:1.1,from:'player'});
      player.weapon=null; player.atkCd=cd; SFX.heavy(); return;
    }
    player.weaponDur--; if(player.weaponDur<=0){ showMsg('SENJATA PATAH!',.8); player.weapon=null; }
  } else if(kind==='kick'){
    dmg=11; range=38; cd=.42; knock=165; opts={launch:true,heavyHit:true};
    player.state='kick'; player.t=.3; player.combo=0;
  } else {
    player.combo=(player.comboT>0)?(player.combo%3)+1:1; player.comboT=.85;
    dmg=[7,8,13][player.combo-1]; range=34; cd=.3; knock=[55,70,190][player.combo-1];
    opts={launch:player.combo===3,heavyHit:player.combo===3};
    player.state='punch'+player.combo; player.t=.24;
    player.x+=player.face*5;
  }
  player.atkCd=cd;
  let hitAny=false;
  for(const e of enemies){
    if(e.dead||e.state==='down'||e.state==='grabbed') continue;
    const dx=(e.x-player.x)*player.face;
    if(dx>-8&&dx<range&&Math.abs(e.y-player.y)<15&&Math.abs((e.z||0)-player.z)<42){
      hurtEnemy(e,dmg,knock,opts); hitAny=true;
      if(!player.weapon&&kind==='punch'&&player.combo<3) break; // single target early combo, crowd on finisher/weapon
    }
  }
  if(!hitAny) beep(500,.04,'square',.018,-220);
}

// ---------- update ----------
function updatePlayer(dt){
  const p=player;
  p.atkCd-=dt; p.comboT-=dt; p.iframes-=dt; p.flash-=dt; p.t-=dt;
  if(p.comboT<=0) p.combo=0;
  const busy=['punch1','punch2','punch3','kick','swing','grab','throw','hurt'].includes(p.state)&&p.t>0;
  let mx=0,my=0;
  if(!busy&&!p.dead){
    if(keys.ArrowLeft){mx=-1;p.face=-1;} if(keys.ArrowRight){mx=1;p.face=1;}
    if(keys.ArrowUp)my=1; if(keys.ArrowDown)my=-1;
    const sp=p.z>0?118:104;
    p.x+=mx*sp*dt; p.y+=my*52*dt;
    if(mx||my){ p.state=p.z>0?'jump':'walk'; p.walkT+=dt*9; } else if(p.z<=0&&!busy) p.state='idle';
    if(pressed.KeyZ) playerAttack('punch');
    if(pressed.KeyX) playerAttack('kick');
    if(pressed.KeyC&&p.z<=0){ p.vz=255; p.state='jump'; SFX.jump(); }
  }
  if(p.state==='hurt'){ p.x+=p.vx*dt; p.vx*=Math.pow(.001,dt); }
  if(p.z>0||p.vz>0){ p.z+=p.vz*dt; p.vz-=720*dt; if(p.z<=0){p.z=0;p.vz=0;if(!busy)p.state='idle';} }
  const st=STAGES[G.stage];
  const maxX=enemies.some(e=>!e.dead)?Math.min(G.gateX,st.length-24):st.length-24;
  p.x=clamp(p.x,22,maxX); p.y=clamp(p.y,28,78);
  if(p.grabbed){ const g=p.grabbed; g.x=p.x+p.face*22; g.y=p.y; g.z=14; g.t-=dt;
    if(g.t<=0){ p.grabbed=null; g.state='hurt'; g.t=.3; } }
}
function enemyStrike(e){
  const d=TYPES[e.type];
  const dx=(player.x-e.x)*e.face;
  const range=d.range+(e.hasWeapon?10:0);
  if(dx>-10&&dx<range&&Math.abs(player.y-e.y)<15&&player.z<36){
    hurtPlayer(d.dmg+(e.hasWeapon?3:0),e.x);
  } else beep(420,.04,'square',.015,-180);
  if(e.type==='landlord'&&e.phase>=2){ // slam shockwave
    G.shake=Math.min(1,G.shake+.7); addSpark(e.x+e.face*34,e.y,6);
    if(Math.abs(player.x-e.x)<64&&Math.abs(player.y-e.y)<20&&player.z<10) hurtPlayer(10,e.x);
  }
}
function updateEnemy(e,dt){
  const d=TYPES[e.type];
  e.flash-=dt; e.atkCd-=dt; e.t-=dt; e.walkT+=dt*(e.type==='cobra'?12:8);
  if(e.z>0||e.vz>0){ e.z+=e.vz*dt; e.vz-=720*dt; if(e.z<=0){e.z=0;e.vz=0;} }
  if(e.thrown&&e.state==='down'){
    for(const o of enemies){ if(o!==e&&!o.dead&&Math.abs(o.x-e.x)<24&&Math.abs(o.y-e.y)<14){
      hurtEnemy(o,12,160,{forceDown:true,launch:true,heavyHit:true}); } }
    e.thrown=false;
  }
  switch(e.state){
    case 'bossintro': if(e.t<=0)e.state='chase'; return;
    case 'grabbed': return;
    case 'down':
      e.x=clamp(e.x+e.vx*dt,20,STAGES[G.stage].length-56); e.vx*=Math.pow(.002,dt); e.downT-=dt;
      if(e.downT<=0&&!e.dead){ e.state='chase'; e.iframes=.4; }
      return;
    case 'hurt':
      e.x=clamp(e.x+e.vx*dt,20,STAGES[G.stage].length-56); e.vx*=Math.pow(.001,dt);
      if(e.t<=0)e.state='chase'; return;
    case 'windup':
      e.face=player.x>=e.x?1:-1;
      if(e.t<=0){ e.state='strike'; e.t=.16; enemyStrike(e); }
      return;
    case 'strike': if(e.t<=0){e.state='recover';e.t=e.type==='cobra'?.32:.55;e.token=false;} return;
    case 'recover': {
      // cobra retreats after jabs
      if(e.type==='cobra'){ e.x-=e.face*70*dt; }
      if(e.t<=0)e.state='chase'; return; }
  }
  if(e.stunned>0){ e.stunned-=dt; e.state='hurt'; e.t=Math.max(e.t,.1); return; }
  // boss phases
  if(d.boss){
    const frac=e.hp/e.maxHp;
    if(e.type==='warden'){
      if(e.phase===1&&frac<.66){ e.phase=2; if(e.hasWeapon){dropWeapon('pipe',e.x,e.y);e.hasWeapon=false;} showMsg('WARDEN MENGAMUK!',1.2); }
      if(e.phase===2&&frac<.33){ e.phase=3; if(!e.minionsCalled){e.minionsCalled=true;
        spawnEnemy('spike',e.x-120,40); spawnEnemy('spike',e.x+120,64); showMsg('WARDEN MEMANGGIL ANAK BUAH!',1.2);} }
    } else if(frac<.5&&e.phase===1){ e.phase=2; showMsg(d.name+' MARAH!',1.1); }
  }
  const dx=player.x-e.x, dy=player.y-e.y, adx=Math.abs(dx);
  e.face=dx>=0?1:-1;
  const attackers=enemies.filter(o=>o.token&&!o.dead).length;
  const wantRange=e.type==='cobra'?74:d.range+16;
  let tx=player.x-e.face*wantRange, ty=player.y+((enemies.indexOf(e)%3)-1)*17;
  if(adx<d.range+6&&Math.abs(dy)<13&&e.atkCd<=0&&(e.token||attackers<2)){
    e.token=true; e.state='windup'; e.t=d.windup*(d.boss&&e.phase>=2?.72:1);
    e.atkCd=d.cd*rand(.85,1.2); return;
  }
  // cutter teleport-dash
  if(e.type==='cutter'&&adx>120&&e.atkCd<=0){ addSpark(e.x,e.y,30); e.x=player.x-e.face*46; e.y=player.y; addSpark(e.x,e.y,30); e.atkCd=1.4; }
  // warden phase2 shoulder rush / landlord approach
  const speed=d.speed*(d.boss&&e.phase>=2?1.45:1)*(e.type==='cobra'&&adx<130?1.7:1);
  const mvx=clamp(tx-e.x,-1,1), mvy=clamp(ty-e.y,-1,1);
  if(Math.abs(tx-e.x)>4)e.x+=mvx*speed*dt;
  if(Math.abs(ty-e.y)>3)e.y+=mvy*speed*.55*dt;
  e.state=(Math.abs(tx-e.x)>4||Math.abs(ty-e.y)>3)?'walk':'idle';
  e.x=clamp(e.x,20,STAGES[G.stage].length-20); e.y=clamp(e.y,28,78);
}
function updateWorld(dt){
  G.time+=dt;
  if(G.bossCardT>0){ G.bossCardT-=dt; if(G.bossCardT<=0)$('boss-card').style.display='none'; return; }
  if(G.hitStop>0){ G.hitStop-=dt; return; }
  G.timer-=dt;
  if(G.timer<=0){ G.timer=99; hurtPlayer(12,player.x+1); showMsg('WAKTU HABIS!',1.2); }
  updatePlayer(dt);
  for(const e of enemies) updateEnemy(e,dt);
  enemies=enemies.filter(e=>!(e.dead&&e.downT<=-.4));
  for(const d of drops){ d.t-=dt; if(d.z>0){d.z+=d.vz*dt;d.vz-=620*dt;if(d.z<0)d.z=0;d.x+=d.vx*dt;} }
  drops=drops.filter(d=>d.t>0);
  for(const pr of projectiles){
    pr.x+=pr.vx*dt; pr.t-=dt;
    for(const e of enemies){ if(!e.dead&&e.state!=='down'&&Math.abs(e.x-pr.x)<22&&Math.abs(e.y-pr.y)<15){
      hurtEnemy(e,WEAPONS.crate.dmg,WEAPONS.crate.knock,{forceDown:true,launch:true,heavyHit:true}); pr.t=0; } }
  }
  projectiles=projectiles.filter(p=>p.t>0);
  for(const s of sparks)s.t-=dt; sparks=sparks.filter(s=>s.t>0);
  // wave / stage progression
  const alive=enemies.filter(e=>!e.dead);
  if(G.mode==='play'&&alive.length===0&&!player.dead){
    if(G.bossSpawned){
      G.clearT+=dt;
      if(G.clearT>.9){ G.clearT=0; G.score+=1000; SFX.clear();
        if(G.stage>=2) gameOver(true);
        else { showMsg('STAGE CLEAR!',1.6); startStage(G.stage+1); } }
    } else if(player.x>=G.gateX-30||G.wave<0){ spawnWave(); }
    else G.goArrow=true;
  } else G.goArrow=false;
  // camera
  const target=clamp(player.x-130,0,STAGES[G.stage].length-W);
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
  if(e.state==='walk')return'walk'+(Math.floor(e.walkT)%3);
  return Math.floor(G.time*2+e.walkT)%2?'idle1':'idle0';
}
function playerPose(){
  const p=player;
  if(p.dead)return'down';
  if(p.z>4)return'jump';
  if(['punch1','punch2','punch3','kick','swing','grab','throw','hurt'].includes(p.state)&&p.t>0)return p.state;
  if(p.state==='walk')return'walk'+(Math.floor(p.walkT)%3);
  return Math.floor(G.time*2)%2?'idle1':'idle0';
}
let sprIdx=0, shadowIdx=0;
function drawActor(kind,x,y,z,face,pose,scale,flash,blink){
  const sx=x-G.camX, sy=y+z;
  if(sx<-50||sx>W+50)return;
  if(shadowIdx<shadowPool.length){
    const sh=shadowPool[shadowIdx++]; sh.mesh.visible=true;
    sh.mesh.position.set(sx,y-2,-1); sh.mesh.scale.set(scale,scale,1);
    sh.mat.opacity=clamp(.85-z/160,.25,.85);
  }
  if(sprIdx>=sprPool.length)return;
  const spr=sprPool[sprIdx++];
  setFrame(spr,kind+':'+pose);
  spr.mesh.visible=!(blink&&Math.floor(G.time*14)%2===0);
  const w=42*scale,h=52*scale;
  spr.mesh.scale.set(face*w/42,h/52,1);
  spr.mesh.position.set(sx,sy+h/2-6,clamp(y/40,-1,2));
  spr.mat.color.setScalar(flash>0?4:1);
}
function drawProp(frame,x,y,z,scale=1,flip=1,opacity=1){
  const sx=x-G.camX; if(sx<-50||sx>W+50||sprIdx>=sprPool.length)return;
  const spr=sprPool[sprIdx++];
  setFrame(spr,frame); spr.mesh.visible=true;
  spr.mesh.scale.set(flip*scale,scale,1);
  spr.mesh.position.set(sx,y+z+16,clamp(y/40,-1,2));
  spr.mat.color.setScalar(1); spr.mat.opacity=opacity;
}
function render(){
  const shx=G.shake>0?rand(-1,1)*G.shake*4:0, shy=G.shake>0?rand(-1,1)*G.shake*2.5:0;
  bgLayers[0].tex.offset.x=G.camX*.00045; bgLayers[1].tex.offset.x=G.camX*.00156;
  bgLayers.forEach(l=>l.mesh.position.set(160+shx,90+shy,l.mesh.position.z));
  sprIdx=0; shadowIdx=0;
  for(const d of drops){
    if(d.t<2&&Math.floor(G.time*8)%2===0)continue;
    drawProp(d.type,d.x,d.y,d.z,.8);
  }
  const actors=[...enemies].sort((a,b)=>a.y-b.y);
  let playerDrawn=false;
  for(const e of actors){
    if(!playerDrawn&&player.y<=e.y){ drawActor('kai',player.x,player.y,player.z,player.face,playerPose(),1,player.flash,player.iframes>0&&!player.dead); playerDrawn=true; }
    drawActor(e.kind,e.x,e.y,e.z,e.face,poseFor(e),TYPES[e.type].scale,e.flash,false);
    if(e.hasWeapon&&e.state!=='down') drawProp(e.weapon,e.x+e.face*20,e.y,e.z+16,.62,e.face);
  }
  if(!playerDrawn) drawActor('kai',player.x,player.y,player.z,player.face,playerPose(),1,player.flash,player.iframes>0&&!player.dead);
  if(player.weapon) drawProp(player.weapon,player.x+player.face*21,player.y,player.z+17,.72,player.face);
  for(const pr of projectiles) drawProp(pr.type,pr.x,pr.y,pr.z,.9,Math.sign(pr.vx));
  for(const s of sparks) drawProp('spark',s.x,s.y,s.z,1.1);
  if(G.goArrow&&Math.floor(G.time*3)%2===0){
    // GO arrow at right edge
    drawProp('spark',G.camX+W-24,64,54,1.5);
  }
  for(let i=sprIdx;i<sprPool.length;i++)sprPool[i].mesh.visible=false;
  for(let i=shadowIdx;i<shadowPool.length;i++)shadowPool[i].mesh.visible=false;
  renderer.render(scene,camera);
  updateHud();
}
function updateHud(){
  $('php').style.width=clamp(player.hp/player.maxHp*100,0,100)+'%';
  $('lives').textContent='×'+Math.max(0,G.lives);
  $('timer').textContent=Math.max(0,Math.ceil(G.timer));
  $('score').textContent='SKOR '+G.score;
  $('weapon-label').textContent=player.weapon?WEAPONS[player.weapon].name+' · '+player.weaponDur+'×':'TANGAN KOSONG';
  const boss=enemies.find(e=>TYPES[e.type].boss&&!e.dead);
  const near=boss||enemies.filter(e=>!e.dead).sort((a,b)=>dist2(player,a)-dist2(player,b))[0];
  if(near){ $('enemy-name').textContent=TYPES[near.type].name;
    $('ehp').style.width=clamp(near.hp/near.maxHp*100,0,100)+'%';
    $('e-portrait').textContent=TYPES[near.type].name[0]; }
  else { $('enemy-name').textContent=G.goArrow?'GO →':'—'; $('ehp').style.width='0%'; }
  if(boss)$('boss-hp').style.width=clamp(boss.hp/boss.maxHp*100,0,100)+'%';
  if(G.msgT>0){ G.msgT-=STEP; if(G.msgT<=0)$('message').style.opacity=0; }
  if(G.debug){
    $('debug').style.display='block';
    $('debug').textContent=`FPS ${G.fps.toFixed(0)}  JS ${G.jsMs.toFixed(2)}ms  DRAW ${renderer.info.render.calls}\nFIRST FRAME ${G.firstFrameMs.toFixed(0)}ms  STAGE ${G.stage+1} WAVE ${G.wave+1} MUSUH ${enemies.filter(e=>!e.dead).length}`;
  } else $('debug').style.display='none';
}

// ---------- main loop: fixed timestep ----------
let acc=0,last=performance.now(),frames=0,fpsT=0;
function loop(now){
  requestAnimationFrame(loop);
  const t0=performance.now();
  let dt=Math.min((now-last)/1000,.1); last=now;
  frames++; fpsT+=dt; if(fpsT>=.5){G.fps=frames/fpsT;frames=0;fpsT=0;}
  if(pressed.Enter&&(G.mode==='title'||G.mode==='over'||G.mode==='win')) startGame();
  if(pressed.KeyM){ muted=!muted; showMsg(muted?'SUARA MATI':'SUARA NYALA',.8); }
  if(pressed.Backquote||pressed.KeyP) G.debug=!G.debug;
  if(G.mode==='play'){
    acc+=dt; let n=0;
    while(acc>=STEP&&n<5){ updateWorld(STEP); acc-=STEP; n++; }
    if(n===5)acc=0;
  } else { G.time+=dt; }
  render();
  if(!G.firstFrameMs)G.firstFrameMs=performance.now()-BOOT;
  const js=performance.now()-t0;
  G.jsMs=G.jsMs?lerp(G.jsMs,js,.05):js;
  for(const k in pressed)delete pressed[k];
}
requestAnimationFrame(loop);
// hooks for automated playtest / verification
window.__game={G,player,startGame,startStage,spawnWave,playerAttack,
  get enemies(){return enemies}, get drops(){return drops},
  metrics:()=>({firstFrameMs:G.firstFrameMs,jsMs:G.jsMs,fps:G.fps,drawCalls:renderer.info.render.calls,mode:G.mode,stage:G.stage,wave:G.wave,score:G.score,playerHp:player.hp,alive:enemies.filter(e=>!e.dead).length})};
// playtest params: ?play=1&stage=0&boss=1&debug=1
{
  const q=new URLSearchParams(location.search);
  if(q.has('debug'))G.debug=true;
  if(q.has('play')){ startGame(); if(q.has('stage'))startStage(clamp(+q.get('stage')||0,0,2));
    if(q.has('boss')){ enemies=[]; G.wave=STAGES[G.stage].waves.length; spawnBoss(); } }
}
