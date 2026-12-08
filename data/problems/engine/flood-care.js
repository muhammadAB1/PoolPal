// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {validRecoveryPlan} from './recovery-plan.js';
import {toCelsius,toFahrenheit,volumeUnitForCountry} from './pool-units.js';
import {floodEquipment} from './approved-treatment-copy.js';
import {checkDisinfection} from './disinfection.js';
const tr=(en,es)=>({en,'es-ES':es});
const p=(en,es)=>({type:'paragraph',text:tr(en,es)});
const list=(...pairs)=>({type:'list',items:pairs.map(pair=>tr(...pair))});
const body=(blocks,infoCards=[])=>({...tr(blocks.map(b=>b.text?.en??b.items.map(t=>t.en).join(' ')).join('\n\n'),blocks.map(b=>b.text?.['es-ES']??b.items.map(t=>t['es-ES']).join(' ')).join('\n\n')),blocks,infoCards});
const wetEquipmentSteps=[
  {
    key:'wetEquipment-0',
    title:tr('Stay clear and shut off power only if safe','Mantente lejos y corta la corriente solo si es seguro'),
    blocks:[
      p('Keep people and pets away from the pool and flooded equipment. Call emergency services if anyone is in immediate danger.','Mantén a las personas y mascotas lejos de la piscina y del equipo inundado. Llama a emergencias si alguien está en peligro inmediato.'),
      p('Turn off the breakers supplying the pool at the main breaker panel **only if the panel is dry and you can reach it without stepping in water or getting wet**. If you cannot reach it safely or identify the correct breakers, leave it alone and call an electrician.','Apaga los interruptores que alimentan la piscina en el cuadro eléctrico principal **solo si el cuadro está seco y puedes llegar sin pisar agua ni mojarte**. Si no puedes llegar sin riesgo o no sabes qué interruptores son, no toques el cuadro y llama a un electricista.'),
      p('Do not touch poolside switches, wet motors, or electrical boxes.','No toques los interruptores junto a la piscina, los motores mojados ni las cajas eléctricas.'),
    ],
  },
  {
    key:'wetEquipment-1',
    title:tr('Have flooded equipment checked','Haz revisar el equipo inundado'),
    blocks:[
      p('Keep the power off until a licensed electrician checks the flooded electrical parts. A pool professional can also check the pump, filter, and pipes.','Mantén la corriente cortada hasta que un electricista autorizado revise los componentes eléctricos inundados. Un profesional de piscinas también puede revisar la bomba, el filtro y las tuberías.'),
      p('Equipment may still hold water or dirt inside after the outside looks dry. **Drying alone does not make it safe.** Do not restart it until the required checks and repairs are complete.','Aunque parezca seco por fuera, el equipo puede tener agua o suciedad por dentro. **Que se seque no significa que sea seguro.** No lo pongas en marcha hasta que se completen las revisiones y reparaciones necesarias.'),
    ],
  },
  {
    key:'wetEquipment-source',
    title:tr('Check what entered the pool','Comprueba qué entró en la piscina'),
    blocks:[
      p('If water from the street, yard, or sewer entered the pool, or you are unsure what entered, keep everyone out. Contact a pool professional who handles flood cleanup. Contact local health authorities if sewage or a chemical spill may be involved.','Si entró agua de la calle, del jardín o del alcantarillado, o no sabes qué entró, impide el acceso. Contacta con un profesional de piscinas que se encargue de limpiezas tras inundaciones. Contacta con las autoridades sanitarias locales si pudo haber aguas residuales o un derrame químico.'),
      p('Follow that cleanup plan before draining or adding chemicals. Normal pool test results do not rule out all floodwater hazards.','Sigue ese plan de limpieza antes de desaguar o añadir productos químicos. Un análisis normal del agua no descarta todos los riesgos del agua de inundación.'),
    ],
  },
  {
    key:'wetEquipment-lower',
    title:tr('Lower only the extra water once it is safe','Retira solo el agua sobrante cuando sea seguro'),
    blocks:[
      p('Wait until the storm has passed, standing water around the equipment has cleared, and a professional confirms that draining is safe.','Espera a que pase la tormenta, desaparezca el agua acumulada alrededor del equipo y un profesional confirme que bajar el nivel es seguro.'),
      p('If the pool is simply overfilled with rainwater, drain only enough to reach its normal water line. In a typical pool with a skimmer, that is about halfway up the skimmer opening. Stay nearby and watch the level.','Si la piscina solo está demasiado llena por la lluvia, retira solo el agua necesaria para llegar a su nivel normal. En una piscina típica con skimmer, el agua llega aproximadamente a la mitad de la abertura. Quédate cerca y vigila el nivel.'),
      p('**Do not use a flooded pool pump that has not been cleared for use.** A professional can use a suitable portable pump once a safe power supply is available. Keep everyone out of the water while it runs.','**No uses una bomba inundada hasta que un profesional confirme que es seguro usarla.** Un profesional puede usar una bomba portátil adecuada cuando haya una toma eléctrica segura. No permitas que nadie entre en el agua mientras funcione.'),
      p('Do not completely empty the pool or drain it far below its normal level yourself. Water in the ground can push an inground pool upward. Send drained water only to an allowed location, away from buildings, nearby properties, and septic systems. Contaminated water needs a professional disposal plan.','No vacíes la piscina por completo ni bajes el agua muy por debajo de su nivel normal por tu cuenta. El agua del terreno puede empujar hacia arriba una piscina enterrada. Descarga el agua solo en un lugar permitido y lejos de edificios, propiedades vecinas y sistemas sépticos. Si el agua está contaminada, un profesional debe planificar su eliminación.'),
    ],
  },
  {
    key:'wetEquipment-clean',
    title:tr('Clean up and restore the water balance','Limpia la piscina y recupera el equilibrio del agua'),
    blocks:[
      p('Once the area is safe to approach, remove leaves and debris with a pool net. Check for damage or leaks without opening equipment.','Cuando puedas acercarte sin riesgo, retira las hojas y los residuos con una red. Busca daños o fugas sin abrir el equipo.'),
      p('After the equipment is cleared to run and any flood cleanup is complete, restore normal filtration. Brush the walls and floor, test the water, and adjust chlorine, pH, and alkalinity based on the results. Add shock only if the test results or cleanup plan call for it.','Cuando el equipo sea seguro y haya terminado la limpieza de la inundación, restablece la filtración normal. Cepilla las paredes y el fondo, analiza el agua y ajusta el cloro, el pH y la alcalinidad según los resultados. Aplica un tratamiento de choque solo si lo indican los resultados o el plan de limpieza.'),
    ],
  },
  {
    key:'verify',
    title:tr('Check your progress before swimming','Comprueba tu progreso antes de nadar'),
    blocks:[
      p('Use **Update observations** to record what entered the pool and any problems that remain. Use **Verification** to save progress.','Usa **Actualizar observaciones** para anotar qué entró en la piscina y qué problemas quedan. Usa **Verificación** para guardar el progreso.'),
      p('Keep everyone out until the electrical hazards and water cleanup are both addressed. Check **Swim Status** separately before swimming.','Impide el acceso hasta que se resuelvan los peligros eléctricos y termine la limpieza del agua. Consulta también el **estado de baño** antes de nadar.'),
    ],
  },
];
export const wetEquipmentGuide={
  title:tr('Floodwater reached the pump or electrical equipment','El agua de inundación llegó a la bomba o al equipo eléctrico'),
  reason:tr('You saw floodwater reach the equipment or saw a water mark on it. It needs to be checked before it runs again.','Viste que el agua de inundación llegó al equipo o dejó una marca. Hay que revisarlo antes de volver a usarlo.'),
  confirmation:tr('A licensed electrician cleared the flooded equipment for use, and all required water cleanup is complete.','Un electricista autorizado confirmó que se puede usar el equipo inundado y se completó la limpieza necesaria del agua.'),
  status:'professional',
  editable:true,
  noDosing:true,
  stepKeys:wetEquipmentSteps.map(step=>step.key),
  stepTitles:wetEquipmentSteps.map(step=>step.title),
  steps:wetEquipmentSteps.map(step=>body(step.blocks)),
};
export const floodProtocol={scope:'flood',fc:20,minutes:28*60,phMin:7.2,cyaMin:0,cyaMax:15,tempMin:25,needsFilter:true};
export const professionalHelpTitle=tr('Consider professional help','Considera pedir ayuda profesional');
export function floodGuide(details={}){
  const plan=details.recoveryPlan;
  const reviewed=validRecoveryPlan(plan,'flood');
  const timedAllowed=details.rainDebris!=='suspicious';
  const timed=reviewed&&plan.method==='timed'&&timedAllowed;
  const completed=reviewed&&plan.method==='complete';
  const base={
    title:tr('Floodwater entered the pool','Entró agua de inundación en la piscina'),
    status:'stop',
    editable:true,
    floodRevision:2,
    reason:tr('Keep everyone out. Find out what entered before cleaning or adding chemicals.','Impide el acceso. Averigua qué entró antes de limpiar o añadir productos químicos.'),
    requiresFloodPlan:true,
  };
  if(!timed)return {
    ...base,
    noDosing:true,
    requiresRestorationReview:!completed,
    recoveryPlanScope:'flood',
    recoveryPlanTimed:timedAllowed,
    confirmation:tr('The cleanup provider confirmed the pool and its equipment are safe to use. Their required cleaning, disposal, and tests are complete.','Quien hizo la limpieza confirmó que se puede usar la piscina y el equipo. Se completaron la limpieza, la eliminación de residuos y los análisis indicados.'),
    stepKeys:['flood-0','flood-recovery','verify'],
    stepTitles:[floodEquipment.title,tr('Get a cleanup plan for this pool','Consigue un plan de limpieza para esta piscina'),tr('Check the pool before swimming again','Comprueba la piscina antes de volver a nadar')],
    steps:[floodEquipment,body([
      p('If only rain fell into the pool, use Update observations to pick the rain cleanup guide.','Si solo cayó lluvia en la piscina, usa Actualizar observaciones para elegir la guía de limpieza tras la lluvia.'),
      p('Tell a flood cleanup provider what entered, how high the water reached, and if the pump or filter got wet. If sewage or a chemical spill may be involved, also check with your local health or spill office.','Indica a quien haga la limpieza qué entró, hasta dónde subió el agua y si se mojó la bomba o el filtro. Si pudo haber aguas residuales o un derrame químico, consulta también con la autoridad local de salud o derrames.'),
      p('Ask for a plan that says what to remove, where to send dirty water and filter waste, and which tests are needed. Keep the pool closed while you wait for the plan.','Pide un plan que indique qué retirar, adónde llevar el agua sucia y los residuos del filtro y qué análisis se necesitan. Mantén cerrada la piscina mientras esperas el plan.'),
      p('Wait for drain approval before lowering the water. Water in the ground can lift an in-ground pool.','Espera la autorización de vaciado antes de bajar el nivel. El agua del terreno puede levantar una piscina enterrada.'),
    ]),body([
      p('After the cleanup, follow the provider’s steps for reopening.','Tras la limpieza, sigue las comprobaciones indicadas para volver a abrir.'),
      list(['Save fresh water readings.','Guarda análisis recientes.'],['Check that you can see the deepest part of the floor.','Comprueba que ves la parte más profunda del fondo.'],['Check that water flows as usual.','Comprueba que el agua circula con normalidad.']),
    ])],
  };
  return {
    ...base,
    recoveryPlanScope:'flood',recoveryPlanTimed:true,
    confirmation:tr('All cleanup and treatment steps are complete, the equipment is safe, and any suspected chemical contamination has been assessed and cleared.','Se completaron la limpieza y el tratamiento, el equipo es seguro y se evaluó y resolvió cualquier posible contaminación química.'),
    contactMinutes:28*60,contactIndex:2,disinfection:floodProtocol,filterCleanupKey:'flood-filter',requiresFloodPlan:true,
    stepKeys:['flood-0','flood-help','incident-contact','flood-filter','verify'],
    stepTitles:[floodEquipment.title,tr('Check what came in before treating the water','Comprueba qué entró antes de tratar el agua'),tr('Disinfect the water','Desinfecta el agua'),tr('Clean the filter after treatment','Limpia el filtro después del tratamiento'),tr('Check the pool before swimming again','Comprueba la piscina antes de volver a nadar')],
    steps:[floodEquipment,
      body([
        p('If you saw only rain falling straight into the pool and ordinary leaves, update your observations to use the rain cleanup guide.','Si solo viste lluvia que caía en la piscina y hojas normales, actualiza tus observaciones para usar la guía de limpieza tras la lluvia.'),
        p('If fuel, pesticides, sewage, or unknown material may have entered, keep the pool closed and skip chemical treatment. Contact a cleanup service that handles that source. Local health or spill authorities can explain testing and disposal rules.','Si pudo entrar combustible, pesticidas, aguas residuales o material desconocido, mantén cerrada la piscina y no añadas productos químicos. Contacta con un servicio de limpieza que trate ese tipo de agua. Las autoridades de salud o derrames de tu zona pueden explicar las reglas de análisis y desecho.'),
        p('**Do not drain or lower the pool while water levels in the surrounding ground are high or unknown.** Pressure from underground water can lift and damage the pool.','**No vacíes ni bajes el nivel de la piscina si el agua del terreno está alta o se desconoce su nivel.** Su presión puede levantar y dañar la piscina.'),
      ]),
      body([
        p('Use the chlorine directions in the written plan for this pool. This timer checks the time after the starting readings are confirmed.','Sigue las indicaciones de cloro del plan escrito para esta piscina. El contador comprueba el tiempo desde que se confirman las lecturas iniciales.'),
        list(
          ['**Remove leaves, dirt, and sludge first.** The equipment must also be safe to run.','**Retira primero las hojas, la tierra y el lodo.** El equipo también debe ser seguro de usar.'],
          ['**Check the starting conditions.** Ask the provider what to do if your CYA is higher than **15 ppm**. CYA protects chlorine from sunlight but slows this treatment.','**Comprueba las condiciones iniciales.** Consulta con quien hizo el plan si el CYA supera **15 ppm**. El CYA protege el cloro del sol, pero ralentiza este tratamiento.'],
          ['pH **should be between 7.2–7.5.**','El pH **debe estar entre 7,2 y 7,5.**'],
          ['**Your water should be at least 77°F (25°C).**','**El agua debe estar al menos a 25 °C (77 °F).**'],
          ['**Use liquid pool chlorine without added stabilizer.** The dose must match your pool size, current chlorine reading, and product strength.','**Usa cloro líquido para piscinas sin estabilizante añadido.** Calcula la dosis según el volumen, el cloro medido y la concentración del producto.'],
          ['**Raise free chlorine to 20 ppm.** Use a test that can accurately measure this level.','**Sube el cloro libre a 20 ppm.** Usa una prueba que mida ese nivel con precisión.'],
          ['**Keep free chlorine at 20 ppm or higher for the full 28 hours**, with the pump and filter running. Start counting once the water reaches the target. Test throughout treatment and adjust the chlorine as directed.','**Mantén el cloro libre en 20 ppm o más durante las 28 horas completas**, con la bomba y el filtro en marcha. Empieza a contar al alcanzar el objetivo. Mide durante el tratamiento y ajusta el cloro según las instrucciones.'],
        ),
        p('**Running the pump for 28 hours is not enough by itself, the chlorine level must stay at the treatment target throughout this process.**','**Dejar la bomba en marcha 28 horas no basta: el cloro debe mantenerse en el objetivo durante todo el proceso.**'),
        p('Check pH before raising chlorine. During treatment, use a pH method suitable for high chlorine; ordinary pH tests may be unreliable. Confirm that your chlorine product, pool finish, and equipment allow this treatment.','Comprueba el pH antes de subir el cloro. Durante el tratamiento, usa un método de pH adecuado para cloro alto; las pruebas normales pueden no ser fiables. Confirma que el producto, el revestimiento y el equipo admiten este tratamiento.'),
      ],['cya-low','chlorine','ph']),
      body([p('Follow the treatment plan and filter manual to clean the filter or replace its filtering material. Dispose of dirty rinse water safely, following local rules.','Sigue el plan y el manual del filtro para limpiarlo o cambiar su material filtrante. Desecha el agua sucia de lavado de forma segura, respetando las normas locales.')]),
      body([
        p('Test fresh free chlorine, total chlorine, and pH readings. Keep everyone out until:','Mide de nuevo cloro libre, cloro total y pH. Impide el acceso hasta que:'),
        list(
          ['Chlorine and pH are back within the recommended swimming ranges. (Follow the treatment instructions after entering results on your test strip to get water chemistry back to normal levels.)','El cloro y el pH vuelvan a los intervalos recomendados para el baño. (Introduce los resultados del análisis y sigue las instrucciones para recuperar los niveles normales.)'],
          ['You can clearly see the pool floor.','Se vea con claridad el fondo de la piscina.'],
          ['The equipment runs normally.','El equipo funcione con normalidad.'],
          ['All required cleanup and treatment steps are complete.','Se hayan completado todos los pasos de limpieza y tratamiento.'],
        ),
        p('Clear water and normal chlorine readings alone do not confirm that chemical contamination has been removed.','El agua clara y un valor normal de cloro no confirman por sí solos que se haya eliminado la contaminación química.'),
      ],['chlorine','ph']),
    ],
  };
}

