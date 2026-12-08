// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {reuseEquipmentObservations} from './interview-equipment.js';
import {floodGuide} from './flood-care.js';
import {filterCleaningPoint} from './filter-flow-guidance.js';
import {pumpFlowStop,pumpSkimmerStep,pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues} from './pump-water-checks.js';
import {eventInterviewEntries,reportedPoolEvents,priorityPoolEvent,linkedEventTest,rainAccessNotice,rainWaterCheck,busySwimWaterCheck} from './recent-pool-events.js';
import {fireAssessment,hasFireReport} from './fire-care.js';
import {hasSurfaceBubbles,jetCaseTitle} from './jet-care.js';
import {pumpObservation,coordinateProblem,supportIsUrgent} from './problem-coordination.js';
import {animalEntries,animalAssessment,isAnimalEntry} from './animal-care.js';
import {spotEntries,spotAssessment,isSpotEntry} from './spot-care.js';
import {floatingEntries,floatingAssessment,isFloatingEntry,floatingSourceReview,recentProductAssessment,reviewColorAfterCleanup} from './floating-care.js';
import {growthEntries,growthAssessment,isGrowthEntry} from './growth-care.js';
import {saltEntries,saltAssessment,isSaltEntry,saltResult} from './salt-care.js';
import {accessEntries,accessAssessment,isAccessEntry,accessResult} from './access-care.js';
import {surfaceEntries,physicalAssessment,isSurfaceEntry,physicalResult} from './surface-care.js';
import {metalFinding} from './metal-treatment.js';
import {controlEntries,controlAssessment,isControlEntry,controlResult} from './control-care.js';
import {heatingEntries,heatingAssessment,isHeatingEntry,heatingEquipmentResult,heatingLeakResult} from './heating-care.js';
import {cleanerEntries,cleanerAssessment,isCleanerEntry} from './cleaner-care.js';
import {chemistryEntries,chemistryAssessment,isChemistryEntry,savedChemistryTest} from './chemistry-care.js';
import {equipmentEntries,equipmentAssessment,isEquipmentEntry,mechanicalEquipmentResult,equipmentPressureStop} from './equipment-care.js';
import {waterLossEntries,waterLossAssessment,isWaterLossEntry} from './water-loss-care.js';
import {productDoseCheck,needsDoseReactionCheck} from './product-dose-review.js';
import {metalNames,reportedMetal as metalEvidence,combinedMetalCheck} from './metal-evidence.js';
import {particleCheck} from './particle-care.js';
import {confirmedAlgaeRecurrence,phosphateFilterStep,phosphateVerifyStep} from './phosphate-care.js';
import {hasPumpRecoveryOutcome,refineEquipment,refineResidue} from './problem-refinement.js';
import {refineSurface} from './surface-buildup.js';
import {asksSurfaceLocation} from './surface-location.js';
import {algaeSurfaceRoute,colorSurfaceRoute,floatingSurfaceRoute,growthSurfaceRoute,physicalSurfaceRoute,spotSurfaceRoute,whiteSurfaceRoute} from './surface-routing.js';
import {presentationHandoff} from './presentation-handoffs.js';
import {heavyPlantDebris,unidentifiedWater} from './dark-water-care.js';
import {waterTests} from './owner-treatment-copy.js';
import {diagnose, en as bilingual, poolHazards} from './diagnosis.js';

import {nextProblemQuestion,followups} from './visible-diagnosis-questions.js';
import {algaeCare, algaeNames} from './algae-care.js';
import {blackAlgaePlan,blackAlgaeReason,blackAlgaeRevision,blackAlgaeReturn} from './black-algae-care.js';
import {personalizeChlorinePlan} from './chlorine-care.js';
import {householdIncidents,incidentGuides,incidentQuestion} from './pool-incidents.js';
import {checkDisinfection,recordedFilterCleanup} from './disinfection.js';
import {assessMetalFlash} from './metal-flash.js';
import {chemicalReactionGuide,drainClearanceQuestion,recordedChemicalContact,reportedDrainHazard,reportedReactionHazard,reportedReactionSigns,reportedReactionWithDrain} from './chemical-reaction.js';
import {nextSewageQuestion,sewageGuide} from './sewage-care.js';
import {stormWaterTest,stormFiltration,stormRecheck} from './treatment-description.js';

const tr = bilingual;
export const presentations = {
  ...spotEntries,...animalEntries,
  ...floatingEntries,
  ...growthEntries,
  ...chemistryEntries,
  ...saltEntries,
  ...equipmentEntries,
  ...waterLossEntries,
  ...cleanerEntries,
  ...heatingEntries,
  ...controlEntries,
  ...surfaceEntries,
  ...accessEntries,
  'PT-001': { title:tr('Cloudy or hazy water','Agua turbia o con neblina'), art:'haze', group:'clarity' },
  'PT-002': { title:tr('Milky white water','Agua blanca o lechosa'), art:'milky', group:'clarity', clue:'white' },
  'PT-003': { title:tr('Cloudy green water','Agua verde y turbia'), art:'greenHaze', group:'color', clue:'growth' },
  'PT-004': { title:tr('Clear green or turquoise tint','Agua clara con tono verde o turquesa'), art:'green', group:'color', clue:'tint' },
  'PT-005': { title:tr('Yellow or tea-colored water','Agua amarilla o color té'), art:'leaves', group:'color', clue:'plant' },
  'PT-006': { title:tr('Orange or rusty brown water','Agua naranja o marrón óxido'), art:'brownSpot', group:'color', clue:'tint' },
  'PT-007': { title:tr('Very dark brown or blackish water','Agua marrón oscura o negruzca'), art:'brownSpot', group:'color', clue:'plant' },
  'PT-008': { title:tr('Purple or violet water','Agua morada o violeta'), art:'testPair', group:'color', clue:'tint' },
  'PT-009': { title:tr('Cloudy after adding chemicals','Agua turbia tras añadir productos'), art:'bottle', group:'events', clue:'product' },
  'PT-010': { title:tr('Color changed after chlorination','Cambio de color tras añadir cloro'), art:'testCl', group:'events', clue:'chlorination' },
  'PT-011': { title:tr('Cloudy after swimming','Agua turbia después del baño'), art:'swimmers', group:'events', clue:'swim' },
  'PT-012': { title:tr('Muddy after rain','Agua con barro tras la lluvia'), art:'rain', group:'events', clue:'rain' },
};
for(const id of eventInterviewEntries)presentations[id]={...presentations[id],recentEventsInterview:true};

const yesNo = {yes:tr('Yes','Sí'), no:tr('No','No')};
export const sharedQuestions = {
  hazard: {label:tr('Did you notice any of these hazards?','¿Has observado alguno de estos peligros?'), options:{
    none:tr('None observed','Ninguno observado'),
    contamination:tr('Possible floodwater, sewage, a chemical spill, poop, or vomit','Posible inundación, aguas residuales, derrame químico, heces o vómito'),
    fumes:tr('Fumes, unusual heat, splashing, or chemical exposure','Gases, calor extraño, salpicaduras o exposición; algo más que color en el agua'),
    electrical:tr('Electrical hazard near the pool or pump','Peligro eléctrico cerca de la piscina o la bomba'),
    access:tr('An unsafe gate, barrier, pool cover, or entry','Puerta, barrera, cubierta o entrada inseguras'),
    drain:tr('Damaged or missing drain cover','Tapa de desagüe dañada o ausente'),
    fumesDrain:tr('Chemical fumes, a reaction, or exposure, and a damaged or missing drain cover','Gases, reacción o exposición a productos químicos y una tapa de desagüe dañada o ausente'),
  }},
  bottom: {label:tr('Can you clearly see the deepest part from the deck?','¿Ves con claridad la zona más profunda desde el borde?'), options:{...yesNo,unknown:tr('I can’t tell','No lo puedo comprobar')}},
  flow: {label:tr('What do you notice about the pump and return jets?','¿Qué notas en la bomba y las boquillas de retorno?'), options:{
    off:tr('The pump is off','La bomba está apagada'),
    abnormal:tr('The pump is running, but something seems wrong','La bomba funciona, pero algo parece ir mal'),
    normal:tr('Steady movement, as usual for my pool','Movimiento constante, como es habitual en mi piscina'),
    weak:tr('Weaker than usual or uneven flow','Caudal más débil de lo habitual o irregular'),
    noFlow:tr('The pump is running, but no water is coming out of the jets','La bomba funciona, pero no sale agua por las boquillas'),
    unknown:tr('I’m not sure how to judge the flow','No sé cómo valorar el caudal'),
  }},
};

export function sharedObservationKeys(id){
  return isAccessEntry(id)||isAnimalEntry(id)||isSpotEntry(id)
    ?['hazard']:Object.keys(sharedQuestions);
}

export function startProblemInterview(id,answers={}){
  return {
    clue:'',equipmentEntryId:id,...answers,
    ...(sharedObservationKeys(id).length===1?{bottom:answers.bottom??'unknown',flow:answers.flow??'unknown'}:{}),
    primaryQuestionsFirst:true,
    ...(presentations[id]?.recentEventsInterview?{recentEventsInterview:true}:{}),
    recurringSymptomsInterview:true,
    surfaceLocationInterview:true,
  };
}

export const clueQuestions = {
  white: {label:tr('From the deck, what does the milky water look like?','Desde el borde, ¿cómo se ve el agua lechosa?'), options:{
    uniform:tr('Evenly milky across most of the pool, with no visible bubbles or flakes','De aspecto lechoso en casi toda la piscina, sin burbujas ni escamas visibles'),
    surface:tr('White marks or buildup are on the walls, steps, or tiles','Hay marcas o depósitos blancos en paredes, escalones o azulejos'),
    bubbles:tr('Mostly cloudy near the jets, with tiny bubbles','Turbia sobre todo cerca de las boquillas, con burbujas pequeñas'),
    particles:tr('I can see white flakes, grains, or dust','Veo escamas, granos o polvo blanco'),
    afterAlgae:tr('Pale dust remains after treating algae','Queda polvo claro tras tratar las algas'),
    granules:tr('Grains remain where I added a product','Quedan granos donde añadí un producto'),
    none:tr('None of these descriptions fit','Ninguna de estas descripciones coincide'),
  }},
  growth: {label:tr('What growth have you noticed on or around the pool?','¿Qué crecimiento has observado en la piscina o a su alrededor?'), options:{
    recurring:tr('Patches came back after brushing or cleaning','Volvieron después de cepillar o limpiar'),
    brushed:tr('Patches released a colored cloud when brushed','Soltaron una nube de color al cepillarlas'),
    film:tr('I saw a slippery-looking film on a wall or step','Vi una película de aspecto resbaladizo en una pared o un escalón'),
    patches:tr('I see patches but don’t know whether they brush off','Veo manchas, pero no sé si se desprenden al cepillar'),
    afterAlgae:tr('The growth faded after treatment, but fine particles remain','El crecimiento disminuyó tras tratar, pero quedan partículas finas'),
    none:tr('I don’t see patches from the deck','No veo manchas desde el borde'),
  }},
  tint: {label:tr('When do you notice the tint?','¿Cuándo notas ese tono?'), options:{
    lighting:tr('Only in certain light or from certain angles','Solo con cierta luz o desde ciertos ángulos'),
    source:tr('It appeared right after adding rusty-looking water or water known to contain metals','Apareció justo después de añadir agua de color óxido o que ya sabía que contenía metales'),
    colored:tr('I can see it from different sides of the pool','Lo veo desde distintos lados de la piscina'),
  }},
  plant: {label:tr('What best matches what you saw when the water changed color?','¿Qué coincide mejor con lo que viste cuando cambió el color del agua?'), options:{
    leaves:tr('Lots of leaves, twigs, or other plant debris','Muchas hojas, ramitas u otros restos vegetales'),
    soil:tr('A layer of dirt or silt, or sediment stirred into the water','Una capa de tierra o limo, o sedimento removido en el agua'),
    source:tr('Rusty-looking water entered while I was topping up the pool','Entró agua de color óxido mientras rellenaba la piscina'),
    none:tr('None of these, the water changed color without visible debris or a refill','Ninguna de estas opciones, el agua cambió de color sin residuos visibles ni un llenado reciente'),
  }},
  product: {label:tr('What happened when the pool chemicals were added?','¿Qué pasó cuando se añadieron los productos a la piscina?'), options:{
    local:tr('I added one product, and a cloudy patch appeared where it went in','Añadí un producto y apareció una nube turbia donde lo eché'),
    particles:tr('White flakes or grains appeared after adding a calcium, alkalinity, or pH product','Aparecieron escamas o granos blancos tras añadir un producto para el calcio, la alcalinidad o el pH'),
    granules:tr('Grains or powder remain where a product was added','Quedan granos o polvo donde se añadió un producto'),
    multiple:tr('More than one product was added, or I don’t know which product was used','Se añadió más de un producto o no sé cuál se usó'),
    none:tr('None of these describes what happened, or I’m not sure','Ninguna de estas opciones describe lo que pasó o no lo tengo claro'),
  }},
  chlorination: {label:tr('What else happened around the color change?','¿Qué más ocurrió cuando cambió el color?'), options:{
    source:tr('A recent refill with rusty-looking water or water known to contain metals','Un llenado reciente con agua de color óxido o que ya sabía que contenía metales'),
    multiple:tr('Several products were used or one product is unknown','Se usaron varios productos o no sé cuál era uno de ellos'),
    none:tr('No refill or other product around the color change','No hubo un llenado ni otro producto cuando cambió el color'),
  }},
  swim: {label:tr('What did you see when swimming ended?','¿Qué viste cuando terminó el baño?'), options:{
    foam:tr('A layer of foam stays on the water','Una capa de espuma permanece en el agua'),
    film:tr('An oily film or a ring at the waterline','Una película aceitosa o un cerco en la línea de agua'),
    bubbles:tr('Haze mainly by the jets, with tiny bubbles there','Turbidez sobre todo cerca de las boquillas, con burbujas pequeñas'),
    cloud:tr('New cloudiness with no obvious film','Turbidez nueva sin una película visible'),
  }},
  rain: {label:tr('What entered the pool during the storm?','¿Qué entró en la piscina durante la tormenta?'), options:{
    rain:tr('Rain and ordinary leaves or soil blown in from the yard','Lluvia y hojas o tierra del jardín arrastradas por el viento'),
    runoff:tr('Water flowed in over the edge from outside the pool','Entró agua por el borde desde fuera de la piscina'),
    yard:tr('Rainwater ran in from my own yard or planter, with ordinary soil or leaves','Entró agua de lluvia de mi jardín o jardinera, con tierra u hojas normales'),
    unknown:tr('I’m unsure where the dirty water came from','No sé de dónde salió el agua sucia'),
  }},
};

