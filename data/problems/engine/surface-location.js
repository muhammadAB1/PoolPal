// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const question=(label,options)=>({label:tr(...label),options:Object.fromEntries(
  Object.entries(options).map(([key,text])=>[key,tr(...text)]))});
const appearances={
  dark:['Black spots or a dark patch','Puntos negros o una mancha oscura'],
  green:['Green patches or a green film','Manchas verdes o película verde'],
  yellow:['Attached yellow dust that comes back','Polvo amarillo adherido que vuelve'],
  pink:['A pink or reddish film','Película rosa o rojiza'],
  white:['Soft white material or strings','Material blanco blando o hilos'],
  scale:['A hard, chalky crust','Costra dura de aspecto calcáreo'],
  stain:['A flat stain that stays in place','Mancha plana que no se mueve'],
  oily:['A greasy film or ring','Película o cerco graso'],
  loose:['Loose dust or debris','Polvo o residuos sueltos'],
  unknown:['I cannot tell','No lo distingo'],
};
const finishes={
  tile:['Tile or grout','Azulejos o juntas'],
  plaster:['Plaster or concrete','Revoco u hormigón'],
  pebble:['Pebble or exposed aggregate','Piedras o árido visto'],
  vinyl:['Vinyl liner','Lámina de vinilo'],
  fiberglass:['Fiberglass','Fibra de vidrio'],
  deck:['Deck, patio, or edge','Terraza, patio o borde'],
  fitting:['Cover, tool, or pool fitting','Cubierta, utensilio o accesorio'],
  unknown:['Another finish, or I cannot tell','Otro acabado o no lo distingo'],
};

export const surfaceLocationQuestions={
  surfaceLocation:question(['Where do you see the marks or growth?','¿Dónde ves las marcas o el crecimiento?'],{
    above:['Above the water only','Solo por encima del agua'],
    line:['Right at the waterline','Justo en la línea del agua'],
    below:['Underwater only','Solo bajo el agua'],
    both:['Both above and below the waterline','Por encima y por debajo de la línea del agua'],
    unknown:appearances.unknown,
  }),
  surfaceLooksSame:question(['Do the two areas look alike?','¿Tienen el mismo aspecto las dos zonas?'],{
    same:['Yes, they look alike','Sí, tienen el mismo aspecto'],
    different:['No, they look different','No, tienen un aspecto distinto'],
    unknown:appearances.unknown,
  }),
  surfaceAboveLook:question(['What do you see above the water?','¿Qué ves por encima del agua?'],appearances),
  surfaceBelowLook:question(['What do you see underwater?','¿Qué ves bajo el agua?'],appearances),
  surfaceAboveFinish:question(['What surface is affected above the water?','¿Qué superficie está afectada por encima del agua?'],finishes),
  surfaceBelowFinish:question(['What surface is affected underwater?','¿Qué superficie está afectada bajo el agua?'],{
    same:['Same finish as above','El mismo acabado que arriba'],
    tile:finishes.tile,plaster:finishes.plaster,pebble:finishes.pebble,vinyl:finishes.vinyl,
    fiberglass:finishes.fiberglass,fitting:finishes.fitting,unknown:finishes.unknown,
  }),
  surfaceWaterConcern:question(['Away from the marks, is the pool water cloudy or discolored?','Lejos de las marcas, ¿el agua está turbia o tiene otro color?'],{
    yes:['Yes, the water also looks cloudy or discolored','Sí, el agua también se ve turbia o tiene otro color'],
    no:['No, I only see the marks','No, solo veo las marcas'],
    unknown:appearances.unknown,
  }),
  colorSurfaceMarks:question(['Besides the water color, do you see fixed marks or deposits?','Además del color del agua, ¿ves manchas fijas o depósitos?'],{
    yes:['Yes, I see marks or deposits on a surface','Sí, veo manchas o depósitos en una superficie'],
    no:['No, I only see color in the water','No, solo veo color en el agua'],
    unknown:appearances.unknown,
  }),
  surfaceCompanion:question(['Is there also a separate mark or deposit on a wall, step, or tile?','¿También hay una marca o depósito distinto en una pared, escalón o azulejo?'],{
    yes:['Yes, there is a separate mark, crust, or patch','Sí, hay una marca, costra o mancha distinta'],
    no:['No, I only see the film or greasy ring','No, solo veo la película o el cerco graso'],
    unknown:appearances.unknown,
  }),
};
const has=(d,key)=>Object.hasOwn(surfaceLocationQuestions[key].options,d[key]);
function commonFinish(finish){
  return ['tile','plaster','pebble','vinyl','fiberglass'].includes(finish);
}

