// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {validRecoveryPlan} from './recovery-plan.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(label,options,tip)=>({label:tr(...label),options:Object.fromEntries(Object.entries(options).map(([key,value])=>[key,tr(...value)])),tip:tip&&tr(...tip)});
const copy=(intro,rows)=>({
  ...tr(intro[0]+' '+rows.map(r=>r[0]+' '+r[2]).join(' '),intro[1]+' '+rows.map(r=>r[1]+' '+r[3]).join(' ')),
  intro:tr(...intro),bullets:rows.map(([en,es,a,b])=>({label:tr(en,es),text:tr(a,b)})),
});
const step=(title,body)=>({title:tr(...title),body:Array.isArray(body)?tr(...body):body});

export const sewageQuestions={
  sewageLoad:q(['What kind of sewage entered the pool?','¿Qué tipo de aguas residuales entró en la piscina?'],{
    heavy:['Household sewage with thick sludge, wipes, or many solids','Aguas domésticas con lodo espeso, toallitas o muchos sólidos'],
    liquid:['A small amount of mostly liquid sewage from a household sewer or septic backup','Una pequeña cantidad de aguas domésticas, sobre todo líquidas, de una tubería o fosa séptica'],
    mixed:['Sewage mixed with floodwater, fuel, or industrial chemicals','Aguas residuales mezcladas con agua de inundación, combustible o productos industriales'],
    unknown:['The source or amount is uncertain','No está claro el origen o la cantidad'],
  }),
  sewagePool:q(['What is the pool made of?','¿De qué material es la piscina?'],{
    concrete:['Concrete / plaster','Hormigón / revestimiento de yeso'],fiberglass:['Fiberglass shell','Vaso de fibra de vidrio'],vinyl:['Vinyl liner','Lámina de vinilo'],above:['Above-ground pool','Piscina elevada'],unknown:['I do not know the construction','No conozco el tipo de construcción'],
  },['This is the pool shell or liner, not whether it uses salt or chlorine.','Se refiere al vaso o al revestimiento, no a si usa sal o cloro.']),
  sewageGround:q(['Has it been confirmed safe to empty this pool now?','¿Se ha confirmado que es seguro vaciar esta piscina ahora?'],{
    approved:['A pool contractor checked the current groundwater and approved emptying this pool','Un técnico de piscinas comprobó el nivel freático actual y autorizó vaciar esta piscina'],
    wet:['There was recent flooding, saturated ground, or a known high water table','Hubo inundación reciente, suelo saturado o un nivel freático alto'],
    unknown:['Drain safety and groundwater have not been checked','No se ha comprobado la seguridad del vaciado ni el nivel freático'],
  },['Dry-looking ground alone does not prove that emptying a pool is safe.','Que la superficie parezca seca no demuestra que sea seguro vaciarla.']),
  sewageFilter:q(['Which filter does your pool use?','¿Qué filtro usa tu piscina?'],{
    cartridge:['Cartridge (removable pleated elements)','Cartucho (elementos plegados extraíbles)'],sand:['Sand filter','Filtro de arena'],de:['D.E. (diatomaceous earth filter)','Filtro de tierra de diatomeas'],unknown:['I need to identify the filter','Necesito identificar el filtro'],
  },['Read the label on the outside; do not open a running or pressurized filter.','Lee la etiqueta exterior; no abras un filtro en marcha ni con presión.']),
  sewageWaste:q(['Where can the contaminated water and sludge be collected?','¿Dónde se pueden recoger el agua contaminada y el lodo?'],{
    sewer:['An approved sanitary-sewer connection that is working and not backing up','Una conexión autorizada al alcantarillado sanitario que funciona y no está desbordada'],
    tanker:['An approved wastewater collection tank or tanker','Un depósito o camión autorizado para recoger aguas residuales'],
    unknown:['No approved disposal route is confirmed yet','Aún no hay una vía de eliminación autorizada confirmada'],
  },['A storm drain, street, yard, waterway, or failed septic system is not a sewage disposal route.','Un desagüe pluvial, la calle, el jardín, un cauce o una fosa averiada no sirven para eliminar aguas residuales.']),
  sewageCya:q(['Is stabilizer (CYA) confirmed at 15 ppm or less?','¿El estabilizante (CYA) está confirmado en 15 ppm o menos?'],{
    low:['Yes, measured 0–15 ppm','Sí: valor medido de 0–15 ppm'],high:['No, above 15 ppm','No: supera 15 ppm'],unknown:['I do not have a reliable result','No tengo un resultado fiable'],
  },['This is an eligibility check for the 28-hour treatment. A test reporting only below 30 ppm is not precise enough.','Esta comprobación permite usar el tratamiento de 28 horas. Una prueba que solo indica menos de 30 ppm no es suficientemente precisa.']),
  sewageReady:q(['Are the conditions for a 20 ppm chlorine treatment confirmed?','¿Están confirmadas las condiciones para un tratamiento con 20 ppm de cloro?'],{
    yes:['Yes, suitable high-range testing, compatible equipment/product, warm water, and electrically safe pump','Sí: análisis de rango alto, equipo y producto compatibles, agua templada y bomba segura eléctricamente'],
    no:['One or more of these conditions is missing or uncertain','Falta alguna condición o no está confirmada'],
  },['You need water at least 77°F (25°C), a free-chlorine test that measures 20 ppm, a pH method suitable at high chlorine, and a product/finish/equipment that permit 20 ppm. Flooded electrics must be checked before running.','Necesitas agua a 25 °C o más, una prueba de cloro libre que mida 20 ppm, un método de pH válido con cloro alto y un producto, revestimiento y equipo que admitan 20 ppm. El equipo eléctrico inundado debe revisarse antes de funcionar.']),
};