export const observationLabels = {
  'PT-001': {sample:tr('Where is the haze, and can you see bubbles or bits of debris?','¿Dónde está la turbidez y ves burbujas o partículas de residuos?')},
  'PT-004': {clue:tr('When and where do you see the green or turquoise tint?','¿Cuándo y dónde ves el tono verde o turquesa?')},
  'PT-005': {
    clue:tr('What did you see when the water turned yellow or tea-colored?','¿Qué viste cuando el agua se puso amarilla o de color té?'),
    stainCheck:tr('Is the yellow or tea color in the water or on the pool surfaces?','¿El color amarillo o té está en el agua o en las superficies de la piscina?'),
    debris:tr('What was visible in the pool when the water turned yellow or tea-colored?','¿Qué se veía en la piscina cuando el agua se puso amarilla o de color té?'),
  },
  'PT-006': {
    clue:tr('When and where do you see the orange or rusty-brown color?','¿Cuándo y dónde ves el color naranja o marrón óxido?'),
    debris:tr('What was visible in the pool when the orange or rusty-brown color appeared?','¿Qué se veía en la piscina cuando apareció el color naranja o marrón óxido?'),
  },
  'PT-007': {
    clue:tr('What did you see when the water turned dark brown or blackish?','¿Qué viste cuando el agua se puso marrón oscura o negruzca?'),
    stainCheck:tr('Is the dark brown or blackish color in the water or on the pool surfaces?','¿El color marrón oscuro o negruzco está en el agua o en las superficies de la piscina?'),
    debris:tr('What was visible in the pool when it turned dark brown or blackish?','¿Qué se veía en la piscina cuando se puso marrón oscura o negruzca?'),
  },
  'PT-008': {clue:tr('When and where do you see the purple or violet tint?','¿Cuándo y dónde ves el tono morado o violeta?')},
  'PT-009': {sample:tr('What does the cloudiness look like now, after adding the chemicals?','¿Cómo se ve la turbidez ahora, después de añadir los productos?')},
  'PT-010': {products:tr('Which description matches the products used before the water changed color?','¿Qué descripción coincide con los productos usados antes de que cambiara el color del agua?')},
  'PT-011': {
    sample:tr('What does the cloudy water look like after swimming?','¿Cómo se ve el agua turbia después del baño?'),
    sanitizer:tr('What did your free chlorine test show after swimming?','¿Qué indicó tu análisis de cloro libre después del baño?'),
  },
};

const step = (a,b,c,d) => ({title:tr(a,b), body:tr(c,d)});
const steps = {
  inspect: step('Look from the deck','Observa desde el borde','Note whether the water is cloudy through the whole pool or only near a return jet. Recheck the deepest part in daylight.','Fíjate si la turbidez está en toda la piscina o solo junto a una boquilla. Comprueba la zona más profunda con luz natural.'),
  readings:{title:waterTests.title,body:waterTests},
  stormLarge: step('Lift out leaves and branches','Saca las hojas y las ramas','From the deck, use a long-handled leaf rake or net to lift out leaves and sticks. Clear the large pieces before using a vacuum or robotic cleaner.','Desde el borde, retira hojas y ramas con una red de mango largo. Saca las piezas grandes antes de usar el limpiafondos o el robot.'),
  stormSilt: step('Vacuum the settled silt','Aspira el limo depositado','Once normal circulation is confirmed, slowly vacuum visible silt from the floor. '+filterCleaningPoint.en+' Use the filter-cleaning guide for your filter type.','Una vez confirmada la circulación normal, aspira despacio el limo visible del fondo. '+filterCleaningPoint['es-ES']+' Usa la guía de limpieza para tu tipo de filtro.'),
  stormFilter: step('Prepare a 12–24-hour cleanup run','Prepara una limpieza de 12–24 horas','Confirm the equipment is dry and the return jets have normal flow. Empty visible debris from the skimmer basket with the pump off, then restart filtration. Check filter pressure while it catches the fine particles.','Confirma que el equipo está seco y las boquillas tienen un caudal normal. Vacía los restos visibles del cesto del skimmer con la bomba apagada y reinicia la filtración. Revisa la presión mientras recoge las partículas finas.'),
  stormChemistry: {title:stormWaterTest.title,body:stormWaterTest},
  stormCirculate: {title:stormFiltration.title,body:stormFiltration},
  stormVerify: {title:stormRecheck.title,body:stormRecheck},
  flow: step('Check the water coming back into the pool','Comprueba el agua que vuelve a la piscina',
    'Compare the jets at the usual pump speed. Keep the water near the middle of the skimmer opening. With the pump and timer off, check that the skimmer flap moves freely and empty any leaves from the skimmer basket. Restart as the pump manual directs. If the jets stop, turn the pump off and update your observations. Clean the filter when pressure reaches the cleaning point in its manual.',
    'Compara los chorros a la velocidad habitual de la bomba. Mantén el agua cerca de la mitad de la abertura del skimmer. Con la bomba y el temporizador apagados, comprueba que la compuerta del skimmer se mueva libremente y vacía las hojas del cesto. Arranca según el manual. Si se cortan los chorros, apaga la bomba y actualiza tus observaciones. Limpia el filtro cuando la presión alcance el punto de limpieza del manual.'),
  debris: step('Remove loose debris','Retira los restos sueltos','Skim reachable leaves and loose material from the deck. Turn the pump off before emptying the skimmer basket, seat the basket and lid securely, then restart.','Retira las hojas y los restos que alcances desde el borde. Apaga la bomba antes de vaciar el cesto del skimmer, coloca bien el cesto y la tapa y reinicia.'),
  metals: step('Identify which metal is present','Identifica qué metal está presente','Use a pool-water test that identifies copper and iron. Include manganese if it is suspected. Record the name and concentration of each metal detected before choosing a removal product.','Usa una prueba de piscina que identifique cobre y hierro. Incluye manganeso si se sospecha. Anota el nombre y la concentración de cada metal detectado antes de elegir un producto de eliminación.'),
  help: step('Recheck after normal circulation resumes','Vuelve a comprobar cuando se normalice la circulación','Compare flow and filter pressure at the usual pump speed. If flow stays weak after correcting the water level, clearing the skimmer basket, and cleaning the filter, schedule pump service.','Compara el caudal y la presión a la velocidad habitual. Si sigue débil tras corregir el nivel, vaciar el cesto y limpiar el filtro, solicita una revisión de la bomba.'),
  verify: step('Verify with a fresh water test','Verifica con un análisis nuevo','After completing the treatment, keep safe circulation running for the time on the product label. Retest free chlorine, total chlorine, pH, and CYA. Check whether the original problem has cleared. Complete any longer cleanup checkpoint or product waiting period before final verification.','Tras completar el tratamiento, mantén la circulación segura durante el tiempo indicado en la etiqueta. Vuelve a medir cloro libre, cloro total, pH y CYA. Comprueba si desapareció el problema original. Completa cualquier periodo de limpieza o plazo del producto que sea más largo antes de la verificación final.'),
  chlorineDelivery: step(
    'Check how your pool gets chlorine','Comprueba cómo recibe cloro tu piscina',
    'Save your sanitizer type in the pool profile so the plan can match your pool. If you add chlorine by hand, calculate the dose using your pool’s total gallons and current free chlorine level. If you have a saltwater pool, check whether the salt chlorinator is producing chlorine while the pump runs. Look for low-salt or flow alerts. Check the salt reading and restore normal water flow before increasing chlorine output.',
    'Guarda el tipo de desinfectante en el perfil para adaptar el plan a tu piscina. Si añades cloro a mano, calcula la dosis con los galones totales y el cloro libre actual. Si tu piscina es de sal, comprueba si el clorador produce cloro con la bomba en marcha. Busca avisos de sal baja o caudal. Comprueba la sal y restablece el caudal normal antes de aumentar la producción.',
  ),
  highChlorine: step('Pause chlorine additions','Pausa las adiciones de cloro','Free chlorine is above your target. Stop manual additions and reduce or pause the feeder or salt-cell output. Keep normal filtration running. Retest after 4 hours and add no more chlorine until the result is back in your pool’s target range. Do not add neutralizer unless its dose and need are confirmed.','El cloro libre supera tu objetivo. Deja de añadir cloro a mano y reduce o pausa el dosificador o la célula salina. Mantén la filtración normal. Vuelve a medir a las 4 horas y no añadas más hasta recuperar el intervalo objetivo. No añadas neutralizante sin confirmar que hace falta y su dosis.'),
  fineFilter: step('Filter the remaining fine particles','Filtra las partículas finas restantes','With chlorine and water balance in range, run normal filtration for 12–24 hours. Skim floating debris and vacuum any settled material. Clean the filter if pressure rises about 8–10 psi above its clean reading. If the haze remains, update the observations with the fresh readings and any new green color or particles.','Con el cloro y el equilibrio del agua en rango, filtra durante 12–24 horas. Retira los residuos flotantes y aspira los depositados. Limpia el filtro si la presión sube unos 8–10 psi sobre su lectura limpia. Si sigue turbia, actualiza las observaciones con los valores nuevos y cualquier color verde o partícula que aparezca.'),
  lowPH: step('Raise low pH separately','Sube el pH bajo por separado','Use a pool pH increaser when pH is below the pool’s target. Dose for the pool volume, circulate at least 1 hour, and retest before another adjustment. Low pH can corrode equipment and damage surfaces.','Usa un aumentador de pH cuando esté por debajo del objetivo de la piscina. Dosifica según el volumen, haz circular al menos 1 hora y vuelve a medir antes de otro ajuste. Un pH bajo puede corroer el equipo y dañar superficies.'),
  restore: step(
    'Bring free chlorine back into range','Recupera el nivel de cloro libre',
    'Since free chlorine is below your pool’s target, use a chlorine product labeled for your type of pool. Use the label to work out the dose for your pool volume and how much you need to raise free chlorine.',
    'Como el cloro libre está por debajo del objetivo de tu piscina, usa un producto de cloro indicado para tu tipo de piscina. Consulta su etiqueta para calcular la dosis según el volumen de la piscina y cuánto necesitas subir el cloro libre.',
  ),
  algaeWater:{title:algaeCare.chlorine.title,body:algaeCare.chlorine},
  airEntry: step(
    'Check whether the skimmer is drawing air','Comprueba si el skimmer aspira aire',
    'If the bubbles come from a return jet, look from the deck for swirling air at the skimmer. Check that the water reaches the usual operating level and that leaves aren’t blocking the skimmer opening.',
    'Si las burbujas salen de una boquilla de retorno, mira desde el borde si se forma un remolino de aire en el skimmer. Comprueba que el agua llega al nivel habitual de funcionamiento y que las hojas no tapan la entrada del skimmer.',
  ),
  filterPressure: step(
    'Compare pressure with the clean-filter reading','Compara la presión con la del filtro limpio',
    'Compare pressure at the same pump speed and pool/spa mode. Clean the filter when it reaches the cleaning point in the manual, often 8–10 psi above the clean reading. Use the guide for your filter type. Weak flow can also come from other causes.',
    'Compara la presión a la misma velocidad y en el mismo modo. Limpia el filtro cuando llegue al punto del manual, a menudo 8–10 psi sobre la lectura en limpio. Usa la guía de tu tipo de filtro. El poco caudal también puede tener otras causas.',
  ),
  [pumpFlowStop.key]:pumpFlowStop,
  clearBasket:pumpSkimmerStep,
  [pumpBasketIfNeeded.key]:pumpBasketIfNeeded,
  [pumpPrimeStep.key]:pumpPrimeStep,
  [pumpFlowClues.key]:pumpFlowClues,
  settle: step(
    'Remove the particles you can see','Retira las partículas visibles',
    'Skim floating debris and slowly vacuum visible sediment from the floor. Keep normal circulation running and check filter pressure. Recheck clarity after a full scheduled filtration cycle, and clean the filter if pressure rises about 8–10 psi above its clean reading.',
    'Retira residuos flotantes y aspira despacio el sedimento visible del fondo. Mantén la circulación normal y revisa la presión. Comprueba la claridad tras un ciclo completo programado y limpia el filtro si sube unos 8–10 psi sobre su lectura limpia.',
  ),
  milkyBalance: step(
    'Check which water reading needs a change','Comprueba qué valor del agua necesita un ajuste',
    'Log pH, alkalinity, calcium hardness, and free chlorine in Weekly Test. Follow the plan for any confirmed result outside your pool’s range. If pH is high, use a compatible pH reducer and retest after its full wait. If calcium is high, check the calcium in your fill water and the products you added. Use each label for your pool size and make changes one at a time.',
    'Registra el pH, la alcalinidad, la dureza cálcica y el cloro libre en Análisis semanal. Sigue el plan para cualquier valor confirmado fuera del rango de tu piscina. Si el pH está alto, usa un reductor compatible y vuelve a medir tras toda la espera. Si el calcio está alto, comprueba el calcio del relleno y los productos que añadiste. Usa cada etiqueta para el volumen de tu piscina y haz un cambio cada vez.',
  ),
  milkyVerify: step(
    'Recheck the haze and the readings','Vuelve a revisar la turbidez y los valores',
    'After normal filtration and any product waiting period, check if the haze has cleared. Record fresh pH, alkalinity, calcium hardness, and chlorine readings in Verification.',
    'Tras la filtración normal y el plazo de cualquier producto, comprueba si desapareció la turbidez. Registra valores nuevos de pH, alcalinidad, dureza cálcica y cloro en Verificación.',
  ),
  filterMedia: step(
    'Find why DE powder is returning','Averigua por qué vuelve polvo de diatomeas',
    'DE powder returning from the jets can indicate a torn grid or a loose internal connection. Turn off the pump and timer and release all filter pressure before checking the grids and seals. Replace damaged parts and use the DE recharge amount specified for the filter size. Confirm the jets run clear after restarting.',
    'El polvo de diatomeas que vuelve por las boquillas puede indicar una rejilla rota o una conexión interna suelta. Apaga la bomba y el temporizador y libera toda la presión antes de revisar rejillas y juntas. Sustituye las piezas dañadas y usa la recarga indicada para el tamaño del filtro. Confirma que sale agua clara al reiniciar.',
  ),
  mineralAfterTest: step(
    'Use the results before adding any more product','Usa los resultados antes de añadir más producto',
    'If a value is out of range, use Weekly Test to decide what to correct. Pause the product that preceded the flakes while you check its dose against the label and pool volume. Slowly vacuum settled material and clean the filter if pressure rises about 8–10 psi above its clean reading.',
    'Si un valor está fuera de rango, usa Análisis semanal para decidir qué corregir. Pausa el producto que precedió a las escamas mientras comparas la dosis con la etiqueta y el volumen. Aspira despacio los residuos y limpia el filtro si la presión sube unos 8–10 psi sobre su lectura limpia.',
  ),
  mineralVerify: step(
    'Retest the values tied to the flakes','Vuelve a medir los valores ligados a las escamas',
    'After normal filtration and any product waiting period, check that the flakes are gone. Record fresh pH, alkalinity, calcium hardness, and chlorine readings in Verification.',
    'Tras la filtración normal y el plazo de cualquier producto, comprueba que desaparecieron las escamas. Registra nuevos valores de pH, alcalinidad, dureza cálcica y cloro en Verificación.',
  ),
  mineralReadings: step(
    'Check pH, alkalinity, and calcium hardness','Mide pH, alcalinidad y dureza cálcica',
    'Measure all three and compare them with the ranges for your pool before adding more of the product.',
    'Mide los tres valores y compáralos con los intervalos de tu piscina antes de añadir más producto.',
  ),
  poolLight: step(
    'See whether the tint moves with the light','Comprueba si el tono cambia con la luz',
    'Look from the deck at the same patch of water in daylight and shade. If the tint shifts as the light or your angle changes and your readings are in range, log what you saw and monitor it before using a color treatment.',
    'Mira desde el borde la misma zona del agua con luz y con sombra. Si el tono cambia con la luz o el ángulo y los valores están en rango, anota lo que viste y sigue observándolo antes de usar un producto para el color.',
  ),
  metalSource: step(
    'Use the metal result to choose the next step','Usa el resultado de metales para decidir qué hacer',
    'Once you identify the metal, choose a pool metal-removal pouch or filter medium labeled to capture it. For stain control, a sequestrant labeled for that metal keeps it bound in the water while the removal process works. Follow the product’s placement, capacity, and circulation instructions.',
    'Cuando identifiques el metal, elige una bolsa o medio filtrante indicado para capturarlo. Para controlar las manchas, un secuestrante indicado para ese metal lo mantiene ligado en el agua mientras actúa la eliminación. Sigue las indicaciones de colocación, capacidad y circulación.',
  ),
  leafMarks: step(
    'Check where the leaves collected','Revisa dónde se acumularon las hojas',
    'Remove leaves and look for marks where they rested. Brush any affected spots with a brush made for your pool finish. Recheck the color after the debris is gone and the pool has circulated.',
    'Retira las hojas y busca marcas donde se acumularon. Cepilla las zonas afectadas con un cepillo adecuado para el revestimiento. Revisa el color después de retirar los restos y dejar circular el agua.',
  ),
  addedProduct: step(
    'Check the directions for the product you added','Revisa las instrucciones del producto que añadiste',
    'Check the amount you used against the label for your pool volume. Follow the label’s circulation directions and waiting period. Check whether the cloudy patch clears before adding any more.',
    'Compara la cantidad usada con la indicada en la etiqueta para el volumen de tu piscina. Sigue las indicaciones de circulación y el plazo de espera. Comprueba si la zona turbia se aclara antes de añadir más.',
  ),
  surfaceFilm: step(
    'Remove the film and clean the waterline','Retira la película y limpia la línea de agua',
    'Skim the surface and clean the oily ring with a pad made for your pool finish. Then check whether the film returns after normal circulation.',
    'Retira los residuos de la superficie y limpia el cerco aceitoso con una esponja adecuada para el revestimiento. Comprueba si la película vuelve tras un ciclo normal de circulación.',
  ),
  startup: step('Review the new finish’s startup instructions','Revisa las instrucciones de puesta en marcha del revestimiento','Use the startup sheet that came with the finish to check how to brush and filter during this period. Compare its water targets with your fresh test results.','Consulta la hoja de puesta en marcha del revestimiento para saber cómo cepillar y filtrar durante este periodo. Compara sus valores objetivo con tu análisis reciente.'),
  brush: step('Brush the walls, steps, and reachable floor','Cepilla las paredes, los escalones y el fondo que alcances','Use a brush suitable for your pool finish to loosen algae from surfaces you can reach from the deck.','Usa un cepillo adecuado para el revestimiento y desprende las algas de las superficies que alcances desde el borde.'),
  product:{title:algaeCare.shock.title,body:algaeCare.shock},
  filter:{title:algaeCare.filter.title,body:algaeCare.filter},
};

