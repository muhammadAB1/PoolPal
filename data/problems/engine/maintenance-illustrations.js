// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(lang,en,es)=>lang==='en'?en:es;
const frame=(label,inside)=>`<svg viewBox="0 0 560 300" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="556" height="296" rx="22" fill="#eef6f6"/>${inside}</svg>`;
export function normalWaterLevelIllustration({lang,escape}){
 const panel=(low)=>{
  const title=tr(lang,low?'Below the normal level':'Normal water level',low?'Por debajo del nivel normal':'Nivel normal del agua');
  const y=low?219:142;
  const graphic=frame(escape(title),`<rect x="78" y="43" width="404" height="220" rx="14" fill="#d4e3e5" stroke="#355b68" stroke-width="7"/><rect x="102" y="65" width="356" height="175" fill="#fff"/><path d="M102 ${y}H458V240H102Z" fill="${low?'#9bcbd7':'#59bed0'}"/><path d="M102 142H458" stroke="#087b7e" stroke-width="5" stroke-dasharray="12 9"/><path d="M90 ${y}H470" stroke="${low?'#b46920':'#087b7e'}" stroke-width="7"/><path d="M482 ${y}h30m-12 -10 12 10-12 10" fill="none" stroke="${low?'#b46920':'#087b7e'}" stroke-width="6"/><path d="M60 65h-18v175h18" fill="none" stroke="#526873" stroke-width="4"/><circle cx="42" cy="142" r="7" fill="#087b7e"/>`);
  return `<section><h3>${escape(title)}</h3>${graphic}<p>${escape(tr(lang,low?'Water is near the bottom of the opening. The skimmer may pull in air.':'A common target is about halfway up the skimmer opening.',low?'El agua está cerca del borde inferior. El skimmer puede aspirar aire.':'Un nivel habitual está a mitad de la abertura del skimmer.'))}</p></section>`;
 };
 return `<figure class="maintenance-figure"><div class="maintenance-comparison">${panel(false)}${panel(true)}</div><figcaption>${escape(tr(lang,'View from the pool deck. Dashed line: the usual halfway point. Follow your skimmer’s marked level or manual if different.','Vista desde el borde. Línea discontinua: la mitad habitual. Si tu skimmer marca otro nivel, sigue su marca o manual.'))}</figcaption></figure>`;
}
export function saltCellCareIllustration({lang,escape}){
 const cell=(dirty)=>frame(escape(tr(lang,dirty?'White buildup between cell plates':'Clean cell plates',dirty?'Costra blanca entre las placas':'Placas limpias')),`<path d="M30 120h58v75H30m442-75h58v75h-58" fill="#c8dadd" stroke="#355b68" stroke-width="7"/><rect x="80" y="72" width="400" height="174" rx="34" fill="#e5f4f7" stroke="#355b68" stroke-width="8"/>${[135,190,245,300,355,410].map(x=>`<rect x="${x}" y="102" width="14" height="112" rx="4" fill="#7596a3"/>${dirty?`<path d="M${x+14} 124q22-12 39 6l-4 21-25 9 13 20-20 14-14-7" fill="#fcfaf0" stroke="#c2ad85" stroke-width="4"/>`:''}`).join('')}`);
 const rinse=frame(escape(tr(lang,'Rinse the removed cell through an open end','Enjuaga la célula retirada por un extremo')),`<rect x="185" y="95" width="260" height="145" rx="28" fill="#dbeef1" stroke="#355b68" stroke-width="8"/>${[235,275,315,355,395].map(x=>`<rect x="${x}" y="121" width="10" height="88" fill="#7596a3"/>`).join('')}<path d="M26 54q65-6 98 43l28 44" fill="none" stroke="#628e64" stroke-width="22"/><path d="m145 141 38 30m-28-42 38 28m-29-44 39 27m248 32 55 20m-55-2 52 25" fill="none" stroke="#59bed0" stroke-width="8" stroke-dasharray="8 9"/><path d="M174 97h20v142h-20m271-142h20v142h-20" fill="#a4c2cb" stroke="#355b68" stroke-width="6"/>`);
 const panels=[['Clean gaps','Huecos limpios',cell(false),'No crust? Skip acid cleaning.','¿Sin costra? No uses ácido.'],['White crust','Costra blanca',cell(true),'Buildup may block the gaps between the metal plates.','Los depósitos pueden tapar los huecos entre placas.'],['Rinse first','Enjuaga primero',rinse,'Power off, pressure released, cell removed as the manual allows. Keep electrical parts dry.','Sin corriente ni presión y con la célula retirada según el manual. No mojes las partes eléctricas.']];
 return `<figure class="maintenance-figure"><div class="maintenance-comparison">${panels.map(([en,es,art,a,b])=>`<section><h3>${escape(tr(lang,en,es))}</h3>${art}<p>${escape(tr(lang,a,b))}</p></section>`).join('')}</div><figcaption>${escape(tr(lang,'Conceptual cutaways of a generic cell. Your cell may look different. Do not split the housing or use tools between its plates.','Vistas interiores esquemáticas de una célula genérica. La tuya puede ser distinta. No separes la carcasa ni metas herramientas entre las placas.'))}</figcaption></figure>`;
}

