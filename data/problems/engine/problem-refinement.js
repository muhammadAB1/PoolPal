// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {filterCleaningPoint} from './filter-flow-guidance.js';
import {jetAssessment,jetLocationQuestion,jetTimingQuestion} from './jet-care.js';
import {assessPumpFault,pumpAccessAssessment,pumpFaultQuestions,pumpFaultKeys} from './pump-fault-care.js';
// Shared, evidence-led branches within PT-001–PT-012. No new catalog IDs.
import {waterTests} from './owner-treatment-copy.js';
import {pumpFlowStop,pumpSkimmerStep,pumpBasketStep,pumpPrimeStep,pumpFlowClues} from './pump-water-checks.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([key,pair])=>[key,tr(...pair)])),...(tip?{tip:tr(...tip)}:{})});
export const hasPumpRecoveryOutcome=assessment=>assessment?.id==='pump-prime'&&!assessment.safety&&!assessment.heating
  &&!assessment.urgentInterruption&&(!assessment.treatmentPrerequisite||assessment.treatmentPrerequisite.ready);

export const refinementQuestions={
  ...pumpFaultQuestions,
  jetLocation:jetLocationQuestion,
  jetTiming:jetTimingQuestion,
  pumpState:q('What is the pump doing?','¿Qué está haciendo la bomba?',{
    off:['It is off','Está apagada'],
    prime:['It runs, but the clear basket is nearly empty or water flow keeps stopping','Funciona, pero el cesto transparente está casi vacío o el caudal se corta'],
    fault:['It grinds, overheats, or keeps tripping or shutting off','Hace ruido de roce, se sobrecalienta o se apaga repetidamente'],
    running:['It runs steadily and the basket looks full of water','Funciona de forma estable y el cesto parece lleno de agua'],
  }),
  pumpSchedule:q('Is the pump meant to be running now?','¿Debería estar funcionando ahora la bomba?',{
    scheduled:['No, its normal timer has it off','No, está apagada por su horario normal'],
    unexpected:['Yes, but it is off or shows an error','Sí, pero está apagada o muestra un error'],
    unknown:['I do not know the schedule','No conozco el horario'],
  }),
  equipmentClue:q('Which other clue can you see?','¿Qué otra pista puedes ver?',{
    pumpBasket:['The pump basket is visibly packed with debris','El cesto de la bomba está lleno de residuos'],
    air:['Bubbles keep entering the pump basket or coming from the jets','Entran burbujas constantemente en el cesto o salen por las boquillas'],
    valve:['A valve was moved before the flow changed','Se movió una válvula antes de cambiar el caudal'],
    material:['Sand, powder, or dirt keeps coming out of a return jet','Sale arena, polvo o suciedad repetidamente por una boquilla'],
    none:['None of these, or I cannot tell safely','Ninguna de estas pistas o no puedo comprobarlo con seguridad'],
  },['Look through the clear pump lid to see the pump basket.','Mira el cesto a través de la tapa transparente de la bomba.']),
  airSource:q('Are air bubbles part of a feature you normally use?','¿Las burbujas vienen de una función que usas normalmente?',{
    feature:['Yes, an air feature or spa jets make these bubbles','Sí, las produce una función de aire o los chorros del spa'],
    unwanted:['No, these bubbles are new or unusual','No, son nuevas o poco habituales'],
    unknown:['I am not sure','No estoy seguro'],
  }),
  filterKind:q('Which filter do you have?','¿Qué tipo de filtro tienes?',{
    sand:['Sand filter','Filtro de arena'],de:['D.E. filter (uses a fine filter powder)','Filtro de diatomeas (usa un polvo filtrante fino)'],
    cartridge:['Cartridge filter','Filtro de cartucho'],unknown:['I need to check the filter label or manual','Necesito mirar la etiqueta o el manual'],
  },['Check the outside label or manual.','Consulta la etiqueta exterior o el manual.']),
  filterReturnResult:q('What happened after you checked the filter?','¿Qué pasó después de revisar el filtro?',{
    clear:['No more material comes out and pressure and flow are normal','Ya no sale material y la presión y el caudal son normales'],
    returning:['Material still comes out after the checks for my filter','Sigue saliendo material tras las comprobaciones de mi filtro'],
    pending:['I have not finished the checks yet','Aún no he terminado las comprobaciones'],
  }),
  algaeResponse:q('What changed after the algae treatment?','¿Qué cambió después del tratamiento contra las algas?',{
    residue:['The growth has gone or faded; only pale dust or small particles remain','El crecimiento desapareció o disminuyó; solo quedan polvo claro o partículas'],
    active:['Colored patches remain or have come back','Quedan manchas de color o han vuelto'],
    unchanged:['The water has not improved','El agua no ha mejorado'],
    unknown:['I am not sure what remains','No sé qué ha quedado'],
  },['Pale dust alone does not prove that every alga is dead.','El polvo claro por sí solo no demuestra que todas las algas estén muertas.']),
  algaeWait:q('Has the treatment’s cleaning or waiting time ended?','¿Terminó el plazo de limpieza o espera del tratamiento?',{
    done:['Yes, I checked the exact product label','Sí, comprobé la etiqueta del producto'],
    waiting:['Not yet','Todavía no'],unknown:['I need to check the label or treatment record','Necesito mirar la etiqueta o el registro'],
  }),
  residueForm:q('What does the material look like now?','¿Qué aspecto tiene ahora el material?',{
    granules:['Grains or powder are still sitting where the product went in','Quedan granos o polvo donde se añadió el producto'],
    cloud:['A spread-out cloud, with no pile of product left','Una nube extendida, sin producto amontonado'],
    unknown:['I cannot tell safely','No puedo comprobarlo con seguridad'],
  },['Look from the deck. Do not touch or vacuum chemical residue to identify it.','Mira desde el borde. No toques ni aspires residuos químicos para identificarlos.']),
  residueProduct:q('Can you identify the exact product from its label?','¿Puedes identificar el producto exacto en su etiqueta?',{
    known:['Yes, I have the label and know which product was added','Sí, tengo la etiqueta y sé qué producto se añadió'],
    unknown:['No, or more than one product may be in the residue','No, o puede haber más de un producto en los residuos'],
  }),
  residueLabel:q('What does that label say to do next?','¿Qué indica esa etiqueta que hagas ahora?',{
    mixing:['It gives mixing or brushing directions for this product and pool surface','Indica cómo mezclar o cepillar este producto en mi revestimiento'],
    waiting:['It requires waiting or settling before cleanup','Exige esperar o dejar que se deposite antes de limpiar'],
    unknown:['I cannot find directions for the remaining material','No encuentro instrucciones para el material que queda'],
  }),
};
// Reuse the same symptom values and artwork without asking whether a pump
// already reported as running is off.
refinementQuestions.runningPumpState={...refinementQuestions.pumpState,
  label:tr('What seems wrong while the pump runs?','¿Qué parece ir mal mientras funciona la bomba?'),
  options:Object.fromEntries(Object.entries(refinementQuestions.pumpState.options).filter(([key])=>key!=='off'))};
