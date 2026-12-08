// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const edit=(key,match,title,items,{intro,after,ordered=false,cards}={})=>({key,match,title,items,intro,after,ordered,cards});
export const chemTreatmentCopy=[
 edit('chem-ph',/^Use pH increaser for a confirmed low result/,['Adjust pH, then test again','Ajusta el pH y vuelve a medir'],[
   ['**If pH is high:** Use a pH decreaser once you confirm the reading.','**Si el pH está alto:** Usa un reductor de pH cuando confirmes el resultado.'],
   ['**If pH is low:** Use a pH increaser once you confirm the reading.','**Si el pH está bajo:** Usa un elevador de pH cuando confirmes el resultado.'],
   ['**If the result may be wrong:** Confirm it with a test that works at your chlorine level.','**Si dudas del resultado:** Confírmalo con una prueba válida para tu nivel de cloro.'],
   ['Enter your test result and pool size in gallons below. Use the starting dose from the label. One dose may leave pH short of the target.','Introduce abajo el resultado y el volumen en galones. Usa la dosis inicial de la etiqueta. Es posible que una dosis no baste para llegar al objetivo.'],
   ['Add the pH product on its own. Let it mix for the time on the label. Test pH before adding more.','Añade el producto de pH por separado. Deja que se mezcle el tiempo de la etiqueta. Mide el pH antes de añadir más.'],
 ],{cards:['ph','balance-measurements']}),
 edit('balance-method',/^Check the test maker’s instructions/ ,['Confirm the reading before adding anything','Confirma el resultado antes de añadir nada'],[
   ['Check the kit’s range and the conditions that can affect the test.','Comprueba el rango de la prueba y qué condiciones pueden alterar el resultado.'],
   ['Wait for any product to finish mixing. Then take a fresh sample.','Espera a que el producto termine de mezclarse. Después, toma una muestra nueva.'],
   ['If the result is off the chart, use a test that can read it. Do not guess a number or water down the sample on your own.','Si el valor está fuera de escala, usa una prueba con el rango adecuado. No inventes un valor ni diluyas la muestra por tu cuenta.'],
 ],{ordered:true,cards:['water-tests','balance-measurements','test-range-example']}),
 edit('balance-label',/^Use a product labeled for this correction/,['Read the label before adding a product','Lee la etiqueta antes de añadir un producto'],[
   ['Choose a product made for this job and safe for your pool.','Elige un producto indicado para esta corrección y adecuado para tu piscina.'],
   ['Check the starting range, how much the reading needs to change, the product strength and the dose for your pool size.','Revisa el rango inicial, cuánto debe cambiar el valor, la concentración del producto y la dosis para el volumen de tu piscina.'],
   ['Add each product on its own. If you cannot confirm the dose on the label, wait before adding it.','Añade cada producto por separado. Si no puedes confirmar la dosis en la etiqueta, espera antes de añadirlo.'],
 ],{cards:['balance-targets','chemical-label']}),
 edit('balance-retest',/^Follow the product’s full mixing and retest time/,['Wait, retest and save the result','Espera, vuelve a medir y guarda el resultado'],[
   ['Wait the full mixing and retest time on the label.','Respeta el tiempo completo de mezcla y espera de la etiqueta.'],
   ['Test chlorine, pH and the reading you changed. Save them in Test My Water.','Mide el cloro, el pH y el valor que ajustaste. Guarda los resultados en Analizar mi agua.'],
   ['Open **Update observations** and select your new test.','Abre **Actualizar observaciones** y selecciona el análisis nuevo.'],
 ],{ordered:true,cards:['water-tests']}),
 edit('balance-retest',/^If you replaced water as part of the correction/,['Retest after any water change','Vuelve a medir si cambiaste el agua'],[
   ['If you replaced water, follow the mixing and wait times for that step.','Si cambiaste parte del agua, respeta los tiempos de mezcla y espera de ese paso.'],
   ['Test the reading you corrected. Save the new result.','Mide el valor que ajustaste. Guarda el resultado nuevo.'],
 ],{ordered:true,cards:['water-tests']}),
 edit('balance-wait',/^Do not stack another dose/,['Wait before you add more','Espera antes de añadir más'],[
   ['Check the label for mixing, dissolving and retest times.','Comprueba en la etiqueta los tiempos de mezcla, disolución y espera.'],
   ['Keep water moving safely as the label directs.','Mantén una circulación segura según la etiqueta.'],
   ['Wait the full time. Then test and save a fresh result.','Espera todo el tiempo indicado. Después, mide y guarda el resultado nuevo.'],
 ],{intro:['Let the last dose finish before you add any more.','Deja que termine de actuar la dosis anterior antes de añadir más.'],ordered:true}),
 edit('balance-profile',/^Use the surface\/equipment maker’s guidance/,['Save the right target for this pool','Guarda el objetivo adecuado para esta piscina'],[
   ['Check the guidance for your pool surface and equipment. Check the label of a product that fits your pool.','Consulta las indicaciones del revestimiento y del equipo. Revisa la etiqueta de un producto adecuado para tu piscina.'],
   ['Save the confirmed range in Settings. Then update this problem.','Guarda el rango confirmado en Ajustes. Después, actualiza este problema.'],
   ['Use your own pool’s target. Wait if you cannot confirm the dose.','Usa el objetivo de tu piscina. Espera si no puedes confirmar la dosis.'],
 ],{ordered:true,cards:['balance-targets']}),
 edit('balance-correct',/^Use an alkalinity increaser/,['Raise low alkalinity','Sube la alcalinidad baja'],[
   ['Use a product that raises alkalinity. Check that the label covers your pool and the measured change.','Usa un producto que suba la alcalinidad. Comprueba que la etiqueta cubra tu piscina y el cambio medido.'],
   ['Follow its dose, mixing time and pH checks.','Respeta la dosis, el tiempo de mezcla y los controles de pH.'],
 ],{cards:['alkalinity','chemical-label']}),
 edit('balance-correct',/^Use only directions that cover lowering alkalinity/,['Lower high alkalinity','Baja la alcalinidad alta'],[
   ['Use a label that tells you how to lower alkalinity at your current pH.','Usa una etiqueta que explique cómo bajar la alcalinidad con tu pH actual.'],
   ['Acid lowers pH as well. Stop at the pH limit on the label. Then test again.','El ácido también baja el pH. Para al llegar al límite de pH de la etiqueta. Luego vuelve a medir.'],
   ['Use the product’s alkalinity directions for this step. The pH calculator gives a dose for a different job.','Sigue las instrucciones del producto para la alcalinidad. La calculadora de pH sirve para otro ajuste.'],
 ],{cards:['alkalinity','chemical-label']}),
 edit('balance-correct',/^Use a compatible calcium-hardness increaser/,['Raise low calcium hardness','Sube la dureza cálcica baja'],[
   ['Choose a calcium hardness raiser that fits your pool. Check its exact strength.','Elige un elevador de dureza cálcica que sirva para tu piscina. Comprueba su concentración exacta.'],
   ['Follow the label for how to add it and how long to wait before using other products.','Sigue la etiqueta para aplicarlo y saber cuánto esperar antes de usar otros productos.'],
   ['Mix or dissolve the product first only if its label tells you to.','Mezcla o disuelve el producto de antemano solo si lo indica su etiqueta.'],
 ],{cards:['calcium-hardness','chemical-label']}),
 edit('balance-correct',/^Use a stabilizer labeled for this outdoor pool/,['Raise low stabilizer','Sube el estabilizante bajo'],[
   ['Choose a stabilizer labeled for your outdoor pool.','Elige un estabilizante indicado para tu piscina al aire libre.'],
   ['Use the product strength, the confirmed rise in CYA and your actual pool size in gallons to find the dose.','Usa la concentración, el aumento de CYA confirmado y el volumen real en galones para calcular la dosis.'],
   ['Follow the label for adding it, letting it dissolve, running the filter and testing again. Wait the full time before adding more.','Sigue la etiqueta para añadirlo, dejar que se disuelva, usar el filtro y volver a medir. Respeta el tiempo completo antes de añadir más.'],
 ],{ordered:true,cards:['stabilizer-care','stabilizer-test','chemical-label']}),
 edit('balance-source',/^Review calcium products/,['Check what may be raising calcium','Comprueba qué puede subir el calcio'],[
   ['Check calcium products, cal-hypo chlorine and calcium in your fill water.','Revisa los productos con calcio, el hipoclorito cálcico y el calcio del agua de relleno.'],
   ['Check pH and alkalinity against the guidance for your pool’s finish and equipment.','Compara el pH y la alcalinidad con las indicaciones del revestimiento y del equipo.'],
   ['A stain preventer or a lower pH leaves the calcium in the water.','Un producto antimancha o un pH más bajo deja el calcio en el agua.'],
 ],{cards:['calcium-hardness','fill-water-test']}),
 edit('balance-source',/^Review stabilizer products/,['Check what may be raising stabilizer','Comprueba qué puede subir el estabilizante'],[
   ['Check stabilizer products and chlorine that contains dichlor or trichlor.','Revisa los estabilizantes y los productos con dicloro o tricloro.'],
   ['Pause added stabilizer (CYA). Keep using a chlorine supply that fits your pool.','No añadas más estabilizante (CYA). Mantén un aporte de cloro adecuado para tu piscina.'],
   ['Wait for the full dissolving time of the last product. Then test CYA again.','Espera a que el último producto se disuelva por completo. Después, vuelve a medir el CYA.'],
 ],{ordered:true,cards:['stabilizer-care','stabilizer-test']}),
 edit('balance-exchange',/^Water replacement may be part of a confirmed correction/,['Check whether you can replace water safely','Comprueba si puedes cambiar agua sin riesgo'],[
   ['Read your pool guide. Check the groundwater level and test your fill water. Check local rules for where pool water can go.','Revisa las instrucciones de la piscina, el nivel de agua subterránea, el análisis del agua de relleno y las normas locales de vertido.'],
   ['Compare the estimate with the amount your pool guide allows. If the amount is too large or the safe limit is unclear, leave the water in place.','Compara la estimación con la cantidad que permite la guía de tu piscina. Si es demasiado grande o el límite no está claro, deja el agua en su lugar.'],
 ],{intro:['Do not lower an in-ground pool if groundwater is high or unknown. Ask a pool contractor to assess it if water must be removed.','No bajes el nivel de una piscina enterrada si el agua subterránea está alta o no sabes su nivel. Si hay que retirar agua, pide una evaluación a un contratista de piscinas.'],cards:['fill-water-test','water-exchange-plan']}),
 edit('balance-cya-use',/^For a spa or hot tub/,['Check if stabilizer fits your pool','Comprueba si tu piscina necesita estabilizante'],[
   ['**Spa or hot tub:** Skip stabilizer (CYA) and stabilized chlorine.','**Spa o jacuzzi:** Evita el estabilizante (CYA) y el cloro estabilizado.'],
   ['**Indoor pool or unsure:** Check what your pool uses to kill germs. Read your equipment guide before you add stabilizer.','**Piscina cubierta o equipo sin identificar:** Comprueba el desinfectante y la guía del equipo antes de añadir estabilizante.'],
   ['If the saved goal does not fit your pool, update it.','Actualiza el objetivo guardado si no corresponde a tu piscina.'],
 ],{cards:['stabilizer-care']}),
 edit('balance-cya-use',/^Do not add CYA to reach an everyday target/,['Keep stabilizer low during this cleanup','Mantén bajo el estabilizante durante esta limpieza'],[
   ['Use the stabilizer (CYA) limit in this cleanup plan. Hold off on adding CYA while the plan needs it low.','Respeta el límite de estabilizante (CYA) del plan de limpieza. No añadas CYA mientras el plan exija un nivel bajo.'],
   ['Finish the treatment before you review your usual target.','Termina el tratamiento antes de revisar tu objetivo habitual.'],
 ],{cards:['stabilizer-care']}),
 edit('balance-load',/^Skim reachable leaves and debris from the deck/,['Keep swimmers out and remove debris','Mantén a todos fuera del agua y retira los residuos'],[
   ['Skim leaves and loose debris you can reach from the deck.','Retira con la red las hojas y los restos que alcances desde el borde.'],
   ['Check that water moves normally and the equipment is safe to run.','Comprueba que el agua circule con normalidad y que sea seguro usar el equipo.'],
   ['For an indoor pool, check that the required fresh air is coming in. Move away if you notice fumes or irritation.','En una piscina cubierta, comprueba que entre el aire fresco necesario. Aléjate si notas vapores o irritación.'],
 ],{cards:['combined-chlorine']}),
 edit('balance-cc',/^Check the exact compatible product’s combined-chlorine directions/,['Find the correct combined-chlorine directions','Busca las instrucciones para el cloro combinado'],[
   ['Before adding anything, check the exact product label for combined chlorine. Check that the product fits your pool.','Antes de añadir nada, busca en la etiqueta las instrucciones para el cloro combinado. Comprueba que el producto sirva para tu piscina.'],
   ['Use the difference between total and free chlorine to read the test result. Use product directions to choose a dose.','Usa la diferencia entre el cloro total y el libre para leer el resultado. Usa las instrucciones del producto para elegir la dosis.'],
   ['Do not use the routine chlorine calculator to plan a shock treatment.','No uses la calculadora de cloro habitual para preparar un tratamiento de choque.'],
 ],{cards:['combined-chlorine','test-range']}),
 edit('balance-cc',/^Follow that product’s combined-chlorine directions/,['Use the label for combined chlorine','Sigue la etiqueta para el cloro combinado'],[
   ['Follow the product’s dose, wait times and limits for when you can swim.','Respeta la dosis, los tiempos de espera y los límites para volver al agua.'],
   ['Choose the dose from the label. The routine chlorine calculator is for a different job.','Elige la dosis según la etiqueta. La calculadora de cloro habitual sirve para otro ajuste.'],
   ['Keep products separate.','Mantén los productos separados.'],
 ],{cards:['combined-chlorine','test-range','chemical-label']}),
 edit('balance-trend',/^Save a suitable test after the product’s required mixing time/,['Save a test you can compare','Guarda un análisis que puedas comparar'],[
   ['Wait for the product to mix for the full time on its label. Then test and save the result.','Espera todo el tiempo de mezcla de la etiqueta. Luego mide y guarda el resultado.'],
   ['Write down what you added, how much and when.','Anota qué añadiste, cuánto y cuándo.'],
   ['Note more swimmers, sunlight, rain, a refill or changes to your salt system.','Anota si hubo más bañistas, sol, lluvia, un relleno o cambios en el clorador salino.'],
 ],{after:['Follow the advice for today’s result. If chlorine is low, act on it now.','Sigue las indicaciones del resultado de hoy. Si el cloro está bajo, actúa ahora.'],cards:['chlorine-demand','overnight-chlorine']}),
 edit('chem-kit',/^Use a fresh test strip or a kit with unexpired supplies/,['Choose a test that can read your level','Elige una prueba que mida tu nivel'],[
   ['Use a fresh test strip or a kit with supplies that are in date.','Usa una tira nueva o un kit con material sin caducar.'],
   ['If your last result was off the chart, choose a test that can read it. Dilute the sample only if your kit explains how.','Si el último resultado quedó fuera de escala, elige una prueba con el rango adecuado. Diluye la muestra solo si tu kit indica cómo.'],
   ['If you cannot confirm it at home, a pool shop can test a fresh sample. Note what you added and when.','Si no puedes confirmarlo en casa, una tienda de piscinas puede analizar una muestra nueva. Anota qué añadiste y cuándo.'],
 ],{cards:['test-range','test-range-example']}),
 edit('chem-save',/^If you recently added chemicals, follow the mixing and waiting times/,['Test your water and save the results','Mide el agua y guarda los resultados'],[
   ['Follow the last product’s full mixing and wait times. Take a fresh sample.','Respeta todos los tiempos de mezcla y espera del último producto. Toma una muestra nueva.'],
   ['Follow the kit instructions. Read the result at the time shown.','Sigue las instrucciones del kit. Lee el resultado en el momento indicado.'],
   ['Save free chlorine, total chlorine and pH.','Guarda el cloro libre, el cloro total y el pH.'],
   ['Test stabilizer (CYA) if you do not have a recent result and do not know whether it is in the water.','Mide el estabilizante (CYA) si no tienes un resultado reciente y no sabes si está presente en el agua.'],
 ],{ordered:true,cards:['water-tests','test-range']}),
 edit('chem-feed',/^Stop adding chlorine by hand/,['Pause chlorine additions','Pausa el aporte de cloro'],[
   ['Stop adding chlorine by hand.','Deja de añadir cloro a mano.'],
   ['If you use a feeder or a salt unit, use its normal controls to turn down or pause the supply. Follow its manual.','Si usas un dosificador o un clorador salino, reduce o pausa el aporte con sus mandos habituales. Sigue el manual.'],
   ['Leave the feeder closed.','Deja el dosificador cerrado.'],
 ],{ordered:true}),
 edit('chem-retest',/^Keep normal filtration running if the equipment is safe/,['Wait, retest and save the results','Espera, vuelve a medir y guarda los resultados'],[
   ['Keep the filter running only if the equipment is safe and water moves normally.','Mantén el filtro en marcha solo si el equipo es seguro y el agua circula con normalidad.'],
   ['Wait the full mixing and waiting times on the label.','Respeta todo el tiempo de mezcla y espera de la etiqueta.'],
   ['Test free chlorine, total chlorine and pH. Use a method that can read the level you expect. Save your results here.','Mide el cloro libre, el cloro total y el pH. Usa un método apto para el nivel que esperas. Guarda aquí los resultados.'],
 ],{after:['For this plan, leave the water in place and skip neutralizer.','Para este plan, deja el agua en la piscina y no uses neutralizante.'],ordered:true,cards:['test-range','test-range-example']}),
 edit('verify',/^If chlorine is still above target, keep additions paused/,['Check the new chlorine result','Comprueba el nuevo nivel de cloro'],[
   ['**Still above target:** Keep the supply paused. Follow your updated plan.','**Por encima del objetivo:** Mantén el aporte en pausa. Sigue el plan actualizado.'],
   ['**Back in range:** Follow your equipment manual to resume your usual chlorine supply.','**Dentro del rango:** Sigue el manual del equipo para volver al aporte habitual de cloro.'],
   ['Save your progress in **Verification**. Check **Swim Status** before anyone swims.','Guarda el progreso en **Verificación**. Consulta el **Estado de baño** antes de que nadie entre al agua.'],
 ]),
 edit('chem-ph',/^Use your saved free chlorine, pH, and stabilizer/,['Check the water before adding chlorine','Comprueba el agua antes de añadir cloro'],[
   ['Review your saved free chlorine, pH and stabilizer (CYA).','Revisa el cloro libre, el pH y el estabilizante (CYA) guardados.'],
   ['If the chlorine label calls for a pH change, use the pH product as directed. Let it mix and test again before adding chlorine.','Si la etiqueta del cloro pide ajustar el pH, sigue las instrucciones del producto de pH. Deja que se mezcle y vuelve a medir antes de añadir cloro.'],
   ['Change alkalinity or stabilizer only if the test shows a need.','Ajusta la alcalinidad o el estabilizante solo si el análisis lo indica.'],
   ['Choose a chlorine target that fits your pool, CYA and the label.','Elige un objetivo de cloro que se ajuste a tu piscina, al CYA y a la etiqueta.'],
 ],{ordered:true,cards:['chlorine-target','ph']}),
 edit('chem-ph',/^Compare your measured pH with the starting range on the chlorine label/,['Check pH before adding chlorine','Comprueba el pH antes de añadir cloro'],[
   ['Compare your test result with the starting pH range on the chlorine label.','Compara el resultado del análisis con el rango inicial de pH de la etiqueta del cloro.'],
   ['If you need to adjust pH, use the dose on that product’s label for your pool size.','Si tienes que ajustar el pH, usa la dosis que indica la etiqueta de ese producto para el volumen de tu piscina.'],
   ['Add it on its own. Run the pump safely for the mixing time on the label. Test pH again before adding chlorine.','Añádelo por separado. Mantén la bomba en marcha de forma segura durante el tiempo de mezcla de la etiqueta. Vuelve a medir el pH antes de añadir cloro.'],
 ],{ordered:true,cards:['ph','chemical-label']}),
 edit('chem-clean',/^From the deck, skim out leaves and debris/,['Remove dirt and check for algae','Retira la suciedad y busca algas'],[
   ['Skim leaves and debris from the deck.','Retira hojas y residuos con una red desde el borde.'],
   ['Brush the walls, steps and floor. Use a brush made for your pool’s surface.','Cepilla las paredes, los escalones y el fondo. Usa un cepillo adecuado para el revestimiento de tu piscina.'],
   ['Vacuum any dirt that has settled.','Aspira la suciedad que haya quedado en el fondo.'],
 ],{after:['If you see algae, use **Update observations** before adding chlorine. Follow the plan for algae.','Si ves algas, usa **Actualizar observaciones** antes de añadir cloro. Sigue el plan para las algas.'],ordered:true}),
 edit('chem-repeat',/^Check the last dose against/,['Find what is using up chlorine','Averigua qué consume el cloro'],[
   ['Compare your last dose with the strength on the label, your pool size and the chlorine target.','Compara la última dosis con la concentración de la etiqueta, el volumen de la piscina y el objetivo de cloro.'],
   ['Check that you waited the full time on the label before testing again. Use the same test and check its range.','Comprueba que esperaste todo el tiempo de la etiqueta antes de volver a medir. Usa la misma prueba y revisa su rango.'],
   ['Look for new algae, haze or debris. Check pump hours, your chlorine supply and stabilizer (CYA).','Busca algas nuevas, turbidez o residuos. Revisa las horas de la bomba, el aporte de cloro y el estabilizante (CYA).'],
 ],{after:['If chlorine falls again, use **Update observations** before repeating treatment.','Si el cloro vuelve a bajar, usa **Actualizar observaciones** antes de repetir el tratamiento.'],ordered:true,cards:['chlorine-demand','overnight-chlorine','test-range']}),
 edit('chem-boost',/^For this routine correction, choose a compatible pool chlorine product/,['Choose a chlorine dose','Elige una dosis de cloro'],[
   ['Choose a chlorine product that fits your pool. Match the strength on the bottle or bag.','Elige un producto con cloro adecuado para tu piscina. Comprueba la concentración del envase.'],
   ['Use your pool size, current free chlorine and confirmed target to find the amount. Follow the dose on the label.','Usa el volumen de la piscina, el cloro libre actual y el objetivo confirmado para calcular la cantidad. Sigue la dosis de la etiqueta.'],
   ['Wear the protection on the label. Add each product on its own. Follow its directions for adding and mixing.','Usa la protección indicada en la etiqueta. Añade cada producto por separado. Sigue sus indicaciones de aplicación y mezcla.'],
 ],{ordered:true,cards:['chlorine','chemical-label']}),
 edit('chem-retest',/^Run the working pump and filter to mix the treatment/,['Let it mix, then test again','Deja que se mezcle y vuelve a medir'],[
   ['Use the pump and filter if both work safely. Follow the full mixing and wait times on the label.','Usa la bomba y el filtro si funcionan de forma segura. Respeta todo el tiempo de mezcla y espera de la etiqueta.'],
   ['Test free chlorine and pH before you add more.','Mide el cloro libre y el pH antes de añadir más.'],
   ['If chlorine stays low or drops again soon, look for the cause before you repeat the treatment.','Si el cloro sigue bajo o vuelve a bajar pronto, busca la causa antes de repetir el tratamiento.'],
 ],{ordered:true,cards:['chlorine-demand']}),
 edit('chem-delivery',/^With normal circulation, check that the salt chlorine generator/,['Check your salt system’s chlorine supply','Revisa el aporte de cloro del sistema salino'],[
   ['With normal flow, check that the salt unit makes chlorine. Follow its manual if it shows a salt or flow alert.','Con caudal normal, comprueba que el clorador salino produzca cloro. Sigue su manual si muestra un aviso de sal o caudal.'],
   ['Keep the safety switch in place. Change the output or pump run time a little at a time as the manual directs.','No anules el interruptor de seguridad. Ajusta poco a poco la producción o las horas de la bomba, como indique el manual.'],
   ['Test again at the stated time. Check that chlorine holds at your target.','Vuelve a medir en el plazo indicado. Comprueba que el cloro se mantenga en el objetivo.'],
 ],{ordered:true,cards:['salt-control-location','salt-system']}),
 edit('chem-delivery',/^Check your normal chlorine supply/,['Check your usual chlorine supply','Revisa tu aporte habitual de cloro'],[
   ['**Feeder:** Use its manual to check the product. Change the output or pump hours a little at a time as directed.','**Dosificador:** Usa su manual para comprobar el producto. Ajusta poco a poco el aporte o las horas de la bomba según las indicaciones.'],
   ['**By hand:** Check when you add chlorine and how much the label allows.','**A mano:** Revisa cuándo añades cloro y cuánto permite la etiqueta.'],
   ['Test again at the stated time. Check that chlorine holds at your target.','Vuelve a medir en el plazo indicado. Comprueba que el cloro se mantenga en el objetivo.'],
 ],{cards:['chlorine-target','chemical-label']}),
 edit('chem-retest',/^After the label’s mixing and waiting time/,['Wait, then save a new water test','Espera y guarda un análisis nuevo'],[
   ['Follow the full mixing and wait times on the label.','Respeta todo el tiempo de mezcla y espera de la etiqueta.'],
   ['Use a suitable test for free chlorine, total chlorine and pH. Measure stabilizer (CYA) too, unless you know the water has none.','Usa una prueba adecuada para el cloro libre, el cloro total y el pH. Mide también el estabilizante (CYA), salvo que sepas que el agua no contiene.'],
   ['Save the results in Test My Water.','Guarda los resultados en Analizar mi agua.'],
 ],{ordered:true,cards:['water-tests','test-range']}),
 edit('chem-profile',/^Check whether chlorine comes from liquid or granules/,['Set how your pool gets chlorine','Configura cómo recibe cloro tu piscina'],[
   ['Check whether you use liquid or granules, a feeder, or a salt system.','Comprueba si usas cloro líquido o granulado, un dosificador o un sistema salino.'],
   ['Choose the right type in Settings. Then come back to this problem.','Elige el tipo correcto en Ajustes. Después, vuelve a este problema.'],
 ],{after:['Wait to add chemicals until a fresh test and the product label show what to use.','Espera a añadir productos hasta que un análisis nuevo y la etiqueta te indiquen qué usar.'],ordered:true}),
];
export default chemTreatmentCopy;
 chemTreatmentCopy.push(
 ...['salt-compare','salt-salinity'].map(key=>edit(key,/^Use a pool salt test kit/,['Check salt with a separate test','Comprueba la sal con una prueba independiente'],[
   ['Use a pool salt test kit or ask a pool shop to test a sample. If you added salt or fresh water, wait the manual’s full mixing time before you test.','Usa un kit de sal para piscinas o lleva una muestra a una tienda. Si añadiste sal o agua dulce, espera todo el tiempo de mezcla del manual antes de medir.'],
   ['Use the same units to compare your test, the display and the range in the manual. The display may take longer to update.','Usa las mismas unidades para comparar la prueba, la pantalla y el rango del manual. La pantalla puede tardar más en actualizarse.'],
   ['Add salt only when the separate test confirms a low level.','Añade sal solo si la prueba independiente confirma que está baja.'],
 ],{ordered:true,cards:['salt-reading']})),
 edit('salt-model',/^Find the user manual in your paperwork/,['Find the model and check its manual','Busca el modelo y consulta su manual'],[
   ['Note the exact message and the models of the controller and cell. You do not need to enter those details here.','Anota el mensaje exacto y los modelos del controlador y la célula. No hace falta introducir esos datos aquí.'],
   ['Find the matching manual in your paperwork or on the maker’s website.','Busca el manual correspondiente entre tus documentos o en la web del fabricante.'],
   ['Look up the message, the salt range, cleaning and a safe restart.','Busca el significado del mensaje, el rango de sal, la limpieza y cómo volver a ponerlo en marcha sin riesgo.'],
 ],{ordered:true,cards:['salt-system','salt-alert-reading']}),
 edit('salt-screen',/^Note the message and whether the pump is scheduled to run/,['Read the message from outside','Lee el mensaje desde fuera'],[
   ['Write down the exact message. Check whether the pump is due to run.','Anota el mensaje exacto. Comprueba si le toca arrancar a la bomba.'],
   ['Use only the usual outside controls. Leave power boxes closed. Do not reset the system over and over or change service settings.','Usa solo los mandos exteriores habituales. Deja cerradas las cajas eléctricas. No reinicies el sistema una y otra vez ni cambies los ajustes de servicio.'],
 ],{intro:['If there is smoke, damaged wiring or repeated power trips, keep away and call a licensed electrician.','Si hay humo, cables dañados o saltan las protecciones varias veces, mantente lejos y llama a un electricista autorizado.'],cards:['salt-alert-reading']}),
 edit('salt-flow',/^Keep chlorine production off. From the deck/,['Check the water level, basket and filter','Comprueba el nivel del agua, el cesto y el filtro'],[
   ['From the deck, check that water reaches about halfway up the skimmer opening.','Desde el borde, mira si el agua llega más o menos a la mitad de la abertura del skimmer.'],
   ['Turn off the pump and timer before you empty an easy-to-reach skimmer basket.','Apaga la bomba y el temporizador antes de vaciar un cesto del skimmer al que llegues sin riesgo.'],
   ['Clean the filter only if its pressure and manual call for it. If the pump loses water, stop it and use the pump-flow guide.','Limpia el filtro solo si la presión y el manual lo indican. Si la bomba pierde agua, párala y abre la guía de caudal.'],
 ],{intro:['Keep chlorine production off.','Mantén la producción de cloro apagada.'],ordered:true,cards:['normal-water-level','which-basket','filter-reading']}),
 edit('salt-flow-service',/^Have a pool professional check the flow sensor/,['If the flow warning stays on','Si el aviso de caudal sigue activo'],[
   ['Ask a pool professional to check the flow sensor, cell and pipes.','Pide a un profesional de piscinas que revise el sensor de caudal, la célula y las tuberías.'],
   ['Keep the flow switch in place. Never bridge or bypass it.','No puentees ni anules el interruptor de caudal.'],
   ['Resume production only after the warning clears and the manual allows it.','Vuelve a producir cloro solo cuando desaparezca el aviso y el manual lo permita.'],
 ],{cards:['salt-alert-reading','salt-cell-care']}),
 edit('salt-temperature',/^Use a pool thermometer and compare the reading/,['Measure the water temperature','Mide la temperatura del agua'],[
   ['Measure the water with a pool thermometer. Compare it with the operating range in the manual for your model.','Mide el agua con un termómetro de piscina. Compara el resultado con el rango de funcionamiento del manual de tu modelo.'],
   ['Keep production off until you know what that reading means.','Mantén la producción apagada hasta saber qué significa la lectura.'],
 ]),
 edit('salt-temperature-service',/^Keep the pause in place/,['Have the temperature alert checked','Pide que revisen el aviso de temperatura'],[
   ['Keep production paused. Write down the water temperature, the range in the manual and the exact message.','Mantén la producción en pausa. Anota la temperatura del agua, el rango del manual y el mensaje exacto.'],
   ['Ask the maker or a pool professional to check the sensor or controls.','Pide al fabricante o a un profesional que revise el sensor o los mandos.'],
 ],{cards:['salt-alert-reading']}),
 edit('salt-power',/^The salt unit may be off when the pump is scheduled off/,['Check during the next normal pump cycle','Comprueba el siguiente ciclo normal de la bomba'],[
   ['During the next normal run, check the pump schedule and whether the panel or app has production paused.','Durante el siguiente ciclo normal, revisa el horario de la bomba y si el panel o la app tiene la producción en pausa.'],
   ['If the display comes on, record what it shows. If it stays dark during an expected run, have the power and controls checked.','Si la pantalla se enciende, anota lo que muestra. Si sigue apagada cuando debería funcionar, pide que revisen la alimentación y los mandos.'],
   ['Leave wiring, fuses and covers closed.','No abras las tapas ni toques el cableado o los fusibles.'],
 ],{cards:['salt-alert-reading']}),
 edit('salt-service',/^(?:If the warning remains after the checks below|If the same fault stays after the owner checks)/,['If the fault remains, get it checked','Si sigue el fallo, pide una revisión'],[
   ['If the same warning stays after these checks, contact a salt-system technician. Keep electrical covers closed and leave safety devices in place.','Si sigue el mismo aviso tras estas comprobaciones, consulta a un técnico del sistema salino. Deja cerradas las tapas eléctricas y conserva las protecciones.'],
   ['Share the model, exact warning, recent water tests and what you tried.','Indica el modelo, el aviso exacto, los análisis recientes y qué probaste.'],
   ['Ask them to check the cell, sensor, power supply and controls before replacing parts.','Pide que comprueben la célula, el sensor, la alimentación y los mandos antes de cambiar piezas.'],
 ],{cards:['salt-alert-reading']}),
 edit('salt-restore',/^Keep everyone out of the pool until you confirm the chlorine level/,['Test the water before adding chlorine','Analiza el agua antes de añadir cloro'],[
   ['Test free chlorine and pH with a fresh, reliable test.','Mide el cloro libre y el pH con una prueba reciente y fiable.'],
   ['If chlorine is low, add liquid pool chlorine promptly. First check that water can move safely and pH meets the label’s limits.','Si el cloro está bajo, añade pronto cloro líquido para piscinas. Comprueba primero que el agua circule de forma segura y que el pH cumpla los límites de la etiqueta.'],
   ['Use the label, your test result, your target, pool size and bottle strength to find the dose.','Usa la etiqueta, el resultado, el objetivo, el volumen de la piscina y la concentración del envase para calcular la dosis.'],
   ['Add each product on its own. Wait the full mixing and wait times on the label, then test again.','Añade cada producto por separado. Respeta todo el tiempo de mezcla y espera de la etiqueta y vuelve a medir.'],
 ],{intro:['Keep everyone out until a test confirms chlorine is in the pool’s target range.','Mantén a todos fuera hasta que un análisis confirme que el cloro está dentro del rango de la piscina.'],after:['If the test is in range or hard to read, follow the advice for that result before adding more.','Si el resultado está dentro del rango o no está claro, sigue sus indicaciones antes de añadir más.'],ordered:true,cards:['water-tests','chlorine','chemical-label']}),
 edit('salt-operating',/^Check the salt system’s display while the pump is running normally/,['Check flow and water temperature','Comprueba el caudal y la temperatura del agua'],[
   ['**Flow:** With the pump running as usual, read the display. If it warns of low flow, check the water level and baskets. Clean or backwash the filter as its manual directs.','**Caudal:** Lee la pantalla con la bomba en marcha normal. Si avisa de poco caudal, comprueba el nivel y los cestos. Limpia o retrolava el filtro según su manual.'],
   ['**Skimmer basket:** Turn off the pump and timer first.','**Cesto del skimmer:** Apaga primero la bomba y el temporizador.'],
   ['**Pump basket:** Follow the pump manual to cut power and release pressure before opening it.','**Cesto de la bomba:** Sigue el manual para cortar la corriente y liberar la presión antes de abrirlo.'],
   ['**Temperature:** Take a reading with a pool thermometer. Compare it with the range in your salt system’s manual.','**Temperatura:** Mide el agua con un termómetro de piscina. Compara con el rango del manual del sistema salino.'],
 ],{intro:['Keep production off until a flow warning or temperature stop clears. Keep all safety devices in place.','Mantén apagada la producción mientras haya un aviso de caudal o una parada por temperatura. No anules las protecciones.'],cards:['which-basket','filter-reading','salt-system','salt-alert-reading']}),
 edit('salt-output',/^Check the chlorine output percentage on the control/,['Check the output and pump schedule','Comprueba la producción y el horario de la bomba'],[
   ['Write down the output percentage on the control that runs the cell. Note the pump’s hours each day.','Anota el porcentaje de producción del mando que controla la célula. Anota también las horas que funciona la bomba al día.'],
   ['If chlorine stays low and salt, flow and temperature are in range, use the manual to raise output or add pump hours. Change one setting at a time.','Si el cloro sigue bajo y la sal, el caudal y la temperatura están dentro del rango, consulta el manual para subir la producción o ampliar las horas de la bomba. Cambia un solo ajuste cada vez.'],
   ['If you have a variable-speed pump, use a speed that meets the required flow and clears the flow warning.','Si la bomba es de velocidad variable, usa una velocidad que dé el caudal necesario y quite el aviso de caudal.'],
   ['Test free chlorine again to see if the change helped.','Vuelve a medir el cloro libre para ver si el cambio ayudó.'],
 ],{ordered:true,cards:['salt-control-location','salt-system','salt-output-percent']}),
 edit('salt-low-cell',/^Write down any display messages/,['Check the cell if chlorine stays low','Revisa la célula si el cloro sigue bajo'],[
   ['Write down any message or reminder on the display.','Anota cualquier mensaje o recordatorio de la pantalla.'],
   ['Use the cell guide and the manual for your model to turn it off safely. Look for white buildup.','Sigue la guía de la célula y el manual de tu modelo para apagarla con seguridad. Busca depósitos blancos.'],
   ['Rinse first. If buildup is left, use only the cleaner and method allowed by the manual.','Enjuaga primero. Si quedan depósitos, usa solo el limpiador y el método que permite el manual.'],
   ['If chlorine stays low, look for new growth or debris. Check chlorine, pH, salt, stabilizer (CYA), pump hours and output again.','Si el cloro sigue bajo, busca crecimiento nuevo o residuos. Comprueba otra vez el cloro, el pH, la sal, el estabilizante (CYA), las horas de la bomba y la producción.'],
 ],{after:['If the cell still shows a fault after these checks, give the model and exact message to the maker or a salt-system technician before buying parts.','Si la célula aún indica un fallo tras estas comprobaciones, da el modelo y el mensaje exacto al fabricante o a un técnico del sistema salino antes de comprar piezas.'],ordered:true,cards:['salt-cell-care','salt-alert-reading']}),
 edit('salt-change',/^The salt level is in range. Leave it alone/,['If salt is in range, check chlorine','Si la sal está en rango, mide el cloro'],[
   ['Leave the salt as it is. Test chlorine.','No cambies el nivel de sal. Mide el cloro.'],
   ['If chlorine is low, check for short pump hours, low output or high chlorine use.','Si el cloro está bajo, revisa si la bomba funciona pocas horas, si la producción es baja o si se consume mucho cloro.'],
 ],{cards:['salt-reading','salt-output-percent']}),
 edit('salt-change',/^(?:Check water temperature, the cell-type setting|Check that the units match)/,['If the tests disagree, check the setup','Si las pruebas no coinciden, revisa el equipo'],[
   ['Compare the units. Check the water temperature, the cell type shown in the settings, and whether an inspection is due.','Compara las unidades. Revisa la temperatura del agua, el tipo de célula indicado en los ajustes y si toca una revisión.'],
   ['Follow the cell guide if an inspection is due. Retest after the full wait.','Sigue la guía de la célula si toca una revisión. Vuelve a medir tras toda la espera.'],
   ['If the display fault stays after these checks, give the model and readings to the maker.','Si el fallo de pantalla sigue tras estas comprobaciones, da el modelo y los valores al fabricante.'],
 ],{cards:['salt-reading','salt-alert-reading']}),
 edit('salt-change',/^Do not add more salt. Follow the manual/,['If salt is high, stop adding it','Si la sal está alta, deja de añadirla'],[
   ['Follow the manual to pause production.','Sigue el manual para pausar la producción.'],
   ['Test the fill water for salt. Compare the exchange estimate with the water-level limits for your pool.','Mide la sal del agua de relleno. Compara la estimación del cambio con los límites de nivel de tu piscina.'],
   ['If groundwater is high or unknown, leave the water in place. A pool contractor can assess how much water can be removed safely.','Si el agua subterránea está alta o no sabes su nivel, deja el agua en su lugar. Un contratista de piscinas puede evaluar cuánta agua se puede retirar con seguridad.'],
 ],{intro:['Stop adding salt. Check for a safe water change before lowering the level.','Deja de añadir sal. Comprueba si puedes cambiar agua con seguridad antes de bajar el nivel.'],cards:['salt-reading','fill-water-test','water-exchange-plan']}),
 edit('salt-change',/^Follow the salt label and system manual for mixing/,['Wait for the salt to mix','Espera a que se mezcle la sal'],[
   ['Wait the full mixing time on the salt label and in your system’s manual.','Respeta el tiempo completo de mezcla de la bolsa de sal y del manual del sistema.'],
   ['Test again. Do not add a second dose while salt is still mixing.','Vuelve a medir. No añadas una segunda dosis mientras aún se esté mezclando la sal.'],
 ],{ordered:true,cards:['salt-reading']}),
 edit('salt-inspect',/^Only do this if the manual allows owner cleaning/,['Shut down the system before you open the cell','Apaga el equipo antes de abrir la célula'],[
   ['Turn off power to the pump, timer, controls and salt system at the breaker.','Corta en el cuadro eléctrico la corriente de la bomba, el temporizador, los mandos y el sistema salino.'],
   ['Follow the filter manual to release pressure. Stand to the side and wait for the gauge to read zero.','Sigue el manual del filtro para liberar la presión. Ponte a un lado y espera a que el manómetro marque cero.'],
   ['Leave everything tight while pressure remains. If in doubt, have a pool professional clean the cell.','No aflojes nada si queda presión. Si dudas, pide a un profesional que limpie la célula.'],
 ],{intro:['Do this only if the manual allows you to clean the cell yourself and you can follow its steps.','Hazlo solo si el manual permite que limpies la célula y puedes seguir los pasos.'],ordered:true,cards:['salt-cell-care','salt-alert-reading']}),
 edit('salt-rinse',/^Follow the cell manual to disconnect and remove it/,['Inspect the cell, then rinse it','Revisa la célula y enjuágala'],[
   ['Use the manual to disconnect and remove the cell. Look for white crust or trapped dirt between the metal plates.','Sigue el manual para desconectar y retirar la célula. Busca costra blanca o suciedad entre las placas metálicas.'],
   ['Rinse the open ends with a garden hose as the manual directs. Keep the electrical plugs dry.','Enjuaga los extremos abiertos con una manguera según el manual. Mantén secos los conectores eléctricos.'],
   ['Do not use a pressure washer, scrape the plates or push tools between them.','No uses una hidrolimpiadora, no rasques las placas ni metas herramientas entre ellas.'],
 ],{after:['If the cell is clean after rinsing, skip the cleaner.','Si la célula queda limpia tras enjuagarla, no uses limpiador.'],ordered:true,cards:['salt-cell-care']}),
 edit('salt-clean',/^Use only the cleaner and cleaning stand approved for your cell/,['Clean the cell only if crust stays','Limpia la célula solo si queda costra'],[
   ['Use only a cleaner and stand that your manual allows. Follow the exact manual and label for the mix, the time it must sit and how to dispose of it.','Usa solo un limpiador y un soporte que permita el manual. Sigue el manual exacto y la etiqueta para la mezcla, el tiempo de contacto y cómo desecharla.'],
   ['Wear gloves made for chemicals and eye protection. Work in fresh air.','Usa guantes resistentes a productos químicos y protección ocular. Trabaja con aire fresco.'],
   ['If the manual calls for an acid mix, add acid to water. Never add water to acid. Never mix the cleaner with chlorine or other products.','Si el manual indica preparar una mezcla con ácido, añade el ácido al agua. Nunca añadas agua al ácido. Nunca mezcles el limpiador con cloro ni otros productos.'],
   ['Keep electronics out of the liquid. Rinse the cell well afterward.','No sumerjas los componentes electrónicos. Después, enjuaga bien la célula.'],
 ],{intro:['If you lack the exact instructions or a safe place to work, have a professional clean the cell.','Si no tienes las instrucciones exactas o un lugar seguro para trabajar, pide a un profesional que limpie la célula.'],ordered:true,cards:['salt-cell-care','chemical-label']}),
 edit('salt-recheck',/^Refit the cell and seals as the manual shows/,['Refit the cell and check the next run','Monta la célula y comprueba el siguiente ciclo'],[
   ['Refit the cell and seals as shown in the manual. Start the pump using its safe startup steps.','Monta la célula y las juntas como indica el manual. Arranca la bomba siguiendo sus pasos de seguridad.'],
   ['Check for steady flow and leaks before you turn chlorine production back on. Reset only a routine inspection reminder if the manual tells you how.','Comprueba que el caudal sea constante y que no haya fugas antes de activar la producción. Reinicia solo un recordatorio de revisión si el manual indica cómo.'],
   ['Check salt with a separate test. Test chlorine in Test My Water.','Comprueba la sal con una prueba independiente. Mide el cloro en Analizar mi agua.'],
 ],{after:['Report what happened on the next normal run. If the warning stays, the plan will check flow, salt and temperature before it points to service.','Indica qué pasó en el siguiente ciclo normal. Si sigue el aviso, el plan revisará el caudal, la sal y la temperatura antes de indicar una revisión.'],ordered:true,cards:['water-tests','salt-cell-care']}),
 edit('salt-cell-conditions',/^Keep production off if there is a flow or temperature warning/,['Check flow and temperature again','Vuelve a comprobar el caudal y la temperatura'],[
   ['Keep production off during a flow or temperature warning.','Mantén apagada la producción si hay un aviso de caudal o temperatura.'],
   ['Check that the pump flow is normal. Measure the water temperature and compare it with the range in the manual.','Comprueba que el caudal de la bomba sea normal. Mide la temperatura del agua y compárala con el rango del manual.'],
   ['Keep all sensors in place. Skip more acid cleaning if the cell is clean.','No anules ningún sensor. Si la célula está limpia, no la vuelvas a limpiar con ácido.'],
 ],{cards:['filter-reading','salt-cell-care']}),
 );

