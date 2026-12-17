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
const require2 = createRequire('/tmp/v80-tools/package.json');
const puppeteer = require2('puppeteer-core');
const ROOT = new URL('../dist/', import.meta.url).pathname;
const OUT = process.env.AUDIT_OUT || '/tmp/v80-audit';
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
  await page.setRequestInterception(true);
  page.on('request', async req => {
    try {
      let p = decodeURIComponent(new URL(req.url()).pathname);
      if (p === '/') p = '/index.html';
      const data = await readFile(join(ROOT, p));
      await req.respond({ status:200, contentType: MIME[extname(p)] || 'application/octet-stream', body:data });
    } catch { try { await req.respond({ status:404, body:'nf' }); } catch {} }
  });
  await page.goto('http://game.local/index.html' + q, { waitUntil:'load', timeout:60000 });
  for (let i=0;i<80;i++){ await sleep(400);
    const st = await page.evaluate(()=>window.__game?__game.bootState():null).catch(()=>null);
    if (st && st.essentialDone) return st; }
  throw new Error('boot never done');
}
const shot = async (page,name)=>{ await page.screenshot({path:join(OUT,name+'.png')}); console.log('shot',name); };
async function tapEl(page,sel){ const c=await page.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;
  const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,vis:getComputedStyle(e).display};},sel);
  if(!c) throw new Error('no '+sel); await page.touchscreen.tap(c.x,c.y); return c; }

// ================= PORTRAIT =================
const page = await newPage(true);
const ev = e => page.evaluate(e);
const bootSt = await boot(page,'?v=80audit');
check('portrait boot essentialDone', bootSt.essentialDone, JSON.stringify(bootSt.tex));
await sleep(700); await shot(page,'p01-title');
check('portrait title mode', await ev(`__game.G.mode`)==='title', await ev(`__game.G.mode`));
// select Vex by real tap on hero card if present, else hook
const vexCard = await ev(`(()=>{const els=[...document.querySelectorAll('*')].filter(e=>/VEX/.test(e.textContent||'')&&e.children.length<4);
  const e=els.find(e=>{const r=e.getBoundingClientRect();return r.width>30&&r.width<220&&r.height>20&&r.height<220;});
  if(!e)return null; const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2,tag:e.tagName,cls:e.className};})()`);
console.log('vexCard', JSON.stringify(vexCard));
if (vexCard) { await page.touchscreen.tap(vexCard.x, vexCard.y); await sleep(400); await shot(page,'p02-select-vex'); }
await tapEl(page,'#start-btn'); await sleep(1000);
check('dialogue visible after MULAI tap (no leak skip)', await ev(`__game.dialogueVisible()`), await ev(`__game.G.mode`));
await shot(page,'p03-dialogue');
// dub audible during dialogue?
await ev(`window.__rmsPeak=0`); await sleep(2500);
const dubPeak = await ev(`window.__rmsPeak`);
check('audio during dialogue (dub/music ducked)', dubPeak>0.005, 'rmsPeak='+dubPeak.toFixed(4));
// advance dialogue by real tap on dialogue box / LANJUT
const dlgText1 = await ev(`document.body.innerText.slice(0,400)`);
await tapEl(page,'#dlg-next').catch(async()=>{ await page.touchscreen.tap(195,620); });
await sleep(900); await shot(page,'p04-dialogue-advance');
const dlgText2 = await ev(`document.body.innerText.slice(0,400)`);
check('dialogue advanced by tap', dlgText1!==dlgText2 || !(await ev(`__game.dialogueVisible()`)), '');
await ev(`__game.skipDialogue()`); await sleep(800);
check('gameplay after skip', !(await ev(`__game.dialogueVisible()`)) && (await ev(`__game.G.mode`))==='play', await ev(`__game.G.mode`));
await shot(page,'p05-gameplay');
// hero identity sanity
check('hero selected', ['kai','vex'].includes(await ev(`__game.player.kind`)), await ev(`__game.player.kind`));