refinementQuestions.treatmentRepair=q('Has the pump fault been corrected and cleared for use?','¿Se ha corregido la avería y autorizado el uso de la bomba?',{
  normal:['Yes, repaired, cleared by a qualified person, and flowing normally','Sí: reparada, autorizada por una persona cualificada y con caudal normal'],
  blocked:['Not yet, keep the pump off and treatment paused','Todavía no: mantener la bomba apagada y el tratamiento en pausa'],
});
export const equipmentQuestionKeys=['pumpState','runningPumpState','treatmentFlow','treatmentRepair','pumpAccess','pumpSchedule','equipmentClue','airSource','filterKind','filterReturnResult',...pumpFaultKeys];
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(cards?{infoCards:cards}:{})}});
const verify=step('verify','Check progress and retest','Comprueba el progreso y vuelve a analizar',
  'Check that the original problem is gone. Save fresh free chlorine, total chlorine, and pH results in Weekly Test. Check Swim Status before swimming.','Comprueba si desapareció el problema. Guarda resultados recientes de cloro libre, cloro total y pH en Análisis semanal. Revisa el estado de baño antes de nadar.',['water-tests']);
const tests={key:'readings',title:waterTests.title,body:waterTests};
const result=(id,en,es,a,b,plan,extra={})=>({status:'stop',assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...plan,verify],status:'stop',requiresChecklist:true,editable:true,refinementRevision:1,alternatives:[],...extra}});
const restart=step('equipment-recheck','Restart only as the manual directs','Reinicia solo como indica el manual',
  'Check that lids, clamps, and valves are in their documented normal positions. Follow the startup steps from the side, away from the filter lid. Stop if flow does not return within the manual’s limit, or there is a leak or unusual noise.','Comprueba que tapas, abrazaderas y válvulas estén en sus posiciones normales documentadas. Sigue el arranque desde un lado, lejos de la tapa del filtro. Para si no vuelve el caudal en el plazo del manual, hay fugas o ruidos extraños.');

