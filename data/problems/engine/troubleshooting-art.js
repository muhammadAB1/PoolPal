// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const artPath=name=>'./troubleshooting-art/'+name+'.svg';
const choice=name=>({src:artPath(name),width:320,height:216,visual:true});
const choices=(mapping)=>Object.fromEntries(Object.entries(mapping).map(([key,name])=>[key,choice(name)]));
const chemicalContactChoices=choices({
  mixed:'chemical-contact-mixed',extra:'chemical-contact-extra',unknown:'chemical-contact-unknown',none:'chemical-contact-correct',
});

export const troubleshootingChoices={
  chemContact:chemicalContactChoices,
  balContact:chemicalContactChoices,
  ffSource:choices({
    ordinary:'surface-source-ordinary',product:'surface-source-product',soap:'surface-source-soap',
    fuel:'surface-source-fuel',runoff:'surface-source-runoff',fire:'surface-source-fire',unknown:'surface-source-unknown',
  }),
  reactionSigns:choices({
    none:'chemical-reaction-water',active:'chemical-reaction-container',exposure:'chemical-reaction-exposure',
  }),
  chemMethod:choices({color:'test-method-color',count:'test-method-count',strip:'test-method-strip',digital:'test-method-digital',store:'test-method-store'}),
  chemChlorineResult:choices({within:'chlorine-chart-mid',lowest:'chlorine-chart-low',outside:'chlorine-chart-high',unreadable:'chlorine-chart-unreadable',unknown:'chlorine-chart-unknown'}),
  chemDropResult:choices({
    within:'chlorine-drops-within',lowest:'chlorine-drops-lowest',outside:'chlorine-drops-outside',
    unreadable:'chlorine-drops-unreadable',unknown:'chlorine-drops-unknown',
  }),
  chemNumericResult:choices({
    within:'chlorine-numeric-within',lowest:'chlorine-numeric-lowest',outside:'chlorine-numeric-outside',
    unreadable:'chlorine-numeric-unreadable',unknown:'chlorine-numeric-unknown',
  }),
  clSafety:choices({
    safe:'cleaner-safe',electrical:'cleaner-electrical',battery:'cleaner-battery-hazard',
    drain:'cleaner-drain-hazard',tank:'filter-hazard',unknown:'cleaner-inspection-unknown',
  }),
  clPower:choices({
    off:'cleaner-control-pause',low:'cleaner-control-battery',alert:'cleaner-control-alert',
    dead:'cleaner-control-offline',ready:'cleaner-control-unresolved',unknown:'cleaner-control-unknown',
  }),
  clCatch:choices({
    full:'cleaner-debris-full',damaged:'cleaner-debris-damaged',clean:'cleaner-debris-clean',unknown:'cleaner-debris-unknown',
  }),
  lossLevel:choices({normal:'skimmer-level-normal',low:'skimmer-level-low'}),
  lossHighSource:choices({direct:'pool-source-direct',outside:'pool-source-runoff',unknown:'pool-source-unknown'}),
  lossSafety:choices({
    safe:'equipment-area-dry',electrical:'equipment-area-electrical',tank:'filter-hazard',
    urgent:'equipment-area-erosion',unknown:'equipment-area-unknown',
  }),
};
export const poolOverflowArt=choice('pool-overflow');

export const troubleshootingImage=(name,alt='')=>`<img src="${artPath(name)}" width="320" height="216" alt="${alt}" decoding="async">`;

const saltArtwork={
  warning:[['System warning','Aviso del sistema'],['Separate salt test','Prueba de sal independiente']],
  compare:[['Separate salt test','Prueba de sal independiente'],['Model manual','Manual del modelo'],['System display','Pantalla del sistema']],
};
export function saltComparisonArt(key,{lang,escape}){
  const labels=saltArtwork[key];
  return `<figure class="salt-comparison-art">${troubleshootingImage('salt-'+key)}
    <figcaption>${labels.map(([en,es])=>`<span>${escape(lang==='en'?en:es)}</span>`).join('')}</figcaption>
  </figure>`;
}
