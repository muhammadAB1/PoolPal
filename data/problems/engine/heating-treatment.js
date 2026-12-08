// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const step=(key,en,es,body,translation,cards)=>({
 key,title:tr(en,es),body:{...tr(body,translation),...(cards?{infoCards:cards}:{})},
});

const paragraphStep=(key,en,es,paragraphs,cards,items=[])=>({
 key,title:tr(en,es),body:{
  ...tr([...paragraphs,...items].map(text=>text.en).join(' '),[...paragraphs,...items].map(text=>text['es-ES']).join(' ')),
  blocks:[...paragraphs.map(text=>({text})),...(items.length?[{items}]:[])],
  infoCards:cards,
 },
});

const manual=step('heater-manual','Find the brand and model','Busca la marca y el modelo',
 'Read the label on the outside of the heater. Write down the brand and model. If you use a pool app or another panel, note its model too. Find the owner’s guide for each.',
 'Lee la etiqueta de fuera del calentador. Anota la marca y el modelo. Si usas una app de piscina u otro panel, apunta también su modelo. Busca el manual de cada uno.',['heating-types']);

const pause=step('heater-safe-off','Keep the heater off while you check','Mantén el calentador apagado mientras revisas',
 'If you can reach a dry, safe control, set the heater to OFF. The pump may need to run for a short time to cool the heater. Follow your model’s guide. If water stops moving, keep the heater off. Leave all safety switches in place.',
 'Si puedes llegar a un mando seco y seguro, pon el calentador en OFF. La bomba quizá deba seguir un rato para enfriarlo. Sigue el manual de tu modelo. Si se corta el caudal, deja el calentador apagado. No anules los interruptores de seguridad.');

const flow=step('heater-flow-jets','Check the water level and jets first','Revisa primero el nivel del agua y los chorros',
 'From the deck, check that water is at the normal level, usually halfway up the skimmer opening. Top it up if low. With the pump and timer off, clear leaves from the skimmer basket and check that its flap moves freely. During the next safe pump run, watch the jets. If flow is weak or stops, leave heat off and use Update observations to check the pump first.',
 'Desde el borde, comprueba que el agua esté al nivel habitual, que suele ser la mitad de la boca del skimmer. Añade agua si está bajo. Con la bomba y el temporizador apagados, quita las hojas del cesto y mira que la compuerta se mueva libremente. En el siguiente ciclo seguro, mira los chorros. Si son débiles o se cortan, deja el calor apagado y pulsa Actualizar observaciones para revisar primero la bomba.',['normal-water-level','which-basket']);

const pressure=step('heater-filter-pressure','Read the filter gauge','Lee el manómetro del filtro',
 'The gauge shows pressure in psi. Compare it with the reading just after a filter cleaning. Use the same pump speed and pool or spa mode. If you do not have a clean reading, check your filter guide. Clean or backwash when the gauge reaches the point given in that guide. If the gauge jumps fast or passes the safe limit, stop the pump from a dry control.',
 'El manómetro muestra la presión en psi. Compárala con la lectura de justo después de limpiar el filtro. Usa la misma velocidad y el mismo modo de piscina o spa. Si no tienes una lectura con el filtro limpio, mira el manual. Limpia o haz un lavado a contracorriente cuando el manómetro llegue al punto indicado. Si la aguja sube de golpe o supera el límite seguro, apaga la bomba desde un mando seco.',['filter-reading','filter-cleaning-overview','filter-air-valve-startup']);

const pressureObserved=step('heater-pressure-observed','Note what the filter gauge showed','Anota qué marcaba el manómetro',
 'Use the last reading from when the pump ran. If you know the clean reading at the same speed, write that down too. Do not start the heater or pump just to get a reading.',
 'Usa la última lectura de cuando funcionaba la bomba. Si sabes cuánto marca con el filtro limpio a esa misma velocidad, anótalo también. No arranques el calentador ni la bomba solo para leer el manómetro.',['filter-reading']);