const finding = (a,b,c,d,plan) => ({ title:tr(a,b), reason:tr(c,d), plan:plan.map(key=>({...steps[key],key})) });
const findings = {
  settledDirt: finding('Dirt has settled on the pool floor','Hay tierra depositada en el fondo','You can see a layer of loose dirt on the floor, with clearer water above. Remove that settled material and check the water.','Ves una capa de tierra suelta en el fondo, con agua más clara encima. Retira ese material y revisa el agua.',['flow','settle','readings','verify']),
  mixedDirt: finding('Dirt is on the floor and still in the water','Hay tierra en el fondo y repartida por el agua','Some dirt has settled, while fine particles still cloud the water. Remove the settled dirt and filter the remaining particles.','Parte de la tierra se ha depositado y las partículas finas siguen enturbiando el agua. Retira la tierra del fondo y filtra las partículas restantes.',['flow','settle','readings','fineFilter','verify']),
  particles: finding('Suspended material is likely','Es probable que haya partículas en suspensión','Dirt or fine debris is spread through the water rather than lying in a clear layer on the floor. Check the water and filter the particles.','La tierra o los residuos finos están repartidos por el agua y no forman una capa clara en el fondo. Revisa el agua y filtra las partículas.',['flow', 'readings', 'fineFilter', 'verify']),
  greenSediment: finding(
    'Disturbed dirt or sediment is likely','Es probable que sea tierra o sedimento removido',
    'You saw dirt or debris get stirred into the water, and the cloud fades in that area as it settles.','Viste cómo la tierra o los residuos se removieron, y la nube disminuye en esa zona al depositarse.',
    ['settle','flow','readings','verify'],
  ),
  flow: finding('A circulation issue needs attention','Hay que revisar la circulación','Weak or uneven return flow can leave particles suspended. Restore normal flow by correcting the water level, clearing the skimmer basket, and cleaning a loaded filter.','Un caudal débil o irregular puede dejar partículas en suspensión. Recupera el caudal normal corrigiendo el nivel de agua, vaciando el cesto del skimmer y limpiando el filtro si está sucio.',['flow','readings','help','verify']),
  basket: finding('A full skimmer basket may be slowing circulation','Un cesto lleno puede estar frenando la circulación','The basket was packed with debris and the return jets were weaker than usual.','El cesto estaba lleno de restos y el caudal de retorno era más débil de lo normal.',[pumpFlowStop.key,'clearBasket',pumpBasketIfNeeded.key,pumpPrimeStep.key,pumpFlowClues.key,'readings','verify']),
  gauge: finding('The filter may be restricting circulation','El filtro puede estar reduciendo la circulación','Pressure was above the clean filter’s usual reading and the return jets were weaker than usual.','La presión era superior a la habitual con el filtro limpio y el caudal de retorno era débil.',['filterPressure', 'help', 'readings', 'verify']),
  plaster: finding('Dust from the new plaster may be clouding the water','El polvo del revestimiento nuevo puede enturbiar el agua','White dust appeared after the new plaster finish was applied.','Apareció polvo blanco tras aplicar el revestimiento nuevo.',['startup', 'readings', 'verify']),
  precipitate: finding('Mineral particles may have formed after treatment','Pueden haberse formado partículas minerales tras el tratamiento','White particles appeared after a product that changes calcium, alkalinity, or pH.','Aparecieron partículas blancas tras usar un producto que modifica el calcio, la alcalinidad o el pH.',['mineralReadings', 'mineralAfterTest', 'flow', 'verify']),
  milkyMineral: finding(
    'Calcium may be causing the haze','El calcio podría estar causando la turbidez',
    'High pH along with high alkalinity or calcium hardness can point to calcium in the haze. Check your current readings before adding treatment.','Un pH alto junto con alcalinidad o dureza cálcica altas puede indicar la presencia de calcio en la turbidez. Revisa los valores actuales antes de añadir tratamiento.',
    ['milkyBalance','flow','verify'],
  ),
  milkyPressure: finding(
    'The filter may be restricting circulation','El filtro podría estar limitando la circulación',
    'Filter pressure is above the clean reading. Compare at the same speed and in the same mode. If it reaches the cleaning point in your manual, clean the filter and check return flow again.','La presión supera la lectura en limpio. Compara a la misma velocidad y en el mismo modo. Si llega al punto de limpieza del manual, limpia el filtro y vuelve a comprobar el caudal.',
    ['filterPressure','flow','readings','verify'],
  ),
  milkyMedia: finding(
    'DE filter powder may be returning to the pool','Puede estar volviendo polvo del filtro a la piscina',
    'You reported a DE filter and white powder coming back through the jets.','Indicaste que tienes un filtro de tierra de diatomeas y que sale polvo blanco por las boquillas.',
    ['filterMedia','readings','verify'],
  ),
  highSanitizer: finding('Free chlorine is above your pool’s target','El cloro libre supera el objetivo de tu piscina','Pause chlorine additions first and let the level come back into range. A high reading does not by itself explain the haze, so continue filtration and recheck clarity.','Pausa primero las adiciones de cloro y deja que recupere el intervalo objetivo. Un valor alto no explica por sí solo la turbidez; mantén la filtración y vuelve a comprobar la claridad.',['readings','highChlorine','fineFilter','verify']),
  fineParticles: finding('Fine particles are the likely remaining cause of haze','Las partículas finas son la causa más probable de la turbidez restante','Chlorine and water balance are in range, and you reported no distinct bubbles or green growth. Filter the fine material for 12–24 hours rather than adding more chlorine.','El cloro y el equilibrio del agua están en rango y no indicaste burbujas claras ni algas verdes. Filtra las partículas finas durante 12–24 horas en lugar de añadir más cloro.',['fineFilter','verify']),
  lowPH: finding('pH is below your pool’s target','El pH está por debajo del objetivo de tu piscina','Raise pH separately to protect the pool finish and equipment. Then keep filtering the haze and verify the readings.','Sube el pH por separado para proteger el revestimiento y el equipo. Después sigue filtrando la turbidez y verifica los valores.',['lowPH','fineFilter','verify']),
  phosphateCloud:{
    title:tr('Fine particles after a phosphate remover','Partículas finas tras un eliminador de fosfatos'),
    reason:tr('A phosphate remover can leave fine particles that make the water cloudy. Follow the label for the product you used. Skip extra shock just to clear the haze.',
      'Un eliminador de fosfatos puede dejar partículas finas que enturbian el agua. Sigue la etiqueta del producto que usaste. Evita añadir más cloro de choque solo para aclarar el agua.'),
    plan:[{...steps.readings,key:'readings'},{...phosphateFilterStep,key:'phosphateFilter'},{...phosphateVerifyStep,key:'verify'}],
    phosphateCloudRevision:1,
  },
  lowSanitizer: finding('Low free chlorine may be contributing to cloudiness','Un nivel bajo de cloro libre puede contribuir a la turbidez','Your free chlorine is below your pool’s target. Bring it back into range first so the water has enough sanitizer, then filter out the remaining cloudiness and retest.','El cloro libre está por debajo del objetivo de tu piscina. Recupéralo primero para que el agua tenga suficiente desinfectante. Después filtra la turbidez restante y vuelve a medir.',['readings', 'chlorineDelivery', 'restore', 'verify']),
  algae: finding('Green algae is likely','Es probable que sean algas verdes','Recurring green patches or a green cloud released by brushing point to algae. Correct pH, brush the surfaces, and apply an algae-labeled chlorine treatment.','Las manchas verdes que vuelven o la nube verde que sueltan al cepillar apuntan a algas. Corrige el pH, cepilla las superficies y aplica un tratamiento de cloro indicado para algas.',['flow', 'debris', 'readings', 'algaeWater', 'brush', 'product', 'filter', 'verify']),
  optical: finding('Lighting may explain the tint','La luz puede explicar el tono','A tint that changes with the light or where you stand can come from a reflection or the pool finish.','Un tono que cambia con la luz o según desde dónde miras puede deberse a un reflejo o al revestimiento.',['poolLight', 'readings', 'verify']),
  metal: finding('Dissolved metals are possible','Puede haber metales disueltos','Test for the specific metal before treatment. You’ll need a pool removal pouch or filter medium labeled to capture it, with a compatible sequestrant for stain control if needed.','Analiza qué metal hay antes de tratar. Necesitarás una bolsa o medio filtrante de piscina indicado para capturarlo y un secuestrante compatible para controlar manchas si hace falta.',['metals', 'metalSource', 'readings', 'verify']),
  plant: finding('Leaf or plant staining is likely','Es probable que el color venga de restos vegetales','You saw plant debris around the time the water changed color.','Se observaron restos vegetales cuando cambió el color del agua.',['leafMarks', 'readings', 'verify']),
  postChlorineMetal:finding('Metals may be reacting with chlorine','Los metales podrían estar reaccionando con el cloro',
    'A quick color change after chlorination can point to metals. Identify the metal, then use capture media labeled for it and follow any stain-control directions.',
    'Un cambio rápido de color tras añadir cloro puede apuntar a metales. Identifica el metal y usa un medio de captura indicado para él junto con las instrucciones de control de manchas.',
    ['metals','metalSource','readings','verify']),
  testedMetal: finding('Metals in the water may be contributing to the tint','Los metales presentes en el agua pueden contribuir al color','A test detected metal. Check the report or use a metal-specific test to identify which one, then choose a removal pouch or filter medium labeled for that metal.','Un análisis detectó metal. Consulta el informe o usa una prueba específica para identificarlo y elige una bolsa o medio filtrante indicado para ese metal.',['metalSource', 'readings', 'verify']),
  localizedProduct: finding('The recent product likely caused localized cloudiness','Es probable que el producto reciente causara turbidez localizada','You identified a single product and the cloudiness began where it entered the water.','Identificaste un solo producto y la turbidez empezó donde entró en el agua.',['addedProduct', 'readings', 'verify']),
  film: finding('Surface residue may be contributing','Los residuos superficiales pueden influir','An oily film or ring at the waterline appeared after swimming.','Tras el baño apareció una película aceitosa o un cerco en la línea de agua.',['surfaceFilm', 'readings', 'verify']),
};



const stormFindings = {
  large:finding('Leaves and sticks washed or blew into the pool','Entraron hojas y ramas por la lluvia o el viento',
    'You reported large plant debris after the rain.','Indicaste que había restos vegetales grandes después de la lluvia.',
    ['stormLarge','stormFilter','stormChemistry','stormCirculate','verify']),
  silt:finding('Settled dirt or silt after the rain','Tierra o limo depositado tras la lluvia',
    'You reported dirt settled on the floor rather than just a color change.','Indicaste que había tierra depositada en el fondo, además del cambio de color.',
    ['stormFilter','stormSilt','stormChemistry','stormCirculate','verify']),
  both:finding('Leaves, sticks, and settled silt after the rain','Hojas, ramas y limo depositado tras la lluvia',
    'You reported both large plant debris and settled dirt.','Indicaste que había restos vegetales grandes y tierra depositada.',
    ['stormLarge','stormSilt','stormChemistry','stormCirculate','verify']),
  haze:finding('Fine particles are likely clouding the water after rain','Es probable que partículas finas enturbien el agua tras la lluvia',
    'You reported rain or ordinary yard water and haze without visible leaves or settled silt.','Indicaste lluvia o agua del jardín y turbidez sin hojas ni limo visibles.',
    ['stormFilter','stormChemistry','stormCirculate','verify']),
  unknown:finding('Cloudiness after rain with debris hard to see','Turbidez tras la lluvia con residuos difíciles de ver',
    'You reported rain or ordinary yard water. The depth or visibility makes it hard to tell what settled.','Indicaste lluvia o agua del jardín. La profundidad o la visibilidad dificultan saber qué se depositó.',
    ['stormFilter','stormChemistry','stormCirculate','verify']),
};