const pumpFlowPlan=[pumpFlowStop,pumpSkimmerStep,pumpBasketStep,pumpPrimeStep,pumpFlowClues];

const filterReturnSource=step('filter-return-source','Check where the material starts','Comprueba de dónde sale el material',
  'From the deck, look for material coming out of the jets during a safe run. Note whether it began right after cleaning or changing the filter. If the tank leaks, pressure rises fast, or the equipment looks damaged, turn the pump off without opening the tank.',
  'Desde el borde, mira si sale material por las boquillas durante un ciclo seguro. Anota si empezó justo después de limpiar o cambiar el filtro. Si el depósito pierde agua, la presión sube rápido o ves daños, apaga la bomba sin abrir el depósito.',['equipment-model','filter-media-or-debris']);

const filterReturnOwner={
  sand:step('filter-inspect','Check the last sand-filter service','Revisa la última limpieza del filtro de arena',
    'If this started just after backwashing, check whether your model calls for a RINSE cycle. If you skipped it, follow the backwash, rinse, and filter steps for your model. Stop the pump before each valve change. If the sand was changed recently, compare the grade on the bag with the one in the manual. Leave the tank closed.',
    'Si empezó justo tras el lavado a contracorriente, mira si tu modelo pide un ciclo RINSE. Si lo omitiste, sigue los pasos de lavado, enjuague y filtrado de tu modelo. Apaga la bomba antes de mover la válvula. Si cambiaste la arena hace poco, compara el tipo de la bolsa con el del manual. Deja cerrado el depósito.',['filter-cleaning-overview']),
  de:step('filter-inspect','Check the D.E. refill and grids','Revisa la recarga de diatomeas y las rejillas',
    'Compare the last refill with the amount in your manual for a backwash or a full clean. Follow its steps if the dose was wrong. If the model lets owners inspect the grids, cut power and disable auto start. Release all pressure and confirm a working gauge reads 0 psi before opening. Look for torn grids or loose parts. Replace only the parts your guide shows owners how to change.',
    'Compara la última recarga con la cantidad del manual tras un lavado o una limpieza completa. Si la cantidad fue incorrecta, sigue los pasos del manual. Si puedes revisar las rejillas según el manual, corta la corriente y desactiva el arranque automático. Libera toda la presión y confirma que el manómetro funciona y marca 0 psi antes de abrir. Busca rejillas rotas o piezas sueltas. Cambia solo las piezas que el manual indique que puedes cambiar.',['filter-cleaning-overview','filter-air-relief']),
  cartridge:step('filter-inspect','Check that the cartridge is seated','Comprueba que el cartucho esté bien colocado',
    'If your model allows owner cleaning, cut power and disable auto start. Release all pressure and confirm a working gauge reads 0 psi before opening the tank. Look for torn folds or a loose seal. Refit the cartridge and seals as the guide shows. Replace a torn cartridge with the part listed for your model.',
    'Si el manual permite que limpies el filtro, corta la corriente y desactiva el arranque automático. Libera toda la presión y confirma que el manómetro funciona y marca 0 psi antes de abrir el depósito. Busca pliegues rotos o una junta suelta. Coloca el cartucho y las juntas como indica el manual. Si el cartucho está roto, usa el repuesto de tu modelo.',['filter-cleaning-overview','filter-air-relief']),
};