export function saltChlorineIllustration({lang,escape}){
 const diagram=inside=>`<svg viewBox="0 0 200 116" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#355b68" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${inside}</g></svg>`;
 const filtered=diagram(`
   <path d="M9 82h37m35 0h19V57h24m43 0h23" stroke="#355b68" stroke-width="18"/>
   <path d="M9 82h37m35 0h19V57h24m43 0h23" stroke="#84cddb" stroke-width="11"/>
   <circle cx="62" cy="81" r="20" fill="#d9eef0"/>
   <path d="M54 83q3-13 11-7t-2 12q-8 2-9-5z" fill="#79c5d1" stroke-width="2.7"/>
   <rect x="119" y="20" width="54" height="75" rx="18" fill="#d9eef0"/>
   <path d="M120 50h52m-52 17h52" stroke="#77a9b3"/>
   <path d="m18 76 7 6-7 6m166-37 7 6-7 6" stroke="#086b77"/>
 `);
 const cell=diagram(`
   <path d="M9 73h182" stroke="#355b68" stroke-width="21"/>
   <path d="M9 73h182" stroke="#9ddde7" stroke-width="14"/>
   <rect x="28" y="44" width="144" height="59" rx="20" fill="#e0f3f5"/>
   <path d="M53 54h91m-91 19h91m-91 19h91" stroke="#587e8d" stroke-width="5"/>
   <path d="M36 64h122m-122 19h122m-8-24 8 5-8 5m0 9 8 5-8 5" stroke="#07868a" stroke-width="3"/>
   <path d="M100 34v10"/>
   <rect x="82" y="5" width="36" height="29" rx="6" fill="#fff1d9"/>
   <path d="m102 10-8 11h11l-7 8" stroke="#985923" stroke-width="3"/>
 `);
 const pool=diagram(`
   <path d="M8 68h51" stroke-width="20"/>
   <path d="M8 68h51" stroke="#84cddb" stroke-width="13"/>
   <path d="M57 36v63h133V36" fill="#b7dfe8"/>
   <path d="M59 54q12-6 24 0t24 0t24 0t24 0t24 0h9" stroke="#369fb1" stroke-width="3.5"/>
   <path d="M44 36h33m98 0h21" stroke="#76919a" stroke-width="8"/>
   <path d="M57 60v16" stroke="#355b68" stroke-width="6"/>
   <path d="M67 68h55m-9-6 9 6-9 6m-46-6 32 17m-5-8 5 8-10 1" stroke="#0a727a"/>
 `);
 const stages=[
  ['Salt water flows in','Entra agua salada',filtered,
   'The pump sends filtered water with dissolved salt to the cell.',
   'La bomba envía agua filtrada con sal disuelta a la célula.'],
  ['The cell makes chlorine','La célula produce cloro',cell,
   'Electricity powers the metal plates. As water flows between them, some of the dissolved salt becomes chlorine.',
   'Las placas metálicas reciben corriente. Al pasar el agua entre ellas, parte de la sal disuelta se convierte en cloro.'],
  ['Chlorine returns to the pool','El cloro vuelve a la piscina',pool,
   'Water carries the newly made chlorine back through the return jets.',
   'El agua lleva el cloro recién producido a la piscina por las boquillas de retorno.'],
 ];
 return `<figure class="maintenance-figure salt-process"><ol role="list">${stages.map(([en,es,art,copy,translation],index)=>`<li>${art}<div><h3>${index+1}. ${escape(tr(lang,en,es))}</h3><p>${escape(tr(lang,copy,translation))}</p></div></li>`).join('')}</ol><figcaption>${escape(tr(lang,'Simplified view of the water path and the inside of the salt cell.','Vista simplificada del recorrido del agua y del interior de la célula salina.'))}</figcaption></figure>`;
}