function stormAssessment(source, debris) {
  const finding=stormFindings[debris];
  const sourceNote=source==='yard'
    ?tr('You traced the water to your own yard or planter.','Identificaste que el agua venía de tu jardín o jardinera.')
    :tr('You reported direct rain without outside floodwater.','Indicaste lluvia directa sin entrada de agua de inundación.');
  return {...finding,id:'storm-'+debris,status:'stop',requiresChecklist:true,waitForFilter:true,alternatives:[],
    reason:tr(sourceNote.en+' '+finding.reason.en,sourceNote['es-ES']+' '+finding.reason['es-ES']),
    plan:finding.plan.map(item=>item.key==='verify'?{...steps.stormVerify,key:'verify'}:item)};
}

const hazardReasons={
  contamination:tr('You reported possible contamination or water entering from outside the pool.','Has indicado posible contaminación o entrada de agua desde fuera de la piscina.'),
  fumes:tr('You reported strong fumes, heat, a reaction, or products touching before they went into the pool.','Has indicado gases intensos, calor, una reacción o contacto entre productos antes de añadirlos a la piscina.'),
  equipment:tr('You reported an electrical problem or an issue with the drain cover.','Has indicado un problema eléctrico o con la tapa del desagüe.'),
  electrical:tr('You reported an electrical concern near the pool or pump.','Has indicado un problema eléctrico cerca de la piscina o la bomba.'),
  drain:tr('You reported a damaged or missing drain cover.','Has indicado que la tapa del desagüe está dañada o falta.'),
};


function supportingEquipment(id,answers,settings,context,{deferred=false}={}){
  if(!context?.coordinate||isSpotEntry(id))return null;
  const d=answers.details??{};
  const knownTrip=Array.isArray(d.pfSymptoms)&&d.pfSymptoms.includes('trip');
  const knownElectrical=knownTrip||d.pfSafety==='electrical'||d.pfError==='electrical';
  // A known hazard cannot be explained away by a later timer/flow answer.
  // Let each family establish its other source/physical hazards first.
  if(!deferred&&!knownElectrical&&d.eqSafety!=='damaged'&&(isFloatingEntry(id)||isGrowthEntry(id)||isSurfaceEntry(id)||isSaltEntry(id)))return null;
  // A normal current flow answer supersedes old pump-state details. A filter
  // returning material is assessed later as a direct clue to the water issue.
  const relevant=knownElectrical||d.eqSafety==='damaged'||['off','abnormal','weak','stopped','unknown'].includes(answers.flow)||d.cloudFilter==='weak'||d.pumpAccess==='help'||d.pumpState==='unknown';
  if(!relevant)return null;
  const result=d.eqSafety==='damaged'?equipmentAssessment('EQ-FLOW',answers,settings):knownElectrical?refineEquipment(id,{...answers,details:{...d,pumpState:'fault'}},settings):answers.flow==='unknown'&&!d.pumpState&&d.pumpAccess!=='help'?{status:'stop',question:'pumpState'}:refineEquipment(id,answers,settings);
  if(result?.question)return result;
  if(result?.legacyFinding){
    const key=result.legacyFinding;
    context.support={...findings[key],id:key,status:'stop',equipment:true};
  }else if(result?.assessment)context.support=result.assessment;
  if(supportIsUrgent(context.support))return {status:context.support.status,assessment:context.support};
  return null;
}

function refinedProblem(id,answers,settings,context) {
  const assessProblem=(nextId,nextAnswers,nextSettings=settings)=>delegatedProblem(nextId,nextAnswers,nextSettings,context);
  const returned=answers.details?.sample==='returned'||answers.details?.milkyFilter==='de';
  const equipment=context?.coordinate?(returned&&!context.support?refineEquipment(id,{...answers,details:{...answers.details,pumpState:'running'}},settings):null):refineEquipment(id,answers,settings);
  if(equipment?.legacyFinding){
    const key=equipment.legacyFinding;
    return {status:'stop',assessment:{...findings[key],id:key,status:'stop',equipment:true,requiresChecklist:true,refinementRevision:1,alternatives:[]}};
  }
  if(equipment)return equipment;
  const residue=refineResidue(id,answers);
  if(residue?.question)return residue;
  const dose=productDoseCheck(id,answers);
  if(dose)return dose;
  if(residue?.delegateAlgae){
    const details={...answers.details};
    // Current observed growth owns this handoff. Earlier residue clues remain
    // saved on the issue, but must not restart the residue questions on the clone.
    if(['afterAlgae','granules','surface'].includes(details.sample))delete details.sample;
    for(const key of ['surfaceDeposit','surfaceFinish','surfaceBalance'])delete details[key];
    if(['algae','product'].includes(details.milkyChange))delete details.milkyChange;
    if(details.whiteSource==='product')delete details.whiteSource;
    if(['granules','local','particles'].includes(details.products))delete details.products;
    if(details.greenTiming==='treated')delete details.greenTiming;
    for(const key of ['residueForm','residueProduct','residueLabel'])delete details[key];
    if(details.algaeColor==='water')details.growthObserved='no';
    return assessProblem('PT-003',{...answers,clue:'recurring',details},settings);
  }
  if(residue)return residue;
  const locationRoute=(answers.clue==='surface'||answers.details?.sample==='surface')&&whiteSurfaceRoute(id,answers,assessProblem);
  if(locationRoute)return locationRoute;
  const surface=refineSurface(id,answers);
  if(surface?.delegateSurface){
    if(surface.delegateSurface==='newFinish')return {status:'stop',assessment:{...findings.plaster,id:'plaster',status:'stop',requiresChecklist:true,surfaceRevision:1,alternatives:[]}};
    const details={...answers.details};
    for(const key of ['surfaceDeposit','surfaceFinish','surfaceBalance'])delete details[key];
    details.sample=surface.delegateSurface==='product'?'granules':'settles';
    return assessProblem(id,{...answers,clue:answers.clue==='surface'?(surface.delegateSurface==='product'?'granules':'particles'):answers.clue,details},settings);
  }
  return surface;
}

export function assessProblem(id,answers,settings={}) {
  if(!answers.interviewRoot)answers={...answers,interviewRoot:id};
  if(answers.primaryQuestionsFirst&&!answers.equipmentEntryId)answers={...answers,equipmentEntryId:id};
  answers=reuseEquipmentObservations(id,answers);
  if(answers.primaryQuestionsFirst){
    const unanswered=sharedObservationKeys(id).find(key=>!Object.hasOwn(sharedQuestions[key].options,answers[key]));
    if(unanswered){
      // Use these values only to choose symptom questions. Findings need the owner's actual observations.
      const preview=assessProblem(id,{...answers,primaryQuestionsFirst:false,
        hazard:answers.hazard||'none',bottom:answers.bottom||'yes',flow:answers.flow||'normal'},settings);
      if(preview.assessment?.safety||preview.assessment?.urgentInterruption
          ||answers.details?.pumpAccess==='help'&&preview.assessment)return preview;
      const reportedHazard=answers.hazard&&answers.hazard!=='none';
      if(preview.question&&(unanswered==='hazard'||!answers.bottom&&!answers.flow||reportedHazard&&preview.pendingHazard)){
        return {...preview,status:preview.pendingHazard||preview.immediateNotice?'stop':'more'};
      }
      return {status:reportedHazard?'stop':'more',question:unanswered,sharedObservation:true,
        ...(preview.immediateNotice?{immediateNotice:preview.immediateNotice}:{})};
    }
  }
  const normalized=pumpObservation(answers);
  const context={rootId:id,rootTitle:presentations[id]?.title,
    coordinate:String(id??'').startsWith('PT-')||isChemistryEntry(id)||isGrowthEntry(id)||isFloatingEntry(id)||isSpotEntry(id)||isSurfaceEntry(id)||isSaltEntry(id)};
  const result=evaluateProblem(id,normalized,settings,context);
  const coordinated=context.coordinate?coordinateProblem(result,context,normalized):result;
  const diagnosis=coordinated.assessment;
  const details=normalized.details??{};
  if(normalized.recurringSymptomsInterview&&diagnosis?.id==='algae'&&['green','yellow'].includes(diagnosis.algaeColor)
      &&!diagnosis.safety&&!diagnosis.urgentInterruption&&!diagnosis.chemicalSource
      &&!diagnosis.requiresRestorationReview&&!diagnosis.requiresSourceClearance
      &&!Object.hasOwn(followups.algaeRecurrence.options,details.algaeRecurrence)
      &&!confirmedAlgaeRecurrence(details)){
    return {status:coordinated.status,question:'algaeRecurrence'};
  }
  if(normalized.flow==='noFlow'&&coordinated.question&&!coordinated.immediateNotice)coordinated.immediateNotice=tr(
    'The pump is running without return flow. If you can safely reach a dry, normal control and there are no electrical or gas warning signs, turn the pump off. Leave it off while you complete the safety and flow checks.',
    'La bomba funciona sin caudal de retorno. Si puedes llegar con seguridad a un mando seco y no hay señales de peligro eléctrico o de gas, apaga la bomba. Déjala apagada mientras completas las comprobaciones de seguridad y caudal.');
  if(normalized.details?.ffWaterline==='oilyJets'&&coordinated.assessment)coordinated.assessment.greasyRingReported=true;
  if(coordinated.assessment&&!isHeatingEntry(id)&&!coordinated.assessment.heating&&!coordinated.assessment.safety&&!coordinated.assessment.chemicalSource
      &&!coordinated.assessment.equipment
      &&reportedPoolEvents(normalized.details?.ffSource).includes('rain')
      &&['rain','yard'].includes(normalized.details?.rainSource)
      &&normalized.details?.rainEquipment==='none'&&!coordinated.assessment.id.startsWith('storm-')
      &&!coordinated.assessment.plan.some(item=>item.key==='stormChemistry')){
    const plan=coordinated.assessment.plan;
    const at=plan.findIndex(item=>item.key==='verify');
    if(at>=0&&!coordinated.assessment.blackAlgaeRevision)coordinated.assessment={...coordinated.assessment,plan:[...plan.slice(0,at),rainWaterCheck,...plan.slice(at)]};
  }
  return coordinated;
}

function delegatedProblem(id,answers,settings,context){
  const result=evaluateProblem(id,answers,settings,context);
  if(!result?.assessment||result.assessment.resolvedTopic||id===context.rootId)return result;
  return {...result,assessment:{...result.assessment,resolvedTopic:id}};
}

function stoppedCirculation(answers,settings,jetSource=false){
  const care=mechanicalEquipmentResult(refineEquipment('PT-001',{...answers,flow:'weak',details:{...answers.details,pumpState:'prime'}},settings));
  if(!care.assessment)return care;
  const plan=[...care.assessment.plan,{
    key:'resume-primary',
    title:tr('Update your flow answer once the pump is safe','Actualiza el caudal cuando la bomba sea segura'),
    body:tr('Once the jets run steadily again, use Update observations. This lets you continue checking the pool problem you first reported.',
      'Cuando las boquillas vuelvan a dar agua de forma constante, pulsa Actualizar observaciones. Así podrás seguir revisando el problema que indicaste al principio.'),
  }];
  return {...care,assessment:{...care.assessment,plan,resolvedTopic:'EQ-PUMP-WATER',requiresRestorationReview:true,editable:true,
    ...(jetSource?{jetCheck:'flow',jetSource:true}:{})}};
}

function reportedMilkyProduct(answers){
  const details=answers.details??{};
  return reportedPoolEvents(details.ffSource).includes('product')||Object.hasOwn(followups.ffProduct.options,details.ffProduct)
    ||answers.recentEventsInterview&&(details.milkyChange==='product'||details.whiteSource==='product');
}

export function safetyRoutingNeedsRefresh(record){
  if(record.safetyRoutingRevision===1)return false;
  const answers=record.answers??{};
  const details=answers.details??{};
  return record.assessment?.id==='floating-source-review'&&record.assessment.cleanupCopyRevision!==2&&reportedPoolEvents(details.ffSource).includes('soap')
    ||reportedReactionWithDrain(answers)&&!record.assessment?.drainClearanceQuestion
    ||record.id==='PT-002'&&reportedMilkyProduct(answers)&&details.ffProduct!=='checked'
    ||record.id==='PT-012'&&answers.clue==='unknown'&&!details.rainSource&&record.assessment?.id!=='unknown-source-water';
}

