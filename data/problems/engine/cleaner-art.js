// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
export function cleanerTypesIllustration({lang='en',escape}){
 const es=lang!=='en',labels=es?['Robot','Aspiración','Presión']:['Robot','Suction','Pressure'],notes=es?['Su propia alimentación','El agua va hacia el filtro','El agua llega al aparato']:['Its own power','Water goes toward filter','Water is pushed to cleaner'];
 return `<figure class="filter-illustration"><svg viewBox="0 0 690 250" role="img" aria-label="${escape(es?'Tres tipos de limpiafondos: robot, aspiración y presión. Esquemas, no instrucciones de conexión.':'Three cleaner types: robot, suction and pressure. Schematics, not connection instructions.')}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cleaner-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" fill="#087e85"/></marker></defs>${labels.map((label,i)=>`<g transform="translate(${i*230},0)"><rect x="6" y="6" width="218" height="238" rx="16" fill="#f0f7f7"/><text x="115" y="36" text-anchor="middle" fill="#193a46" font-family="system-ui" font-size="22" font-weight="700">${label}</text><path d="M22 80H208V186H22Z" fill="#d1edf0"/><path d="M22 93Q62 84 103 93T208 93" fill="none" stroke="#57b8ca" stroke-width="3"/>${i===0?'<rect x="55" y="129" width="112" height="43" rx="13" fill="white" stroke="#22505c" stroke-width="3"/><rect x="80" y="116" width="64" height="20" rx="7" fill="#57b8ca" stroke="#22505c" stroke-width="3"/><circle cx="76" cy="173" r="12" fill="#087e85"/><circle cx="149" cy="173" r="12" fill="#087e85"/><path d="M143 118Q184 105 174 77T191 56" stroke="#22505c" stroke-width="3" fill="none"/><rect x="176" y="47" width="30" height="20" rx="4" fill="white" stroke="#22505c" stroke-width="2"/>':i===1?'<ellipse cx="102" cy="169" rx="48" ry="12" fill="white" stroke="#22505c" stroke-width="3"/><path d="M90 161V130H113V161" fill="#57b8ca" stroke="#22505c" stroke-width="3"/><path d="M101 128Q104 88 61 91T29 62" stroke="#8abfc6" stroke-width="13" fill="none"/><path d="M88 108Q67 95 45 90" stroke="#087e85" stroke-width="3" fill="none" marker-end="url(#cleaner-arrow)"/>':'<rect x="56" y="142" width="111" height="31" rx="10" fill="white" stroke="#22505c" stroke-width="3"/><circle cx="77" cy="174" r="11" fill="#087e85"/><circle cx="148" cy="174" r="11" fill="#087e85"/><path d="M85 141L78 103H139L133 141Z" fill="#cae5c5" stroke="#22505c" stroke-width="3"/><path d="M167 151Q193 130 196 102T208 74" fill="none" stroke="#8abfc6" stroke-width="10"/><path d="M194 109Q191 130 175 142" fill="none" stroke="#087e85" stroke-width="3" marker-end="url(#cleaner-arrow)"/>'}<text x="115" y="217" text-anchor="middle" fill="#22505c" font-family="system-ui" font-size="14">${notes[i]}</text></g>`).join('')}</svg><figcaption>${escape(es?'Un robot sin cable usa batería. No desconectes mangueras para identificar el tipo.':'A cordless robot uses a battery. Do not disconnect hoses to identify the type.')}</figcaption></figure>`;
}

// A schematic pool supports spot selection. The existing radio list also
// provides every option, including loose debris and unknown locations.
export function cleanerObstacleSketch({lang,escape}){
 const en=lang==='en';
 const markers=[
  ['steps',en?'Steps':'Escalones'],
  ['ladder',en?'Ladder':'Escalera'],
  ['corner',en?'Corner':'Esquina'],
  ['drain',en?'Drain cover':'Tapa del desagüe'],
 ];
 const shapes=[
  'M27 38h30v13H27m0 3h43v13H27m0 3h55v13H27',
  'M180 30v42m22-42v42m-22-13h22m-22-10h22m-22-10h22',
  'M277 102v26h-30',
  'M186 108a12 12 0 1 0 24 0a12 12 0 1 0-24 0m5 0h14m-13-5h12m-12 10h12',
 ];
 return `<div class="cleaner-obstacle-sketch">
  <svg viewBox="0 0 310 150" aria-hidden="true" focusable="false">
   <rect x="10" y="10" width="290" height="130" rx="13" fill="#f7eee0"/>
   <rect x="24" y="22" width="262" height="108" rx="9" fill="#cce9eb" stroke="#59868d" stroke-width="2"/>
   <path d="M90 75q10-5 20 0t20 0m91 18q10-5 20 0t20 0" fill="none" stroke="#8abfc6" stroke-width="2"/>
   ${shapes.map(d=>`<path d="${d}" fill="none" stroke="#34656c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
  </svg>
  ${markers.map(([value,label])=>`<button type="button" class="cleaner-obstacle-marker" data-action="cleaner-obstacle" data-value="${value}">${escape(label)}</button>`).join('')}
 </div>`;
}
