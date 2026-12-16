// v76 audit harness: real Chromium via puppeteer-core (pipe), portrait 390x844 touch.
// - taps MULAI MAIN for real, screenshots dialogue + gameplay
// - records actual audio output (analyser tap + MediaRecorder) for
//   punch / kick / weapon-hit / pickup and reports RMS peaks
// - screenshots mid-pickup animation for every weapon, both heroes
// - screenshots all 5 stages + boss, pause, gameover, win
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const require2 = createRequire('/tmp/v76-tools/package.json');
const puppeteer = require2('puppeteer-core');

const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/tmp/v76-audit';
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

const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
  pipe: true, headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-gl=swiftshader',
    '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required',
    '--window-size=390,844', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
page.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0, 300)));
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE-ERR', m.text().slice(0, 300)); });
await page.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36' });
const ev = expr => page.evaluate(expr);
async function shot(name) { await page.screenshot({ path: join(OUT, name + '.png') }); console.log('shot', name); }
async function tapEl(sel) {
  const c = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;
    const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height,vis:getComputedStyle(e).display}})()`);
  if (!c) throw new Error('no element ' + sel);
  console.log('tap', sel, JSON.stringify(c));
  await page.touchscreen.tap(c.x, c.y);
}
await page.evaluateOnNewDocument(`
 // audio tap injected before any game code runs

  window.__rmsPeak=0; window.__rmsLog=[]; window.__recChunks=[];
  const OrigAC = window.AudioContext;
  const origConnect = AudioNode.prototype.connect;
  window.AudioContext = function(){
    const ctx = new OrigAC();
    const an = ctx.createAnalyser(); an.fftSize = 2048;
    const msd = ctx.createMediaStreamDestination();
    window.__analyser = an; window.__ctx = ctx;
    try { window.__rec = new MediaRecorder(msd.stream);
      window.__rec.ondataavailable = e => { if (e.data.size) window.__recChunks.push(e.data); };
      window.__rec.start(250); } catch(e) { window.__recErr = String(e); }
    const buf = new Float32Array(an.fftSize);
    setInterval(() => { an.getFloatTimeDomainData(buf);
      let s=0, pk=0; for (let i=0;i<buf.length;i++){ s+=buf[i]*buf[i]; pk=Math.max(pk,Math.abs(buf[i])); }
      const rms = Math.sqrt(s/buf.length);
      if (rms > window.__rmsPeak) window.__rmsPeak = rms;
      window.__rmsLog.push([performance.now(), rms, pk]);
      if (window.__rmsLog.length > 4000) window.__rmsLog.splice(0,1000);
    }, 10);
    AudioNode.prototype.connect = function(dest, ...rest){
      const r = origConnect.call(this, dest, ...rest);
      if (dest === ctx.destination && this !== an) {
        try { origConnect.call(this, an); } catch(e){}
        try { origConnect.call(this, msd); } catch(e){}
      }
      return r;
    };
    return ctx;
  };
  window.__mark = label => { window.__rmsLog.push([performance.now(), -1, label]); };