const tr=(en,es)=>({en,'es-ES':es});
const paragraph=(en,es)=>({type:'paragraph',text:tr(en,es)});
const list=(pairs,ordered=false)=>({type:ordered?'ordered':'list',items:pairs.map(pair=>tr(...pair))});
const trendLanguage={
 en:/^(The saved free chlorine changed from [\d.,]+ to [\d.,]+ ppm\.)\s+(.+?)\s+If chlorine keeps dropping, compare free chlorine/,
 es:/^(El cloro libre guardado pasó de [\d.,]+ a [\d.,]+ ppm\.)\s+(.+?)\s+Si el cloro sigue bajando, (?:mide|compara) el cloro libre/,
};
const pairLanguage={
 en:/^(Total [^=]+ = combined .+? ppm\.)/,
 es:/^(Total [^=]+ = combinado .+? ppm\.)/,
};
export function editChemistryStep(key,body){
 const en=body?.en,es=body?.['es-ES'];
 if(typeof en!=='string'||typeof es!=='string')return;
 const exact=chemTreatmentCopy.find(copy=>copy.key===key&&copy.match.test(en));
 if(exact)return {
   ...(exact.title&&{title:tr(...exact.title)}),
   blocks:[...(exact.intro?[paragraph(...exact.intro)]:[]),list(exact.items,exact.ordered),...(exact.after?[paragraph(...exact.after)]:[])],
   ...(exact.cards&&{infoCards:[...new Set([...(body.infoCards??[]),...exact.cards])]}),
 };
 if(key==='balance-trend'){
  const enParts=en.match(trendLanguage.en),esParts=es.match(trendLanguage.es);
  if(!enParts||!esParts)return;
  return {
   title:tr('Compare the readings and what changed','Compara los resultados y lo que cambió'),
   blocks:[
    paragraph(enParts[1],esParts[1]),
    paragraph(enParts[2],esParts[2]),
    paragraph('If chlorine keeps dropping, make these two checks after any product has fully mixed.','Si el cloro sigue bajando, haz estas dos comprobaciones cuando se haya mezclado por completo cualquier producto.'),
    list([
     ['**At dusk:** Log the time and free chlorine.','**Al anochecer:** Anota la hora y el cloro libre.'],
     ['**At dawn:** Use the same test. Log the time and free chlorine. Note any chlorine added overnight, including by a feeder or salt system.','**Al amanecer:** Usa la misma prueba. Anota la hora y el cloro libre. Apunta si se añadió cloro durante la noche, incluso con un dosificador o clorador salino.'],
    ],true),
    paragraph('Open Verification to save the comparison. If chlorine was added overnight, the result shows only the net change.','Abre Verificación para guardar la comparación. Si se añadió cloro durante la noche, el resultado solo muestra el cambio neto.'),
    list([
     ['**Mainly falls by day:** Check sun exposure and stabilizer (CYA).','**Baja sobre todo de día:** Revisa la exposición al sol y el estabilizante (CYA).'],
     ['**Also falls at night:** Look for leaves or signs of algae from the deck.','**También baja de noche:** Busca hojas o señales de algas desde el borde.'],
    ]),
    paragraph('Follow the advice for the new result. If chlorine is low, act on it now. Do not use the drop to choose a dose.','Sigue las indicaciones del último resultado. Si el cloro está bajo, actúa ahora. No uses la bajada para elegir una dosis.'),
   ],
   infoCards:[...new Set([...(body.infoCards??[]),'chlorine-demand','overnight-chlorine'])],
  };
 }
 if(key==='balance-pair'){
  const enPair=en.match(pairLanguage.en)?.[1],esPair=es.match(pairLanguage.es)?.[1];
  if(!enPair||!esPair)return;
  return {
   title:tr('Compare total and free chlorine','Compara el cloro total y el libre'),
   blocks:[
    paragraph(enPair,esPair),
    paragraph('These two readings come from the same sample. Check **Swim Status** before anyone swims.','Estos dos valores proceden de la misma muestra. Consulta el **Estado de baño** antes de que nadie entre al agua.'),
   ],
   infoCards:['combined-chlorine','test-range'],
  };
 }
 if(key==='chem-kit'&&en.startsWith('If you recently added a pool product, follow its label for how long to mix the water')){
  const salt=en.includes('Use an independent salt test');
  const calcium=en.includes('Use a test that measures calcium hardness specifically');
  const combined=en.includes('Use a suitable DPD or FAS-DPD test');
  const unknown=en.includes('If you’re unsure what was measured');
  const specific=salt?['Use a separate salt test. Compare the result in the units in your salt system’s manual.','Usa una prueba independiente de sal. Compara el resultado en las unidades del manual de tu sistema salino.']
   :calcium?['Use a test for calcium hardness. Choose the one labeled **Calcium hardness**. A total hardness test measures something else.','Usa una prueba de dureza cálcica. Elige una que indique **Dureza cálcica**. La dureza total mide otra cosa.']
   :combined?['Use a suitable DPD or FAS-DPD test. Measure free and total chlorine in the same sample.','Usa una prueba DPD o FAS-DPD adecuada. Mide el cloro libre y el total en la misma muestra.']
   :unknown?['Look for the reading name and units on the kit or test report.','Busca el nombre del valor y su unidad en el kit o el informe.']
   :null;
  return {
   title:salt?tr('Retest salt in a fresh sample','Vuelve a medir la sal con una muestra nueva')
    :calcium?tr('Retest calcium hardness','Vuelve a medir la dureza cálcica')
    :combined?tr('Retest free and total chlorine','Vuelve a medir el cloro libre y el total')
    :tr('Repeat the reading that looks wrong','Repite la prueba del valor dudoso'),
   blocks:[list([
    ['If you added a product recently, wait for the full mixing time and test wait on its label. Take a fresh sample.','Si añadiste un producto hace poco, respeta todo el tiempo de mezcla y de espera de la etiqueta. Toma una muestra nueva.'],
    ['Use fresh test supplies. Follow the directions for when to read the result. Check its unit and measuring range.','Usa material de prueba en buen estado. Lee el resultado cuando indiquen las instrucciones. Comprueba su unidad y rango de medición.'],
    ...(specific?[specific]:[]),
    ['If tests still disagree or the result is off the chart, use a test that can read that level. Dilute only if your kit explains how.','Si las pruebas no coinciden o el valor queda fuera de escala, usa una prueba con el rango adecuado. Diluye la muestra solo si tu kit indica cómo.'],
    ['If you cannot confirm the result at home, take a fresh sample to a shop or lab. Note what you added and when.','Si no puedes confirmar el resultado en casa, lleva una muestra nueva a una tienda o laboratorio. Anota qué añadiste y cuándo.'],
   ],true)],
   infoCards:[...new Set([...(body.infoCards??[]),'test-range','test-range-example',...(salt?['salt-reading']:calcium?['calcium-hardness']:combined?['combined-chlorine']:[])])],
  };
 }
}

