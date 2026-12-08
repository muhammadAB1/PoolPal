// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const question=(label,options)=>({label:tr(...label),options:Object.fromEntries(Object.entries(options).map(([key,labels])=>[key,tr(...labels)]))});
const paragraph=(en,es)=>({type:'paragraph',text:tr(en,es)});
const step=(key,en,es,blocks,infoCards=[])=>({key,title:tr(en,es),body:{...tr(...['en','es-ES'].map(lang=>blocks.map(block=>block.text[lang]).join('\n\n'))),blocks},infoCards});

export const fireQuestions={
  fireAccess:question(['Is it safe to go near the pool and run its equipment?','¿Es seguro acercarte a la piscina y usar el equipo?'],{
    active:['Fire or smoke is still a danger, or officials say to stay away','El fuego o el humo aún son un peligro, o las autoridades dicen que no te acerques'],
    power:['Wiring, power, or pool equipment is damaged, wet, or unsafe','Los cables, la electricidad o el equipo están dañados, mojados o no son seguros'],
    barrier:['The deck, fence, or gate is damaged, or the area is unsafe to reach','El suelo, la valla o la puerta están dañados, o no es seguro llegar a la zona'],
    safe:['It is safe to approach. The equipment works and the deck, fence, and gate are secure','Es seguro acercarse. El equipo funciona y el suelo, la valla y la puerta están en buen estado'],
    unknown:['I’m not sure it is safe','No sé si es seguro'],
  }),
  fireSource:question(['What do you know about what got into the pool?','¿Qué sabes de lo que entró en la piscina?'],{
    foam:['Water used to fight the fire, foam, or fire retardant may have entered','Pudo entrar agua de extinción, espuma o retardante de incendios'],
    structure:['Ash or debris may have come from a building, vehicle, or other burned materials','Las cenizas o los restos pueden venir de un edificio, vehículo u otros materiales quemados'],
    heavy:['There is a thick layer of ash or a large amount of burned debris','Hay una capa gruesa de cenizas o muchos restos quemados'],
    light:['Only a light dusting of ash from trees, grass, or brush. No firefighting water or debris from buildings','Solo un poco de ceniza de árboles, hierba o matorrales. Sin agua de extinción ni restos de edificios'],
    unknown:['I’m not sure what burned or what entered','No sé qué se quemó o qué entró en la piscina'],
  }),
};

const keepClosed=tr('Keep people and pets away from the pool. Leave damaged or unsafe equipment off. Hold off on vacuuming, adding products, or letting water out.','Mantén a personas y mascotas lejos de la piscina. Deja apagado el equipo dañado o inseguro. Espera antes de aspirar, añadir productos o sacar agua.');
const ask=key=>({status:'stop',question:key,pendingHazard:'fire',immediateNotice:keepClosed});
export const hasFireReport=details=>details?.contaminant==='fire'||details?.ffLoose==='ash'||(Array.isArray(details?.ffSource)?details.ffSource.includes('fire'):details?.ffSource==='fire');
export const fireChecklistRevision=2;

function result(id,title,reason,plan,flags={}){
  return {status:'stop',assessment:{id,title,reason,plan,status:'stop',safety:true,fireCare:true,fireChecklistRevision,editable:true,noDosing:true,requiresChecklist:true,alternatives:[],planTitle:tr('Fire cleanup checklist','Pasos de limpieza tras un incendio'),planSubtitle:title,planNotice:reason,...flags}};
}

const accessBarrier=paragraph('From a safe place, lock any undamaged entrances and keep people and pets away. If the fence or gate is damaged, ask your local building or pool safety office what temporary barrier is allowed. Have it put in place by someone who can approach safely.','Desde un lugar seguro, cierra con llave las entradas que estén en buen estado y aleja a personas y mascotas. Si la valla o la puerta está dañada, pregunta a la oficina local de obras o de seguridad de piscinas qué barrera temporal se permite. Pide que la instale alguien que pueda acercarse con seguridad.');
const powerCheck=paragraph('Leave affected pool equipment off. Stay away from damaged or wet wiring, switches, and downed lines. Call your electric utility about a downed line and a licensed electrician about damaged pool wiring. Ask a pool repair service to check damage to the pump, filter, or pool.','Deja apagado el equipo afectado. Aléjate de cables e interruptores dañados o mojados y de líneas caídas. Llama a la compañía eléctrica si hay una línea caída y a un electricista autorizado si hay cables dañados en la piscina. Pide a un servicio de piscinas que revise la bomba, el filtro o la piscina si hay daños.');

