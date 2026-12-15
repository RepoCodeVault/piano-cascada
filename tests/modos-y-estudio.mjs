import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,channel:process.env.CHROME_PATH?undefined:'chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const ctx = await b.newContext({viewport:{width:1280,height:800}});
const p = await ctx.newPage();
const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>m.type()==='error'&&errs.push('CONSOLE '+m.text()));
const url=(process.env.BASE_URL||'http://localhost:8765/index.html');
let fails=0; const ok=(c,msg,extra)=>{ if(!c) fails++; console.log(c?'✔':'✘',msg,extra!==undefined?JSON.stringify(extra):'') };
await p.goto(url+'#estudio'); await p.waitForTimeout(900);
ok(await p.evaluate(()=>__app.DB.ok),'IndexedDB abre');

// 1. A tempo: puntuación
await p.selectOption('#song','estrellita'); await p.click('#m3');
const r=await p.evaluate(async()=>{
  const A=__app,S=A.S,ns=S.song.notes; document.getElementById('snd').checked=false; S.playing=true; const o={};
  S.lat=0; S.t=ns[0].s+0.02; A.press(ns[0].m,'keys'); o.perfect={perf:S.perf,good:S.good,rate:S.lastRate};
  S.t=ns[1].s-0.18; A.press(ns[1].m,'keys'); o.goodEarly={perf:S.perf,good:S.good,rate:S.lastRate,combo:S.combo};
  S.t=ns[2].s-0.5; A.press(ns[2].m,'keys'); o.stray={stray:S.stray,errs:S.errs,combo:S.combo,rate:S.lastRate};
  S.t=ns[2].s+0.6; await new Promise(r=>setTimeout(r,120)); o.miss={miss:S.miss,errs:S.errs,flag:ns[2].miss};
  S.lat=200; S.t=ns[4].s+0.2; A.press(ns[4].m,'keys'); o.latency={perf:S.perf,rate:S.lastRate};
  return o;});
ok(r.perfect.perf===1&&r.perfect.rate==='¡Perfecto!','perfecto (+0,02 s)',r.perfect);
ok(r.goodEarly.good===1&&r.goodEarly.rate==='Bien · pronto'&&r.goodEarly.combo===2,'bien y pronto (−0,18 s), racha 2',r.goodEarly);
ok(r.stray.stray===1&&r.stray.combo===0,'nota fuera de ventana = de más y rompe la racha',r.stray);
ok(r.miss.miss>=1&&r.miss.flag===true,'nota sin tocar se marca fallada',r.miss);
ok(r.latency.perf===2&&r.latency.rate==='¡Perfecto!','compensación de latencia (200 ms) convierte +0,2 s en perfecto',r.latency);

// 2. Práctica sigue funcionando
await p.click('#m2'); await p.evaluate(()=>{document.getElementById('snd').checked=false;__app.S.playing=true});
await p.waitForFunction(()=>__app.S.waiting,null,{timeout:9000});
const pr=await p.evaluate(()=>{const A=__app,S=A.S;const m=S.steps[0].notes[0].m;A.press(m,'keys');return{hits:S.hits,idx:S.stepIdx}});
ok(pr.hits===1&&pr.idx===1,'modo práctica avanza al acertar',pr);

// 3. Bucle A–B + velocidad progresiva
await p.click('#m1'); await p.selectOption('#song','himno');
const lp=await p.evaluate(async()=>{
  const A=__app,S=A.S,song=S.song; document.getElementById('snd').checked=false;
  S.t=song.q2s(song.bars[1])+0.1; document.getElementById('loopA').click();
  S.t=song.q2s(song.bars[2])+0.1; document.getElementById('loopB').click();
  const L={...S.loop}; S.playing=true; S.t=L.b-0.05; await new Promise(r=>setTimeout(r,400));
  return {ia:L.ia,ib:L.ib,a:L.a,b:L.b,on:L.on,t:+S.t.toFixed(2),laps:S.loop.laps,info:document.getElementById('loopInfo').textContent};});
ok(lp.ia===1&&lp.ib===2&&lp.on&&lp.laps>=1&&lp.t>=lp.a-0.01&&lp.t<lp.a+0.6,'bucle compases 2–3 y vuelve al inicio',lp);
await p.click('#m3');
const sp=await p.evaluate(()=>{const A=__app,S=A.S; document.getElementById('autoSpd').checked=true; S.speed=0.5; S.passHits=10; S.passErrs=0; A.loopWrap(); return {speed:S.speed,slider:document.getElementById('spd').value}});
ok(sp.speed===0.55&&sp.slider==='55','vuelta con ≥90 % sube la velocidad a 55 %',sp);
const sp2=await p.evaluate(()=>{const A=__app,S=A.S; S.speed=0.5; S.passHits=5; S.passErrs=5; A.loopWrap(); return {speed:S.speed}});
ok(sp2.speed===0.5,'vuelta con 50 % no sube la velocidad',sp2);
await p.evaluate(()=>{document.getElementById('autoSpd').checked=false;document.getElementById('loopClr').click()});

