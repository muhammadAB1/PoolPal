// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const pair=(en,es)=>({en,'es-ES':es});

// Each rule matches the wording of one step. Shared keys can have several paths.
export const gearEdits=[
  {
    key:'pump-schedule',match:/^Leave the pump off if it ran dry/,
    intro:['Leave the pump off if it ran dry, got hot, made a grinding noise, or tripped a breaker.','Deja apagada la bomba si funcionó en seco, se calentó, hizo un ruido de roce o saltó el interruptor.'],
    items:[
      ['If none of those happened, watch the next scheduled run from dry ground.','Si no pasó nada de eso, observa el próximo ciclo del horario desde suelo seco.'],
      ['If it misses that start or the problem returns, select **Update observations**.','Si no arranca a su hora o vuelve el problema, pulsa **Actualizar observaciones**.'],
    ],cards:['equipment-model','pump-symptoms','pump-start-signs'],
  },
  {
    key:'pump-fault-stop',match:/^Switch it off only from a safe, dry place\..*If there is fire, smoke, sparking/s,
    intro:['If you see fire, smoke or sparks, or someone was shocked, move away. Call emergency services from a safe place.','Si ves fuego, humo o chispas, o alguien recibió una descarga, aléjate. Llama a emergencias desde un lugar seguro.'],
    items:[
      ['Keep people out if there may be an electrical hazard.','Impide el baño si puede haber peligro eléctrico.'],
      ['Switch the pump off only from a safe, dry place. If you cannot reach a safe control, stay away.','Apaga la bomba solo desde un lugar seco y seguro. Si no puedes llegar a un mando seguro, aléjate.'],
      ['Pause automatic starts only with a normal control you can reach safely. Do not keep restarting the pump or resetting a breaker or safety switch that tripped.','Pausa los arranques automáticos solo con un mando normal que puedas alcanzar con seguridad. No reinicies la bomba ni vuelvas a activar repetidamente un interruptor o una protección que haya saltado.'],
    ],
  },
  {
    key:'pump-fault-stop',match:/^Switch it off only from a safe, dry place\.(?!.*If there is fire, smoke, sparking)/s,
    intro:['Leave the pump off. Keep people out if there may be an electrical hazard.','Deja la bomba apagada. Impide el baño si puede haber peligro eléctrico.'],
    items:[
      ['Only use a normal pump control you can reach from a dry, safe spot. Stay away if you cannot reach it.','Usa solo un mando normal que puedas alcanzar desde un lugar seco y seguro. Si no puedes llegar, aléjate.'],
      ['Use a safe control to pause automatic starts. Do not keep restarting the pump or resetting a breaker or safety switch that tripped.','Usa un mando seguro para pausar los arranques automáticos. No reinicies la bomba ni vuelvas a activar repetidamente un interruptor o una protección que haya saltado.'],
    ],
  },
  {
    key:'pump-fault-stop',match:/^A schedule explains a normal pause/,
    intro:['A normal pause should match the saved schedule. Leave the pump off. Do not start it just to test.','Una pausa normal debe coincidir con el horario guardado. Deja la bomba apagada. No la arranques solo para probar.'],
    after:['Unusual noise, loss of water, a heat warning, or a trip means the schedule alone cannot explain the stop.','Un ruido extraño, la pérdida de agua, un aviso de calor o un disparo del interruptor indican que el horario por sí solo no explica la parada.'],
    cards:['pump-start-signs'],
  },
  {
    key:'pump-fault-observe',match:/^Save the sound, stop time, restart behavior, and exact message you already noticed\.[\s\S]*It restarted by itself/,
    intro:['It restarted by itself before. Pause automatic starts only with a normal control you can reach safely. A restart does not show the fault is fixed.','Antes arrancó sola. Pausa los arranques automáticos solo con un mando normal que puedas alcanzar con seguridad. Un arranque no indica que se haya resuelto el fallo.'],
    items:[
      ['Save the sound, stop time, how it restarted, and the exact message you saw.','Anota el ruido, la hora de parada, cómo volvió a arrancar y el mensaje exacto que viste.'],
      ['Read the model label from outside if it is safe. Keep the housing closed. Do not test a part.','Lee la etiqueta exterior del modelo si es seguro. Deja la carcasa cerrada. No pruebes ninguna pieza.'],
    ],cards:['equipment-model','pump-symptoms'],
  },
  {
    key:'pump-fault-observe',match:/^Save the sound, stop time, restart behavior, and exact message you already noticed\.(?![\s\S]*It restarted by itself)/,
    items:[
      ['Save the sound, stop time, how it restarted, and the exact message you saw.','Anota el ruido, la hora de parada, cómo volvió a arrancar y el mensaje exacto que viste.'],
      ['Read the model label from outside if it is safe. Keep the housing closed. Do not test a part.','Lee la etiqueta exterior del modelo si es seguro. Deja la carcasa cerrada. No pruebes ninguna pieza.'],
    ],cards:['equipment-model','pump-symptoms'],
  },
  {
    key:'pump-prime-stop',match:/^A pump can overheat if it runs without water/,
    intro:['A pump can overheat if it runs without water.','La bomba puede calentarse demasiado si funciona sin agua.'],
    items:[
      ['Turn it off only from a dry control you can reach safely. If you cannot reach it, stay clear and get help.','Apágala solo desde un mando seco al que puedas llegar sin riesgo. Si no puedes llegar, aléjate y pide ayuda.'],
      ['Leave the pump off and both lids closed until you make the safety checks below.','Deja la bomba apagada y las tapas de la bomba y del filtro cerradas hasta hacer las comprobaciones de seguridad de abajo.'],
    ],
  },
  ...['pump-water-level','air-source'].flatMap(key=>[false,true].filter(falling=>key==='pump-water-level'||!falling).map(falling=>({
    key,match:falling?/^From the deck, look at the skimmer,[\s\S]*If the level keeps falling/:/^From the deck, look at the skimmer,(?![\s\S]*If the level keeps falling)/,
    ordered:true,
    items:[
      ['Look at the skimmer from the deck. It is the opening that catches leaves. Add water if low. Aim for your usual level, often halfway up the opening. Follow the skimmer’s water mark if it has one.','Mira el skimmer desde el borde. Es la abertura que recoge hojas. Si falta agua, añade hasta el nivel habitual, a menudo a mitad de la abertura. Si hay una marca de nivel, respétala.'],
      ['Turn off the pump and its timer. Check that the small flap in the opening swings freely.','Apaga la bomba y su temporizador. Comprueba que la pequeña compuerta de la abertura se mueva libremente.'],
      ['Empty the skimmer basket from the dry deck. Put the basket and cover back. Keep your hands out of the pipes.','Vacía el cesto del skimmer desde el borde seco. Vuelve a poner el cesto y la tapa. No metas las manos en las tuberías.'],
    ],
    ...(falling?{after:['If the level keeps falling, leave the pump off and have the water loss checked.','Si el nivel sigue bajando, deja apagada la bomba y pide que revisen la pérdida de agua.']}:{}),
    cards:['normal-water-level','which-basket'],
  }))),
  ...[false,true].map(conditional=>({
    key:'pump-basket-seal',match:conditional?/^After the skimmer check, look through the clear pump lid/:/^Cut power at the breaker and turn off any controls that can start the pump/,
    ...(conditional?{intro:['After the skimmer check, look through the clear lid from dry ground. Check the basket and seal if you see debris, saw the chamber lose water, or know flow is still weak. If flow came back and the basket stayed full and looks clear, leave the lid closed.','Tras revisar el skimmer, mira por la tapa transparente desde suelo seco. Revisa el cesto y la junta si ves residuos, si viste que la cámara perdía agua o si sabes que el caudal sigue débil. Si volvió el caudal y el cesto sigue lleno y se ve limpio, deja la tapa cerrada.']}:{}),
    ordered:true,
    items:[
      ['**Cut the power.** Switch off the pump breaker and any control that can start the pump. If it ran dry or got hot, let it cool.','**Corta la corriente en el cuadro eléctrico.** Apaga también cualquier mando que pueda arrancar la bomba. Si funcionó en seco o se calentó, deja que se enfríe.'],
      ['**Release pressure first.** Follow the pump and filter manuals. Open only the pump lid after all pressure is gone and a working gauge reads **0 psi**. Leave the filter lid and clamp closed. If you cannot do this safely, leave the pump off and call a pool technician.','**Libera primero la presión.** Sigue los manuales de la bomba y del filtro. Abre solo la tapa de la bomba cuando no quede presión y un manómetro que funcione marque **0 psi**. Deja cerradas la tapa y la abrazadera del filtro. Si no puedes hacerlo con seguridad, deja la bomba apagada y llama a un técnico.'],
      ['**Empty the pump basket.** Keep your hands out of the pump opening behind it.','**Vacía el cesto de la bomba.** No metas las manos en la abertura que queda detrás.'],
      ['**Check the rubber seal under the lid.** It should be clean and lie flat. Use only the lubricant named in your manual.','**Revisa la junta de goma de la tapa.** Debe estar limpia y quedar plana. Usa solo el lubricante que indica el manual.'],
    ],
    cards:['which-basket','filter-air-relief','equipment-model','pump-lid-seal'],
  })),
  {
    key:'pump-prime-restart',match:/^Priming means filling the pump chamber with water/,
    ordered:true,
    items:[
      ['Follow the pump manual to fill the chamber with water. If you need to open the pump lid, do the safety checks above first.','Sigue el manual para llenar de agua el depósito de la bomba. Si necesitas abrir la tapa de la bomba, haz primero las comprobaciones de arriba.'],
      ['Put the basket and lid back. Set the valves as shown in the manual.','Vuelve a colocar el cesto y la tapa. Pon las válvulas en la posición que indique el manual.'],
      ['Stand to the side of the filter as you restart. Look for steady flow at the jets.','Ponte a un lado del filtro al arrancar. Comprueba que el caudal de los chorros sea continuo.'],
    ],
    after:['Turn the pump off if flow fails to return within the time in your manual, stops again, or you see a leak or hear a new noise.','Apaga la bomba si el caudal no vuelve en el plazo del manual, se corta de nuevo, ves una fuga u oyes un ruido nuevo.'],
    cards:['pump-prime','return-jet'],
  },
  {
    key:'pump-flow-clues',match:/^Use what you (?:already saw, or look from a dry spot while the pump is running safely|noticed on the last normal run)/,
    intro:['Leave the pump off if the jets stop, the gauge seems faulty, or pressure passes the safe limit in the manual. Use what you noticed on the last normal run.','Deja la bomba apagada si se cortan los chorros, el manómetro parece fallar o la presión supera el límite seguro del manual. Usa lo que viste en el último ciclo normal.'],
    items:[
      ['**Bubbles keep coming or the pump chamber loses water.** Check the level, flap, baskets, and lid seal first. Look for a drip at the drain plug after shutdown. Only check its seal yourself if your manual shows how to do so with the power off and all pressure gone. If air keeps coming in or flow stops, leave the pump off. A pool technician can check the inlet valves and pipe joints.','**Siguen saliendo burbujas o baja el nivel dentro de la bomba.** Revisa primero el nivel, la compuerta, los cestos y la junta de la tapa. Mira si gotea el tapón de vaciado al apagar la bomba. Revisa su junta solo si el manual muestra cómo hacerlo sin corriente ni presión. Si sigue entrando aire o se corta el caudal, deja apagada la bomba. Un técnico puede revisar las válvulas de entrada y las uniones.'],
      ['**Weak jets and higher pressure.** Compare with your clean filter reading at the same pump speed and in the same Pool or Spa mode. Use the manual to decide when to clean or backwash. A partly closed return valve or a blocked pipe can also raise the pressure.','**Chorros débiles y presión más alta.** Compara con la lectura del filtro limpio a la misma velocidad y en el mismo modo Piscina o Spa. Consulta el manual para saber cuándo limpiar o hacer un lavado a contracorriente. Una válvula de retorno medio cerrada o una tubería tapada también pueden subir la presión.'],
      ['**Weak jets and lower pressure with clean baskets.** Compare at the same pump speed. Check that the marked inlet valves match their normal positions. Leave unknown valves alone. If the jets stay weak, a technician can check the inlet pipe and impeller. The impeller is the part inside the pump that moves water.','**Chorros débiles, presión más baja y cestos limpios.** Compara a la misma velocidad de la bomba. Comprueba si las válvulas de entrada marcadas están en su posición normal. Deja las válvulas desconocidas como están. Si el caudal sigue débil, un técnico puede revisar la tubería de entrada y el impulsor. El impulsor es la pieza que mueve el agua dentro de la bomba.'],
    ],
    cards:['filter-reading','return-jet','pump-weak-jets'],
  },
  {
    key:'equipment-gauge-zero',match:/^Turn off the pump\. Switch off its breaker and any auto start controls/,
    ordered:true,
    items:[
      ['Turn off the pump. Switch off its breaker and any automatic start controls.','Apaga la bomba. Corta la corriente en su interruptor y apaga los mandos de arranque automático.'],
      ['If the tank looks sound and you can reach the air valve safely, stand to the side. Let the pressure out as the manual shows. Keep the lid and clamp closed.','Si el depósito parece estar en buen estado y puedes llegar sin riesgo a la válvula de aire, ponte a un lado. Libera la presión como indica el manual. Deja cerradas la tapa y la abrazadera.'],
      ['Once all pressure is gone, the gauge should read **0 psi**.','Cuando no quede presión, el manómetro debe marcar **0 psi**.'],
    ],
    after:['If it is unsafe to release pressure or the gauge looks wrong, leave the pump off.','Si no puedes liberar la presión con seguridad o el manómetro parece fallar, deja apagada la bomba.'],
    cards:['filter-air-relief'],
  },
  {
    key:'equipment-baseline',match:/^Find the pressure you noted just after cleaning the filter/,
    items:[
      ['Find the pressure you wrote down when the filter was just cleaned. That is your clean reading.','Busca la presión que anotaste justo después de limpiar el filtro. Es tu lectura con el filtro limpio.'],
      ['If the equipment is safe and the gauge works, compare during a normal run. Use the same speed and Pool or Spa mode.','Si el equipo es seguro y el manómetro funciona, compara durante un ciclo normal. Usa la misma velocidad y el mismo modo Piscina o Spa.'],
    ],
    after:['Turn off the pump if pressure rises suddenly, passes the manual’s safe limit, or the jets stop.','Apaga la bomba si la presión sube de golpe, supera el límite seguro del manual o se cortan los chorros.'],
  },
  {
    key:'equipment-gauge-replace',match:/^If you cannot read the gauge, it is damaged/,
    intro:['Keep the pump off until the gauge works.','Deja la bomba apagada hasta que el manómetro funcione.'],
    items:[
      ['Replace the gauge if it is hard to read, damaged, or still above **0 psi** after all pressure is gone. Use the part and steps in the exact filter manual.','Cambia el manómetro si cuesta leerlo, está dañado o sigue por encima de **0 psi** tras liberar toda la presión. Usa la pieza y los pasos del manual de tu filtro.'],
      ['If you cannot confirm that all pressure is gone, leave the gauge, lid, and clamp in place.','Si no puedes confirmar que ya no queda presión, deja el manómetro, la tapa y la abrazadera en su sitio.'],
    ],cards:['filter-air-relief','equipment-model'],
  },
  {
    key:'equipment-pressure-limit',match:/^Find the model on the outside label\. Look up the safe pressure limit/,
    items:[
      ['Find the model on the outside label. Look up the safe pressure limit in that filter manual.','Busca el modelo en la etiqueta exterior. Consulta el límite seguro de presión en el manual de ese filtro.'],
      ['A rise of **8 to 10 psi** over your clean reading often means it is time to clean the filter. The safe pressure limit is a separate number.','Una subida de **8 a 10 psi** sobre la lectura con el filtro limpio suele indicar que toca limpiar. El límite seguro de presión es otro dato.'],
    ],
    after:['If you cannot find and fix the cause of the spike, leave the pump off and ask a pool technician to check the system.','Si no puedes encontrar y corregir la causa de la subida, deja la bomba apagada y pide a un técnico que revise el sistema.'],
    cards:['equipment-model','filter-reading'],
  },
  {
    key:'equipment-pressure-bypass',match:/^If your sand or D\.E\. filter has a RECIRCULATE setting/,
    intro:['Try this only with a sand or D.E. filter that has **RECIRCULATE**, when your manual shows the test and the equipment is safe to run. Keep cartridges in place.','Haz esta prueba solo si tu filtro de arena o de diatomeas tiene **RECIRCULATE**, el manual indica cómo probarlo y el equipo es seguro. Deja los cartuchos en su sitio.'],
    ordered:true,
    items:[
      ['Turn off the pump before moving the valve. Follow the steps in your manual.','Apaga la bomba antes de mover la válvula. Sigue los pasos del manual.'],
      ['Use the jets to compare flow. Stronger jets in RECIRCULATE can point to the filter or its valve.','Compara el caudal en los chorros. Si tienen más fuerza en RECIRCULATE, el problema puede estar en el filtro o su válvula.'],
      ['Turn off the pump again before returning the valve to **FILTER**.','Vuelve a apagar la bomba antes de poner la válvula en **FILTER**.'],
    ],cards:['filter-bypass-test','return-jet'],
  },
  {
    key:'equipment-return-path',match:/^With the pump off, look for a plug or debris at a return jet/,
    intro:['Turn the pump off. Keep the filter, heater, and chlorine feeder closed.','Apaga la bomba. Deja cerrados el filtro, el calentador y el dosificador de cloro.'],
    items:[
      ['From the deck, look for a plug or debris at a return jet.','Desde el borde, mira si hay un tapón o residuos en una boquilla de retorno.'],
      ['Compare labeled return valves with their usual positions. Leave any valve you cannot identify in place.','Compara las válvulas de retorno etiquetadas con sus posiciones habituales. Deja en su sitio las que no puedas identificar.'],
    ],cards:['return-jet'],
  },
  {
    key:'equipment-filter-clean',match:/^Use the steps below and your model’s manual\. Before loosening any lid or clamp/,
    intro:['Follow the guide below for your filter type and the manual for your model. Trapped pressure can blow the lid off.','Sigue la guía de abajo para tu tipo de filtro y el manual de tu modelo. La presión atrapada puede hacer saltar la tapa.'],
    ordered:true,
    items:[
      ['Cut power so the pump cannot start.','Corta la corriente para que la bomba no arranque.'],
      ['Follow the manual to let all pressure out.','Libera toda la presión como indica el manual.'],
      ['Check that a working gauge reads **0 psi** before you loosen a lid or clamp.','Comprueba que un manómetro que funcione marque **0 psi** antes de aflojar la tapa o la abrazadera.'],
    ],cards:['filter-reading','filter-air-relief','filter-cleaning-overview','filter-air-valve-startup'],
  },
  {
    key:'equipment-pressure-recheck',match:/^Follow the manual to restart from the side of the tank/,
    intro:['Stand to the side of the tank and restart as the manual directs.','Ponte a un lado del depósito y reinicia como indica el manual.'],
    items:[
      ['Check that the jets flow as usual and there are no leaks.','Comprueba que los chorros funcionen como siempre y que no haya fugas.'],
      ['If the jets flow normally, there are no leaks, and pressure is near the clean reading, write it down. Note the usual speed and mode.','Si el caudal es normal, no hay fugas y la presión se acerca a la lectura con el filtro limpio, anótala. Apunta la velocidad y el modo habituales.'],
    ],cards:['filter-reading'],
  },
  {
    key:'equipment-pressure-persistent',match:/^Stop the pump\. From dry ground, compare labeled return valves/,
    intro:['Stop the pump. Keep the filter tank closed.','Para la bomba. Deja cerrado el depósito del filtro.'],
    items:[
      ['From dry ground, check labeled return valves against their usual settings. Look for debris at the jets.','Desde suelo seco, compara las válvulas de retorno etiquetadas con sus ajustes habituales. Mira si hay residuos en las boquillas.'],
      ['Oil or scale may need a cleaner approved for your filter. Follow its label and your manual.','El aceite o la cal pueden requerir un limpiador aprobado para tu filtro. Sigue la etiqueta y el manual.'],
    ],
    after:['Get the equipment checked before restarting if pressure stays high, a valve setting is unclear, or the gauge stays above **0 psi** after all pressure is gone.','Pide que revisen el equipo antes de arrancar si la presión sigue alta, no sabes cómo va una válvula o el manómetro sigue por encima de **0 psi** tras liberar toda la presión.'],
    cards:['return-jet','filter-reading','filter-air-relief'],
  },
  {
    key:'equipment-watch',match:/^(?:Keep the tank closed\. During a normal run, if it is safe, watch|During a normal run, watch) for material/,
    intro:['During a normal run, watch for material coming out of a jet.','Durante un ciclo normal, mira si sale material por una boquilla.'],
    items:[
      ['**Material comes out of a jet.** Select **Update observations** and note which jet and what you saw.','**Sale material por una boquilla.** Pulsa **Actualizar observaciones** y apunta cuál era y qué viste.'],
      ['**Dirt is already on the floor or water is cloudy.** Use the matching water problem.','**Ya hay suciedad en el fondo o el agua está turbia.** Elige el problema de agua que corresponda.'],
    ],cards:['filter-media-or-debris','equipment-model'],
  },
  {
    key:'heater-alert-meaning',match:/^Write down the exact code or message[\s\S]*Follow steps 2 through 5 only/,
    intro:['Write down the exact alert and where it appeared: heater, wall panel, or app. Copy the brand and model from the outside label. Look up the alert in the guide for that model.','Anota el aviso exacto y dónde salió: calentador, panel de pared o app. Copia la marca y el modelo de la etiqueta exterior. Busca el aviso en el manual de ese modelo.'],
    items:[
      ['**The guide says low flow or pressure.** Follow steps 2 through 5 only for these alerts. Keep the heat off. Follow the cool-down steps before turning the pump off.','**El manual indica caudal o presión bajos.** Sigue los pasos 2 a 5 solo para esos avisos. Deja apagada la calefacción. Sigue los pasos de enfriamiento antes de apagar la bomba.'],
      ['**The code points to another problem.** Follow the guide for that code.','**El código apunta a otro problema.** Sigue el manual para ese código.'],
      ['**The code is unclear.** Leave the heat off. The maker can help match the code to your model.','**No queda claro qué significa el código.** Deja apagado el calor. El fabricante puede ayudarte a identificar el aviso de tu modelo.'],
    ],cards:['heating-types','equipment-model','heater-code-notes'],
  },
  {
    key:'heater-alert-meaning',match:/^Write down the exact code or message[\s\S]*Return to Diagnosis/,
    intro:['Copy the exact alert and where it appeared. Read the brand and model on the outside label.','Copia el aviso exacto y dónde apareció. Lee la marca y el modelo en la etiqueta exterior.'],
    items:[
      ['Look up the alert in the guide for that model. One code can have more than one cause. Follow the checks the guide gives to owners.','Busca el aviso en el manual de ese modelo. Un mismo código puede tener varias causas. Sigue las comprobaciones que el manual indica para usuarios.'],
      ['If the alert points to low flow or pressure, leave the heat off. Return to **Diagnosis** and answer the first questions again to open the flow checks.','Si el aviso indica caudal o presión bajos, deja apagada la calefacción. Vuelve a **Diagnóstico** y responde de nuevo a las primeras preguntas para ver las revisiones de caudal.'],
    ],cards:['heating-types','equipment-model','heater-code-notes'],
  },
  {
    key:'heater-flow-jets',match:/^From the deck, check the water level\. If it is low, fill the pool to its usual level/,
    ordered:true,
    items:[
      ['**Look from the deck.** If the water is low, fill to the usual level, often halfway up the skimmer opening.','**Mira desde el borde.** Si el nivel está bajo, llena hasta el nivel habitual, a menudo a mitad de la boca del skimmer.'],
      ['**Empty the skimmer basket.** Turn the pump off and pause its timer first. Check that the flap in the opening moves freely.','**Vacía el cesto del skimmer.** Apaga primero la bomba y pausa su temporizador. Comprueba que la compuerta de la abertura se mueva libremente.'],
      ['**Make it safe to open the pump lid.** Cut pump power at the breaker. Let the equipment cool. Use the pump and filter guides to release all pressure. Only open the pump lid when a working gauge reads **0 psi** and no pressure remains. If you cannot let the pressure out safely, leave the pump off and its lid closed.','**Antes de abrir la tapa de la bomba.** Corta la corriente en el cuadro eléctrico. Deja enfriar el equipo. Libera toda la presión según los manuales de la bomba y del filtro. Abre la tapa solo si no queda presión y un manómetro que funcione marca **0 psi**. Si no puedes liberar la presión con seguridad, deja la bomba apagada y la tapa cerrada.'],
      ['**Empty the pump basket.** Put the basket and lid back as your guide shows.','**Vacía el cesto de la bomba.** Vuelve a colocar el cesto y la tapa como indica el manual.'],
    ],cards:['normal-water-level','which-basket','filter-air-relief','pump-lid-seal'],
  },
  {
    key:'heater-flow-jets',match:/^From the deck, check that water is at the normal level/,
    ordered:true,
    items:[
      ['From the deck, check the usual water level, often halfway up the skimmer opening. Add water if it is low.','Desde el borde, comprueba el nivel habitual, a menudo a mitad de la boca del skimmer. Añade agua si está bajo.'],
      ['With the pump and timer off, clear leaves from the skimmer basket. Check that its flap moves freely.','Con la bomba y el temporizador apagados, quita las hojas del cesto del skimmer. Comprueba que la compuerta se mueva libremente.'],
      ['Watch the jets during the next safe run. If the jets are weak or stop, leave the heat off. Use **Update observations** to check the pump first.','Mira los chorros en el próximo ciclo seguro. Si salen con poca fuerza o se cortan, deja apagada la calefacción. Pulsa **Actualizar observaciones** para revisar primero la bomba.'],
    ],cards:['normal-water-level','which-basket','return-jet'],
  },
  {
    key:'heater-filter-pressure',match:/^With the heat off, follow the pump and filter guides for a safe restart/,
    ordered:true,
    items:[
      ['With the heat off, restart the pump as directed in the pump and filter guides. Read the gauge while the pump runs.','Con la calefacción apagada, arranca la bomba como indican los manuales de la bomba y del filtro. Lee el manómetro con la bomba en marcha.'],
      ['Compare with the reading just after cleaning. Use the same pump speed and the same **Pool** or **Spa** mode.','Compara con la lectura de justo después de la limpieza. Usa la misma velocidad y el mismo modo **Piscina** o **Spa**.'],
      ['Clean or backwash when the gauge reaches the point in the filter guide.','Limpia o haz un lavado a contracorriente cuando el manómetro llegue al punto indicado en el manual del filtro.'],
    ],
    after:['If the jets stop or pressure jumps or goes over the safe limit, use a dry control to turn the pump off. Use **Update observations** to check the pump or filter before restarting.','Si se cortan los chorros o la presión sube de golpe o pasa el límite seguro, apaga la bomba desde un mando seco. Pulsa **Actualizar observaciones** para revisar la bomba o el filtro antes de arrancar.'],
    cards:['filter-reading','filter-cleaning-overview','filter-air-valve-startup'],
  },
  {
    key:'heater-filter-pressure',match:/^The gauge shows pressure in psi\. Compare it with the reading/,
    items:[
      ['Read the pressure in psi. Compare with the clean filter reading at the same pump speed and in the same Pool or Spa mode.','Lee la presión en psi. Compárala con la del filtro limpio a la misma velocidad y en el mismo modo Piscina o Spa.'],
      ['If you have no clean reading, check the filter guide. Clean or backwash at the point given in that guide.','Si no tienes una lectura con el filtro limpio, consulta el manual. Limpia o haz un lavado a contracorriente en el punto indicado.'],
    ],
    after:['If pressure rises suddenly or passes the safe limit, turn off the pump from a dry control.','Si la presión sube de golpe o supera el límite seguro, apaga la bomba desde un mando seco.'],
    cards:['filter-reading','filter-cleaning-overview','filter-air-valve-startup'],
  },
  {
    key:'heater-flow-path',match:/^If your pump has more than one speed, use the heating speed set for your pool/,
    items:[
      ['**Pump speed.** Use the speed set for heating if your pump has more than one. The usual filter speed may be too low.','**Velocidad de la bomba.** Si tiene varias velocidades, usa la prevista para calentar. La de filtración habitual puede ser demasiado baja.'],
      ['**Valves and water path.** Check the settings in your installer’s notes. In **Spa** mode, the pump should draw water from the spa and send it back there. If you are unsure about a valve, leave it in place and check the setup guide.','**Válvulas y recorrido del agua.** Comprueba los ajustes indicados por tu instalador. En modo **Spa**, la bomba debe sacar agua del spa y devolverla allí. Si tienes dudas sobre una válvula, déjala en su sitio y consulta el manual de la instalación.'],
    ],cards:['heater-bypass','pool-spa-water-path'],
  },
  {
    key:'heater-flow-path',match:/^A bypass is a pipe that lets water go around the heater/,
    intro:['A bypass pipe lets water go around the heater.','Un tubo de derivación deja que el agua rodee el calentador.'],
    items:[
      ['From dry ground, check that marked valves match the heater setup in your guide. Check the path back to the pool or spa too.','Desde suelo seco, revisa que las válvulas marcadas coincidan con el esquema del calentador. Revisa también el paso de vuelta a la piscina o al spa.'],
      ['Leave valves in place if you cannot identify them. Do not bypass or adjust a safety switch.','Deja en su sitio las válvulas que no puedas identificar. No anules ni ajustes un interruptor de seguridad.'],
    ],cards:['heater-bypass','return-jet','pool-spa-water-path'],
  },
  {
    key:'heater-flow-recheck',match:/^Once water flows steadily and the valves are set for heating/,
    intro:['Try the heat only when flow is steady and the valves are set for heating. Use the normal control and wait the time in your guide. If the guide calls for a reset for this code, do it once.','Prueba la calefacción solo si el caudal es continuo y las válvulas están en su ajuste de calefacción. Usa el mando normal y espera lo que indique el manual. Si pide reiniciar por este código, hazlo una sola vez.'],
    items:[
      ['**The alert clears and heat works.** Open **Verification** and mark the issue fixed.','**Se quita el aviso y el agua se calienta.** Abre **Verificación** y marca el problema como resuelto.'],
      ['**Flow is still weak.** Leave the heat off. Select **Update observations** to check circulation.','**El caudal sigue débil.** Deja la calefacción apagada. Pulsa **Actualizar observaciones** para revisar la circulación.'],
      ['**Flow looks normal, but the alert stays on or comes back.** Turn the heat off. Tell a qualified heater technician the model, exact code, pump speed, and if it happens in **Pool** or **Spa** mode. They can check the flow and switch.','**El caudal parece normal, pero el aviso sigue o vuelve.** Apaga la calefacción. Dile a un técnico cualificado el modelo, el código exacto, la velocidad de la bomba y si pasa en modo **Piscina** o **Spa**. Puede revisar el caudal y el interruptor.'],
    ],
    after:['**Never bypass the flow or pressure switch.**','**Nunca anules el interruptor de caudal o de presión.**'],
    cards:['heater-startup','heater-code-notes'],
  },
  {
    key:'heater-manual',match:/^Read the label on the outside of the heater/,
    intro:['Read the brand and model on the heater’s outside label.','Lee la marca y el modelo en la etiqueta exterior del calentador.'],
    items:[
      ['If an app or wall panel controls it, note that control’s model too.','Si lo controla una app o un panel de pared, anota también el modelo de ese mando.'],
      ['Find the owner’s guide for each.','Busca el manual del usuario de cada equipo.'],
    ],cards:['heating-types','equipment-model'],
  },
  {
    key:'heater-controls',match:/^Use the panel or app that runs the heater/,
    intro:['Leave the heat off if the jets are weak or the display shows a warning. Use the panel or app that runs the heater.','Deja la calefacción apagada si salen chorros débiles o hay un aviso en la pantalla. Usa el panel o la app que controla el calentador.'],
    items:[
      ['**Mode.** Pick **POOL** or **SPA** for the water you want to heat.','**Modo.** Elige **POOL** o **SPA** para el agua que quieres calentar.'],
      ['**Heat and target.** Check that heat is on and the target is above the current water temperature. Use your model’s temperature limits.','**Calefacción y objetivo.** Comprueba que la calefacción esté activa y que el objetivo supere la temperatura actual del agua. Respeta los límites de tu modelo.'],
    ],cards:['heating-controls','pool-spa-water-path'],
  },
  {
    key:'heater-display',match:/^Copy the exact words or letters on the screen/,
    intro:['Copy the exact message or save a photo you already have.','Copia el mensaje exacto o guarda una foto que ya tengas.'],
    items:[
      ['**There is a code.** Write down when it came on. Look it up in the guide for your model.','**Hay un código.** Anota cuándo salió. Búscalo en el manual de tu modelo.'],
      ['**There is no code.** Note if the screen is blank or if it shows waiting, off, or heat on.','**No hay código.** Anota si la pantalla está en blanco o si indica espera, apagado o calefacción activa.'],
    ],cards:['heater-code-notes'],
  },
  {
    key:'heater-last-run',match:/^Use what you already saw\. Did the jets slow down or did the pump turn off/,
    intro:['Use what you already saw. Leave the heat off if the heater keeps stopping before it reaches the target.','Usa lo que ya viste. Deja apagada la calefacción si el calentador se para varias veces antes de llegar al objetivo.'],
    items:[
      ['Note what time the heat stopped. Did the jets slow down or did the pump turn off?','Anota a qué hora dejó de calentar. ¿Se debilitaron los chorros o se apagó la bomba?'],
      ['Write down the mode, target, and water temperature at the time.','Anota el modo, el objetivo y la temperatura del agua en ese momento.'],
    ],cards:['heating-pauses','heater-code-notes'],
  },
  {
    key:'heater-pressure-observed',match:/^Use the last reading from when the pump ran/,
    items:[
      ['Write down your last gauge reading from when the pump ran. Add the clean reading at the same speed if you know it.','Anota la última lectura del manómetro con la bomba en marcha. Añade la lectura con el filtro limpio a la misma velocidad si la sabes.'],
      ['Leave the heater and pump off if you would have to start them just to read the gauge.','Deja apagados el calentador y la bomba si tendrías que arrancarlos solo para leer el manómetro.'],
    ],cards:['filter-reading'],
  },
  {
    key:'heater-thermometer',match:/^Use a pool thermometer from the dry deck/,
    ordered:true,
    items:[
      ['Use a pool thermometer from the dry deck. Measure the pool or spa shown on the screen, after the water has mixed.','Usa un termómetro de piscina desde el borde seco. Mide la piscina o el spa que indica la pantalla después de que se mezcle el agua.'],
      ['Use the same units, **°F** or **°C**, for both readings.','Usa las mismas unidades, **°F** o **°C**, para las dos lecturas.'],
      ['Compare the thermometer with the **current** reading on the screen. The target tells you what the heater is set to reach. Do not use your hand to check the water.','Compara el termómetro con la lectura **actual** de la pantalla. El objetivo indica la temperatura a la que debe llegar el calentador. No uses la mano para comprobar el agua.'],
    ],cards:['heating-temperature','heating-controls'],
  },
  {
    key:'heater-progress',match:/^Once water flow, settings, and any wait are normal/,
    intro:['Check only when flow and settings are normal and the wait has ended.','Comprueba solo si el caudal y los ajustes son normales y ha terminado la espera.'],
    items:[
      ['From the deck, use a pool thermometer. Note the time and water temperature at the start.','Usa un termómetro de piscina desde el borde. Anota la hora y la temperatura al empezar.'],
      ['Check the same pool or spa later in the same run. If it stays cool or stops early, select **Update observations** for the next check.','Vuelve a medir la misma piscina o el mismo spa más tarde en ese ciclo. Si el agua sigue fría o deja de calentar pronto, pulsa **Actualizar observaciones** para saber qué revisar.'],
    ],
    after:['If a warning returns, leave heat off and save the exact code.','Si vuelve un aviso, deja la calefacción apagada y guarda el código exacto.'],
    cards:['heating-temperature','heater-startup','heater-code-notes'],
  },
  {
    key:'heater-after-pause',match:/^When the display says the wait is over/,
    items:[
      ['**Wait ends.** Check if the right pool or spa starts to warm.','**Termina la espera.** Comprueba si empieza a calentarse la piscina o el spa que has elegido.'],
      ['**Still no heat.** Select **Update observations** and enter what the display shows now.','**Sigue sin calentar.** Pulsa **Actualizar observaciones** e indica qué dice ahora la pantalla.'],
      ['**Safety warning or wait lasts longer than the guide allows.** Leave heat off and get help.','**Aviso de seguridad o espera más larga de lo que indica el manual.** Deja apagada la calefacción y pide ayuda.'],
    ],cards:['heating-pauses','heater-startup','heater-code-notes'],
  },
  {
    key:'heater-gas-supply',match:/^If there is no sign of a leak, check the propane tank gauge/,
    intro:['If you smell gas, leave at once and call for help from far away. Leave gas valves and panels alone.','Si huele a gas, aléjate de inmediato y llama desde un lugar seguro. Deja en su sitio las válvulas y los paneles.'],
    items:[
      ['**No signs of a leak and you have propane.** Read the tank gauge only if you can see it safely.','**No hay señales de fuga y usas propano.** Mira el nivel del depósito solo si puedes verlo sin riesgo.'],
      ['**No signs of a leak and gas comes by pipe.** Ask the supplier if service is on.','**No hay señales de fuga y el gas llega por tubería.** Pregunta al proveedor si hay servicio.'],
      ['Note if you already heard a fan or clicks as the heater tried to start.','Anota si ya oíste el ventilador o clics cuando intentó arrancar.'],
    ],cards:['heating-types','heater-startup'],
  },
  {
    key:'heater-air',match:/^Check the air space needed in your guide/,
    items:[
      ['Check how much space the guide says to leave around the unit. With heat off, move loose leaves or objects you can reach from the ground.','Mira cuánto espacio pide el manual alrededor del equipo. Con la calefacción apagada, retira hojas sueltas u objetos que alcances desde el suelo.'],
      ['Keep hands out of the grille. Leave any ice in place.','No metas las manos en la rejilla. Deja el hielo en su sitio.'],
      ['During a safe run, note if the fan starts or you hear a hum. The fan may run before the heater warms the water.','Durante un ciclo seguro, anota si gira el ventilador o se oye un zumbido. El ventilador puede funcionar antes de que se caliente el agua.'],
    ],cards:['heating-pauses','heater-startup'],
  },
  {
    key:'heater-solar',match:/^Look for SOLAR HEAT, COOLING, or a low heat message/,
    items:[
      ['Read the solar control from the ground. Look for **SOLAR HEAT**, **COOLING**, or a low heat message.','Lee el mando solar desde el suelo. Busca **SOLAR HEAT**, **COOLING** o un aviso de calor insuficiente.'],
      ['If you want heat, check that normal heating mode is on. If there is too little sun, wait until the control shows heat is ready.','Si quieres calentar, mira que esté activo el modo normal de calefacción. Si hay poco sol, espera a que el mando indique que hay calor.'],
    ],
    after:['Do not climb to a sensor, force a valve, or disable freeze protection.','No subas a un sensor, fuerces una válvula ni desactives la protección contra heladas.'],
    cards:['heating-pauses','heater-startup'],
  },
  {
    key:'heater-mode',match:/^Check which heater the panel or app calls for/,
    items:[
      ['Pick the pool or spa you want to heat. Check which heater the panel or app calls for.','Identifica la piscina o el spa que quieres calentar. Mira qué calentador activa el panel o la app.'],
      ['Compare the display on each heater. Leave **FILL**, **DRAIN**, and service modes out of the test.','Compara la pantalla de cada calentador. No uses **FILL**, **DRAIN** ni modos de servicio para la prueba.'],
    ],cards:['heating-controls','pool-spa-water-path'],
  },
  {
    key:'heater-mode',match:/^Compare the labels on the pool and spa valves/,
    items:[
      ['Check which mode is on. Compare the labels on the pool and spa valves with the drawing in the guide.','Comprueba qué modo está activo. Compara las etiquetas de las válvulas de la piscina y el spa con el dibujo del manual.'],
      ['Leave the valves in place. Do not use **FILL**, **DRAIN**, or service modes as a test.','Deja las válvulas en su sitio. No uses **FILL**, **DRAIN** ni modos de servicio para probar.'],
    ],cards:['heating-controls','heater-bypass','pool-spa-water-path'],
  },
  {
    key:'heater-mode',match:/^Use the setup guide to see if the pool and spa share a heater/,
    items:[
      ['Look at your setup guide. Check if the pool and spa share a heater.','Mira la guía de tu instalación. Comprueba si la piscina y el spa comparten un calentador.'],
      ['Follow the marked water path from dry ground. Do not use **FILL**, **DRAIN**, or service modes as a test.','Sigue el recorrido marcado del agua desde suelo seco. No uses **FILL**, **DRAIN** ni modos de servicio para probar.'],
    ],cards:['heating-controls','heater-bypass','pool-spa-water-path'],
  },
  {
    key:'heater-controller',match:/^(?:Check the app and the heater panel|Compare the Pool or Spa mode and target)/,
    items:[
      ['Compare the Pool or Spa mode and target on the app and the heater panel.','Compara el modo Piscina o Spa y el objetivo en la app y el panel del calentador.'],
      ['Look for Remote, External, or a similar status in the system guide. If it is still unclear which control is in charge, leave the settings as they are and save what each screen shows. Stay out of service menus.','Busca Remoto, Externo o un estado parecido en el manual. Si sigue sin quedar claro qué mando dirige el equipo, deja los ajustes como están y guarda lo que muestra cada pantalla. No entres en menús de servicio.'],
    ],cards:['heating-controls'],
  },
  {
    key:'heater-schedule',match:/^On the control that runs the heater, check the clock/,
    items:[
      ['Open the control that runs the heater. Check the clock, days, and saved start and stop times.','Abre el mando que controla el calentador. Revisa el reloj, los días y las horas de arranque y parada.'],
      ['Check that heat is on for the right pool or spa.','Comprueba que esté activa la calefacción para la piscina o el spa correcto.'],
      ['**Planned pause.** Wait for the next run.','**Pausa prevista.** Espera al próximo ciclo.'],
      ['**Heat should be on now.** Check the screen and save the message.','**Debería calentar ya.** Mira la pantalla y guarda el mensaje.'],
    ],cards:['heating-controls','heating-pauses'],
  },
  {
    key:'heater-service',match:/^Share the brand and model, the exact code, and what the jets/,
    intro:['Do not keep resetting the heater. Leave covers, wires, gas parts, and refrigerant lines alone.','No reinicies el calentador una y otra vez. No abras tapas ni toques cables, piezas de gas ni tubos de refrigerante.'],
    items:[
      ['Give the technician the brand and model and the exact code.','Dale al técnico la marca, el modelo y el código exacto.'],
      ['Share what you saw at the jets and on the filter gauge. Say if the heater stopped before the water got warm.','Cuenta lo que viste en los chorros y en el manómetro. Di si dejó de calentar antes de que se calentara el agua.'],
    ],cards:['equipment-model','heater-code-notes','filter-reading'],
  },
  {
    key:'pump-schedule',match:/^Check the timer and watch the jets during the next scheduled run/,
    items:[
      ['Read the timer. Watch the jets during the next scheduled run, then update your flow answer.','Lee el temporizador. Observa las boquillas durante el próximo ciclo previsto y actualiza tu respuesta sobre el caudal.'],
      ['If it should be on but does not start, use the stopped-pump check.','Si debería funcionar pero no arranca, usa la comprobación de bomba parada.'],
    ],cards:['equipment-model','pump-start-signs','return-jet'],
  },
  {
    key:'pump-control',match:/^Read the documented schedule or ask the person who set it/,
    items:[
      ['Read the schedule or ask the person who set it. Check only the normal controls you can reach safely from dry ground.','Lee el horario o pregunta a quien lo configuró. Revisa solo los mandos habituales a los que puedes llegar con seguridad desde suelo seco.'],
      ['If it should be on but is not, update your answer. Do not open electrical parts or reset protection that tripped.','Si debería funcionar pero está apagada, actualiza tu respuesta. No abras piezas eléctricas ni vuelvas a activar las protecciones que hayan saltado.'],
    ],cards:['equipment-model','pump-start-signs'],
  },
  {
    key:'pump-control',match:/^From dry ground, note OFF, a timer setting, or the exact error message/,
    intro:['Keep wet or damaged equipment off. Do not restart if wiring is damaged or you smell burning.','Deja apagado el equipo mojado o dañado. No reinicies si hay cables dañados o huele a quemado.'],
    items:[
      ['From dry ground, check whether the screen shows **OFF**, a timer setting, or an error.','Desde suelo seco, mira si la pantalla indica **OFF**, un horario o un error.'],
      ['Write down the exact message.','Copia el mensaje exacto.'],
    ],cards:['equipment-model','pump-symptoms','pump-start-signs'],
  },
  {
    key:'pump-start',match:/^Follow the pump’s manual\. Do not keep resetting a breaker that trips/,
    intro:['Follow the pump manual. Do not keep resetting a breaker that trips.','Sigue el manual de la bomba. No vuelvas a activar repetidamente un interruptor que salte.'],
    after:['Stop the pump if it starts without moving water. This keeps it from running dry.','Para la bomba si arranca sin mover agua. Así evitas que funcione en seco.'],
    cards:['pump-start-signs','pump-symptoms'],
  },
  {
    key:'filterMedia',match:/^Use the filter label and note what comes out of the jets/,
    intro:['Turn the pump off if the filter leaks, pressure is unusual, or equipment looks damaged. Do not open the tank while the pump runs.','Apaga la bomba si el filtro tiene una fuga, la presión no es normal o el equipo parece dañado. No abras el depósito mientras funcione la bomba.'],
    items:[
      ['Use the outside label to identify your filter type and model.','Usa la etiqueta exterior para identificar el tipo y el modelo de filtro.'],
      ['Note what came out of the jets. Possible clues include gritty sand, fine D.E. powder, or other dirt.','Anota qué salió por las boquillas. Algunas pistas son arena granulada, polvo fino de diatomeas u otra suciedad.'],
    ],cards:['equipment-model','filter-media-or-debris'],
  },
  {
    key:'filter-inspect',match:/^A qualified person should check the sand size/,
    intro:['Ask a qualified technician to check the sand filter.','Pide a un técnico cualificado que revise el filtro de arena.'],
    items:[
      ['Check the sand size, the small pipes inside the filter (laterals), and the valve.','Debe comprobar el tamaño de la arena, los tubos colectores del interior y la válvula.'],
      ['Replace only damaged parts. Keep the filter if the only concern is its age.','Cambia solo las piezas dañadas. Conserva el filtro si lo único que preocupa es su antigüedad.'],
    ],cards:['filter-media-or-debris'],
  },
  {
    key:'filter-inspect',match:/^A qualified person should check the D\.E\. grids or elements/,
    intro:['Ask a qualified technician to check the D.E. filter.','Pide a un técnico cualificado que revise el filtro de diatomeas.'],
    items:[
      ['They can check the grids or elements, seals, and connections inside.','Puede revisar las rejillas o elementos, las juntas y las conexiones interiores.'],
      ['Replace only damaged parts. Use the amount of D.E. powder listed for your exact model.','Cambia solo las piezas dañadas. Usa la cantidad de polvo de diatomeas que indica tu modelo.'],
    ],cards:['filter-media-or-debris'],
  },
  {
    key:'filter-inspect',match:/^A qualified person should check the cartridge for tears/,
    intro:['Ask a qualified technician to check the cartridge and its seals.','Pide a un técnico cualificado que revise el cartucho y sus juntas.'],
    items:[
      ['They can look for tears and check that the cartridge and seals sit in place.','Puede buscar roturas y comprobar que el cartucho y las juntas estén bien colocados.'],
      ['Replace only damaged parts.','Cambia solo las piezas dañadas.'],
    ],cards:['filter-media-or-debris'],
  },
  {
    key:'filter-inspect',match:/^Find the filter type and model on its label or manual/,
    items:[
      ['Look for the filter type and model on the label or in the manual.','Busca el tipo y el modelo del filtro en la etiqueta o el manual.'],
      ['Get the inspection steps for your model before opening it.','Consigue los pasos de revisión de tu modelo antes de abrirlo.'],
    ],cards:['equipment-model','filter-media-or-debris'],
  },
  {
    key:'equipment-recheck',match:/^Check that lids, clamps, and valves are in their documented normal positions/,
    ordered:true,
    items:[
      ['Confirm lids, clamps, and valves are in the normal positions shown in the manual.','Comprueba que las tapas, abrazaderas y válvulas estén en las posiciones normales del manual.'],
      ['Follow the startup steps from the side, away from the filter lid.','Sigue los pasos de arranque desde un lado, lejos de la tapa del filtro.'],
    ],
    after:['Stop if flow does not return within the manual’s time limit, you see a leak, or you hear a new noise.','Para si el caudal no vuelve en el plazo del manual, ves una fuga u oyes un ruido nuevo.'],
    cards:['filter-air-valve-startup'],
  },
  {
    key:'filter-clear',match:/^Check that no sand, powder, or dirt keeps returning/,
    items:[
      ['Watch for more sand, powder, or dirt from the jets.','Fíjate si vuelve a salir arena, polvo o suciedad por las boquillas.'],
      ['Check that flow and pressure are back to normal.','Comprueba que el caudal y la presión vuelvan a ser normales.'],
    ],
    after:['If the problem continues, stop the affected equipment and have it checked again.','Si sigue el problema, para el equipo afectado y pide que lo revisen de nuevo.'],
    cards:['filter-media-or-debris','filter-reading'],
  },
  {
    key:'loss-protect',match:/^If water is too low or the pump is not moving water/,
    intro:['Keep away from wet electrical parts. Leave the water in the pool while looking for a leak.','Aléjate de las piezas eléctricas mojadas. Deja el agua en la piscina mientras buscas una fuga.'],
    after:['If water is too low or the pump does not move water, turn the pump and its timer off from a safe, dry control.','Si el nivel está muy bajo o la bomba no mueve agua, apaga la bomba y su temporizador desde un mando seco y seguro.'],
  },
  {
    key:'loss-record',match:/^Mark or photograph the water level from the deck/,
    intro:['Stay on the deck. Mark or photograph the water level and record the time. Do not enter the pool to look for a leak.','Quédate en el borde. Marca o fotografía el nivel del agua y anota la hora. No entres en la piscina para buscar una fuga.'],
    items:[
      ['Note rain, added water, and any swimming or splashing.','Anota la lluvia, el agua de llenado y si hubo baño o salpicaduras.'],
      ['Record the pump mode and whether you cleaned the filter.','Apunta el modo de la bomba y si limpiaste el filtro.'],
    ],cards:['water-loss'],
  },
  {
    key:'loss-compare',match:/^The optional guide explains a 24-hour bucket comparison/,
    intro:['Use the optional **24-hour bucket check** only if you can reach the step from dry ground and can safely pause the equipment listed in the guide. If you cannot, ask a pool technician to check the loss.','Usa la **prueba del cubo de 24 horas** solo si puedes alcanzar el escalón desde suelo seco y parar sin riesgo el equipo indicado en la guía. Si no puedes, pide a un técnico que revise la pérdida.'],
    before:[['Skip the test if water is low or dropping fast, the ground is shifting, freezing is possible, or a treatment needs circulation.','Omite la prueba si hay poca agua o baja rápido, el terreno se mueve, puede helar o un tratamiento necesita circulación.']],
    ordered:true,
    items:[
      ['**Set up.** Use the setup steps in the bucket-test guide.','**Prepara la prueba.** Sigue los pasos de preparación de la guía de la prueba.'],
      ['**Mark.** Mark the water level in the pool and in the bucket.','**Marca.** Señala el nivel del agua en la piscina y en el cubo.'],
      ['**Wait and read.** After 24 hours, compare how far each level fell.','**Espera y lee.** A las 24 horas, compara cuánto bajó cada nivel.'],
    ],
    after:['Use **Update observations** on this issue to save the result.','Pulsa **Actualizar observaciones** en este problema para guardar el resultado.'],
    cards:['bucket-test'],
  },
  {
    key:'loss-wet-watch',match:/^After rain or sprinklers stop, (?:watch for water appearing|note where the water returns)/,
    title:['Track where the water returns','Anota dónde reaparece el agua'],
    intro:['After rain or sprinklers stop, note where the water returns and whether the pump was on. Leave damaged equipment off.','Tras parar la lluvia o el riego, anota dónde reaparece el agua y si la bomba estaba encendida. Deja apagado el equipo dañado.'],
    items:[
      ['Note where the water appears and at what time.','Anota dónde aparece el agua y a qué hora.'],
      ['Note whether the pump was running or off.','Apunta si la bomba estaba en marcha o apagada.'],
    ],
    after:['If the wet spot returns or the pool level falls, arrange a leak check.','Si vuelve a aparecer la zona mojada o baja el nivel de la piscina, pide una revisión de fugas.'],
    cards:['drip-notes'],
  },
  {
    key:'loss-equipment-service',match:/^Stop the pump before any filter-valve change/,
    intro:['Turn off the pump before you move a filter valve. Keep the waste pipe clear.','Apaga la bomba antes de mover una válvula del filtro. Deja libre la tubería de desagüe.'],
    items:[
      ['Find the normal **FILTER** setting in the manual for your filter. Check if the valve is at that setting.','Busca la posición normal **FILTER** en el manual de tu filtro. Comprueba si la válvula está en esa posición.'],
      ['If water still escapes through the waste outlet in **FILTER**, have the valve checked.','Si el agua sigue saliendo por el desagüe en **FILTER**, pide que revisen la válvula.'],
    ],cards:['drip-notes','equipment-model'],
  },
  {
    key:'loss-equipment-service',match:/^Stop the pump before work\. Have a pool technician identify the leak/,
    intro:['Turn the pump off before any work. Do not tighten a joint under pressure, patch a filter tank, or open the pump motor.','Apaga la bomba antes de trabajar. No aprietes una unión a presión, parches el depósito del filtro ni abras el motor de la bomba.'],
    after:['Ask a pool technician to find the leak and use the right seal or part for your model.','Pide a un técnico que encuentre la fuga y use la junta o pieza adecuada para tu modelo.'],
    cards:['drip-notes','equipment-model'],
  },
  {
    key:'loss-fill-stop',match:/^If safely reachable and clearly identified, turn off the hose tap or refill supply/,
    title:['Stop the extra refill water','Detén el llenado de más'],
    intro:['Turn off the hose tap or refill supply only if you know which one it is and can reach it safely.','Cierra el grifo de la manguera o el suministro de llenado solo si sabes cuál es y puedes llegar con seguridad.'],
    items:[
      ['Leave unknown valves, the float, wiring, and the overflow alone.','Deja en su sitio las válvulas que no conozcas, el flotador, el cableado y el rebosadero.'],
      ['If you cannot stop the refill safely, call a pool technician or plumber.','Si no puedes parar el llenado sin riesgo, llama a un técnico de piscinas o a un fontanero.'],
    ],cards:['autofill'],
  },
  {
    key:'loss-fill-watch',match:/^Check that it stops at the intended level/,
    items:[
      ['On the next normal refill, check that water stops at the usual level.','En el próximo llenado normal, mira si el agua se corta al llegar al nivel habitual.'],
      ['If it overfills or keeps running, note the refill type and model. Update this same issue.','Si rebosa o sigue entrando agua, apunta el tipo y modelo de llenado. Actualiza este mismo problema.'],
    ],cards:['autofill'],
  },
  {
    key:'loss-fill-service',match:/^Use the maker’s owner checks/,
    items:[
      ['Follow the checks the maker gives to owners. If needed, ask a technician to check the float valve or sensor.','Sigue las comprobaciones que el fabricante indica para usuarios. Si hace falta, pide a un técnico que revise la válvula del flotador o el sensor.'],
      ['After the fix, watch the next refill. It should stop at the usual level.','Tras corregirlo, observa el próximo llenado. Debe parar en el nivel habitual.'],
    ],
    after:['Confirm the fault before replacing the whole refill unit.','Confirma el fallo antes de cambiar todo el equipo de llenado.'],
    cards:['autofill','equipment-model'],
  },
  {
    key:'loss-fill-monitor',match:/^Do not leave the water running unattended/,
    intro:['Do not leave the refill running unattended. Stop it only with a known supply control you can safely reach.','No dejes el llenado en marcha sin vigilancia. Páralo solo con un mando de suministro conocido y accesible con seguridad.'],
    items:[
      ['Record how the level changes. If it keeps falling, use **Update observations**.','Anota cómo cambia el nivel. Si sigue bajando, pulsa **Actualizar observaciones**.'],
      ['You can also ask a technician to check both the refill and the possible water loss.','También puedes pedir a un técnico que revise tanto el llenado como la posible pérdida de agua.'],
    ],cards:['autofill','water-loss'],
  },
  {
    key:'loss-spa-service',match:/^From normal controls, compare the saved pool\/spa schedule/,
    intro:['A spa and pool may share pipes. The valves help send water to the right place. Use the normal controls and your guide to check the Pool and Spa schedule. Do not use **FILL** or **DRAIN** as a test or guess valve positions.','El spa y la piscina pueden compartir tuberías. Las válvulas ayudan a llevar el agua a cada sitio. Usa los mandos normales y el manual para revisar el horario de Piscina y Spa. No uses **FILL** ni **DRAIN** para probar ni adivines la posición de las válvulas.'],
    items:[
      ['**While the pump runs.** Note both water levels and the mode shown.','**Con la bomba en marcha.** Anota ambos niveles y el modo indicado.'],
      ['**When it stops.** Note whether the spa drops, the pool rises, and when the change starts.','**Cuando se para.** Apunta si baja el spa, si sube la piscina y cuándo empieza el cambio.'],
      ['Ask a technician to check shared valves or possible leaks. After the fix, compare both levels during the next normal off period.','Pide a un técnico que revise las válvulas compartidas o posibles fugas. Tras la reparación, compara ambos niveles durante la siguiente parada normal.'],
    ],cards:['spa-transfer','pool-spa-water-path'],
  },
  {
    key:'verify',match:/^Use Verification to save your progress or confirm the water-loss problem is resolved/,
    title:['Save what you saw','Guarda lo que viste'],
    items:[
      ['Record the latest water level. Note if a wet spot returned or if the refill stopped at the normal level, as relevant to this issue.','Guarda el último nivel del agua. Según el problema, apunta si volvió una zona mojada o si el llenado paró en el nivel habitual.'],
      ['In **Verification**, save your progress or confirm the problem is fixed. Check **Swim Status** before swimming.','En **Verificación**, guarda tu progreso o confirma que resolviste el problema. Revisa el **Estado de baño** antes de nadar.'],
    ],
  },
  {
    key:'high-water-wait',match:/^Wait for the storm to pass and standing water around the pool to drain away/,
    intro:['Wait for the storm to pass and for standing water around the pool to drain. Keep everyone out while lowering the water.','Espera a que pase la tormenta y desaparezca el agua acumulada alrededor de la piscina. Impide el baño mientras bajas el nivel.'],
    items:[
      ['**Floodwater reached the pump or electrical gear.** Leave it off. Have a licensed electrician check it before use.','**El agua de la inundación llegó a la bomba o al equipo eléctrico.** Déjalo apagado. Pide a un electricista autorizado que lo revise antes de usarlo.'],
      ['**The ground is still soaked or groundwater may be high.** Ask a pool professional before lowering the water.','**El suelo sigue empapado o el agua subterránea puede estar alta.** Consulta a un profesional de piscinas antes de bajar el nivel.'],
    ],
  },
  {
    key:'high-water-fill',match:/^If you can reach the control safely, turn off any hose or automatic refill/,
    items:[
      ['If street, yard, or sewer water got into the pool, stop and get professional help with flood cleanup.','Si entró agua de la calle, del jardín o del alcantarillado, detente y pide ayuda profesional para limpiar la piscina.'],
      ['Turn off any hose or autofill adding water only if you can reach its control safely.','Cierra la manguera o el llenado automático si añade agua, solo si puedes llegar a su mando con seguridad.'],
    ],cards:['autofill'],
  },
  {
    key:'high-water-discharge',match:/^Use a route allowed locally\. Keep discharged water away/,
    items:[
      ['Choose a route your local rules allow. Keep the water away from buildings, electrical gear, and other properties.','Elige una ruta permitida por las normas de tu zona. Mantén el agua lejos de edificios, equipo eléctrico y otras propiedades.'],
      ['Use a storm drain or waterway only if your local authority expressly allows it for your pool water.','Usa un sumidero pluvial o un cauce solo si la autoridad local lo permite expresamente para el agua de tu piscina.'],
      ['Check whether rules require you to lower chlorine or other chemicals first.','Comprueba si las normas exigen bajar primero el cloro u otros productos.'],
    ],
  },
];

