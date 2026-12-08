// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Shared particle distinctions inside the existing PT-001–PT-012 presentations.
import {waterTests} from './owner-treatment-copy.js';
const tr=(en,es)=>({en,'es-ES':es});
const question=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([key,pair])=>[key,tr(...pair)])),tip:tr(...tip)});
const step=(key,en,es,text,translation)=>({key,title:tr(en,es),body:tr(text,translation)});
export const particleQuestions={
  particleLocation:question('Where are the dirt or particles now?','¿Dónde están ahora la suciedad o las partículas?',{
    floor:['Mostly on the floor, with clearer water above','Sobre todo en el fondo, con agua más clara encima'],
    suspended:['Floating throughout the water, with no clear layer on the floor','Repartidas por el agua, sin una capa clara en el fondo'],
    both:['On the floor and floating in the water','En el fondo y repartidas por el agua'],
    unclear:['I cannot see where they are','No veo dónde están'],
  },['Look from the deck. Do not enter, stir the water, or touch unknown material to check.','Mira desde el borde. No entres, remuevas el agua ni toques material desconocido para comprobarlo.']),
  particleLabel:question('What does the product label say about this cloudiness?','¿Qué dice la etiqueta del producto sobre esta turbidez?',{
    filter:['I checked: normal mixing and filtration are allowed now','Lo he comprobado: ya permite la mezcla y filtración normales'],
    wait:['It requires a wait or a different cleanup method','Exige esperar o usar otro método de limpieza'],
    unknown:['I have not checked, or the instructions are unclear','No lo he comprobado o las instrucciones no están claras'],
  },['Check the exact product and dose used. Do not assume every white cloud or particle is safe to vacuum.','Revisa el producto exacto y la dosis usada. No supongas que toda nube o partícula blanca se puede aspirar sin riesgo.']),
};
function review(id,title,reason,plan,extra={}){
 return {status:'stop',assessment:{id,title,reason,plan,status:'stop',alternatives:[],requiresChecklist:true,requiresRestorationReview:true,particleRevision:1,particleReview:true,...extra}};
}
export function particleCheck(key,answers){
 const d=answers.details??{};
 if(key==='particles'){
  const location=d.particleLocation??(d.stainCheck==='settles'||d.debris==='soil'?'floor':null);
  if(!Object.hasOwn(particleQuestions.particleLocation.options,location))return {question:'particleLocation'};
  if(location==='unclear')return review('particle-review',tr('Check the particles before choosing cleanup','Revisa las partículas antes de elegir la limpieza'),tr('Your answers do not show whether the material is on the floor or still in the water.','Tus respuestas no indican si el material está en el fondo o sigue en el agua.'),[
   step('particle-look','Check from the deck','Mira desde el borde','Keep everyone out if you cannot see the deepest floor. Look for floating dirt, a layer on the floor, or material coming from a jet. Do not enter to inspect it.','Impide el baño si no ves el fondo más profundo. Busca suciedad flotante, una capa en el fondo o material que salga de una boquilla. No entres para mirarlo.'),
   {key:'readings',title:tr('Test your pool water','Analiza el agua de tu piscina'),body:waterTests},
   step('verify','Review the particle checks','Revisa las comprobaciones de partículas','Choose Review these checks once you can describe the material. Use Update observations if you notice a different problem.','Pulsa Revisar estas comprobaciones cuando puedas describir el material. Usa Actualizar observaciones si notas otro problema.'),
  ]);
  return {key:location==='floor'?'settledDirt':location==='both'?'mixedDirt':'particles'};
 }
 if(!['precipitate','milkyMineral','phosphateCloud'].includes(key))return null;
 const afterProduct=key!=='milkyMineral';
 if(afterProduct){
  if(!Object.hasOwn(particleQuestions.particleLabel.options,d.particleLabel))return {question:'particleLabel'};
  if(d.particleLabel!=='filter')return review('particle-label-review',tr('Check the product directions before cleanup','Revisa las indicaciones del producto antes de limpiar'),tr('The next step depends on the exact product and its waiting or cleanup instructions.','El siguiente paso depende del producto exacto y de sus indicaciones de espera o limpieza.'),[
   step('particle-pause','Pause extra products','Pausa los productos adicionales','Do not add more shock, acid, or clarifier just to clear the cloud. Do not brush or vacuum unknown chemical grains.','No añadas más cloro de choque, ácido ni clarificante solo para aclarar la nube. No cepilles ni aspires granos químicos desconocidos.'),
   step('particle-label','Follow the exact product label','Sigue la etiqueta del producto exacto','Check its dose, mixing time, filter setting, and cleanup method. If the label is unclear, ask the manufacturer before running equipment or handling the material.','Revisa la dosis, el tiempo de mezcla, la posición del filtro y el método de limpieza. Si la etiqueta no está clara, pregunta al fabricante antes de usar el equipo o tocar el material.'),
   step('verify','Review the product checks','Revisa las comprobaciones del producto','Once the label allows the next step, choose Review these checks. Keep any longer product waiting time.','Cuando la etiqueta permita continuar, pulsa Revisar estas comprobaciones. Respeta cualquier plazo de espera mayor del producto.'),
  ],{unreviewedProduct:true});
 }
 if(key==='phosphateCloud')return null;
 const pointsToCalcium=d.mineralBalance==='supported'||key==='milkyMineral'
   ||d.milkyReadings==='mineral'||d.cloudBalance==='mineral';
 if(d.mineralBalance!=='normal'&&pointsToCalcium)return null;
 const calciumUnlikely=d.mineralBalance==='normal';
 return review('mineral-review',calciumUnlikely?tr('Look for other causes of cloudy water','Busca otras causas del agua turbia')
  :tr('Check the water balance','Revisa el equilibrio del agua'),
  calciumUnlikely?tr('Check the filter, jets, and water for other clues.','Busca otras pistas en el filtro, las boquillas y el agua.')
  :tr('Calcium may be adding to the haze. Check your water readings before adding a product for the cloudiness.','El calcio podría estar causando parte de la turbidez. Revisa los valores del agua antes de añadir un producto para aclararla.'),[
   step('particle-pause','Pause extra calcium and pH products','Pausa más productos de calcio y pH',
    'If the haze started after adding a product, check its label for the mixing, filtering, and waiting steps. Hold off on adding more product while you check the water.',
    'Si la turbidez empezó tras añadir un producto, revisa en su etiqueta cómo mezclar, filtrar y cuánto esperar. Antes de añadir más producto, revisa el agua.'),
   step('mineralReadings','Check your latest water readings','Revisa los valores más recientes del agua',
    'Open water testing from the Pool Tonic app menu. Check free chlorine, pH, total alkalinity, and calcium hardness. Compare them with your pool’s targets. If a reading is out of range, follow the app’s plan for that reading.',
    'Abre el análisis del agua desde el menú de Pool Tonic. Mide el cloro libre, el pH, la alcalinidad total y la dureza cálcica. Compara los valores con los objetivos de tu piscina. Si alguno está fuera de rango, sigue el plan de la app para ese valor.'),
   step('verify','Recheck the water from the deck','Vuelve a mirar el agua desde el borde',
    'After the label’s wait and a normal filter cycle, see if the haze is clearing. If it remains, use Update observations to add clues like tiny bubbles at the jets, settled dust, or weak flow.',
    'Tras la espera de la etiqueta y un ciclo normal de filtración, mira si el agua se está aclarando. Si sigue turbia, usa Actualizar observaciones para anotar pistas como burbujas en las boquillas, polvo en el fondo o poco caudal.'),
  ],{extraReadings:['ta','ch'],noDosing:true,requiresRestorationReview:false,mineralSelfCheck:true});
}