export function saltControlIllustration({lang,escape}){
 const local=frame(escape(tr(lang,'Look on the outside face of the salt cell or the separate salt panel.','Mira la cara exterior de la célula o del panel salino independiente.')),
 `<g fill="none" stroke="#355b68" stroke-width="7" stroke-linejoin="round">
   <path d="M40 202h250" stroke="#90bdc7" stroke-width="25"/>
   <rect x="88" y="159" width="153" height="83" rx="24" fill="#d0e9ec"/>
   <rect x="118" y="172" width="92" height="51" rx="7" fill="#f6ffff"/>
   <rect x="300" y="48" width="192" height="190" rx="20" fill="#d0e9ec"/>
   <rect x="331" y="89" width="131" height="57" rx="6" fill="#f6ffff"/>
   <path d="M352 182h17m52 0h17m-8-8v17" stroke="#077f83"/>
   <path d="M137 197h53m165-80h84" stroke="#087b83" stroke-width="11" stroke-linecap="round"/>
   <path d="M144 197h24m195-80h38" stroke="#b9dfdf" stroke-width="5" stroke-linecap="round"/>
   <path d="M263 93L209 166m46-12-46 12 1-44" stroke="#077f83" stroke-width="4"/>
 </g>`);
 const automation=frame(escape(tr(lang,'Look on the pool automation screen or the manufacturer’s app under the pool’s chlorinator setting.','Mira la pantalla de automatización o la app del fabricante en el ajuste de cloración de la piscina.')),
 `<g fill="none" stroke="#355b68" stroke-width="7" stroke-linejoin="round">
   <rect x="44" y="62" width="297" height="175" rx="15" fill="#d0e9ec"/>
   <rect x="67" y="85" width="250" height="127" rx="8" fill="#fff"/>
   <rect x="359" y="42" width="142" height="229" rx="19" fill="#d0e9ec"/>
   <rect x="372" y="69" width="116" height="167" rx="7" fill="#fff"/>
   <path d="M86 110h213m87-14h88" stroke-width="5"/>
   <rect x="86" y="138" width="212" height="52" rx="8" fill="#a2e0df" stroke="#077f83" stroke-width="4"/>
   <rect x="384" y="128" width="91" height="48" rx="8" fill="#a2e0df" stroke="#077f83" stroke-width="4"/>
   <path d="M110 164h161m131-12h56" stroke="#077f83" stroke-width="5"/>
   <circle cx="211" cy="164" r="9" fill="#fff" stroke="#077f83" stroke-width="4"/>
   <circle cx="435" cy="152" r="7" fill="#fff" stroke="#077f83" stroke-width="4"/>
 </g>`);
 const panels=[
  [tr(lang,'On the salt system','En el sistema salino'),local,tr(lang,'Look for Output, Chlorinator % or + / − on the cell or its salt panel. For example, the display might read 45%.','Busca Output, Chlorinator %, Producción o + / − en la célula o el panel. Por ejemplo, la pantalla puede indicar 45 %.')],
  [tr(lang,'On pool automation','En la automatización'),automation,tr(lang,'Check the pool controller or manufacturer’s app for the pool’s Chlorinator or Salt System setting.','Busca el ajuste Clorador o Sistema salino de la piscina en el controlador o la app del fabricante.')],
 ];
 return `<figure class="maintenance-figure"><div class="maintenance-comparison">${panels.map(([title,art,copy])=>`<section><h3>${escape(title)}</h3>${art}<p>${escape(copy)}</p></section>`).join('')}</div></figure>`;
}