const household=d=>['heavy','liquid'].includes(d.sewageLoad);
// Drain approval does not identify an unknown or mixed contaminant.
const drainRoute=d=>household(d)&&d.sewageLoad!=='liquid'&&d.sewagePool==='concrete'&&d.sewageGround==='approved'&&d.sewageWaste!=='unknown'&&d.sewageFilter!=='unknown';
export function nextSewageQuestion(details={}){
  for(const key of ['sewageLoad','sewagePool','sewageGround','sewageFilter','sewageWaste'])if(!Object.hasOwn(sewageQuestions[key].options,details[key]))return key;
  // Show the treatment after the basic observations. CYA and equipment checks
  // are completed where they are needed in the treatment, not in a dead end.
  return null;
}

function filterBody(type){
  const actions={
    cartridge:['Replace the contaminated cartridges. Clean and disinfect the empty housing and reusable parts before fitting the correct new elements.','Sustituye los cartuchos contaminados. Limpia y desinfecta la carcasa vacía y las piezas reutilizables antes de colocar los elementos nuevos correctos.'],
    sand:['Remove the contaminated sand, clean and disinfect the tank and laterals, and refill with the correct grade and amount of new filter sand.','Retira la arena contaminada, limpia y desinfecta el depósito y los colectores y añade arena nueva del tipo y cantidad correctos.'],
    de:['Discard the used D.E. powder. Clean and disinfect the tank and grids; inspect the grids and replace damaged parts. Recharge with the correct amount of fresh D.E. powder.','Desecha el polvo usado. Limpia y desinfecta el depósito y las rejillas; revisa las rejillas y cambia las piezas dañadas. Recarga con la cantidad correcta de polvo nuevo.'],
    unknown:['Identify cartridge, sand, or D.E. from the external filter label before opening it or choosing replacement media.','Identifica cartucho, arena o diatomeas en la etiqueta exterior antes de abrirlo o elegir el material de recambio.'],
  };
  return copy(['Clean the circulation system as well as the pool.','Limpia el circuito de circulación además de la piscina.'],[
    ['Before opening:','Antes de abrir:','Switch off power and release pressure until the gauge reads zero.','Corta la corriente y libera la presión hasta que el manómetro marque cero.'],
    ['Your filter:','Tu filtro:',...(actions[type]??actions.unknown)],
    ['Plumbing and tools:','Tuberías y utensilios:','Flush contaminated lines to the approved waste route. Clean and disinfect skimmers, baskets, nets, and any pool cleaner exposed to sewage. Use a material-compatible disinfectant for its stated wet contact time; keep acid and chlorine products separate.','Purga las tuberías contaminadas hacia la recogida autorizada. Limpia y desinfecta skimmers, cestos, redes y cualquier limpiafondos expuesto. Usa un desinfectante compatible durante su tiempo de contacto indicado; separa los productos ácidos y los de cloro.'],
  ]);
}