function filterResult(kind,checked){
  const id=kind==='de'?'milkyMedia':'filter-return-'+kind;
  if(kind==='unknown')return result(id,'Identify the filter type','Identifica el tipo de filtro',
    'The label can help you choose the right checks.','La etiqueta te ayuda a elegir qué revisar.',[
      filterReturnSource,step('filter-inspect','Read the label with the tank closed','Lee la etiqueta con el depósito cerrado',
        'Look for sand, D.E., or cartridge. Use Update observations to choose your filter type when you find it.',
        'Busca arena, diatomeas o cartucho. Pulsa Actualizar observaciones para elegir el tipo cuando lo sepas.',['equipment-model','filter-media-or-debris']),
    ],{equipment:true});
  if(checked==='clear')return result(id,'The filter is holding material again','El filtro vuelve a retener el material',
    'You saw steady flow and normal pressure with no more material from the jets.','Viste caudal continuo y presión normal, sin más material en las boquillas.',[
      step('filter-clear','Check the next usual run','Comprueba el próximo ciclo habitual',
        'If the jets stay clear, record the result in Verification. If material comes back, report the new result before changing parts.',
        'Si no sale material de las boquillas, anota el resultado en Verificación. Si vuelve, indica qué pasó antes de cambiar piezas.'),
    ],{equipment:true,ownerRecheckQuestion:'filterReturnResult'});
  if(checked==='returning')return result(id,'Material still comes through the filter','Sigue saliendo material del filtro',
    'The material keeps coming back after the normal checks for your filter.','El material vuelve tras las comprobaciones habituales de tu filtro.',[
      step('filter-inspect','Have the internal fault checked','Pide que revisen el fallo interior',
        kind==='sand'?'Leave the pump off. Ask a filter technician to check the internal pipes and valve.':kind==='de'?'Leave the pump off. Ask a filter technician to check how the grids, seals, and manifold fit together.':'Leave the pump off. Ask a filter technician to check the seals and the path water takes through the cartridge.',
        kind==='sand'?'Deja la bomba apagada. Pide a un técnico que revise las tuberías interiores y la válvula.':kind==='de'?'Deja la bomba apagada. Pide a un técnico que revise cómo encajan las rejillas, las juntas y el colector.':'Deja la bomba apagada. Pide a un técnico que revise las juntas y el paso del agua por el cartucho.',
        ['filter-media-or-debris']),
    ],{equipment:true,requiresRestorationReview:true,ownerRecheckQuestion:'filterReturnResult'});
  return result(id,'Check why material is coming from the jets','Comprueba por qué sale material de las boquillas',
    'The type of material and what changed during the last filter service can help you find the cause.',
    'El tipo de material y lo que cambió en la última limpieza del filtro pueden ayudar a encontrar la causa.',[
      filterReturnSource,filterReturnOwner[kind],restart,
      step('filter-clear','Watch the jets after safe restart','Observa las boquillas tras reiniciar con seguridad',
        'Check for steady jets, normal pressure, and no more material coming out. Report what changed to see the next step.',
        'Comprueba que el caudal sea continuo, que la presión sea normal y que no salga más material. Indica qué pasó para ver el siguiente paso.',['filter-media-or-debris','filter-reading']),
    ],{equipment:true,ownerRecheckQuestion:'filterReturnResult'});
}