const speed=step('heater-pump-speed','Check the pump speed used for heating','Revisa la velocidad de la bomba al calentar',
 'If your pump has more than one speed, look for a saved heating speed or flow setting in the normal controls or setup records. The daily filter speed may be too low for heating. Check the heater guide for the flow it needs. If you cannot confirm the setting, leave heat off and save what the controller shows.',
 'Si tu bomba tiene varias velocidades, busca el ajuste de velocidad o caudal para calefacción en los mandos habituales o en los datos de tu instalación. La velocidad de filtración puede ser demasiado baja para calentar. Mira el caudal que pide el manual. Si no confirmas el ajuste, deja apagado el calentador y guarda lo que muestra el mando.');

const valves=step('heater-flow-path','Check where the water goes','Comprueba por dónde pasa el agua',
 'A bypass is a pipe that lets water go around the heater. From dry ground, check that the marked valves match the heater setup in your guide. Check the path back to the pool or spa too. Leave valves you cannot name alone. Do not bypass or adjust a safety switch.',
 'Una derivación es un tubo que permite que el agua pase por fuera del calentador. Desde suelo seco, comprueba que las válvulas marcadas estén como indica el manual. Revisa también el paso de vuelta a la piscina o el spa. Deja en su sitio las válvulas que no conozcas. No anules ni ajustes un interruptor de seguridad.',['heater-bypass','return-jet']);

const controls=step('heater-controls','Set the right mode and target','Elige el modo y la temperatura correctos',
 'Use the panel or app that runs the heater. Pick POOL or SPA for the water you want to heat. Check that heat is on and the target is above the current water temperature. Keep the target at a safe level. Leave heat off if the jets are weak or the display shows a warning.',
 'Usa el panel o la app que manda sobre el calentador. Elige POOL o SPA para el agua que quieras calentar. Comprueba que la calefacción esté activa y que el ajuste supere la temperatura actual. Mantén una temperatura segura. Deja el calor apagado si los chorros son débiles o hay un aviso en la pantalla.',['heating-controls']);

const display=step('heater-display','Write down what the display says','Anota lo que indica la pantalla',
 'Copy the exact words or letters on the screen. If you already have a photo, save it with the alert. If there is a code, note when it came on and look it up in your model’s guide. If there is no code, note whether the screen is blank, waiting, off, or showing that heat is on.',
 'Copia las palabras o letras exactas de la pantalla. Si ya tienes una foto, guárdala con el aviso. Si hay un código, anota cuándo salió y búscalo en el manual de tu modelo. Si no hay código, anota si la pantalla está en blanco o indica espera, apagado o calor en marcha.');

const power=step('heater-power','Check a blank screen','Revisa la pantalla si está apagada',
 'Gas heaters need power for the screen and start controls too. If the screen is blank, look at the breaker only from a dry spot. Leave the panel cover on. If a breaker has tripped or you see wet wires, get an electrician. Do not reset the breaker to test the heater.',
 'Los calentadores de gas también usan corriente para la pantalla y el arranque. Si la pantalla está apagada, mira el interruptor solo desde un lugar seco. Deja la tapa del cuadro puesta. Si saltó el interruptor o ves cables mojados, llama a un electricista. No lo vuelvas a activar para probar.');

const gas=step('heater-gas-supply','Check the gas supply from a safe spot','Comprueba el suministro de gas desde un lugar seguro',
 'If there is no sign of a leak, check the propane tank gauge if you can see it safely. For piped gas, ask the supplier if service is on. Note if you already heard the fan or clicks as the heater tried to start. Leave gas valves and panels alone. If you smell gas, leave at once and call for help from far away.',
 'Si no hay señales de fuga, mira el nivel del depósito de propano si puedes verlo con seguridad. Si el gas llega por tubería, pregunta al proveedor si hay servicio. Anota si ya oíste el ventilador o clics al arrancar. No toques válvulas de gas ni abras tapas. Si huele a gas, aléjate y llama desde un lugar seguro.');

const fan=step('heater-air','Look at the heat pump from the ground','Mira la bomba de calor desde el suelo',
 'Check the air space needed in your guide. With heat off, move loose leaves or objects you can reach from the ground. Do not reach through a grille or scrape ice. In a safe run, note if the fan starts and if you hear a hum. The fan can run before the heater starts to warm the water.',
 'Mira en el manual cuánto espacio libre necesita. Con la calefacción apagada, retira hojas u objetos que alcances desde el suelo. No metas la mano por la rejilla ni quites hielo. En un ciclo seguro, anota si arranca el ventilador y si oyes un zumbido. El ventilador puede girar antes de que se caliente el agua.',['heating-pauses']);

