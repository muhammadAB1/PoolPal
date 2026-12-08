// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Original, deterministic teaching diagrams. Labels and pointers are kept in
// code so the part names stay exact in both languages.
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));

export function filterIllustration(type,{lang='en',prefix='filter'}={}){
  if(!['cartridge','sand','de'].includes(type))return '';
  const s=(en,es)=>lang==='en'?en:es;
  const id=(prefix+'-'+type).replace(/[^A-Za-z0-9_-]/g,'-');
  const ink='#193541',teal='#087f84',line='#6d8790',blue='#53b9d8';
  const text=(x,y,lines,{size=24,anchor='start',color=ink,weight=600}={})=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}">${(Array.isArray(lines)?lines:[lines]).map((v,i)=>`<tspan x="${x}" dy="${i?size*1.18:0}">${escape(v)}</tspan>`).join('')}</text>`;
  const leader=d=>`<path d="${d}" fill="none" stroke="${line}" stroke-width="2.5" stroke-linecap="round" marker-end="url(#${id}-pointer)"/>`;
  const band=(y,label)=>`<rect x="16" y="${y}" width="608" height="42" rx="12" fill="#dff0ef"/>${text(34,y+28,label,{size:24,color:teal})}`;
  const pill=(x,y,w,label,warning=false)=>`<rect x="${x}" y="${y}" width="${w}" height="34" rx="10" fill="${warning?'#fff0df':'#dff0ef'}"/>${text(x+w/2,y+24,label,{size:19,anchor:'middle',color:warning?'#865512':teal})}`;
  const gauge=(x,y)=>`<path d="M${x} ${y+20}v15" stroke="${line}" stroke-width="9"/><circle cx="${x}" cy="${y}" r="23" fill="white" stroke="${ink}" stroke-width="3"/><path d="M${x-15} ${y+9}A17 17 0 1 1 ${x+15} ${y+9}" fill="none" stroke="#bacdd0" stroke-width="3"/><path d="M${x} ${y}l-13 10" stroke="${ink}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="3" fill="${ink}"/>${text(x-11,y+18,'0',{size:12,anchor:'middle'})}`;
  const tank=()=>`<path d="M250 145Q250 108 320 108Q390 108 390 145V305Q390 328 320 328Q250 328 250 305Z" fill="#e5edee" stroke="${line}" stroke-width="3"/><path d="M250 145Q320 160 390 145M250 298Q320 316 390 298" fill="none" stroke="#b7cbd0" stroke-width="2"/><rect x="243" y="169" width="154" height="14" rx="6" fill="#5a737d"/><rect x="388" y="167" width="18" height="18" rx="3" fill="#324e59"/><rect x="273" y="327" width="94" height="14" rx="4" fill="#718992"/><path d="M320 108V86h-22" fill="none" stroke="${line}" stroke-width="9"/><rect x="311" y="75" width="31" height="13" rx="5" fill="${teal}"/>${gauge(282,99)}
    ${text(26,91,s(['Pressure','gauge'],['Manómetro']),{size:25})}${leader('M174 103H245L259 100')}
    ${text(416,81,s(['Air-relief','valve'],['Válvula','de aire']),{size:25})}${leader('M405 94H359L335 83')}
    ${text(426,213,s(['Locking','band'],['Banda','de cierre']),{size:25})}${leader('M416 227H408V179')}
    ${text(28,265,s(['Filter','tank'],['Depósito','del filtro']),{size:25})}${leader('M170 278H230L248 257')}`;
  const spray=(x,y)=>`<path d="M${x-45} ${y+88}Q${x-63} ${y+22} ${x} ${y}" fill="none" stroke="#3d8b72" stroke-width="12" stroke-linecap="round"/><path d="M${x-2} ${y-2}l22 8" stroke="#536d75" stroke-width="12" stroke-linecap="round"/>${[0,1,2,3].map(i=>`<path d="M${x+23} ${y+7}L${x+94} ${y+35+i*18}" stroke="${blue}" stroke-width="3" stroke-dasharray="5 5"/>`).join('')}`;
  const title=s({cartridge:'Cartridge filter: parts and hose cleaning',sand:'Sand filter: valve, waste hose, and cleaning order',de:'D.E. filter: parts, grid washing, and fresh powder'}[type],{cartridge:'Filtro de cartucho: piezas y limpieza con manguera',sand:'Filtro de arena: válvula, desagüe y orden de limpieza',de:'Filtro de diatomeas: piezas, lavado y polvo nuevo'}[type]);
  const description=s({cartridge:'Pointers identify the round pressure gauge, top air-relief valve, locking band, and tank. Below, water from a garden hose rinses the folds of a removed cartridge with the pump off.',sand:'Pointers identify the valve handle, pressure gauge, clear window, and waste hose. The sequence is BACKWASH, then RINSE, then FILTER. Stop the pump before every handle change.',de:'Pointers identify the pressure gauge, top air-relief valve, locking band, and tank. Fabric grids are rinsed with power off; a measured D.E. and water mix is added through the pool skimmer only with the pump running in FILTER.'}[type],{cartridge:'Las flechas señalan manómetro, válvula de aire, banda de cierre y depósito. Abajo, una manguera enjuaga los pliegues del cartucho extraído con la bomba apagada.',sand:'Las flechas señalan maneta, manómetro, visor y manguera de desagüe. El orden es BACKWASH, RINSE y FILTER. Apaga la bomba antes de cada cambio.',de:'Las flechas señalan manómetro, válvula de aire, banda y depósito. Las rejillas se enjuagan con la corriente cortada; la mezcla medida de diatomeas y agua se añade al skimmer solo con la bomba en marcha y la válvula en FILTER.'}[type]);
  let art='';
  if(type==='cartridge'){
    art=band(16,s('Find these parts','Identifica estas piezas'))+tank()+pill(126,353,388,s('Open only at 0 psi • Pump OFF','Abre solo con 0 psi • Bomba OFF'),true)+band(405,s('Rinse the removed cartridge','Enjuaga el cartucho extraído'))+
      `<ellipse cx="330" cy="655" rx="160" ry="18" fill="#d9eeed"/><rect x="260" y="477" width="145" height="151" rx="7" fill="#fffdf2" stroke="#80979d" stroke-width="2"/>${Array.from({length:18},(_,i)=>`<path d="M${268+i*7.5} 481v145" stroke="#b7c7bc" stroke-width="2"/>`).join('')}<ellipse cx="332" cy="477" rx="73" ry="16" fill="#5b8c92"/><ellipse cx="332" cy="477" rx="39" ry="8" fill="#d9e7e9"/><ellipse cx="332" cy="627" rx="73" ry="15" fill="#5b8c92"/>${spray(169,491)}
      ${text(27,474,s(['Garden','hose'],['Manguera','de jardín']),{size:24})}${leader(s('M125 489L174 493','M145 514L174 493'))}
      ${text(431,529,s(['Spray between','the folds'],['Enjuaga entre','los pliegues']),{size:24})}${leader('M420 546H395L359 560')}`+
      text(320,704,s('Turn the cartridge to rinse every side.','Gira el cartucho para enjuagar todos los lados.'),{size:22,anchor:'middle'});
  }else if(type==='sand'){
    art=band(16,s('Find these parts','Identifica estas piezas'))+
      `<path d="M232 179Q232 151 320 151Q408 151 408 179V290Q408 330 320 330Q232 330 232 290Z" fill="#e5edee" stroke="${line}" stroke-width="3"/><ellipse cx="320" cy="180" rx="88" ry="29" fill="#e5edee" stroke="${line}" stroke-width="3"/><rect x="274" y="120" width="92" height="56" rx="12" fill="#536c75"/><ellipse cx="320" cy="121" rx="49" ry="14" fill="#37545f"/><path d="M320 115V94l64-16" fill="none" stroke="#243f4a" stroke-width="12" stroke-linecap="round"/><rect x="272" y="330" width="96" height="13" rx="4" fill="#718992"/>${gauge(269,139)}
      <path d="M366 143H459V276H582" fill="none" stroke="#7b969d" stroke-width="18" stroke-linejoin="round"/><path d="M368 143H459V276H582" fill="none" stroke="#bd9357" stroke-width="9" stroke-dasharray="15 10" marker-end="url(#${id}-flow)"/><rect x="447" y="187" width="24" height="45" rx="11" fill="#cbeff0" stroke="${ink}" stroke-width="3"/>
      ${text(28,116,s(['Pressure','gauge'],['Manómetro']),{size:24})}${leader('M166 128H239')}
      ${text(427,91,s(['Valve','handle'],['Maneta de','la válvula']),{size:24})}${leader('M418 105L382 83')}
      ${text(504,190,s(['Clear','window'],['Visor','transparente']),{size:22})}${leader('M495 209H475')}
      ${text(417,327,s('Dirty water out','Salida de agua sucia'),{size:22})}${leader('M484 300V278')}`+
      band(388,s('Clean in this order','Limpia en este orden'))+
      [{x:18,word:'BACKWASH',en:['Until water clears','Often 2–5 min'],es:['Hasta que aclare','Suele tardar 2–5 min']},{x:226,word:'RINSE',en:['Flush dirty water','30–60 sec'],es:['Aclara la suciedad','30–60 s']},{x:434,word:'FILTER',en:['Normal filtering','Check pool flow'],es:['Filtración normal','Comprueba el caudal']}].map((v,i)=>`<rect x="${v.x}" y="455" width="188" height="171" rx="16" fill="${i===2?'#dff0ef':'#f1f5f6'}" stroke="#c9dade"/><circle cx="${v.x+27}" cy="482" r="16" fill="${teal}"/>${text(v.x+27,489,String(i+1),{size:20,anchor:'middle',color:'white'})}${text(v.x+94,529,v.word,{size:23,anchor:'middle'})}${text(v.x+94,564,s(v.en,v.es),{size:17,anchor:'middle',weight:500})}`).join('')+
      pill(18,660,604,s('Pump OFF before every handle change.','Apaga la bomba antes de cambiar la maneta.'),true);
  }else{
    const grids=Array.from({length:6},(_,i)=>{
      const x=112+i*17,y=476+i*2;
      return `<path d="M${x} ${y+20}Q${x+25} ${y-19} ${x+72} ${y+15}V${y+124}Q${x+36} ${y+153} ${x} ${y+124}Z" fill="#fbfcf6" stroke="#7d969c" stroke-width="2"/>${Array.from({length:8},(_,j)=>`<path d="M${x+5} ${y+29+j*12}h59" stroke="#cad5cd" stroke-width="1.3"/>`).join('')}`;
    }).join('');
    art=band(16,s('Find these parts','Identifica estas piezas'))+tank()+pill(126,353,388,s('Open only at 0 psi • Pump OFF','Abre solo con 0 psi • Bomba OFF'),true)+band(405,s('Wash grids, then add fresh D.E.','Lava las rejillas y añade polvo nuevo'))+
      `<rect x="26" y="456" width="288" height="221" rx="16" fill="#f1f5f6"/><rect x="330" y="456" width="290" height="221" rx="16" fill="#f1f5f6"/>${grids}${spray(65,500)}
      <path d="M354 499h98l-11 89h-75Z" fill="#e0eded" stroke="#6e8991" stroke-width="3"/><ellipse cx="403" cy="499" rx="49" ry="11" fill="#cfe7df" stroke="#6e8991" stroke-width="2"/><path d="M451 526Q490 524 527 570" fill="none" stroke="${blue}" stroke-width="8" stroke-dasharray="9 5" marker-end="url(#${id}-flow)"/><rect x="503" y="545" width="96" height="97" rx="7" fill="#d4e0e3" stroke="#78949d" stroke-width="2"/><path d="M504 606h94v35h-94Z" fill="#a5deeb"/><rect x="523" y="572" width="57" height="27" rx="4" fill="#3c6773"/>
      ${text(403,479,s('D.E. + water','D.E. + agua'),{size:21,anchor:'middle'})}
      ${text(167,657,s('Rinse fabric grids','Enjuaga las rejillas'),{size:21,anchor:'middle'})}
      ${text(506,661,s('Pour into skimmer','Vierte al skimmer'),{size:21,anchor:'middle'})}`+
      pill(26,692,288,s('Washing: Pump OFF','Lavado: Bomba OFF'),true)+pill(330,692,290,s('Adding D.E.: ON + FILTER','Añadir D.E.: ON + FILTER'));
  }
  return `<svg class="filter-illustration" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 750" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">${escape(title)}</title><desc id="${id}-desc">${escape(description)}</desc><defs><marker id="${id}-pointer" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${line}"/></marker><marker id="${id}-flow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${blue}"/></marker></defs><rect width="640" height="750" rx="20" fill="#fff"/>${art}</svg>`;
}