const spotPlaces={
  below:['underwater','grout','liner','steps','unknown'],
  above:['grout','liner','steps','cover','deck','equipment','unknown'],
};

export function surfaceAndWildlifeQuestion(key,question,details={},id){
  if(!question)return question;
  let options=question.options;
  let label=question.label;
  const filter=allowed=>Object.fromEntries(Object.entries(options).filter(([value])=>allowed(value)));
  if(key==='gwFocus'&&id==='GROW-RETURN')label=tr('What keeps coming back?','¿Qué vuelve a aparecer?');
  if(key==='sfFocus'&&id==='SURF-MARK')label=tr('Which kind of mark or buildup do you see?','¿Qué tipo de marca o depósito ves?');
  if(key==='lossSymptom'&&id==='LOSS-FILL')label=tr('While the pool refills, what happens to the water level?','Mientras se llena la piscina, ¿qué pasa con el nivel del agua?');
  if(key==='bsPlace'&&spotPlaces[details.surfaceLocation]){
    options=filter(value=>spotPlaces[details.surfaceLocation].includes(value));
    label=details.surfaceLocation==='below'
      ?tr('Which part of the pool has the underwater spots?','¿En qué parte de la piscina están los puntos sumergidos?')
      :tr('Where above the water are the spots?','¿Dónde están los puntos por encima del agua?');
  }
  if(key==='surfaceAboveLook'&&details.surfaceLocation==='both'&&details.surfaceLooksSame==='same'){
    label=tr('What do the marks in both areas look like?','¿Qué aspecto tienen las marcas de las dos zonas?');
  }
  if(key==='surfaceBelowFinish'&&!commonFinish(details.surfaceAboveFinish))options=filter(value=>value!=='same');
  if(key==='anState')options=filter(value=>value!=='injured'||details.anState==='injured');
  return options===question.options&&label===question.label?question:{...question,options,label};
}

export const asksSurfaceLocation=answers=>!answers.skipSurfaceLocation
  &&(answers.surfaceLocationInterview===true||has(answers.details??{},'surfaceLocation'));

export function readSurfaceLocation(answers,kind,{aboveOnly=false,knownBelow=false,waterConcern=false}={}){
  if(!asksSurfaceLocation(answers))return null;
  const d=answers.details??{};
  const area=has(d,'surfaceLocation')?d.surfaceLocation:aboveOnly?'above':knownBelow?'below':null;
  const ask=question=>({status:'stop',question});
  if(!area)return ask('surfaceLocation');
  const location={area,aboveLook:kind,belowLook:kind};
  if(area==='both'){
    if(!has(d,'surfaceLooksSame'))return ask('surfaceLooksSame');
    if(d.surfaceLooksSame==='same'){
      const sharedLook=has(d,'surfaceAboveLook')?d.surfaceAboveLook:
        has(d,'surfaceBelowLook')?d.surfaceBelowLook:kind;
      if(!Object.hasOwn(appearances,sharedLook))return ask('surfaceAboveLook');
      location.aboveLook=sharedLook;
      // Older interviews collected two observations even when "alike" was chosen.
      location.belowLook=has(d,'surfaceBelowLook')?d.surfaceBelowLook:sharedLook;
    }else{
      if(!has(d,'surfaceAboveLook'))return ask('surfaceAboveLook');
      if(!has(d,'surfaceBelowLook'))return ask('surfaceBelowLook');
      location.aboveLook=d.surfaceAboveLook;
      location.belowLook=d.surfaceBelowLook;
    }
    if(!has(d,'surfaceAboveFinish'))return ask('surfaceAboveFinish');
    if(!has(d,'surfaceBelowFinish')||d.surfaceBelowFinish==='same'&&!commonFinish(d.surfaceAboveFinish))return ask('surfaceBelowFinish');
  }
  if(area==='above'||area==='line'){
    if(!Object.hasOwn(appearances,location.aboveLook)){
      if(!has(d,'surfaceAboveLook'))return ask('surfaceAboveLook');
      location.aboveLook=d.surfaceAboveLook;
    }
    if(!aboveOnly&&!has(d,'surfaceAboveFinish'))return ask('surfaceAboveFinish');
    if(waterConcern&&!has(d,'surfaceWaterConcern'))return ask('surfaceWaterConcern');
  }
  return {...location,aboveFinish:d.surfaceAboveFinish,belowFinish:d.surfaceBelowFinish==='same'?d.surfaceAboveFinish:d.surfaceBelowFinish,
    waterReported:waterConcern&&['yes','unknown'].includes(d.surfaceWaterConcern)};
}

