// v88 audit: touch input stuck-move + dead HIT (user report on phone).
// Portrait + landscape, real CDP touch points (multi-touch, slide, cancel).
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const puppeteer = createRequire('/tmp/v88-tools/package.json')('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/home/hatch/workspace/proactivity/v88';
await mkdir(OUT, { recursive:true });
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.mp3':'audio/mpeg'};
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const checks=[], errors=[];
const check=(n,ok,d='')=>{checks.push({n,ok:!!ok});console.log(ok?'PASS':'FAIL',n,d);};
const browser = await puppeteer.launch({executablePath:'/opt/hatch/bin/hatch-chromium-sandbox',pipe:true,headless:true,
  args:['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
async function newPage(viewport){
  const page=await browser.newPage();
  page.on('pageerror',e=>errors.push(String(e)));
  await page.emulate({viewport,userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36'});
  await page.setRequestInterception(true);
  page.on('request',async req=>{try{let p=decodeURIComponent(new URL(req.url()).pathname);if(p==='/')p='/index.html';
    await req.respond({status:200,contentType:MIME[extname(p)]||'application/octet-stream',body:await readFile(join(ROOT,p))});
  }catch{try{await req.respond({status:404,body:'nf'})}catch{}}});
  await page.goto('http://game.local/index.html',{waitUntil:'load',timeout:60000});
  for(let i=0;i<90;i++){await sleep(400);const st=await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);if(st&&st.essentialDone)break;}
  return page;
}
async function toPlay(page){
  await page.evaluate(()=>{__game.selectHero('kai');__game.startGame();});
  await sleep(900);
  await page.evaluate(()=>{if(__game.cutsceneActive())__game.skipCutscene();});
  await sleep(600);
  await page.evaluate(()=>{let g=0;while(__game.dialogueActive()&&g++<20)__game.skipDialogue();});
  await sleep(800);
}
const center=async(page,sel)=>page.evaluate(s=>{const el=document.querySelector(s);const r=el.getBoundingClientRect();
  const x=r.left+r.width/2,y=r.top+r.height/2;
  const hit=document.elementFromPoint(x,y);
  return {x,y,w:r.width,h:r.height,hit:hit?(hit.dataset?.key||hit.id||hit.className||hit.tagName):null,
    hitIsBtn:hit===el};},sel);
const pstate=page=>page.evaluate(()=>({x:__game.player.x,y:__game.player.y,state:__game.player.state,
  mode:__game.G.mode,keys:__game.inputState?__game.inputState():null}));

async function runViewport(name,viewport){
  const page=await newPage(viewport);
  await toPlay(page);
  let s=await pstate(page);
  check(name+' in play mode',s.mode==='play',JSON.stringify(s));
  const hitBtn=await center(page,'[data-key="KeyZ"]');
  const rightBtn=await center(page,'[data-key="ArrowRight"]');
  const leftBtn=await center(page,'[data-key="ArrowLeft"]');
  const downBtn=await center(page,'[data-key="ArrowDown"]');
  console.log(name,'HIT btn',JSON.stringify(hitBtn),'RIGHT',JSON.stringify(rightBtn));
  check(name+' HIT elementFromPoint is HIT button',hitBtn.hitIsBtn,JSON.stringify(hitBtn));
  check(name+' RIGHT elementFromPoint is RIGHT button',rightBtn.hitIsBtn,JSON.stringify(rightBtn));
  const cdp=await page.createCDPSession();
  const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  // 1) hold RIGHT, release: must move then STOP (no gerak sendiri)
  await page.evaluate(()=>{__game.enemies.length=0;__game.player.x=120;__game.player.y=40;__game.player.state='idle';});
  await sleep(300);
  const x0=(await pstate(page)).x;
  await touch('touchStart',[{x:rightBtn.x,y:rightBtn.y,id:1}]);
  await sleep(900);
  const x1=(await pstate(page)).x;
  await touch('touchEnd',[]);
  await sleep(700);
  const x2=(await pstate(page)).x;
  await sleep(700);
  const x3=(await pstate(page)).x;
  check(name+' hold RIGHT moves',x1>x0+15,`x0=${x0.toFixed(1)} x1=${x1.toFixed(1)}`);
  check(name+' release RIGHT stops (no self-move)',Math.abs(x3-x2)<2,`x2=${x2.toFixed(1)} x3=${x3.toFixed(1)} keys=${JSON.stringify((await pstate(page)).keys)}`);
  // 2) slide RIGHT -> DOWN -> off buttons -> release: must stop
  await page.evaluate(()=>{__game.player.x=150;__game.player.y=34;__game.player.state='idle';});
  await sleep(300);
  await touch('touchStart',[{x:rightBtn.x,y:rightBtn.y,id:2}]);
  await sleep(400);
  await touch('touchMove',[{x:downBtn.x,y:downBtn.y,id:2}]);
  await sleep(500);
  await touch('touchMove',[{x:downBtn.x+90,y:downBtn.y-160,id:2}]); // slide off into empty area
  await sleep(400);
  await touch('touchEnd',[]);
  await sleep(600);
  const a=await pstate(page); await sleep(700); const b=await pstate(page);
  check(name+' slide off + release stops',Math.abs(b.x-a.x)<2&&Math.abs(b.y-a.y)<2,
    `a=${a.x.toFixed(1)},${a.y.toFixed(1)} b=${b.x.toFixed(1)},${b.y.toFixed(1)} keys=${JSON.stringify(b.keys)}`);
  // 3) HIT tap alone: punch must fire
  await page.evaluate(()=>{__game.player.state='idle';__game.player.atkCd=0;__game.player.weapon=null;});
  await sleep(300);
  await touch('touchStart',[{x:hitBtn.x,y:hitBtn.y,id:3}]);
  await sleep(180);
  s=await pstate(page);
  await touch('touchEnd',[]);
  check(name+' HIT tap punches',s.state.startsWith('punch'),JSON.stringify(s));
  // 4) multi-touch: hold RIGHT with thumb1, tap HIT with thumb2, release both
  await page.evaluate(()=>{__game.player.x=120;__game.player.state='idle';__game.player.atkCd=0;});
  await sleep(400);
  await touch('touchStart',[{x:rightBtn.x,y:rightBtn.y,id:4}]);
  await sleep(500);
  await touch('touchStart',[{x:rightBtn.x,y:rightBtn.y,id:4},{x:hitBtn.x,y:hitBtn.y,id:5}]);
  await sleep(200);
  s=await pstate(page);
  check(name+' HIT works while holding RIGHT (multi-touch)',s.state.startsWith('punch'),JSON.stringify(s));
  await touch('touchEnd',[{x:hitBtn.x,y:hitBtn.y,id:5}]); // release HIT only (CDP: points = released)
  await sleep(600);
  const xm1=(await pstate(page)).x; await sleep(600); const xm2=(await pstate(page)).x;
  check(name+' still moves after HIT release (RIGHT held)',xm2>xm1+5,`xm1=${xm1.toFixed(1)} xm2=${xm2.toFixed(1)}`);
  await touch('touchEnd',[]);
  await sleep(700);
  const xe1=(await pstate(page)).x; await sleep(700); const xe2=(await pstate(page)).x;
  check(name+' stops after all released',Math.abs(xe2-xe1)<2,`xe1=${xe1.toFixed(1)} xe2=${xe2.toFixed(1)} keys=${JSON.stringify((await pstate(page)).keys)}`);
  // 5) touchCancel while holding LEFT: must stop
  await page.evaluate(()=>{__game.player.x=220;__game.player.state='idle';});
  await sleep(300);
  await touch('touchStart',[{x:leftBtn.x,y:leftBtn.y,id:6}]);
  await sleep(600);
  await touch('touchCancel',[]);
  await sleep(700);
  const xc1=(await pstate(page)).x; await sleep(700); const xc2=(await pstate(page)).x;
  check(name+' touchCancel stops movement',Math.abs(xc2-xc1)<2,`xc1=${xc1.toFixed(1)} xc2=${xc2.toFixed(1)} keys=${JSON.stringify((await pstate(page)).keys)}`);
  // 6) ROOT CASE: slide RIGHT off the button and lift OUTSIDE it.
  // Old per-button pointerup never fired -> hero walked by himself.
  await page.evaluate(()=>{__game.enemies.length=0;__game.player.x=140;__game.player.state='idle';__game.player.iframes=99;__game.player.hp=__game.player.maxHp;});
  await sleep(300);
  await touch('touchStart',[{x:rightBtn.x,y:rightBtn.y,id:8}]);
  await sleep(500);
  await touch('touchMove',[{x:rightBtn.x+70,y:rightBtn.y-190,id:8}]); // off into empty area
  await sleep(300);
  await touch('touchEnd',[{x:rightBtn.x+70,y:rightBtn.y-190,id:8}]); // lift outside
  await sleep(700);
  const xr1=(await pstate(page)).x; await sleep(800); const xr2=(await pstate(page)).x;
  check(name+' slide-off + lift outside stops (root case)',Math.abs(xr2-xr1)<2,
    `xr1=${xr1.toFixed(1)} xr2=${xr2.toFixed(1)} keys=${JSON.stringify((await pstate(page)).keys)}`);
  // 7) ROOT CASE 2: slide onto HIT, lift outside, then tap HIT again.
  // Old code left KeyZ stuck true -> later HIT taps never pressed.
  await page.evaluate(()=>{__game.player.state='idle';__game.player.atkCd=0;});
  await sleep(300);
  await touch('touchStart',[{x:hitBtn.x-90,y:hitBtn.y,id:9}]); // start off-button
  await sleep(200);
  await touch('touchMove',[{x:hitBtn.x,y:hitBtn.y,id:9}]); // slide onto HIT
  await sleep(250);
  await touch('touchMove',[{x:hitBtn.x,y:hitBtn.y-170,id:9}]); // slide off
  await sleep(200);
  await touch('touchEnd',[{x:hitBtn.x,y:hitBtn.y-170,id:9}]); // lift outside
  await sleep(700);
  await page.evaluate(()=>{__game.player.state='idle';__game.player.atkCd=0;});
  await sleep(200);
  await touch('touchStart',[{x:hitBtn.x,y:hitBtn.y,id:10}]);
  await sleep(180);
  s=await pstate(page);
  await touch('touchEnd',[]);
  check(name+' HIT still works after slide-off lift (root case 2)',s.state.startsWith('punch'),JSON.stringify(s));
  // 8) rapid HIT taps x3: combo advances / each tap punches
  let punches=0;
  for(let i=0;i<3;i++){
    await touch('touchStart',[{x:hitBtn.x,y:hitBtn.y,id:7+i}]);
    await sleep(160);
    const st=(await pstate(page)).state;
    if(st.startsWith('punch'))punches++;
    await touch('touchEnd',[]);
    await sleep(420);
  }
  check(name+' rapid HIT taps punch each time',punches>=2,'punches='+punches);
  await page.screenshot({path:`${OUT}/${name}.png`});
  await page.close();
}
await runViewport('portrait',{width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await runViewport('landscape',{width:844,height:390,deviceScaleFactor:2,isMobile:true,hasTouch:true});
console.log('page errors',errors.length,errors.slice(0,3));
const fails=checks.filter(c=>!c.ok);
console.log(`RESULT ${checks.length-fails.length}/${checks.length} PASS`);
await browser.close();
process.exit(fails.length||errors.length?1:0);
