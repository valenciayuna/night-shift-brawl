// v79 SP audit: portrait touch + desktop keyboard, both heroes.
// Real SP button/key press with full meter; burst screenshots through
// charge -> spinning kicks -> landing; enemy HP + audio peak checked.
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const require2 = createRequire('/tmp/v79-tools/package.json');
const puppeteer = require2('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/tmp/v79-audit';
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
    '--autoplay-policy=no-user-gesture-required','--window-size=1280,900'],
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
    window.__rmsPeak=0;
    const OrigAC = window.AudioContext; const origConnect = AudioNode.prototype.connect;
    window.AudioContext = function(){ const ctx = new OrigAC();
      const an = ctx.createAnalyser(); an.fftSize = 2048;
      const buf = new Float32Array(an.fftSize);
      setInterval(()=>{ an.getFloatTimeDomainData(buf); let s=0;
        for(let i=0;i<buf.length;i++)s+=buf[i]*buf[i];
        const rms=Math.sqrt(s/buf.length); if(rms>window.__rmsPeak)window.__rmsPeak=rms; },10);
      AudioNode.prototype.connect = function(dest,...rest){ const r=origConnect.call(this,dest,...rest);
        if(dest===ctx.destination && this!==an){ try{origConnect.call(this,an);}catch(e){} } return r; };
      return ctx; };
  `);
  return page;
}
async function boot(page) {
  // sandbox Chromium cannot reach localhost and blocks file:// modules;
  // serve dist through request interception on a fake origin instead
  await page.setRequestInterception(true);
  page.on('request', async req => {
    try {
      let p = decodeURIComponent(new URL(req.url()).pathname);
      if (p === '/') p = '/index.html';
      const data = await readFile(join(ROOT, p));
      await req.respond({ status:200, contentType: MIME[extname(p)] || 'application/octet-stream', body:data });
    } catch { try { await req.respond({ status:404, body:'nf' }); } catch {} }
  });
  await page.goto('http://game.local/?v=79audit', { waitUntil:'load', timeout:60000 });
  for (let i=0;i<80;i++){ await sleep(400);
    const st = await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);
    if (st && st.essentialDone) return st; }
  throw new Error('boot never done');
}
async function stageSP(page, kind) {
  await page.evaluate(k => { const g=__game; g.selectHero(k); g.startGame(); g.skipDialogue();
    g.enemies.length=0; g.drops.length=0; g.spawnWave();
    const e=g.enemies[0]; g.enemies.length=1;
    e.x=190; e.y=40; e.hp=999; e.state='chase'; e.flash=0;
    g.player.x=150; g.player.y=40; g.player.face=1; g.player.weapon=null;
    g.player.state='idle'; g.player.t=0; g.player.hp=g.player.maxHp; g.G.camX=40; g.G.meter=100;
  }, kind);
  await sleep(500);
}
async function burstSP(page, tag, press) {
  const hp0 = await page.evaluate(`__game.enemies[0].hp`);
  await page.evaluate(`window.__rmsPeak=0`);
  await press();
  const framesSeen = new Set(); let stateSeen = false;
  for (let i=0;i<9;i++){
    await sleep(105);
    const st = await page.evaluate(`({state:__game.player.state,t:__game.player.t,
      frame:__game.player.state==='special'?__game.specialFrame(__game.player.t):-1,
      meter:__game.G.meter,hp:__game.enemies[0]?__game.enemies[0].hp:null})`);
    if (st.state==='special'){ stateSeen=true; framesSeen.add(st.frame); }
    await page.screenshot({ path: join(OUT, `${tag}-${i}.png`) });
    console.log(tag, i, JSON.stringify(st));
  }
  await sleep(700);
  const hp1 = await page.evaluate(`__game.enemies[0]?__game.enemies[0].hp:0`);
  const peak = await page.evaluate(`window.__rmsPeak`);
  const sfx = await page.evaluate(`__game.audioState().sfx`);
  check(`${tag} special state entered on real press`, stateSeen,
    'frames='+[...framesSeen].join(','));
  check(`${tag} enemy takes SP damage`, hp1<hp0, hp0+'->'+hp1);
  check(`${tag} SP audio audible`, peak>0.01, 'rmsPeak='+peak.toFixed(4)+' sfx='+JSON.stringify(sfx));
  return { hp0, hp1, peak, frames:[...framesSeen] };
}

async function stagedFrames(page, tag, kind) {
  // SwiftShader screenshots take ~1s of game time each, so real-time burst
  // cannot sample 8 frames; stage each frame's t and screenshot it.
  await stageSP(page, kind);
  await page.evaluate(`__game.enemies[0].x=290; __game.player.state='special'; __game.setPaused(true); document.getElementById('pause-overlay').style.display='none';`);
  const els=[0,.2,.32,.44,.56,.68,.8,.88]; const seen=[];
  for (let i=0;i<8;i++){
    await page.evaluate(el=>{ __game.player.state='special'; __game.player.t=__game.SPECIAL_DUR-el; }, els[i]);
    await sleep(120);
    // re-pin after the wait (game time advanced) right before the shot
    await page.evaluate(el=>{ __game.player.state='special'; __game.player.t=__game.SPECIAL_DUR-el; }, els[i]);
    seen.push(await page.evaluate(`__game.specialFrame(__game.player.t)`));
    await page.screenshot({ path: join(OUT, `${tag}-f${i}.png`) });
  }
  await page.evaluate(`__game.setPaused(false); __game.player.state='idle';`);
  check(`${tag} all 8 SP frames render`, seen.join(',')==='0,1,2,3,4,5,6,7', seen.join(','));
}
// PORTRAIT: Kai via real SP touch button, Vex via SP button too
const page = await newPage(true);
const bootSt = await boot(page);
check('portrait boot + special sheets loaded', bootSt.essentialDone &&
  bootSt.tex.specialKai[0] && bootSt.tex.specialVex[0], JSON.stringify(bootSt.tex));
for (const kind of ['kai','vex']) {
  await stageSP(page, kind);
  const label = await page.evaluate(`document.getElementById('meter-label').textContent`);
  check(`portrait ${kind} meter full label`, /SIAP/.test(label), label);
  await page.screenshot({ path: join(OUT, `p-${kind}-ready.png`) });
  const btn = await page.evaluate(`(()=>{const e=document.querySelector('[data-key="KeyB"]');
    if(!e)return null; const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
  check(`portrait ${kind} SP touch button present`, !!btn, JSON.stringify(btn));
  await burstSP(page, `p-${kind}-sp`, async () => { await page.touchscreen.tap(btn.x, btn.y); });
  await stagedFrames(page, `p-${kind}`, kind);
}
await page.close();

// DESKTOP: Kai + Vex via real B key
const dpage = await newPage(false);
await boot(dpage);
for (const kind of ['kai','vex']) {
  await stageSP(dpage, kind);
  await dpage.screenshot({ path: join(OUT, `d-${kind}-ready.png`) });
  await burstSP(dpage, `d-${kind}-sp`, async () => { await dpage.keyboard.press('KeyB'); });
  await stagedFrames(dpage, `d-${kind}`, kind);
}
await dpage.close();
check('no page errors', results.errors.length===0, results.errors.join(' | '));
await writeFile(join(OUT,'results.json'), JSON.stringify(results,null,2));
console.log('DONE', results.checks.filter(c=>c.ok).length+'/'+results.checks.length, 'errors', results.errors.length);
await browser.close(); server.close();
process.exit(results.checks.every(c=>c.ok) ? 0 : 1);