const weather=step('heater-weather','Check the weather limit for your model','Comprueba el límite de frío de tu modelo',
 'Look up the outdoor temperature limit in your exact manual. If the model is outside its range or in defrost, wait for warmer air or for defrost to finish. If ice stays on the unit or the wait goes past the limit in the guide, leave heat off and call for service.',
 'Busca el límite de temperatura exterior en el manual de tu modelo. Si está fuera del intervalo o en desescarche, espera a que suba la temperatura o termine el desescarche. Si queda hielo o la espera supera el límite del manual, deja el calor apagado y pide una revisión.',['heating-pauses']);

const solar=step('heater-solar','Read the solar control from the ground','Lee el control solar desde el suelo',
 'Look for SOLAR HEAT, COOLING, or a low heat message. When you want heat, check that the normal heating mode is on. If there is too little sun, wait until the control shows heat is ready. Do not climb to a sensor, force a valve, or disable freeze protection.',
 'Busca SOLAR HEAT, COOLING o un aviso de calor insuficiente. Si quieres calentar, comprueba que esté activo el modo normal de calefacción. Si hay poco sol, espera a que el control indique calor disponible. No subas a un sensor, fuerces válvulas ni desactives la protección contra heladas.',['heating-pauses']);

const trend=step('heater-progress','Track the water temperature','Anota cómo cambia la temperatura',
 'Once water flow and the settings are normal and the wait is over, use a pool thermometer from the deck. Note the time and starting temperature. Check the same pool or spa later in the same run. If heat stops or the water stays cold, report the result. If a warning appears, leave heat off and write down the exact code.',
 'Cuando el caudal y los ajustes sean normales y haya terminado la espera, usa un termómetro de piscina desde el borde. Anota la hora y la temperatura al empezar. Vuelve a medir la misma piscina o el mismo spa en ese ciclo. Si el equipo se para o el agua sigue fría, anota el resultado. Si aparece un aviso, deja apagado el calor y anota el código exacto.',['heating-temperature','heater-startup','heater-code-notes']);

const service=step('heater-service','Share what you saw with a heater technician','Cuenta lo que viste a un técnico de calentadores',
 'Share the brand and model, the exact code, and what the jets and filter gauge showed. Say if it stopped before the water got warm. Do not keep resetting the heater. Leave the covers, wires, gas parts, and refrigerant lines alone.',
 'Comparte la marca y el modelo, el código exacto y lo que viste en las boquillas y el manómetro. Di si se paró antes de calentar. No lo reinicies una y otra vez. No abras tapas ni toques cables, piezas de gas ni tubos de refrigerante.');

const resume=step('heater-resume','Return to this heating problem','Retoma este problema de calefacción',
 'When the water flows again and the heater is safe to use, select Update observations. On this same issue, check if the pool or spa now warms. If a flow alert remains, keep the heater off and get it checked.',
 'Cuando el agua vuelva a circular y sea seguro usar el calentador, pulsa Actualizar observaciones. En este mismo problema, comprueba si se calienta la piscina o el spa. Si sigue el aviso de caudal, deja apagado el calentador y pide una revisión.');

const compare=step('heater-thermometer','Compare the same water and units','Compara la misma agua con las mismas unidades',
 'Use a pool thermometer from the dry deck. Measure the pool or spa shown on the screen after the water has mixed. Use the same °F or °C units. Compare with the current reading on the screen, not the target. Do not use your hand to check the water.',
 'Usa un termómetro de piscina desde el borde seco. Mide la piscina o el spa de la pantalla tras mezclar el agua. Usa las mismas unidades, °F o °C. Compara con la lectura actual de la pantalla, no con el ajuste. No uses la mano para medir.',['heating-temperature']);

const schedule=step('heater-schedule','Check when heating is set to run','Revisa a qué hora debería calentar',
 'On the control that runs the heater, check the clock, the days and the saved start and stop times. Confirm heat is on for the right pool or spa. If it is a planned pause, wait for the next run. If the schedule says heat should be on, check the screen and save the message.',
 'En el mando que controla el calentador, revisa el reloj, los días y las horas de arranque y parada. Comprueba que esté activa la calefacción en la piscina o el spa correcto. Si es una pausa prevista, espera al próximo ciclo. Si debería calentar ya, mira la pantalla y guarda el mensaje.',['heating-controls']);