function unsafeFire(access){
  const first=access==='active'
    ?step('fire-keep-back','Move away and call emergency services','Aléjate y llama a emergencias',[
      paragraph('Leave the area and follow official orders. Call emergency services from a safe place if fire, smoke, or a downed line is an immediate danger. Wait for officials to say it is safe to return.','Sal de la zona y sigue las órdenes oficiales. Llama a emergencias desde un lugar seguro si hay peligro inmediato por fuego, humo o una línea caída. Espera a que las autoridades autoricen el regreso.')])
    :step('fire-keep-back','Keep everyone away from the pool','Mantén a todos lejos de la piscina',[
      paragraph('Keep people and pets out of the pool area. Stay on dry, safe ground. If there is immediate danger, call emergency services. Do not go closer to check for damage.','Mantén a personas y mascotas fuera de la zona de la piscina. Quédate en un lugar seco y seguro. Si hay peligro inmediato, llama a emergencias. No te acerques para buscar daños.')]);
  const barrier=step('fire-barrier','Secure access from a safe place','Asegura el acceso desde un lugar seguro',[accessBarrier],['access-layers']);
  const equipment=step('fire-power','Leave the equipment off and get it checked','Deja apagado el equipo y pide que lo revisen',[powerCheck]);
  return result('fire-unsafe',tr('Make the pool area safe first','Asegura primero la zona de la piscina'),keepClosed,[first,
    ...(access==='barrier'?[barrier,equipment]:[equipment,barrier]),
    step('verify','Update the fire checks after repairs','Actualiza las comprobaciones tras las reparaciones',[
      paragraph('Once the area is safe, the barrier is secure, and the affected equipment is cleared for use, update the fire checks. The next plan depends on what entered the pool. Keep the pool closed until that cleanup and Swim Status checks are complete.','Cuando sea seguro acercarte, la barrera esté firme y el equipo afectado esté autorizado para su uso, actualiza las comprobaciones del incendio. El plan depende de lo que entró en la piscina. Mantenla cerrada hasta terminar la limpieza y las comprobaciones del estado de baño.')],['fire-draining','backwash-discharge']),
  ],{requiresRestorationReview:true});
}

const reportTitles={
  foam:tr('Report possible firefighting foam or runoff','Informa de posible espuma o escorrentía de extinción'),
  structure:tr('Report ash or debris from burned structures','Informa de cenizas o restos de estructuras quemadas'),
  heavy:tr('Report heavy ash or burned debris','Informa de mucha ceniza o restos quemados'),
  unknown:tr('Report what may have entered the pool','Informa de lo que pudo entrar en la piscina'),
};
const sourceClearance=tr('Has local environmental health or the fire cleanup authority confirmed what cleanup is needed, and has a qualified cleanup professional confirmed it is complete, including any tests and safe use of the pool and equipment?','¿La autoridad local de salud ambiental o de limpieza tras incendios confirmó qué limpieza hace falta? ¿Un profesional cualificado confirmó que se completó, incluidos los análisis y el uso seguro de la piscina y del equipo?');
const fireAreaCheck=tr('Are the fence and gate secure, and are the deck, pool, and equipment safe to use?','¿La valla y la puerta están seguras? ¿Se pueden usar sin peligro el suelo, la piscina y el equipo?');

