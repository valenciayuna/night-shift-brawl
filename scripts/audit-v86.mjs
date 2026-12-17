// v86 audit: boss difficulty (poise anti-stunlock, specials, combos),
// dedicated armed Cutter/Landlord sheets. Portrait tap + desktop keys.
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const puppeteer = createRequire('/tmp/v80-tools/package.json')('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/home/hatch/workspace/proactivity/v86';
await mkdir(OUT, { recursive:true });
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg'};
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const checks=[], errors=[];
const check=(n,ok,d='')=>{checks.push({n,ok:!!ok});console.log(ok?'PASS':'FAIL',n,d);};
const browser = await puppeteer.launch({executablePath:'/opt/hatch/bin/hatch-chromium-sandbox',pipe:true,headless:true,
  args:['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
async function newPage(viewport,ua){
  const page=await browser.newPage();
  page.on('pageerror',e=>errors.push(String(e)));
  await page.emulate({viewport,userAgent:ua});
  await page.setRequestInterception(true);
  page.on('request',async req=>{try{let p=decodeURIComponent(new URL(req.url()).pathname);if(p==='/')p='/index.html';
    await req.respond({status:200,contentType:MIME[extname(p)]||'application/octet-stream',body:await readFile(join(ROOT,p))});
  }catch{try{await req.respond({status:404,body:'nf'})}catch{}}});
  await page.goto('http://game.local/index.html',{waitUntil:'load',timeout:60000});
  for(let i=0;i<90;i++){await sleep(400);const st=await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);if(st&&st.essentialDone)break;}
  return page;
}
async function toBoss(page,stage){
  await page.evaluate(s=>{__game.selectHero('kai');__game.startGame();},stage);
  await sleep(900);
  await page.evaluate(()=>{if(__game.cutsceneActive())__game.skipCutscene();});
  await sleep(500);
  await page.evaluate(s=>{__game.startStage(s);__game.G.wave=4;__game.enemies.length=0;__game.spawnBoss();},stage);
  await sleep(600);
  await page.evaluate(()=>{let g=0;while(__game.dialogueActive()&&g++<20)__game.skipDialogue();});
  await sleep(1800); // boss card + intro
}
// ---- portrait: Cutter boss, idle player must take damage, mash must not stunlock
const page=await newPage({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true},
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36');
await toBoss(page,1); // stage2 Cutter
let s=await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);return{type:b?.type,hp:b?.hp,maxHp:b?.maxHp,poiseMax:b?.poiseMax,php:__game.player.hp,mode:__game.G.mode};});
console.log('cutter spawn',JSON.stringify(s));
check('cutter boss hp>=300 poise set',s.type==='cutter'&&s.maxHp>=300&&s.poiseMax>=40,JSON.stringify(s));
// put cutter in front, armed idle screenshot
await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.x=__game.player.x+52;b.y=__game.player.y;b.state='idle';b.atkCd=99;b.specialCd=99;__game.G.camX=Math.max(0,__game.player.x-120);});
await sleep(700); await page.screenshot({path:OUT+'/cutter-armed-idle.png'});
await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.state='windup';b.t=9;b.atkKind='normal';});
await sleep(500); await page.screenshot({path:OUT+'/cutter-windup.png'});
await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.state='strike';b.t=9;});
await sleep(500); await page.screenshot({path:OUT+'/cutter-slash.png'});
// idle player: boss must hurt him
await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.state='chase';b.atkCd=0;b.specialCd=0;b.x=__game.player.x+120;b.y=__game.player.y;__game.player.hp=__game.player.maxHp;__game.player.iframes=0;});
const php0=await page.evaluate(()=>__game.player.hp);
for(let i=0;i<24;i++){await sleep(500);const hp=await page.evaluate(()=>__game.player.hp);if(hp<php0)break;}
s=await page.evaluate(()=>({php:__game.player.hp,bossState:__game.enemies.find(e=>!e.dead)?.state}));
check('idle player takes boss damage',s.php<php0,JSON.stringify(s));
// mash: player punches repeatedly in range; boss must still attack (not stunlocked)
await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.hp=b.maxHp;b.poise=0;b.state='chase';b.atkCd=0;b.specialCd=99;
  __game.player.hp=__game.player.maxHp;__game.player.iframes=0;__game.player.weapon=null;});
