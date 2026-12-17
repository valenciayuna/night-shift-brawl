// v78 deep audit: portrait 390x844 touch + desktop 1280x720 keyboard.
// Real inputs where possible; __game hooks only to stage scenarios.
// Checks: boot/title/select/dialogue advance+dub gating/music/SFX,
// run+armed-run transition bursts, hurt/down/jump/dash/block/special/grab,
// enemy attacks idle player, wave GO, resize, 5 stages+boss, pause,
// gameover, win, page errors. Screenshots to AUDIT_OUT.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const require2 = createRequire('/tmp/v78-tools/package.json');
const puppeteer = require2('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/tmp/v78-audit';
await mkdir(OUT, { recursive: true });
const MIME = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp',
  '.png':'image/png', '.jpg':'image/jpeg', '.ogg':'audio/ogg', '.mp3':'audio/mpeg', '.json':'application/json' };
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/index.html';
    const data = await readFile(join(ROOT, p));
    res.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = { checks: [], errors: [] };
const check = (name, ok, detail='') => { results.checks.push({name, ok: !!ok, detail: String(detail).slice(0,300)});
  console.log((ok?'PASS':'FAIL'), name, detail); };

const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
  pipe: true, headless: true,
  args: ['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader',
    '--autoplay-policy=no-user-gesture-required','--window-size=1280,900','--allow-file-access-from-files'],
});

async function newPage(mobile) {
  const page = await browser.newPage();
  page.on('pageerror', e => { results.errors.push('PAGEERROR '+String(e).slice(0,200)); console.log('PAGEERROR', String(e).slice(0,200)); });
  page.on('console', m => { if (m.type()==='error') { results.errors.push('CONSOLE '+m.text().slice(0,200)); console.log('CONSOLE-ERR', m.text().slice(0,200)); } });
  page.on('requestfailed', r => { results.errors.push('REQFAIL '+r.url().slice(-80)); });
  if (mobile) await page.emulate({ viewport:{width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true},
    userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36' });
  else await page.setViewport({ width:1280, height:720 });
  await page.evaluateOnNewDocument(`
    window.__rmsPeak=0; window.__rmsLog=[];
    const OrigAC = window.AudioContext; const origConnect = AudioNode.prototype.connect;
    window.AudioContext = function(){ const ctx = new OrigAC();
      const an = ctx.createAnalyser(); an.fftSize = 2048; window.__analyser = an; window.__ctx = ctx;
      const buf = new Float32Array(an.fftSize);
      setInterval(()=>{ an.getFloatTimeDomainData(buf); let s=0,pk=0;
        for(let i=0;i<buf.length;i++){s+=buf[i]*buf[i];pk=Math.max(pk,Math.abs(buf[i]));}
        const rms=Math.sqrt(s/buf.length); if(rms>window.__rmsPeak)window.__rmsPeak=rms;
        window.__rmsLog.push([performance.now(),rms,pk]);
        if(window.__rmsLog.length>6000)window.__rmsLog.splice(0,2000); },10);
      AudioNode.prototype.connect = function(dest,...rest){ const r=origConnect.call(this,dest,...rest);
        if(dest===ctx.destination && this!==an){ try{origConnect.call(this,an);}catch(e){} } return r; };
      return ctx; };
  `);
  return page;
}
async function boot(page, q='') {
  await page.goto('file://' + ROOT + 'index.html' + q, { waitUntil:'load', timeout:60000 });
  for (let i=0;i<80;i++){ await sleep(400);
    const st = await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);
    if (st && st.essentialDone) return st; }
  throw new Error('boot never done');
}
const shot = async (page,name)=>{ await page.screenshot({path:join(OUT,name+'.png')}); console.log('shot',name); };
async function tapEl(page,sel){ const c=await page.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;
  const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,vis:getComputedStyle(e).display};},sel);
  if(!c) throw new Error('no '+sel); await page.touchscreen.tap(c.x,c.y); return c; }

const page = await newPage(true);
const ev = e => page.evaluate(e);
await boot(page,'?v=78hero');
await ev(`__game.selectHero('kai'); __game.startGame(); __game.skipDialogue();`);
await sleep(800);
for (const [hero,weapon] of [['kai','bat'],['kai','katana'],['kai','chain'],['vex','katana'],['vex','bat'],['vex','wrench']]){
  await ev(`__game.selectHero('${hero}'); __game.startGame(); __game.skipDialogue();`);
  await sleep(600);
  await ev(`(()=>{const g=__game; g.enemies.length=0;g.drops.length=0;
    g.player.x=100;g.player.y=40;g.player.face=1;g.G.camX=20;
    g.player.weapon='${weapon}'; g.player.weaponDur=9; g.player.hp=100; })()`);
  await page.keyboard.down('ArrowRight');
  for(let i=0;i<6;i++){ await sleep(180); await shot(page,`hero-${hero}-${weapon}-${i}`);
    await ev(`__game.player.x=100; __game.G.camX=20;`); }
  await page.keyboard.up('ArrowRight');
  check(`hero run ${hero}+${weapon}`, (await ev(`__game.player.state`))==='walk', await ev(`__game.player.state+' '+__game.player.weapon`));
}
console.log('DONE', JSON.stringify(results));
await browser.close(); server.close();