function restrictedFire(source){
  const title=reportTitles[source]??reportTitles.unknown;
  return result('fire-source',title,keepClosed,[
    step('floating-stop','Close the pool and leave the water in place','Cierra la piscina y deja el agua donde está',[
      paragraph('Keep people and pets out. Leave the pump off if you can do so from a safe, dry control. Hold off on skimming, brushing, vacuuming, chemicals, backwashing, and draining until the source and cleanup method are clear.','Impide el acceso a personas y mascotas. Deja la bomba apagada si puedes hacerlo desde un mando seco y seguro. Espera antes de recoger residuos, cepillar, aspirar, añadir productos, lavar el filtro a contracorriente o vaciar la piscina. Primero hay que aclarar el origen y el método de limpieza.')]),
    step('fire-report',title.en,title['es-ES'],[
      paragraph('Call your local environmental health office or the authority in charge of fire cleanup. Tell them what burned, what may have entered the pool, when it happened, and what damage you can see. Share photos only if you already took them from a safe place.','Llama a la oficina local de salud ambiental o a la autoridad encargada de la limpieza tras el incendio. Explica qué se quemó, qué pudo entrar, cuándo pasó y qué daños ves. Comparte fotos solo si ya las tomaste desde un lugar seguro.'),
      paragraph('Ask who can identify the material and what cleanup and tests are needed. Before anyone backwashes, vacuums to waste, or drains the pool, ask where that water can go. If foam or retardant may be involved, say so. Follow the plan they give you or have the cleanup service they name do the work.','Pregunta quién puede identificar el material y qué limpieza y análisis hacen falta. Antes de lavar el filtro a contracorriente, aspirar al desagüe o vaciar la piscina, pregunta dónde se permite verter el agua. Avisa si pudo entrar espuma o retardante. Sigue el plan que te den o encarga el trabajo al servicio que te indiquen.')],['backwash-discharge','fire-draining','fire-sources']),
    step('verify','Confirm cleanup and safe access','Confirma la limpieza y el acceso seguro',[
      paragraph('Wait for the required cleanup, tests, and repairs. Clear water and normal chlorine readings alone cannot clear ash from buildings or firefighting products. Save a fresh water test and review Swim Status before swimming.','Espera a que terminen la limpieza, los análisis y las reparaciones indicadas. El agua clara y el cloro normal no bastan para confirmar que se retiraron las cenizas de edificios o los productos de extinción. Guarda un análisis reciente y revisa el estado de baño antes de bañarte.')]),
  ],{chemicalSource:true,requiresSourceClearance:true,sourceClearanceQuestion:sourceClearance,clearanceQuestion:fireAreaCheck,confirmation:tr('The required cleanup, tests, and repairs are complete, and the pool area and equipment are safe.','Se completaron la limpieza, los análisis y las reparaciones indicadas. La zona y el equipo son seguros.')});
}

function lightAsh(){
  return result('fire-light',tr('Clean up light ash from plants','Limpia las cenizas ligeras de plantas'),tr('Use this checklist for a light layer of ash from trees, grass, or brush. The area must be safe to reach, the fence and gate secure, and the equipment safe to run. Keep people and pets out until Swim Status confirms the pool is ready.','Usa estos pasos si solo hay una capa ligera de ceniza de árboles, hierba o matorrales. El acceso debe ser seguro, la valla y la puerta deben estar firmes, y el equipo debe ser seguro. Mantén fuera a personas y mascotas hasta que el estado del baño indique que la piscina está lista.'),fireLightAshChecklist(),{extraReadings:['ta'],clearanceQuestion:fireAreaCheck,confirmation:tr('The light ash is gone. The deck, pool, equipment, fence, and gate are safe.','Ya no queda ceniza ligera. El suelo, la piscina, el equipo, la valla y la puerta son seguros.')});
}