`);
await page.goto('file://' + ROOT + 'index.html?v=76audit', { waitUntil: 'load', timeout: 60000 });
for (let i = 0; i < 60; i++) {
  await sleep(500);
  const st = await ev(`window.__game ? __game.bootState() : null`).catch(() => null);
  if (st && st.essentialDone) { console.log('boot', JSON.stringify(st)); break; }
  if (i === 59) throw new Error('boot never done');
}
await sleep(800);
await shot('01-title');
await tapEl('#start-btn');
await sleep(900);
console.log('after tap dialogueVisible=', await ev(`__game.dialogueVisible()`), 'mode=', await ev(`__game.G.mode`));
await shot('02-dialogue');
await ev(`__game.skipDialogue()`);
await sleep(700);
await shot('03-gameplay');
console.log('audio', JSON.stringify(await ev(`__game.audioState()`)));

// ---- audio proof: pause (music ducks to 0), then isolated SFX ----
await ev(`__game.setPaused(true)`);
await sleep(1200);
await ev(`window.__rmsPeak=0; window.__rmsLog.length=0; window.__mark('baseline-start')`);
await sleep(800);
const results = {};
async function measure(label, expr) {
  await ev(`window.__rmsPeak=0; window.__mark(${JSON.stringify(label)})`);
  await ev(expr);
  await sleep(650);
  results[label] = await ev(`({rmsPeak: window.__rmsPeak, sfx: __game.audioState().sfx, ctx: __game.audioState().ctx})`);
  console.log('AUDIO', label, JSON.stringify(results[label]));
}
results.baseline = await ev(`window.__rmsPeak`);
console.log('AUDIO baseline(music ducked, paused) rmsPeak=', results.baseline);
// place a fat enemy right in front of the hero for guaranteed hits
const setupEnemy = `(()=>{ const g=__game; g.enemies.length=0; g.drops.length=0;
  g.player.x=200; g.player.y=40; g.player.face=1; g.player.weapon=null; g.player.atkCd=0; g.player.state='idle'; g.player.t=0;
  g.spawnWave(); const e=g.enemies[0]; e.x=222; e.y=40; e.hp=500; e.maxHp=500; e.state='chase'; e.hasWeapon=false;
  for (const o of g.enemies.slice(1)) { o.x=600; }
  return {n:g.enemies.length, ex:e.x}; })()`;
console.log('setup', JSON.stringify(await ev(setupEnemy)));
await measure('punch', `__game.player.atkCd=0; __game.player.state='idle'; __game.playerAttack('punch')`);
await measure('kick', `__game.player.atkCd=0; __game.player.state='idle'; __game.enemies[0].x=__game.player.x+22; __game.enemies[0].state='chase'; __game.playerAttack('kick')`);
await measure('weapon-hit', `(()=>{const g=__game; g.dropWeapon('bat',g.player.x+14,g.player.y); g.pickupDrop(g.nearestDrop());
  g.player.atkCd=0; g.player.state='idle'; g.enemies[0].x=g.player.x+24; g.enemies[0].y=g.player.y; g.enemies[0].state='chase';
  g.playerAttack('punch');})()`);
await measure('pickup', `(()=>{const g=__game; g.player.weapon=null; g.dropWeapon('katana',g.player.x+14,g.player.y);
  g.pickupDrop(g.nearestDrop());})()`);
await measure('whiff', `__game.player.weapon=null; __game.player.atkCd=0; __game.player.state='idle'; __game.enemies[0].x=900; __game.playerAttack('punch')`);
await ev(`__game.setPaused(false)`);
// dump recording
const recB64 = await ev(`new Promise(res=>{ const done=async()=>{ const blob=new Blob(window.__recChunks,{type:'audio/webm'});
    const buf=await blob.arrayBuffer(); let s=''; const b=new Uint8Array(buf);
    for(let i=0;i<b.length;i+=8192) s+=String.fromCharCode(...b.subarray(i,i+8192));
    res(btoa(s)); };
  if (window.__rec && window.__rec.state!=='inactive'){ window.__rec.onstop=done; window.__rec.stop(); } else done(); })`);
await writeFile(join(OUT, 'sfx-recording.webm'), Buffer.from(recB64, 'base64'));
console.log('recording bytes', Buffer.from(recB64, 'base64').length);
const rmsLog = await ev(`window.__rmsLog`);
await writeFile(join(OUT, 'rms-log.json'), JSON.stringify(rmsLog));
await writeFile(join(OUT, 'audio-results.json'), JSON.stringify(results, null, 2));

if (process.env.AUDIT_QUICK) { await browser.close(); server.close(); console.log('DONE-QUICK'); process.exit(0); }
// ---- pickup screenshots: every weapon x both heroes, portrait ----
const WEAPONS = ['bat','pipe','chain','katana','bottle','wrench','crowbar','brick','soda','crate'];
for (const hero of ['kai', 'vex']) {
  await ev(`__game.selectHero('${hero}'); __game.startGame(); __game.skipDialogue();`);
  await sleep(600);
  for (const w of WEAPONS) {
    await ev(`(()=>{const g=__game; g.enemies.length=0; g.drops.length=0;
      g.player.x=200; g.player.y=40; g.player.z=0; g.player.face=1; g.player.weapon=null;
      g.player.state='idle'; g.player.t=0; g.G.camX=70;
      g.dropWeapon('${w}', g.player.x+16, g.player.y);
      g.pickupDrop(g.nearestDrop());})()`);
    await sleep(130); // mid pickup animation
    await shot(`pickup-${hero}-${w}`);
    await sleep(350); // finish anim -> idle hold
    await shot(`hold-${hero}-${w}`);
  }
}

// ---- stages, boss, dialogue, pause, gameover, win ----
for (let st = 0; st < 5; st++) {
  await ev(`__game.selectHero('kai'); __game.startGame(); __game.startStage(${st});`);
  await sleep(900);
  await shot(`stage${st + 1}-dialogue`);
  await ev(`__game.skipDialogue()`);
  await sleep(900);
  await shot(`stage${st + 1}-gameplay`);
  await ev(`__game.enemies.length=0; __game.G.wave=99; __game.spawnBoss(); __game.skipDialogue();`);
  await sleep(900);
  await shot(`stage${st + 1}-boss`);
  console.log('stage', st + 1, JSON.stringify(await ev(`__game.metrics()`)), JSON.stringify(await ev(`__game.audioState()`)));
}
await ev(`__game.setPaused(true)`); await sleep(400); await shot('pause');
await ev(`__game.setPaused(false); __game.G.lives=-1; __game.player.iframes=0; __game.player.hp=1; __game.hurtPlayer(50, __game.player.x+30);`);
await sleep(1400); await shot('gameover');
console.log('mode after lethal', await ev(`__game.G.mode`));
// win path: stage 5 boss kill via sim-ish direct calls
await ev(`__game.selectHero('vex'); __game.startGame(); __game.startStage(4); __game.skipDialogue();
  __game.enemies.length=0; __game.G.wave=99; __game.spawnBoss(); __game.skipDialogue();`);
await sleep(600);
await ev(`(()=>{const g=__game; const b=g.enemies.find(e=>!e.dead); if(b){ b.hp=1; b.x=g.player.x+22; b.y=g.player.y; b.state='chase';
  g.player.atkCd=0; g.player.state='idle'; g.playerAttack('punch'); }})()`);
for (let i = 0; i < 14; i++) {
  await sleep(700);
  const mode = await ev(`__game.G.mode`);
  const dlg = await ev(`__game.dialogueVisible()`);
  console.log('win-check', i, mode, 'dlg', dlg);
  if (dlg) await ev(`__game.skipDialogue()`);
  if (mode === 'win') break;
}
await sleep(500); await shot('win');
console.log('final mode', await ev(`__game.G.mode`));
console.log('DONE');
await browser.close(); server.close(); process.exit(0);
