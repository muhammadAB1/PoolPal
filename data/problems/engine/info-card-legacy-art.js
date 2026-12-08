// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const ink='#214b55', teal='#087b83', water='#a9dbe3', mist='#d4e6e7', sand='#ebdfc8', amber='#92572d', paper='#fff';
const group=(content,stroke=ink)=>`<g fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${content}</g>`;
const run=(d,color=teal)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="4"/>`;
const panel=(en,es,art,note)=>({label:[en,es],art,...(note?{note}:{})});

const pump=`
  <path d="M38 71H13m103 0h20V45h39m-123 65h112" stroke-width="9"/>
  <rect x="34" y="63" width="59" height="37" rx="10" fill="${mist}"/>
  <ellipse cx="63" cy="64" rx="28" ry="8" fill="${water}"/>
  <path d="M94 92c-12-19-3-35 11-37h30c20 0 24 36 6 43H105Z" fill="${mist}"/>
  <rect x="140" y="67" width="47" height="25" rx="8" fill="${mist}"/>
  <path d="M149 72v15m9-15v15m9-15v15m9-15v15" stroke="#6e949a" stroke-width="2"/>
`;
const tank=`
  <path d="M72 77V72a48 39 0 0 1 96 0v5z" fill="${mist}"/>
  <path d="M73 79h94v24c-7 17-86 17-94 0z" fill="${mist}"/>
  <path d="M68 77h104" stroke-width="8"/>
  <rect x="118" y="73" width="17" height="9" rx="2" fill="${ink}"/>
  <path d="M87 116v4h66v-4"/>
`;
const tag=(x,y)=>`<rect x="${x}" y="${y}" width="29" height="17" rx="3" fill="${paper}" stroke="${teal}" stroke-width="3"/><path d="M${x+6} ${y+6}h17m-17 5h12" stroke="${teal}" stroke-width="1.6"/>`;
const phone=`<rect x="38" y="14" width="64" height="99" rx="10" fill="${paper}"/><path d="M58 24h25m-21 79h16"/><rect x="46" y="35" width="48" height="59" rx="5" fill="${mist}"/>`;
const control=`<rect x="92" y="37" width="95" height="58" rx="10" fill="${paper}"/><rect x="102" y="47" width="74" height="24" rx="4" fill="${mist}"/><circle cx="110" cy="83" r="2.8" fill="${teal}"/><path d="M122 83h36"/>`;
const skimmer=group(`
  <path d="M32 52h176v57H32z" fill="${water}"/><path d="M32 56h176" stroke="${teal}"/>
  <rect x="78" y="42" width="84" height="42" rx="5" fill="${paper}"/>
  <rect x="86" y="50" width="68" height="26" rx="3" fill="#709fa8"/>
  <path d="m45 59 10 2 4-5q-2-6-12-4zm135-1 6 4 8-5q-2-5-9-4z" fill="#779463" stroke="none"/>
`);
const outlet=group(`
  <path d="M36 31h50v79H36z" fill="${sand}"/><path d="M86 49h118v61H86z" fill="${water}" stroke="none"/>
  <path d="M85 49h122m-104 8q10-5 20 0t20 0t20 0t20 0" stroke="${teal}" stroke-width="2"/>
  <ellipse cx="83" cy="77" rx="13" ry="17" fill="${paper}"/>
  <ellipse cx="87" cy="77" rx="7" ry="10" fill="#79aeb7"/>
  ${run('M94 75q34-12 67-6m-8-5 8 5-9 5m-55 11q26 10 55 8m-7-5 7 5-7 5')}
`);
const cover=group(`
  <path d="M48 45h144v55H48z" fill="${water}"/>
  <rect x="76" y="52" width="88" height="38" rx="9" fill="${paper}"/>
  <path d="M90 58v26m12-26v26m12-26v26m12-26v26m12-26v26m12-26v26"/>
`);
const fence=group(`
  <path d="M35 104V33m30 71V33m31 71V33m32 71V33m30 71V33m47 71V33M35 52h170M35 90h170"/>
  <rect x="89" y="43" width="75" height="53" rx="3" fill="${mist}"/>
  <path d="M104 48v42m14-42v42m14-42v42m14-42v42" stroke="#709ba2"/>
  <circle cx="157" cy="61" r="6" fill="${sand}"/>
