// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const timer='disinfection-clock';
const restarting='disinfection-restart';

export const incidentCards={
  [timer]:{title:tr('When do I start the treatment clock?','¿Cuándo empieza a contar el tiempo del tratamiento?'),blocks:[
    {text:tr('Start the clock when the water meets the targets for your plan. Check the readings and keep the pump and filter running if your plan calls for it.','Empieza a contar cuando el agua cumpla los valores de tu plan. Comprueba las lecturas y mantén la bomba y el filtro en marcha si el plan lo indica.')},
    {comparison:[
      {label:tr('Before you start','Antes de empezar'),text:tr('Finish the cleanup and check all starting readings.','Termina la limpieza y comprueba todos los valores iniciales.')},
      {label:tr('While the clock runs','Mientras corre el tiempo'),text:tr('Keep the readings in range for the full time in your plan.','Mantén los valores en rango durante todo el tiempo de tu plan.')},
      {label:tr('When the time ends','Cuando termine el tiempo'),text:tr('Save the required end readings. Finish the cleanup and checks before anyone swims.','Guarda las mediciones finales que pide el plan. Termina la limpieza y las comprobaciones antes del baño.')},
    ]},
  ]},
  [restarting]:{title:tr('When do I restart the clock?','¿Cuándo vuelvo a poner el contador a cero?'),blocks:[
    {text:tr('Read the limits in this step. If a required reading goes out of range or the filter stops when it must run, the full time has to start again.','Consulta los límites de este paso. Si un valor obligatorio sale del rango o el filtro se detiene cuando debe funcionar, vuelve a contar todo el tiempo.')},
    {orderedItems:[
      tr('Keep everyone out and correct the problem as your plan directs.','Impide el baño y corrige el problema tal como indica tu plan.'),
      tr('Test again. Start from zero once all the required conditions are back in range.','Vuelve a medir. Empieza de cero cuando se cumplan todas las condiciones del plan.'),
    ]},
  ]},
  'phosphate-test-reading':{title:tr('What should the phosphate test show?','¿Qué debe indicar la prueba de fosfatos?'),blocks:[
    {text:tr('Use the test only when this review offers it. Look for a test that reports orthophosphate as PO₄.','Usa la prueba solo si esta revisión la ofrece. Busca una prueba que indique ortofosfato como PO₄.')},
    {items:[
      tr('Write down the result and the unit, ppb or ppm. Note whether the report says PO₄ or P.','Apunta el resultado y la unidad, ppb o ppm. Fíjate si el informe indica PO₄ o P.'),
      tr('Check the kit’s range and the chlorine limit in its guide. If the result is outside the range, save the limit as such.','Comprueba el rango del kit y el límite de cloro en su guía. Si el resultado queda fuera del rango, guarda el límite como tal.'),
    ]},
  ]},
  'phosphate-remover-label':{title:tr('What do I check on a phosphate remover label?','¿Qué compruebo en la etiqueta del eliminador de fosfatos?'),blocks:[
    {text:tr('Finish the algae treatment and the full wait on the label. Use a remover only if your plan and the exact product call for it.','Termina el tratamiento contra las algas y toda la espera de la etiqueta. Usa un eliminador solo si tu plan y el producto exacto lo indican.')},
    {items:[
      tr('Check that the label covers your pool size, filter type, and current readings.','Comprueba que la etiqueta cubra el volumen, el filtro y los valores actuales de tu piscina.'),
      tr('Look up how to add it, when to run and clean the filter, and when to test again.','Mira cómo añadirlo, cuándo usar y limpiar el filtro y cuándo volver a medir.'),
    ]},
  ]},
  'rain-or-flood':{title:tr('Was it rain or water from outside the pool?','¿Fue lluvia o agua que entró desde fuera de la piscina?'),blocks:[
    {photos:[
      {src:'/troubleshooting-art/pool-source-direct.svg',alt:tr('Rain falls straight into a pool.','La lluvia cae directamente en la piscina.'),caption:tr('Rain fell into the pool. Wind may have blown leaves in.','La lluvia cayó en la piscina. El viento pudo arrastrar hojas.')},
      {src:'/troubleshooting-art/pool-source-runoff.svg',alt:tr('Water flows across the ground and into a pool.','El agua cruza el terreno y entra en la piscina.'),caption:tr('Water crossed the yard, street, or another surface before it entered.','El agua cruzó el jardín, la calle u otra superficie antes de entrar.')},
    ]},
    {callout:tr('If water carried in mud, sewage, fuel, or chemicals, tell the app what entered before you add anything to the pool.','Si el agua arrastró barro, aguas residuales, combustible o productos químicos, indica qué entró antes de añadir nada a la piscina.')},
  ]},
};