const closeAndRemove=()=>step(['Close the pool, stop the source, and scoop out solids','Cierra la piscina, detén el origen y recoge los sólidos'],copy(['Keep people and pets out.','Mantén fuera a personas y mascotas.'],[
  ['Stop new sewage:','Detén nuevas entradas:','Stop using the plumbing that is backing up and isolate the failed source before cleanup. Do not discharge back into that blocked line.','Deja de usar la instalación que está desbordada y aísla el origen antes de limpiar. No devuelvas agua a esa tubería bloqueada.'],
  ['Remove visible waste:','Retira los residuos visibles:','Wear waterproof gloves, boots, and eye protection. From the deck, use a net or scoop for sludge, wipes, and solids. Do not vacuum raw sewage through the filter.','Usa guantes impermeables, botas y protección ocular. Desde el borde, recoge lodo, toallitas y sólidos con una red o pala. No aspires las aguas residuales hacia el filtro.'],
  ['Pump:','Bomba:','Keep it off during gross-solids removal. Do not operate equipment that was flooded until its electrical safety has been checked.','Déjala apagada mientras retiras los sólidos gruesos. No uses equipo inundado hasta comprobar su seguridad eléctrica.'],
]));

export function sewageGuide(details={}){
  const approved=validRecoveryPlan(details.recoveryPlan,'sewage');
  const finish=steps=>({steps:steps.map(s=>s.body),stepTitles:steps.map(s=>s.title),status:'stop',editable:true,cleanupNote:tr('Sewage cleanup was recorded. Routine chlorine and pH readings do not identify every sewage contaminant or prove pathogen removal.','Se registró la limpieza de aguas residuales. Los valores normales de cloro y pH no identifican todos los contaminantes ni prueban la eliminación de patógenos.')});
  const base={title:tr('Sewage cleanup required','Hace falta limpiar tras la entrada de aguas residuales'),reason:tr('Stop the sewage source, remove the waste, and clean the pool and circulation system before reopening.','Detén el origen, retira los residuos y limpia la piscina y el circuito antes de volver a usarlos.'),confirmation:tr('The sewage source is stopped, solids are gone, the pool/plumbing/filter cleanup is complete, and the required treatment and fresh tests are complete.','Se detuvo el origen, no quedan sólidos, se limpiaron la piscina, las tuberías y el filtro y se completaron el tratamiento y los análisis recientes.'),professionalHelp:{title:tr('Want help from a pool professional? (Optional)','¿Quieres ayuda de un profesional? (Opcional)'),body:tr('You can use this checklist when its treatment conditions are met. A pool professional can help with high-range testing, measured dosing, solids removal, or filter-media replacement. Get help if you cannot maintain the required readings or the water is not clearing. Do not empty a pool with unchecked groundwater or operate flooded electrical equipment.','Puedes seguir esta lista cuando se cumplan sus condiciones. Un profesional puede ayudarte con análisis de rango alto, dosificación, retirada de lodo o cambio del material filtrante. Pide ayuda si no puedes mantener los valores o el agua no aclara. No vacíes con un nivel freático sin comprobar ni uses equipo eléctrico inundado.')}};
  const hasBasics=['sewageLoad','sewagePool','sewageGround','sewageFilter','sewageWaste'].every(k=>Object.hasOwn(sewageQuestions[k].options,details[k]));
  if(!hasBasics||!approved||details.recoveryPlan.method==='complete'||!household(details)
    ||details.recoveryPlan.method==='drain'&&!drainRoute(details)){
    const completed=approved&&details.recoveryPlan.method==='complete';
    return {...base,...finish([
      step(['Close the pool and stop the backup','Cierra la piscina y detén el desbordamiento'],[
        'Keep people and pets out. Stop using backed-up plumbing. Keep the pool pump off until the cleanup provider says it is safe to run. If equipment flooded, have an electrician check it first.',
        'Mantén fuera a personas y mascotas. Deja de usar la instalación desbordada. Deja apagada la bomba hasta que quien haga la limpieza diga que es seguro usarla. Si el equipo se inundó, pide antes una revisión eléctrica.',
      ]),
      step(['Get a cleanup plan for this pool','Consigue un plan de limpieza para esta piscina'],[
        'Tell a sewage cleanup provider what entered, how much, your pool finish, and the filter type. Ask how to remove the waste and which tests and filter work are needed. Use approved wastewater collection. Check groundwater before lowering an in-ground pool.',
        'Indica a quien haga la limpieza qué entró, cuánto, el revestimiento y el tipo de filtro. Pregunta cómo retirar los residuos y qué análisis y trabajos de filtro hacen falta. Usa una recogida autorizada. Revisa el nivel freático antes de bajar el agua de una piscina enterrada.',
      ]),
      step(['Verify the cleanup before swimming','Verifica la limpieza antes de nadar'],[
        'Finish the provider’s tests and reopening steps. Check that you can see the deepest part of the floor and that water flows as usual. Save fresh water readings after cleanup.',
        'Completa los análisis y pasos de reapertura indicados. Comprueba que ves la parte más profunda del fondo y que el agua circula con normalidad. Guarda análisis recientes tras la limpieza.',
      ]),
    ]),stepKeys:['sewage-0','sewage-recovery','verify'],noDosing:true,
      reason:tr('A sewer or septic backup needs a plan for what entered this pool. Keep the pool closed until cleanup is complete.','Un desbordamiento del alcantarillado o de la fosa séptica requiere un plan para lo que entró en esta piscina. Mantenla cerrada hasta terminar la limpieza.'),
      confirmation:tr('The cleanup provider confirmed the pool and its equipment are safe to use. Their required cleaning, disposal, and tests are complete.','Quien hizo la limpieza confirmó que se puede usar la piscina y el equipo. Se completaron la limpieza, la eliminación de residuos y los análisis indicados.'),
      sewageStage:completed?'external':'prepare',professionalHelp:undefined,
      recoveryPlanScope:'sewage',recoveryPlanTimed:household(details)&&hasBasics,recoveryPlanDrain:hasBasics&&drainRoute(details),requiresRestorationReview:!completed,
    };
  }
  base.recoveryPlanScope='sewage';
  base.recoveryPlanTimed=true;
  base.recoveryPlanDrain=drainRoute(details);
  if(details.recoveryPlan.method==='drain'){
    return {...base,...finish([
      closeAndRemove(),
      step(['Remove the water and scrub the exposed surfaces','Retira el agua y cepilla las superficies expuestas'],copy(['Use the drain method already approved for this concrete pool and current groundwater.','Usa el método de vaciado ya autorizado para esta piscina de hormigón y el nivel freático actual.'],[
        ['Disposal:','Eliminación:','Collect the water and rinse water in the confirmed sanitary-sewer connection or wastewater tanker. Never use a storm drain, street, yard, or failed septic system.','Recoge el agua y los enjuagues en la conexión sanitaria o el camión confirmado. Nunca uses un desagüe pluvial, la calle, el jardín ni una fosa averiada.'],
        ['Clean:','Limpia:','Remove all sludge. Scrub the floor, walls, steps, tile, and skimmers with a pool-finish-compatible cleaner, rinse, and remove the rinse water. Then use a compatible surface disinfectant for its stated contact time. Do not mix bleach with acid or other cleaners.','Retira todo el lodo. Cepilla suelo, paredes, escalones, azulejos y skimmers con un limpiador compatible, aclara y retira el agua de enjuague. Después usa un desinfectante compatible durante su tiempo de contacto. No mezcles lejía con ácido ni con otros limpiadores.'],
      ])),
      step(['Clean the lines and replace contaminated filter media','Limpia las tuberías y cambia el material filtrante contaminado'],filterBody(details.sewageFilter)),
      step(['Refill, test, and rebalance','Rellena, analiza y equilibra'],copy(['Refill with clean potable water, then prime and restart the cleaned system.','Rellena con agua potable limpia, ceba y reinicia el sistema ya limpio.'],[
        ['Test:','Mide:','Free chlorine, total chlorine, pH, alkalinity, and CYA.','Cloro libre, cloro total, pH, alcalinidad y CYA.'],
        ['Balance:','Equilibra:','Bring pH to 7.2–7.6 and free chlorine to the pool profile and product’s normal range. If CYA is present, free chlorine must be at least 2 ppm.','Ajusta el pH a 7,2–7,6 y el cloro libre al intervalo normal del perfil y del producto. Si hay CYA, el cloro libre debe alcanzar al menos 2 ppm.'],
      ])),
      step(['Follow the reopening checks in your plan','Sigue las comprobaciones de reapertura de tu plan'],copy(['After cleanup and refill, run the system for the time set in your written plan.','Tras limpiar y rellenar, pon en marcha el sistema durante el tiempo indicado en tu plan escrito.'],[
        ['Retest:','Vuelve a medir:','Free chlorine, total chlorine, pH, and CYA. Confirm clear water, normal flow, no remaining waste, and completed pool/line/filter cleanup.','Cloro libre, cloro total, pH y CYA. Confirma agua clara, caudal normal, ausencia de residuos y la limpieza completa de piscina, tuberías y filtro.'],
        ['Before reopening:','Antes de abrir:','Keep the pool closed until the cleanup is complete and the provider’s reopening checks pass.','Mantén cerrada la piscina hasta completar la limpieza y las comprobaciones de reapertura indicadas.'],
      ])),
    ]),title:tr('Sewage cleanup that requires removing water','Limpieza de aguas residuales con retirada de agua'),sewageStage:'drain',noDosing:true};
  }
  {
    const requirements={};
    const require=(index,question,en,es)=>requirements[index]={question,text:tr(en,es)};
    if(details.sewageWaste==='unknown')require(1,'sewageWaste','Before removing sludge, confirm a working, approved sanitary-sewer cleanout or wastewater collection route. Do not run raw sewage through the filter.','Antes de retirar lodo, confirma una conexión sanitaria autorizada que funcione o una recogida de aguas residuales. No pases aguas residuales por el filtro.');
    if(details.sewagePool==='unknown')require(2,'sewagePool','Identify the pool finish so you can confirm it permits this chlorine level.','Identifica el revestimiento para confirmar que admite este nivel de cloro.');
    else if(details.sewageFilter==='unknown')require(2,'sewageFilter','Identify your filter from its external label before confirming treatment compatibility.','Identifica el filtro en su etiqueta exterior antes de confirmar la compatibilidad del tratamiento.');
    else if(!['zero','low'].includes(details.sewageCya))require(2,'sewageCya',details.sewageCya==='high'?'This timer needs a stabilizer reading of 15 ppm or less. Ask the provider how to handle a higher reading before starting.':'Confirm stabilizer is 15 ppm or less before starting this 28-hour plan.',details.sewageCya==='high'?'Este contador requiere estabilizante de 15 ppm o menos. Consulta con quien dio el plan qué hacer si el valor es mayor.':'Confirma estabilizante de 15 ppm o menos antes de empezar este plan de 28 horas.');
    else if(details.sewageReady!=='yes')require(2,'sewageReady','Confirm water at least 77°F (25°C), high-range chlorine/pH testing, compatible product/finish/equipment, and an electrically safe pump before hyperchlorinating.','Confirma agua a 25 °C o más, pruebas de cloro/pH de rango alto, producto/revestimiento/equipo compatibles y bomba segura eléctricamente antes de hiperclorar.');
    const canDisinfect=!requirements[1]&&!requirements[2];
    const minutes=canDisinfect?1680:null;
    if(!canDisinfect)require(3,requirements[1]?.question??requirements[2].question,'Complete the highlighted removal and testing checks before adding the high chlorine dose. The full treatment is shown below so you can prepare.','Completa las comprobaciones destacadas de retirada y análisis antes de añadir la dosis alta de cloro. El tratamiento completo aparece abajo para prepararlo.');
    return {...base,...finish([
      closeAndRemove(),
      step(['Remove remaining sludge without sending it through the filter','Retira el lodo restante sin pasarlo por el filtro'],copy(['Remove all remaining sludge before chlorinating. If no settled waste remains after skimming, no flocculant or sludge vacuuming is needed.','Retira todo el lodo antes de clorar. Si no queda material depositado tras usar la red, no hace falta floculante ni aspirar lodo.'],[
        ['Vacuum to Waste:','Aspira a desagüe:','Switch the pump off before changing a valve. Use Waste only when it feeds the approved sewage collection route. If there is no Waste connection, use separate wastewater extraction, not the filter setting.','Apaga la bomba antes de mover una válvula. Usa desagüe solo si conduce a la recogida autorizada. Si no hay conexión, usa extracción independiente de aguas residuales, no la posición de filtración.'],
        ['Settling products:','Productos de decantación:','If needed, use a compatible settling flocculant at its measured product dose and settling time. Do not substitute a clarifier or add an unmeasured heavy dose. Do not lower the pool below a checked safe water level.','Si hace falta, usa un floculante de decantación compatible con su dosis medida y tiempo de reposo. No lo sustituyas por clarificante ni añadas una dosis fuerte sin medir. No bajes de un nivel de agua seguro comprobado.'],
      ])),
      step(['Check pH and treatment conditions','Comprueba el pH y las condiciones del tratamiento'],copy(['Set pH before raising chlorine.','Ajusta el pH antes de subir el cloro.'],[
        ['pH:','pH:','Above 7.5, use pH decreaser; below 7.0, use pH increaser. At 7.0–7.5, no adjustment is needed. Dose for pool volume, circulate, and retest before adding chlorine separately.','Por encima de 7,5 usa reductor; por debajo de 7,0 usa aumentador. Entre 7,0 y 7,5 no hace falta ajustar. Dosifica según el volumen, deja circular y mide antes de añadir cloro por separado.'],
        ['Eligibility:','Requisito:','Confirm stabilizer (CYA) is 15 ppm or less.','Confirma estabilizante (CYA) de 15 ppm o menos.'],
        ['Testing and temperature:','Análisis y temperatura:','Keep water at least 77°F (25°C). Use a free-chlorine test that measures 20 ppm and a pH method suitable at high chlorine. Confirm the finish, equipment, and chlorine product permit this treatment.','Mantén el agua a 25 °C o más. Usa una prueba de cloro libre que mida 20 ppm y un método de pH válido con cloro alto. Confirma que revestimiento, equipo y producto admiten el tratamiento.'],
      ])),
      step(['Hyperchlorinate once the checks above are complete','Hiperclora cuando completes las comprobaciones anteriores'],['With all sludge removed and the CYA, temperature, testing, and compatibility checks complete, bring free chlorine to 20 ppm using compatible unstabilized liquid pool chlorine. Calculate from measured free chlorine, pool gallons, and bottle strength. Do not use dichlor or trichlor: they add CYA. Run the pump to mix and confirm 20 ppm throughout the pool. Keep swimmers out.','Con todo el lodo retirado y completas las comprobaciones de CYA, temperatura, análisis y compatibilidad, sube el cloro libre a 20 ppm con cloro líquido compatible sin estabilizante. Calcula según cloro medido, galones y concentración. No uses dicloro ni tricloro: añaden CYA. Haz circular y confirma 20 ppm en toda la piscina. No permitas el baño.']),
      step(['Maintain 20 ppm for 28 hours','Mantén 20 ppm durante 28 horas'],copy(['Start after chlorine is mixed and all treatment checks are complete.','Empieza cuando el cloro esté mezclado y se completen todas las comprobaciones.'],[
        ['Chlorine:','Cloro:','Keep free chlorine at least 20 ppm for 28 continuous hours.','Mantén el cloro libre de al menos 20 ppm durante 28 horas continuas.'],
        ['Maintain:','Mantén:','Keep pH 7.0–7.5 and water at least 77°F (25°C) throughout.','Mantén pH 7,0–7,5 y agua a 25 °C o más durante todo el periodo.'],
        ['Circulate and check:','Haz circular y comprueba:','Run the pump and filter continuously. Check the readings repeatedly at several locations.','Mantén bomba y filtro en marcha. Comprueba los valores repetidamente en varios puntos.'],
        ['If a target is lost:','Si falla un objetivo:','Correct it separately and restart the full period. Record the actual readings and times below.','Corrígelo por separado y reinicia el periodo completo. Registra valores y horas reales abajo.'],
      ])),
      step(['Clean the filter after disinfection','Limpia el filtro tras la desinfección'],filterBody(details.sewageFilter)),
      step(['Retest before reopening','Repite el análisis antes de abrir'],['After the full contact period and filter cleanup, allow chlorine to return to the pool profile and product’s normal swimming range. Retest free/total chlorine, pH, and CYA. Confirm no waste, clear visibility to the deepest floor, normal circulation, and the stopped sewage source. A clear appearance alone does not complete cleanup.','Tras el periodo completo y la limpieza del filtro, deja que el cloro vuelva al intervalo normal de baño del perfil y del producto. Mide cloro libre/total, pH y CYA. Confirma que no hay residuos, se ve el fondo más profundo, el caudal es normal y se detuvo el origen. Que el agua parezca clara no completa la limpieza.']),
    ]),title:tr('Clean up sewage, then raise chlorine','Limpia las aguas residuales y después sube el cloro'),reason:tr('Use this plan for confirmed household sewage when the pool meets its treatment conditions. Remove the visible waste and finish each water test and equipment check before adding the high dose.','Usa este plan para aguas residuales domésticas confirmadas si la piscina cumple las condiciones del tratamiento. Retira los residuos visibles y termina cada análisis y comprobación del equipo antes de añadir la dosis alta.'),sewageStage:canDisinfect?'inPlace':'prepare',sewagePreview:true,stepRequirements:requirements,noDosing:!canDisinfect,requiresRestorationReview:Object.keys(requirements).length>0,contactIndex:canDisinfect?4:undefined,filterCleanupKey:'sewage-5',disinfection:canDisinfect?{fc:20,minutes,scope:'sewage',needsFilter:true,cyaMin:0,cyaMax:15,tempMin:25}:undefined};
  }
}