chemTreatmentCopy.push(
 edit('balance-retest',/^Follow the mixing and waiting times on the label/,['Retest after the wait','Vuelve a medir después de la espera'],[
   ['Wait the full mixing and wait times on the label.','Respeta todo el tiempo de mezcla y espera de la etiqueta.'],
   ['Test the reading you corrected. Save the new result.','Mide el valor que ajustaste. Guarda el resultado nuevo.'],
 ],{ordered:true,cards:['water-tests']}),
 edit('balance-correct',/^Read the exact label before adding anything/,['Check the label before you add anything','Revisa la etiqueta antes de añadir nada'],[
   ['Check the product strength, how to use it and the range your water must start in.','Revisa la concentración, cómo usar el producto y el rango inicial que debe cumplir el agua.'],
   ['Wait to add it until the label confirms the dose for your pool.','Espera a añadirlo hasta confirmar en la etiqueta la dosis para tu piscina.'],
 ],{cards:['chemical-label']}),
 edit('chem-save',/^Save the new reading in Pool Tonic/,['Save the confirmed result','Guarda el resultado confirmado'],[
   ['Save the new result in Pool Tonic.','Guarda el resultado nuevo en Pool Tonic.'],
   ['You can use a reliable result you already saved if the water has not changed since that test.','Puedes usar un resultado fiable que ya guardaste si el agua no ha cambiado desde esa prueba.'],
 ]),
 edit('chem-save',/^Once the required wait ends/,['Check and save free chlorine','Mide y guarda el cloro libre'],[
   ['Wait the full time on the label.','Respeta todo el tiempo de espera de la etiqueta.'],
   ['Use a test that can read the level you expect. Save the result from that sample.','Usa una prueba apta para el nivel que esperas. Guarda el resultado de esa muestra.'],
 ],{ordered:true,cards:['test-range']}),
 edit('chem-save',/^Use a test that covers the expected level, or save a usable reading/,['Check and save free chlorine','Mide y guarda el cloro libre'],[
   ['Use a test that can read the level you expect.','Usa una prueba apta para el nivel que esperas.'],
   ['If you already have a usable result from after the full wait, you can save that result.','Si ya tienes un resultado válido de después de todo el tiempo de espera, puedes guardarlo.'],
 ],{cards:['test-range']}),
 edit('salt-cell-watch',/^Keep the usual (?:safe pump and production|pump and chlorine) settings/,['Check if the warning comes back','Comprueba si vuelve el aviso'],[
   ['Keep the usual pump and chlorine settings. Note the next check date in the manual.','Mantén los ajustes habituales de la bomba y del cloro. Anota la próxima fecha de revisión del manual.'],
   ['If white buildup comes back soon, check pH, alkalinity and calcium hardness in Test My Water. Follow the plan for any reading the app confirms is out of range.','Si los depósitos blancos reaparecen pronto, mide el pH, la alcalinidad y la dureza cálcica en Analizar mi agua. Sigue el plan para cualquier valor que la app confirme fuera de rango.'],
 ],{cards:['salt-cell-care','calcium-hardness']}),
 edit('salt-cell-stop',/^Use a dry, safe control to turn chlorine production off/,['Keep the damaged salt system off','Mantén apagado el sistema salino dañado'],[
   ['Turn chlorine production off only from a dry, safe control. If the pump or filter is also damaged, keep it off.','Apaga la producción de cloro solo desde un mando seco y seguro. Si la bomba o el filtro también están dañados, déjalos apagados.'],
   ['Leave damaged cables and electrical covers alone. Do not clean damaged parts with acid.','No toques los cables dañados ni abras las tapas eléctricas. No uses ácido para limpiar piezas dañadas.'],
 ],{cards:['salt-cell-care']}),
 edit('salt-safe-help',/^Keep people away from flooded or damaged equipment/,['Keep away and get the equipment checked','Mantente lejos y pide una revisión del equipo'],[
   ['Keep everyone away from flooded or damaged equipment.','Mantén a todos lejos del equipo inundado o dañado.'],
   ['A pool pro can check the pool gear. If you see electrical damage, keep the gear off. Have a licensed electrician clear it for use.','Un profesional de piscinas puede revisar el equipo. Un electricista autorizado debe confirmar que ya no hay riesgo eléctrico antes de usarlo.'],
   ['You can come back to this same problem after the check.','Puedes volver a este mismo problema después de la revisión.'],
 ],{ordered:true}),
 edit('salt-balance',/^Test stabilizer \(CYA\), which helps protect chlorine from sunlight/,['Test stabilizer and pH','Mide el estabilizante y el pH'],[
   ['Test pH and stabilizer (CYA). Stabilizer helps shield chlorine from the sun.','Mide el pH y el estabilizante (CYA). El estabilizante ayuda a proteger el cloro del sol.'],
   ['Compare the results with the guide for your pool and the manual for your salt system.','Compara los resultados con la guía de tu piscina y el manual de tu sistema salino.'],
   ['If you confirm a reading is out of range, follow the product label. Add each product on its own.','Si confirmas que un valor está fuera de rango, sigue la etiqueta del producto. Añade cada producto por separado.'],
   ['Remove leaves and debris. Use the matching problem guide if you see algae or an odd water color.','Retira hojas y residuos. Usa la guía del problema si ves algas o el agua tiene un color extraño.'],
 ],{ordered:true,cards:['water-tests','stabilizer-care']}),
 edit('salt-backup',/^Follow the fresh water-test guidance/,['Keep chlorine in range while the system is paused','Mantén el cloro en rango mientras el sistema está en pausa'],[
   ['Follow the fresh water test. If it calls for chlorine, use liquid pool chlorine that fits your pool.','Sigue las indicaciones del análisis nuevo. Si pide añadir cloro, usa cloro líquido adecuado para tu piscina.'],
   ['Use your pool size and the current reading to find the dose on the label. Keep products separate.','Usa el volumen de la piscina y el valor actual para buscar la dosis en la etiqueta. Mantén los productos separados.'],
 ],{intro:['The salt system makes no chlorine while paused.','Mientras está en pausa, el sistema salino no produce cloro.'],cards:['chlorine','chemical-label']}),
 edit('salt-temperature-wait',/^Leave production paused as directed by the manual/,['Wait for the right water temperature','Espera a que el agua esté en el rango de temperatura'],[
   ['Keep production paused as the manual directs.','Mantén la producción en pausa según el manual.'],
   ['Once the water is back in your model’s range, check if the warning clears.','Cuando el agua vuelva al rango de tu modelo, comprueba si desaparece el aviso.'],
 ],{ordered:true,cards:['salt-alert-reading']}),
 edit('salt-change',/^Use the type of salt approved in your system’s manual/,['Add only the salt your pool needs','Añade solo la sal que necesita tu piscina'],[
   ['Your measured salt level.','El nivel de sal medido.'],
   ['Your actual pool size in gallons or liters.','El volumen real de tu piscina en galones o litros.'],
   ['The target salt level in the manual.','El nivel objetivo de sal del manual.'],
   ['The directions on the salt bag.','Las instrucciones de la bolsa de sal.'],
 ],{intro:['Use only salt that your manual allows. Have these details ready.','Usa solo sal autorizada por el manual. Ten a mano estos datos.'],after:['Use the **salt calculator** to estimate the amount and check it against the manual and bag. Turn off the salt unit when adding salt. Mix as the manual directs, wait and retest. Turn the unit on when the salt has dissolved and the level is in range.','Usa la **calculadora de sal** para estimar la cantidad y compárala con el manual y la bolsa. Apaga el clorador al añadir sal. Mezcla según el manual, espera y vuelve a medir. Enciende el clorador cuando la sal se haya disuelto y el nivel esté en rango.'],cards:['salt-reading']}),
);