function evaluateProblem(id,answers,settings={},context) {
  // Delegated diagnoses retain the original presentation and accumulated
  // equipment context without passing hidden flags through user settings.
  const assessProblem=(nextId,nextAnswers,nextSettings=settings)=>delegatedProblem(nextId,nextAnswers,nextSettings,context);
  const finishCare=care=>care?.assessment&&!care.assessment.safety?(supportingEquipment(id,answers,settings,context,{deferred:true})??care):care;
  const selected=(isChemistryEntry(id)||isSaltEntry(id)||answers.recentEventsInterview||answers.weeklyGreenInterview)&&savedChemistryTest(answers,settings);
  if(selected?.hazard&&selected.hazard!=='none'&&answers.hazard==='none')return assessProblem(id,{...answers,hazard:selected.hazard},settings);
  const {hazard,bottom,flow,clue}=answers;
  const heatingRoute=isHeatingEntry(id);
  const recorded=answers.details??{};
  const events=reportedPoolEvents(recorded.ffSource);
  const sourceEvent=priorityPoolEvent(events);
  const newRunoff=Array.isArray(recorded.ffSource)&&sourceEvent==='runoff';
  const heavyRain=events.includes('rain');
  const addedSource=['fuel','soap','fire','unknown'].some(event=>events.includes(event));
  const heavySwim=events.includes('heavySwim');
  const partyCloud=heavySwim&&['PT-001','PT-002','PT-011'].includes(id);
  const linkedResult=(['PT-003','PT-004'].includes(id)&&(answers.weeklyGreenInterview||recorded.chemSymptom)||answers.recentEventsInterview&&events.length&&eventInterviewEntries.has(id))
    ?linkedEventTest(answers,settings):null;
  const chlorine=linkedResult?.chlorine;
  const testedChlorine=chlorine&&({low:'low',within:'inRange',high:'high',aboveLimit:'high'}[chlorine.kind]);
  const explicitOpening=answers.interviewRoot===id&&(answers.clueObserved===true
    ||!answers.weeklyGreenInterview&&answers.surfaceLocationInterview);
  // Older chemistry referrals saved a guessed greenAppearance. Only the explicit clarity question counts there.
  const oldChemistryAppearance=['green','tint'].includes(recorded.chemSymptom)&&['PT-003','PT-004'].includes(id)
    &&(id==='PT-004'||recorded.growthObserved==='no'||recorded.algaeColor==='water');
  const exactGrains=clue==='granules'||recorded.sample==='granules'||recorded.products==='granules';
  const details={
    ...recorded,
    ...(oldChemistryAppearance?{greenAppearance:undefined}:{}),
    ...(id==='PT-003'&&explicitOpening&&clue==='none'&&!recorded.growthObserved&&!recorded.algaeColor?{growthObserved:'no'}:{}),
    ...(id==='PT-003'&&!recorded.greenChlorine&&recorded.sanitizer?{greenChlorine:recorded.sanitizer}:{}),
    ...(exactGrains&&!recorded.residueForm?{residueForm:'granules'}:{}),
    ...(exactGrains&&recorded.ffProduct==='checked'&&!recorded.residueProduct?{residueProduct:'known'}:{}),
    ...(id==='PT-010'&&clue==='none'&&!recorded.secondProduct&&recorded.products!=='mixed'&&recorded.products!=='separate'
      ?{secondProduct:'chlorineOnly'}:{}),
    ...(id==='PT-006'&&recorded.rustNow==='both'&&!recorded.colorSurfaceMarks?{colorSurfaceMarks:'yes'}:{}),
    ...(id==='PT-006'&&recorded.colorSurfaceMarks&&recorded.colorSurfaceMarks!=='unknown'&&!recorded.rustNow&&clue==='colored'
      ?{rustNow:recorded.colorSurfaceMarks==='yes'?'both':'tinted'}:{}),
    ...(id==='PT-007'&&recorded.darkOrigin==='sediment'&&!recorded.stainCheck?{stainCheck:'settles'}:{}),
    ...(id==='PT-007'&&recorded.stainCheck==='settles'&&!recorded.darkOrigin?{darkOrigin:'sediment'}:{}),
    ...(!recorded.gwPattern&&(id==='GROW-RETURN'||clue==='recurring'&&['pink','white'].includes(recorded.algaeColor))?{gwPattern:'recurring'}:{}),
    ...(testedChlorine?{sanitizer:testedChlorine,greenChlorine:testedChlorine}:{}),
    ...(['PT-001','PT-011'].includes(id)&&!recorded.cloudTrigger&&(sourceEvent==='product'||partyCloud||events.includes('debris'))
      ?{cloudTrigger:sourceEvent==='product'?'product':partyCloud?'usage':'debris'}:{}),
    ...((id==='GROW-RETURN'||['pink','white','pollen'].includes(recorded.algaeColor))&&events.length&&!recorded.gwSource&&(!sourceEvent||sourceEvent==='product')
      ?{gwSource:sourceEvent==='product'?'product':'none'}:{}),
  };
  if(testedChlorine==='inRange'&&!details.cloudBalance&&linkedResult.test.readings.ph<7)details.cloudBalance='lowPH';
  answers={...answers,details};
  const order=[];
  const add=(condition,key)=>{if(condition) order.push(key);};
  const runoff=newRunoff||(id==='PT-012'&&clue==='runoff')||details.rainSource==='runoff'
    ||details.rainSource==='outside'||details.debris==='runoff'
    ||id==='PT-007'&&(details.darkOrigin==='outside'||details.stainCheck==='outside');
  const unsafeDebrisSource=['outside','chemical'].includes(details.debrisSource);
  const unsafeSource=unsafeDebrisSource||runoff||details.sewageLoad==='mixed'||details.rainSource==='unknown';
  const needsSafety=hazard==='unknown'&&details.safety!=='none';
  const broadContamination=hazard==='contamination'||details.safety==='contamination'
    ||runoff||heavyRain&&details.rainSource==='unknown'||details.rainDebris==='suspicious'||unsafeDebrisSource
    ||details.sewageLoad==='mixed'&&!!details.contaminant
    ||Object.hasOwn(poolHazards,details.contaminant)||details.contaminant==='unknown';
  const recordedSource=details.contaminant??(heavyRain&&details.rainSource==='unknown'?'unknown':undefined);
  const animalSource=recordedSource==='animal'&&!unsafeSource;
  const ordinarySource=!unsafeSource&&['rain','yard'].includes(recordedSource)?recordedSource:null;
  const namedHazard=[hazard,details.safety,...(details.eqSafety==='wet'?['electrical']:[]),...(sourceEvent==='fuel'?['fuel']:[])].find(value=>value!=='contamination'&&Object.hasOwn(poolHazards,value));
  const drainReported=reportedDrainHazard(answers);
  const reactionReported=reportedReactionHazard(answers);
  const chlorineContact=id==='CHEM-HIGH'?details.chemContact:null;
  const chemicalContact=recordedChemicalContact(answers);
  const doseReaction=needsDoseReactionCheck(id,answers)||['extra','unknown'].includes(chlorineContact);
  if((namedHazard==='fumes'||drainReported&&(reactionReported||chemicalContact)||!namedHazard&&(chemicalContact||doseReaction))&&!details.reactionSigns)return {
    status:'stop',question:'reactionSigns',
    ...(drainReported?{immediateNotice:tr('Keep everyone out and away from the pool. If someone has trouble breathing or there are strong fumes, call emergency services from a safe place.','Impide el acceso y aleja a todos de la piscina. Si alguien tiene dificultad para respirar o hay vapores fuertes, llama a emergencias desde un lugar seguro.')}:{}),
  };
  const colorOnly=details.reactionSigns==='none'&&!chemicalContact;
  let confirmedHazard=(namedHazard==='fumes'&&colorOnly?null:namedHazard)??(chemicalContact?'fumes':drainReported?'drain':details.stainCheck==='fuel'?'fuel':null);
  if(reportedReactionWithDrain(answers)||!confirmedHazard&&(doseReaction&&details.reactionSigns==='unknown'||reportedReactionSigns(details)))confirmedHazard='fumes';
  if(!confirmedHazard&&details.debrisSource==='chemical')confirmedHazard=recordedSource==='fuel'?'fuel':'contamination';
  if(!confirmedHazard&&details.rainEquipment==='wet'&&(heavyRain||newRunoff))confirmedHazard='wetEquipment';
  if(hasFireReport(details)&&(!confirmedHazard||['electrical','wetEquipment','access','contamination'].includes(confirmedHazard))
      &&!['sewage','flood','chemical','fuel','formed','diarrhea','vomit','animal'].includes(recordedSource)) {
    return fireAssessment(answers,{mixed:unsafeSource||events.some(event=>['soap','fuel','unknown'].includes(event))});
  }
  // A known animal can share its interview once more urgent hazards are ruled out.
  if(!confirmedHazard&&animalSource){
    if(details.rainEquipment==='wet')confirmedHazard='wetEquipment';
    else if(needsSafety)return {status:'stop',question:'safety',pendingHazard:'unknown'};
    else return animalAssessment('ANIMAL-POOL',answers,settings);
  }
  if (!confirmedHazard&&broadContamination) {
    if (!recordedSource) return {status:'stop',question:'contaminant',pendingHazard:'contamination',
      ...(runoff?{immediateNotice:rainAccessNotice}:{})};
    if (!ordinarySource||details.rainDebris==='suspicious') {
      const mixedSources=unsafeSource&&addedSource;
      confirmedHazard=mixedSources||unsafeSource&&['rain','yard','formed','vomit','diarrhea'].includes(recordedSource)
        ?'contamination':Object.hasOwn(poolHazards,recordedSource)?recordedSource:'contamination';
    }
  }
  if (!confirmedHazard&&needsSafety&&!ordinarySource) {
    return {status:'stop',question:nextProblemQuestion(id,answers),pendingHazard:'unknown'};
  }
  if(!confirmedHazard&&details.rainEquipment==='wet'&&details.debrisLoad==='heavy')confirmedHazard='wetEquipment';
  if(!confirmedHazard&&id==='PT-003'&&answers.weeklyGreenInterview){
    const status=bottom==='no'||flow==='noFlow'?'stop':'more';
    if(!details.greenAppearance&&!details.greenClarity)return {status,question:'greenClarity'};
    if(!details.algaeColor&&!['yes','no'].includes(details.growthObserved))return {status,question:'growthObserved'};
    if(details.growthObserved==='yes'&&!details.algaeColor)return {status,question:'algaeColor'};
  }
  if(!confirmedHazard&&answers.recentEventsInterview&&eventInterviewEntries.has(id)&&!context?.support
    &&!events.length&&!['rain','yard'].includes(details.rainSource)&&!ordinarySource)return {status:'stop',question:'ffSource'};

  const returnToColor=presentations[id]?.group==='color';
  if(!confirmedHazard&&!broadContamination&&['soap','unknown'].includes(sourceEvent)){
    if(!heatingRoute)return floatingSourceReview(sourceEvent,{returnToColor});
    confirmedHazard=sourceEvent==='soap'?'chemical':'contamination';
  }
  if(!heatingRoute&&confirmedHazard==='chemical'&&sourceEvent==='soap'&&!unsafeSource)return floatingSourceReview('soap',{returnToColor});
  const rainSource=ordinarySource??details.rainSource;
  if(!confirmedHazard&&id==='PT-012'&&clue==='unknown'&&!rainSource)return unidentifiedWater();
  if(!confirmedHazard&&heavyRain&&!rainSource)return {status:'stop',question:'rainSource',pendingHazard:'contamination'};

  const milkyProduct=id==='PT-002'&&reportedMilkyProduct(answers);
  const ordinaryRain=heavyRain&&['rain','yard'].includes(rainSource);
  const stormCase=id==='PT-012'||!!ordinarySource||ordinaryRain;
  if (!confirmedHazard&&stormCase) {
    const source=ordinarySource??details.rainSource??clue;
    if (!['rain','yard'].includes(source)) {
      if(details.rainSource==='unknown')return unidentifiedWater();
      return {status:'stop',question:details.rainSource?null:'rainSource',pendingHazard:'contamination'};
    }
    if (!Object.hasOwn(followups.rainEquipment.options,details.rainEquipment)) return {status:'stop',question:'rainEquipment'};
    if (details.rainEquipment==='wet') confirmedHazard='wetEquipment';
    else if(heatingRoute){
      if(!details.rainDebris)return {status:'stop',question:'rainDebris'};
      if(details.rainDebris==='suspicious'||unsafeSource)confirmedHazard='contamination';
    }else {
      if(flow==='noFlow')return stoppedCirculation(answers,settings);
      const equipment=supportingEquipment(id,answers,settings,context)??(milkyProduct?null:refinedProblem(id,answers,settings,context));
      if(equipment)return equipment;
      if(!details.rainDebris)return {status:'stop',question:'rainDebris'};
      if(!Object.hasOwn(stormFindings,details.rainDebris))return {status:'stop',question:null,pendingHazard:'storm'};
      const primaryStorm=id==='PT-012'||ordinarySource&&!ordinaryRain;
      if(!milkyProduct&&(primaryStorm||ordinaryRain&&!sourceEvent&&['PT-001','PT-002','PT-011'].includes(id)
          &&!['film','foam','bubbles'].includes(clue)&&!['film','foam'].includes(details.swimmers)
          &&!['green','growth','product'].includes(details.cloudTrigger)&&!details.surfaceDeposit&&clue!=='surface')){
        return heavyPlantDebris(id,answers,{storm:true})??{status:'stop',assessment:stormAssessment(source,details.rainDebris)};
      }
    }
  }

  if(!confirmedHazard&&(milkyProduct||sourceEvent==='product'&&['PT-003','PT-004'].includes(id))){
    const product=recentProductAssessment(answers,false,{returnToColor});
    if(product?.hazard)return assessProblem(id,{...answers,hazard:product.hazard},settings);
    if(product)return product;
    if(milkyProduct&&!details.productDose)details.productDose='checked';
  }

  if (confirmedHazard==='flood'&&(stormCase||newRunoff||heavyRain)) {
    if (!Object.hasOwn(followups.rainEquipment.options,details.rainEquipment)) return {status:'stop',question:'rainEquipment',pendingHazard:'contamination',immediateNotice:rainAccessNotice};
    if (!details.rainDebris) return {status:'stop',question:'rainDebris',pendingHazard:'contamination'};
  }
  if (confirmedHazard==='sewage') {
    const question=nextSewageQuestion(details);
    if(question)return {status:'stop',question,pendingHazard:'contamination'};
  }
  if(confirmedHazard==='access'||!confirmedHazard&&isAccessEntry(id)){
    const care=accessAssessment(id,answers);
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    const result=care?.delegate?accessResult(assessProblem(care.delegate.id,care.delegate.answers,settings)):care;
    if(heatingRoute&&result?.assessment?.id==='access-no-current-fault'&&!unsafeSource&&!broadContamination&&!chemicalContact){
      const nextDetails={...details};
      if(nextDetails.safety==='access')delete nextDetails.safety;
      return assessProblem(id,{...answers,hazard:'none',details:nextDetails},settings);
    }
    if(result?.assessment&&(unsafeSource||broadContamination||chemicalContact))return {...result,assessment:{...result.assessment,requiresRestorationReview:true,plan:result.assessment.plan.map((item,index)=>index===result.assessment.plan.length-1?{...item,notes:[tr('Fixing access does not complete contamination cleanup. Keep the pool closed and update the source observations before swimming.','Arreglar el acceso no completa la limpieza de contaminación. Mantén cerrada la piscina y actualiza el origen antes del baño.')]}:item)}};
    return result;
  }
  if (confirmedHazard) {
    const pendingIncident=incidentQuestion(confirmedHazard,details);
    if(pendingIncident)return {status:'stop',question:pendingIncident,pendingHazard:'contamination',
      immediateNotice:tr('Keep swimmers out until you know which cleanup applies.','Impide el baño hasta saber qué limpieza corresponde.')};
    const hazardDetails=confirmedHazard==='flood'?floodGuide(details):confirmedHazard==='sewage'?sewageGuide(runoff?{...details,sewageLoad:'mixed'}:details):confirmedHazard==='fumes'?chemicalReactionGuide(tr,details.reactionSigns==='none'?'contact':details.reactionSigns):householdIncidents.has(confirmedHazard)?incidentGuides(tr,details)[confirmedHazard]:poolHazards[confirmedHazard];
    const {title,steps:actions,stepTitles,confirmation,contactMinutes,contactIndex,disinfection,editable}=hazardDetails;
    const status=confirmedHazard==='flood'&&details.rainEquipment==='wet'?'professional':hazardDetails.status;
    const titles=stepTitles??[
      tr('Isolate the affected area','Aísla la zona afectada'),
      tr('Address the specific hazard','Atiende el peligro concreto'),
      tr('Retest once corrected','Repite el análisis tras resolverlo'),
    ];
    const overfillPower=confirmedHazard==='wetEquipment'&&isWaterLossEntry(id)&&details.lossHighSite==='wet';
    const unresolvedWaterSource=overfillPower||hasFireReport(details)||['wetEquipment','electrical','fumes'].includes(confirmedHazard)
      &&(runoff||unsafeDebrisSource||['flood','sewage','fuel','chemical','unknown'].includes(recordedSource)||['soap','fire','unknown'].includes(sourceEvent));
    const plan=actions.map((body,index)=>({
      key:hazardDetails.stepKeys?.[index]??(index===actions.length-1?'verify':index===contactIndex?'incident-contact':confirmedHazard+'-'+index),title:titles[index],body,requirement:hazardDetails.stepRequirements?.[index],
    }));
    if(hazardDetails.chemicalSource)plan.at(-1).notes=[tr('Clear water and normal chlorine readings alone do not confirm that chemical contamination has been removed.','El agua clara y un valor normal de cloro no confirman por sí solos que se haya eliminado la contaminación química.')];
    if(hazardDetails.chemicalSource&&returnToColor)plan.at(-1).notes.push(reviewColorAfterCleanup);
    const reactionWithDrain=confirmedHazard==='fumes'&&drainReported;
    if(reactionWithDrain){
      const drain=poolHazards.drain;
      plan.splice(-1,0,...drain.steps.slice(0,-1).map((body,index)=>({key:`drain-${index}`,title:drain.stepTitles[index],body})));
      plan.at(-1).notes=[drain.steps.at(-1)];
    }
    const reason=reactionWithDrain?tr(
      hazardDetails.reason.en+' The drain cover also needs repair before swimming.',
      hazardDetails.reason['es-ES']+' También hay que reparar la tapa del desagüe antes del baño.'
    ):hazardDetails.reason??hazardReasons[confirmedHazard];
    if(unresolvedWaterSource&&confirmedHazard!=='wetEquipment')plan.at(-1).notes=[...(plan.at(-1).notes??[]),tr('Clearing the immediate hazard does not complete water cleanup. Once the area and equipment are cleared, use Update observations to review what entered and follow that cleanup plan. Keep everyone out until both are complete.','Resolver el peligro inmediato no completa la limpieza del agua. Cuando la zona y el equipo estén autorizados, usa Actualizar observaciones para revisar qué entró y seguir su plan de limpieza. Impide el baño hasta completar ambas tareas.')];
    return {status,assessment:{id:confirmedHazard,title,reason,plan,
      ...(reactionWithDrain?{drainClearanceQuestion}:{}),
      status,safety:true,confirmation,contactMinutes,disinfection,editable,...(confirmedHazard==='chemical'?{cleanupCopyRevision:1}:{}),noDosing:hazardDetails.noDosing,floodRevision:hazardDetails.floodRevision,recoveryPlanScope:hazardDetails.recoveryPlanScope,recoveryPlanTimed:hazardDetails.recoveryPlanTimed,recoveryPlanDrain:hazardDetails.recoveryPlanDrain,cleanupScope:hazardDetails.cleanupScope,cleanupNote:hazardDetails.cleanupNote,cryptoCleared:hazardDetails.cryptoCleared,sewageStage:hazardDetails.sewageStage,sewagePreview:hazardDetails.sewagePreview,professionalHelp:hazardDetails.professionalHelp,sewageAlternative:hazardDetails.sewageAlternative,filterCleanupKey:hazardDetails.filterCleanupKey,chemicalSource:hazardDetails.chemicalSource,requiresSourceClearance:hazardDetails.requiresSourceClearance,contaminationRevision:1,requiresRestorationReview:hazardDetails.requiresRestorationReview||unresolvedWaterSource,requiresChecklist:true,alternatives:[]}};
  }

  const bubbles=!!jetCaseTitle(answers)||hasSurfaceBubbles(id,answers)
    ||details.ffLook==='bubbles'||details.ffBubbles==='feature';
  const surfaceCare=isFloatingEntry(id)||hasSurfaceBubbles(id,answers)
    ||id==='PT-011'&&(['film','foam'].includes(clue)||['film','foam'].includes(details.swimmers));
  if(details.eqPressureResult==='danger'||(bubbles||surfaceCare)&&['danger','gauge'].includes(details.eqPressure)){
    return equipmentPressureStop(details.eqPressure==='gauge');
  }
  const stopped=flow==='noFlow'||bubbles&&details.pumpState==='prime'&&flow!=='normal';
  const familySafety=[
    [isHeatingEntry,'htSafety','safe'],[isControlEntry,'ctSafety','safe'],[isSaltEntry,'sgSafety','safe'],
    [isEquipmentEntry,'eqSafety','dry'],[isCleanerEntry,'clSafety','safe'],[isWaterLossEntry,'lossSafety','safe'],
    [isSurfaceEntry,'sfSafety','safe'],
  ].find(([matches])=>matches(id));
  const familyGatePending=familySafety&&details[familySafety[1]]!==familySafety[2];
  const pressureConcern=['danger','gauge'].includes(details.eqPressure);
  if((heatingRoute&&details.htSafety==='safe'||stopped&&!surfaceCare&&!familyGatePending)&&pressureConcern)return equipmentPressureStop(details.eqPressure==='gauge');
  if(heatingRoute&&details.htSafety==='safe'&&details.eqSafety==='damaged')return equipmentAssessment('EQ-FLOW',answers,settings);
  const support=surfaceCare&&details.eqSafety!=='damaged'&&details.pumpState!=='fault'
    &&!details.pfSymptoms?.includes('trip')&&details.pfSafety!=='electrical'&&details.pfError!=='electrical'
    ||stopped&&familyGatePending?null:supportingEquipment(id,answers,settings,context);
  if(support)return support;
  if(surfaceCare&&details.pumpState==='fault')return refineEquipment('PT-001',{...answers,flow:'abnormal'},settings);
  if(stopped&&!surfaceCare&&!familyGatePending){
    const result=stoppedCirculation(answers,settings,bubbles);
    return heatingRoute?heatingEquipmentResult(result,id,answers,{stopped:flow==='noFlow'}):result;
  }

  const animal=animalAssessment(id,answers,settings);
  if(animal)return animal;
  const spots=isSpotEntry(id)?spotSurfaceRoute(answers,assessProblem)??spotAssessment(id,answers,settings):null;
  if(spots){
    if(spots.hazard)return assessProblem(id,{...answers,hazard:spots.hazard,details:{...details,products:'mixed'}},settings);
    if(spots.delegate){const result=assessProblem(spots.delegate.id,spots.delegate.answers,settings);return result.assessment?{...result,assessment:{...result.assessment,spotOrigin:true}}:result;}
    return spots;
  }
  const floating=floatingAssessment(id,answers,settings);
  if(floating){
    if(floating.hazard)return assessProblem(id,{...answers,hazard:floating.hazard,...(floating.hazard==='fumes'?{details:{...details,products:'mixed'}}:{})},settings);
    if(stopped&&floating.assessment&&!floating.assessment.chemicalSource)return stoppedCirculation(answers,settings,bubbles);
    if(floating.delegate){
      const result=assessProblem(floating.delegate.id,floating.delegate.answers,settings);
      if(!result.assessment)return result;
      const closerLook=details.ffWaterline==='unclear'&&result.assessment.id==='surface-stain-review';
      return {...result,assessment:{...result.assessment,floatingOrigin:true,
        ...(closerLook?{title:tr('The buildup needs a closer look','Hace falta revisar mejor el cerco')}:{}),
      }};
    }
    if(bubbles&&flow==='abnormal'&&!details.pumpState&&!floating.assessment?.chemicalSource)return {status:'stop',question:'runningPumpState'};
    const surfaceFilm=floatingSurfaceRoute(answers,floating,assessProblem);
    if(surfaceFilm)return finishCare(surfaceFilm);
    return floating.assessment?.jetCare&&floating.assessment.id!=='air-feature'
      &&!(flow==='off'&&details.pumpSchedule==='scheduled'&&!floating.assessment.waterlineCompanion)?floating:finishCare(floating);
  }

  if(isGrowthEntry(id)||['pink','white','pollen'].includes(details.algaeColor)){
    const care=growthSurfaceRoute(answers,assessProblem)??growthAssessment(id,answers,settings);
    if(care?.delegate){const result=assessProblem(care.delegate.id,care.delegate.answers,settings);return result.assessment?{...result,assessment:{...result.assessment,growthOrigin:true}}:result;}
    return finishCare(care);
  }

  if(isSurfaceEntry(id)){
    const care=physicalSurfaceRoute(answers,assessProblem)??physicalAssessment(id,answers,{coordinateFlow:context?.coordinate});
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate)return physicalResult(assessProblem(care.delegate.id,care.delegate.answers,settings));
    return finishCare(care);
  }
  if(isControlEntry(id)){
    const care=controlAssessment(id,answers);
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate)return controlResult(assessProblem(care.delegate.id,care.delegate.answers,settings));
    return care;
  }
  if(isHeatingEntry(id)){
    const care=heatingAssessment(id,answers);
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate){
      const result=assessProblem(care.delegate.id,care.delegate.answers,settings);
      return care.equipment?heatingEquipmentResult(result,id,answers):heatingLeakResult(result,answers);
    }
    return care;
  }
  if(isCleanerEntry(id)){
    const care=cleanerAssessment(id,answers);
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate){const result=assessProblem(care.delegate.id,care.delegate.answers,settings);return result.assessment?.noDosing?{...result,assessment:{...result.assessment,cleaner:true}}:result;}
    return care;
  }
  if(isWaterLossEntry(id)){
    const care=waterLossAssessment(id,answers);
    if(care?.outsideWater){
      const flood=assessProblem(id,{...answers,hazard:'flood'},settings);
      if(!flood.assessment)return flood;
      const instruction=tr('Keep everyone out and leave the water and equipment alone. Ask a pool professional to identify what entered and plan the cleanup. If sewage may have entered, tell them and follow local public health guidance. If the area or equipment flooded, have it cleared before doing any cleanup.','Impide el baño y deja el agua y el equipo como están. Pide a un profesional que identifique qué entró y planifique la limpieza. Si pudieron entrar aguas residuales, avísale y sigue las indicaciones de salud pública local. Si se inundó la zona o el equipo, pide autorización antes de limpiar.');
      return {...flood,assessment:{...flood.assessment,reason:instruction,plan:flood.assessment.plan.map((item,index)=>index===0?{...item,notes:[instruction]}:item)}};
    }
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate){const result=assessProblem(care.delegate.id,care.delegate.answers,settings);return result.assessment?{...result,assessment:{...result.assessment,waterLoss:true,noDosing:true}}:result;}
    return care;
  }
  if(isEquipmentEntry(id)){
    const care=equipmentAssessment(id,answers,settings);
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate){const result=assessProblem(care.delegate.id,care.delegate.answers,settings);return result.assessment?.equipment?mechanicalEquipmentResult(result):result;}
    return care;
  }
  if(isSaltEntry(id)){
    const care=saltAssessment(id,answers,settings,{coordinateFlow:context?.coordinate});
    if(care?.hazard)return assessProblem(id,{...answers,hazard:care.hazard},settings);
    if(care?.delegate)return saltResult(assessProblem(care.delegate.id,care.delegate.answers,settings));
    return finishCare(saltResult(care));
  }
  if(isChemistryEntry(id)){
    const care=chemistryAssessment(id,answers,settings);
    if(care?.delegate)return assessProblem(care.delegate.id,care.delegate.answers,settings);
    // Existing pump/filter distinctions take priority over dosing. They must
    // still be shown for an explicitly stopped, weak or unknown flow.
    if(!context?.coordinate&&answers.flow!=='normal'){
      const equipment=refinedProblem('PT-001',answers,settings,context);
      if(equipment)return equipment.assessment?.equipment?mechanicalEquipmentResult(equipment):equipment;
    }
    if(answers.bottom!=='yes'&&care.assessment){care.status='stop';care.assessment.status='stop';}
    return care;
  }
  const refined=refinedProblem(id,answers,settings,context);
  if(refined)return refined;

  if((details.algaeAfterCare==='dust'||details.blackAlgaeAfterCare==='dust')&&(id!=='PT-001'||clue!=='afterAlgae')){
    return assessProblem('PT-001',{...answers,clue:'afterAlgae',details:{...details,algaeResponse:'residue',algaeWait:'done'}},settings);
  }
  if(id==='PT-006'&&(answers.primaryQuestionsFirst||answers.surfaceLocationInterview)&&!details.rustNow)return {status:'more',question:'rustNow'};
  if(id==='PT-006'&&details.rustNow==='mark'){
    return assessProblem('SURF-MARK',{...answers,clue:'',details:{...details,sfFocus:'stain'}},settings);
  }
  if(id==='PT-006'&&details.rustNow==='clear')return {status:'more',assessment:{
    id:'rust-tint-cleared',status:'more',title:tr('The rusty tint has cleared','El tono a óxido desapareció'),
    reason:tr('The water and finish are clear. Check a fresh sample before closing this issue.','El agua y el acabado están limpios. Comprueba una muestra reciente antes de cerrar el problema.'),
    plan:[{...steps.verify,key:'verify'}],ownerRecheckQuestion:'rustNow',noDosing:true,alternatives:[],
  }};
  if(id==='PT-007'&&(answers.primaryQuestionsFirst||answers.surfaceLocationInterview)){
    if(!details.darkOrigin&&details.stainCheck==='none')return {status:'stop',question:'darkOrigin'};
    if(details.darkOrigin==='unknown'&&bottom!=='yes')return unidentifiedWater({dark:true});
  }
  const handoff=presentationHandoff(id,answers);
  if(handoff?.question)return {status:'stop',question:handoff.question};
  if(handoff?.id)return assessProblem(handoff.id,handoff.answers,settings);
  const debris=heavyPlantDebris(id,answers);
  if(debris)return debris;

  if(asksSurfaceLocation(answers)&&['PT-006','PT-008'].includes(id)&&!details.rustNow&&!details.colorSurfaceMarks&&clue!=='lighting'&&details.tintSample!=='lighting'){
    return {status:'more',question:'colorSurfaceMarks'};
  }
  if(id==='PT-005'&&details.stainCheck==='floats'){
    return assessProblem('GROW-POLLEN',{...answers,clue:'',details:{...details,gwFocus:'yellow',gwSource:'none',gwYellow:'floating'}},settings);
  }
  const surfaceColor=colorSurfaceRoute(id,answers,assessProblem);
  if(surfaceColor)return finishCare(surfaceColor);
  const greenWater=['PT-003','PT-004'].includes(id);
  const combined=combinedMetalCheck(details);
  if(combined&&!greenWater)return combined;
  let flashMineral=false;
  if(id==='PT-010'){
    const flash=assessMetalFlash({...details,...(details.metalIdentity==='multiple'||details.metals==='multiple'?{metalIdentity:metalEvidence(details)}:{})},settings,metalFinding);
    if(!flash.delegate)return flash;
    if(flash.delegate==='green')return assessProblem('PT-003',{...answers,clue:'none',details:{...details,greenAppearance:'cloudy',...(details.flashTiming==='later'?{greenTiming:'gradual'}:{})}},settings);
    if(['particles','phosphate'].includes(flash.delegate)){
      const key=flash.delegate==='phosphate'?'phosphateCloud':'particles';
      const check=particleCheck(key,answers);
      if(check&&!check.key)return {...check,status:check.status??'more'};
      const target=check?.key??key;
      return {status:'stop',assessment:{...findings[target],id:target,status:'stop',alternatives:[],particleRevision:1,requiresChecklist:true,requiresNormalFlow:true}};
    }
    if(['optical','plant'].includes(flash.delegate))return {status:'more',assessment:{...findings[flash.delegate],id:flash.delegate,status:'more',alternatives:[]}};
    flashMineral=flash.delegate==='mineral';
  }
  const productEvent=['PT-009','PT-010'].includes(id);
  const question=nextProblemQuestion(id,context?.support?{...answers,flow:'equipment-handled'}:answers);
  const status=bottom!=='yes'||productEvent||id==='PT-007'||chlorine?.kind==='aboveLimit'?'stop':'more';

  if (!greenWater&&[details.metals,details.greenMetals].includes('confirmed')) {
    if (!details.metalIdentity) return {status,question:'metalIdentity'};
    if (details.metalIdentity==='unknown') return {status,question:null,pendingMetal:true};
  }

  let reason;
  let greenAlgaeInWater=false;
  const manganeseReview=id==='PT-008'&&['neither','negative'].includes(details.metals)&&details.tintSample==='colored';
  if(manganeseReview&&!Object.hasOwn(followups.manganeseCheck.options,details.manganeseCheck))return {status,question:'manganeseCheck'};
  if(manganeseReview&&details.manganeseCheck==='notTested')return {status,assessment:{
    id:'manganese-unmeasured',status,title:tr('Check for manganese in the purple water','Comprueba si hay manganeso en el agua morada'),
    reason:tr('A copper and iron test leaves manganese unchecked. A purple tint alone cannot identify it.','Un análisis de cobre y hierro deja el manganeso sin comprobar. El tono morado por sí solo no lo identifica.'),
    plan:[{key:'identifyMetal',title:tr('Use a test that names manganese','Usa una prueba que indique manganeso'),
      body:tr('Compare a fresh sample with the kit’s range and read time. If the kit cannot measure it, have a pool shop or lab test it. Report what changed when you have a result.','Compara una muestra reciente con el rango y tiempo de lectura. Si el kit no puede medirlo, lleva la muestra a una tienda de piscinas o laboratorio. Indica qué cambió cuando tengas el resultado.')}],
    noDosing:true,requiresMetalIdentity:true,ownerRecheckQuestion:'manganeseCheck',alternatives:[],
  }};
  const reportedMetal=manganeseReview&&details.manganeseCheck==='detected'?'manganese':metalEvidence(details);
  const detectedMetal=metalNames[reportedMetal];
  const negativeMetal=['negative','neither'].includes(reportedMetal);
  const unidentifiedMetal=[details.metals,details.greenMetals,details.metalIdentity].some(value=>['confirmed','multiple'].includes(value));
  if (id==='PT-003') {
    const {greenClarity,greenAppearance,greenTiming:timing,greenDebris:debris}=details;
    const appearance=greenClarity??greenAppearance;
    const clarityAnswered=!!greenClarity;
    const chlorineAnswer=details.greenChlorine??details.sanitizer;
    const metals=reportedMetal;
    const noSurfaceGrowth=details.growthObserved==='no'||details.algaeColor==='water';
    const establishedMetal=!!detectedMetal||unidentifiedMetal||metals==='source';
    const highChlorine=chlorineAnswer==='high'||chlorine?.kind==='aboveLimit';
    // The issue title and old defaults are not observations of water clarity.
    if(noSurfaceGrowth&&!appearance&&!establishedMetal&&!highChlorine){
      return {status,question:explicitOpening&&clue==='none'&&!details.algaeColor&&!answers.weeklyGreenInterview?'greenAppearance':'greenClarity'};
    }
    if(noSurfaceGrowth&&appearance==='cloudy'&&!establishedMetal&&!highChlorine&&!confirmedAlgaeRecurrence(details)){
      if(!timing&&!details.algaeResponse)return {status,question:'greenTiming'};
      if(timing==='dirt'&&!debris)return {status,question:'greenDebris'};
      if(!chlorineAnswer&&(timing!=='metalEvent'||negativeMetal)&&!(timing==='dirt'&&debris==='settles'))return {status,question:'greenChlorine'};
      if(timing==='noPattern'&&!debris)return {status,question:'greenDebris'};
    }
    const algaeOnSurfaces=!noSurfaceGrowth&&(['recurring','brushed','film'].includes(clue)
      || ['recurring','brushed'].includes(details.patches)
      || (details.growthObserved==='yes'||asksSurfaceLocation(answers)&&clue==='patches')&&['green','yellow','black'].includes(details.algaeColor));
    const cloudy=appearance==='cloudy';
    const dirtEvent=timing==='dirt';
    const distinctSediment=debris==='settles'&&(dirtEvent&&(!cloudy||clarityAnswered||noSurfaceGrowth)||noSurfaceGrowth&&timing==='noPattern');
    const metalEvent=timing==='metalEvent';
    const algaeInWater=cloudy&&(!metalEvent||negativeMetal)&&!distinctSediment
      && (noSurfaceGrowth&&!!timing&&!dirtEvent&&timing!=='treated'&&timing!=='metalEvent'
        || !!timing&&(!dirtEvent||!!debris)&&(chlorineAnswer==='low'||timing==='gradual'&&['inRange','unknown'].includes(chlorineAnswer)));
    if(asksSurfaceLocation(answers)&&!noSurfaceGrowth&&clue==='patches'&&!details.algaeColor)return {status,question:'algaeColor'};
    add(algaeOnSurfaces,'algae');
    add(!!detectedMetal||unidentifiedMetal,'testedMetal');
    add(metals==='source'||(metalEvent&&!!appearance&&!negativeMetal),'metal');
    if (!algaeOnSurfaces&&algaeInWater) {
      order.push('algae');
      greenAlgaeInWater=noSurfaceGrowth;
      reason=chlorineAnswer==='low'
        ?tr('The water is green and cloudy, and free chlorine tested below your pool’s target. Algae can grow in the water even if you see no patches.','El agua está verde y turbia, y el cloro libre quedó por debajo del objetivo de tu piscina. Las algas pueden crecer en el agua aunque no veas manchas.')
        :noSurfaceGrowth
          ?tr('Green, cloudy water points to a likely algae bloom. Green algae can grow in the water even if you see no patches. Test the water before treating it.','El agua verde y turbia apunta a un brote de algas. Las algas verdes pueden crecer en el agua aunque no veas manchas. Analiza el agua antes de tratarla.')
          :tr('The water has grown greener over time and looks cloudy across the pool. That pattern supports algae growth even without visible patches.','El agua se ha puesto más verde con el tiempo y está turbia en toda la piscina. Ese patrón apunta a algas aunque no se vean manchas.');
    }
    add(distinctSediment,'greenSediment');
    add(appearance==='clear'&&(noSurfaceGrowth||clarityAnswered||!!timing)&&!negativeMetal,'metal');
    if (order[0]==='algae'&&algaeOnSurfaces&&clue==='film') {
      reason=tr('A slippery green film on a wall or step points to algae growing on the pool surface.','Una película verde resbaladiza en una pared o un escalón apunta a algas en la superficie de la piscina.');
    }
    if (!order.length&&question&&!highChlorine) return {status,question};
  } else {
    if(heavySwim&&id==='PT-002'&&testedChlorine==='low'&&['uniform','none'].includes(clue)&&!milkyProduct)order.push('lowSanitizer');
    if (id==='PT-009'&&clue==='multiple'&&!details.products) return {status,question:'products'};
    if (id==='PT-009'&&clue==='multiple'&&['unknown','none'].includes(details.products)) {
      return {status,question:null,pendingTreatment:true};
    }
    add(clue==='plaster'||details.whiteSource==='plaster'||details.milkyChange==='plaster','plaster');
    const flakesAfterProduct=flashMineral||(id==='PT-009'&&clue==='particles')||details.products==='particles'||details.whiteSource==='product'||details.milkyChange==='product';
    if (flakesAfterProduct&&!details.mineralProduct&&!order.length) return {status,question:'mineralProduct'};
    add(flakesAfterProduct,details.mineralProduct==='phosphate'?'phosphateCloud':'precipitate');
    add(details.milkyFilter==='de','milkyMedia');
    add(details.milkyReadings==='mineral','milkyMineral');
    add(details.milkyFilter==='gauge','milkyPressure');
    add(clue==='lighting'||details.tintSample==='lighting','optical');
    const metalsConfirmed=!!detectedMetal||reportedMetal==='confirmed'||reportedMetal==='multiple'||id==='PT-004'&&unidentifiedMetal;
    const metalSource=id==='PT-004'?!negativeMetal&&(clue==='source'||reportedMetal==='source')
      :!['neither','negative'].includes(details.metals)&&(clue==='source'||details.metals==='source');
    add(metalsConfirmed,'testedMetal');
    add(!metalsConfirmed&&metalSource,'metal');
    add(id==='PT-004'&&!negativeMetal&&details.greenClarity==='clear'&&(clue==='colored'||details.tintSample==='colored'),'metal');
    if (id==='PT-010'&&details.chlorinatedAppearance==='tinted'&&!details.metals&&!order.length) {
      return {status,question:'metals'};
    }
    add(id==='PT-010'&&details.chlorinatedAppearance==='tinted'&&!metalsConfirmed&&!!details.metals,'postChlorineMetal');
    const colorWithDebris=['PT-005','PT-007'].includes(id)&&(clue==='leaves'||clue==='soil');
    if (colorWithDebris&&!details.stainCheck) return {status,question:'stainCheck'};
    if (id==='PT-001'&&details.sample==='settles'&&!details.cloudTrigger) return {status,question:'cloudTrigger'};
    add(details.stainCheck==='surface'||(!colorWithDebris&&details.debris==='leaves'),'plant');
    add(details.stainCheck==='settles'||(details.debris==='soil'&&details.stainCheck!=='tint')
      ||(id==='PT-001'&&details.sample==='settles'&&details.cloudTrigger==='debris')
      ||(id!=='PT-001'&&details.sample==='settles'),'particles');
    add(clue==='film'||details.swimmers==='film','film');
    add(clue==='local'||(details.products==='local'&&id!=='PT-010')
      ||(id==='PT-010'&&details.chlorinatedAppearance==='clouded'&&details.products==='local'),'localizedProduct');
    add(details.sanitizer==='low'||details.milkyReadings==='low','lowSanitizer');
  }
  add(!context?.support&&flow==='weak'&&details.circulation==='basket','basket');
  add(!context?.support&&flow==='weak'&&details.circulation==='gauge','gauge');
  add(!context?.support&&flow==='weak'&&details.circulation==='neither','flow');

  if (details.sanitizer==='high'||details.milkyReadings==='high'
    ||greenWater&&(details.greenChlorine==='high'||chlorine?.kind==='aboveLimit')) order.unshift('highSanitizer');
  if (!order.length&&id==='PT-002'&&details.milkyReadings==='inRange'&&details.milkyFilter==='none') order.push('fineParticles');
  if (!order.length&&['PT-001','PT-011'].includes(id)&&details.sanitizer==='inRange') {
    if(!details.cloudBalance)return {status,question:'cloudBalance'};
    if(details.cloudBalance==='mineral'){
      order.push(details.mineralBalance==='normal'&&details.cloudFilter==='loaded'?'gauge':'milkyMineral');
    }
    if(details.cloudBalance==='lowPH')order.push('lowPH');
    if(details.cloudBalance==='normal'){
      if(!details.cloudFilter)return {status,question:'cloudFilter'};
      order.push(details.cloudFilter==='loaded'?'gauge':'fineParticles');
    }
  }
  if(order[0]==='milkyMineral'&&question==='milkyFilter'&&id==='PT-002')return {status,question};
  if(order[0]==='milkyMineral'&&details.mineralBalance==='normal'){
    const nextCause=order.findIndex(item=>!['precipitate','milkyMineral'].includes(item));
    if(nextCause>0)order.splice(0,nextCause);
  }
  let [key,...alternatives]=order;
  const particle=particleCheck(key,answers);
  if(particle&&!particle.key)return {...particle,status:particle.status??status};
  if(particle?.key)key=particle.key;
  if(key==='fineParticles'&&answers.recurringSymptomsInterview&&flow==='normal'){
    const pattern=details.persistentCloud;
    if(!Object.hasOwn(followups.persistentCloud.options,pattern))return {status,question:'persistentCloud'};
    if(['greenWater','greenPatches','mustard'].includes(pattern)){
      const water=pattern==='greenWater';
      const algaeDetails={...details,growthObserved:water?'no':'yes',
        algaeColor:water?'water':pattern==='mustard'?'yellow':'green'};
      if(water){algaeDetails.greenClarity='cloudy';algaeDetails.greenTiming='gradual';}
      return assessProblem('PT-003',{...answers,clue:water?'none':'recurring',details:algaeDetails},settings);
    }
  }
  alternatives=alternatives.filter(item=>!['precipitate','milkyMineral'].includes(item));
  if (!key) {
    if (!question&&greenWater) return greenWaterReview(status);
    if(!question&&['PT-007','PT-008'].includes(id)&&bottom!=='yes')return unidentifiedWater({dark:id==='PT-007'});
    if(!question&&partyCloud)return {status:'stop',assessment:{
      id:'swimming-water-check',
      title:tr('Test the water and check the filter','Analiza el agua y revisa el filtro'),
      reason:tr('Heavy swimming can lower free chlorine. Use a fresh test to choose what to do next.','Bañarse mucho puede bajar el cloro libre. Usa un análisis reciente para decidir qué hacer.'),
      plan:[busySwimWaterCheck,{...steps.verify,key:'verify'}],
      status:'stop',editable:true,requiresChecklist:true,noDosing:true,requiresRestorationReview:true,alternatives:[],
    }};
    return {status,question};
  }
  if (key==='algae'&&!greenAlgaeInWater&&!['green','yellow','black','water'].includes(details.algaeColor)) return {status,question:'algaeColor'};
  if(key==='algae'&&!greenAlgaeInWater){
    const route=algaeSurfaceRoute(id,answers,assessProblem);
    if(route)return route;
  }
  if (key==='algae'&&!greenAlgaeInWater&&details.algaeColor==='black') {
    const after=details.blackAlgaeAfterCare??details.algaeAfterCare;
    const sfFinish=details.blackAlgaeFinish??details.bsFinish??settings.finish;
    if(after==='flat')return assessProblem('SURF-MARK',{...answers,skipSurfaceLocation:true,clue:'',details:{...details,sfFocus:'stain',sfFinish}},settings);
    if(after==='damage')return assessProblem('SURF-FINISH',{...answers,skipSurfaceLocation:true,clue:'',details:{...details,sfFocus:'finish',sfFinish}},settings);
    const plan=after==='patches'?blackAlgaePlan.flatMap(item=>item.key==='verify'?[blackAlgaeReturn,item]:[item]):blackAlgaePlan;
    return {status,assessment:{...findings.algae,id:key,status,
      title:tr('Black algae is likely','Es probable que haya algas negras'),
      reason:blackAlgaeReason,plan,blackAlgaeRevision,
      algaeColor:'black',algaeCopyRevision:1,waitForAlgae:true,chlorineVerification:'algae',ownerRecheckQuestion:'blackAlgaeAfterCare',
      ...(sfFinish?{blackAlgaeFinish:sfFinish}:{}),
      alternatives:alternatives.slice(0,2).map(item=>findings[item].title),
    }};
  }
  if (['metal','testedMetal','postChlorineMetal'].includes(key)) {
    if(greenWater&&!detectedMetal){
      const event=clue==='source'||reportedMetal==='source'||unidentifiedMetal
        ||details.greenTiming==='metalEvent';
      return greenMetalReview(status,event?'event':'copper');
    }
    if (!details.metals&&!details.greenMetals&&!details.metalIdentity) return {status,question:'metals'};
    const wasConfirmed=details.metals==='confirmed'||details.greenMetals==='confirmed'||!!detectedMetal||reportedMetal==='multiple';
    if (wasConfirmed&&!detectedMetal&&!details.metalIdentity) {
      return {status,question:'metalIdentity'};
    }
    if (wasConfirmed&&details.metalIdentity==='unknown') return {status,question:null,pendingMetal:true};
    const assessment=metalFinding(reportedMetal,wasConfirmed);
    return {status,assessment:{...assessment,status,alternatives:alternatives.slice(0,2).map(item=>findings[item].title)}};
  }
  const finding=findings[key];
  let title=finding.title;
  let plan=personalizeChlorinePlan(finding.plan,settings);
  if(key==='fineParticles'&&details.persistentCloud==='haze'){
    plan=plan.map(item=>item.key==='fineFilter'?{...item,notes:[...(item.notes??[]),tr(
      'If the haze comes back, compare filter pressure at the same pump speed and pool or spa mode. Test free chlorine, pH, alkalinity and calcium hardness. Use Update observations to enter those results and note any new growth or recent pool products.',
      'Si vuelve la turbidez, compara la presión del filtro a la misma velocidad y en el mismo modo piscina o spa. Mide el cloro libre, el pH, la alcalinidad y la dureza cálcica. Introduce los valores en Actualizar observaciones e indica si hay crecimiento nuevo o productos recientes.')] }:item);
  }
  if(partyCloud&&key!=='lowSanitizer'){
    const index=plan.findIndex(item=>item.key==='readings');
    if(index>=0)plan=plan.map((item,i)=>i===index?busySwimWaterCheck:item);
    else if(id!=='PT-002')plan=[...plan.slice(0,-1),busySwimWaterCheck,plan.at(-1)];
  }
  const algaeColor=greenAlgaeInWater||details.algaeColor==='water'?'green':details.algaeColor;
  if (key==='algae') {
    title=tr(algaeNames[algaeColor].en+' is likely','Es probable que haya '+algaeNames[algaeColor]['es-ES'].toLowerCase());
    plan=plan.map(item=>item.key==='verify'?{...item,body:algaeCare.verify}:item);
    if (algaeColor==='yellow') reason=tr('Yellow or mustard-colored dust that brushes away and returns points to mustard algae. Brush the affected areas, clean exposed pool tools, and use chlorine shock labeled for mustard algae.','El polvo amarillo o mostaza que se desprende y vuelve apunta a algas mostaza. Cepilla las zonas afectadas, limpia los utensilios expuestos y usa cloro de choque indicado para estas algas.');
    if (algaeColor==='yellow') plan=plan.map(item=>item.key==='brush'?{...item,body:tr('Use a brush suitable for the pool finish and concentrate on the attached yellow patches, including shaded steps, corners, and behind ladders. Clean exposed pool tools so growth is not reintroduced.','Usa un cepillo adecuado para el revestimiento y céntrate en las manchas amarillas, incluidos escalones sombreados, rincones y detrás de escaleras. Limpia los utensilios expuestos para evitar reintroducir las algas.')}:item);
    const brush=plan.find(item=>item.key==='brush');
    plan=plan.filter(item=>item.key!=='brush').map(item=>item.key==='product'&&algaeColor==='yellow'?{...item,notes:[...(item.notes??[]),brush.body]}:item);
  }
  if(key==='fineParticles'){
    plan=plan.map(item=>item.key==='fineFilter'?{...item,notes:[...(item.notes??[]),tr(
      'Start with normal filtration. Before you choose a clarifier or a product that makes particles settle, check your filter type and how you would remove the settled material. Use the product only if its label fits your filter and waste setup.',
      'Empieza con la filtración normal. Antes de elegir un clarificante o un producto que deposite las partículas, revisa tu tipo de filtro y cómo retirarías el material del fondo. Usa el producto solo si su etiqueta permite tu filtro y sistema de desagüe.',
    )]}:item);
  }
  const mineral=['precipitate','milkyMineral'].includes(key);
  if (mineral) {
    const check=id==='PT-002'?steps.milkyVerify:steps.mineralVerify;
    plan=plan.map(item=>item.key==='verify'?{...check,key:'verify'}:item);
  }
  if (key==='precipitate') {
    title=findings.milkyMineral.title;
    const products={
      calhypo:tr('cal-hypo shock','cloro de choque de hipoclorito cálcico'),
      calcium:tr('a calcium hardness increaser','un producto para subir la dureza cálcica'),
      alkalinity:tr('an alkalinity or pH increaser','un producto para subir la alcalinidad o el pH'),
    };
    const product=Object.hasOwn(products,details.mineralProduct)
      ?products[details.mineralProduct]:tr('a pool product','un producto para la piscina');
    reason=tr(`The haze started after adding ${product.en}. Calcium may be part of the haze. Check the current readings before adding more product.`,
      `La turbidez empezó tras añadir ${product['es-ES']}. El calcio podría estar contribuyendo a la turbidez. Revisa los valores actuales antes de añadir más producto.`);
    if(id==='PT-002')plan=plan.map(item=>item.key==='mineralAfterTest'?{...steps.milkyBalance,key:'milkyBalance'}:item);
  }
  const decidingClues=id==='PT-002'?[
    ...(clue&&clueQuestions.white.options[clue]?[clueQuestions.white.options[clue]]:[]),
    ...['milkyReadings','milkyFilter','milkyChange'].filter(question=>details[question]&&followups[question]?.options[details[question]])
      .map(question=>followups[question].options[details[question]]),
  ].slice(0,2):[];
  return {status,assessment:{...finding,title,plan,...(decidingClues.length?{decidingClues}:{}),reason:reason&&['algae','precipitate'].includes(key)?reason:finding.reason,id:key,status,
    ...(['particles','settledDirt','mixedDirt','precipitate','milkyMineral','phosphateCloud'].includes(key)?{particleRevision:1,requiresChecklist:true,requiresNormalFlow:true}:{}),
    ...(key==='algae'?{algaeColor,algaeCopyRevision:1,waitForAlgae:true,chlorineVerification:'algae',ownerRecheckQuestion:'algaeAfterCare'}:{}),
    ...(mineral?{mineralSelfCheck:true}:{}),extraReadings:mineral?['ta','ch']:[],alternatives:alternatives.slice(0,2).map(item=>findings[item].title)}};

}