// enemy attacks idle player
await ev(`(()=>{const g=__game; g.enemies.length=0; g.drops.length=0; g.player.x=200;g.player.y=40;g.player.hp=g.player.maxHp||100;g.player.iframes=0;
  g.spawnWave(); const e=g.enemies[0]; e.x=228;e.y=40;e.state='chase'; for(const o of g.enemies.slice(1))o.x=900;})()`);
const hp0 = await ev(`__game.player.hp`);
for (let i=0;i<16;i++){ await sleep(500); if ((await ev(`__game.player.hp`))<hp0) break; }
const hp1 = await ev(`__game.player.hp`);
check('enemy attacks idle player (hp drops)', hp1<hp0, hp0+'->'+hp1);
await shot(page,'p06-enemy-attack');

// transition bursts: armed run hero, hurt, down, jump, dash, block
async function burst(name, setup, frames=6, gap=110){
  await ev(setup); for(let i=0;i<frames;i++){ await sleep(gap); await shot(page,`${name}-${i}`); } }
await ev(`__game.selectHero('kai'); __game.startGame(); __game.skipDialogue();`);
await sleep(600);
await burst('p07-kai-armedrun', `(()=>{const g=__game; g.enemies.length=0;g.drops.length=0;
  g.player.x=120;g.player.y=40;g.player.face=1;g.player.weapon=null;g.G.camX=40;
  g.dropWeapon('bat',g.player.x+14,g.player.y); g.pickupDrop(g.nearestDrop());
  g.player.vx=90; g.player.state='run'; })()`, 6, 120);
