// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// The entry screens choose existing interviews. Only the explicit green-water
// clarity choices carry an observation into the interview.
const card = (label, es, visual, options) => ({label:{en:label,'es-ES':es},visual,...options});
const photo = name => ({src:'/problem-photos/'+name+'.webp'});
const original = name => ({src:'/problem-entry/'+name+'.webp'});
const art = diagram => ({diagram});
const entryPhoto = name => original('photo-'+name);
const branch = (label, es, visual, key) => card(label,es,visual,{route:'problems/'+key});
const issue = (label, es, visual, id, greenClarity) => card(label,es,visual,{id,greenClarity});
const category = (label, es, diagram, group) => card(label,es,art(diagram),{route:'problems/browse/'+group,group});

const greenClear = issue('Clear with a green or turquoise tint','Clara con un tono verde o turquesa',photo('clear-green'),'PT-004','clear');
const greenCloudy = issue('Green and cloudy','Verde y turbia',photo('cloudy-green'),'PT-003','cloudy');
const dark = issue('Dark brown or almost black','Marrón oscura o casi negra',photo('dark-tint'),'PT-007');

const otherGroups = [
  {title:{en:'Animals and recent events','es-ES':'Animales y sucesos recientes'},options:[
    issue('An animal is in the pool','Hay un animal en la piscina',art('animalPool'),'ANIMAL-POOL'),
    category('It started after rain, swimming, or adding a product','Empezó tras la lluvia, el baño o al añadir un producto','rain','events'),
  ]},
  {title:{en:'Pump and equipment','es-ES':'Bomba y equipos'},options:[
    issue('The pump is noisy, hot, or keeps stopping','La bomba hace ruido, se calienta o se para',art('pump'),'EQ-PUMP-NOISE'),
    category('Other pump, filter, or jet problem','Otro problema con la bomba, el filtro o las boquillas','jetWeak','equipment'),
    category('The pool cleaner has a problem','El limpiafondos tiene un problema','cleanerRobot','cleaners'),
    category('The pool or spa won’t heat or switch modes','La piscina o el spa no calienta o no cambia de modo','poolSpaHeat','heating'),
    category('A timer, app, or light isn’t working','Un temporizador, la app o una luz no funciona','controlSchedule','controls'),
    category('The salt system has a problem','El clorador salino tiene un problema','saltCell','salt'),
  ]},
  {title:{en:'Pool surfaces and water level','es-ES':'Superficies y nivel del agua'},options:[
    category('There are spots or growth','Hay manchas o crecimiento visible','greenSpot','growth'),
    category('There is buildup or damage on a surface','Hay depósitos o daños en una superficie','surfaceMarks','surfaces'),
    category('The water level keeps changing','El nivel del agua sigue cambiando','skimmerLow','waterLoss'),
  ]},
  {title:{en:'Water tests','es-ES':'Análisis del agua'},options:[
    category('A water test or chlorine result looks wrong','Un resultado del análisis o del cloro parece incorrecto','testCl','chemistry'),
    category('pH, alkalinity, or another balance reading is off','El pH, la alcalinidad u otro valor está fuera de rango','testPh','balance'),
  ]},
  {title:{en:'Pool safety','es-ES':'Seguridad de la piscina'},options:[
    category('A cover, gate, ladder, or drain looks unsafe','Una cubierta, puerta, escalera o desagüe parece inseguro','safetyGate','access'),
  ]},
];
const otherScreen = {title:{en:'What else do you notice?','es-ES':'¿Qué más notas?'},groups:otherGroups};

export const problemEntryScreens = {
  start: {
    title:{en:'What are you noticing in your pool?','es-ES':'¿Qué notas en tu piscina?'},
    unsureVisual:art('entryUnsure'),
    options:[
      branch('Crystal clear water','Agua cristalina',entryPhoto('clear'),'clear'),
      branch('A little cloudy or milky','Algo turbia o lechosa',entryPhoto('cloudy'),'cloudy'),
      branch('Green or turquoise','Verde o turquesa',entryPhoto('green'),'green'),
      branch('Very green or dark','Muy verde u oscura',entryPhoto('dark'),'dark'),
      branch('Yellow, tea-colored or rusty','Amarilla, color té o color óxido',entryPhoto('brown'),'warm'),
      issue('Purple or violet','Morada o violeta',entryPhoto('violet'),'PT-008'),
      branch('Foam, film, or things floating','Espuma, película o residuos flotantes',entryPhoto('foam'),'surface'),
      branch('Something else is wrong','Hay otro problema',art('pump'),'other'),
    ],
  },
  cloudy:{
    title:{en:'What does the cloudy water look like?','es-ES':'¿Cómo se ve el agua turbia?'},
    options:[
      issue('Hazy water without a new color','Agua turbia sin cambio de color',original('cloudy'),'PT-001'),
      issue('White, like milk','Blanca, como leche',photo('sample-uniform'),'PT-002'),
    ],
  },
  green:{
    title:{en:'Can you see through the green water?','es-ES':'¿Puedes ver a través del agua verde?'},
    options:[greenClear,greenCloudy,issue('The color or haze is mostly in one area','El color o la turbidez se concentra en una zona',photo('localized-cloud'),'PT-003','local')],
  },
  dark:{
    title:{en:'Which best describes the dark water?','es-ES':'¿Qué describe mejor el agua oscura?'},
    options:[dark,greenCloudy,greenClear],
  },
  warm:{
    title:{en:'Which color is closest?','es-ES':'¿Qué color se parece más?'},
    options:[
      issue('Yellow or like tea','Amarilla o color té',photo('plant-metal-stain'),'PT-005'),
      issue('Orange or rusty brown','Naranja o marrón óxido',photo('iron-water'),'PT-006'),
      dark,
    ],
  },
  surface:{
    title:{en:'What is on top of the water?','es-ES':'¿Qué hay en la superficie del agua?'},
    options:[
      issue('Foam that stays on the surface','Espuma que se queda en la superficie',art('surfaceFoam'),'FLOAT-FOAM'),
      issue('An oily film or ring at the waterline','Una película aceitosa o un cerco en la línea del agua',art('surfaceFilm'),'FLOAT-FILM'),
      issue('Floating leaves, bugs, or dust','Hojas, insectos o polvo flotando',art('surfaceDebris'),'FLOAT-DEBRIS'),
      issue('An unfamiliar film or floating material','Una película o material flotante que no reconozco',art('surfaceUnknown'),'FLOAT-UNKNOWN'),
    ],
  },
  clear:otherScreen,
  other:otherScreen,
};

export const unsureEntryChoice = card('I’m not sure','No lo tengo claro',art('surfaceUnknown'),{route:'problems/browse'});

export function problemEntryOptions(screen) {
  return screen.groups?.flatMap(group=>group.options) ?? screen.options;
}

export function problemEntryTarget(stage, id) {
  if (!stage?.startsWith('from-')) return;
  const screen = stage.slice('from-'.length);
  const option = Object.hasOwn(problemEntryScreens,screen) && problemEntryOptions(problemEntryScreens[screen]).find(option => option.id === id);
  if (option) return {screen, ...option};
}

export function problemEntryAnswers(stage, id) {
  const clarity = problemEntryTarget(stage, id)?.greenClarity;
  return clarity ? {details:{greenClarity:clarity}} : {};
}
