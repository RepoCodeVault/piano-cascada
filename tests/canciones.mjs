import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,channel:process.env.CHROME_PATH?undefined:'chrome',args:['--no-sandbox']});
const p = await b.newPage({viewport:{width:1280,height:800}});
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto((process.env.BASE_URL||'http://localhost:8765/index.html')+'#estudio'); await p.waitForTimeout(800);
const ids=await p.evaluate(()=>[...document.querySelectorAll('#song option')].map(o=>o.value).filter(v=>!v.startsWith('ex:')&&!v.startsWith('lib:')));
for(const id of ids){
  await p.selectOption('#song',id); await p.waitForTimeout(120);
  const r=await p.evaluate(()=>{const S=__app.S,so=S.song;const tr={};for(const n of so.notes){const k=n.tr;const e=n.s+n.d;tr[k]=Math.max(tr[k]||0,(n.q+n.qd))}
    return {name:so.name.slice(0,40),n:so.notes.length,barQ:so.barQ,endQ:+so.endQ.toFixed(2),pistas:Object.entries(tr).map(([k,v])=>k+':'+v.toFixed(2)+'('+(v/so.barQ).toFixed(2)+' compases)').join(' '),msg:document.getElementById('msg')?.textContent?.slice(0,60)}});
  console.log(id.padEnd(11),JSON.stringify(r));
}
console.log('grupos:',await p.evaluate(()=>[...document.querySelectorAll('#song optgroup')].map(g=>g.label+' ('+g.children.length+')').join(' | ')));
console.log('errores:',errs);
await b.close();