const card=(en,es,...blocks)=>({title:pair(en,es),blocks});
const prose=(en,es)=>({text:pair(en,es)});
const comparison=(...rows)=>({comparison:rows.map(([labelEn,labelEs,en,es])=>({label:pair(labelEn,labelEs),text:pair(en,es)}))});
export const gearCards={
  'pump-start-signs':card('Is the pump waiting or failing to start?','¿La bomba está en espera o no arranca?',
    prose('Check the timer and use what you have already noticed.','Consulta el temporizador y usa lo que ya observaste.'),
    comparison(
      ['Scheduled off','Apagada por horario','The timer says the next run begins later. Watch the next scheduled run.','El temporizador indica que el próximo ciclo empieza más tarde. Observa el próximo ciclo programado.'],
      ['Should be running','Debería funcionar','The timer calls for a run, but the pump did not start. Save the screen message, model, and any sound you already heard.','El horario indica que debe funcionar, pero no arrancó. Anota el mensaje, el modelo y cualquier ruido que ya hayas oído.'],
      ['Stop signs','Señales de que debes parar','A trip, heat warning, burning smell, wet equipment, or grinding sound calls for a safety check first. Leave the pump off.','Si salta el interruptor, aparece un aviso de calor, huele a quemado, hay equipo mojado o suena un roce, revisa primero la seguridad. Deja apagada la bomba.'],
    )),
  'pump-lid-seal':card('What does the seal under the pump lid look like?','¿Cómo es la junta bajo la tapa de la bomba?',
    prose('Look at the diagram in your pump manual. On many pumps, the seal is a rubber ring that sits in a groove under the clear lid. The part and its position depend on the model.','Mira el dibujo del manual de tu bomba. En muchas bombas, la junta es un aro de goma que encaja en una ranura bajo la tapa transparente. La pieza y su posición dependen del modelo.'),
    comparison(
      ['Lid','Tapa','The clear lid covers the pump basket. The seal sits under it or in the rim of the pump housing.','La tapa transparente cubre el cesto de la bomba. La junta va debajo o en el borde de la carcasa.'],
      ['Seal','Junta','The ring should lie flat in its slot. The manual shows how it fits and which lubricant, if any, to use.','El aro debe quedar plano en su ranura. El manual muestra cómo encaja y qué lubricante usar, si hace falta.'],
    ),
    prose('Only open the pump lid after following the shutdown and pressure steps on your checklist. Keep the filter tank closed.','Abre la tapa de la bomba solo después de seguir los pasos de apagado y presión de tu lista. Deja cerrado el depósito del filtro.')),
  'pump-weak-jets':card('What can weak jets and bubbles tell me?','¿Qué indican los chorros débiles y las burbujas?',
    comparison(
      ['Bubbles keep coming','Siguen saliendo burbujas','Air may be getting in before the pump. A few bubbles when it starts can be normal.','Puede estar entrando aire antes de la bomba. Unas pocas burbujas al arrancar pueden ser normales.'],
      ['Weak jets and higher pressure','Chorros débiles y presión más alta','The filter or the path back to the pool may be slowing the water. Compare at the same speed and mode.','El filtro o el paso de vuelta a la piscina puede frenar el agua. Compara a la misma velocidad y en el mismo modo.'],
      ['Weak jets and lower pressure','Chorros débiles y presión más baja','Too little water may be getting to the pump. Check the water level and use the safe basket steps on your checklist.','Puede estar llegando poca agua a la bomba. Comprueba el nivel del agua y sigue los pasos seguros para los cestos de tu lista.'],
    ),
    prose('Keep the pump off if flow stops, the gauge seems faulty, or pressure goes past the manual’s safe limit.','Deja la bomba apagada si se corta el caudal, el manómetro parece fallar o la presión supera el límite seguro del manual.')),
  'filter-bypass-test':card('Does my filter have a bypass test?','¿Tiene mi filtro una prueba de derivación?',
    prose('Look up your exact model. Some sand and D.E. filters have a valve setting named **RECIRCULATE**. It sends water back to the pool without going through the filter material.','Busca tu modelo exacto. Algunos filtros de arena y de diatomeas tienen un ajuste llamado **RECIRCULATE**. Devuelve el agua a la piscina sin pasar por el material que la filtra.'),
    comparison(
      ['FILTER','FILTER','Water goes through the filter and back to the pool.','El agua pasa por el filtro y vuelve a la piscina.'],
      ['RECIRCULATE','RECIRCULATE','Water goes around the filter and back to the pool. Use this test only when the manual shows it and the system is safe to run.','El agua pasa por fuera del filtro y vuelve a la piscina. Haz la prueba solo si aparece en el manual y es seguro usar el sistema.'],
    ),
    prose('Turn the pump off before every valve change. Leave filter cartridges in place.','Apaga la bomba antes de cada cambio de válvula. Deja los cartuchos del filtro en su sitio.')),
  'filter-media-or-debris':card('Is it filter material or pool debris?','¿Es material del filtro o suciedad de la piscina?',
    {illustration:'filter-cleaning-overview'},
    comparison(
      ['Sand filter','Filtro de arena','Grains from a jet may be filter sand. Note when they appear.','Los granos que salen por una boquilla podrían ser arena del filtro. Anota cuándo aparecen.'],
      ['D.E. filter','Filtro de diatomeas','A fine powder or cloud from a jet may be D.E. powder. D.E. stands for diatomaceous earth.','El polvo fino o la nube que sale de una boquilla puede ser polvo de diatomeas.'],
      ['Cartridge or other debris','Cartucho u otra suciedad','A cartridge traps dirt in its folds. Dirt from a jet may be getting past the filter. Debris already on the floor can have another source.','Un cartucho atrapa suciedad entre sus pliegues. La suciedad que sale por una boquilla podría estar pasando por el filtro. Si ya estaba en el fondo, puede venir de otro sitio.'],
    ),
    prose('Use the outside label to confirm your filter type. Keep the tank closed.','Usa la etiqueta exterior para confirmar el tipo de filtro. Deja el depósito cerrado.')),
  'drip-notes':card('What should I note about a drip?','¿Qué debo anotar sobre un goteo?',
    prose('Use what you already saw. Leave damaged equipment off.','Usa lo que ya viste. Deja apagado el equipo dañado.'),
    comparison(
      ['Where','Dónde','Note the part, pipe, or area. Add a photo you already have.','Anota la pieza, la tubería o la zona. Añade una foto que ya tengas.'],
      ['When','Cuándo','Note the time and whether the pump was on or off. Write down rain, sprinkler use, or heating if it happened then.','Anota la hora y si la bomba estaba encendida o apagada. Apunta si hubo lluvia, riego o calefacción en ese momento.'],
      ['Water level','Nivel del agua','Note whether the pool level was steady or falling.','Anota si el nivel de la piscina se mantuvo o bajó.'],
    )),
  'heater-startup':card('What happens during a normal heater startup?','¿Qué pasa durante un arranque normal del calentador?',
    prose('Check the heater guide for your model’s startup order and allowed wait.','Consulta en el manual el orden de arranque y el tiempo de espera de tu modelo.'),
    comparison(
      ['Gas heater','Calentador de gas','You may hear a fan or clicks before the water warms. If you smell gas, leave at once and call for help from far away.','Puedes oír un ventilador o clics antes de que se caliente el agua. Si huele a gas, aléjate y llama desde un lugar seguro.'],
      ['Heat pump','Bomba de calor','The fan may run before the unit makes heat. It may also wait before restarting or stop to clear frost.','El ventilador puede girar antes de que el equipo caliente. También puede esperar para volver a arrancar o parar para quitar la escarcha.'],
      ['Solar heater','Calentador solar','The control may wait until the panels can add heat. Read the control from the ground.','El mando puede esperar hasta que los paneles puedan aportar calor. Lee el mando desde el suelo.'],
    ),
    prose('If a warning appears or the model’s allowed wait ends and there is still no heat, keep heat off and follow your checklist.','Si aparece un aviso o termina la espera indicada y sigue sin calentar, deja la calefacción apagada y sigue tu lista.')),
  'heater-code-notes':card('Where do I find and record the heater code?','¿Dónde encuentro y anoto el código del calentador?',
    prose('The alert can appear on the heater display, a wall panel, or an app. Copy the exact code from the outside display or save a screenshot.','El aviso puede aparecer en la pantalla del calentador, en un panel de pared o en una app. Copia el código exacto de la pantalla exterior o guarda una captura.'),
    comparison(
      ['Copy the alert','Copia el aviso','Record the exact letters and numbers, where they appeared, and the time.','Apunta las letras y números exactos, dónde salieron y a qué hora.'],
      ['Add what you saw','Añade lo que viste','Write down the Pool or Spa mode, target, water temperature, and if the jets slowed or the pump stopped.','Anota el modo Piscina o Spa, el objetivo, la temperatura del agua y si los chorros perdieron fuerza o la bomba se paró.'],
      ['Check the model','Comprueba el modelo','Use the brand and model from the outside label to look up the alert in the correct guide.','Usa la marca y el modelo de la etiqueta exterior para buscar el aviso en el manual correcto.'],
    )),
  'pool-spa-water-path':card('Where does the water go in Pool and Spa modes?','¿Por dónde va el agua en los modos Piscina y Spa?',
    comparison(
      ['Pool mode example','Ejemplo en modo Piscina','Pool → Pump and heater → Pool jets','Piscina → Bomba y calentador → Boquillas de la piscina'],
      ['Spa mode example','Ejemplo en modo Spa','Spa → Pump and heater → Spa jets','Spa → Bomba y calentador → Boquillas del spa'],
    ),
    prose('These examples show one shared heater setup. Your pool may use separate equipment or a spillover. Follow your setup guide and leave valves in place if you are unsure.','Estos ejemplos muestran una instalación con un calentador compartido. Tu piscina puede tener equipos separados o un rebosadero. Sigue el manual de tu instalación y deja las válvulas como están si tienes dudas.')),
};

