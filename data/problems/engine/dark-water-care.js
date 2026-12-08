// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Restores the reviewed heavy-plant and unidentified-dark-water distinctions.
// These are shared findings inside PT-001–PT-012, not new catalog entries.
import {waterTests} from './owner-treatment-copy.js';
const tr=(en,es)=>({en,'es-ES':es});
const question=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([key,value])=>[key,tr(...value)])),tip:tr(...tip)});
const paragraph=(en,es)=>({type:'paragraph',text:tr(en,es)});
const bullets=(...pairs)=>({type:'list',items:pairs.map(pair=>tr(...pair))});
const body=(blocks,infoCards=[])=>({...tr(...['en','es-ES'].map(lang=>blocks.map(b=>b.text?.[lang]??b.items.map(i=>i[lang]).join(' ')).join('\n\n'))),blocks,infoCards});
const step=(key,en,es,blocks,cards=[])=>({key,title:tr(en,es),body:body(blocks,cards)});
export const debrisQuestions={
  debrisLoad:question('How much plant debris can you see?','¿Cuántos restos vegetales ves?',{
    light:['A few leaves or marks where leaves rested','Unas pocas hojas o marcas donde estuvieron'],
    heavy:['Thick piles or a large amount of leaves, twigs, or branches','Montones gruesos o muchas hojas, ramitas o ramas'],
    unknown:['I cannot see enough to judge the amount or material','No veo lo suficiente para saber cuánto hay o qué es'],
  },['Answer from the deck. Do not enter the water or reach into a hidden pile to check.','Responde desde el borde. No entres en el agua ni metas la mano en un montón que no ves.']),
  debrisSource:question('What else may have entered with the debris?','¿Qué más pudo entrar con los restos?',{
    ordinary:['Only leaves, branches, or ordinary yard dirt; no sign of floodwater or a spill','Solo hojas, ramas o tierra normal del jardín; sin señales de inundación ni derrame'],
    outside:['Floodwater, sewage, or water from a street or drain may have entered','Pudo entrar agua de inundación, aguas residuales o agua de la calle o un desagüe'],
    chemical:['Fuel, pesticides, or another chemical may have entered','Pudo entrar combustible, pesticidas u otro producto químico'],
    unknown:['I cannot confirm what entered','No puedo confirmar qué entró'],
  },['Use what you already know from dry ground. Do not touch, smell closely, or sample unknown water.','Usa lo que ya sabes desde suelo seco. No toques el agua desconocida, no te acerques para olerla ni tomes muestras.']),
};
function result(id,title,reason,plan,extra={}){
  return {status:'stop',assessment:{id,title,reason,plan,status:'stop',requiresChecklist:true,editable:true,darkWaterRevision:1,alternatives:[],...extra}};
}
export function unidentifiedWater({dark=false,debris=false}={}){
  return result(debris?'debris-review':'unknown-source-water',
    tr(debris?'Identify the debris before cleaning':dark?'Find the cause before treating dark water':'Find out what entered before cleanup',debris?'Identifica los restos antes de limpiar':dark?'Averigua la causa antes de tratar el agua oscura':'Averigua qué entró antes de limpiar'),
    tr(debris?'The amount or material is unclear. There is not enough evidence to choose ordinary leaf cleanup.':'Your answers do not establish a safe cause for this water. Appearance alone does not confirm algae or metals.',debris?'No se conoce bien la cantidad o el material. No hay suficientes pistas para elegir una limpieza normal de hojas.':'Tus respuestas no permiten establecer una causa segura. El aspecto por sí solo no confirma algas ni metales.'),[
      step('dark-keep-out','Keep everyone out','Impide el acceso',[
        paragraph('Keep people and pets out. Stay on the deck. Do not enter the water to inspect the floor or collect debris.','Impide el acceso a personas y mascotas. Quédate en el borde. No entres para mirar el fondo ni recoger restos.'),
      ]),
      step('dark-pause','Pause cleanup and extra chemicals','Pausa la limpieza y más productos',[
        bullets(
          ['Leave unknown water and debris untouched. Do not vacuum or add shock just to change the color.','No toques el agua ni los restos desconocidos. No aspires ni añadas cloro de choque solo para cambiar el color.'],
          ['Do not start equipment or take water samples until safe access and the source have been checked. Never step into standing water to reach a switch.','No pongas el equipo en marcha ni tomes muestras hasta comprobar el acceso seguro y la procedencia. Nunca pises agua acumulada para llegar a un interruptor.'],
          ['Do not drain or lower the pool while groundwater is high or unknown.','No vacíes ni bajes el nivel si el agua del terreno está alta o se desconoce su nivel.'],
        ),
      ]),
      step('dark-source','Get the source checked','Pide que revisen la procedencia',[
        paragraph('Ask a pool professional which tests and cleanup fit what may have entered. Tell them about any floodwater, sewage, fuel, pesticides, or recent pool products. Keep equipment reached by floodwater off until a licensed electrician clears it.','Pregunta a un profesional qué pruebas y limpieza corresponden a lo que pudo entrar. Indica si hubo inundación, aguas residuales, combustible, pesticidas o productos de piscina recientes. Mantén apagado el equipo alcanzado por agua hasta que lo autorice un electricista autorizado.'),
      ]),
      step('verify','Update the diagnosis when the source is known','Actualiza el diagnóstico cuando conozcas la procedencia',[
        paragraph('Once the source and safe cleanup are confirmed, choose Review these checks below. Use Update observations if what you see has changed. Follow the matching treatment and check Swim Status before swimming. Clear-looking water alone does not complete cleanup.','Cuando se conozcan la procedencia y la limpieza segura, pulsa Revisar estas comprobaciones abajo. Usa Actualizar observaciones si ha cambiado lo que ves. Sigue el tratamiento correspondiente y revisa el estado de baño antes de nadar. Que el agua parezca clara no completa la limpieza.'),
      ]),
    ],{safety:true,unidentifiedWater:true,requiresRestorationReview:true});
}
export function heavyPlantDebris(id,answers,{storm=false}={}){
  const d=answers.details??{};
  const plant=(['PT-005','PT-007'].includes(id)&&answers.clue==='leaves'
    &&['surface','settles','tint'].includes(d.stainCheck))
    ||d.debris==='leaves'&&answers.clue!=='lighting'&&d.tintSample!=='lighting';
  const stormPlants=storm&&['large','both'].includes(d.rainDebris);
  if(!plant&&!stormPlants)return null;
  // Preserve named metals and the growth/metal questions for persistent water tint.
  if(plant&&d.stainCheck==='tint'&&!d.metals)return null;
  if([d.metals,d.greenMetals,d.metalIdentity].some(value=>['copper','iron','manganese','multiple','confirmed','source'].includes(value)))return null;
  if(!Object.hasOwn(debrisQuestions.debrisLoad.options,d.debrisLoad))return {status:'stop',question:'debrisLoad'};
  if(d.debrisLoad==='light')return null;
  if(d.debrisLoad==='unknown')return unidentifiedWater({debris:true});
  const ordinaryStorm=storm&&answers.hazard==='none'&&d.rainDebris!=='suspicious'&&
    ([d.rainSource,d.contaminant].some(source=>['rain','yard'].includes(source))
     ||id==='PT-012'&&['rain','yard'].includes(answers.clue));
  const source=d.debrisSource??(ordinaryStorm?'ordinary':undefined);
  if(!Object.hasOwn(debrisQuestions.debrisSource.options,source))return {status:'stop',question:'debrisSource'};
  if(source!=='ordinary')return unidentifiedWater({debris:true});
  if(!['none','wet'].includes(d.rainEquipment))return {status:'stop',question:'rainEquipment'};
  // Wet equipment is intercepted by the global hazard evaluation.
  if(d.rainEquipment==='wet')return null;
  return result('heavy-plant-debris',tr('Heavy leaves and debris need removal','Hay que retirar muchas hojas y restos'),
    tr('You reported a heavy load of identifiable plant debris and no sign of contaminated runoff. Remove the bulk first. This does not prove why the water changed color.','Indicaste muchos restos vegetales reconocibles y sin señales de escorrentía contaminada. Retira primero lo más grueso. Esto no demuestra por qué cambió el color del agua.'),[
      step('debris-keep-out','Keep everyone out during cleanup','Impide el acceso durante la limpieza',[
        paragraph('Work from dry ground. Keep people and pets out, especially while the deepest floor is hidden. If the material looks unfamiliar or you notice floodwater or a spill, stop and update the observations.','Trabaja desde suelo seco. Impide el acceso a personas y mascotas, sobre todo si no se ve el fondo. Si los restos no se reconocen o ves agua de inundación o un derrame, para y actualiza las observaciones.'),
      ]),
      step('debris-lift','Lift out the large debris first','Retira primero los restos grandes',[
        bullets(
          ['From the deck, use a long-handled leaf rake or net for reachable leaves and branches. Do not enter cloudy water.','Desde el borde, usa una red de mango largo para sacar las hojas y ramas que alcances. No entres en agua turbia.'],
          ['Remove thick piles before using a vacuum or robot. Large debris can block them. Get help for heavy objects or piles you cannot safely reach.','Retira los montones antes de usar el limpiafondos o robot. Los restos grandes pueden atascarlos. Pide ayuda para objetos pesados o montones que no alcances con seguridad.'],
        ),
      ]),
      step('filter','Filter only with safe, normal flow','Filtra solo con equipo seguro y caudal normal',[
        bullets(
          ['Confirm the equipment is safe and the return jets have normal flow. Do not run a dry, damaged, or flooded pump.','Confirma que el equipo es seguro y las boquillas tienen caudal normal. No uses una bomba sin agua, dañada o inundada.'],
          ['Turn the pump off before emptying a skimmer basket. Use the equipment manual for any pump-basket or filter work.','Apaga la bomba antes de vaciar el cesto del skimmer. Consulta el manual para trabajar en el cesto de la bomba o el filtro.'],
          ['Once the bulk is gone, use suitable equipment for the remaining visible debris. Watch filter pressure and clean at the manual’s limit. Stop if water flow drops.','Tras retirar lo más grueso, usa equipo adecuado para los restos visibles. Vigila la presión y limpia al llegar al límite del manual. Para si baja el caudal.'],
        ),
      ],['filter-reading']),
      {key:'readings',title:waterTests.title,body:waterTests},
      step('verify','Recheck the pool after cleanup','Revisa la piscina tras limpiar',[
        paragraph('Keep cleaning if debris or cloudiness remain. Save fresh water-test results in Weekly Test and check that flow is normal and the deepest floor is visible. If the color stays after debris removal, use Update observations to check other causes. Use Verification to confirm the outcome. Check Swim Status before swimming.','Sigue limpiando si quedan restos o turbidez. Guarda resultados recientes en Análisis semanal y comprueba el caudal y la visibilidad del fondo. Si sigue el color tras retirar los restos, usa Actualizar observaciones para revisar otras causas. Usa Verificación para confirmar el resultado. Revisa el estado de baño antes de nadar.'),
      ]),
    ],{debrisCare:true,requiresNormalFlow:true});
}
