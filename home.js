/* Portada de Piano Cascada. Comparte el repertorio y la sesión del estudio. */
let studioFrame, studioScroll, visited=false;
function openStudio(){
  if(!document.body.classList.contains('home')) return;
  if(location.hash!=='#estudio') history.pushState(null,'','#estudio');
  document.body.classList.remove('home');
  window.scrollTo(0,0);
  resize();
  if(!visited) applyZoom();
  else $('wrap').scrollLeft=studioScroll;
  visited=true;
  scPlace();
  kick();
  lastT=performance.now();
  studioFrame=requestAnimationFrame(frame);
  $('goHome').focus({preventScroll:true});
  $('goHome').blur();
}
function showHome(){
  if(document.body.classList.contains('home'))return;
  studioScroll=$('wrap').scrollLeft;
  S.playing=false;
  S.sched=S.t;
  updateButtons();
  releaseKeys();
  setPedal(false);
  allNotesOff();
  held.clear(); flash.clear(); ptrs.clear(); pan.clear();
  $('useMidi').checked=$('useMic').checked=false;
  midiStop(); micStop();
  if(AUD.ac){
    AUD.ac.close().catch(()=>{});
    Object.assign(AUD,{ac:null,master:null,wet:null,bus:null,waves:{},noise:null,voices:new Set()});
  }
  cancelAnimationFrame(studioFrame);
  document.body.classList.add('home');
  $('enterStudio').querySelector('span').textContent='Volver al estudio';
  window.scrollTo(0,0);
}
$('enterStudio').onclick=document.querySelector('.topEntry').onclick=openStudio;
$('goHome').onclick=()=>{
  history.replaceState(null,'',location.pathname+location.search);
  showHome();
};
addEventListener('hashchange',()=>location.hash==='#estudio'?openStudio():showHome());
$('guide').onclick=()=>$('how').showModal();
$('importSong').onclick=()=>$('file').click();
$('landing').ondragover=e=>e.preventDefault();
$('landing').ondrop=e=>{
  e.preventDefault();
  const file=e.dataTransfer.files[0];
  if(file){openStudio();loadFile(file)}
};

// Portadas vectoriales de las piezas, en el mismo orden que las recomendaciones.
function cover(i){
  const [sky,haze,ground]=[
    ['#50338c','#e4acfe','#201940'],['#984545','#ffc791','#421e31'],['#123169','#69cce6','#0c203f']
  ][i%3];
  const stars=Array.from({length:34},(_,n)=>'<circle cx="'+(n*31%100)+'" cy="'+(n*n*17%68)+'" r="'+(.4+n%3*.23)+'"/>').join('');
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
  <defs><linearGradient id="sky${i}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".76" stop-color="${haze}"/></linearGradient></defs>
  <rect width="100" height="100" fill="url(#sky${i})"/>
  <g fill="#fff3cb">${stars}<circle cx="${i%2?62:42}" cy="${i%2?43:32}" r="${i%2?19:13}"/></g>
  <g fill="${ground}"><path opacity=".36" d="M0 65L21 48 36 58 61 39 100 65V100H0Z"/>
  <path opacity=".68" d="M0 57L19 64 37 53 73 72 100 45V100H0Z"/>
  <path d="M0 69Q30 65 51 84L100 60V100H0Z"/>
  ${Array.from({length:23},(_,n)=>`<path transform="translate(${n*5-3} ${87-Math.abs(10-n)*1.6}) scale(${.3+(n*73%11)*.085})" d="M-5 5L-2-4H-4L0-21 4-4H2L5 5Z"/>`).join('')}</g></svg>`;
}
const featured=['himno','elisa','estrellita'];
const collection=[...featured,...BUILTIN.map(s=>s.id).filter(id=>id!=='rango'&&!featured.includes(id))];
collection.forEach((id,i)=>{
  const s=BUILTIN.find(b=>b.id===id);
  const title=s.name.split(/ — | \(|: | \/ /)[0];
  const author=/Beethoven|Petzold/.exec(s.name)?.[0]|| (s.style.startsWith('Infantil')?'Tradicional':s.style.split(' (')[0]);
  const level=s.name.includes('medio')?'Intermedio':s.name.includes('muy fácil')?'Muy fácil':'Fácil';
  const btn=document.createElement('button');
  btn.dataset.piece=id;
  btn.hidden=i>=3;
  btn.innerHTML=cover(i)+'<span><b>'+title+'</b><small>'+author+' · '+s.bpm+' BPM</small><i class="'+(level==='Intermedio'?'mid':'')+'">'+level+'</i></span>';
  btn.onclick=()=>{openStudio();$('song').value=id;loadBuiltin(s)};
  $('pieces').append(btn);
});
$('showAll').onclick=()=>{
  const more=$('showAll').getAttribute('aria-expanded')!=='true';
  $('showAll').setAttribute('aria-expanded',String(more));
  $('showAll').textContent=more?'Ver menos ↑':'Ver todas →';
  [...$('pieces').children].slice(3).forEach(b=>b.hidden=!more);
  $('repertorio').scrollIntoView({block:'start'});
};
if(location.hash==='#estudio')openStudio();
