// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {darkSpotsAboveStep} from './surface-location.js';

// Descriptive triage: neither a color nor a photo identifies mold.
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)]))});
const step=(key,en,es,body,translation,extra={})=>({key,title:tr(en,es),body:tr(body,translation),...extra});
export const spotEntries={'SPOT-BLACK':{title:tr('Black spots or suspected mold','Puntos negros o posible moho'),searchHint:tr('Looking for “black mold”? Start here.','¿Buscas «moho negro»? Empieza aquí.'),art:'greenSpot',group:'growth'}};
export const isSpotEntry=id=>Object.hasOwn(spotEntries,id);
export const spotQuestions={
 bsPlace:q('Where are the dark spots?','¿Dónde están los puntos oscuros?',{underwater:['Underwater walls or floor','Paredes o fondo bajo el agua'],grout:['Tile or grout','Azulejos o juntas'],liner:['Pool liner','Lámina de la piscina'],steps:['Steps','Escalones'],waterline:['At the waterline','En la línea del agua'],cover:['Pool cover','Cubierta'],deck:['Deck or patio','Terraza o patio'],equipment:['On or near equipment','Sobre el equipo o cerca de él'],unknown:['I cannot locate them safely','No puedo ubicarlos con seguridad']}),
 bsWet:q('Where do you see the dark spots?','¿Dónde ves los puntos oscuros?',{yes:['Underwater only','Solo bajo el agua'],no:['Above the water only','Solo por encima del agua'],line:['Right at the waterline','Justo en la línea del agua'],both:['Both above and below the waterline','Por encima y por debajo de la línea del agua'],unknown:['I cannot tell from a safe place','No lo distingo desde un lugar seguro']}),
 bsSource:q('Did it appear after a spill, flood, or pool product?','¿Apareció después de un derrame, inundación o producto?',{none:['No known spill or recent product change','No conozco derrames ni cambios de producto'],product:['After a pool product was added','Tras añadir un producto de piscina'],flood:['Floodwater, sewage, or unknown runoff','Inundación, aguas residuales o escorrentía desconocida'],mixed:['Pool chemicals mixed together in a container or feeder','Se mezclaron productos en un recipiente o dosificador']}),
 bsLook:q('Which description fits what you have already seen?','¿Qué describe lo que ya has visto?',{spots:['Small, attached black or very dark spots','Pequeños puntos negros o muy oscuros adheridos'],film:['A spreading film or fuzzy-looking patches','Película que se extiende o parches de aspecto velloso'],flat:['A flat stain with no visible growth','Mancha plana sin crecimiento visible'],loose:['Loose leaves, dirt, or particles','Hojas, tierra o partículas sueltas'],damage:['Peeling, cracks, or worn material','Descamación, grietas o material gastado'],unknown:['None of these is clear','No distingo ninguna de estas opciones']}),
 bsHistory:q('What happened over time or after earlier cleaning?','¿Qué ocurrió con el tiempo o después de una limpieza anterior?',{first:['First time seen; no cleaning result to report','Primera vez; no tengo resultados de limpieza'],returns:['It returned after earlier cleaning','Volvió después de una limpieza anterior'],spreads:['It has spread or formed more patches','Se extendió o aparecieron más parches'],stays:['The same flat mark stayed after cleaning','Quedó la misma mancha plana tras limpiar'],gone:['Earlier cleaning removed it and it has not returned','Una limpieza anterior lo quitó y no volvió'],unknown:['I do not know','No lo sé']}),
 bsFinish:q('What surface is affected? Use records if needed.','¿Qué superficie está afectada? Usa documentos si hace falta.',{tile:['Tile or grout','Azulejos o juntas'],plaster:['Concrete or plaster','Hormigón o revoco'],pebble:['Pebble finish','Acabado de áridos'],fiberglass:['Fiberglass','Fibra de vidrio'],vinyl:['Vinyl liner','Lámina de vinilo'],other:['Another known finish','Otro acabado conocido'],unknown:['I need to check','Necesito comprobarlo']}),
 bsEvidence:q('What happened when you brushed a small underwater spot?','¿Qué pasó al cepillar un punto pequeño bajo el agua?',{brushed:['The raised dark spots stayed attached or grew back','Los puntos oscuros elevados siguieron adheridos o volvieron a crecer'],smudge:['Some dark material brushed off, but a raised spot stayed','Al cepillar se soltó parte del material oscuro, pero quedó un punto elevado'],stain:['Only a flat stain stayed on the surface','Solo quedó una mancha plana en la superficie'],loosened:['The material lifted off like loose dirt','El material se soltó como suciedad'],damage:['The finish is peeling, cracked, or lifting','El acabado se pela, se agrieta o se levanta'],none:['I have not checked yet, or I cannot tell','Todavía no lo he comprobado o no lo distingo']}),
 bsFlow:q('From your usual checks, is pool circulation normal?','Según tus comprobaciones habituales, ¿circula el agua con normalidad?',{normal:['Yes, the equipment is safe and flow is normal','Sí: el equipo es seguro y el caudal es normal'],weak:['No, flow is weak or stopped','No: el caudal es débil o está parado'],unknown:['I need a safe equipment check','Necesito una comprobación segura del equipo']}),
 bsMaterial:q('What is the above-water material?','¿De qué material es la zona fuera del agua?',{hard:['A sealed, hard surface that does not absorb water','Superficie sellada y dura que no absorbe agua'],porous:['Bare concrete, wood, fabric, grout, or another absorbent material','Hormigón sin sellar, madera, tela, juntas u otro material absorbente'],unknown:['I have not found the material in my surface records','No he encontrado el material en mis documentos']}),
 bsSize:q('How much is affected, based on what you can safely see?','Según lo que ves con seguridad, ¿cuánto está afectado?',{small:['One area smaller than about 3 by 3 feet (under 10 square feet)','Una zona menor de unos 0,9 por 0,9 m (menos de 0,9 m²)'],large:['A larger area, several areas, or hidden damage','Una zona mayor, varias zonas o daños ocultos'],unknown:['I cannot estimate safely','No puedo estimarlo con seguridad']}),
 bsMoisture:q('Can the area dry between uses?','¿Puede secarse la zona entre usos?',{fixed:['Yes. There is no ongoing leak or wet spot.','Sí. No hay una fuga activa ni humedad persistente.'],ongoing:['No. It stays wet or keeps leaking.','No. Sigue mojada o hay fugas.'],unknown:['I have not found what keeps it wet.','No he encontrado qué la mantiene mojada.']}),
 bsManual:q('Can you follow the surface maker’s cleaning directions safely?','¿Puedes seguir con seguridad la limpieza indicada por el fabricante?',{yes:['Yes, the cleaner and method fit this surface; I can keep runoff out of the pool and use gloves, sealed goggles and an N95 mask','Sí: limpiador y método son adecuados; puedo evitar vertidos a la piscina y usar guantes, gafas cerradas y mascarilla N95'],no:['No, or I have health concerns or cannot use that protection','No, tengo problemas de salud o no puedo usar esa protección']}),
 bsCleared:q('Has the qualified specialist completed the needed surface cleanup or repair and addressed the moisture source?','¿El especialista completó la limpieza o reparación necesaria y solucionó el origen de la humedad?',{yes:['Yes, they confirmed the area can be used','Sí: confirmó que puede usarse la zona'],no:['Not yet','Todavía no']}),
};
const ask=question=>({status:'stop',question});
const has=(d,k)=>Object.hasOwn(spotQuestions[k].options,d[k]);
const finish=step('verify','Check the area again','Vuelve a revisar la zona','Compare the area after cleanup or repair. Check whether the spots spread or return. Let surfaces above the water dry fully. Check Swim Status before swimming.','Compara la zona tras limpiar o reparar. Comprueba si los puntos se extienden o vuelven. Deja que las superficies por encima del agua se sequen por completo. Revisa el estado de baño antes de nadar.');
const underwaterCheckResults=[
 tr('Raised dark dots stay or come back. Choose that answer in **Report what changed**. The app will check for black algae and whether the pool is ready to treat.',
  'Los puntos oscuros elevados siguen o vuelven. Elige esa respuesta en **Indica qué cambió**. La app comprobará si parecen algas negras y si la piscina está lista para tratarse.'),
 tr('A flat mark stays. Choose the flat-mark answer. The app will guide you to a stain test made for your finish.',
  'Queda una marca plana. Elige esa respuesta. La app te guiará a una prueba de manchas apta para tu acabado.'),
 tr('The mark lifts like dirt, or the finish peels or cracks. Report what happened. Each result has its own cleanup or repair plan.',
  'La marca se suelta como suciedad o el acabado se pela o agrieta. Indica qué pasó. Cada resultado tiene su propio plan de limpieza o reparación.'),
];
const underwaterRecheck={key:'verify',title:tr('Report what the underwater spots did','Indica qué pasó con los puntos bajo el agua'),
 body:{...tr(underwaterCheckResults.map(item=>item.en).join(' '),underwaterCheckResults.map(item=>item['es-ES']).join(' ')),blocks:[{items:underwaterCheckResults}]},infoCards:['dark-spots']};