function greenMetalReview(status,kind){
  const copper=kind==='copper';
  const assessment=metalFinding(undefined,false);
  const identify={
    key:'identifyMetal',
    title:copper?tr('Test the pool water for copper','Analiza si hay cobre en el agua de la piscina')
      :tr('Test the pool water for metals','Analiza si hay metales en el agua de la piscina'),
    body:copper?tr(
      'Use a home pool test that lists copper. Check its range, read time and units. Write down the level or that it was outside the test’s range. If you cannot get a usable result at home, a pool shop can test a fresh sample. Save the result before choosing a treatment for the tint.',
      'Usa una prueba casera de piscina que indique cobre. Revisa su rango, tiempo de lectura y unidad. Anota el nivel o si quedó fuera del rango. Si no consigues un resultado válido en casa, una tienda de piscinas puede analizar una muestra nueva. Guarda el resultado antes de elegir un tratamiento para el color.',
    ):tr(
      'Use home pool tests that name copper and iron. Check each test’s range and units. If your clues point to another metal, use a test that names it too. A pool shop or lab can test a fresh sample if you cannot confirm the result at home. Save the results before choosing a treatment for the color.',
      'Usa pruebas caseras para piscinas que indiquen cobre y hierro. Revisa su rango y unidad. Si las pistas apuntan a otro metal, usa una prueba que lo indique. Una tienda de piscinas o un laboratorio puede analizar una muestra nueva si no lo confirmas en casa. Guarda los resultados antes de elegir un tratamiento para el color.',
    ),
  };
  return {status,assessment:{...assessment,status,
    title:copper?tr('Copper may be causing the tint','El cobre podría estar causando el tono')
      :tr('Metals may be causing the color','Los metales podrían estar causando el color'),
    reason:copper?tr(
      'Copper can give clear pool water a green or turquoise tint. Color alone cannot tell you if copper is present.',
      'El cobre puede dar un tono verde o turquesa al agua clara de la piscina. El color por sí solo no indica si hay cobre.',
    ):tr(
      'A refill or a color change after adding a pool product can point to metals. Check a water sample before picking a treatment.',
      'Un llenado o un cambio de color tras añadir un producto a la piscina puede indicar metales. Analiza una muestra de agua antes de elegir un tratamiento.',
    ),
    plan:[identify],alternatives:[],greenMetalReview:kind,noDosing:true,
  }};
}