`);
const coveredPool=group(`
  <rect x="36" y="36" width="168" height="65" rx="10" fill="${sand}"/>
  <rect x="45" y="45" width="150" height="47" rx="6" fill="#91bdc3"/>
  <path d="M53 48V36m64 12V36m70 12V36M53 90v11m64-11v11m70-11v11M87 48h63m-79 15h98m-98 15h98" stroke="#618c94" stroke-width="2.5"/>
`);
const alarm=group(`
  <rect x="71" y="28" width="62" height="72" rx="7" fill="${paper}"/>
  <circle cx="94" cy="54" r="11" fill="${mist}"/><path d="M85 75h24m-24 9h17"/>
  <rect x="122" y="43" width="19" height="28" rx="3" fill="${mist}"/>
  <rect x="147" y="43" width="12" height="28" rx="3" fill="${mist}"/>
  <path d="m172 48 13-7m-11 15h15m-17 9 13 7" stroke="${amber}"/>
`);
const cleanRobot=group(`
  <path d="M41 49h157v43H41z" fill="${water}"/><path d="M41 56q20-7 40 0t40 0t40 0t37 0" stroke="#5499a5"/>
  <rect x="82" y="80" width="78" height="21" rx="8" fill="${paper}"/><rect x="101" y="72" width="35" height="11" rx="4" fill="${mist}"/>
  <circle cx="95" cy="100" r="6" fill="${teal}"/><circle cx="148" cy="100" r="6" fill="${teal}"/>
  <path d="M126 71q32-8 36-37t26-13" stroke="${ink}" stroke-width="2.5"/>
  <rect x="184" y="15" width="26" height="15" rx="3" fill="${paper}"/>
`);
const cleanSuction=group(`
  <path d="M42 44h150v52H42z" fill="${water}"/>
  <ellipse cx="125" cy="92" rx="39" ry="9" fill="${paper}"/>
  <path d="M118 85V68h15v17" fill="${mist}"/>
  <path d="M124 68C128 45 91 54 62 32" stroke="#7ca8ac" stroke-width="10"/>
  ${run('M113 51q-25-1-43-14m6 8-6-8 10 1')}
`);
const cleanPressure=group(`
  <path d="M42 44h150v52H42z" fill="${water}"/>
  <rect x="75" y="80" width="79" height="18" rx="7" fill="${paper}"/>
  <circle cx="91" cy="99" r="6" fill="${teal}"/><circle cx="143" cy="99" r="6" fill="${teal}"/>
  <path d="m89 81-6-22h42l-5 22z" fill="#c6ddc1"/>
  <path d="M155 87q30-18 32-40" stroke="#7ca8ac" stroke-width="8"/>
  ${run('M181 57q-9 18-22 23m6-10-6 10 11-1')}
`);
const bucketTest=(pool)=>group(`
  <path d="M42 52h156v56H42z" fill="#ecf4f4" stroke="none"/>
  ${pool?`<rect x="48" y="40" width="144" height="68" rx="8" fill="${paper}"/><path d="M50 76h140v30H50z" fill="${water}" stroke="none"/><path d="M50 77h140" stroke="${teal}"/>`:`<path d="M76 44h88l-12 62H88z" fill="${paper}"/><path d="m81 63 10 41h58l10-41z" fill="${water}" stroke="none"/><path d="M80 41q40-36 80 0" stroke="#63858b"/><path d="M82 63h76" stroke="${teal}"/>`}
  <path d="M${pool?50:77} ${pool?55:56}h${pool?140:86}" stroke="${amber}" stroke-dasharray="5 4"/>
  ${run(pool?'M172 57v17m-5-5 5 5 5-5':'M143 55v6',amber)}
`);
const pressureValve=group(tank+`
  <circle cx="91" cy="34" r="17" fill="${paper}"/>
  <path d="M91 51v9"/><path d="M80 37l3-1m0-10 2 3m6-6v3m8 0-2 3m5 8-3-1" stroke="#6e949a" stroke-width="1.6"/><path d="M91 34l-8 3" stroke="${teal}"/><circle cx="91" cy="34" r="1.8" fill="${teal}" stroke="none"/>
  <path d="M137 52V30h19m-26-9h16v7h-16z" fill="${teal}"/>
  <path d="M129 24H114m49 7h17" stroke="#789aa2" stroke-dasharray="3 4"/>