const step=(key,title,body)=>({key,title:tr(...title),body:tr(...body)});
const checkFinish=step('area-above-finish',['Check the surface above the water','Revisa la superficie por encima del agua'],[
  'Identify the exact finish or item. Tile, grout, vinyl, covers, and tools can need different care. Keep wash water and loosened material out of the pool.',
  'Identifica el acabado o el objeto. Los azulejos, las juntas, el vinilo, las cubiertas y los utensilios pueden necesitar cuidados distintos. Evita que el agua de limpieza y los residuos entren en la piscina.']);
const cleanup={
  scale:['Use only a method approved for that finish and water level. Splash water can leave chalky marks as it dries. Keep track of where the crust returns.',
    'Usa solo un método adecuado para ese acabado y nivel del agua. Las salpicaduras pueden dejar marcas de cal al secarse. Anota dónde vuelve la costra.'],
  stain:['Check what caused the stain and which cleaner the surface maker allows. Keep the stain treatment on the affected surface and keep runoff out of the pool.',
    'Comprueba qué causó la mancha y qué limpiador permite el fabricante. Aplica el tratamiento solo en la superficie afectada y evita que el agua de limpieza entre en la piscina.'],
  oily:['Wipe the greasy ring with a soft cloth or sponge and a product allowed for the finish and waterline. Stop and update the observations if a hard or fixed mark stays.',
    'Limpia el cerco graso con un paño suave o esponja y un producto apto para el acabado y la línea del agua. Para y actualiza las observaciones si queda una marca dura o fija.'],
  loose:['Pick up loose material separately. If it keeps falling in, check for a nearby source and skim the pool when needed.',
    'Recoge por separado el material suelto. Si sigue cayendo, busca un origen cercano y recoge los restos del agua cuando haga falta.'],
  unknown:['Use Update observations when you can describe the mark and finish. Wait to choose a cleaner until you know what the surface allows.',
    'Usa Actualizar observaciones cuando puedas describir la marca y el acabado. Espera a elegir un limpiador hasta saber qué permite la superficie.'],
};
const growthCleanup=['Check the exact surface, cover, or tool for its approved cleaning method. Clean affected items as directed before they go back in the water. If the growth returns, check for trapped moisture.',
  'Consulta el método de limpieza del acabado, la cubierta o el utensilio. Limpia los objetos afectados según sus instrucciones antes de devolverlos al agua. Si vuelve el crecimiento, busca humedad atrapada.'];

const darkCleanup=[
  tr('Clean only a small patch on a hard, sealed surface, such as glazed tile. Lay a towel below the patch to catch drips. Wear gloves, sealed goggles, and a well-fitting N95 mask.',
    'Limpia solo una zona pequeña en una superficie dura y sellada, como un azulejo esmaltado. Coloca una toalla debajo para recoger las gotas. Usa guantes, gafas cerradas y una mascarilla N95 bien ajustada.'),
  tr('Dampen a cloth with water and mild detergent if the finish guide allows it. Wipe the patch. Lift the dirt with a second damp cloth, then dry the area. Keep the cloths and dirty water out of the pool.',
    'Humedece un paño con agua y detergente suave si lo permite la guía del acabado. Limpia la zona. Retira la suciedad con otro paño húmedo y seca la zona. Mantén los paños y el agua sucia fuera de la piscina.'),
  tr('If the patch comes back, check for a sprinkler, trapped water, or a leak. Fix what keeps the area wet. If grout soaks up water, the patch is large, or you find damage or hidden dampness, use the surface cleanup card. Never mix cleaners or rinse them into the pool.',
    'Si la mancha vuelve, busca un aspersor, agua atrapada o una fuga. Corrige lo que moja la zona. Si las juntas absorben agua, la zona es grande o hay daños o humedad oculta, usa la ficha de limpieza. Nunca mezcles productos de limpieza ni los enjuagues hacia la piscina.'),
];

export const darkSpotsAboveStep={
  key:'area-above-clean',title:tr('Clean and dry the area above the water','Limpia y seca la zona por encima del agua'),
  body:{...tr(darkCleanup.map(item=>item.en).join(' '),darkCleanup.map(item=>item['es-ES']).join(' ')),blocks:[{items:darkCleanup}]},
  infoCards:['surface-mold','dark-spots'],
};