// 4. Cuenta atrás: 4 clics antes de la primera nota (compás 4/4)
await p.click('#m1'); await p.selectOption('#song','himno'); await p.selectOption('#metro','count');
const clicks=await p.evaluate(()=>new Promise(res=>{
  const A=__app,S=A.S; document.getElementById('snd').checked=true; A.togglePlay();
  const ac=A.AUD.ac; let n=0; const orig=ac.createOscillator.bind(ac); ac.createOscillator=function(){n++;return orig()};
  const iv=setInterval(()=>{ if(S.t>-0.13){clearInterval(iv);ac.createOscillator=orig;res({n,t:+S.t.toFixed(2),state:ac.state})} },4);
}));
ok(clicks.n===4,'cuenta atrás = 4 clics antes de la primera nota',clicks);
await p.evaluate(()=>{__app.S.playing=false});

// 5. Biblioteca + progreso persisten tras recargar
await p.evaluate(()=>{document.getElementById('txt').value='MD: C4:1 D4:1 E4:1 F4:1 G4:2';document.getElementById('loadTxt').click()});
await p.waitForTimeout(500);
const lib1=await p.evaluate(()=>({opts:[...document.querySelectorAll('#libGroup option')].map(o=>o.textContent),key:__app.S.key,sel:document.getElementById('song').value}));
ok(lib1.opts.length===1&&lib1.sel==='lib:'+lib1.key,'texto cargado se guarda y queda seleccionado',lib1);
await p.click('#m3');
await p.evaluate(()=>{const S=__app.S;S.hits=9;S.errs=1;S.perf=5;S.good=4;S.maxCombo=7;__app.saveSession()}); await p.waitForTimeout(400);
ok((await p.textContent('#histSum')).includes('1 sesión'),'sesión guardada y listada',await p.textContent('#histSum'));
await p.reload(); await p.waitForTimeout(1000);
const lib2=await p.evaluate(()=>[...document.querySelectorAll('#libGroup option')].map(o=>({v:o.value,t:o.textContent})));
ok(lib2.length===1,'la biblioteca sobrevive a la recarga',lib2);
await p.selectOption('#song',lib2[0].v); await p.waitForTimeout(500);
const h2=await p.evaluate(()=>({sum:document.getElementById('histSum').textContent,rows:document.querySelectorAll('table.hist tr').length,notes:__app.S.song.notes.length}));
ok(h2.notes===5&&h2.rows===2&&h2.sum.includes('mejor precisión 90 %'),'al abrirla desde la biblioteca recupera su historial',h2);
// MIDI mínimo guardado como archivo
const mid=Buffer.from([0x4d,0x54,0x68,0x64,0,0,0,6,0,0,0,1,0x01,0xe0, 0x4d,0x54,0x72,0x6b,0,0,0,0x13, 0,0x90,60,80, 0x83,0x60,0x80,60,0, 0,0x90,64,80, 0x83,0x60,0x80,64,0, 0,0xff,0x2f,0]);
await p.setInputFiles('#file',{name:'prueba.mid',mimeType:'audio/midi',buffer:mid}); await p.waitForTimeout(700);
const f1=await p.evaluate(()=>({key:__app.S.key,n:__app.S.song.notes.length,opts:document.querySelectorAll('#libGroup option').length}));
ok(f1.key.startsWith('f:prueba.mid')&&f1.n===2&&f1.opts===2,'archivo MIDI cargado y guardado en la biblioteca',f1);
await p.evaluate(()=>{document.getElementById('histpanel').open=true;document.getElementById('libDel').click()}); await p.waitForTimeout(600);
ok(await p.evaluate(()=>document.querySelectorAll('#libGroup option').length)===1,'«Quitar de mi biblioteca» elimina solo esa pieza');

// 6. Render bajo demanda: en reposo no se redibuja
await p.evaluate(()=>{window.__cl=0;const o=CanvasRenderingContext2D.prototype.clearRect;CanvasRenderingContext2D.prototype.clearRect=function(...a){window.__cl++;return o.apply(this,a)}});
await p.evaluate(()=>{__app.S.playing=false}); await p.waitForTimeout(1500);
const idle0=await p.evaluate(()=>{window.__cl=0;return 0}); await p.waitForTimeout(1500);
const idle=await p.evaluate(()=>window.__cl);
ok(idle===0,'en pausa y sin interacción: 0 redibujados en 1,5 s',idle);
await p.evaluate(()=>{document.getElementById('moreBtn').click()}); await p.waitForTimeout(250);
ok(await p.evaluate(()=>window.__cl)>0,'un cambio de ajuste vuelve a dibujar');

// 7. Pantallazos
await p.evaluate(()=>{document.getElementById('moreCtl').hidden=true}); await p.click('#m3'); await p.selectOption('#song','himno');
await p.evaluate(()=>{const S=__app.S;document.getElementById('snd').checked=false;S.playing=true;S.t=5.4;S.lat=0;const ns=S.song.notes;for(const n of ns){if(n.s<4.6&&n.hand===0){n.hit=true;n.rate=(n.q%2?1:2)} }; S.perf=4;S.good=3;S.hits=7;S.errs=1;S.miss=1;S.combo=7;S.lastRate='¡Perfecto!';ns.find(n=>n.s>4.7&&n.s<5.2).miss=true; });
await p.waitForTimeout(150); await p.evaluate(()=>{__app.S.playing=false});
await p.setViewportSize({width:1024,height:768}); await p.waitForTimeout(500);
console.log('errores de consola/página:',errs);
console.log(fails?('FALLOS: '+fails):'TODO OK');
await b.close();