function greenWaterReview(status){
  const retest={
    key:'verify',
    title:tr('Recheck the color from the deck','Vuelve a mirar el color desde el borde'),
    body:tr(
      'Check whether the tint has cleared and whether you can see the deepest part. If the water stays green, use Update observations to record if it is clear or cloudy and if you see new growth. For a clear tint, check copper with a home pool test. Keep swimmers out if you cannot see the bottom. Check Swim Status before swimming.',
      'Mira si desapareció el color y si ves la parte más profunda. Si el agua sigue verde, indica en Actualizar observaciones si está clara o turbia y si ves crecimiento nuevo. Si está clara y teñida, mide el cobre con una prueba casera. Impide el baño si no se ve el fondo. Consulta el Estado de baño antes de nadar.',
    ),
  };
  return {status,assessment:{
    id:'green-tint-review',status,editable:true,noDosing:true,alternatives:[],
    title:tr('The cause of the green color is still unclear','Aún no está clara la causa del color verde'),
    reason:tr('Check how the filter is running and save a fresh water test before choosing a treatment.','Revisa cómo funciona el filtro y guarda un análisis reciente antes de elegir un tratamiento.'),
    plan:[{...steps.readings,key:'readings'},retest],
  }};
}

export function requiredStepReady(assessment, index, checked, answers, prep, evidence, chlorineRetestReady) {
  if (index<0 || index>=assessment.plan.length || checked.length!==index) return false;
  if(assessment.plan[index].requirement||['flood-recovery','sewage-recovery'].includes(assessment.plan[index].key)&&assessment.requiresRestorationReview)return false;
  if(assessment.treatmentPrerequisite&&!assessment.treatmentPrerequisite.ready){const gate=assessment.plan.findIndex(s=>s.key==='equipment-ready'||s.key==='flow');if(index>=gate)return false;}
  const key=assessment.plan[index].key;
  const normalFlow=assessment.treatmentPrerequisite?.ready===true||answers.flow==='normal'||!!(assessment.spotOrigin&&answers.details?.bsFlow==='normal');
  if(assessment.chlorineVerification&&['chem-retest','balance-retest'].includes(key))return chlorineRetestReady===true;
  if(assessment.chemistryRevision&&key==='chem-save')return assessment.measurementReady===true;
  if(assessment.requiresMetalIdentity&&['identifyMetal','flash-test'].includes(key))return false;
  if(assessment.requiresStainReview&&key==='flash-stain')return false;
  if(assessment.productDoseReview&&assessment.requiresRestorationReview&&key==='dose-review')return false;
  if(key==='high-water-help')return false;
  if(assessment.waterlineCompanion&&key.startsWith('waterline-')&&!normalFlow)return false;
  if(['filter','flow','settle','fineFilter','phosphateFilter'].includes(key)&&assessment.requiresNormalFlow)return normalFlow;
  if(key==='incident-contact')return checkDisinfection(assessment.disinfection,evidence).accepted;
  if (assessment.id!=='algae') return key!=='verify';
  if (key==='flow') return normalFlow;
  if (key==='product') return !!prep?.product && prep.confirmed===true;
  return key!=='verify';
}