export function exteriorSurfacePlan(location){
  const atLine=location.area==='line';
  const exact=surfaceLocationQuestions.surfaceAboveFinish.options[location.aboveFinish];
  return [
    ...(atLine?[]:[exact?{...checkFinish,notes:[tr('Reported surface: '+exact.en,'Superficie indicada: '+exact['es-ES'])]}:checkFinish]),
    location.aboveLook==='dark'?darkSpotsAboveStep
      :step('area-above-clean',atLine?['Care for the waterline','Cuida la línea del agua']:['Care for the area above the water','Cuida la zona por encima del agua'],
        cleanup[location.aboveLook]??growthCleanup),
  ];
}

export function surfaceAreaReview(location){
  const unknown=location.area==='unknown';
  const plan=unknown?[step('area-observe',['Check where the marks are','Comprueba dónde están las marcas'],[
    'Use what you can see from the deck. Note the finish and whether the mark is above, at, or below the waterline. Update the observations before choosing a cleaner.',
    'Usa lo que ves desde el borde. Anota el acabado y si la marca está por encima, justo en la línea o debajo del agua. Actualiza las observaciones antes de elegir un limpiador.'])]:exteriorSurfacePlan(location);
  return {status:'more',assessment:{id:unknown?'surface-location-review':'surface-exterior',status:'more',
    title:unknown?tr('Find where the marks are','Localiza las marcas'):location.area==='line'?tr('Check the waterline mark','Revisa la marca en la línea del agua'):tr('Check the surface above the water','Revisa la superficie por encima del agua'),
    reason:tr('Start with the location, finish, and type of mark.','Empieza por la ubicación, el acabado y el tipo de marca.'),
    plan:[...plan,step('verify',['Check the mark again','Vuelve a mirar la marca'],location.aboveLook==='dark'&&!unknown?[
      'Look when the area is dry. Check it again the next day. If the patch comes back, use Update observations to report dampness or damage. If spots now reach below the waterline, report both areas.',
      'Mira la zona cuando esté seca. Vuelve a mirarla al día siguiente. Si vuelve la mancha, indica en Actualizar observaciones si hay humedad o daños. Si ahora hay puntos bajo el agua, indica las dos zonas.']:[
      'After the work, check the same area. If the mark comes back or spreads, use Update observations.',
      'Después de limpiar, vuelve a mirar la misma zona. Si la marca vuelve o se extiende, usa Actualizar observaciones.'])],
    noDosing:true,editable:true,requiresChecklist:true,requiresRestorationReview:unknown,alternatives:[]}};
}

export function addSurfaceCompanion(result,location,{surfaceOnly=false,extras=[]}={}){
  const a=result?.assessment;
  if(!a||a.safety||a.urgentInterruption||a.chemicalSource||a.requiresSourceClearance)return result;
  if(location.area!=='both'&&!surfaceOnly)return result;
  const at=a.plan.findIndex(item=>item.key==='verify');
  const plan=[...a.plan];
  plan.splice(at<0?plan.length:at,0,...exteriorSurfacePlan(location),...extras);
  return {...result,assessment:{...a,plan,...(location.area==='both'?{surfaceAreas:'both'}:{})}};
}

export const surfaceVerificationFields={
  aboveClear:tr('Has the area above the water cleared?','¿Está limpia la zona por encima del agua?'),
  belowClear:tr('Has the area underwater cleared?','¿Está limpia la zona bajo el agua?'),
};

export function hasTwoSurfaceAreas(assessment,answers){
  if(!assessment||assessment.safety||assessment.urgentInterruption)return false;
  return assessment.surfaceAreas==='both'||(answers?.details?.surfaceLocation==='both'||answers?.details?.bsWet==='both')
    &&assessment.plan?.some(step=>step.key==='area-above-clean');
}

export function surfaceVerification(assessment,checks={},answers){
  if(!hasTwoSurfaceAreas(assessment,answers))return {};
  return Object.fromEntries(Object.keys(surfaceVerificationFields)
    .filter(key=>['yes','no','unknown'].includes(checks[key])).map(key=>[key,checks[key]]));
}

export const bothSurfacesClear=(assessment,checks,answers)=>!hasTwoSurfaceAreas(assessment,answers)
  ||checks?.aboveClear==='yes'&&checks?.belowClear==='yes';