export function refineEquipment(id,a,settings={}){
  const d=a.details??{};
  if(d.pumpAccess==='help'||d.pumpState==='unknown')return pumpAccessAssessment();
  const returned=d.equipmentClue==='material'||d.sample==='returned'||d.milkyFilter==='returned';
  const earlierReturn=d.eqReturn==='jet'&&d.pumpState==='off'&&d.pumpSchedule==='scheduled';
  if((returned||d.milkyFilter==='de')&&(earlierReturn||(a.flow!=='abnormal'||d.pumpState==='running')&&(!d.pumpState||d.pumpState==='running'))){
    const kind=d.milkyFilter==='de'?'de':d.filterKind??settings.filterType;
    if(!['sand','de','cartridge','unknown'].includes(kind))return {status:'stop',question:'filterKind'};
    return filterResult(kind,d.filterReturnResult);
  }
  const weak=['weak','stopped','off','abnormal'].includes(a.flow)||d.cloudFilter==='weak';
  if(!weak&&!d.pumpState&&!d.equipmentClue)return null;
  if(a.flow==='weak'&&!d.circulation&&!d.pumpState)return {status:'stop',question:'circulation'};
  if(!d.pumpState&&['basket','gauge'].includes(d.circulation))return {legacyFinding:d.circulation==='basket'?'basket':'gauge'};
  if(!d.pumpState)return {status:'stop',question:a.flow==='abnormal'?'runningPumpState':'pumpState'};
  if(d.pumpState==='off'){
    if(!d.pumpSchedule)return {status:'stop',question:'pumpSchedule'};
    if(d.pumpSchedule==='scheduled')return result('pump-scheduled','Recheck flow during the next scheduled run','Vuelve a comprobar el caudal en el próximo ciclo',
      'No water movement is expected while the pump is scheduled off. This does not prove a pump fault.','No se espera movimiento de agua mientras la bomba está apagada por su horario. Esto no demuestra una avería.',[
        step('pump-schedule','Check during its next normal run','Comprueba durante su próximo ciclo normal',
          'Check the timer and watch the jets during the next scheduled run. Update your flow answer then. If it is meant to run but does not, use the stopped-pump check.','Mira el temporizador y observa las boquillas durante el próximo ciclo. Actualiza entonces tu respuesta de caudal. Si debería funcionar y no lo hace, usa la revisión de bomba parada.'),
      ],{equipment:true});
    if(d.pumpSchedule==='unknown')return result('pump-schedule-check','Check the pump schedule','Comprueba el horario de la bomba',
      'The pump is off, but its schedule is unknown. That does not confirm a fault.','La bomba está apagada, pero no conocemos su horario. Eso no confirma una avería.',[
        step('pump-control','Check the normal controls safely','Comprueba los mandos habituales con seguridad','Read the documented schedule or ask the person who set it. Use only safe, dry normal controls. If it should be running but is not, update this answer. Do not open electrical parts or reset tripped protection.','Consulta el horario documentado o pregunta a quien lo configuró. Usa solo mandos normales secos y seguros. Si debería funcionar y no lo hace, actualiza esta respuesta. No abras piezas eléctricas ni restablezcas protecciones disparadas.'),
      ],{equipment:true});
    return result('pump-off','The pump is not running as expected','La bomba no funciona cuando debería',
      'Check the normal controls and schedule before treating the cloudy water.','Comprueba los controles normales y el horario antes de tratar la turbidez.',[
        step('pump-control','Check the screen and timer','Comprueba la pantalla y el temporizador',
          'Look at the normal pump control. Check the clock and today’s run time. If it uses an app, check that the app shows the same pump and schedule. Note OFF, a pause, or the exact error message. Leave wet equipment, damaged wires, or equipment that smells burned off.','Mira el mando habitual de la bomba. Revisa la hora y el horario de hoy. Si usa una app, mira que muestre la misma bomba y el mismo horario. Anota OFF, una pausa o el mensaje exacto. Deja apagado el equipo mojado, con cables dañados u olor a quemado.',['equipment-model','pump-start-signs']),
        step('pump-start','Use only the normal start control if safe','Usa solo el arranque normal si es seguro',
          'If the screen shows a normal pause, use its usual run time. If the pump should be running and the guide allows a normal start, check the water level and use that start control once. Do not reset a tripped breaker to test. If the pump starts but the jets stay still, stop it and update the flow answer.','Si la pantalla muestra una pausa normal, espera al horario habitual. Si la bomba debería funcionar y el manual permite el arranque habitual, revisa el nivel del agua y usa ese mando una vez. No restablezcas un interruptor disparado para probar. Si la bomba arranca pero no sale agua de las boquillas, apágala y actualiza el dato de caudal.',['normal-water-level','pump-start-signs']),
        step('pump-service','Get help if it still will not run','Pide ayuda si sigue sin funcionar',
          'Have a pool technician check a pump fault. Electrical faults need a qualified electrician. Do not open wiring or the motor.','Pide a un técnico que revise la avería. Los fallos eléctricos necesitan un electricista cualificado. No abras el cableado ni el motor.'),
      ],{equipment:true});
  }
  if(d.pumpState==='fault')return assessPumpFault(a);
  if(d.pumpState==='prime')return result('pump-prime','The pump may be losing prime','La bomba podría estar perdiendo el cebado',
    'If water drops under the clear pump lid or stops coming out of the pool jets while the pump is running, the pump may be losing prime. That means it’s having trouble staying full of water and keeping it moving.','Si baja el nivel del agua bajo la tapa transparente de la bomba o deja de salir agua por las boquillas mientras la bomba está en marcha, podría estar perdiendo el cebado. Eso significa que le cuesta mantenerse llena de agua y hacerla circular.',pumpFlowPlan,{equipment:true,pumpPrimeCopy:3});
  if(!d.equipmentClue)return {status:'stop',question:'equipmentClue'};
  if(d.equipmentClue==='pumpBasket')return result('pump-basket','Debris may be blocking the pump basket','Los residuos pueden estar bloqueando el cesto de la bomba',
    'You saw a full pump basket with weak return flow. This is different from the skimmer basket at the pool edge.','Viste el cesto de la bomba lleno y poco caudal. Es distinto del cesto del skimmer situado en el borde.',pumpFlowPlan,{equipment:true});
  if(d.equipmentClue==='valve')return result('valve-restriction','A changed valve may be restricting water','Una válvula movida puede limitar el agua',
    'The flow changed after a valve was moved. This is a clue, not proof of a blocked pipe.','El caudal cambió tras mover una válvula. Es una pista, no una prueba de que una tubería esté bloqueada.',[
      step('valve-check','Compare with documented valve positions','Compara las posiciones documentadas de las válvulas','Stop the pump before moving a valve. Use the labels and setup guide to compare the pool and spa water paths. Restore a marked normal setting only if the guide shows how. If you cannot match the valves to the guide, leave them in place and save their labels and positions.','Para la bomba antes de mover una válvula. Usa las etiquetas y la guía de la instalación para comparar los recorridos del agua de la piscina y el spa. Vuelve a un ajuste normal marcado solo si la guía explica cómo. Si no puedes identificar las válvulas, déjalas como están y anota sus etiquetas y posiciones.',['pool-spa-water-path']),restart,
    ],{equipment:true});
  if(d.equipmentClue==='air')return refineAir(a);
  return result('flow-check','The cause of weak flow is still unclear','Aún no está clara la causa del poco caudal',
    'No specific filter, basket, air, or valve cause has been identified.','No se ha identificado una causa concreta del filtro, cesto, aire o válvula.',pumpFlowPlan,{equipment:true});
}

