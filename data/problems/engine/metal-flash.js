// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {filterCleaningPoint} from './filter-flow-guidance.js';
import {metalConditions,copperConditions,captureMetals,circulateMetals,retestMetals} from './approved-treatment-copy.js';
import {metalNames,metalQuestions,metalStainStep} from './metal-evidence.js';
const tr=(en,es)=>({en,'es-ES':es});
const step=(key,en,es,bodyEn,bodyEs)=>({key,title:tr(en,es),body:tr(bodyEn,bodyEs)});
const greenCloud=details=>details.flashColor==='green'&&(
  details.chlorinatedAppearance==='clouded'&&details.flashTiming==='later'
  ||(details.chlorinatedAppearance==='existing'||details.flashTiming==='existing')&&details.greenAppearance==='cloudy'
);

export function nextFlashQuestion(details){
  if(!details.products)return 'products';
  if(details.products==='particles')return details.mineralProduct?null:'mineralProduct';
  if(!details.chlorinatedAppearance)return 'chlorinatedAppearance';
  if(!details.flashColor)return 'flashColor';
  if(details.chlorinatedAppearance!=='existing'&&!details.flashTiming)return 'flashTiming';
  if(details.flashColor==='green'&&(details.chlorinatedAppearance==='existing'||details.flashTiming==='existing')&&!details.greenAppearance)return 'greenAppearance';
  if(greenCloud(details))return null;
  if(!details.secondProduct)return 'secondProduct';
  if(details.flashColor==='white')return details.secondProduct==='phosphate'||details.mineralProduct?null:'mineralProduct';
  if(!details.flashStain)return 'flashStain';
  if(!details.metals)return 'metals';
  if(details.metals==='confirmed'&&!details.metalIdentity)return 'metalIdentity';
  if(['neither','negative'].includes(details.metals)){
    if(!details.tintSample)return 'tintSample';
    if(details.tintSample!=='lighting'&&!details.debris)return 'debris';
  }
  return null;
}