`);
const backwash=(approved)=>group(
  approved?`
    <path d="M57 83V71c0-19 13-33 28-33s28 14 28 33v12z" fill="${mist}"/>
    <path d="M55 83h61m-32-46V29h18"/>
    <path d="M101 30h15q34 0 38 14l2 14" stroke="#7ba6b1" stroke-width="8"/>
    ${run('M155 62v10m0 5v5')}
    <path d="M133 81h48l-4 20h-40z" fill="${water}"/>
    <path d="m190 80 6 6 12-14" stroke="${teal}" stroke-width="5"/>
  `:`
    <path d="M30 62h178v15H30Z" fill="${sand}"/>
    <path d="M30 79h178v22H30Z" fill="#91b0b6"/>
    <rect x="83" y="77" width="73" height="19" rx="3" fill="${paper}"/>
    <path d="M90 82h59m-59 8h59m-48-11v16m14-16v16m14-16v16m14-16v16"/>
    <path d="m102 32 25 25m0-25-25 25" stroke="${amber}" stroke-width="7"/>
  `
);
export const legacyCardArt={
  'access-layers':[
    panel('Gate and fence','Puerta y valla',fence),
    panel('Identified cover','Cubierta identificada',coveredPool),
    panel('Alarm','Alarma',alarm),
  ],
  'pool-fittings':[
    panel('Skimmer','Skimmer',skimmer),
    panel('Return jet','Boquilla de retorno',outlet),
    panel('Suction cover','Tapa de aspiración',cover),
  ],
  'control-connection':[
    panel('Phone app','App del teléfono',group(`<g transform="translate(49 0)">${phone}<path d="M54 62q16-16 32 0m-25 5q9-9 18 0m-5 8h-1" stroke="${teal}"/></g>`)),
    panel('Connection','Conexión',group(`<circle cx="61" cy="64" r="6" fill="${teal}"/><circle cx="174" cy="64" r="6" fill="${teal}"/><path d="M69 64h34m33 0h30" stroke="${teal}" stroke-dasharray="5 5"/><path d="M108 52q0-9 11-9t11 9q0 5-9 8t-3 10m0 10h.2" stroke="${teal}" stroke-width="4"/>`)),
    panel('Local control','Mando local',group(`<g transform="translate(-19 0)">${control}</g>`)),
  ],
  'cleaner-types':[
    panel('Robot','Robot',cleanRobot,['Its own power','Su propia alimentación']),
    panel('Suction','Aspiración',cleanSuction,['Water goes toward the filter','El agua va hacia el filtro']),
    panel('Pressure','Presión',cleanPressure,['Water is pushed to the cleaner','El agua llega al limpiafondos']),
  ],
  'bucket-test':[
    panel('Bucket level','Nivel del cubo',bucketTest(false),['The dashed line is the starting level.','La línea discontinua marca el nivel inicial.']),
    panel('Pool level','Nivel de la piscina',bucketTest(true),['A bigger drop in the pool suggests possible water loss beyond evaporation.','Una bajada mayor en la piscina sugiere una pérdida aparte de la evaporación.']),
  ],
  'equipment-model':[
    panel('Pump model label','Etiqueta de la bomba',group(`<g transform="translate(14 3)">${pump}${tag(106,67)}${run('M128 18l-7 38m-4-7 4 7 7-7')}</g>`)),
    panel('Filter model label','Etiqueta del filtro',group(tank+tag(107,88)+run('M183 45l-39 42m11-3-11 3 3-11'))),
  ],
  'return-jet':[panel('Water flows back into the pool','El agua vuelve a la piscina',outlet)],
  'filter-air-relief':[
    panel('Pressure gauge and air valve','Manómetro y válvula de aire',pressureValve,['The gauge is the round dial on the left. The valve is the small handle on the right.','El manómetro es la esfera de la izquierda. La válvula es la palanca de la derecha.']),
  ],
  'backwash-discharge':[
    panel('Approved outlet','Salida autorizada',backwash(true)),
    panel('Storm drain','Desagüe pluvial',backwash(false),['Keep backwash out of storm drains.','No viertas el agua de contralavado en el alcantarillado pluvial.']),
  ],
};