export const refineAir=jetAssessment;

export function refineResidue(id,a){
  const d=a.details??{};
  const afterAlgae=a.clue==='afterAlgae'||d.sample==='afterAlgae'||d.milkyChange==='algae'||d.greenTiming==='treated';
  if(afterAlgae){
    if(!d.algaeResponse)return {status:'stop',question:'algaeResponse'};
    if(d.algaeResponse==='active')return {delegateAlgae:true};
    if(d.algaeResponse==='residue'){
      if(!d.algaeWait)return {status:'stop',question:'algaeWait'};
      if(d.algaeWait==='done')return result('algae-residue','Particles left after algae treatment','Partículas que quedan tras tratar las algas',
        'The growth has faded and pale particles remain. This fits leftover treatment debris, but color alone does not prove all algae are dead.','El crecimiento disminuyó y quedan partículas claras. Encaja con residuos del tratamiento, pero el color no demuestra que todas las algas estén muertas.',[
          step('residue-wait','Check that the treatment wait has ended','Comprueba que terminó la espera del tratamiento','Confirm the product’s waiting time is complete. Do not add another shock dose just to remove pale dust. If fresh growth returns, update the diagnosis.','Confirma que terminó el plazo del producto. No añadas otra dosis de choque solo para quitar polvo claro. Si vuelve el crecimiento, actualiza el diagnóstico.'),
          step('filter','Filter and remove settled particles','Filtra y retira las partículas depositadas','Run the pump only when flow is normal and the product label allows it. Slowly vacuum settled debris with suitable equipment. Stay out of cloudy water. '+filterCleaningPoint.en+'','Pon la bomba en marcha solo si el caudal es normal y la etiqueta lo permite. Aspira despacio los residuos con un equipo adecuado. No entres en agua turbia. '+filterCleaningPoint['es-ES']+'',['filter-reading']),tests,
        ],{requiresNormalFlow:true});
    }
    return result('algae-review','Review the earlier algae treatment','Revisa el tratamiento anterior contra las algas',
      'The treatment may still be working, or its result is uncertain. Do not automatically repeat it.','El tratamiento puede seguir actuando o su resultado no está claro. No lo repitas automáticamente.',[
        step('algae-review','Check what is left after treatment','Revisa qué queda tras el tratamiento','Check that you finished the label’s wait and cleanup. Test free chlorine, pH and stabilizer (CYA). Look for new patches on shaded steps, in corners or behind ladders. Check filter pressure at the same pump speed and mode as your clean reading. In Update observations, choose new growth or pale particles so the app can pick the next step.','Comprueba que terminaste la espera y la limpieza de la etiqueta. Mide el cloro libre, el pH y el estabilizante (CYA). Busca manchas nuevas en escalones a la sombra, rincones o detrás de escaleras. Compara la presión del filtro a la misma velocidad y en el mismo modo que la lectura en limpio. En Actualizar observaciones, elige crecimiento nuevo o partículas claras para ver el paso siguiente.'),tests,
      ]);
  }
  const explicit=a.clue==='granules'||d.sample==='granules'||d.products==='granules';
  const recentProduct=d.milkyChange==='product'||d.whiteSource==='product'||id==='PT-009'&&['local','particles'].includes(a.clue);
  if(!explicit&&!recentProduct&&!d.residueForm)return null;
  if(!d.residueForm)return {status:'stop',question:'residueForm'};
  if(d.residueForm==='cloud'&&!['unknown','other'].includes(d.mineralProduct))return null;
  if(d.residueForm==='granules'&&!d.residueProduct)return {status:'stop',question:'residueProduct'};
  if(d.residueProduct==='known'&&!d.residueLabel)return {status:'stop',question:'residueLabel'};
  const known=d.residueForm==='granules'&&d.residueProduct==='known';
  return result(known?'product-residue':'unknown-residue',known?'Undissolved product may remain':'Identify the residue before cleaning',known?'Puede quedar producto sin disolver':'Identifica los residuos antes de limpiar',
    known?'Visible grains where a product was added are different from a spread-out mineral cloud. Use that exact product’s instructions.':'The material has not been identified safely. Do not treat it as ordinary dirt or dead algae.',
    known?'Los granos visibles donde se añadió producto son distintos de una nube mineral extendida. Usa las instrucciones de ese producto exacto.':'El material no se ha identificado con seguridad. No lo trates como tierra normal o algas muertas.',[
      step('residue-stop','Pause further products','Pausa más productos','Keep the label and note what was added. Do not mix chemicals or add water to an unknown chemical pile. Do not scoop or vacuum chemical granules.','Guarda la etiqueta y anota qué se añadió. No mezcles productos ni añadas agua a un montón químico desconocido. No recojas ni aspires granos químicos.'),
      step('residue-label','Use the exact product’s directions','Usa las instrucciones del producto exacto',known&&d.residueLabel==='mixing'?'Brush or circulate only as this product’s label allows for your pool surface. Do not pre-dissolve it or change the mixing method unless that label directs it.':known&&d.residueLabel==='waiting'?'Follow the label’s waiting or settling steps and its pump instructions. Do not start generic vacuuming or filtration before those directions allow it.':'Do not brush, handle, or circulate the residue to identify it. Read any known labels from a safe place and contact the product maker or a pool technician for identification and cleanup instructions.',known&&d.residueLabel==='mixing'?'Cepilla o haz circular solo como permite la etiqueta para tu revestimiento. No lo disuelvas previamente ni cambies el método salvo que lo indique esa etiqueta.':known&&d.residueLabel==='waiting'?'Respeta la espera o decantación y las instrucciones de la bomba. No empieces a aspirar ni filtrar antes de que esas indicaciones lo permitan.':'No cepilles, manipules ni hagas circular los residuos para identificarlos. Consulta las etiquetas desde un lugar seguro y contacta con el fabricante o un técnico para identificarlos y limpiarlos.'),
      step('residue-check','Recheck before more treatment','Revisa antes de otro tratamiento','If solids remain or the instructions are unclear, get product-specific help. Once cleanup and mixing are complete, test free chlorine, total chlorine, and pH in Weekly Test before deciding on another adjustment.','Si quedan sólidos o las instrucciones no están claras, pide ayuda específica del producto. Tras completar la limpieza y mezcla, mide cloro libre, cloro total y pH en Análisis semanal antes de decidir otro ajuste.',['water-tests']),
    ],{restrictedResidue:true,requiresRestorationReview:!known});
}