export const gearCardAdditions={
  'pump-symptoms':[
    comparison(
      ['Grinding or screeching','Ruido de roce o chirrido','Keep the pump off. Save the sound you already heard for a mechanical check.','Deja apagada la bomba. Describe el ruido que ya oíste para la revisión mecánica.'],
      ['Heat warning or repeated stops','Aviso de calor o paradas repetidas','Note the display and any leaves or blocked vents you can see from a safe distance. Do not touch the motor.','Anota qué dice la pantalla y si ves hojas o rejillas tapadas desde lejos. No toques el motor.'],
      ['Breaker or safety switch trips','Salta el interruptor o la protección','Leave it off and call a licensed electrician. Do not reset the switch.','Déjalo apagado y llama a un electricista autorizado. No vuelvas a activar el interruptor.'],
      ['Air or water loss in the pump','Aire o pérdida de agua en la bomba','Note any bubbles you saw before the pump or at the jets. Keep the pump off if flow stopped.','Anota las burbujas que viste antes de la bomba o en las boquillas. Deja apagada la bomba si se cortó el caudal.'],
    ),
  ],
  'heating-pauses':[
    comparison(
      ['Example note','Ejemplo de anotación','3:15 pm · Spa mode · water 90 °F · jets slowed · copied display code. Record your own readings and exact code.','15:15 · modo Spa · agua a 32 °C · bajó la fuerza de los chorros · código de pantalla anotado. Guarda tus lecturas y el código exacto.'],
    ),
  ],
  'heating-temperature':[
    comparison(
      ['Current water · example','Agua actual · ejemplo','81 °F (27 °C). Compare this value with the pool thermometer.','27 °C (81 °F). Compara este dato con el termómetro de piscina.'],
      ['Target · example','Objetivo · ejemplo','86 °F (30 °C). This is the set point in the example.','30 °C (86 °F). Es el ajuste elegido en el ejemplo.'],
    ),
  ],
  'autofill':[
    comparison(
      ['Water supply','Suministro de agua','A hose tap or a marked supply line feeds the refill. Use only the known control.','Un grifo de manguera o una línea de suministro marcada alimenta el llenado. Usa solo el mando conocido.'],
      ['Float or sensor','Flotador o sensor','This part tells the system when to add or stop water. Look at your exact manual to find it.','Esta pieza indica al sistema cuándo añadir o cortar el agua. Mira el manual de tu modelo para encontrarla.'],
      ['Pool level','Nivel de la piscina','Watch for the refill to stop at the normal line.','Comprueba que el llenado se detenga en el nivel habitual.'],
    ),
  ],
  'bucket-test':[
    comparison(
      ['Pool mark','Marca de la piscina','Mark the water line on the outside of the bucket.','Marca el nivel del agua en la parte exterior del cubo.'],
      ['Bucket mark','Marca del cubo','Mark the water line just inside the bucket. Use the built-in step described in the setup instructions.','Marca el nivel del agua en la parte interior del cubo. Usa el escalón fijo que indican las instrucciones de preparación.'],
    ),
  ],
  'spa-transfer':[
    comparison(
      ['Normal Spa cycle','Ciclo normal del spa','Spa → Pump → Spa','Spa → Bomba → Spa'],
      ['Possible flow back with pump off','Posible vuelta de agua con la bomba apagada','Raised spa ↓ water level · Pool ↑ water level','Spa elevado ↓ nivel de agua · Piscina ↑ nivel de agua'],
    ),
  ],
};

export default gearEdits;