export function incidentStepCards(step,assessment){
  if(step.key==='incident-contact'&&assessment?.disinfection&&assessment.disinfection.scope!=='animal-raccoon')
    return [timer,restarting,'test-range',...(assessment.floodRevision?['cya-low','rain-or-flood']:[])];
  if(['sewage-2','sewage-3'].includes(step.key)&&assessment?.sewageStage!=='drain')return ['test-range','cya-low'];
  if(step.key==='sewage-4'&&assessment?.disinfection?.scope==='sewage')return [timer,restarting,'test-range'];
  if(step.key==='sewage-5'&&assessment?.sewageStage!=='drain')return ['backwash-discharge'];
  if(['stormLarge','stormSilt','stormFilter','flood-0'].includes(step.key))return ['rain-or-flood'];
  return [];
}

const timedCleanup=[30,60].map(minutes=>({
  key:'incident-contact',match:new RegExp('^Run the pump and filter for '+minutes+' minutes with free chlorine'),
  intro:['Keep the pool closed while this cleanup runs.','Mantén cerrada la piscina durante esta limpieza.'],
  ordered:true,
  items:[
    ['**Start:** When free chlorine is at least **2 ppm** and pH is **7.0 to 7.5**, start the clock.','**Empieza:** Cuando el cloro libre esté en **2 ppm o más** y el pH esté entre **7,0 y 7,5**, empieza a contar.'],
    [`**During the ${minutes} minutes:** Run the pump and filter. Keep both readings in range.`,`**Durante los ${minutes} minutos:** Mantén la bomba y el filtro en marcha. Mantén ambos valores en rango.`],
    [`**Restart if a reading goes out of range.** Correct it and start a new ${minutes} minutes. Record the readings below.`,`**Reinicia si un valor sale de rango.** Corrígelo y vuelve a contar ${minutes} minutos. Anota los valores abajo.`],
  ],
}));