const watch=step('heater-observe','Watch the next normal run','Observa el próximo ciclo normal',
 'Check that the right pool or spa warms toward its target. If the problem comes back, note the time, water temperature, and any alert. Use Update observations on this issue.',
 'Comprueba que se calienta la piscina o el spa previsto hasta el ajuste. Si vuelve el problema, anota la hora, la temperatura y cualquier aviso. Pulsa Actualizar observaciones en este problema.');

const tooHot=step('heater-hot-stop','Keep everyone out and stop heating safely','Impide el baño y apaga la calefacción con seguridad',
 'Keep people and pets out of the water. If a dry, safe control is within reach, set heat to OFF. Follow the heater guide for how long the pump should run after shutdown. Keep the heater off until a technician checks why the water got too hot.',
 'Impide el baño de personas y mascotas. Si puedes llegar a un mando seco y seguro, pon la calefacción en OFF. Sigue el manual para saber cuánto debe funcionar la bomba tras apagar el calor. Deja apagado el calentador hasta que un técnico compruebe por qué se calentó tanto.');

const codeAndModel=tr(
 'Write down the exact code or message and where it appeared: the heater, a wall panel, or an app. Find the brand and model on the outside label.',
 'Anota el código o mensaje exacto y dónde salió: en el calentador, en un panel de pared o en una app. Busca la marca y el modelo en la etiqueta exterior.');

const alertReview=paragraphStep('heater-alert-meaning','Check what the alert means','Comprueba qué significa el aviso',[
 codeAndModel,
 tr('Look up the code in the guide for your exact model. The same code can have more than one cause. Keep heat off while you check. Report what the guide says to open the matching checks. If you cannot find the code, the maker can help match it to the model.',
    'Busca el código en el manual de tu modelo. Un mismo código puede tener varias causas. Deja apagada la calefacción mientras revisas. Indica qué dice el manual para ver los pasos adecuados. Si no encuentras el código, el fabricante puede ayudarte a identificarlo.'),
],['heating-types','equipment-model','heater-code-notes']);

const flowAlertMeaning=paragraphStep('heater-alert-meaning','Check what the alert means','Comprueba qué significa el aviso',[
 codeAndModel,
 tr('Look up the code in the guide for your exact model. **Follow steps 2 through 5 only if the guide says the alert is for low water flow or pressure.** Keep the heat off during those checks. Follow the heater’s cool-down steps before turning the pump off.',
    'Busca el código en el manual de tu modelo. **Sigue los pasos 2 a 5 solo si el manual indica que el aviso es por caudal o presión del agua bajos.** Deja la calefacción apagada durante esas revisiones. Sigue los pasos de enfriamiento del calentador antes de apagar la bomba.'),
 tr('If the code points to another problem, select Update observations and choose the correct alert. If you cannot find the code, leave heat off. The maker can help match it to your model.',
    'Si el código indica otro problema, pulsa Actualizar observaciones y elige el aviso correcto. Si no encuentras el código, deja apagado el calor. El fabricante puede ayudarte a identificarlo.'),
],['heating-types']);

const flowAlertBaskets=paragraphStep('heater-flow-jets','Check the water level and empty both baskets','Revisa el nivel del agua y vacía ambos cestos',[
 tr('From the deck, check the water level. If it is low, fill the pool to its usual level, often halfway up the skimmer opening. With the pump off and its timer paused, empty the skimmer basket. Check that the small flap at the opening moves freely.',
    'Desde el borde, mira el nivel del agua. Si está bajo, llena la piscina hasta su nivel habitual, a menudo a mitad de la boca del skimmer. Con la bomba apagada y el temporizador en pausa, vacía el cesto del skimmer. Comprueba que la compuerta de la boca se mueva libremente.'),
 tr('Before checking the basket under the pump lid, cut pump power at the breaker. Let the equipment cool. Follow the pump and filter guides to release pressure. Open the pump lid only when all pressure is gone and a working gauge reads **0 psi**. Empty the basket and put the basket and lid back as the guide shows. If you cannot release the pressure safely, keep the lid closed and leave the pump off.',
    'Antes de revisar el cesto bajo la tapa de la bomba, corta la corriente en el cuadro eléctrico. Deja enfriar el equipo. Sigue los manuales de la bomba y del filtro para liberar la presión. Abre la tapa solo cuando no quede presión y el manómetro funcione bien y marque **0 psi**. Vacía el cesto y vuelve a colocar el cesto y la tapa como indica el manual. Si no puedes liberar la presión con seguridad, deja la tapa cerrada y la bomba apagada.'),
],['which-basket']);

