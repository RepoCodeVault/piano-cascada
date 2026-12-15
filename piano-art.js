// Teclado en perspectiva y estelas de luz. SVG local sin imágenes ni fuentes externas.
(()=>{
  const colors=['#b392ff','#5de4e4','#f39edb'];
  const notes=[[4,0,0,84],[5,150,0,43],[6,54,1,122],[7,232,0,64],[8,0,0,129],[9,159,1,66],[10,37,2,63],[11,0,1,92],[12,114,0,113],[13,40,0,49],[14,0,2,52],[15,100,1,83],[16,5,0,95],[17,162,2,52],[18,26,1,60]];
  let defs='',keys='',black='',glow='',rain='',stars='';
  const lit=new Map(notes.filter(n=>!n[1]).map(([k,,c])=>[k,c]));
  function gradient(id,stops){
    defs+='<linearGradient id="'+id+'" x2="0" y2="1">'+stops.map((s,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+s+'"/>').join('')+'</linearGradient>';
  }
  gradient('white',['#8889af','#c9cae6','#fcfaff']);
  gradient('ebony',['#151428','#35344b','#080813','#242139']);
  gradient('edge',['#8e8baa','#555471','#27253e']);
  colors.forEach((c,i)=>{gradient('key'+i,[c,'#ffffff',c]);gradient('bar'+i,[c,c,'#ffffff'])});
  for(let k=0;k<23;k++){
    const x=k*43, fill=lit.has(k)?'key'+lit.get(k):'white';
    keys+=`<g transform="translate(${x} 0)">
      <path d="M-83 128h42v16q0 5-5 5h-32q-5 0-5-5Z" fill="url(#edge)"/>
      <path d="M0 0h42l-80 126q-3 6-8 6h-34q-5 0-2-6Z" fill="url(#${fill})" stroke="#18172d" stroke-width="1.5"/>
      </g>`;
    if(![2,6].includes(k%7))black+=`<g transform="translate(${x+43} 0)">
      <path d="M-15 0h33l-49 90h-37Z" opacity=".28" fill="#121028"/>
      <path d="M-13-10h26v17l-46 75h-26V64Z" fill="#04040d"/>
      <path d="M-13-10h26l-46 75h-26Z" fill="url(#ebony)" stroke="#514d71"/>
      <path d="M-56 65h21" stroke="#beb5e4" opacity=".6"/></g>`;
  }
  let seed=110;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<320;i++)stars+=`<circle cx="${rand()*900}" cy="${rand()*510}" r="${rand()*1.25}" opacity="${rand()*.65}" fill="#ded1ff"/>`;
  for(const [k,gap,c,h] of notes){
    const x=k*43+21,y=402-x*.19, col=colors[c];
    const rect=`<rect x="${x-12}" y="${y-gap-h}" width="24" height="${h}" rx="7"/>`;
    rain+=`<g fill="${col}"><path d="M${x} 0V${y}" stroke="${col}" opacity=".085"/>
    <g opacity=".55" filter="url(#mist)">${rect}</g>
    <g fill="url(#bar${c})" stroke="white" stroke-opacity=".6">${rect}</g></g>`;
    if(gap)continue;
    glow+=`<ellipse cx="${x}" cy="${y}" rx="55" ry="25" fill="${col}" filter="url(#mist)"/>
      <ellipse cx="${x}" cy="${y}" rx="28" ry="4" fill="white" filter="url(#shine)"/>`;
    for(let i=0;i<50;i++)glow+=`<circle cx="${x+rand()*96-48}" cy="${y-rand()**2*88}" r="${rand()*1.8}" fill="${i%3?col:'white'}"/>`;
  }
  document.getElementById('art').innerHTML=`<svg viewBox="0 0 900 570">
  <defs>${defs}
   <filter id="mist" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="15"/></filter>
   <filter id="shine" x="-100%" y="-300%" width="300%" height="700%"><feGaussianBlur stdDeviation="3"/></filter>
   <linearGradient id="veil" x2="0" y2="1"><stop stop-color="black"/><stop offset=".18" stop-color="white"/><stop offset=".78" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
   <mask id="fade"><rect width="900" height="570" fill="url(#veil)"/></mask>
  </defs>
  <g mask="url(#fade)">${stars}${rain}
    <g transform="translate(0 402) skewY(-10.76)">
      <rect x="-100" width="1150" height="155" fill="#0b0917"/>${keys}${black}
    </g>${glow}
  </g></svg>`;
})();