export function verifyProblem(record, checks, entry, settings, now) {
  const taken=Date.parse(entry.sampleAt);
  const since=Date.parse(record.verification?.sampleAt??record.assessedAt);
  const fresh=Number.isFinite(taken) && taken>since && taken<=now && now-taken<=8*3600000;
  const water=diagnose(entry,settings);
  const needsClearance=!!record.assessment.confirmation;
  const resolutionConfirmed=record.resolutionConfirmed===true;
  const restorationReady=!record.assessment.requiresRestorationReview
    ||(resolutionConfirmed&&hasPumpRecoveryOutcome(record.assessment));
  const protocol=record.assessment.disinfection;
  const spaWaterReady=protocol?.scope!=='spa-stool'||entry.readings.fc>=3&&entry.readings.ph>=7&&entry.readings.ph<=7.8;
  const filterCleaned=protocol?.needsFilter&&(checks.filterCleaned==='yes'||recordedFilterCleanup(record));
  const contactEvidence=record.contactEvidence&&filterCleaned?{...record.contactEvidence,contactFilter:'on'}:record.contactEvidence;
  const contactReady=checkDisinfection(protocol,contactEvidence,now,entry.sampleAt).accepted;
  const measurementsReady=(record.assessment.extraReadings??[]).every(key=>entry.readings[key]!=null);
  const cleared=checks.symptom==='resolved' && checks.flow==='normal' && checks.wait==='done'
    && checks.bottom==='yes' && (checks.hazard==='none'||!checks.hazard&&!record.assessment.fireCare) && contactReady && measurementsReady
    && !record.assessment.requiresMetalIdentity && restorationReady && spaWaterReady
    && (!record.assessment.requiresSourceClearance||checks.sourceCleared==='yes')
    && (!record.assessment.drainClearanceQuestion||checks.drainCleared==='yes')
    && (!needsClearance||checks.cleared==='yes'||!record.assessment.clearanceQuestion&&record.assessment.requiresSourceClearance&&checks.sourceCleared==='yes');
  return {fresh, water:water.status, finding:water.title, accepted:fresh&&Boolean(cleared)&&water.status==='ready'};
}
