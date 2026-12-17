// v84 audit: animated story cutscenes portrait 390x844 + desktop 1280x720.
// Kai opening (package -> extortion -> snatch -> chase -> rooftop), Vex
// opening (Rara/forged book/Cutter), stage transitions, skip, tap guard,
// blips, no mp3/dub. Screenshots every shot for visual inspection.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const require2 = createRequire('/tmp/v80-tools/package.json');
const puppeteer = require2('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/tmp/v84-audit';
await mkdir(OUT, { recursive: true });
const MIME = { '.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.mp3':'audio/mpeg' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const checks = [], errors = [], mp3 = [];
const check = (n, ok, d='') => { checks.push({n, ok:!!ok}); console.log(ok?'PASS':'FAIL', n, d); };

const browser = await puppeteer.launch({ executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
  pipe:true, headless:true, args:['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'] });

async function newPage(viewport, ua) {
  const page = await browser.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  page.on('request', r => { if (r.url().includes('.mp3')) mp3.push(r.url()); });
  await page.emulate({ viewport, userAgent: ua });
  await page.setRequestInterception(true);
  page.on('request', async req => { try {
    let p = decodeURIComponent(new URL(req.url()).pathname);
    if (p === '/') p = '/index.html';
    const d = await readFile(join(ROOT, p));
    await req.respond({ status:200, contentType:MIME[extname(p)]||'application/octet-stream', body:d });
  } catch { try { await req.respond({ status:404, body:'nf' }); } catch {} } });
  await page.goto('http://game.local/index.html', { waitUntil:'load', timeout:60000 });
  for (let i=0;i<90;i++) { await sleep(400);
    const st = await page.evaluate(() => window.__game ? __game.bootState() : null).catch(()=>null);
    if (st && st.essentialDone) break; }
  return page;
}
const info = page => page.evaluate(() => ({ ...__game.cutsceneInfo(), mode:__game.G.mode,
  name:document.getElementById('dlg-name').textContent,
  text:document.getElementById('dlg-text').textContent,
  blips:__game.blipCount, dlg:document.getElementById('dialogue').style.display,
  touch:getComputedStyle(document.getElementById('touch-ui')).display }));

// ---------- portrait: Kai opening, real tap ----------
const page = await newPage({ width:390, height:844, deviceScaleFactor:2, isMobile:true, hasTouch:true },
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36');
await page.tap('#start-btn').catch(async()=>{ await page.evaluate(()=>document.getElementById('start-btn')?.click()); });
await sleep(900);
let s = await info(page);
check('portrait tap start opens cutscene (not fight)', s.active && s.mode==='cutscene', JSON.stringify(s));
check('start tap did not leak-skip shot 0', s.shot===0, 'shot='+s.shot);
check('caption label shot 0 = last package, speaker plate KAI', /PAKET TERAKHIR/.test(s.label)&&s.name==='KAI', s.label+'/'+s.name);
await sleep(1600); // mid-shot: Kai walking with box
s = await info(page);
check('voice blips during cutscene line', s.blips>3, 'blips='+s.blips);
check('touch UI hidden during cutscene', s.touch==='none', s.touch);
await page.screenshot({ path: OUT+'/p-kai-0-package.png' });
// walk all Kai shots, screenshot mid-shot each
for (let shot=1; shot<6; shot++) {
  await page.evaluate(() => __game.advanceCutscene()); await sleep(600);
  await page.evaluate(() => __game.advanceCutscene());
  await sleep(2100);
  s = await info(page);
  check('kai shot '+shot+' label', s.shot===shot && s.label.length>3, s.label);
  await page.screenshot({ path: OUT+'/p-kai-'+shot+'.png' });
}
// tap dialogue advances past last shot into stage 1
await sleep(800);
await page.tap('#dialogue').catch(()=>{}); await sleep(600);
await page.tap('#dialogue').catch(async()=>{ await page.evaluate(()=>document.getElementById('dialogue')?.click()); });
await sleep(700);
s = await page.evaluate(() => ({ mode:__game.G.mode, stage:__game.G.stage, cut:__game.cutsceneActive(),
  dlg:__game.dialogueActive(), alive:__game.metrics().alive }));
check('after opening: stage 1 fight, no duplicate intro', s.mode==='play'&&s.stage===0&&!s.cut&&!s.dlg&&s.alive===2, JSON.stringify(s));
await page.screenshot({ path: OUT+'/p-kai-stage1.png' });
// transition cutscene rooftop->alley via hook (same call stage-clear makes)
await page.evaluate(() => { __game.playCutscene(__game.transitionShots('kai',0),
  () => { __game.G.mode='play'; __game.startStage(1,{fromCutscene:true}); }); });
await sleep(1700);
s = await info(page);
check('transition shot active, no empty dialogue box', s.active && /MENURUN/.test(s.label) && s.dlg==='none', s.label+' dlg='+s.dlg);
await page.screenshot({ path: OUT+'/p-trans-0.png' });
await page.evaluate(() => __game.advanceCutscene());
await sleep(1500);
await page.screenshot({ path: OUT+'/p-trans-1.png' });
// LEWATI button skips transition into stage 2 intro dialogue
await page.tap('#dlg-skip').catch(async()=>{ await page.evaluate(()=>document.getElementById('dlg-skip')?.click()); });
await sleep(700);
s = await page.evaluate(() => ({ mode:__game.G.mode, stage:__game.G.stage, cut:__game.cutsceneActive(), dlg:__game.dialogueActive() }));
check('LEWATI skips transition into stage 2', s.mode==='play'&&s.stage===1&&!s.cut, JSON.stringify(s));
await page.close();

// ---------- desktop: Vex opening + Enter advance + skip ----------
const desk = await newPage({ width:1280, height:720, deviceScaleFactor:1, isMobile:false, hasTouch:false },
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36');
await desk.evaluate(() => __game.selectHero('vex'));
await desk.click('#start-btn');
await sleep(1800);
s = await info(desk);
check('desktop Vex opening cutscene', s.active && s.shot===0 && /ATAP/.test(s.label), s.label);
await desk.screenshot({ path: OUT+'/d-vex-0.png' });
await desk.keyboard.press('Enter'); await sleep(600); // complete typewriter
await desk.keyboard.press('Enter'); // advance
await sleep(2000);
s = await info(desk);
check('Enter advances one shot (Cutter/Rara)', s.shot===1 && /GANG/.test(s.label), s.label+' | '+s.text);
await desk.screenshot({ path: OUT+'/d-vex-1-cutter.png' });
for (let shot=2; shot<5; shot++) {
  await desk.evaluate(() => __game.advanceCutscene()); await sleep(600);
  await desk.evaluate(() => __game.advanceCutscene());
  await sleep(2000);
  await desk.screenshot({ path: OUT+'/d-vex-'+shot+'.png' });
}
await desk.evaluate(() => __game.skipCutscene());
await sleep(600);
s = await desk.evaluate(() => ({ mode:__game.G.mode, kind:__game.player.kind, alive:__game.metrics().alive }));
check('desktop skip into Vex stage 1', s.mode==='play'&&s.kind==='vex'&&s.alive===2, JSON.stringify(s));
await desk.screenshot({ path: OUT+'/d-vex-stage1.png' });
// train transition fx shot
await desk.evaluate(() => { __game.playCutscene(__game.transitionShots('vex',3),
  () => { __game.G.mode='play'; __game.startStage(4,{fromCutscene:true}); }); });
await sleep(2200);
await desk.screenshot({ path: OUT+'/d-trans-train.png' });
await desk.evaluate(() => __game.skipCutscene());
await sleep(500);
s = await desk.evaluate(() => ({ stage:__game.G.stage, mode:__game.G.mode }));
check('train transition lands stage 5', s.stage===4&&s.mode==='play', JSON.stringify(s));
await desk.close();

check('no mp3/dub requests', mp3.length===0, mp3.join(','));
check('no page errors', errors.length===0, errors.join(' | '));
await browser.close();
const fails = checks.filter(c=>!c.ok);
console.log('\n'+(checks.length-fails.length)+'/'+checks.length+' checks passed');
process.exit(fails.length?1:0);
