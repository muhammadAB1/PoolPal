// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const item=(en,es)=>[en,es];
const entry=(key,match,items,options={})=>({key,match,items,...options});

export const accessRewrites=[
  entry('cleaner-manual',/^Save the brand, model, and exact message/, [
    item('Read the label on the outside. Save the brand, model, and exact message.','Lee la etiqueta exterior. Guarda la marca, el modelo y el mensaje exacto.'),
    item('Use only the owner checks in the guide for that model.','Haz solo las comprobaciones para el usuario que indica la guía de ese modelo.'),
  ],{cards:['cleaner-types','cleaner-model-label']}),
  entry('cleaner-stop',/^Turn the robot off and disconnect/, [
    item('Turn the robot off. From a dry, safe spot, disconnect its power unit or charger as the guide directs.','Apaga el robot. Desde un lugar seco y seguro, desconecta la fuente o el cargador según la guía.'),
    item('Take it out with the handle or tool the guide lists.','Sácalo con el asa o el útil indicado en la guía.'),
  ],{ordered:true,after:item('Never lift it by the cable or run it out of the water to test it.','Nunca lo levantes por el cable ni lo pongas en marcha fuera del agua para probarlo.')}),
  entry('cleaner-stop',/^Turn off the main pump, any booster pump/, [
    item('Turn off the main pump, any booster pump, and their timers.','Apaga la bomba principal, la de refuerzo si existe y sus temporizadores.'),
    item('Follow the guide to let out the pressure before you handle the cleaner or hose.','Sigue la guía para liberar la presión antes de tocar el limpiafondos o la manguera.'),
  ],{ordered:true,after:item('Keep hands away from suction openings. Leave safety fittings in place.','No acerques las manos a las tomas de aspiración. Deja las piezas de seguridad en su sitio.')}),
  entry('cleaner-collect',/^With the main pump and any booster off/, [
    item('Follow the guide to empty and rinse the bag and any screen you can take out.','Sigue la guía para vaciar y enjuagar la bolsa y las mallas que puedas retirar.'),
    item('Check for tears. Use the bag listed for your model and the kind of dirt. Fit it back in place.','Comprueba si hay roturas. Usa la bolsa indicada para el modelo y el tipo de suciedad. Vuelve a colocarla bien.'),
  ],{ordered:true,intro:item('Turn off the main and booster pumps. Follow the guide to let out the pressure first.','Apaga la bomba principal y la de refuerzo. Sigue la guía para liberar primero la presión.'),cards:['cleaner-collector']}),
  entry('cleaner-collect',/^With the robot off and disconnected/, [
    item('Turn off the robot. Disconnect it from power or its charger.','Apaga el robot. Desconéctalo de la red o del cargador.'),
    item('Follow the guide to remove, empty, and rinse the basket or filter panels.','Sigue la guía para retirar, vaciar y enjuagar el cesto o los paneles del filtro.'),
    item('Check for damage. Fit each part back in place.','Comprueba si hay daños. Vuelve a colocar bien cada pieza.'),
  ],{ordered:true,after:item('Leave the sealed motor and battery cases closed.','Deja cerradas las carcasas selladas del motor y la batería.'),cards:['cleaner-collector']}),
  entry('cleaner-booster',/^Check your cleaner and booster manuals/, [
    item('Check the cleaner and booster pump guides for the correct run times.','Consulta los horarios de funcionamiento en las guías del limpiafondos y la bomba de refuerzo.'),
    item('Run a required booster only while the main filter pump supplies it with water.','Usa la bomba de refuerzo, si hace falta, solo mientras la bomba principal le suministre agua.'),
    item('Leave the pump off if it is noisy, hot, or keeps stopping. Get help if the fault remains.','Deja apagada la bomba si hace ruido, se calienta o se para a menudo. Pide ayuda si el fallo sigue.'),
  ],{after:item('Leave the wiring and safety controls alone.','No toques el cableado ni anules los mandos de seguridad.'),cards:['cleaner-booster','cleaner-pool-flow']}),
  entry('cleaner-power',/^Use only the approved charger/, [
    item('Use only the charger listed for your model. Charge in the dry spot and conditions in the guide.','Usa solo el cargador indicado para tu modelo. Carga en el lugar seco y con las condiciones que indica la guía.'),
    item('Check the charge and the normal cleaning mode.','Comprueba la carga y el modo normal de limpieza.'),
    item('If it still will not start, save the exact message and call the maker.','Si sigue sin arrancar, guarda el mensaje exacto y llama al fabricante.'),
  ],{title:item('Check a cordless robot','Revisa un robot sin cable'),after:item('Leave the battery closed. Have the maker handle any replacement.','No abras ni cambies la batería. Pide al fabricante que se encargue de sustituirla.'),cards:['cleaner-types']}),
  entry('cleaner-power',/^Check (?:normal schedule and start settings from a dry control|the schedule and start settings)/, [
    item('Check the schedule and start settings.','Revisa el horario y los ajustes de arranque.'),
    item('Keep the power unit where the guide says it is safe.','Deja la fuente de alimentación en el lugar seguro que indica la guía.'),
    item('If it still will not start, give the maker the exact message.','Si sigue sin arrancar, da el mensaje exacto al fabricante.'),
  ],{title:item('Check a robot with a cable','Revisa un robot con cable'),after:item('Skip extension cords. Never bypass an alert or keep resetting a safety switch.','No uses alargadores, no anules avisos ni restablezcas varias veces un interruptor de seguridad.'),cards:['cleaner-types']}),
  entry('cleaner-source',/^During (?:normal, safe use|a normal cycle), note whether dirt/, [
    item('Does the dirt leave the cleaner?','¿Sale la suciedad del limpiafondos?'),
    item('Does it blow from a pool jet?','¿Sale por una boquilla de la piscina?'),
    item('Does it stay on the floor?','¿Se queda en el fondo?'),
  ],{intro:item('Watch where the dirt comes from during a normal cycle.','Fíjate de dónde viene la suciedad durante un ciclo normal.'),after:item('Update this issue with what you saw.','Actualiza este caso con lo que has visto.'),cards:['cleaner-dirt-source','cleaner-collector']}),
  entry('cleaner-surface',/^Keep the cleaner off that area/, [
    item('Ask what needs repair and whether your cleaner is safe for that finish.','Pregunta qué hay que reparar y si el limpiafondos es adecuado para ese acabado.'),
    item('Leave the area as it is. Do not scrape it, patch it under water, or force the cleaner past it.','Deja la zona como está. No la rasques, no la repares bajo el agua y no fuerces el paso del limpiafondos.'),
  ],{intro:item('Keep the cleaner away until the surface has been checked.','No uses el limpiafondos en esa zona hasta que revisen la superficie.'),cards:['cleaner-stick-point','surface-repair']}),
  entry('cleaner-obstacle',/^From the dry deck, remove a reachable loose toy/, [
    item('Note where it catches, such as a step, ladder, or fitting.','Anota dónde se atasca, por ejemplo en un escalón, una escalera o un accesorio.'),
    item('From the dry deck, remove a loose toy only if you can reach it safely.','Retira un juguete suelto solo si puedes alcanzarlo con seguridad desde el borde seco.'),
    item('If it catches on a fixed part, ask the maker for a fix approved for your model.','Si se atasca en una pieza fija, pide al fabricante una solución aprobada para tu modelo.'),
  ],{after:item('Leave ladders, drain covers, and suction fittings in place. Never change a drain cover.','Deja en su sitio las escaleras, las tapas de desagüe y las tomas de aspiración. Nunca modifiques una tapa de desagüe.'),cards:['cleaner-stick-point','cleaner-coverage']}),
  entry('cleaner-cycle',/^Use the correct cleaning mode and full cycle/, [
    item('Choose the cleaning mode listed in your guide.','Elige el modo de limpieza que indica tu guía.'),
    item('Let the full cycle finish. Do not run it longer than the guide allows.','Deja que termine el ciclo completo. No lo alargues más de lo que permite la guía.'),
    item('Check only the areas listed for your model. Note any area it still misses.','Revisa solo las zonas indicadas para tu modelo. Anota si deja alguna sin limpiar.'),
  ],{ordered:true,after:item('Update this issue if it still misses areas it should clean.','Actualiza este caso si sigue dejando sin limpiar zonas que sí debería limpiar.'),cards:['cleaner-coverage']}),
  entry('cleaner-layout',/^Inspect only after shutdown/, [
    item('For a cable, check how much to use and how to put it away.','Si tiene cable, comprueba cuánto debes usar y cómo guardarlo.'),
    item('For a hose, check the length, floats, and storage for your model.','Si tiene manguera, comprueba la longitud, los flotadores y cómo guardarla según tu modelo.'),
    item('If a hose is damaged or it keeps tangling, ask about the right part or service.','Si la manguera está dañada o sigue enredándose, pregunta por el repuesto o servicio adecuado.'),
  ],{intro:item('Turn it off first. Use the guide for your exact model.','Apágalo antes de revisar. Usa la guía de tu modelo exacto.'),after:item('Do not cut a cable, stretch a hose, remove safety parts, or move valves you do not know.','No cortes un cable, no estires una manguera, no retires piezas de seguridad ni muevas válvulas que no conozcas.'),cards:['cleaner-layout','cleaner-types']}),
  entry('cleaner-suction',/^With the pump off, empty an accessible leaf catcher/, [
    item('Turn off the pump. Empty the leaf catcher if it is easy to reach and the guide allows it.','Apaga la bomba. Vacía el recogedor de hojas si lo alcanzas con facilidad y la guía lo permite.'),
    item('Check the hose and its joints as the guide directs.','Revisa la manguera y sus uniones como indica la guía.'),
    item('Use only the flow check for your exact model. If it still fails, get it checked.','Usa solo la prueba de caudal de tu modelo exacto. Si sigue fallando, pide que lo revisen.'),
  ],{ordered:true,after:item('Never check suction with a hand, open a suction fitting, or guess a valve setting.','Nunca compruebes la aspiración con la mano, abras una toma de aspiración ni muevas al azar una válvula.'),cards:['cleaner-collector','cleaner-pool-flow','filter-reading']}),
  entry('cleaner-recheck',/^Use the manual’s setup and allowed full cycle/, [
    item('Set it up as the guide says. Let the full allowed cycle finish.','Prepáralo como indica la guía. Deja que termine todo el ciclo permitido.'),
    item('Look for dirt escaping, areas still missed, or poor movement.','Mira si suelta suciedad, deja zonas sin limpiar o se mueve mal.'),
    item('If the problem stays, tell the maker the model and what you saw.','Si sigue el problema, di al fabricante el modelo y lo que has visto.'),
  ],{ordered:true,intro:item('Keep it off if the dirt catcher is missing or damaged. Leave sealed parts closed.','No lo pongas en marcha si falta el recogedor o está dañado. No abras las piezas selladas.'),cards:['cleaner-coverage','cleaner-dirt-source']}),
  entry('control-manual',/^Take photos of the brand and model labels/, [
    item('Take pictures of the outside brand and model labels.','Haz fotos de las etiquetas exteriores de marca y modelo.'),
    item('Capture the display and any error message.','Fotografía la pantalla y cualquier mensaje de error.'),
    item('Write down the app name and what stopped working.','Anota el nombre de la app y qué dejó de funcionar.'),
  ],{cards:['control-connection']}),
  entry('control-work',/^The work was reported complete/, [
    item('Use the exact guide to return to normal owner mode.','Usa la guía exacta para volver al modo normal de usuario.'),
    item('Check that no timer or manual command is still in effect.','Comprueba que no siga activo ningún temporizador ni orden manual.'),
    item('Leave the safety and installer settings as they are.','Deja como están los ajustes de seguridad y del instalador.'),
  ],{intro:item('First confirm the work is complete and nobody is working on the equipment.','Confirma primero que el trabajo ha terminado y que nadie sigue trabajando en el equipo.'),cards:['control-modes']}),
  entry('control-work',/^Do not restore automatic mode or send remote commands/, [
    item('Leave the current mode in place and send no remote commands while anyone may be working.','Mantén el modo actual y no envíes órdenes a distancia si aún puede haber alguien trabajando.'),
    item('Ask the person doing the work to say when normal use is safe.','Pide a quien hace el trabajo que confirme cuándo es seguro volver al uso normal.'),
  ],{cards:['control-modes']}),
  entry('control-local',/^(?:When safe access is confirmed, note|Record) the mode/, [
    item('Record the mode and exact message from the display.','Anota el modo y el mensaje exacto de la pantalla.'),
    item('Add what you saw to this issue.','Añade lo que viste a este caso.'),
  ],{title:item('Read the local display','Lee la pantalla del equipo'),cards:['control-connection']}),
  entry('control-account',/^Check the pool and device name in the official app/, [
    item('In the official app, check the pool name and device name.','En la app oficial, comprueba el nombre de la piscina y del equipo.'),
    item('If you need access, ask the account owner or the maker.','Si necesitas acceso, pídelo al titular de la cuenta o al fabricante.'),
  ],{after:item('Keep the existing pool setup. Do not make a copy or share passwords here.','Conserva la piscina configurada. No hagas una copia ni compartas contraseñas aquí.'),cards:['control-connection']}),
  entry('control-connect',/^Check the home internet first/, [
    item('Check whether the internet at home is working.','Comprueba si funciona internet en casa.'),
    item('Follow the usual help steps from the internet provider.','Sigue los pasos de ayuda habituales del proveedor de internet.'),
  ],{after:item('Keep the router and pool settings in place. Keep Wi-Fi protection on.','Conserva los ajustes del router y la piscina. Mantén activa la protección de la red wifi.'),cards:['control-connection']}),
  entry('control-connect',/^Follow the exact controller’s official connection guide/, [
    item('Use the official connection guide for your controller model.','Usa la guía oficial de conexión de tu modelo de controlador.'),
    item('If your Wi-Fi name or password changed, you may need to enter it in the maker’s app.','Si ha cambiado el nombre o la contraseña de la red wifi, quizá tengas que indicarlo en la app del fabricante.'),
  ],{after:item('Keep passwords out of Pool Tonic. Do not reset the whole pool system.','No introduzcas contraseñas en Pool Tonic. No restablezcas todo el sistema de la piscina.'),cards:['control-connection']}),
  entry('control-connect',/^Use the maker’s current official app/, [
    item('Use the maker’s current app and the account move guide for your model.','Usa la app oficial actual y la guía de cambio de cuenta para tu modelo.'),
    item('Keep your current pool setup. Ask support before you delete it, link it again, or update the controller.','Conserva la instalación actual. Consulta con soporte antes de borrarla, volver a vincularla o actualizar el controlador.'),
  ],{cards:['control-connection']}),
  entry('control-connect',/^Compare the local display, home internet/, [
    item('Check the local display and the internet at home.','Comprueba la pantalla local y la conexión a internet en casa.'),
    item('Check what the official app shows.','Mira qué indica la app oficial.'),
    item('If you still cannot tell where it failed, give the model and exact message to the maker.','Si aún no sabes dónde falla, da al fabricante el modelo y el mensaje exacto.'),
  ],{after:item('Leave the wiring alone.','No toques el cableado.'),cards:['control-connection']}),
  entry('control-check-app',/^Once connected, confirm the right pool/, [
    item('Check the pool name, the current state, and the next start time.','Comprueba el nombre de la piscina, el estado actual y la hora del próximo arranque.'),
    item('Compare the app with the local control. Its ON label may be out of date.','Compara la app con el mando local. La indicación ON puede estar desactualizada.'),
    item('If the equipment itself fails, update this issue.','Si falla el equipo, actualiza este caso.'),
  ],{intro:item('After it connects, check both the app and the local control.','Cuando vuelva a conectarse, comprueba la app y el mando local.'),cards:['control-connection']}),
  entry('control-clock',/^Compare its clock with local time/, [
    item('Compare the day and time with a local clock. Check AM/PM and the time zone if shown.','Compara el día y la hora con un reloj local. Comprueba AM/PM y la zona horaria si aparecen.'),
    item('If it shows the wrong time, use the owner guide to set it.','Si marca una hora incorrecta, usa la guía del usuario para ajustarla.'),
  ],{after:item('Leave timer boxes closed and exposed electrical parts alone.','No abras la caja del temporizador ni toques piezas eléctricas expuestas.'),cards:['control-schedule','control-modes']}),
  entry('control-next-run',/^Confirm the correct equipment, enabled days/, [
    item('Confirm the right equipment and days the schedule is on.','Comprueba qué equipo controla el horario y qué días está activo.'),
    item('Check the start and stop times. Watch the next normal run if safe.','Comprueba las horas de inicio y parada. Observa el próximo ciclo normal si es seguro.'),
  ],{after:item('Check the saved settings after a power cut before you consider replacing a part.','Comprueba los ajustes guardados tras un corte de luz antes de plantearte cambiar una pieza.'),cards:['control-schedule']}),
  entry('control-schedule',/^Follow the owner manual to review enabled days/, [
    item('Check the right pool or feature and the days it should run.','Comprueba la piscina o función correcta y los días en que debe funcionar.'),
    item('Check the start and stop times, including AM and PM.','Comprueba las horas de inicio y parada, incluido AM y PM.'),
    item('If two schedules overlap or a timer is active, look up which one takes priority. Use the exact guide.','Si coinciden dos horarios o hay un temporizador activo, consulta cuál tiene prioridad en la guía de tu modelo.'),
  ],{after:item('Keep safety settings in place. Work with the saved schedule instead of making a copy.','Conserva los ajustes de seguridad. Revisa el horario guardado en vez de crear una copia.'),cards:['control-schedule','control-modes']}),
  entry('control-schedule',/^Save the exact equipment name, missed time/, [
    item('Write down the equipment name, the time it missed, and what the local display showed.','Anota el nombre del equipo, la hora en que no se activó y qué indicaba la pantalla local.'),
    item('If it happens again, show the record to the installer or maker.','Si se repite, enseña esos datos al instalador o al fabricante.'),
  ],{after:item('Leave the relays and wiring alone. Do not reset to factory settings.','No fuerces los relés ni toques el cableado. No restaures los ajustes de fábrica.'),cards:['control-schedule']}),
  entry('control-protect',/^Use the manual to confirm what the message means/, [
    item('Find the exact message in the guide for your model.','Busca el mensaje exacto en la guía de tu modelo.'),
    item('Leave freeze protection and safety waits in place. Do not force a pump or valve to run.','Deja activa la protección contra heladas y respeta las esperas de seguridad. No fuerces una bomba o una válvula.'),
    item('If the message does not fit what you see, ask the installer.','Si el mensaje no encaja con lo que ves, pregunta al instalador.'),
  ],{cards:['control-modes']}),
  entry('light-control',/^Use the owner manual to review the intended light/, [
    item('From a dry spot, note if one light or the whole group is off.','Desde un lugar seco, anota si está apagada una luz o todo el grupo.'),
    item('Use the guide to check the light, group, and schedule you meant to use.','Usa la guía para comprobar la luz, el grupo y el horario que querías usar.'),
    item('Stop and get help if it stays dark during normal use or a breaker trips.','Para y pide una revisión si sigue apagada durante el uso normal o salta un interruptor.'),
  ],{intro:item('Keep everyone out while you check the light settings.','Mantén a todos fuera del agua mientras revisas los ajustes de las luces.'),cards:['light-controls']}),
  entry('light-water',/^Do not turn on an exposed underwater light/, [
    item('Use the guide for the exact light to check how much water must cover it.','Consulta en la guía de esa luz cuánta agua debe cubrirla.'),
    item('Check why the pool level dropped. Keep the water in the pool during a light repair.','Revisa por qué ha bajado el nivel. No bajes el nivel ni vacíes la piscina para reparar una luz.'),
  ],{intro:item('Leave the underwater light off if the water is low or you are unsure it covers the light.','Deja la luz sumergida apagada si el agua está baja o no sabes si la cubre bien.'),cards:['light-controls']}),
  entry('light-observe',/^Keep people out while settings change/, [
    item('Note if one light stays dark or if a light flickers when it should stay steady.','Anota si una luz sigue apagada o parpadea cuando debería quedarse fija.'),
    item('If either happens, or if you see damage, keep those lights off and get an electrical check.','Si pasa alguna de esas cosas o ves daños, deja apagadas esas luces y pide una revisión eléctrica.'),
  ],{intro:item('Keep everyone out while you change settings or while the pool is dark.','Mantén a todos fuera del agua mientras cambias los ajustes o la piscina está a oscuras.'),cards:['light-controls']}),
  entry('light-service',/^Give a licensed electrician qualified for pool lighting/, [
    item('Tell a licensed pool electrician the model and which lights are affected.','Da el modelo y di qué luces fallan a un electricista autorizado con experiencia en piscinas.'),
    item('Keep the light, its junction box, and wiring closed and untouched. Leave the water in the pool.','No retires la luz, no abras la caja de conexiones ni pruebes el cableado. No vacíes la piscina.'),
  ],{after:item('Leave low-voltage pool lights to a pool electrician too.','Deja también las luces de baja tensión en manos de un electricista de piscinas.'),cards:['light-controls']}),
  entry('surface-record',/^Take a photo (?:from a safe spot|of the spot from the deck)/, [
    item('Take a photo of the spot from the deck.','Haz una foto de la zona desde el borde.'),
    item('Note where it is, when it appeared, and if the water level changed.','Anota dónde está, cuándo apareció y si cambió el nivel del agua.'),
    item('Save the finish or fitting type from the builder’s records.','Guarda el tipo de acabado o accesorio que figura en los documentos del constructor.'),
  ],{after:item('Leave the area alone. Do not scrape, pull, or open it to look closer.','No toques la zona. No rasques, tires ni abras nada para verlo mejor.'),cards:['surface-finish','surface-marks']}),
  entry('surface-protect',/^Keep the pool closed if there are sharp pieces/, [
    item('Keep off loose rails, damaged lids, and damaged edges.','No uses pasamanos sueltos ni pises tapas o bordes dañados.'),
    item('Leave the damaged part alone. Do not try to see how much weight it holds.','No toques la pieza dañada ni pruebes cuánto peso soporta.'),
  ],{intro:item('Close the pool if you see a sharp part or unsafe opening. Keep it closed if there is no safe route in and out.','Cierra la piscina si hay una pieza cortante o una abertura insegura. Mantenla cerrada si no hay una entrada y una salida seguras.'),cards:['surface-repair']}),
  entry('surface-startup',/^Use the written start-up or repair instructions/, [
    item('Use the written care plan for this new finish or repair.','Usa el plan de cuidado escrito para ese acabado nuevo o esa reparación.'),
    item('Ask the installer about brushing, water tests, cleaners, the heater, and the pool robot.','Pregunta al instalador por el cepillado, los análisis, los limpiadores, el calentador y el robot.'),
  ],{after:item('Skip generic start-up doses. Do not drain the pool or polish away the dust.','No uses dosis de puesta en marcha genéricas. No vacíes la piscina ni elimines el polvo puliendo.'),cards:['surface-finish','surface-repair']}),
  entry('surface-stain-test',/^Ask a pool store or the finish maker/, [
    item('Ask a pool shop or the finish maker for a stain test that is safe for that finish.','Pide a una tienda de piscinas o al fabricante una prueba de manchas segura para ese acabado.'),
    item('Show them the water test and list any products you used.','Enséñales el análisis del agua e indica qué productos has usado.'),
    item('Save the test result in this issue before you choose a stain cleaner.','Guarda el resultado en este caso antes de elegir un quitamanchas.'),
  ],{after:item('Do not use household acid, scrape the spot, or add shock as a test.','No uses ácido doméstico, no rasques la marca ni añadas cloro de choque para probar.'),cards:['surface-marks','surface-finish']}),
  entry('surface-tile-review',/^Use Update observations to choose attached white buildup/, [
    item('In Update observations, choose white buildup on the surface or a colored mark.','En Actualizar observaciones, elige depósito blanco adherido o marca de color.'),
    item('Confirm the tile and grout type before you use a cleaner.','Confirma el tipo de azulejo y junta antes de usar un limpiador.'),
  ],{after:item('Do not use acid or scrape the grout as a test.','No uses ácido ni rasques la junta para probar.'),cards:['surface-marks','surface-tile-edge']}),
  entry('surface-repair',/^Have a pool-tile or coping installer check/, [
    item('From a safe spot, photograph the crack, gap, or loose piece.','Desde un lugar seguro, haz una foto de la grieta, el hueco o la pieza suelta.'),
    item('Ask a pool tile or edge installer to check the tile, grout, base, and nearby edge.','Pide a un instalador de azulejos o coronación que revise el azulejo, la junta, la base y el borde cercano.'),
    item('Use a separate safe plan if water needs to come out.','Usa un plan seguro aparte si hay que sacar agua.'),
  ],{after:item('Leave loose pieces in place. Do not drill or use household glue.','Deja las piezas sueltas en su sitio. No taladres ni uses pegamento doméstico.'),cards:['surface-tile-edge','surface-repair']}),
  entry('surface-repair',/^Keep swimmers out until a qualified pool technician identifies/, [
    item('Have a qualified pool technician tell you what the fitting does.','Pide a un técnico de piscinas cualificado que identifique para qué sirve el accesorio.'),
    item('Leave it in place. Do not cover, plug, or unscrew it.','Déjalo en su sitio. No lo tapes, obstruyas ni desenrosques.'),
    item('Keep your hands away from the opening. A return jet puts water in. A suction outlet draws it out.','No acerques las manos a la abertura. Una boquilla de retorno mete agua. Una toma de aspiración la saca.'),
  ],{intro:item('Keep everyone out until a technician identifies the fitting.','No dejes que nadie entre en el agua hasta que un técnico identifique el accesorio.'),cards:['pool-fittings','drain-cover-from-deck']}),
  entry('surface-repair',/^Have the installer identify the damaged material/, [
    item('Ask the installer to identify the damaged material and the exact part or repair.','Pide al instalador que identifique el material dañado y la pieza o reparación exacta.'),
    item('Keep loose supports and underwater fittings untouched. Do not use glue or a makeshift cover.','No toques soportes sueltos ni accesorios sumergidos. No uses pegamento ni una tapa improvisada.'),
  ],{cards:['surface-repair','surface-tile-edge','equipment-model']}),
  entry('access-protect',/^Keep everyone out until safe access is restored/, [
    item('Keep children away and under close adult watch.','Mantén a los niños alejados y bajo la vigilancia atenta de un adulto.'),
    item('Arrange a working barrier. Keep any gate shut.','Consigue una barrera que funcione. Mantén cerrada la puerta.'),
  ],{intro:item('Keep everyone out until there is safe access again.','Mantén a todos fuera hasta que se recupere un acceso seguro.'),after:item('An alarm alone does not keep people out.','Una alarma por sí sola no impide que alguien entre.'),cards:['access-layers']}),
  entry('access-record',/^Find the model in your records or on a label/, [
    item('Find the model in your records or on a label you can see.','Busca el modelo en tus documentos o en una etiqueta visible.'),
    item('Note what looks stuck, loose, or out of place.','Anota qué parece atascado, suelto o fuera de sitio.'),
    item('Use the exact model to find its owner checks.','Busca las comprobaciones para ese modelo.'),
  ],{cards:['equipment-model']}),
  entry('access-contain',/^Keep children away under constant adult supervision/, [
    item('Keep children away and under constant adult watch.','Mantén a los niños alejados y bajo la vigilancia constante de un adulto.'),
    item('Get help now to restore a barrier that keeps people out.','Pide ayuda cuanto antes para recuperar una barrera que impida el acceso.'),
  ],{after:item('A sign, chair, rope, or alarm alone does not act as a repaired barrier.','Un cartel, una silla, una cuerda o una alarma por sí solos no sustituyen una barrera reparada.'),cards:['access-layers','access-gate-parts']}),
  entry('access-cover',/^Keep everyone away from water collected on the cover/, [
    item('Keep off the cover. Leave it in place while water is on it.','No pises la cubierta. Déjala en su sitio mientras tenga agua encima.'),
    item('If the cover is intact, use the owner’s drainage method from the deck. Use an approved cover pump and an outlet with working shock protection if the guide calls for it. Keep the plug dry.','Si la cubierta está intacta, usa el método de desagüe de la guía desde el borde. Usa una bomba aprobada para cubiertas y una toma con protección diferencial que funcione si lo pide la guía. Mantén seco el enchufe.'),
    item('If the cover sags, is damaged, or cannot drain as shown, leave it in place and call the installer.','Si la cubierta se hunde, está dañada o no desagua como indica la guía, déjala en su sitio y llama al instalador.'),
  ],{intro:item('Keep everyone away from water on top of the cover.','Mantén a todos lejos del agua acumulada sobre la cubierta.'),cards:['cover-safety']}),
  entry('access-cover',/^Keep everyone out while any cover remains/, [
    item('Follow the guide to remove the whole cover only if it is in good shape and safe to move.','Sigue la guía para retirar toda la cubierta solo si está en buen estado y se puede mover con seguridad.'),
    item('If it will not move as it should, stop and call the installer.','Si no se mueve como debería, para y llama al instalador.'),
  ],{intro:item('Keep everyone out while the cover is over any part of the swim area.','No dejes que nadie se bañe mientras la cubierta tape parte de la zona de baño.'),cards:['cover-safety']}),
  entry('access-cover',/^Do not force, reverse repeatedly, patch/, [
    item('Leave the cover alone. Do not force it, keep reversing it, patch it, tighten its anchors, or bypass its controls.','No toques la cubierta. No la fuerces, no cambies de sentido repetidamente, no la remiendes, no aprietes anclajes ni anules mandos.'),
    item('Give the installer the model and the fault you can see.','Da al instalador el modelo y describe el fallo que ves.'),
  ],{intro:item('Keep everyone out until the damage is fixed and you can take the cover all the way off.','Mantén a todos fuera del agua hasta corregir la avería y poder retirar la cubierta por completo.'),cards:['cover-safety']}),
  entry('access-cover',/^Use only the operation and routine checks allowed/, [
    item('Use only the operation and checks the maker allows.','Usa solo las operaciones y revisiones que permite el fabricante.'),
    item('Keep children away from its controls. Keep everyone off the cover.','Mantén los mandos fuera del alcance de los niños. No dejes que nadie pise la cubierta.'),
    item('Check the maker’s records to confirm what kind of protection it provides.','Comprueba en los documentos del fabricante qué tipo de protección ofrece.'),
  ],{intro:item('Take the whole cover off before anyone swims.','Retira la cubierta por completo antes del baño.'),cards:['cover-safety']}),
  entry('access-path',/^From stable dry ground, move an ordinary loose object/, [
    item('Stay on dry, solid ground. Move a loose object only if it is light and away from the edge.','Quédate sobre suelo firme y seco. Mueve un objeto suelto solo si es ligero y está lejos del borde.'),
    item('Get help with objects that are heavy, sharp, electrical, or hard to identify.','Pide ayuda si hay objetos pesados, cortantes, eléctricos o que no puedes identificar.'),
    item('Check the path again from dry ground.','Vuelve a revisar el paso desde suelo seco.'),
  ],{ordered:true,cards:['access-entry']}),
  entry('access-path',/^Keep the route closed\. If the surface is intact/, [
    item('From the dry deck, clean an intact, reachable spot with the soft brush or cleaner listed for the surface. Keep deck cleaner out of the pool.','Desde el borde seco, limpia una zona intacta y accesible con el cepillo suave o el limpiador indicado. Evita que entre limpiador del suelo en la piscina.'),
    item('Let the deck dry. If you see slick growth under water, use the surface growth guide.','Deja secar el suelo. Si ves crecimiento resbaladizo bajo el agua, usa la guía de crecimiento.'),
    item('If it stays slippery or a step or rail is loose, keep the route closed and have that part inspected.','Si sigue resbaladizo o hay un escalón o pasamanos suelto, mantén cerrado el paso y pide una revisión de esa pieza.'),
  ],{intro:item('Keep the route closed while you check it.','Mantén cerrado el acceso mientras lo revisas.'),cards:['access-entry']}),
  entry('access-restore',/^Check the alarm’s usual mode and battery light/, [
    item('Check the mode and battery light. If the guide allows you to replace the battery, use the type it lists.','Revisa el modo y el indicador de pila. Si la guía permite cambiar la pila, usa el tipo indicado.'),
    item('Run the maker’s normal test and confirm it sounds. If it still fails or needs a wiring repair, use the maker’s service.','Haz la prueba del fabricante y comprueba que suene. Si sigue fallando o hay que reparar el cableado, usa el servicio del fabricante.'),
    item('Keep the working barrier and adult watch in place.','Mantén una barrera en buen estado y la vigilancia de un adulto.'),
  ],{after:item('Do not mute, rewire, or bypass the alarm.','No silencies la alarma, no cambies sus cables ni la anules.'),cards:['access-alarms','access-layers']}),
  entry('access-restore',/^Follow the maker’s method to secure, lock/, [
    item('Use the maker’s steps to lock, secure, or remove the ladder access when the pool is not in use.','Sigue los pasos del fabricante para bloquear, asegurar o retirar el acceso por la escalera cuando no se use la piscina.'),
    item('Check that it holds as shown in the guide. If the correct parts will not secure it, ask the installer to repair it.','Comprueba que queda fijo como muestra la guía. Si no se asegura con las piezas correctas, pide al instalador que lo repare.'),
  ],{after:item('Do not make a new opening, add a makeshift lock, or remove supports.','No abras un paso nuevo, no pongas un cierre improvisado ni retires soportes.'),cards:['access-entry','access-layers']}),
  entry('access-restore',/^Look for leaves or a loose object in the gate path/, [
    item('Clear loose leaves or objects from the gate path or latch. Move items a child could climb.','Retira hojas u objetos sueltos del paso o del cierre. Aparta los objetos que un niño pueda usar para trepar.'),
    item('Use the maker’s normal test to see if the gate shuts and latches on its own.','Haz la prueba del fabricante para ver si la puerta cierra y engancha sola.'),
    item('Arrange a repair if the barrier is damaged or the gate still fails the test. Check local rules for required protection.','Pide una reparación si la barrera está dañada o la puerta sigue fallando. Consulta las normas locales sobre la protección necesaria.'),
  ],{intro:item('Keep the area closed until the barrier works. Keep the gate shut.','Mantén la zona cerrada hasta que funcione la barrera. Deja la puerta cerrada.'),after:item('Do not prop the gate open or use a rope as a fix.','No dejes la puerta abierta ni uses una cuerda como arreglo.'),cards:['access-layers','access-gate-parts']}),
  entry('drain-0',/^Close the pool and leave the drain untouched/, [
    item('Keep children and other swimmers out.','Mantén a los niños y a las demás personas fuera del agua.'),
    item('Leave the drain alone. Note only what you can see from the deck.','No toques el desagüe. Anota solo lo que puedas ver desde el borde.'),
  ],{title:item('Keep everyone out','Impide el baño'),cards:['drain-cover-from-deck','pool-fittings']}),
  entry('drain-1',/^Use the drain manufacturer’s instructions to identify/, [
    item('Use the installer’s records and the maker’s guide to identify the right cover.','Usa los documentos del instalador y la guía del fabricante para identificar la tapa correcta.'),
    item('Have a qualified pool technician check the drain and fit the right cover.','Pide a un técnico de piscinas cualificado que revise el desagüe y coloque la tapa correcta.'),
  ],{intro:item('Keep the pool closed until the correct cover is in place and secure.','Mantén la piscina cerrada hasta que la tapa correcta esté instalada y bien fijada.'),cards:['pool-fittings','equipment-model']}),
];