const flowAlertPressure=paragraphStep('heater-filter-pressure','Check the filter pressure','Revisa la presión del filtro',[
 tr('With the heat off, follow the pump and filter guides for a safe restart. Read the gauge while the pump runs. Compare it with your reading just after cleaning the filter. Use the same pump speed and the same **Pool** or **Spa** mode for both readings. Clean or backwash when the gauge reaches the cleaning point in your filter guide.',
    'Con el calor apagado, sigue los manuales de la bomba y del filtro para un arranque seguro. Lee el manómetro con la bomba en marcha. Compara con la lectura que anotaste justo después de limpiar el filtro. Usa la misma velocidad y el mismo modo **Piscina** o **Spa** en ambas lecturas. Limpia o haz un lavado a contracorriente cuando el manómetro llegue al punto de limpieza del manual.'),
 tr('If the jets stop, or the gauge jumps fast or goes over the safe limit, turn the pump off from a dry control. Use **Update observations** to check the pump or filter before restarting.',
    'Si se cortan los chorros, o si el manómetro sube de golpe o supera el límite seguro, apaga la bomba desde un mando seco. Pulsa **Actualizar observaciones** para revisar la bomba o el filtro antes de volver a arrancar.'),
],['filter-reading','filter-cleaning-overview','filter-air-valve-startup']);

const flowAlertPath=paragraphStep('heater-flow-path','Check the pump speed and where the water goes','Revisa la velocidad de la bomba y por dónde va el agua',[
 tr('If your pump has more than one speed, use the heating speed set for your pool. The daily filter speed may be too low for heating.',
    'Si tu bomba tiene más de una velocidad, usa la que se fijó para calentar la piscina. La velocidad habitual del filtro puede ser demasiado baja para calentar.'),
 tr('Check that the valves match the settings in your installer’s notes. In **Spa** mode, the pump should draw water from the spa and send it back there. Leave valves you are unsure about in place and check the setup guide.',
    'Comprueba que las válvulas estén como indican las notas de tu instalador. En modo **Spa**, la bomba debe sacar agua del spa y devolverla allí. Si tienes dudas sobre una válvula, déjala en su sitio y consulta el manual de la instalación.'),
],['heater-bypass']);

const flowAlertVerify=paragraphStep('heater-flow-recheck','Try the heater and verify the fix','Prueba el calentador y comprueba si se resolvió',[
 tr('Once water flows steadily and the valves are set for heating, turn on heat from the usual control. Wait for the startup time in the heater guide. If the owner’s guide calls for a reset for this code, follow those steps once.',
    'Cuando el agua circule de forma constante y las válvulas estén en su ajuste de calefacción, enciende el calor con el mando habitual. Espera el tiempo de arranque del manual. Si el manual del usuario pide reiniciar para ese código, sigue esos pasos una sola vez.'),
],[],[
 tr('**The alert clears and heat works.** Open **Verification** and mark the issue fixed.',
    '**El aviso se quita y el agua se calienta.** Abre **Verificación** y marca el problema como resuelto.'),
 tr('**Flow is still weak.** Leave heat off and use **Update observations** to check circulation.',
    '**El caudal sigue débil.** Deja el calor apagado y pulsa **Actualizar observaciones** para revisar la circulación.'),
 tr('**Flow looks normal, but the alert stays on or returns.** Turn heat off. Give a qualified heater technician the model, exact code, pump speed, and whether it happens in **Pool** or **Spa** mode. They can check the flow through the heater and the switch. **Never bypass the flow or pressure switch.**',
    '**El caudal parece normal, pero el aviso sigue o vuelve.** Apaga el calor. Dile a un técnico cualificado el modelo, el código exacto, la velocidad de la bomba y si pasa en modo **Piscina** o **Spa**. Puede medir el caudal por el calentador y revisar el interruptor. **Nunca anules el interruptor de caudal o de presión.**'),
]);