const reading=(e,key)=>e?.[key]==null||e[key]===''?NaN:Number(e[key]);
function floodTemperature(values,key){
  const celsius=reading(values,key+'C');
  return Number.isFinite(celsius)?toFahrenheit(celsius):reading(values,key+'F');
}

function startingError(v){
  if(v.floodSource!=='assessed'||!validRecoveryPlan(v.recoveryPlan,'flood')||v.recoveryPlan.method!=='timed')return 'source';
  if(v.floodDebris!=='on'||v.floodSafe!=='on'||v.contactEquipment!=='on')return 'setup';
  if(!(reading(v,'contactCYA')>=0&&reading(v,'contactCYA')<=15))return 'cya';
  if(!(reading(v,'contactPH')>=7.2&&reading(v,'contactPH')<=7.5))return 'conditions';
  if(!(floodTemperature(v,'contactTemp')>=77&&floodTemperature(v,'contactTemp')<=110))return 'temperature';
  if(!(reading(v,'contactStartFC')>=20&&reading(v,'contactStartFC')<=50))return 'chlorine';
}
export function startFloodTreatment(values,now=Date.now()){
  const error=startingError(values);if(error)return {accepted:false,error};
  return {accepted:true,start:{...values,contactStart:new Date(now).toISOString(),contactStartRegistered:'on',checks:[]}};
}
export function recordFloodCheck(start,values,now=Date.now()){
  if(!start||startingError(start)||!Number.isFinite(Date.parse(start.contactStart))||now<=Date.parse(start.contactStart))return {accepted:false,error:'start'};
  const at=new Date(now).toISOString();
  const {checkFlow}=values;
  const fc=reading(values,'checkFC'),ph=reading(values,'checkPH'),temp=floodTemperature(values,'checkTemp');
  if(checkFlow==='stopped'||Number.isFinite(fc)&&(fc<20||fc>50)
    ||Number.isFinite(ph)&&(ph<7.2||ph>7.5)||Number.isFinite(temp)&&(temp<77||temp>110)){
    return {accepted:false,error:'restart',reset:true,interruption:{at,reason:checkFlow==='stopped'?'stopped':'readings'}};
  }
  if(!['continuous','unknown','on'].includes(checkFlow))return {accepted:false,error:'confirmation'};
  const checks=start.checks??[];
  if(checkFlow==='unknown'){
    const since=checks.at(-1)?.at??start.contactStart;
    const review=start.flowReview??{since};
    const recorded=[fc,ph,temp].every(Number.isFinite)?[...checks,{at,fc,ph,temp,flow:false}]:checks;
    return {accepted:true,start:{...start,flowReview:{...review,until:at},checks:recorded}};
  }
  if(![fc,ph,temp].every(Number.isFinite))return {accepted:false,error:'readings'};
  if(start.flowReview&&values.flowEvidence!=='on')return {accepted:false,error:'flowUnknown'};
  const {flowReview,...confirmed}=start;
  const resolved=flowReview?checks.map(check=>({...check,flow:true})):checks;
  if(flowReview)confirmed.resolvedFlow=(start.resolvedFlow??[]).concat({...flowReview,confirmedAt:at});
  return {accepted:true,start:{...confirmed,checks:[...resolved,{at,fc,ph,temp,flow:true}]}};
}
export function finishFloodTreatment(start,values,now=Date.now()){
  if(!start||startingError(start)||start.contactStartRegistered!=='on')return {accepted:false,error:'start'};
  if(start.flowReview||start.checks?.some(check=>check.flow!==true))return {accepted:false,error:'flowUnknown'};
  const fc=reading(values,'contactEndFC'),ph=reading(values,'contactEndPH'),temp=floodTemperature(values,'contactEndTemp');
  if(![fc,ph,temp].every(Number.isFinite))return {accepted:false,error:'readings'};
  if(fc<20||fc>50||ph<7.2||ph>7.5||temp<77||temp>110)return {
    accepted:false,error:'restart',reset:true,interruption:{at:new Date(now).toISOString(),reason:'readings'},
  };
  const evidence={...start,...values,contactStart:start.contactStart,contactStartFC:start.contactStartFC,contactPH:start.contactPH,contactCYA:start.contactCYA,contactTempF:start.contactTempF,contactEquipment:start.contactEquipment,recoveryPlan:start.recoveryPlan,contactEnd:new Date(now).toISOString(),contactStartRegistered:'on',contactEndTempF:temp,checks:start.checks};
  const result=checkDisinfection(floodProtocol,evidence,now);
  return {...result,evidence};
}
export function floodTreatmentError(key,lang){
  const messages={
    source:['Save the written plan for this pool before starting. Follow the provider’s plan for chemicals, sewage, or an unknown source.','Guarda el plan escrito para esta piscina antes de empezar. Sigue el plan de quien hizo la evaluación para productos químicos, aguas residuales o un origen desconocido.'],
    flowUnknown:['Confirm the pump ran through the gap with a pump log or operator record. If you cannot confirm it, restart after the starting checks pass.','Confirma con un registro de la bomba o del operador que la bomba funcionó todo el tiempo. Si no puedes, reinicia cuando se cumplan las condiciones iniciales.'],
    setup:['Remove all debris and sludge. Confirm the equipment is safe and the pool, chlorine product, and high-range tests allow this treatment.','Retira los restos y el lodo. Confirma que el equipo es seguro y que la piscina, el cloro y las pruebas de rango alto admiten el tratamiento.'],
    cya:['Enter a measured CYA result of 0–15 ppm. “Below 30” does not confirm this range. Open the CYA info card for help.','Introduce un CYA medido de 0–15 ppm. «Menos de 30» no confirma este intervalo. Abre la explicación del CYA para ver cómo reducirlo.'],
    conditions:['Confirm pH 7.2–7.5 before starting, and keep it in this range throughout treatment.','Confirma un pH de 7,2–7,5 antes de empezar y mantenlo durante todo el tratamiento.'],
    temperature:['The water must stay at least 77°F (25°C) for this treatment.','El agua debe mantenerse al menos a 25 °C (77 °F) durante este tratamiento.'],
    chlorine:['Confirm free chlorine is at least 20 ppm with a suitable high-range test.','Confirma al menos 20 ppm de cloro libre con una prueba adecuada de rango alto.'],
    start:['Enter the required starting readings and checks, then start the treatment.','Introduce los valores y comprobaciones iniciales y empieza el tratamiento.'],
    readings:['Enter measured chlorine, pH, and water temperature.','Introduce el cloro, el pH y la temperatura medidos.'],
    checks:['Record water checks during the treatment before completing it. Time alone does not confirm disinfection.','Registra controles del agua durante el tratamiento antes de completarlo. El tiempo por sí solo no confirma la desinfección.'],
    duration:['The full 28 hours have not passed. Keep testing and maintaining the target levels.','Aún no han pasado las 28 horas completas. Sigue midiendo y manteniendo los objetivos.'],
    confirmation:['Confirm continuous filtration and that the target levels stayed in range for the full treatment.','Confirma que la filtración fue continua y que los valores se mantuvieron en rango durante todo el tratamiento.'],
    restart:['The required conditions were not maintained. The treatment clock has stopped. Correct the levels separately, confirm all starting readings, and start a new 28-hour period.','No se mantuvieron las condiciones necesarias. Se ha detenido el tiempo del tratamiento. Corrige los valores por separado, confirma las lecturas iniciales y empieza de nuevo las 28 horas.'],
  };
  return (messages[key]??messages.readings)[lang==='en'?0:1];
}