const paragraph=(en,es)=>({text:tr(en,es)});
const comparison=(...examples)=>({comparison:examples.map(([en,es,detail,spanish])=>({label:item(en,es),text:item(detail,spanish)}))});
const card=(en,es,blocks)=>({title:tr(en,es),blocks});

export const accessCards={
  'cleaner-model-label':card('Where is the cleaner model?','¿Dónde veo el modelo del limpiafondos?',[
    {illustration:'cleaner-types'},
    comparison(
      ['Robot','Robot','Look for an outside label on the cleaner or its power unit.','Busca una etiqueta exterior en el limpiafondos o en su fuente de alimentación.'],
      ['Hose cleaner','Limpiafondos con manguera','Look for the model on the outside of the cleaner or in its papers.','Busca el modelo en el exterior del limpiafondos o en sus documentos.'],
    ),
    paragraph('Use the guide for the exact model. If you can’t see the outside label, check your receipt or guide.','Usa la guía del modelo exacto. Si no ves la etiqueta exterior, mira el recibo o el manual.'),
  ]),
  'cleaner-pool-flow':card('Is only the cleaner slow?','¿Solo va lento el limpiafondos?',[
    comparison(
      ['Pool jets look normal','Las boquillas parecen normales','Check the part that catches dirt and the hose, if your model uses one. Use the guide for an approved flow check.','Revisa el recogedor y la manguera, si tu modelo la usa. Haz solo la prueba de caudal que permite la guía.'],
      ['Pool jets look weak too','Las boquillas también tienen poco caudal','Follow the pump and filter checks for weak jets. Compare the gauge with its clean-filter reading at the same pump speed.','Sigue las comprobaciones de la bomba y el filtro para boquillas con poco caudal. Compara el manómetro con su lectura de filtro limpio a la misma velocidad de la bomba.'],
    ),
    paragraph('Shut pumps off and let out pressure as the manual directs before you handle a hose or catcher. Never feel for suction with your hand.','Apaga las bombas y quita la presión según el manual antes de tocar una manguera o un recogedor. Nunca pruebes la aspiración con la mano.'),
  ]),
  'cleaner-stick-point':card('Where does it get stuck?','¿Dónde se atasca?',[
    comparison(
      ['Steps or ladder','Escalones o escalera','Note the step or rail. Some models cannot clean every step or fit behind a ladder.','Anota el escalón o pasamanos. Algunos modelos no limpian todos los escalones ni caben detrás de una escalera.'],
      ['Loose object','Objeto suelto','Remove it only if you can reach it safely from the dry deck after shutdown.','Retíralo solo si puedes alcanzarlo con seguridad desde el borde seco después de apagar el equipo.'],
      ['Drain or fixed fitting','Desagüe o accesorio fijo','Leave it in place. Check the cleaner guide for its supported route or guard.','Déjalo en su sitio. Consulta en la guía qué recorrido o protector admite tu modelo.'],
    ),
    paragraph('If you see a loose tile or torn liner, leave the cleaner off and have the surface checked.','Si ves un azulejo suelto o una lámina rota, deja el limpiafondos apagado y pide una revisión de la superficie.'),
  ]),
  'cleaner-layout':card('How should the hose lie?','¿Cómo coloco la manguera?',[
    paragraph('Check the guide for hose length, float positions, and storage. Turn the cleaner and its pumps off before handling the hose.','Consulta en la guía la longitud de la manguera, dónde van los flotadores y cómo guardarla. Apaga el limpiafondos y sus bombas antes de tocar la manguera.'),
  ]),
  'cleaner-cable-layout':card('How should the cable lie?','¿Cómo coloco el cable?',[
    paragraph('Lay the floating cable straight. Use the length and storage steps in your model’s guide. Turn off the robot before handling the cable.','Coloca el cable flotante sin vueltas. Usa la longitud y las instrucciones de guardado de tu modelo. Apaga el robot antes de tocar el cable.'),
  ]),
  'cleaner-dirt-source':card('Where does the dirt come from?','¿De dónde sale la suciedad?',[
    comparison(
      ['From the cleaner','Del limpiafondos','Check the bag, basket, or filter it uses. Follow the shutdown and pressure steps first.','Revisa la bolsa, el cesto o el filtro que utiliza. Sigue primero los pasos para apagar y liberar la presión.'],
      ['From a pool jet','De una boquilla','Use the filter and return flow checks. Note what comes out and when.','Usa las comprobaciones del filtro y del caudal de retorno. Anota qué sale y cuándo.'],
      ['On the floor','En el fondo','Note whether it stays in one spot or forms a cloud. Update what you saw.','Anota si se queda en un sitio o forma una nube. Actualiza lo que has visto.'],
    ),
  ]),
  'surface-peeling':card('What can a lifted edge look like?','¿Qué aspecto tiene un borde levantado?',[
    comparison(
      ['Peeling finish','Acabado descascarillado','A thin top layer can curl or come away at the edge. Note where the change starts.','Una capa fina puede levantarse o desprenderse por el borde. Anota dónde empieza el cambio.'],
      ['Lifted liner','Lámina levantada','A liner edge or seam can look raised. Take a picture from the deck.','El borde o la unión de la lámina puede verse levantado. Haz una foto desde el borde.'],
    ),
    paragraph('Keep people away from loose or sharp areas. Leave the finish as it is until the installer checks it.','Mantén a todos lejos de las zonas sueltas o cortantes. Deja el acabado como está hasta que lo revise el instalador.'),
  ]),
  'surface-tile-edge':card('Is it tile or the pool edge?','¿Es un azulejo o el borde?',[
    comparison(
      ['Waterline tile','Azulejo de la línea de agua','Look at the row of tiles near the water. Note any gap, crack, or loose section you can see.','Mira la fila de azulejos cerca del agua. Anota los huecos, las grietas o las piezas sueltas que veas.'],
      ['Pool edge','Borde de la piscina','The top edge where the pool meets the deck is called coping. Note any loose or sharp piece.','El borde superior donde la piscina se une con la zona de paso se llama coronación. Anota si hay alguna pieza suelta o cortante.'],
    ),
    paragraph('Keep people away from loose or sharp pieces. Take a picture from the deck.','Mantén a las personas alejadas de las piezas sueltas o cortantes. Haz una foto desde el borde.'),
  ]),
  'access-gate-parts':card('Which part of the gate failed?','¿Qué parte de la puerta falla?',[
    {illustration:'access-layers'},
    comparison(
      ['Latch','Cierre','The catch holds the gate shut. Report if it no longer catches.','El cierre mantiene cerrada la puerta. Indica si ya no encaja.'],
      ['Hinges','Bisagras','The joints that let the gate swing. Report any loose or damaged parts you see.','Son las piezas que permiten girar la puerta. Indica si ves piezas sueltas o dañadas.'],
      ['Fence','Valla','Report a gap or a loose section next to the gate.','Indica si hay un hueco o un tramo suelto junto a la puerta.'],
    ),
    paragraph('Keep people away until access is safe. Use the maker’s checks. Leave changes and repair to the installer.','Mantén a todos alejados hasta que el acceso sea seguro. Sigue las comprobaciones del fabricante. Deja los ajustes y la reparación al instalador.'),
  ]),
  'drain-cover-from-deck':card('What can I see from the deck?','¿Qué puedo ver desde el borde?',[
    {illustration:'surface-fittings'},
    comparison(
      ['Drain or suction cover','Tapa de desagüe o aspiración','You may see a gap, a crack, or a missing cover. Pool designs differ. Use the installer’s records to identify it.','Puede verse un hueco, una grieta o una tapa que falta. Las piscinas son distintas. Usa los documentos del instalador para identificarla.'],
      ['Return jet','Boquilla de retorno','Filtered water comes back through a return jet. Shape alone cannot tell you what an opening does.','El agua filtrada vuelve por una boquilla de retorno. La forma por sí sola no indica para qué sirve una abertura.'],
    ),
    paragraph('Keep everyone out if a drain cover is loose, broken, or missing. Do not get in or reach toward an opening to check it.','No dejes que nadie se bañe si una tapa está suelta, rota o falta. No entres en el agua ni acerques la mano a una abertura para comprobarla.'),
  ]),
};