const circulation=[flow,pressure,speed,valves];
const heatSetup=[...circulation,controls];
const heaterDetails=[manual,display,power];
const typeChecks=type=>({gas:[gas],heatpump:[fan,weather],solar:[solar]})[type]??[];

const afterPause=step('heater-after-pause','Check whether heat comes back after the wait','Comprueba si vuelve el calor tras la espera',
 'When the display says the wait is over, check that the right pool or spa starts to warm. If heating still fails, use Update observations to show what the unit says now. Keep heat off and get help if a safety warning appears or the wait goes past the time in the guide.',
 'Cuando la pantalla indique que la espera terminó, comprueba que se caliente la piscina o el spa elegido. Si sigue sin calentar, pulsa Actualizar observaciones e indica lo que dice ahora la pantalla. Deja apagado el calor y pide ayuda si sale un aviso de seguridad o se supera la espera del manual.',['heating-pauses']);

const lastRun=step('heater-last-run','Note what changed when heat stopped','Anota qué cambió cuando se paró el calor',
 'Use what you already saw. Did the jets slow down or did the pump turn off? Write down the mode, the target and the water temperature at the time. Leave heat off if the heater keeps stopping below the target.',
 'Usa lo que ya observaste. ¿Se debilitaron los chorros o se apagó la bomba? Anota el modo, el ajuste y la temperatura del agua en ese momento. Deja apagado el calor si el calentador se para repetidamente antes de llegar al ajuste.');