export function floodTreatmentForm(record,{lang,escape,now=Date.now(),country}){
  const s=(en,es)=>lang==='en'?en:es,start=record.floodStart,v=record.floodDraft??{};
  const input=(name,label,min,max,unit,value=v[name])=>`<label>${label} (${unit})<input name="${name}" type="number" inputmode="decimal" step="0.1" min="${min}" max="${max}" value="${escape(value)}"></label>`;
  const useCelsius=volumeUnitForCountry(country)==='L';
  const temperatureUnit=useCelsius?'°C':'°F';
  const temperature=(key,label,min)=>{
    const [suffix,other]=useCelsius?['C','F']:['F','C'];
    const raw=v[key+suffix], fallback=reading(v,key+other);
    const value=raw??(!Number.isFinite(fallback)?'':(useCelsius?toCelsius(fallback):toFahrenheit(fallback)).toFixed(1));
    return input(key+suffix,label,useCelsius?toCelsius(min):min,useCelsius?43.3:110,temperatureUnit,value);
  };
  const check=(name,label)=>`<label class="check-row"><input name="${name}" type="checkbox" ${v[name]==='on'?'checked':''}><span>${label}</span></label>`;
  if(!validRecoveryPlan(record.answers?.details?.recoveryPlan,'flood')||record.answers.details.recoveryPlan.method!=='timed')return '';
  if(!start)return `<form id="flood-start"  class="incident-contact-form" data-problem="${record.id}" novalidate><h4>${s('Confirm the readings, then start the 28 hours','Confirma las lecturas y empieza las 28 horas')}</h4><div class="context-grid">${input('contactStartFC',s('Measured free chlorine','Cloro libre medido'),20,50,'ppm')}${input('contactPH',s('Measured pH','pH medido'),7.2,7.5,'pH')}${input('contactCYA',s('Measured CYA / stabilizer','CYA / estabilizante medido'),0,15,'ppm')}${temperature('contactTemp',s('Water temperature','Temperatura del agua'),77)}</div>${check('floodDebris',s('All leaves, dirt, and sludge have been removed.','Se han retirado todas las hojas, la tierra y el lodo.'))}${check('floodSafe',s('The equipment is safe to run. A licensed electrician cleared any flooded equipment.','El equipo es seguro de usar. Un electricista autorizado aprobó cualquier equipo que se inundó.'))}${check('contactEquipment',s('My pool finish, equipment, and unstabilized liquid chlorine permit this treatment. I have tests that accurately measure 20 ppm chlorine and pH at high chlorine.','El revestimiento, el equipo y el cloro líquido sin estabilizante admiten el tratamiento. Dispongo de pruebas que miden con precisión 20 ppm de cloro y el pH con cloro alto.'))}<p class="form-error" role="alert" hidden></p><button class="button secondary small" type="submit">${s('Confirm readings and start treatment','Confirmar lecturas y empezar')}</button></form>`;
  const elapsed=Math.max(0,Math.floor((now-Date.parse(start.contactStart))/60000)),remaining=Math.max(0,floodProtocol.minutes-elapsed);
  return `<section class="flood-treatment-record"><h4>${s('28-hour treatment in progress','Tratamiento de 28 horas en curso')}</h4><p>${start.flowReview?s('The run time is unconfirmed. You can still save readings. Check a pump log or start a new period.','No se ha confirmado el tiempo de filtración. Puedes guardar las lecturas. Revisa un registro de la bomba o empieza un periodo nuevo.'):`<span data-flood-countdown data-started-at="${escape(start.contactStart)}"> ${remaining?s('Time remaining: ','Tiempo restante: ')+Math.floor(remaining/60)+' h '+remaining%60+' min':s('28 hours have passed. Confirm the full treatment and end readings below.','Han pasado 28 horas. Confirma el tratamiento completo y las lecturas finales abajo.')}</span>`}</p><p class="muted">${s('Keep testing at several pool locations. If chlorine drops below 20 ppm, pH leaves 7.2–7.5, the water cools below 77°F, or filtration stops, correct it and restart the full period.','Sigue midiendo en varios puntos. Si el cloro baja de 20 ppm, el pH sale de 7,2–7,5, la temperatura baja de 25 °C o se detiene la filtración, corrige el problema y reinicia el periodo completo.')}</p><form id="flood-check" data-problem="${record.id}" novalidate><h4>${s('Record a water check','Registra un control del agua')}</h4><div class="context-grid">${input('checkFC',s('Free chlorine','Cloro libre'),0,50,'ppm')}${input('checkPH','pH',6,9,'pH')}${temperature('checkTemp',s('Water temperature','Temperatura del agua'),32)}</div><label>${s('Did the pump and filter run the whole time since the last check?','¿Funcionaron la bomba y el filtro todo el tiempo desde el último control?')}
      <select name="checkFlow"><option value="">${s('Choose an option','Elige una opción')}</option>
       <option value="continuous" ${v.checkFlow==='continuous'?'selected':''}>${s('Yes, they ran the whole time','Sí, funcionaron todo el tiempo')}</option>
       <option value="stopped" ${v.checkFlow==='stopped'?'selected':''}>${s('No, they stopped','No, se pararon')}</option>
       <option value="unknown" ${v.checkFlow==='unknown'?'selected':''}>${s('I do not know','No lo sé')}</option></select>
    </label>
    ${start.flowReview?check('flowEvidence',s('I checked a pump log or operator record that confirms the pump ran through the full gap and up to this check.','Revisé un registro de la bomba o del operador que confirma que la bomba funcionó durante todo el intervalo y hasta este control.')):''}<p class="form-error" role="alert" hidden></p><button type="submit" class="button secondary small">${s('Save water check','Guardar control')}</button></form><details class="filter-care"><summary>${s('Water checks saved','Controles guardados')}: ${(start.checks??[]).length}</summary><ul>${(start.checks??[]).map(c=>`<li>${escape(new Date(c.at).toLocaleString(lang))}: ${escape(c.fc)} ppm FC · pH ${escape(c.ph)} · ${escape(useCelsius?toCelsius(c.temp).toFixed(1):c.temp)} ${temperatureUnit}</li>`).join('')}</ul></details><form id="flood-finish" data-problem="${record.id}" novalidate><h4>${s('Confirm the full treatment','Confirma el tratamiento completo')}</h4><div class="context-grid">${input('contactEndFC',s('Free chlorine at end','Cloro libre al final'),20,50,'ppm')}${input('contactEndPH',s('pH at end','pH al final'),7.2,7.5,'pH')}${temperature('contactEndTemp',s('Water temperature at end','Temperatura final del agua'),77)}</div>${check('contactConfirmed',s('For the full 28 hours, filtration ran continuously, chlorine stayed at least 20 ppm, pH stayed 7.2–7.5, and water stayed at least 77°F. I tested throughout treatment.','Durante las 28 horas completas, la filtración fue continua, el cloro se mantuvo en al menos 20 ppm, el pH entre 7,2 y 7,5 y el agua a 25 °C o más. Realicé controles durante el tratamiento.'))}<p class="form-error" role="alert" hidden></p><button type="submit" class="button secondary small">${s('Verify treatment and continue','Verificar tratamiento y continuar')}</button></form><button type="button" class="text-button" data-action="flood-restart" data-value="${record.id}">${s('Restart if conditions changed','Reinicia si han cambiado las condiciones')}</button></section>`;
}

// A countdown only changes its display; it never records treatment completion.
export function refreshFloodCountdown(root,lang,now=Date.now()){
  for(const node of root.querySelectorAll('[data-flood-countdown]')){
    const start=Date.parse(node.dataset.startedAt);if(!Number.isFinite(start))continue;
    const left=Math.max(0,Math.ceil((start+floodProtocol.minutes*60000-now)/60000));
    node.textContent=left?(lang==='en'?'Time remaining: ':'Tiempo restante: ')+Math.floor(left/60)+' h '+left%60+' min':lang==='en'?'28 hours have passed. Confirm the full treatment and end readings below.':'Han pasado 28 horas. Confirma el tratamiento completo y las lecturas finales abajo.';
  }
}