export const accessCardAdditions={
  'cleaner-coverage':[
    comparison(
      ['Floor only','Solo el fondo','Judge the floor after the full cycle. Steps, walls, and the waterline may need separate cleaning.','Revisa el fondo después del ciclo completo. Puede que tengas que limpiar por separado los escalones, las paredes y la línea del agua.'],
      ['Floor and walls','Fondo y paredes','Check whether the guide lists steps and the waterline too. Compare only areas the mode is meant to clean.','Comprueba si la guía incluye también los escalones y la línea del agua. Compara solo las zonas que debería limpiar ese modo.'],
    ),
  ],
  'control-schedule':[
    comparison(
      ['Weekday schedule','Horario de lunes a viernes','A start time set for Monday through Friday has no Saturday run. Check the saved days first.','Un inicio programado de lunes a viernes no se activa el sábado. Comprueba primero los días guardados.'],
      ['Temporary timer','Temporizador temporal','If the pump is on a timer, check when the timer ends and which rule the model follows next.','Si la bomba está con temporizador, comprueba cuándo acaba y qué regla sigue después tu modelo.'],
    ),
  ],
  'control-connection':[
    paragraph('Example. The local screen shows the pump running and the jets have flow, but the app says offline. Follow the app connection guide. If the local screen will not respond either, share the exact message with the maker.','Ejemplo. La pantalla local indica que la bomba funciona y sale agua de las boquillas, pero la app está desconectada. Sigue la guía de conexión de la app. Si la pantalla local tampoco responde, da el mensaje exacto al fabricante.'),
  ],
  'control-modes':[
    paragraph('For example, a temporary one-hour run can stop when the hour ends. Check your guide to see when the normal schedule takes over again. Leave Service mode in place while anyone may still be working.','Por ejemplo, un ciclo temporal de una hora puede parar al cabo de esa hora. Consulta en tu guía cuándo vuelve el horario normal. Mantén el modo Servicio si alguien puede seguir trabajando.'),
  ],
  'light-controls':[
    comparison(
      ['One light is dark','Una luz no enciende','Note which light and the setting you picked. Leave the fixture closed.','Anota qué luz es y qué ajuste elegiste. Deja la lámpara cerrada.'],
      ['All lights are dark','Ninguna luz enciende','Note which group or schedule is on the normal control.','Anota qué grupo u horario aparece en el mando normal.'],
      ['A breaker trips','Salta un interruptor','Stop. Keep the lights off and ask a pool electrician to check them.','Para. Deja las luces apagadas y pide a un electricista de piscinas que las revise.'],
    ),
  ],
  'surface-marks':[
    comparison(
      ['Material on top','Material sobre la superficie','Extra material can look like a raised crust. White alone does not tell you what it is.','El material acumulado puede parecer una costra que sobresale. El color blanco por sí solo no indica qué es.'],
      ['Color change','Cambio de color','The color changes while the surface still looks whole. Use a check approved for the finish.','Cambia el color aunque la superficie parezca entera. Usa una comprobación aprobada para ese acabado.'],
      ['Surface has changed','Daño en la superficie','A tear, lifted edge, or missing piece can mean damage. Leave it alone and show the installer a photo.','Un desgarro, un borde levantado o una pieza que falta pueden indicar daños. No lo toques y enseña una foto al instalador.'],
    ),
  ],
  'cover-safety':[
    paragraph('Find the model in the installer’s papers first. Look for an outside label only if you can read it from dry, stable ground. Leave the cover in place, and stay off it.','Busca primero el modelo en los documentos del instalador. Mira la etiqueta exterior solo si puedes leerla desde suelo seco y firme. Deja la cubierta en su sitio y no la pises.'),
  ],
  'access-entry':[
    comparison(
      ['Loose handrail','Pasamanos suelto','Keep that route closed and have the rail checked. Do not pull it to see how loose it is.','Cierra ese acceso y pide que revisen el pasamanos. No tires de él para probar cuánto se mueve.'],
      ['Blocked step','Escalón bloqueado','Remove a light, loose object only if you can reach it from stable dry ground away from the edge.','Retira un objeto ligero y suelto solo si lo alcanzas desde suelo firme y seco, lejos del borde.'],
    ),
  ],
};

