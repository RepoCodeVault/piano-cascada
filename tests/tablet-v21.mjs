import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,channel:process.env.CHROME_PATH?undefined:'chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1280,height:800}}); const p = await ctx.newPage();
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto((process.env.BASE_URL||'http://localhost:8765/index.html')+'#estudio'); await p.waitForTimeout(700);
const ok=[],bad=[]; const chk=(n,c,d='')=>(c?ok:bad).push(n+(d?' ['+d+']':''));
// selector visible sin abrir Ajustes
chk('selector Teclado visible con Ajustes cerrado', await p.evaluate(()=>{const z=document.getElementById('zoom');return !document.getElementById('moreCtl').contains(z)&&z.offsetParent!==null}));
chk('título sin "88 teclas"', !(await p.evaluate(()=>document.querySelector('h1').textContent)).includes('88'));
await p.selectOption('#zoom','v49'); await p.waitForTimeout(500);
// arrastre de la zona de notas
const r=await p.evaluate(()=>{const c=document.getElementById('cv').getBoundingClientRect();return{x:c.left,y:c.top,w:c.width,h:c.height}});
const s0=await p.evaluate(()=>document.getElementById('wrap').scrollLeft);
await p.mouse.move(500,r.y+120); await p.mouse.down(); await p.mouse.move(400,r.y+120,{steps:5}); await p.mouse.move(300,r.y+120,{steps:5}); await p.mouse.up();
const s1=await p.evaluate(()=>document.getElementById('wrap').scrollLeft);
chk('arrastrar a la izquierda desplaza a la derecha ~200px', Math.abs((s1-s0)-200)<=3, s0+'→'+s1);
await p.mouse.move(200,r.y+120); await p.mouse.down(); await p.mouse.move(600,r.y+120,{steps:6}); await p.mouse.up();
const s2=await p.evaluate(()=>document.getElementById('wrap').scrollLeft);
chk('arrastrar a la derecha desplaza hacia atrás', s2<s1, s1+'→'+s2);
// pulsar una tecla no desplaza
const s3a=s2; await p.mouse.move(300,r.y+r.h-20); await p.mouse.down(); await p.mouse.move(380,r.y+r.h-20,{steps:4}); await p.mouse.up();
chk('arrastrar sobre las teclas no desplaza', await p.evaluate(()=>document.getElementById('wrap').scrollLeft)===s3a);
// Espacio sobre casilla no inicia reproducción
await p.focus('#snd'); const pl0=await p.evaluate(()=>__app.S.playing); await p.keyboard.press('Space');
chk('Espacio sobre casilla no activa reproducción', (await p.evaluate(()=>__app.S.playing))===pl0);
await p.evaluate(()=>document.activeElement.blur()); await p.keyboard.press('Space'); await p.waitForTimeout(150);
chk('Espacio sin foco sí activa reproducción', (await p.evaluate(()=>__app.S.playing))===true);
await p.keyboard.press('Space');
// ejercicios dentro del rango
for(const v of ['v49','v61']){
  await p.selectOption('#zoom',v); await p.waitForTimeout(200);
  const res=await p.evaluate((v)=>{const rg=v==='v49'?[36,84]:[36,96];const out=[];
    for(const x of EXERCISES.filter(e=>e.cfg)){const ex=buildExercise(x.cfg,rg);const sg=parseText(ex.text,ex.bpm,ex.name);let lo=999,hi=0;for(const n of sg.notes){lo=Math.min(lo,n.m);hi=Math.max(hi,n.m)}
      out.push({id:x.id,lo,hi,fit:ex.fit,red:ex.reduced,oct:ex.octaves,in:lo>=rg[0]&&hi<=rg[1]})}return out},v);
  const out=res.filter(x=>!x.in); chk('ejercicios caben en '+v+' ('+res.length+')', out.length===0, JSON.stringify(out));
  console.log(v,'reducidos:',res.filter(x=>x.red).map(x=>x.id+'→'+x.oct+'oct').join(', ')||'ninguno');
}
// carga real desde el selector con vista 49
await p.selectOption('#zoom','v49'); await p.selectOption('#song','ex:arpc'); await p.waitForTimeout(400);
const info=await p.evaluate(()=>{const n=__app.S.song.notes;let lo=999,hi=0;for(const x of n){lo=Math.min(lo,x.m);hi=Math.max(hi,x.m)}return{lo,hi,msg:document.getElementById('msg').textContent,name:__app.S.song.name}});
chk('arpegio Do 3 oct cargado en 49 cabe', info.lo>=36&&info.hi<=84, JSON.stringify(info));
// en 88 teclas el ejercicio no cambia
await p.selectOption('#zoom','1'); await p.selectOption('#song','ex:gmaj'); await p.waitForTimeout(300);
const g=await p.evaluate(()=>{const n=__app.S.song.notes;let lo=999,hi=0;for(const x of n){lo=Math.min(lo,x.m);hi=Math.max(hi,x.m)}return{lo,hi}});
chk('en 88 teclas Sol mayor sigue en 67–91', g.lo===67&&g.hi===91, JSON.stringify(g));
console.log('OK',ok.length,ok.join('\n  ')); console.log('FALLOS',bad.length,bad.join('\n  ')); console.log('errores:',errs);
await b.close();