let bossAttacked=false,poiseBroke=false;
for(let i=0;i<40;i++){
  await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);if(!b)return;
    __game.player.x=b.x-26;__game.player.y=b.y;__game.player.face=1;__game.player.atkCd=0;__game.player.iframes=0;
    if(__game.player.state!=='hurt')__game.playerAttack('punch');});
  await sleep(320);
  const st=await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);return{bs:b?.state,php:__game.player.hp,bhp:b?.hp};});
  if(['windup','strike'].includes(st.bs)||st.php<100)bossAttacked=true;
  if(st.bs==='down')poiseBroke=true;
  if(bossAttacked&&poiseBroke)break;
}
s=await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);return{php:__game.player.hp,bhp:b?.hp,bs:b?.state};});
check('mash does not stunlock boss (boss attacks back)',bossAttacked,JSON.stringify(s));
check('sustained pressure breaks poise (boss downed)',poiseBroke,JSON.stringify(s));
await page.screenshot({path:OUT+'/cutter-fight.png'});
await page.close();
// ---- desktop: Landlord slam + Warden rush telegraphs
const page2=await newPage({width:1280,height:720,deviceScaleFactor:1,isMobile:false,hasTouch:false},
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36');
await toBoss(page2,4); // landlord
s=await page2.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);return{type:b?.type,maxHp:b?.maxHp,poiseMax:b?.poiseMax};});
check('landlord hp>=500',s.type==='landlord'&&s.maxHp>=500,JSON.stringify(s));
await page2.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.x=__game.player.x+54;b.y=__game.player.y;b.state='windup';b.t=9;b.atkKind='slam';__game.G.camX=Math.max(0,__game.player.x-120);});
await sleep(700); await page2.screenshot({path:OUT+'/landlord-slam-windup.png'});
await page2.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.state='strike';b.t=9;});
await sleep(500); await page2.screenshot({path:OUT+'/landlord-slam.png'});
// slam hurts grounded, jump avoids
await page2.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);__game.player.hp=100;__game.player.iframes=0;__game.player.z=0;b.x=__game.player.x+40;b.y=__game.player.y;b.state='windup';b.atkKind='slam';b.t=.05;});
await sleep(900);
const slamHp=await page2.evaluate(()=>__game.player.hp);
check('landlord slam hurts grounded player',slamHp<100,'hp='+slamHp);
await toBoss(page2,2); // stage3 warden rematch scaled
s=await page2.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);return{type:b?.type,maxHp:b?.maxHp};});
check('stage3 warden rematch scaled hp>400',s.type==='warden'&&s.maxHp>400,JSON.stringify(s));
await page2.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);b.x=__game.player.x+120;b.y=__game.player.y;b.state='chase';b.atkCd=0;b.specialCd=0;__game.player.hp=100;__game.player.iframes=0;});
let rushed=false;
for(let i=0;i<20;i++){await sleep(400);const k=await page2.evaluate(()=>__game.enemies.find(e=>!e.dead)?.atkKind);if(k==='rush'){rushed=true;break;}}
check('warden rush special triggers',rushed);
await page2.screenshot({path:OUT+'/warden-rush.png'});
const page3=await newPage({width:844,height:390,deviceScaleFactor:2,isMobile:true,hasTouch:true},
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36');
await toBoss(page3,0);
await page3.evaluate(()=>{document.body.classList.add('touch');});
await sleep(900); await page3.screenshot({path:OUT+'/landscape-touch.png'});
const hitTop=await page3.evaluate(()=>{const b=[...document.querySelectorAll('.tbtn')].find(x=>x.textContent.trim()==='HIT');
  if(!b)return null; const r=b.getBoundingClientRect(); const el=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  return {btn:r.left+','+r.top,top:el?el.textContent.trim().slice(0,20):null};});
check('landscape HIT button tappable above stage',hitTop&&hitTop.top==='HIT',JSON.stringify(hitTop));
check('no page errors',errors.length===0,errors.slice(0,2).join('|'));
console.log('TOTAL',checks.filter(c=>c.ok).length+'/'+checks.length);
await browser.close();
process.exit(checks.every(c=>c.ok)?0:1);