export function heatingTreatment(id,d){
 const type=typeChecks(d.htType);
 switch(id){
 case 'heater-gas-danger':return [
  step('heater-gas-away','Leave and call from a safe place','Aléjate y llama desde un lugar seguro',
   'Get everyone away from the heater and into fresh air. Do not try to light it or shut off a gas valve near the leak. Leave switches and phones alone until you are far away. Call emergency services and the gas supplier from safety. Stay away until they say it is safe.',
   'Aleja a todos del calentador y sal al aire libre. No intentes encenderlo ni cerrar una válvula cerca de la fuga. No uses interruptores ni el teléfono hasta estar lejos. Llama a emergencias y al proveedor de gas desde un lugar seguro. No vuelvas hasta que te digan que es seguro.'),
 ];
 case 'heater-too-hot':return [tooHot,display,service];
 case 'heater-roof-leak':return [
  step('heater-roof-service','Stay clear and get the solar leak checked','Mantente lejos y pide revisar la fuga solar',
   'Keep everyone away from falling water and wet wiring. Stay on the ground. Leave valves alone unless a safe shutoff is clearly set out in your guide. Get a solar pool technician to check the leak and keep freeze protection in place.',
   'Aleja a todos del agua que cae y de los cables mojados. Quédate en el suelo. Deja las válvulas como están salvo que el manual explique un cierre seguro. Pide a un técnico de piscinas solares que revise la fuga y mantenga la protección contra heladas.'),
 ];
 case 'heater-safe-access':return [
  step('heater-access','Leave the equipment alone','Deja el equipo como está',
   'Stay on dry ground. Keep the covers closed and stay away from hot or wet parts. If you cannot see the heater safely, leave it alone and ask a pool technician to check it.',
   'Quédate en suelo seco. Deja las tapas cerradas y no te acerques a piezas calientes o mojadas. Si no puedes ver el calentador con seguridad, déjalo como está y pide que lo revise un técnico.'),
 ];
 case 'heater-normal':return [watch];
 case 'heater-display-status':return [manual,controls,display,trend];
 case 'heater-alert-unconfirmed':return [alertReview];
 case 'heater-flow-alert':return [flowAlertMeaning,flowAlertBaskets,flowAlertPressure,flowAlertPath,flowAlertVerify];
 case 'heater-flow-service':return [
  pause,step('heater-flow-service','Have the heater flow checked','Pide que revisen el caudal del calentador',
   'Share the exact code, heater model, pump speed, and Pool or Spa mode with a heater technician. They can measure the water going through the heater and test the switch. Keep heat off until the cause is fixed. Never bypass the flow or pressure switch.',
   'Comparte el código exacto, el modelo, la velocidad de la bomba y el modo Piscina o Spa con un técnico de calentadores. Puede medir el paso de agua por el calentador y probar el interruptor. Deja el calor apagado hasta corregir el fallo. Nunca anules el interruptor de caudal o presión.',['heater-code-notes','heater-bypass']),
 ];
 case 'heater-control-owner':return [flow,pressure,manual,
  step('heater-controller','Find the control in charge','Busca el mando que dirige la calefacción',
   'Compare the Pool or Spa mode and target in the app and on the heater panel. Look for Remote, External, or a similar status in the system guide. If you still cannot tell which control sets the temperature, leave the settings as they are and save what each screen shows. Do not enter service menus.',
   'Compara el modo Piscina o Spa y la temperatura deseada en la app y en el panel. Busca Remoto, Externo o un estado parecido en el manual. Si sigues sin saber qué mando fija la temperatura, deja los ajustes como están y guarda lo que indica cada pantalla. No entres en menús de servicio.',['heating-controls']),
  controls,display,trend,
 ];
 case 'heater-alert-review':{
  if(d.htAlert==='safety')return [pause,alertReview,pressureObserved,service];
  if(d.htAlert==='ignition')return [pause,alertReview,...(d.htType==='gas'?[gas]:[]),service];
  if(d.htAlert==='sensor')return [pause,alertReview,compare,service];
  return [pause,alertReview,power,service];
 }
 case 'heater-performance-review':return [
  pause,lastRun,...heatSetup,manual,display,...type,trend,
 ];
 case 'heater-performance-service':return [pause,lastRun,pressureObserved,manual,display,service];
 case 'heater-stopped-at-target':return [compare,watch];
 case 'heater-mode-check':{
  const settings=d.htMode==='correct'?[pause]:[controls];
  const path=d.htConnected==='separate'
   ?tr('Check which heater the panel or app calls for. Compare the display on each unit.','Mira qué calentador activa el panel o la app. Compara la pantalla de cada equipo.')
   :d.htConnected==='shared'
    ?tr('Compare the labels on the pool and spa valves with the drawing in your guide. Leave the valves in place.','Compara las etiquetas de las válvulas de la piscina y el spa con el dibujo del manual. Deja las válvulas en su sitio.')
    :tr('Use the setup guide to see if the pool and spa share a heater. Trace the marked water path from dry ground.','Usa el manual para ver si la piscina y el spa comparten calentador. Sigue el paso de agua marcado desde suelo seco.');
  const checkMode=step('heater-mode','Check where the heat is going','Comprueba a dónde va el calor',
   path.en+' Do not use FILL, DRAIN, or service modes as a test.',
   path['es-ES']+' No uses FILL, DRAIN ni modos de servicio para probar.',['heating-controls','heater-bypass']);
  const ifWrong=step('heater-mode-next','Stop heat if it goes to the wrong place','Apaga la calefacción si calienta la zona equivocada',
   'Use a pool thermometer to check both bodies of water. Compare readings you took before and during the same normal run, if available. If the mode is right but the wrong water warms, keep heat off. The installer can check the valve or control that sends water to the wrong place. Share both temperatures and the mode you used.',
   'Mide la piscina y el spa con un termómetro de piscina. Si tienes lecturas de antes y durante el mismo ciclo, compáralas. Si el modo es correcto pero se calienta la otra zona, deja apagada la calefacción. El instalador puede revisar la válvula o el mando que envía el agua al lugar equivocado. Comparte ambas temperaturas y el modo elegido.',['pool-spa-water-path','heating-temperature']);
  return [...settings,manual,checkMode,...(d.htMode==='correct'?[]:[flow,watch]),ifWrong];
 }
 case 'heater-temperature-check':{
  if(d.htTemperature==='differentOnce')return [manual,compare,step('heater-temperature-repeat','Repeat the pair of readings','Repite las dos mediciones',
   'Take both readings again after the water has mixed. Use the same pool or spa and the same units. Record both pairs. Leave heat off if the readings still differ. If the water is too hot or heat will not stop, keep everyone out.',
   'Vuelve a medir las dos temperaturas tras mezclar el agua. Usa la misma piscina o spa y las mismas unidades. Guarda ambas parejas de lecturas. Deja el calor apagado si siguen sin coincidir. Si el agua está muy caliente o la calefacción no se para, impide el baño.')];
  if(d.htTemperature==='different')return [manual,compare,step('heater-temperature-next','Pause heat if the two readings disagree','Pausa el calor si las lecturas no coinciden',
   'If both readings are for the same mixed water and still differ, leave heat off. Have a technician check the sensor and control. Do not change a sensor offset or raise the target to make the readings match.',
   'Si ambas lecturas son de la misma agua mezclada y siguen siendo distintas, deja la calefacción apagada. Pide a un técnico revisar el sensor y el mando. No cambies la corrección del sensor ni subas el ajuste para igualarlas.')];
  if(d.htState==='target'&&d.htTemperature==='same')return [manual,compare,watch];
  if(d.htTemperature==='same')return [manual,compare,...heatSetup,display,...type,trend];
  return [manual,compare,step('heater-temperature-next','Use the two readings to choose the next check','Usa las dos lecturas para elegir la siguiente revisión',
   'If the readings disagree, leave heat off. Once you have both readings, use Update observations to tell us what you saw and get the next steps.',
   'Si las lecturas no coinciden, deja apagado el calor. Cuando tengas ambas, pulsa Actualizar observaciones, indica lo que viste y sigue los próximos pasos.')];
 }
 case 'heater-schedule':return d.htSchedule==='normal'
  ?[schedule,afterPause]
  :[...circulation,schedule,controls,...heaterDetails,...type,trend];
 case 'heater-waiting':return [
  step('heater-delay','Wait for the time in the guide','Espera el tiempo que indica el manual',
   'Check the exact manual for the wait shown on the screen. Some heaters wait after a stop or while frost melts. Let the wait finish. Do not switch power off and on to rush it. If it lasts too long or an alert starts, save the display message.',
   'Mira en el manual de tu modelo cuánto dura la espera de la pantalla. Algunos calentadores esperan tras parar o mientras quitan la escarcha. Deja que termine. No cortes y restablezcas la corriente para acelerarla. Si dura demasiado o sale un aviso, guárdalo.',['heating-pauses']),
  display,afterPause,
 ];
 case 'heater-state-check':return [...heatSetup,...heaterDetails,...type,trend];
 case 'heater-air-check':return d.htAir==='weatherLimit'
  ?[weather,afterPause]
  :[...heatSetup,...heaterDetails,fan,weather,trend];
 case 'heater-solar-availability':
  if(d.htSolar==='unavailable')return [solar,afterPause];
  return [...circulation,solar,controls,manual,display,trend];
 case 'heater-progress-check':return [...heatSetup,...heaterDetails,...type,trend];
 default:return [];
 }
}

