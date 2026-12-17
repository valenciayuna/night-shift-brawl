// v82 audit: portrait 390x844, all story dialogue Kai+Vex, voice blips, no dub/mp3.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const require2 = createRequire('/tmp/v80-tools/package.json');
const puppeteer = require2('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/tmp/v82-audit';
await mkdir(OUT, { recursive: true });
const MIME = { '.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.mp3':'audio/mpeg' };
const server = createServer(async (req,res)=>{ try{ let p=decodeURIComponent(new URL(req.url,'http://x').pathname);
  if(p==='/')p='/index.html'; const d=await readFile(join(ROOT,p));
  res.writeHead(200,{'content-type':MIME[extname(p)]||'application/octet-stream'}); res.end(d);
 }catch{ res.writeHead(404); res.end('nf'); }});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const PORT=server.address().port, sleep=ms=>new Promise(r=>setTimeout(r,ms));
const checks=[],errors=[],mp3=[];
const check=(n,ok,d='')=>{checks.push({n,ok:!!ok,d:String(d)});console.log(ok?'PASS':'FAIL',n,d);};
const browser=await puppeteer.launch({executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||'/opt/hatch/bin/hatch-chromium-sandbox',
 pipe:true,headless:true,args:['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const page=await browser.newPage();
page.on('pageerror',e=>errors.push(String(e)));
page.on('request',r=>{ if(r.url().includes('.mp3'))mp3.push(r.url()); });
await page.emulate({viewport:{width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true},
 userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36'});
await page.setRequestInterception(true);
page.on('request',async req=>{ try{ let p=decodeURIComponent(new URL(req.url()).pathname);
  if(p==='/')p='/index.html'; const d=await readFile(join(ROOT,p));
  await req.respond({status:200,contentType:MIME[extname(p)]||'application/octet-stream',body:d});
 }catch{ try{await req.respond({status:404,body:'nf'});}catch{} }});
await page.goto('http://game.local/index.html',{waitUntil:'load',timeout:60000});
for(let i=0;i<80;i++){ await sleep(400);
  const st=await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);
  if(st&&st.essentialDone)break; }
// tap start (real touch) -> dialogue + blips
await page.tap('#start-btn').catch(async()=>{ await page.evaluate(()=>document.getElementById('start-btn')?.click()); });
await sleep(2500);
let s=await page.evaluate(()=>({dlg:__game.dialogueVisible(),blips:__game.blipCount,
  name:document.getElementById('dlg-name').textContent,text:document.getElementById('dlg-text').textContent,
  en:document.getElementById('dlg-en').textContent,dubBtn:!!document.getElementById('dlg-dub')}));
check('portrait dialogue visible after tap start',s.dlg,JSON.stringify(s));
check('voice blips sounded during typewriter',s.blips>5,'blips='+s.blips);
check('no DUB button',!s.dubBtn);
await page.screenshot({path:OUT+'/01-kai-intro.png'});
// walk every scene both heroes via hooks, verify each line renders name/ID/EN/portrait
const walk=await page.evaluate(async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const bad=[]; let total=0;
  for(const hero of ['kai','vex']){ __game.selectHero(hero);
    for(let st=0;st<5;st++)for(const sc of ['intro','mid','boss','clear']){
      __game.showScene(sc,null,st);
      const lines=__game.sceneLines(sc,st);
      for(const line of lines){ total++;
        __game.advanceDialogue(); // complete typewriter
        const name=document.getElementById('dlg-name').textContent;
        const text=document.getElementById('dlg-text').textContent;
        const en=document.getElementById('dlg-en').textContent;
        const port=document.getElementById('dlg-portrait').style.backgroundImage;
        if(name!==line[1]||text!==line[2]||en!==line[3]||!port)bad.push(hero+st+sc+':'+name+'|'+text.slice(0,30));
        __game.advanceDialogue(); await sleep(30);
      }
    }
    __game.showScene('ending');
    for(const line of __game.sceneLines('ending')){ total++; __game.advanceDialogue();
      if(document.getElementById('dlg-text').textContent!==line[2])bad.push(hero+' ending');
      __game.advanceDialogue(); await sleep(30); }
  }
  return {total,bad:bad.slice(0,5),blips:__game.blipCount,dlg:__game.dialogueActive()};
});
check('all 94 dialogue lines render name/ID/EN/portrait',walk.total===94&&walk.bad.length===0,JSON.stringify(walk));
// blips stop after skip: count stable
await page.evaluate(()=>{__game.selectHero('vex');__game.showScene('intro',null,4);});
await sleep(1200);
await page.screenshot({path:OUT+'/02-vex-dojo.png'});
const b1=await page.evaluate(()=>__game.blipCount);
await page.evaluate(()=>__game.skipDialogue());
await sleep(800);
const b2=await page.evaluate(()=>__game.blipCount);
check('blips stop after skip/close',b2===b1,`before=${b1} after=${b2}`);
check('zero mp3/dub requests',mp3.length===0,mp3.join(','));
check('zero page errors',errors.length===0,errors.join(' | ').slice(0,200));
await browser.close(); server.close();
const pass=checks.filter(c=>c.ok).length;
console.log(`AUDIT V82: ${pass}/${checks.length} PASS`);
process.exit(pass===checks.length?0:1);
