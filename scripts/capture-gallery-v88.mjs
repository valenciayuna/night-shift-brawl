// v88 gallery refresh: 4x 1920x1080 English screenshots from the v88 build.
import { readFile, mkdir, copyFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const puppeteer = createRequire('/tmp/v88-tools/package.json')('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = '/home/hatch/workspace/proactivity/submit-package-v88';
await mkdir(OUT, { recursive:true });
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg'};
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const browser = await puppeteer.launch({executablePath:'/opt/hatch/bin/hatch-chromium-sandbox',pipe:true,headless:true,
  args:['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const page=await browser.newPage();
page.on('pageerror',e=>console.log('PAGEERROR',String(e)));
await page.emulate({viewport:{width:1920,height:1080,deviceScaleFactor:1,isMobile:false,hasTouch:false},
  userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36'});
await page.setRequestInterception(true);
page.on('request',async req=>{try{let p=decodeURIComponent(new URL(req.url()).pathname);if(p==='/')p='/index.html';
  await req.respond({status:200,contentType:MIME[extname(p)]||'application/octet-stream',body:await readFile(join(ROOT,p))});
}catch{try{await req.respond({status:404,body:'nf'})}catch{}}});
await page.goto('http://game.local/index.html',{waitUntil:'load',timeout:60000});
for(let i=0;i<90;i++){await sleep(400);const st=await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);if(st&&st.essentialDone)break;}
await sleep(1500);
await page.screenshot({path:OUT+'/gallery-1-title.png'});
console.log('1 title');
// opening cutscene: Mom packs lunch
await page.evaluate(()=>{__game.selectHero('kai');__game.startGame();});
await sleep(2500);
await page.screenshot({path:OUT+'/gallery-2-cutscene.png'});
console.log('2 cutscene', await page.evaluate(()=>__game.cutsceneInfo&&__game.cutsceneInfo()));
// gameplay stage 2 alley mid-fight
await page.evaluate(()=>{if(__game.cutsceneActive())__game.skipCutscene();});
await sleep(600);
await page.evaluate(()=>{let g=0;while(__game.dialogueActive()&&g++<20)__game.skipDialogue();});
await page.evaluate(()=>{__game.startStage(1);});
await sleep(800);
await page.evaluate(()=>{let g=0;while(__game.dialogueActive()&&g++<20)__game.skipDialogue();
  __game.player.x=260;__game.player.face=1;__game.G.camX=110;
  __game.enemies.forEach((e,i)=>{e.x=330+i*46;e.y=36+i*6;e.state='chase';e.atkCd=9;});
  __game.playerAttack('punch');});
await sleep(450);
await page.screenshot({path:OUT+'/gallery-3-gameplay.png'});
console.log('3 gameplay');
// boss Cutter stage 2
await page.evaluate(()=>{__game.G.wave=4;__game.enemies.length=0;__game.spawnBoss();});
await sleep(700);
await page.evaluate(()=>{let g=0;while(__game.dialogueActive()&&g++<20)__game.skipDialogue();});
await sleep(2200);
await page.evaluate(()=>{const b=__game.enemies.find(e=>!e.dead);
  if(b){b.x=__game.player.x+120;b.y=__game.player.y;b.state='windup';b.t=9;b.atkKind='normal';}
  __game.G.camX=Math.max(0,__game.player.x-120);});
await sleep(700);
await page.screenshot({path:OUT+'/gallery-4-boss.png'});
console.log('4 boss');
// banner + share from v86 package (key art, no UI text, still valid)
await copyFile('/home/hatch/workspace/proactivity/submit-package-v86/banner-1920x1080.jpg',OUT+'/banner-1920x1080.jpg');
await copyFile('/home/hatch/workspace/proactivity/submit-package-v86/share-1200x630.jpg',OUT+'/share-1200x630.jpg');
await browser.close();
console.log('done',OUT);