function result(id,title,reason,plan,extra={}){return {status:'stop',assessment:{id,title:tr(...title),reason:tr(...reason),status:'stop',plan,alternatives:[],spotCare:true,noDosing:true,requiresChecklist:true,editable:true,...extra}};}
function specialistReview(reason,kind,d,repair){return result('spot-'+kind,['The affected surface needs repair or special cleanup','La superficie afectada necesita reparación o limpieza especial'],reason,[
 step('spot-protect','Keep the affected area out of use','Evita usar la zona afectada','Do not disturb it for a test. Do not pressure-wash, dry-brush, or add mold cleaner to pool water. Keep cleaners away from pool chemicals.','No lo remuevas para comprobarlo. No uses agua a presión ni cepilles en seco, ni añadas limpiador de moho al agua. Separa los limpiadores de los productos de piscina.',{infoCards:['dark-spots']}),
 step('spot-check',repair?'Arrange the repair':'Arrange surface cleanup',repair?'Organiza la reparación':'Organiza la limpieza de la superficie',repair
  ?'Have the service provider for the affected finish, cover, or equipment inspect the damage. Keep a damaged cover or equipment off and leave its parts closed.'
  :'Ask a mold or water-damage specialist to check the material and the source of moisture. If the problem involves a safety cover or electrical equipment, use the service provider for that item.',
 repair
  ?'Pide al servicio del acabado, cubierta o equipo afectado que revise el daño. Deja fuera de uso la cubierta o el equipo dañado y no abras sus piezas.'
  :'Pide a un especialista en moho o daños por agua que revise el material y el origen de la humedad. Si afecta a una cubierta de seguridad o a un equipo eléctrico, usa el servicio de ese artículo.',{requirement:d.bsCleared==='yes'?undefined:{question:'bsCleared',text:tr('Update this check after the specialist finishes.','Actualiza esta comprobación cuando termine el especialista.')}}),finish,
 ],{requiresRestorationReview:d.bsCleared!=='yes',confirmation:tr('The surface-specific cleanup or repair and moisture control are complete.','Se completaron la limpieza o reparación específica y el control de humedad.'),clearanceQuestion:tr('Has the qualified specialist finished the surface cleanup or repair and confirmed the area is safe to use?','¿El especialista terminó la limpieza o reparación y confirmó que puede usarse la zona?')});}