export function fireLightAshChecklist(){
  return [
    step('fire-access','Close the pool and check access','Cierra la piscina y revisa el acceso',[
      paragraph('Keep people and pets away. Once it is safe to approach, check the deck, pool, fence, gate, and equipment from a dry spot. If there is damage, wet wiring, or a gate that will not latch, stop and update your fire checks.','Mantén lejos a personas y mascotas. Cuando sea seguro acercarte, revisa desde un lugar seco el suelo, la piscina, la valla, la puerta y el equipo. Si hay daños, cables mojados o una puerta que no cierra bien, para y actualiza las comprobaciones del incendio.'),
      paragraph('Put on gloves and goggles that fit. Wear long sleeves, long pants, and closed shoes. Use a well-fitting NIOSH-approved N95 or P100 respirator. Place it over your nose and mouth as directed. Check the seal each time. If air leaks, adjust the fit or choose another model before you clean.','Ponte guantes y gafas que te ajusten bien. Usa manga larga, pantalón largo y calzado cerrado. Ponte un respirador N95 o P100 aprobado por NIOSH que te ajuste bien. Cubre la nariz y la boca como indica el fabricante y comprueba el sello cada vez. Si se escapa aire, ajusta el respirador o cambia de modelo antes de limpiar.')],['fire-protection']),
    step('fire-remove','Remove ash and debris','Retira las cenizas y los restos',[
      paragraph('From the deck, skim floating ash with a fine-mesh pool net. Shut the pump off before emptying the baskets. Follow the manual to release pressure before opening the pump basket. Put the baskets and lids back in place before restarting. Use a brush made for your pool surface. Vacuum settled ash from the deck only if your equipment can collect fine ash safely.','Desde el borde, recoge la ceniza flotante con una red de malla fina. Apaga la bomba antes de vaciar los cestos. Sigue el manual para liberar la presión antes de abrir el cesto de la bomba. Vuelve a poner los cestos y las tapas antes de encenderla. Usa un cepillo apto para el acabado de la piscina. Aspira la ceniza desde el borde solo si tu equipo puede retirar la ceniza fina con seguridad.'),
      paragraph('For a little ash on the deck, mist it lightly and pick it up with a damp cloth or mop. Bag the residue as your local rules allow. Avoid dry sweeping, leaf blowers, and hosing ash into the pool, street, or storm drain.','Si hay poca ceniza en el suelo, humedécela un poco y recógela con un paño húmedo o una fregona. Guarda los residuos en una bolsa según las normas locales. Evita barrer en seco, usar un soplador o echar cenizas con la manguera a la piscina, la calle o el desagüe de lluvia.'),
      paragraph('Check local environmental health rules before releasing any fire cleanup water. Use **Vacuum to Waste** only if your system supports it, the manual allows it for this fine ash, and local rules allow the discharge. If you cannot confirm these conditions, put off that step.','Consulta las normas de salud ambiental de tu zona antes de verter agua de la limpieza. Usa **Aspirar al desagüe** solo si tu equipo admite ese modo, el manual lo permite para ceniza fina y las normas permiten la descarga. Si no puedes confirmar estas condiciones, aplaza ese paso.')],['fire-draining']),
    step('readings','Run the filter and test the water','Pon en marcha el filtro y analiza el agua',[
      paragraph('Run the pump once the equipment is safe. Check that water flows normally from the jets. At the usual pump speed, compare the gauge with its reading just after a filter cleaning. Clean the filter when the pressure has risen by the amount in your manual. If flow slows, check the manual. Turn off the pump and release all pressure before opening the filter.','Pon en marcha la bomba cuando el equipo sea seguro. Comprueba que salga agua con normalidad por las boquillas. Con la bomba a su velocidad habitual, compara la presión con la lectura del filtro recién limpio. Limpia el filtro cuando la presión suba lo que indica su manual. Si baja el caudal, consulta el manual. Apaga la bomba y libera toda la presión antes de abrir el filtro.'),
      paragraph('Backwash only if your filter is made for it. Follow its manual. Check your local rules for where the water can go after a fire. If the rules are unclear, ask local environmental health before sending water out.','Haz un lavado a contracorriente solo si tu filtro lo permite. Sigue su manual. Consulta las normas locales para saber adónde puede ir el agua después de un incendio. Si no están claras, pregunta a salud ambiental antes de descargar el agua.'),
      paragraph('Test free chlorine, pH, and total alkalinity. If a reading is out of range, use your pool’s targets and follow the product label for the dose, mixing time, and time to wait before swimming. Skip shock, clarifier, enzymes, and phosphate remover unless your readings or another confirmed problem show you need them.','Mide el cloro libre, el pH y la alcalinidad total. Si un valor está fuera del rango, usa los objetivos de tu piscina y sigue la dosis, el tiempo de mezcla y la espera de la etiqueta. Evita el tratamiento de choque, el clarificante, las enzimas y el reductor de fosfatos salvo que los análisis u otro problema confirmado indiquen que hacen falta.')],['backwash-discharge','filter-reading','water-tests']),
    step('verify','Recheck before anyone swims','Vuelve a comprobar todo antes del baño',[
      paragraph('If more light ash settles, skim again, check the filter, and repeat the water tests. Before swimming, make sure you can see the deepest part of the floor, the flow is normal, and the fence and gate are secure. Save fresh readings after cleanup and all waits. Use Swim Status to check the swimming range and any remaining safety checks.','Si cae más ceniza ligera, vuelve a recogerla, revisa el filtro y repite los análisis. Antes del baño, comprueba que ves la parte más profunda del fondo, que el caudal es normal y que la valla y la puerta están seguras. Guarda valores nuevos tras la limpieza y todas las esperas. Usa el estado de baño para revisar el rango de baño y las comprobaciones pendientes.')],['fire-sources']),
  ];
}

export function fireAssessment(answers,{mixed=false}={}){
  const d=answers.details??{};
  const priorWet=(d.eqSafety==='wet'||d.rainEquipment==='wet')&&!(d.fireAccess==='safe'&&d.fireEquipmentCleared);
  const unsafePower=answers.hazard==='electrical'||d.safety==='electrical'
    ||priorWet||['noFlow','weak','abnormal'].includes(answers.flow);
  const access=d.fireAccess==='active'?'active':unsafePower?'power'
    :answers.hazard==='access'||d.safety==='access'?'barrier':d.fireAccess;
  if(!Object.hasOwn(fireQuestions.fireAccess.options,access))return ask('fireAccess');
  if(access!=='safe')return unsafeFire(access);
  if(!mixed&&!Object.hasOwn(fireQuestions.fireSource.options,d.fireSource))return ask('fireSource');
  return d.fireSource==='light'&&!mixed?lightAsh():restrictedFire(d.fireSource);
}