const prefix=text=>new RegExp('^'+text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const finishes=[
  ['Plaster','mortero'], ['Pebble or exposed aggregate','árido visto'],
  ['Fiberglass','fibra de vidrio'], ['Vinyl liner','lámina de vinilo'], ['Pool tile','azulejo de piscina'],
];
const fittings=[
  ['ladder or handrail','la escalera o el pasamanos'], ['skimmer access lid','la tapa de acceso del skimmer'],
  ['skimmer body or opening','el cuerpo o la abertura del skimmer'], ['return fitting','el accesorio de retorno'],
];
accessRewrites.push(
  ...finishes.flatMap(([en,es])=>[
    entry('surface-repair',prefix('Have the finish maker or installer inspect the affected '+en+'.'), [
      item('Ask the maker or installer to check the affected finish. Show photos and share the finish type and any recent work.','Pide al fabricante o al instalador que revise el acabado afectado. Muestra fotos e indica el tipo de acabado y los trabajos recientes.'),
      item('Leave the liner alone. Do not cut, stretch, heat, patch, or replace it based on how it looks.','No toques la lámina. No la cortes, estires, calientes, remiendes ni sustituyas solo por su aspecto.'),
    ],{intro:item(`You selected ${en.toLowerCase()}. Stop using stiff brushes, cleaners, sanding tools, or a pressure washer.`,`Has indicado ${es}. Deja de usar cepillos duros, limpiadores, lijas o agua a presión.`),after:item('Keep the water in the pool while the finish is checked.','No bajes el nivel del agua para revisar el acabado.'),cards:['surface-peeling','surface-finish','surface-repair']}),
    entry('surface-stain',prefix('You selected '+en+'. Confirm the exact finish before choosing a stain remover.'), [
      item('Use only a product labeled for both the stain found by your test and your finish.','Usa solo un producto indicado tanto para la mancha identificada en la prueba como para tu acabado.'),
      item('Follow the label for chlorine, pH, amount, and how long to wait.','Sigue la etiqueta para el cloro, el pH, la cantidad y el tiempo de espera.'),
    ],{intro:item(`You selected ${en.toLowerCase()}. Confirm the exact finish before choosing a stain remover.`,`Has indicado ${es}. Confirma el acabado exacto antes de elegir un quitamanchas.`),after:item('Do not use household acid, metal scrapers, or draining as a shortcut.','No uses ácido doméstico ni raspadores de metal y no vacíes la piscina para ahorrar tiempo.'),cards:['surface-marks','surface-finish']}),
  ]),
  ...fittings.flatMap(([en,es])=>[
    entry('surface-repair',prefix('Give the installer the model and photos of the '+en+'.'), [
      item(`Give the installer the model and photos of the ${en}. Note if the water level drops.`,`Da al instalador el modelo y fotos de la pieza afectada: ${es}. Anota si baja el nivel del agua.`),
      item('After they check it, use the exact part that fits.','Tras la revisión, usa el repuesto exacto que encaja.'),
      item('Do not patch a lid, force a nozzle, remove skimmer seals, or change the safety wires that join metal parts.','No remiendes tapas, no fuerces boquillas, no quites juntas del skimmer ni cambies las conexiones eléctricas de protección de las piezas metálicas.'),
    ],{intro:item('Keep people off damaged covers and rails.','Impide que se pisen tapas dañadas o se usen pasamanos rotos.'),cards:['pool-fittings','equipment-model','surface-repair']}),
    entry('surface-fitting-care',prefix('Ask the maker or installer to confirm that the '+en+' is secure'), [
      item(`Ask the maker or installer to check that the ${en} is firm and free of damage.`,`Pide al fabricante o al instalador que compruebe que la pieza está firme y sin daños: ${es}.`),
      item('Use the cleaner and tools they approve for that part.','Usa un limpiador y herramientas aprobados para esa pieza.'),
    ],{ordered:true,after:item('Do not hang from it, pull it, or put a hand near an opening to test it.','No te cuelgues, no tires de la pieza ni acerques la mano a una abertura para probarla.'),cards:['pool-fittings','equipment-model']}),
  ]),
  entry('surface-repair',/^Keep everyone out of the pool and away from the affected ground/, [
    item('Keep everyone out of the pool and away from the ground that moved or bulged.','Mantén a todos fuera del agua y lejos del suelo que se ha movido o abombado.'),
    item('Have the pool builder or a qualified building specialist check the area.','Pide al constructor de la piscina o a un especialista cualificado en estructuras que revise la zona.'),
  ],{after:item('Keep the water in the pool. Do not push, patch, or dig around the area.','No bajes el agua. No empujes, remiendes ni excaves en la zona.'),cards:['surface-repair']}),
  entry('surface-safe',/^Keep people away from the uncertain area/, [
    item('Keep people away from the area. Stay out of cloudy water and off any rail that may be loose.','Mantén a todos alejados de la zona. No entres en agua turbia ni te apoyes en un pasamanos que pueda estar suelto.'),
    item('Wait for a safe inspection before you continue.','Espera a una revisión segura antes de seguir.'),
  ],{cards:['surface-repair','access-entry']}),
  entry('surface-identify',/^The pool shell and its top finish may be different/, [
    item('Check the finish where the mark is. The pool shell may be made of a different material.','Comprueba el acabado donde está la marca. El vaso de la piscina puede ser de otro material.'),
    item('Use the builder’s records or ask the maker or installer which cleaner is safe.','Consulta los documentos del constructor o pregunta al fabricante o al instalador qué limpiador es seguro.'),
  ],{after:item('Wait before using cleaners or rough tools.','Espera antes de usar limpiadores o herramientas abrasivas.'),cards:['surface-finish','surface-marks']}),
  entry('access-view',/^Ask the installer or a qualified pool service to check from a safe place/, [
    item('Ask the installer or a qualified pool service to check it from a safe spot.','Pide al instalador o a un servicio de piscinas cualificado que lo revise desde un lugar seguro.'),
    item('Stay out of cloudy water, off unstable ground, and off any cover.','No entres en agua turbia, no cruces suelo inestable ni pises ninguna cubierta.'),
  ],{cards:['access-entry','cover-safety']}),
  entry('access-route',/^Keep the path clear and use the pool’s intended entry/, [
    item('Clear the path. Use steps or a ladder made for this pool.','Despeja el paso. Usa los escalones o la escalera previstos para esta piscina.'),
    item('Keep barriers in place. Leave makeshift ladders unused.','Deja las barreras en su sitio. No uses escaleras improvisadas.'),
  ],{after:item('Check the rest of your Swim Status before anyone gets in.','Revisa las demás condiciones del estado de baño antes de dejar que alguien entre.'),cards:['access-entry','access-layers']}),
  entry('access-identify',/^Use your records or the picture guide/, [
    item('Compare the gate, fence, cover, alarm, and entry with your records or the picture guide.','Compara la puerta, valla, cubierta, alarma y entrada con tus documentos o la guía con dibujos.'),
    item('Update your observations once you can identify the part.','Actualiza tus observaciones cuando puedas identificar la pieza.'),
  ],{after:item('Use an access device only once you know what it does and that it works.','No dependas de un dispositivo de acceso hasta saber para qué sirve y confirmar que funciona.'),cards:['access-layers']}),
  entry('verify',/^After the cover is secured, confirm normal circulation/, [
    item('After a technician secures the cover, check that the water moves as it should.','Cuando el técnico deje bien sujeta la tapa, comprueba que el agua circula como debe.'),
    item('From the deck, check that the water is clear. Save a new water test.','Desde el borde, comprueba que el agua esté clara. Guarda un análisis nuevo del agua.'),
  ]),
  entry('cleaner-identify',/^(?:Look from dry ground|Use the outside label or your records)\. A robot uses its own power/, [
    item('Robot. It has its own power supply or battery.','Robot. Tiene su propia fuente de alimentación o batería.'),
    item('Suction cleaner. The pump draws water through its hose.','De aspiración. La bomba aspira agua por la manguera.'),
    item('Pressure cleaner. A pump pushes water through its hose to the cleaner.','De presión. Una bomba impulsa agua por la manguera hasta el limpiafondos.'),
  ],{intro:item('Read the outside label or check your records.','Lee la etiqueta exterior o consulta tus documentos.'),after:item('Leave hoses connected. Update this issue once you know the type.','Deja las mangueras conectadas. Actualiza el caso cuando sepas qué tipo es.'),cards:['cleaner-types','cleaner-model-label']}),
  entry('cleaner-wait',/^Keep the cleaner out of use until the water and treatment wait/, [
    item('Check the water limits in the guide for the cleaner.','Consulta en la guía los límites del agua para el limpiafondos.'),
    item('Wait the full time on the product label after treatment, including shock.','Espera todo el tiempo que indica la etiqueta después de tratar el agua, también tras un tratamiento de choque.'),
    item('Update this issue once both checks allow normal use.','Actualiza este caso cuando se cumplan ambas condiciones.'),
  ],{intro:item('Keep the cleaner off for now.','Deja el limpiafondos apagado por ahora.')}),
  entry('cleaner-battery-help',/^Keep people away\. Do not charge, open, move/, [
    item('If there is smoke, fire, or danger now, call the local emergency number from a safe place.','Si hay humo, fuego o peligro inmediato, llama al número local de emergencias desde un lugar seguro.'),
    item('For other battery damage, ask the maker how to handle it safely and get service.','Para otros daños en la batería, pregunta al fabricante cómo manejarla con seguridad y dónde revisarla.'),
  ],{intro:item('Keep everyone away. Do not charge, open, move, or repair the damaged unit.','Mantén a todos alejados. No cargues, abras, muevas ni repares el aparato dañado.')}),
  entry('cleaner-access',/^Keep everyone out\. Do not step into water to reach/, [
    item('Keep everyone out. Stay out of the water if you cannot reach a control or the cleaner from a safe spot.','Impide el baño. No pises agua para llegar a un mando o al limpiafondos si no puedes alcanzarlo desde un lugar seguro.'),
    item('Get qualified help to check the area before you continue.','Pide ayuda cualificada para revisar la zona antes de seguir.'),
  ]),
  entry('control-access',/^Keep people away\. Do not cross standing water/, [
    item('Keep everyone away. Stay out of the pool and off any ground covered with water.','Mantén a todos alejados. No entres en la piscina ni pises suelo cubierto de agua.'),
    item('Leave electrical boxes shut. Get qualified help to check the route before you approach.','Deja las cajas eléctricas cerradas. Pide ayuda cualificada para revisar el acceso antes de acercarte.'),
  ]),
  entry('control-observe',/^Keep any heater cooling time and freeze protection/, [
    item('Keep the heater’s cool-down time and freeze protection in place. Use the guide for your model.','Respeta el tiempo de enfriamiento del calentador y mantén activa la protección contra heladas. Usa la guía de tu modelo.'),
    item('If a pump runs dry or the equipment runs in an unexpected way, stop the test. Go to the checks for that equipment.','Si una bomba funciona en seco o el equipo actúa de forma inesperada, para la prueba. Ve a las comprobaciones de ese equipo.'),
  ],{cards:['control-modes']}),
  entry('control-observe',/^Only after work is complete, check the intended equipment/, [
    item('Wait until the work is done. Watch only the intended equipment at its next normal run.','Espera a que termine el trabajo. Observa solo el equipo previsto durante su próximo ciclo normal.'),
    item('Check what the equipment does. The app may show ON even if water is not moving.','Comprueba qué hace el equipo. La app puede indicar ON aunque el agua no circule.'),
    item('If it still will not work, update this issue.','Si sigue sin funcionar, actualiza este caso.'),
  ],{cards:['control-connection','control-modes']}),
  entry('control-review',/^Share your photos and explain what happened/, [
    item('Share your photos and say what stopped working.','Comparte tus fotos y explica qué dejó de funcionar.'),
    item('Say whether the screen went blank, froze, or stopped taking commands.','Indica si la pantalla se quedó en blanco, se bloqueó o dejó de responder a los mandos.'),
    item('Ask the installer or maker what to check next. A lost connection or blank screen can have several causes.','Pregunta al instalador o al fabricante qué revisar a continuación. Una conexión perdida o una pantalla en blanco pueden tener varias causas.'),
  ],{after:item('Leave wiring and equipment settings alone. Do not use a factory reset.','No toques el cableado ni los ajustes del equipo. No restaures los ajustes de fábrica.'),cards:['control-connection']}),
  entry('control-mode-read',/^Record the exact state without trying service menus/, [
    item('Record the exact mode on the display. Leave service menus and valve settings alone.','Anota el modo exacto de la pantalla. No toques los menús de servicio ni los ajustes de las válvulas.'),
    item('Ask the installer to explain the mode before you change a schedule or send commands.','Pide al instalador que explique el modo antes de cambiar un horario o enviar órdenes.'),
  ],{cards:['control-modes']}),
  entry('control-selection',/^Choose the intended pool or feature only/, [
    item('Use the exact guide to check what the normal owner control will do.','Consulta en la guía exacta qué hará el mando normal del usuario.'),
    item('Pick the pool or feature only when you know it is the right control.','Elige la piscina o función solo si sabes que ese mando es el correcto.'),
  ],{after:item('Stay out of FILL, DRAIN, and Service menus. Leave valve overrides alone.','No uses FILL, DRAIN, los menús de servicio ni los mandos que fuerzan las válvulas.'),cards:['control-modes']}),
  entry('control-selection',/^If the selection is correct or uncertain but another device responds/, [
    item('Stop sending commands if the wrong device responds.','Deja de enviar órdenes si responde un equipo distinto del previsto.'),
    item('Ask the installer to match the control labels to the equipment.','Pide al instalador que compruebe con qué equipo se corresponde cada etiqueta del mando.'),
  ],{after:item('Leave device names, connections, and wiring as they are.','Deja como están los nombres de los dispositivos, sus conexiones y el cableado.'),cards:['control-modes']}),
  entry('control-match',/^After any needed correction, confirm the intended feature/, [
    item('After any fix, check the feature during safe, normal use.','Después del arreglo, comprueba la función durante un uso normal y seguro.'),
    item('Get qualified help if a device will not stop, the water gets too hot, or you see a safety alert. Keep people away.','Pide ayuda cualificada si un equipo no se para, el agua se calienta demasiado o aparece un aviso de seguridad. Mantén a todos alejados.'),
  ]),
  entry('control-no-reset',/^Use only a clearly identified normal OFF control/, [
    item('From a dry, safe spot, use the normal OFF control only if you know which one it is.','Desde un lugar seco y seguro, usa el mando OFF normal solo si sabes cuál es.'),
    item('Leave wiring and relays alone. Never keep resetting a breaker that trips.','No toques el cableado ni los relés. Nunca restablezcas varias veces un interruptor que salta.'),
  ],{after:item('Wait for a qualified check before you use the equipment again.','Espera a una revisión cualificada antes de volver a usar el equipo.')}),
  entry('light-identify',/^Check the owner manual or ask the installer for the light and controller models/, [
    item('Find the light and control models in their guides or ask the installer.','Busca los modelos de la luz y el mando en sus guías o consulta al instalador.'),
    item('Stay out of the water. Leave the light, box, and wiring closed and untouched.','No entres en el agua. No retires la luz ni abras la caja de conexiones. No toques el cableado.'),
  ],{after:item('Do not lower the water to read a label.','No bajes el nivel del agua para leer una etiqueta.'),cards:['light-controls']}),
  entry('light-colors',/^Follow only the documented owner controls/, [
    item('Use the owner controls for the fixed color, light show, or group in your exact guide.','Usa los mandos del usuario que explica tu guía exacta para el color fijo, el efecto o el grupo.'),
    item('Follow only the switching steps for this model. The steps vary by model.','Sigue solo la secuencia de encendido de ese modelo. Los pasos varían según el modelo.'),
  ],{after:item('Leave unapproved dimmers out of the setup.','No instales reguladores que no estén aprobados.'),cards:['light-controls']}),
  entry('light-colors',/^Ask the installer or maker to confirm the light and controller match/, [
    item('Ask the installer or maker if the light and control are meant to work together.','Pregunta al instalador o al fabricante si la luz y el mando están diseñados para funcionar juntos.'),
    item('Until you know, leave the wiring alone. Do not force a color sequence or fit a dimmer.','Hasta confirmarlo, no toques el cableado. No fuerces una secuencia de color ni instales un regulador.'),
  ],{cards:['light-controls']}),
);