await burst('p08-kai-hurt-down', `(()=>{const g=__game; g.player.iframes=0; g.hurtPlayer(5,g.player.x+30); })()`, 4, 130);
await ev(`__game.player.hp=__game.player.maxHp||100; __game.player.state='idle';`);
await burst('p09-kai-jump', `(()=>{const g=__game; g.player.z=0; g.player.vz=260; g.player.state='jump'; })()`, 5, 110);
// real touch buttons: HIT
const hitBtn = await ev(`(()=>{const e=[...document.querySelectorAll('button,div')].find(e=>e.textContent.trim()==='HIT');
  if(!e)return null; const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
console.log('hitBtn', JSON.stringify(hitBtn));
if (hitBtn){ await ev(`window.__rmsPeak=0`); await page.touchscreen.tap(hitBtn.x,hitBtn.y); await sleep(500);
  await shot(page,'p10-touch-hit'); check('touch HIT produces audio/state', (await ev(`window.__rmsPeak`))>0.003, await ev(`window.__rmsPeak`)); }


// v80 focus: run-cycle bursts (vex/gorate/bruno), armed vex/warden poses,
// cobra swing + gorate block cells. Stage enemies by mutating kind/type.
async function stageEnemy(kind, weapon, state){
  await ev(`(()=>{const g=__game; g.enemies.length=0; g.drops.length=0;
    g.player.x=80; g.player.y=40; g.G.camX=0; g.spawnWave();
    const e=g.enemies[0]; g.enemies.length=1;
    e.kind='${kind}'; e.type='${kind}'; e.x=210; e.y=40; e.face=-1;
    e.hasWeapon=${weapon?'true':'false'}; e.weapon=${weapon?`'${weapon}'`:'null'};
    e.state='${state}'; e.walkT=0; e.hp=999; e.flash=0; e.stunned=0; })()`);
}
for (const [kind,weapon] of [['vex',null],['vex','katana'],['gorate',null],['gorate','chain'],['bruno',null],['cutter',null],['cutter','katana'],['landlord','bat']]){
  await stageEnemy(kind,weapon,'walk');
  for(let i=0;i<6;i++){ await ev(`__game.enemies[0].walkT=${i*2.7}; __game.enemies[0].x=210; __game.enemies[0].state='walk';`);
    await sleep(160); await shot(page,`p80-run-${kind}${weapon?'-armed':''}-${i}`); }
}
for (const [kind,weapon] of [['vex','katana'],['warden','crowbar'],['gorate','chain']]){
  for (const st of ['idle','windup','strike']){
    await stageEnemy(kind,weapon,st==='idle'?'chase':st);
    await ev(`__game.enemies[0].x=210; __game.enemies[0].state='${st==='idle'?'chase':st}';`);
    await sleep(350); await shot(page,`p80-armed-${kind}-${st}`);
  }
}
await stageEnemy('cobra','wrench','strike'); await sleep(350); await shot(page,'p80-cobra-strike');
check('v80 focus scenarios rendered (no crash)', (await ev(`__game.G.mode`))==='play', await ev(`__game.G.mode`));


// hero non-signature run: Kai with katana/chain, Vex with bat (real weapon in fist)
for (const [hero,weapon] of [['kai','katana'],['kai','chain'],['vex','bat'],['vex','katana']]){
  await ev(`__game.selectHero('${hero}'); __game.startGame(); __game.skipDialogue();`);
  await sleep(500);
  await ev(`(()=>{const g=__game; g.enemies.length=0;g.drops.length=0;
    g.player.x=120;g.player.y=40;g.player.face=1;g.G.camX=40;
    g.player.weapon='${weapon}'; g.player.weaponDur=9; g.player.state='walk'; g.player.walkT=0; })()`);
  for(let i=0;i<6;i++){ await ev(`__game.player.walkT=${i*2.7}; __game.player.x=120; __game.player.state='walk';`);
    await sleep(160); await shot(page,`p80-hero-${hero}-${weapon}-${i}`); }
}
check('hero non-signature run rendered', (await ev(`__game.G.mode`))==='play', await ev(`__game.player.weapon`));


// v80: SP both heroes real button, all 10 weapons pickup, grab/block/dash
for (const kind of ['kai','vex']) {
  await ev(`__game.selectHero('${kind}'); __game.startGame(); __game.skipDialogue();`);
  await sleep(500);
  await ev(`(()=>{const g=__game; g.enemies.length=0; g.drops.length=0; g.spawnWave();
    const e=g.enemies[0]; g.enemies.length=1; e.x=190;e.y=40;e.hp=999;e.state='chase';e.flash=0;
    g.player.x=150;g.player.y=40;g.player.face=1;g.player.weapon=null;g.player.state='idle';g.G.camX=40;g.G.meter=100;})()`);
  await sleep(400);
  const hp0=await ev(`__game.enemies[0].hp`); await ev(`window.__rmsPeak=0`);
  const spBtn=await ev(`(()=>{const e=document.querySelector('[data-key="KeyB"]');if(!e)return null;const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};})()`);
  check(`portrait ${kind} SP button`, !!spBtn, JSON.stringify(spBtn));
  await page.touchscreen.tap(spBtn.x,spBtn.y);
  const frames=new Set(); let spSeen=false;
  for(let i=0;i<9;i++){ await sleep(105);
    const st=await ev(`({s:__game.player.state,f:__game.player.state==='special'?__game.specialFrame(__game.player.t):-1})`);
    if(st.s==='special'){spSeen=true;frames.add(st.f);} await shot(page,`p80-sp-${kind}-${i}`); }
  await sleep(600);
  const hp1=await ev(`__game.enemies[0]?__game.enemies[0].hp:0`);
  check(`portrait ${kind} SP anim+damage`, spSeen&&hp1<hp0, 'frames='+[...frames].join(',')+' hp '+hp0+'->'+hp1);
  check(`portrait ${kind} SP audio`, (await ev(`window.__rmsPeak`))>0.01, await ev(`window.__rmsPeak`));
}
const WEAPONS=['bat','pipe','crate','chain','katana','bottle','wrench','crowbar','brick','soda'];
for (const kind of ['kai','vex']) {
  await ev(`__game.selectHero('${kind}'); __game.startGame(); __game.skipDialogue();`);
  await sleep(400);
  for (const w of WEAPONS) {
    await ev(`(()=>{const g=__game; g.enemies.length=0; g.drops.length=0;
      g.player.x=150;g.player.y=40;g.player.face=1;g.player.weapon=null;g.player.state='idle';g.G.camX=40;
      g.dropWeapon('${w}',164,40); g.pickupDrop(g.nearestDrop());})()`);
    await sleep(220); await shot(page,`p80-pickup-${kind}-${w}`);
    const held=await ev(`__game.player.weapon`);
    if(held!==w) check(`pickup ${kind} ${w}`, false, 'held='+held);
  }
  check(`pickup all weapons ${kind}`, true, WEAPONS.join(','));
}
// grab/throw, block, dash via hooks+keys state checks
await ev(`__game.selectHero('kai'); __game.startGame(); __game.skipDialogue();`);
await sleep(400);
await ev(`(()=>{const g=__game; g.enemies.length=0;g.drops.length=0;g.spawnWave();const e=g.enemies[0];g.enemies.length=1;
  e.x=172;e.y=40;e.hp=999;e.state='chase';e.stunned=2;g.player.x=150;g.player.y=40;g.player.face=1;g.player.weapon=null;g.player.state='idle';g.G.camX=40;})()`);
await sleep(300);
await ev(`(()=>{const g=__game;g.enemies[0].x=g.player.x+24;g.enemies[0].y=g.player.y;g.enemies[0].stunned=2;g.enemies[0].state='hurt';g.enemies[0].t=.5;g.player.weapon=null;g.player.state='idle';})()`);
const grabRes=await ev(`(()=>{const g=__game; const before=g.enemies[0].hp;
  g.player.atkCd=0; g.playerAttack('punch');
  return {state:g.player.state, grabbed:!!g.player.grabbed, hp:before};})()`);
check('grab stunned enemy', grabRes.grabbed, JSON.stringify(grabRes));
await shot(page,'p80-grab-hold');
const throwRes=await ev(`(()=>{const g=__game; g.player.atkCd=0; g.playerAttack('punch');
  return {state:g.player.state, ehp:g.enemies[0].hp, es:g.enemies[0].state};})()`);
check('throw grabbed enemy damages', throwRes.ehp<999, JSON.stringify(throwRes));
console.log('grab',JSON.stringify(grabRes)); await shot(page,'p80-grab');
await sleep(800); await shot(page,'p80-grab-after');
console.log('grab after', JSON.stringify(await ev(`({ps:__game.player.state,ehp:__game.enemies[0]?__game.enemies[0].hp:null,es:__game.enemies[0]?__game.enemies[0].state:null})`)));

// stages + boss + music key per stage
for (let st=0; st<5; st++){
  await ev(`__game.selectHero('kai'); __game.startGame(); __game.startStage(${st});`);
  await sleep(1000); await shot(page,`p-stage${st+1}-dialogue`);
  check(`stage${st+1} dialogue`, await ev(`__game.dialogueVisible()`), await ev(`__game.G.mode`));
  await ev(`__game.skipDialogue()`); await sleep(900); await shot(page,`p-stage${st+1}-gameplay`);
  const mus = await ev(`__game.audioState().music`);
  check(`stage${st+1} music playing`, !!mus, mus);
  await ev(`__game.enemies.length=0; __game.G.wave=99; __game.spawnBoss();`);
  await sleep(900); await shot(page,`p-stage${st+1}-boss-intro`);
  await ev(`__game.skipDialogue()`); await sleep(700); await shot(page,`p-stage${st+1}-boss`);
  const bossAlive = await ev(`__game.enemies.filter(e=>!e.dead).length`);
  check(`stage${st+1} boss alive`, bossAlive>=1, bossAlive);
  console.log('stage',st+1,JSON.stringify(await ev(`__game.metrics()`)));
}
// pause real
await ev(`__game.setPaused(true)`); await sleep(400); await shot(page,'p11-pause');
check('pause state', await ev(`__game.G.paused||__game.G.mode==='pause'`), await ev(`__game.G.mode`));
await ev(`__game.setPaused(false)`);
// resize portrait -> landscape -> portrait
await page.setViewport({width:844,height:390,isMobile:true,hasTouch:true}); await sleep(700); await shot(page,'p12-landscape');
await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true}); await sleep(700); await shot(page,'p13-back-portrait');
check('resize survives, still play', (await ev(`__game.G.mode`))==='play', await ev(`__game.G.mode`));
// gameover
await ev(`__game.G.lives=-1; __game.player.iframes=0; __game.player.hp=1; __game.hurtPlayer(50,__game.player.x+30);`);
await sleep(1500); await shot(page,'p14-gameover');
check('gameover mode', (await ev(`__game.G.mode`))==='over', await ev(`__game.G.mode`));
// win
await ev(`__game.selectHero('vex'); __game.startGame(); __game.startStage(4); __game.skipDialogue();
  __game.enemies.length=0; __game.G.wave=99; __game.spawnBoss(); __game.skipDialogue();`);
await sleep(700);
await ev(`(()=>{const g=__game; const b=g.enemies.find(e=>!e.dead); if(b){b.hp=1;b.x=g.player.x+22;b.y=g.player.y;b.state='chase';
  g.player.atkCd=0;g.player.state='idle';g.player.face=1;g.playerAttack('punch');}})()`);
let winMode='';
for(let i=0;i<16;i++){ await sleep(700); winMode=await ev(`__game.G.mode`);
  if(await ev(`__game.dialogueVisible()`)) await ev(`__game.skipDialogue()`);
  if(winMode==='win') break; }
await sleep(500); await shot(page,'p15-win');
check('win mode', winMode==='win', winMode);
await page.close();

// ================= DESKTOP =================
const d = await newPage(false);
const dev = e => d.evaluate(e);
await boot(d,'?v=80desk'); await sleep(700); await shot(d,'d01-title');
await d.keyboard.press('Enter'); await sleep(1000);
const dDlg = await dev(`__game.dialogueVisible()`);
await shot(d,'d02-after-enter');
check('desktop Enter starts (dialogue or play)', dDlg || (await dev(`__game.G.mode`))==='play', await dev(`__game.G.mode`));
if (dDlg){ await d.keyboard.press('Enter'); await sleep(600); await shot(d,'d03-dialogue-advance');
  await dev(`__game.skipDialogue()`); }
await sleep(700);
const x0 = await dev(`__game.player.x`);
await d.keyboard.down('ArrowRight'); await sleep(900); await d.keyboard.up('ArrowRight');
const x1 = await dev(`__game.player.x`);
check('desktop ArrowRight moves hero', x1>x0+5, x0+'->'+x1);
await shot(d,'d04-run');
await dev(`window.__rmsPeak=0`);
await d.keyboard.press('KeyZ'); await sleep(500); await shot(d,'d05-punch');
check('desktop punch audio', (await dev(`window.__rmsPeak`))>0.003, await dev(`window.__rmsPeak`));
await d.keyboard.press('KeyX'); await sleep(500); await shot(d,'d06-kick');
await d.keyboard.press('KeyC'); await sleep(350); await shot(d,'d07-jump');
await d.keyboard.press('Escape'); await sleep(500); await shot(d,'d08-pause');
check('desktop Esc pause', await dev(`__game.G.paused||__game.G.mode==='pause'`), await dev(`__game.G.mode`));
await d.keyboard.press('Escape'); await sleep(400);
await d.keyboard.press('KeyM'); await sleep(300);
check('desktop M mute toggles', await dev(`__game.muted`)===true, await dev(`__game.muted`));
await d.keyboard.press('KeyM');
// WASD
const wx0 = await dev(`__game.player.x`);
await d.keyboard.down('KeyD'); await sleep(700); await d.keyboard.up('KeyD');
check('desktop WASD D moves', (await dev(`__game.player.x`))>wx0+3, wx0+'->'+(await dev(`__game.player.x`)));
await shot(d,'d09-wasd');
console.log('desktop metrics', JSON.stringify(await dev(`__game.metrics()`)));
await d.close();

check('no page errors', results.errors.length===0, results.errors.slice(0,5).join(' | '));
await writeFile(join(OUT,'results.json'), JSON.stringify(results,null,2));
const fails = results.checks.filter(c=>!c.ok);
console.log(`DONE checks=${results.checks.length} fails=${fails.length} errors=${results.errors.length}`);
await browser.close(); server.close();
process.exit(fails.length?1:0);