function observeSpots(kind,reason,body,question,{hold=true}={}){
 return result('spot-'+kind,['Check the spot before choosing a cleaner','Revisa la marca antes de elegir un limpiador'],reason,[
  step('spot-check','Check the mark and its surface','Revisa la marca y su superficie',...body,{infoCards:['dark-spots','surface-marks','surface-finish']}),
  finish,
 ],{requiresRestorationReview:hold,ownerRecheckQuestion:question});
}
function underwaterCheck(d){
 const smooth=['vinyl','fiberglass','other'].includes(d.bsFinish);
 const known=d.bsFinish!=='unknown';
 return result(smooth?'spot-liner':'spot-underwater',['Check how the underwater spots respond','Comprueba cómo responden las marcas bajo el agua'],[
   'Use the finish and how the spots change to tell apart growth, a stain, and loose debris.',
   'Usa el acabado y los cambios en las marcas para distinguir crecimiento, manchas y residuos sueltos.',
 ],[
  step('spot-check',known?'Brush one small reachable spot':'Find the finish in your pool records',known?'Cepilla una zona pequeña que alcances':'Busca el acabado en los documentos de la piscina',
   known?'From the deck, use a soft pool brush made for your finish. Gently brush one small spot. Look for a mark that lifts, stays flat, or stays raised. Leave torn or peeling areas alone. Take a photo to compare the same spot later.':'Check the pool records for the finish at the spot. Take a photo from the deck so you can compare later. Wait to brush or clean until you know what the finish allows.',
   known?'Desde el borde, usa un cepillo suave apto para tu acabado. Cepilla con suavidad un punto pequeño. Mira si la marca se suelta, queda plana o sigue elevada. Deja en paz las zonas rotas o peladas. Haz una foto para comparar el mismo punto más tarde.':'Busca en los documentos el acabado de esa zona. Haz una foto desde el borde para comparar después. Espera a saber qué permite el acabado antes de cepillar o limpiar.',{infoCards:['dark-spots','surface-finish','black-algae-untreated']}),
  step('spot-water-test','Test the pool water','Analiza el agua de la piscina','Save free chlorine, pH, and stabilizer (CYA) in Weekly Test. Check whether the spots spread or return. If a mark stays flat, choose the stain path before using a remover.','Guarda el cloro libre, pH y estabilizante (CYA) en Análisis semanal. Fíjate si las marcas se extienden o vuelven. Si una queda plana, elige la ruta de manchas antes de usar un quitamanchas.',{infoCards:['water-tests']}),
  known?underwaterRecheck:step('verify','Report the finish before treating','Indica el acabado antes de tratar','Use **Report what changed** once you know the finish. Keep swimmers out while you check the underwater spots.','Pulsa **Indica qué cambió** cuando sepas el acabado. No permitas el baño mientras revisas los puntos bajo el agua.'),
 ],{requiresRestorationReview:true,ownerRecheckQuestion:known?'bsEvidence':'bsFinish'});
}
export function spotAssessment(id,answers,settings={}){
 if(!isSpotEntry(id))return null;const d=answers.details??{};
 if(!has(d,'bsPlace'))return ask('bsPlace');
 if(!has(d,'bsSource'))return ask('bsSource');
 if(d.bsSource==='mixed')return {hazard:'fumes'};
 if(d.bsSource==='flood')return {delegate:{id:'PT-012',answers:{...answers,hazard:'contamination',details:{...d,contaminant:'unknown',rainSource:'unknown'}}}};
 let wet=['underwater','liner'].includes(d.bsPlace);
 if(['grout','steps','waterline'].includes(d.bsPlace)){if(!has(d,'bsWet'))return ask('bsWet');wet=d.bsWet==='yes';if(d.bsWet==='unknown')return observeSpots('location',['The location is unclear.','No está clara la ubicación.'],['Check from the deck when the light is better. Note whether the mark is above, at, or below the waterline.','Mira desde el borde cuando haya mejor luz. Anota si la marca está encima, en la línea del agua o debajo.'],'bsWet');}
 if(!has(d,'bsLook'))return ask('bsLook');
 if(!has(d,'bsHistory'))return ask('bsHistory');
 if(d.bsHistory==='gone')return result('spot-not-returned',['No returning material was reported','No se indicó que volviera el material'],['Earlier cleaning removed the material and it has not returned. This does not identify what it was or call for another chemical treatment.','La limpieza anterior quitó el material y no volvió. Esto no identifica qué era ni exige otro tratamiento químico.'],[
  step('spot-watch','Follow the surface maker’s normal care','Sigue los cuidados normales del fabricante','Do not repeat cleaners or shock only because an old mark looked black.','No repitas limpiadores ni choque solo porque una marca anterior parecía negra.'),
  step('spot-recheck','Watch for dampness or new damage','Vigila humedad o daños nuevos','Look from a safe place. Keep above-water areas dry. If material returns or the finish changes, update these observations before more treatment.','Mira desde un lugar seguro. Mantén secas las zonas fuera del agua. Si vuelve el material o cambia el acabado, actualiza las observaciones antes de tratar de nuevo.'),finish,
 ]);
 if(wet){
  if(!has(d,'bsFinish'))return ask('bsFinish');
  const delegate=(target,extra={},clue='')=>({delegate:{id:target,answers:{...answers,flow:d.bsFlow??answers.flow,clue,details:{...d,...extra}}}});
  if(d.bsSource==='product')return delegate('PT-009',{},'local');
  if(d.bsLook==='damage'||d.bsEvidence==='damage')return delegate('SURF-FINISH',{sfFocus:'finish',sfFinish:d.bsFinish});
  if(d.bsLook==='flat'||d.bsHistory==='stays')return delegate('SURF-MARK',{sfFocus:'stain',sfFinish:d.bsFinish});
  if(d.bsLook==='loose'||d.bsEvidence==='loosened'){if(!has(d,'bsFlow'))return ask('bsFlow');return delegate('PT-001',{sample:'settles',cloudTrigger:'debris'});}
  const previouslyIdentified=d.bsEvidence==='identified';
  if(!has(d,'bsEvidence')&&!previouslyIdentified)return ask('bsEvidence');
  if(d.bsEvidence==='stain')return delegate('SURF-MARK',{sfFocus:'stain',sfFinish:d.bsFinish});
  const hardFinish=['tile','plaster','pebble'].includes(d.bsFinish);
  const spreadOrReturn=['spreads','returns'].includes(d.bsHistory);
  const attached=d.bsEvidence==='brushed'&&hardFinish||d.bsEvidence==='smudge'&&d.bsFinish!=='unknown'&&spreadOrReturn;
  if(d.bsLook==='spots'&&(attached||previouslyIdentified&&d.bsFinish!=='unknown')){
   if(!has(d,'bsFlow'))return ask('bsFlow');
   return delegate('PT-003',{growthObserved:'yes',algaeColor:'black',blackAlgaeFinish:d.bsFinish},'recurring');
  }
  return underwaterCheck(d);
 }
 if(d.bsLook==='damage')return specialistReview(['The mark may be part of damage to the affected surface.','La marca puede formar parte de un daño en la superficie.'],'damage',d,true);
 if(d.bsPlace==='equipment')return observeSpots('equipment',[
   'A mark on equipment can be dirt, a stain, or a sign that water is leaking.',
   'Una marca en el equipo puede ser suciedad, una mancha o señal de una fuga.',
 ],[
   'Compare the outside of the equipment with a photo and look for a drip, crack, or new wet area. Leave covers closed. If the equipment leaks, is cracked, or water reaches wires, report that fault. Clean a dry outside surface only as its manual allows.',
   'Compara el exterior del equipo con una foto y busca goteos, grietas o una zona mojada nueva. Deja las tapas cerradas. Si hay una fuga o grieta, o el agua llega a los cables, indica ese problema. Limpia una superficie exterior seca solo como permita su manual.',
 ],'bsLook');
 if(d.bsPlace==='cover')return observeSpots('cover',[
   'A mark on a cover needs care for that cover material.',
   'Una marca en la cubierta requiere cuidados adecuados para su material.',
 ],[
   'Find the cover guide. Use its normal cleaning method on a spot you can reach from the deck. Let it dry as directed. Leave the cover in place if it sticks, sags, or has pooled water. Use the cover problem checklist if it is torn or will not move as usual.',
   'Busca la guía de la cubierta. Usa su método normal de limpieza en una zona que alcances desde el borde. Déjala secar como indica la guía. No muevas la cubierta si está atascada, hundida o tiene agua encima. Usa la lista de problemas de cubierta si está rota o no se mueve como siempre.',
 ],'bsLook');
 if(d.bsPlace==='unknown')return observeSpots('location',['The location is unclear.','No está clara la ubicación.'],['Use a photo and the surface records to locate the mark. Recheck when you can see it clearly.','Usa una foto y los documentos para localizar la marca. Vuelve a mirar cuando puedas verla bien.'],'bsPlace');
 if(d.bsSource==='product')return observeSpots('product',['A pool-product residue can look like growth.','Un residuo de producto puede parecer crecimiento.'],['Check the exact product label for cleanup on this surface. Keep any residue out of the pool. If concentrated products may have mixed, report that before cleaning.','Consulta la etiqueta exacta para limpiar esa superficie. Mantén los residuos fuera de la piscina. Si pudieron mezclarse productos concentrados, indícalo antes de limpiar.'],'bsSource');
 if(d.bsLook==='flat'||d.bsLook==='loose')return observeSpots('mark',['A flat mark or loose material can be a stain or debris.','Una marca plana o material suelto puede ser mancha o suciedad.'],['Pick up ordinary loose debris. For a flat stain, check which mild cleaner the surface guide allows and try it on a small area. Keep the wash water out of the pool.','Recoge los residuos sueltos. Para una mancha plana, consulta qué limpiador suave permite la guía del acabado y pruébalo en una zona pequeña. Mantén el agua de limpieza fuera de la piscina.'],'bsLook',{hold:false});
 if(d.bsLook==='unknown')return observeSpots('mark',['The mark is hard to describe yet.','La marca aún es difícil de describir.'],['Compare the spot with the examples in the info card. Check whether it is flat, loose, fuzzy, or part of a damaged finish.','Compara la marca con los ejemplos de la ficha. Fíjate si es plana, suelta, vellosa o parte de un acabado dañado.'],'bsLook');
 if(!has(d,'bsMaterial'))return ask('bsMaterial');if(!has(d,'bsSize'))return ask('bsSize');if(!has(d,'bsMoisture'))return ask('bsMoisture');
 if(d.bsSize==='large'||d.bsMaterial==='porous')return specialistReview(['The reported area is large, hidden, or on a surface that absorbs water.','La zona indicada es grande, está oculta o absorbe agua.'],'surface',d,false);
 if(d.bsMaterial==='unknown'||d.bsSize==='unknown')return observeSpots('surface',['Check the size and material to choose the right cleaning plan.','Comprueba el tamaño y el material para elegir cómo limpiar.'],['Check your surface records. From the deck, estimate the total size of the patches and report what you find.','Consulta los documentos del acabado. Desde el borde, calcula cuánto ocupan los parches e indica qué ves.'],d.bsMaterial==='unknown'?'bsMaterial':'bsSize');
 if(d.bsMoisture!=='fixed')return observeSpots('moisture',['The patch may return while the area stays damp.','La mancha puede volver mientras la zona siga húmeda.'],['Look for sprinkler spray, splash water, trapped water, or a visible leak. Redirect easy sources of wetting and let the area dry. If the source is hidden or the area cannot dry, have a water-damage specialist check it.','Busca agua de riego, salpicaduras, agua atrapada o una fuga visible. Aparta lo que moje la zona y deja que se seque. Si el origen está oculto o no puede secarse, pide una revisión a un especialista en daños por agua.'],'bsMoisture');
 if(!has(d,'bsManual'))return ask('bsManual');if(d.bsManual!=='yes')return observeSpots('method',['This cleanup needs the right method and protection.','Esta limpieza necesita el método y la protección adecuados.'],['Check the surface guide for damp cleaning and the protection in the info card. If you have a health concern or cannot use the protection, leave the cleanup to someone who can.','Consulta la guía del acabado para la limpieza húmeda y la protección de la ficha. Si tienes un problema de salud o no puedes usar esa protección, deja que la limpieza la haga alguien que sí pueda.'],'bsManual');
 return result('spot-small-surface',['Possible mold on a small above-water surface','Posible moho en una pequeña superficie fuera del agua'],['The spot is on a small, hard surface you can reach outside the pool water. The steps below apply to surfaces that do not soak up water.','La mancha está en una superficie pequeña, dura y accesible fuera del agua. Los pasos siguientes se aplican a superficies que no absorben agua.'],[
 step('spot-protect','Set up for a damp wipe','Prepárate para limpiar con un paño húmedo','Keep people and pets away from the work area. Check the finish guide. Gather two cloths and a towel. Skip dry brushing, sprays, and pressure washers.','Aleja a personas y mascotas de la zona. Consulta la guía del acabado. Prepara dos paños y una toalla. Evita el cepillado en seco, los aerosoles y el agua a presión.',{infoCards:['surface-mold']}),
 {...darkSpotsAboveStep,key:'spot-clean'},
 step('spot-dry','Fix what keeps the area wet','Corrige lo que mantiene la zona mojada','Move sprinklers away from the spot. Let towels and covers dry before you store them. Check for a leak if the area stays wet. If dirty water entered the pool, use Update observations to report it.','Aparta los aspersores de la zona. Deja secar las toallas y cubiertas antes de guardarlas. Busca una fuga si la zona sigue mojada. Si entró agua sucia en la piscina, indícalo en Actualizar observaciones.'),
 step('verify','Check the dry surface the next day','Revisa la superficie seca al día siguiente','Compare the same spot after it dries and again the next day. If the patch comes back, spreads, or reaches below the waterline, use Update observations.','Compara el mismo punto cuando se seque y al día siguiente. Si la mancha vuelve, se extiende o llega por debajo del agua, usa Actualizar observaciones.'),
 ],{alternatives:[tr('A fixed stain or worn surface may look similar.','Una mancha fija o una superficie gastada pueden parecerse.')]});
}