export function heaterEquipmentTreatment(a){
 const urgent=a.safety||a.id==='pump-prime';
 const steps=a.plan
  .filter(item=>!['resume-primary','heater-resume','heater-safe-off','readings','verify'].includes(item.key));
 if(a.safety){
  if(a.id==='pump-electrical-trip'||a.id==='pump-check'||a.id==='filter-damage-stop')return steps;
  return [...steps,manual];
 }
 const extra=['flow-check','equipment-speed-check','filter-pressure-low','filter-return-restriction'].includes(a.id)?[speed,valves]:[];
 const first=urgent&&steps.length?[steps.shift(),pause]:[pause];
 return [...first,...steps,...extra,resume];
}

export function heaterLeakTreatment(d,assessment){
 if(assessment.safety)return assessment.plan;
 if(d.htWaterLoss==='dropping')return [
  pause,
  step('heater-leak-mark','Record how fast the pool drops','Anota cuánto baja el nivel',
   'From the deck, note the water level and time. If the level drops fast or water reaches wires, keep away and get help right away. Use the checks below to see where any new water appears.',
   'Desde el borde, anota el nivel y la hora. Si baja rápido o el agua llega a cables, aléjate y pide ayuda de inmediato. Sigue los pasos de abajo para ver dónde aparece agua nueva.',['drip-notes']),
  ...assessment.plan,
 ];
 return assessment.plan;
}