export const incidentEdits=[
  ...timedCleanup,
  {
    key:'readings',match:/^Run the pump once the equipment is safe\./,
    title:['Check flow, then test the water','Comprueba el caudal y luego analiza el agua'],
    intro:['Run the pump only once the equipment is safe.','Pon en marcha la bomba solo cuando el equipo sea seguro.'],
    items:[
      ['**Check the jets.** Water should flow as usual. If it slows, check your filter manual.','**Comprueba las boquillas.** El agua debe circular como de costumbre. Si baja el caudal, consulta el manual del filtro.'],
      ['**Read the gauge.** Use your usual pump speed. Compare with the reading just after a filter cleaning. Clean at the pressure rise listed in your manual. Turn off the pump and release all pressure before opening the filter.','**Lee el manómetro.** Usa la velocidad habitual de la bomba. Compara con la lectura del filtro recién limpio. Limpia cuando la presión suba lo que indica el manual. Apaga la bomba y libera toda la presión antes de abrir el filtro.'],
      ['**Before backwashing:** Check that your filter allows it. Look up local rules for where the water can go. If they are unclear, ask local environmental health before sending water out.','**Antes del lavado a contracorriente:** Comprueba que tu filtro lo permite. Busca las normas locales para la descarga. Si no están claras, pregunta a salud ambiental antes de verter el agua.'],
      ['**Test the water.** Measure free chlorine, pH, and total alkalinity. If a reading is out of range, use your pool’s targets. Follow the label for dose, mix time, and the wait before swimming.','**Analiza el agua.** Mide cloro libre, pH y alcalinidad total. Si un valor está fuera de rango, usa los objetivos de tu piscina. Sigue la dosis, el tiempo de mezcla y la espera para bañarse de la etiqueta.'],
    ],
    after:['Wait to add shock, clarifier, enzymes, or phosphate remover unless test results or another confirmed problem show you need it.','Espera antes de añadir cloro de choque, clarificante, enzimas o eliminador de fosfatos. Úsalos solo si un análisis u otro problema confirmado indica que hacen falta.'],
    cards:['backwash-discharge','filter-reading','water-tests'],
  },
  {
    key:'fumes-0',match:/^Move to fresh air without entering the fumes/,
    intro:['Get to fresh air. Stay out of the fumes, even to help someone.','Sal al aire libre. No entres donde haya gases, ni siquiera para ayudar a alguien.'],
    items:[
      ['**Trouble breathing:** Call your local emergency number from a safe place.','**Si cuesta respirar:** Llama al número local de emergencias desde un lugar seguro.'],
      ['**Chemical on skin or in eyes:** Rinse with running water. Do not use another chemical.','**Si el producto tocó la piel o los ojos:** Enjuaga con agua corriente. No uses otro producto.'],
    ],
  },
  {
    key:'fuel-0',match:/^Close off the area\. Keep people away from fumes/,
    intro:['Move away. Close off the area and keep people clear of fumes.','Aléjate. Cierra el acceso y mantén a las personas lejos de los vapores.'],
    items:[
      ['Leave the pump and switches alone.','No toques la bomba ni los interruptores.'],
      ['Call emergency services if there is an immediate risk of fire or trouble breathing.','Llama a emergencias si hay riesgo inmediato de incendio o dificultad para respirar.'],
    ],
  },
  {
    key:'animal-keep-away',match:/^Close the pool right away\./,
    intro:['Close the pool. Keep people and pets out.','Cierra la piscina. No dejes que entren personas ni mascotas.'],
    items:[
      ['If the animal is there or may be nearby, stay back. Contact the wildlife service shown here.','Si el animal sigue allí o puede estar cerca, mantén la distancia. Contacta con el servicio de fauna que se indica aquí.'],
      ['Start cleanup only when it is safe to reach the pool from the deck.','Empieza a limpiar solo si puedes acercarte con seguridad desde el borde.'],
    ],
    cards:['wildlife-help','animal-water'],
  },
  {
    key:'incident-contact',match:/^Follow these steps after removing the animal or droppings\./,
    intro:['Keep everyone out. Start after the animal or droppings are out.','Mantén la piscina cerrada. Empieza cuando hayas retirado el animal o las heces.'],
    ordered:true,
    items:[
      ['**Check flow.** Run the pump and filter. Make sure water flows as usual.','**Comprueba el caudal.** Pon en marcha la bomba y el filtro. Comprueba que el agua circula como de costumbre.'],
      ['**Test and adjust.** Use a pool test kit for free chlorine and pH. Use a pool thermometer for the water. Raise low free chlorine to **2 ppm**. Keep pH at **7.0 to 7.5** and water at **77°F (25°C) or warmer**.','**Mide y ajusta.** Usa un kit para medir cloro libre y pH, y un termómetro para el agua. Sube el cloro libre a **2 ppm** si está bajo. Mantén el pH entre **7,0 y 7,5** y el agua a **25 °C (77 °F) o más**.'],
      ['**Follow the label.** Dose for your pool size. Add each product on its own. Follow all mixing and wait times. Never mix pool chemicals.','**Sigue la etiqueta.** Usa la dosis para el volumen de tu piscina. Añade cada producto por separado. Respeta los tiempos de mezcla y espera. Nunca mezcles productos de piscina.'],
      ['**Start the clock.** Once the chlorine has mixed and the water meets the targets, set a **30-minute timer**. Keep the pump and filter running. Check that the readings stay in range.','**Empieza a contar.** Cuando el cloro se haya mezclado y el agua cumpla los valores, pon un **temporizador de 30 minutos**. Mantén la bomba y el filtro en marcha. Comprueba que los valores sigan en rango.'],
      ['**Clean your tools.** Remove scraps from the net or bucket. If the material allows it, leave the clean tool in the water for the full 30 minutes.','**Limpia las herramientas.** Retira los restos de la red o el cubo. Si el material lo permite, deja la herramienta limpia en el agua los 30 minutos completos.'],
      ['**Retest and restart if needed.** Test at the end. If a target was missed during the wait, fix it and start a new 30 minutes.','**Vuelve a medir y reinicia si hace falta.** Mide al final. Si no se cumplió algún valor durante la espera, corrígelo y vuelve a contar 30 minutos.'],
    ],
    after:['If the water is colder than 77°F (25°C) or the filter won’t run, keep the pool closed. Call your local health department before reopening.','Si el agua está a menos de 25 °C (77 °F) o el filtro no funciona, mantén cerrada la piscina. Consulta con salud pública antes de abrirla.'],
  },
  {
    key:'incident-contact',match:/^This treatment is called \*\*hyperchlorination\*\*\./,
    intro:['Keep the pool closed. Start this high-chlorine treatment (hyperchlorination) only after you remove the leaves, dirt, and sludge and confirm the equipment is safe.','Mantén cerrada la piscina. Empieza este tratamiento con cloro alto (hipercloración) solo después de retirar hojas, tierra y lodo, y confirmar que el equipo es seguro.'],
    ordered:true,
    items:[
      ['**Check the water first.** Stabilizer (CYA) must be **15 ppm or less**. If it is higher, lower it safely and test again. Set pH to **7.2 to 7.5**. Water must be at least **77°F (25°C)**.','**Comprueba primero el agua.** El estabilizante (CYA) debe estar en **15 ppm o menos**. Si supera ese valor, bájalo con seguridad y vuelve a medir. Ajusta el pH entre **7,2 y 7,5**. El agua debe estar a **25 °C (77 °F) o más**.'],
      ['**Check the product and equipment.** Confirm that your finish, equipment, and chlorine allow this treatment. Use liquid pool chlorine with no added stabilizer. Use your pool size, chlorine reading, and bottle strength to work out the dose.','**Comprueba el producto y el equipo.** Confirma que el revestimiento, el equipo y el cloro permitan este tratamiento. Usa cloro líquido para piscinas sin estabilizante. Calcula la dosis con el volumen, la medición de cloro y la concentración del envase.'],
      ['**Raise free chlorine to 20 ppm.** Use a test that can measure that level. During treatment, use a pH test made for high chlorine.','**Sube el cloro libre a 20 ppm.** Usa una prueba que mida ese nivel. Durante el tratamiento, usa un método de pH apto para cloro alto.'],
      ['**Hold the targets for 28 hours.** Start once the water reaches the targets. Run the pump and filter the full time. Keep free chlorine at **20 ppm or higher**. Test during treatment and adjust as directed.','**Mantén los valores durante 28 horas.** Empieza cuando el agua cumpla los valores. Deja la bomba y el filtro en marcha todo el tiempo. Mantén el cloro libre en **20 ppm o más**. Mide durante el tratamiento y ajusta según el plan.'],
      ['**Restart if a required value goes out of range or filtration stops.** Fix the issue and start a new 28 hours.','**Reinicia si un valor sale de rango o el filtro se detiene.** Corrige el problema y vuelve a contar 28 horas.'],
    ],
  },
];
