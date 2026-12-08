// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Geometry stays independent of language. The card renderer lays out the labels below each picture.
const ink='#214b55', blue='#d4e6e7', teal='#087b83', light='#a7d2d4', paper='#f9fcfc';
const amber='#dcb575', ochre='#80603f';
const panel=(en,es,art)=>({label:[en,es],art});
const picture=(en,es,photo)=>({label:[en,es],photo});
const drawing=body=>`<g fill="none" stroke="${ink}" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
const shift=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const scaled=(x,y,factor,body)=>`<g transform="translate(${x} ${y}) scale(${factor})">${body}</g>`;
const rect=(x,y,w,h,fill='none',r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const path=(d,fill='none')=>`<path d="${d}" fill="${fill}"/>`;
const circle=(x,y,r,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const mark=(x,y)=>path(`M${x-7} ${y}l5 5 10-10`);
const arrow=(x,y,w=26)=>path(`M${x} ${y}h${w}m-6-5 6 5-6 5`);
const drop=(x,y,fill=light)=>shift(x,y,path('M0-17C-5-7-10-1-10 5a10 10 0 0 0 20 0C10-1 5-7 0-17Z',fill));
const vial=(x,y,fill=light)=>shift(x,y,[
  rect(0,0,34,8,paper,2), path('M3 8v47a14 14 0 0 0 28 0V8',paper),
  path('M3 30q7-3 14 0t14 0v25a14 14 0 0 1 -28 0Z',fill), path('M24 19h7m-7 11h7m-7 11h7'),
].join(''));
const bottle=(x,y,selectedRow=1)=>shift(x,y,[
  rect(26,0,24,13,teal,2), path('M28 13v6L13 27Q7 30 7 38v45q0 8 8 8h46q8 0 8-8V38q0-8-6-11l-15-8v-6',blue),
  rect(12,35,52,46,paper,3), rect(15,42+selectedRow*10,46,9,selectedRow===2?amber:light,2),
  path('M23 46h29m-29 10h21m-21 10h29m-29 8h15'),
].join(''));
const report=(x,y,selectedRow=1)=>shift(x,y,[
  rect(0,0,86,86,paper,7), rect(10,17+selectedRow*14,66,13,light,3),
  path('M12 12h25m-21 12h28m-28 14h22m-22 14h27m-27 14h19m29-42h9m-9 14h9m-9 14h9m-9 14h9'),
].join(''));
const magnifier=(x,y)=>shift(x,y,circle(0,0,16,'#ffffff')+path('M12 12l14 14m-33-27h10'));
const clock=(x,y)=>shift(x,y,circle(0,0,24,paper)+path('M0-17v17l10 8m-10 9v2m-18-19h2m32 0h2'));
const sun=(x,y)=>shift(x,y,circle(0,0,11,amber)+path('M0-23v6m0 34v6m-23-23h6m34 0h6m-39-16 4 4m24 24 4 4m0-32-4 4m-24 24-4 4'));
const moon=(x,y)=>shift(x,y,path('M8-21a22 22 0 1 0 14 31A20 20 0 0 1 8-21Z',blue)+path('M18-22v12m-6-6h12'));
const monitor=(x,y,alert=false)=>shift(x,y,rect(0,0,88,70,paper,10)+rect(9,10,70,30,alert?amber:blue,4)+path('M18 23h24m-24 9h15m18-9h15')+(alert?path('M63 20v10m0 4v1'):circle(67,52,5,teal))+circle(17,53,4)+circle(32,53,4));
const pool=(x,y,residue=false)=>shift(x,y,path('M-8 0h94M0 0l9 46h61L78 0',blue)+path('M4 14q9-4 17 0t17 0t17 0t18 0')+(residue?path('M10 44l9-7 7 5 11-5 12 5 12-7 9 6-1 5Z',amber):''));
const strip=(x,y)=>shift(x,y,rect(0,0,14,83,paper,4)+rect(2,8,10,8,light,1)+rect(2,22,10,8,amber,1)+rect(2,36,10,8,blue,1));
const faucet=(x,y)=>shift(x,y,path('M0 6h24m-12-6v24m-9-3h27q18 0 18 18v5H35v-5q0-7-8-7H3Z',blue)+path('M38 49v6m8-6v10'));
const tickRange=(x,y,focus)=>shift(x,y,path('M0 20h144')+rect(27,12,90,16,light,6)+path('M0 24v8m36-5v5m36-5v5m36-5v5m36-8v8')+circle(focus,20,7,focus>117?amber:teal));
const testReport=drawing(report(75,20)+magnifier(148,73));
const compareReport=drawing(report(38,21,0)+arrow(139,63)+vial(173,34));
const logProduct=drawing(bottle(47,19)+report(132,21,2));
const labelZoom=(row)=>drawing(bottle(70,18,row)+path('M136 54h25l12-10')+magnifier(186,39));
const rangeArt=(focus)=>drawing(tickRange(48,56,focus)+drop(120,33));
const poolScale=drawing(pool(42,32,true)+circle(154,72,22,paper)+path('M171 87l16 16m-46-31 8-5 6 5 8-5'));
const sunPool=drawing(sun(75,36)+pool(81,66)+path('M121 52q18-9 39 0v12q-5 11-19 18-14-7-20-18Z',light)+mark(141,63));
const chlorineParts=drawing(rect(43,45,66,39,light)+rect(108,45,84,39,blue)+path('M108 45v39M43 94v9h149v-9M43 34v-9h65v9')+circle(75,63,6,teal)+circle(148,64,6,amber)+path('M162 62h12'));
const hardnessReport=drawing(vial(51,37)+report(109,15,2)+circle(49,100,3,amber)+circle(42,93,2,amber)+path('M91 64h13'));
const testAndTarget=drawing(report(37,19,1)+scaled(133,54,.57,tickRange(0,0,62))+mark(177,39));
const waterBalance=drawing(vial(37,34,light)+vial(89,34,amber)+vial(141,34,blue)+strip(196,29));
const chlorineReport=drawing(vial(45,35)+report(108,19,1)+path('M85 63h18'));
const outsideRange=drawing(tickRange(42,57,139)+path('M188 77h16m-5-5 5 5-5 5')+drop(120,34));
const highTest=drawing(vial(73,29,paper)+path('M123 65h18m-9-9v18')+rect(152,35,46,46,amber,10)+path('M175 46v15m0 7v3'));
const phChart=drawing(vial(50,26,amber)+rect(112,26,74,72,paper)+rect(122,45,12,15,light,1)+rect(140,45,12,15,amber,1)+rect(158,45,12,15,blue,1)+path('M121 70h54m-54 10h35')+rect(138,41,16,23,'none',3));
const phConcept=drawing(drop(120,29,light)+path('M48 78h144')+circle(57,78,8,amber)+circle(120,78,8,blue)+circle(183,78,8,light)+path('M57 94v8m63-8v8m63-8v8'));
const blackDot=drawing(path('M94 31v58a25 9 0 0 0 50 0V31',blue)+path('M116 21q-31 0-31 10 0 11 34 11t34-11q0-10-31-10Z',paper)+path('M99 30q0-5 20-5t20 5-20 6-20-6Z',blue)+circle(119,31,3,ink)+path('M135 51h9m-9 11h9m-9 11h9')+path('M66 56q8-9 21-11m-9-4 9 4-6 7'));
const blackDotClouded=drawing(path('M94 31v58a25 9 0 0 0 50 0V31',blue)+path('M116 21q-31 0-31 10 0 11 34 11t34-11q0-10-31-10Z',paper)+path('M99 30q0-5 20-5t20 5-20 6-20-6Z',blue)+path('M135 51h9m-9 11h9m-9 11h9')+path('M66 56q8-9 21-11m-9-4 9 4-6 7'));
const pRatio=drawing(vial(66,31)+report(121,19,0)+path('M102 58h13'));
const process=(segments)=>drawing(path('M35 74h170')+segments.map(([x,filled])=>circle(x,74,10,filled?teal:paper)).join('')+clock(120,35));
const pumpTimeline=drawing(path('M38 79h164')+rect(46,73,73,12,light,3)+rect(121,73,73,12,paper,3)+path('M46 90v9m73-9v9m75-9v9')+monitor(79,13));
const metalSuspension=drawing(pool(67,44)+circle(103,69,4,amber)+circle(129,73,4,amber)+circle(115,82,4,amber)+path('M93 66a13 9 0 0 1 21 5m2 0a15 11 0 0 1 25 7m-33 6a13 7 0 0 0 22 0'));
const rinseLabel=drawing(bottle(43,17,2)+report(120,22,2)+mark(172,102));
const pairedMeasurements=drawing(vial(48,31)+vial(154,31,blue)+path('M89 53h55m-55 21h55'));

export const chemistryCardArt={
  'water-balance':[
    panel('Read pH, alkalinity, calcium and stabilizer separately','Lee por separado el pH, la alcalinidad, el calcio y el estabilizante',waterBalance),
  ],
  'balance-targets':[
    panel('Match your result to your pool’s own range','Compara el resultado con el rango de tu piscina',testAndTarget),
  ],
  'balance-measurements':[
    panel('Check the kit and test range','Comprueba el kit y su rango',compareReport),
    panel('Wait for the product to mix before retesting','Deja que el producto se mezcle antes de volver a medir',process([[56,true],[120,false],[184,false]])),
  ],
  alkalinity:[
    panel('pH and total alkalinity have separate readings','El pH y la alcalinidad total se miden por separado',pairedMeasurements),
  ],
  'calcium-hardness':[
    panel('Calcium hardness is a calcium test','La dureza cálcica mide el calcio',hardnessReport),
  ],
  'stabilizer-care':[
    panel('Stabilizer helps protect chlorine from sunlight','El estabilizante ayuda a proteger el cloro del sol',sunPool),
    panel('Test CYA before choosing whether to add it','Mide el CYA antes de decidir si debes añadirlo',compareReport),
  ],
  'combined-chlorine':[
    panel('Total chlorine minus free chlorine equals combined chlorine','Cloro total menos cloro libre equivale a cloro combinado',chlorineParts),
  ],
  'chlorine-demand':[
    panel('Compare tests and note what changed between them','Compara los análisis y anota qué cambió entre ellos',drawing(sun(53,34)+vial(65,48,light)+vial(140,48,blue)+scaled(177,71,.62,pool(0,0)))),
  ],
  'test-range':[
    panel('Inside this kit’s measuring range','Dentro del rango de medida de este kit',rangeArt(72)),
    panel('At or beyond the end of the scale','En el extremo de la escala o fuera de ella',outsideRange),
  ],
  'product-dose':[
    panel('Keep the exact label and a record of what went in','Guarda la etiqueta exacta y anota qué añadiste',logProduct),
  ],
  scale:[
    panel('Scale can look like crust attached to a surface','La cal puede parecer una costra adherida a la superficie',poolScale),
  ],
  'water-tests':[
    panel('Record the name and result of each test','Anota el nombre y el resultado de cada prueba',drawing(vial(47,33)+strip(92,26)+report(126,19,0))),
  ],
  'chlorine-target':[
    panel('Check free chlorine and whether your pool uses stabilizer','Comprueba el cloro libre y si tu piscina usa estabilizante',chlorineReport),
  ],
  'shock-choice':[
    panel('Match the active ingredient and algae directions','Comprueba el ingrediente activo y las instrucciones contra algas',labelZoom(2)),
  ],
  'cya-low':[
    panel('Check that the test can measure the level required by your treatment','Comprueba que la prueba pueda medir el nivel que exige el tratamiento',compareReport),
  ],
  ph:[
    panel('pH measures how acidic or basic the water is','El pH mide lo ácida o básica que es el agua',phConcept),
  ],
  chlorine:[
    panel('Free chlorine is one part of total chlorine','El cloro libre es una parte del cloro total',chlorineParts),
  ],
  'metal-stain':[
    panel('A stain preventer helps keep metals dissolved in the water','Un preventivo de manchas ayuda a mantener los metales disueltos en el agua',metalSuspension),
  ],
  'phosphate-test-reading':[
    panel('On the report, check PO₄ or P and the unit','En el informe, comprueba si dice PO₄ o P y mira la unidad',pRatio),
  ],
  'phosphate-remover-label':[
    panel('Find the filter directions and when to retest','Busca las indicaciones para el filtro y cuándo volver a medir',rinseLabel),
  ],
  'chemical-label':[
    panel('Find the exact active ingredient and its strength','Busca el ingrediente activo exacto y su concentración',labelZoom(1)),
  ],
  'test-range-example':[
    panel('A result outside the kit’s limits shows only how it compares to those limits','Un resultado fuera del rango solo indica si está por encima o por debajo del límite',outsideRange),
  ],
  'ph-test-number':[
    panel('Use the pH row or color scale from your own kit','Usa la fila o la escala de color de pH de tu propio kit',phChart),
  ],
  'fill-water-test':[
    panel('Sample the water from the tap or hose you use','Toma una muestra del grifo o la manguera que utilizas',drawing(faucet(57,23)+vial(125,44))),
    panel('Take a separate sample from the pool','Toma por separado una muestra de la piscina',drawing(pool(55,50)+vial(153,36))),
  ],
  'water-exchange-plan':[
    panel('Measure the pool water','Mide el agua de la piscina',drawing(pool(55,50)+vial(153,36))),
    panel('Measure the water that will replace it','Mide el agua que la reemplazará',drawing(faucet(57,23)+vial(125,44))),
  ],
  'stabilizer-test':[
    panel('From above, the black dot is visible','Visto desde arriba, se ve el punto negro',blackDot),
    panel('Read the mark when the dot disappears, as your kit directs','Lee la marca cuando desaparezca el punto, según las instrucciones del kit',blackDotClouded),
  ],
  'overnight-chlorine':[
    panel('At dusk, record time and free chlorine','Al anochecer, anota la hora y el cloro libre',drawing(moon(63,38)+vial(104,36)+clock(169,59))),
    panel('At dawn, use the same test and record the new result','Al amanecer, usa la misma prueba y anota el resultado nuevo',drawing(sun(63,38)+vial(104,36)+clock(169,59))),
  ],
  'chlorine-false-low':[
    panel('Very high chlorine can make some samples look pale','Un nivel muy alto de cloro puede aclarar la muestra en algunas pruebas',highTest),
    picture('Check with a suitable test for higher levels','Comprueba el nivel con una prueba adecuada para valores altos','/troubleshooting-art/chlorine-drops-outside.svg'),
  ],
  'salt-alert-reading':[
    panel('Copy the exact alert from the display','Copia el aviso exacto de la pantalla',drawing(monitor(57,28,true)+magnifier(155,72))),
    panel('Find the model on the outside label','Busca el modelo en la etiqueta exterior',drawing(monitor(49,24)+rect(92,83,42,15,light)+magnifier(158,90))),
  ],
  'salt-output-percent':[
    panel('On many models, the setting changes the active part of each cycle','En muchos modelos, el ajuste cambia el tramo activo de cada ciclo',pumpTimeline),
  ],
  'water-scale-risk':[
    panel('Use the scale alert to check pH, alkalinity and calcium hardness','Usa el aviso de cal para revisar pH, alcalinidad y dureza cálcica',testReport),
  ],
  'water-label-ingredients':[
    panel('Look for the active ingredient box on the exact product','Busca el recuadro de ingrediente activo del producto exacto',labelZoom(0)),
  ],
};
