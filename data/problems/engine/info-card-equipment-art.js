// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Illustrations share one canvas. The card renderer supplies localized labels
// outside the drawing so words can wrap on mobile and at large text sizes.
const ink='#214b55', water='#d4e6e7', teal='#087b83', amber='#bd8650';
const sand='#f0dfc0', white='#fff', pale='#edf7f7', stone='#dbe3e4';

const rect=(x,y,w,h,fill=white,rx=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" />`;
const circle=(x,y,r,fill=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" />`;
const path=(d,fill='none',stroke=ink,extras='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" ${extras} />`;
const polygon=(points,fill=water)=>`<polygon points="${points}" fill="${fill}" />`;
const group=(x,y,content,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
const scene=(...pieces)=>`<g stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${pieces.join('')}</g>`;
const panel=(en,es,art,note)=>({label:[en,es],art:scene(art),...(note?{note}:{})});
const arrow=(x,y,direction='right',size=16)=>`<g transform="translate(${x} ${y}) rotate(${{right:0,down:90,left:180,up:270}[direction]})" stroke="${teal}"><path d="M0 0H${size}m-5 -4 5 4-5 4" fill="none"/></g>`;
const leader=(d)=>path(d,'none',teal,'stroke-dasharray="3 5"');
const drop=(x,y,scale=1)=>group(x,y,path('M0-11C-3-5-8-1-8 4a8 8 0 0 0 16 0C8-1 3-5 0-11Z',water,teal),scale);
const wave=(d)=>path(d,'none',teal);
const noteSheet=(x,y,mark='lines')=>group(x,y,rect(0,0,43,53,white,4)+
  (mark==='calendar'?path('M0 13H43M11 0V-5M32 0V-5M10 25H16M27 25H33M10 36H16M27 36H33'):
    path('M9 13H30M9 23H34M9 33H27M9 43H32')));
const timer=(x,y,mode='clock')=>group(x,y,circle(0,0,23,white)+
  path('M0-17v4M0 13v4M-17 0h4M13 0h4')+
  (mode==='pause'?path('M-4-8v16M4-8v16','none',teal):path('M0-9V0l8 6','none',teal)));
const warning=(x,y)=>group(x,y,polygon('0,-19 -22,18 22,18',sand)+path('M0-6V5M0 11v1','none',amber));
const tank=(x,y,size=1)=>group(x,y,path('M-21 24V-5q0-18 21-18T21-5v29Z',water)+
  rect(-24,-2,48,8,white,2)+path('M0-23v-9m-4 0h8'),size);
const pump=(x,y,size=1)=>group(x,y,rect(-28,9,64,9,stone,3)+rect(-20,-17,52,28,water,9)+
  circle(-17,-3,19,white)+circle(-17,-3,9,water)+path('M-37-4h-11m28-18v-12h25M10-12v16M17-12v16M24-11v15'),size);
const phone=(x,y,mode='plain')=>group(x,y,rect(-16,-28,32,56,white,6)+rect(-11,-20,22,33,water,2)+
  (mode==='warning'?path('M0-14v11m0 5v1','none',amber):path('M-6-7h12m-8 7h8','none',teal))+path('M-4 21h8'));
const returnJet=(x,y,bubbles=false)=>group(x,y,rect(-10,-28,20,56,stone,3)+circle(8,0,11,white)+
  circle(11,0,4,teal)+wave('M22-4q13-8 27-4M23 1q18 1 31 2M22 6q12 9 24 6')+
  (bubbles?circle(63,-7,4,white)+circle(75,-14,6,white)+circle(64,12,3,white):''));
const poolPlan=(x,y,w=165,h=72)=>rect(x-6,y-6,w+12,h+12,sand,10)+rect(x,y,w,h,water,8)+
  wave(`M${x+18} ${y+16}q10-4 20 0t20 0m${w-61} ${h-34}q-10 4-20 0t-20 0`);
const basin=()=>path('M25 49h29v51h134V49h29',stone)+path('M54 60h134v40H54Z',water)+wave('M61 60H181');
const robot=(x,y,size=1,mode='plain')=>group(x,y,
  rect(-28,3,56,19,ink,9)+circle(-16,12,5,white)+circle(15,12,5,white)+
  path('M-23 5v-10q2-13 19-13h13q15 0 15 14V5Z',water)+path('M-7-19q4-9 14-6l5 8')+
  (mode==='label'?rect(0,-10,17,10,white,2)+path('M3-6h10','none',teal):path('M-15-8l8 1M-15-2l8 1')),size);
const ladder=(x,y)=>group(x,y,path('M-16 47V-5q0-12 12-12h30M12 47V-5q0-12 12-12h11M-16 12h28M-16 24h28M-16 36h28')+
  path('M-16 18h28M-16 30h28M-16 42h28','none',teal));
const gate=(x,y,highlight)=>group(x,y,
  path('M0 0v66M100 0v66M4 8h92v47H4ZM21 10v43M38 10v43M55 10v43M72 10v43')+
  rect(-3,13,12,10,highlight==='hinge'?sand:water,2)+rect(-3,39,12,10,highlight==='hinge'?sand:water,2)+
  rect(84,22,21,12,highlight==='latch'?sand:water,2));
const grate=(x,y,damaged=false)=>group(x,y,rect(-40,-20,80,40,stone,11)+
  path('M-28-11v22m14-22v22M0-11v22m14-22v22m14-22v22','none',teal)+
  (damaged?path('M15-20l-9 12 7 7-11 9 6 12','none',amber,'stroke-width="4"'):''));
const sound=(x,y)=>group(x,y,path('M0 0q9 9 0 18m8-22q13 13 0 26','none',teal));
const rail=(x,y)=>group(x,y,path('M-14-17h39M-14 12h39M-6-17v29M9-17v29M25-17v29'));

function cover(type){
  const shapes=poolPlan(42,36,156,62);
  if(type==='solar'){
    const bumps=Array.from({length:3},(_,row)=>Array.from({length:8},(_,col)=>circle(55+col*18,50+row*15,4,white)).join('')).join('');
    return shapes+rect(47,41,146,49,'#91c7cc',7)+bumps;
  }
  return shapes+rect(47,42,146,50,water,6)+path('M78 43v48m42-48v48m42-48v48M47 67h145','none',teal)+
    [57,119,181].map(x=>circle(x,31,3,white)+circle(x,103,3,white)+path(`M${x} 35v11m0 45v9`,'none',amber)).join('');
}
function finish(type){
  const section=polygon('43,34 164,34 198,63 77,63',type==='pebble'?sand:water)+polygon('77,63 198,63 198,93 77,93',stone)+
    polygon('43,34 77,63 77,93 43,64',stone);
  if(type==='pebble')return section+[65,86,107,129,150,170].map((x,i)=>circle(x,i%2?50:43,3,i%2?amber:white)).join('')+
    path('M77 69h121M43 40l34 29','none',amber);
  if(type==='glass')return section+wave('M64 47l94-1M79 54h96')+path('M77 68h121M43 39l34 29','none',teal);
  return section+path('M48 34h116l34 29h-69q-16 0-14-11l-45 2Z','#91c7cc')+wave('M96 47h58');
}
function surface(detail){
  const base=rect(49,29,142,71,water,10)+path('M61 86h118','none',teal);
  if(detail==='buildup')return base+path('M72 67q-3-10 10-11 5-13 18-10 11-11 23-3 18-4 23 10 16 4 12 15Z',white)+[96,112,124].map((x,i)=>circle(x,55+i*3,2,stone)).join('');
  if(detail==='stain')return base+path('M80 64q-7-7 3-15 17-10 27-5 15-10 30 2 13 6 9 18-5 11-18 9-14 7-31-1-13 4-20-8Z','#cfb995','none');
  if(detail==='liner')return base+path('M62 58h86q19-2 26-16l5 16q-11 13-23 13H62Z','#a9cdd1',teal)+path('M63 58h94q11 0 21-5','none',white);
  return base+path('M75 38q12 9 36 6l14 20q-12 14-14 20l-14-15-14-4Z',sand)+
    path('M75 38q15 15 36 6l-4 15Z',white)+path('M146 39l-8 12 17 8-9 18','none',amber);
}
function poolEdge(detail){
  return path('M32 39h96v64H40V65h-8Z',stone)+path('M33 61h95v42H33Z',water)+wave('M31 61h95')+
    rect(126,39,22,66,white,2)+path('M126 54h22m-22 14h22m-22 14h22m-22 14h22')+
    rect(116,27,92,13,sand,3)+
    (detail==='tiles'?rect(126,53,22,16,'#98cbd0',2)+leader('M143 58l30-7')+circle(180,50,7,white):
      rect(131,27,41,13,'#d2ba93',3)+leader('M165 30l19 21')+circle(188,56,7,white));
}
function filterRoute(bypass){
  return pump(54,79,.7)+tank(124,68,.76)+
    path('M75 55h23v22h5m39 0h27V55h19','none',bypass?'#aabec3':teal)+
    path('M98 54V27h71v27','none',bypass?teal:'#aabec3',bypass?'':'stroke-dasharray="4 5"')+
    (bypass?arrow(122,27,'right',21):arrow(150,77,'right',16))+
    rect(187,46,31,36,water,6)+wave('M193 61q5-4 9 0t9 0');
}
function pressureGauge(x,y,reading){
  return group(x,y,circle(0,0,22,white)+path('M-16 8a18 18 0 0 1 32 0M-14 3l3 2m11-22v4m13-1l-2 4')+
    path(reading==='high'?'M0 3l11-10':reading==='low'?'M0 3l-10-10':'M0 3v-15','none',teal)+circle(0,3,2,teal));
}

export const equipmentCardArt={
  'cover-safety':[
    panel('Safety cover example','Ejemplo de cubierta de seguridad',cover('anchor'),['Check the maker’s records.','Consulta los documentos del fabricante.']),
    panel('Solar cover example','Ejemplo de cubierta solar',cover('solar'),['The bubbles help retain heat.','Las burbujas ayudan a conservar el calor.']),
  ],
  'access-alarms':[
    panel('Find the model','Localiza el modelo',group(74,42,rect(-18,-16,58,58,white)+circle(1,7,7,water)+rect(14,22,17,10,water)+sound(43,-1))+leader('M107 64l34-18')+noteSheet(147,24)),
    panel('Use its normal test','Usa su prueba normal',group(76,43,rect(-16,-18,59,63,white)+circle(4,8,8,water)+path('M17 27h14')+sound(48,2))+noteSheet(150,36)),
  ],
  'access-entry':[
    panel('Built-in steps and rail','Escalones y pasamanos fijos',basin()+group(52,60,path('M2 15h19v10h19v15',sand))+ladder(157,51)),
    panel('Loose rail or damaged step','Pasamanos suelto o escalón dañado',basin()+group(61,62,path('M-5 14h25v12h23v10',sand)+path('M20 12l-6 7 7 8-7 6','none',amber))+warning(152,44)),
  ],
  'surface-finish':[
    panel('Plaster or pebble','Mortero o árido visto',finish('pebble')),
    panel('Fiberglass','Fibra de vidrio',finish('glass')),
    panel('Vinyl liner','Lámina de vinilo',finish('liner')),
  ],
  'surface-marks':[
    panel('Material on the surface','Material sobre la superficie',surface('buildup')),
    panel('Color change in the finish','Cambio de color en el acabado',surface('stain')),
    panel('Peeling or a crack','Descascarillado o grieta',surface('damage')),
  ],
  'surface-repair':[
    panel('A tool can damage the finish','Una herramienta puede dañar el acabado',surface('damage')+group(169,22,path('M-4 31 14 4l10 6-18 27Z',stone)+path('M-5 24l-12 14 18 11 10-16Z',sand))),
    panel('Groundwater can push upward','El agua subterránea puede empujar hacia arriba',
      path('M27 42h187v64H27Z',sand)+path('M54 40v42h131V40',stone)+path('M58 53h123v25H58Z',water)+
      wave('M28 91q9-4 18 0t18 0m105 0q8-4 16 0t16 0')+arrow(88,105,'up',19)+arrow(151,105,'up',19)),
  ],
  'control-modes':[
    panel('Automatic follows a schedule','El modo automático sigue un horario',noteSheet(56,35,'calendar')+arrow(109,60,'right',20)+pump(170,67,.7)),
    panel('Service mode may pause commands','El modo servicio puede pausar órdenes',phone(75,62)+path('M106 62h30','none',amber,'stroke-dasharray="4 6"')+timer(157,62,'pause')),
    panel('Temporary control may use a timer','El modo temporal puede usar un temporizador',timer(72,65)+arrow(104,65,'right',19)+pump(165,69,.68)),
  ],
  'control-schedule':[
    panel('Clock and local day','Reloj y día locales',timer(69,62)+noteSheet(126,36,'calendar')),
    panel('Start, stop, and overlaps','Inicio, fin y coincidencias',
      rect(55,30,130,68,white,7)+path('M65 49h110m-110 20h110m-110 20h110')+
      rect(74,44,66,9,water,2)+rect(115,64,53,9,sand,2)+leader('M115 53v11m24-11v11')),
  ],
  'light-controls':[
    panel('What the control shows','Lo que indica el mando',phone(60,64)+leader('M91 65h40')+group(159,62,circle(0,0,17,white)+sound(25,-9))),
    panel('Water over the light','Agua por encima de la luz',basin()+group(59,77,circle(0,0,10,white)+wave('M12-4h17m-17 8h17'))+
      leader('M58 57h90')),
  ],
  'cleaner-coverage':[
    panel('Floor, walls, and waterline','Fondo, paredes y línea de agua',basin()+robot(124,84,.6)+arrow(153,85,'right',18)+arrow(173,76,'up',12)),
    panel('Steps and corners vary by model','Los escalones y rincones dependen del modelo',basin()+path('M53 72h26v12h24v15',sand)+robot(151,84,.6)+leader('M103 68l22-14')),
  ],
  'cleaner-booster':[
    panel('Main pump feeds the booster','La bomba principal alimenta la auxiliar',pump(58,66,.77)+arrow(93,65,'right',32)+pump(167,66,.67)),
    panel('The booster feeds some cleaners','La bomba auxiliar alimenta algunos limpiafondos',pump(63,65,.74)+
      wave('M94 64h20q12 0 12 13v6h20')+robot(173,79,.76)),
  ],
  'water-loss':[
    panel('Evaporation or splash-out','Evaporación o salpicaduras',basin()+arrow(102,54,'up',24)+arrow(136,51,'up',17)+drop(204,28,.7)),
    panel('Filter discharge or a possible leak','Desagüe del filtro o posible fuga',tank(68,57,.9)+path('M87 71h29v29h36','none',teal)+drop(164,101,.66)+drop(125,92,.48)),
  ],
  'autofill':[
    panel('Float-operated refill','Llenado con flotador',basin()+path('M73 38h49v13l-24 13','none',teal)+circle(93,66,11,sand)+path('M124 38h28v17')+drop(152,68,.65)),
    panel('Sensor-operated refill','Llenado con sensor',basin()+rect(129,32,34,19,white,4)+path('M129 41h-49v25','none',teal)+circledSensor()+drop(149,63,.55)),
  ],
  'spa-transfer':[
    panel('Raised spa level goes down','Baja el nivel del spa elevado',
      path('M34 44h20v35h63V44h16v42h74v18H34Z',stone)+path('M54 52h63v24H54Z',water)+wave('M55 51h60')+arrow(85,24,'down',18)),
    panel('Pool level goes up','Sube el nivel de la piscina',
      path('M34 44h20v35h63V44h16v42h74v18H34Z',stone)+path('M54 60h63v16H54Z',water)+path('M133 63h74v25h-74Z',water)+
      wave('M134 63h72')+arrow(177,77,'up',28)+leader('M96 91q26 18 55 6')),
  ],
  'cleaner-model-label':[
    panel('Outside label on the cleaner','Etiqueta exterior del limpiafondos',robot(95,69,1.45,'label')+leader('M118 56l38-22')+rect(157,23,44,23,white,3)+path('M165 31h22m-22 7h15','none',teal)),
    panel('Label on the power unit','Etiqueta en la fuente de alimentación',group(71,38,rect(-12,-8,63,55,water)+rect(7,18,27,13,white)+path('M13 25h14','none',teal)+path('M49 38q26 6 28 25'))+
      leader('M103 60l49-22')+rect(151,29,43,22,white,3)+path('M158 36h21m-21 7h14','none',teal)),
  ],
  'cleaner-pool-flow':[
    panel('Steady return flow','Caudal de retorno estable',returnJet(66,66)+arrow(143,65,'right',30)),
    panel('Weak return flow too','También hay poco caudal de retorno',group(67,65,rect(-10,-28,20,56,stone)+circle(8,0,11,white)+circle(11,0,4,teal)+wave('M23-3q7-3 12 0M22 3h11'))+
      pressureGauge(161,63)),
  ],
  'cleaner-stick-point':[
    panel('Step or ladder','Escalón o escalera',basin()+path('M54 74h29v12h23v14',sand)+robot(138,84,.63)+ladder(161,52)),
    panel('Loose object','Objeto suelto',basin()+robot(102,82,.74)+path('M140 89q4-17 26-15-1 16-13 19Z',sand,amber)),
    panel('Drain or fixed fitting','Desagüe o accesorio fijo',robot(69,65,.77)+grate(163,69)+leader('M102 75h16')),
  ],
  'cleaner-cable-layout':[
    panel('Robot cable','Cable del robot',poolPlan(57,26,143,79)+robot(145,74,.62)+
      path('M38 43Q71 42 76 67T127 74','none',teal)+rect(25,35,16,16,white,3)),
  ],
  'cleaner-layout':[
    panel('Floating hose','Manguera flotante',poolPlan(55,25,149,83)+robot(152,77,.62)+
      path('M43 49q35-7 52 17t44 9','none',teal,'stroke-width="5"')+
      [72,93,113].map((x,i)=>circle(x,49+i*11,4,white)).join('')),
  ],
  'cleaner-dirt-source':[
    panel('Particles near the cleaner','Partículas cerca del limpiafondos',robot(92,74,.95)+[129,143,153,163,173].map((x,i)=>circle(x,58+i%3*8,2.4,amber)).join('')),
    panel('Particles at a return jet','Partículas en una boquilla de retorno',returnJet(65,60)+[126,138,149,159,173].map((x,i)=>circle(x,51+i%4*10,2.4,amber)).join('')),
    panel('Particles on the floor','Partículas en el fondo',basin()+[90,104,120,131,147].map((x,i)=>circle(x,90-i%2*4,2.4,amber)).join('')),
  ],
  'surface-peeling':[
    panel('Peeling finish','Acabado descascarillado',surface('damage')+leader('M110 46l27-18')),
    panel('Raised liner seam','Unión de la lámina levantada',surface('liner')+leader('M175 44l18-13')),
  ],
  'surface-tile-edge':[
    panel('Waterline tile','Azulejo de la línea de agua',poolEdge('tiles')),
    panel('Pool edge or coping','Borde o coronación de la piscina',poolEdge('coping')),
  ],
  'access-gate-parts':[
    panel('Latch','Cierre',gate(66,29,'latch')+leader('M167 52l20-14')+circle(194,32,7,white)),
    panel('Hinges','Bisagras',gate(66,29,'hinge')+leader('M63 46l-16-11')+circle(41,31,7,white)),
    panel('Fence section','Tramo de valla',gate(44,29)+rail(167,49)+gatePost()),
  ],
  'drain-cover-from-deck':[
    panel('Crack or gap in a cover','Grieta o separación en la tapa',grate(109,69,true)+warning(174,43)),
    panel('Return jet example','Ejemplo de boquilla de retorno',returnJet(89,64)),
  ],
  'pump-start-signs':[
    panel('Scheduled to start later','Programada para arrancar más tarde',timer(73,61,'pause')+pump(167,69,.7)),
    panel('Scheduled now but still off','Programada ahora, pero sigue apagada',noteSheet(56,39,'calendar')+leader('M107 64h23')+pump(166,70,.7)+warning(189,33)),
  ],
  'pump-weak-jets':[
    panel('Bubbles that keep coming','Burbujas que no cesan',returnJet(74,65,true)),
    panel('Weak jets, higher pressure','Caudal débil y presión más alta',group(50,65,rect(-9,-24,18,48,stone)+circle(8,0,9,white)+wave('M19-2h13m-13 6h10'))+pressureGauge(161,65,'high')),
    panel('Weak jets, lower pressure','Caudal débil y presión más baja',group(50,65,rect(-9,-24,18,48,stone)+circle(8,0,9,white)+wave('M19-2h13m-13 6h10'))+pressureGauge(161,65,'low')),
  ],
  'filter-bypass-test':[
    panel('FILTER: through the tank','FILTER: a través del depósito',filterRoute(false)),
    panel('RECIRCULATE: around the tank','RECIRCULATE: por fuera del depósito',filterRoute(true),
      ['Only on models that support it.','Solo en modelos compatibles.']),
  ],
  'filter-media-or-debris':[
    panel('Sand-like grains','Granos parecidos a arena',returnJet(60,60)+[119,133,147,159,175,188].map((x,i)=>circle(x,63+i%3*9,2.6,sand)).join('')),
    panel('Fine powder cloud','Nube de polvo fino',returnJet(55,62)+path('M108 66q10-16 22-12 6-12 21-8 19-4 24 9 22-1 25 12-6 12-24 11-13 9-29 0-13 4-20-4Z',pale,teal,'stroke-dasharray="3 4"')),
    panel('Debris already on the floor','Restos que ya estaban en el fondo',basin()+path('M120 91q8-9 17-9-4 12-17 13Z',sand,amber)+[84,94,107,148,183].map((x,i)=>circle(x,92-i%2*4,2.6,amber)).join('')),
  ],
  'drip-notes':[
    panel('Where the drip appears','Dónde aparece el goteo',pump(67,61,.9)+path('M83 31h37v30h30M120 47h18','none',teal)+drop(134,80,.8)+leader('M137 74l36-21')+circle(177,49,5,white)),
    panel('Time and level to note','Hora y nivel que conviene anotar',timer(65,59)+rect(110,34,78,67,water,8)+wave('M120 57h57m-57 18h57')+
      path('M159 50h15m-15 32h15','none',amber)),
  ],
};

function circledSensor(){
  return circle(80,66,5,white)+leader('M83 65l33-12');
}

function gatePost(){
  return path('M166 36v55m31-55v55M145 91h60');
}