export function assessMetalFlash(details,settings,metalFinding){
  const question=nextFlashQuestion(details);
  if(question)return {status:'stop',question};
  if(greenCloud(details))return {delegate:'green'};
  if(details.mineralProduct==='phosphate'||details.flashColor==='white'&&details.secondProduct==='phosphate')return {delegate:'phosphate'};
  if(details.products==='particles'||details.flashColor==='white')return {delegate:'mineral'};
  const metal=details.metalIdentity??details.metals;
  if(metal==='unknown'&&details.metals==='confirmed')return {status:'stop',pendingMetal:true};
  if(['neither','negative'].includes(metal)){
    if(details.tintSample==='lighting')return {delegate:'optical'};
    if(details.debris==='leaves')return {delegate:'plant'};
    if(details.debris==='soil')return {delegate:'particles'};
    return {status:'more',pendingFlash:'negative'};
  }
  const immediate=details.flashTiming==='immediate';
  const existing=details.chlorinatedAppearance==='existing'||details.flashTiming==='existing';
  const result=metalFinding(metal,['copper','iron','manganese','multiple','confirmed'].includes(metal));
  if(existing)return {status:'stop',assessment:{...result,status:'stop',alternatives:[]}};
  const confirmed=!!result.metal;
  const known=metalNames[result.metal]&&[metalNames[result.metal].en.toLowerCase(),metalNames[result.metal]['es-ES'].toLowerCase()];
  const hasStain=['surface','both'].includes(details.flashStain);
  if(confirmed&&hasStain){
    if(!Object.hasOwn(metalQuestions.metalStainTest.options,details.metalStainTest))return {status:'stop',question:'metalStainTest'};
    if(details.metalStainTest==='matched'&&!Object.hasOwn(metalQuestions.metalFinish.options,details.metalFinish))return {status:'stop',question:'metalFinish'};
  }
  const stainReady=confirmed&&details.metalStainTest==='matched'&&!['other','unknown',undefined].includes(details.metalFinish);
  const requiresStainReview=hasStain&&!stainReady;
  const name=known?.[0]??'the detected metal',nameES=known?.[1]??'el metal detectado';
  const title=known?tr('Metal flashing after chlorine: '+known[0]+' detected','Cambio por oxidación tras el cloro: '+known[1]+' detectado'):
    tr(immediate?'Metal flashing is the likely cause of the sudden color change':'Metals may be causing the color after treatment',immediate?'La oxidación de metales es la causa probable del cambio repentino':'Los metales pueden causar el color tras el tratamiento');
  const colorClue=details.flashColor==='purple'?tr('Purple can involve manganese or a copper/CYA deposit; color alone does not identify which.','El morado puede deberse a manganeso o a depósitos de cobre/CYA; el color por sí solo no identifica cuál.'):
    tr('The color and timing are clues; a metal-specific test selects the removal product.','El color y el momento son pistas; un análisis específico permite elegir el producto de eliminación.');
  const clue=tr((details.secondProduct==='copper'?'The second product lists copper. ':'')+colorClue.en,
    (details.secondProduct==='copper'?'El segundo producto indica cobre en su etiqueta. ':'')+colorClue['es-ES']);
  const reason=tr((immediate?'The rapid change after chlorine fits oxidation of metals already in the water. ':'The change after treatment makes a metal check appropriate. ')+clue.en+' Pause more shock and test before adding a metal-treatment product.',
    (immediate?'El cambio rápido tras el cloro encaja con la oxidación de metales que ya había en el agua. ':'El cambio tras tratar justifica analizar los metales. ')+clue['es-ES']+' Pausa más cloro de choque y analiza antes de añadir un tratamiento de metales.');
  const feed=settings.type==='salt'?'salt-cell output':'manual chlorine additions or feeder output';
  const feedES=settings.type==='salt'?'la producción del clorador salino':'las adiciones manuales o la aportación del dosificador';
  const plan=[
    step('flash-pause','Pause additional shock and metal sources','Pausa más cloro de choque y las fuentes de metal',
      'Do not add more shock to treat this discoloration. Stop copper-based algaecide additions. If FC exceeds the metal-treatment product’s starting range, pause or reduce '+feed+' while normal filtration continues; restore maintenance chlorine as that product allows.',
      'No añadas más cloro de choque para tratar este color. Pausa los alguicidas con cobre. Si el cloro libre supera el intervalo inicial del tratamiento de metales, pausa o reduce '+feedES+' mientras mantienes la filtración normal; recupera el cloro de mantenimiento cuando el producto lo permita.'),
    {key:'flash-test',title:metalConditions.title,body:String(result.metal).includes('copper')?copperConditions:metalConditions,notes:[tr(
      confirmed?'Save the name and level of each metal from your report. Check alkalinity and CYA too, especially after a recent product addition.':'Test copper and iron, plus manganese if suspected. Save each metal’s name and level before choosing a treatment. Update observations with the report before continuing.',
      confirmed?'Guarda el nombre y nivel de cada metal del informe. Revisa también la alcalinidad y el CYA, sobre todo tras añadir un producto.':'Analiza cobre y hierro, y manganeso si se sospecha. Guarda el nombre y nivel de cada metal antes de elegir un tratamiento. Actualiza las observaciones con el informe antes de continuar.') ]},
    {key:'flash-capture',title:captureMetals.title,body:captureMetals},
    {key:'flash-filter',title:circulateMetals.title,body:circulateMetals,notes:[tr(
      'Use normal effective circulation for the label’s contact time. Check progress after 24 hours and keep any longer product wait. '+filterCleaningPoint.en+' An ordinary filter does not reliably catch dissolved metals.',
      'Mantén una circulación normal y eficaz durante el tiempo de la etiqueta. Revisa el progreso a las 24 horas y respeta cualquier plazo mayor. '+filterCleaningPoint['es-ES']+' Un filtro normal no atrapa de forma fiable los metales disueltos.') ]},
  ];
  if(hasStain)plan.push(metalStainStep(details.metalFinish,stainReady));
  plan.push({key:'verify',title:retestMetals.title,body:retestMetals,notes:[tr('Clear color alone is not proof that metal was removed. Check that flow is normal and no new stains remain. Use Verification to confirm the outcome after the treatment’s waiting time.','Que el color desaparezca no demuestra que se haya eliminado el metal. Comprueba el caudal y que no queden manchas nuevas. Usa Verificación para confirmar el resultado tras el plazo del tratamiento.')]});
  return {status:'stop',assessment:{...result,id:confirmed?'flash-'+result.metal:'flash-unconfirmed',title,reason,plan,status:'stop',extraReadings:['ta'],requiresStainReview,requiresRestorationReview:requiresStainReview,metalRevision:1,requiresChecklist:true,requiresMetalIdentity:!confirmed,alternatives:[],metal:result.metal,flashColor:details.flashColor,flash:true}};
}
