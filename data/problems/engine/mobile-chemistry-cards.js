// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const p=(en,es)=>({text:tr(en,es)});
const title=(en,es,blocks)=>({title:tr(en,es),blocks});
const items=(...pairs)=>({items:pairs.map(pair=>tr(...pair))});
const compare=(...rows)=>({comparison:rows.map(([labelEn,labelEs,textEn,textEs])=>({label:tr(labelEn,labelEs),text:tr(textEn,textEs)}))});
export const chemistryInfoCards={
 'chemical-label':title('Where do I find the strength on my product label?','¿Dónde encuentro la concentración en la etiqueta?',[
  p('Find the box marked **Active ingredient** on the bottle or bag. Match the exact product and the percent on that line to the choice in the calculator.','Busca el recuadro **Ingrediente activo** en el envase. Elige en la calculadora el mismo producto y el porcentaje de esa línea.'),
  {table:{headers:[tr('Example label','Etiqueta de ejemplo'),tr('Look here','Busca aquí')],rows:[
   [tr('Name on the front','Nombre de la parte delantera'),tr('Match the exact product.','Comprueba el producto exacto.')],
   [tr('Active ingredient and percent','Ingrediente activo y porcentaje'),tr('Use the percent next to the ingredient.','Usa el porcentaje junto al ingrediente.')],
   [tr('Directions and warnings','Instrucciones y avisos'),tr('Find the dose for your pool size, what to wear and when to test again or swim.','Busca la dosis para el volumen de tu piscina, qué protección debes usar y cuándo volver a medir o bañarte.')],
  ]}},
  p('If the label and the calculator disagree, follow the label. Keep pool products separate.','Si la etiqueta y la calculadora no coinciden, sigue la etiqueta. Mantén separados los productos de piscina.'),
 ]),
 'test-range-example':title('What if my result is off the chart?','¿Qué hago si el resultado está fuera de escala?',[
  p('Example only: if your kit stops at 5 ppm and shows “above 5,” you know only that it is above the kit’s limit. You still need a measured value.','Solo como ejemplo: si el kit llega hasta 5 ppm y muestra «más de 5», solo sabes que supera el límite del kit. Aún necesitas un valor medido.'),
  compare(['Kit result','Resultado del kit','Above 5 ppm','Más de 5 ppm'],['Next test','Siguiente prueba','Use a suitable kit that can read the expected level, or ask a pool shop to test a fresh sample.','Usa un kit con el rango adecuado o lleva una muestra reciente a una tienda de piscinas.']),
  p('Check the kit maker’s directions for anything that can change the result. Do not guess a number or make up a way to dilute the sample.','Revisa las instrucciones del fabricante para saber qué puede alterar el resultado. No inventes un valor ni una forma de diluir la muestra.'),
 ]),
 'ph-test-number':title('Which number is on my pH test?','¿Qué número debo leer en mi prueba de pH?',[
  p('Read the row or scale marked **pH**. On a kit with more than one color chart, use the one for pH. Read it at the time shown in the kit directions.','Lee la fila o escala marcada **pH**. Si el kit tiene varias tablas de colores, usa la del pH. Léela en el momento indicado en sus instrucciones.'),
  p('If the shade looks odd or the chlorine is above your kit’s pH test limit, use a test that works at that level before you add a pH product.','Si el color parece raro o el cloro supera el límite de la prueba de pH de tu kit, usa una prueba válida para ese nivel antes de añadir un producto de pH.'),
 ]),
 'fill-water-test':title('Why should I test my fill water?','¿Por qué debo analizar el agua de relleno?',[
  p('Use the tap or hose you plan to fill from. Take separate samples of pool water and fill water. For high calcium, compare calcium hardness. For high salt, compare salt. Use the same units for both tests.','Usa el grifo o la manguera de relleno. Toma muestras separadas del agua de la piscina y del relleno. Si el calcio está alto, compara la dureza cálcica. Si la sal está alta, compara la sal. Usa las mismas unidades para ambas pruebas.'),
  compare(['Pool water','Agua de la piscina','Label this sample “Pool.”','Etiqueta esta muestra como «Piscina».' ],['Fill water','Agua de relleno','Label this sample “Fill.”','Etiqueta esta muestra como «Relleno».']),
  p('If the refill reading is at or above your target, that source will not bring the pool below its own level. Find out what you can replace safely before planning an exchange.','Si el valor del relleno está en el objetivo o por encima, esa fuente no bajará el nivel de la piscina por debajo de su propio valor. Comprueba cuánto puedes cambiar con seguridad antes de planificarlo.'),
 ]),
 'water-exchange-plan':title('How do I estimate a water change?','¿Cómo estimo un cambio de agua?',[
  p('Use confirmed pool, refill and target readings in the same units. The refill reading must be lower than the target.','Usa valores confirmados de la piscina, el relleno y el objetivo en la misma unidad. El valor del relleno debe quedar por debajo del objetivo.'),
  items(['Subtract the target from the pool reading.','Resta el objetivo al valor de la piscina.'],['Subtract the refill reading from the pool reading.','Resta el valor del relleno al de la piscina.'],['Divide the first result by the second, then multiply by your pool volume.','Divide el primer resultado entre el segundo y multiplica por el volumen de la piscina.']),
  p('This estimates a single exchange after the refill mixes. Check your pool type, its documented water-level limits, groundwater and local discharge rules before acting. Leave the water in place if you cannot confirm a safe plan.','Esto estima un solo cambio tras mezclar el relleno. Antes de hacerlo, comprueba el tipo de piscina, los límites de nivel documentados, el agua subterránea y las normas locales de vertido. Deja el agua en su lugar si no puedes confirmar un plan seguro.'),
 ]),
 'stabilizer-test':title('How do I read a black-dot stabilizer test?','¿Cómo leo la prueba de estabilizante con punto negro?',[
  p('Some kits measure stabilizer (CYA) with a black dot at the bottom of a tube. Other kits use a different method. Check your exact kit’s directions.','Algunos kits miden el estabilizante (CYA) con un punto negro en el fondo de un tubo. Otros usan un método distinto. Consulta las instrucciones de tu kit.'),
  items(['Use the sample and drops or liquid in the amounts your kit lists.','Usa las cantidades de muestra y reactivo que indica tu kit.'],
   ['Use the light, viewing position and wait time in the directions. Read the mark when the dot is no longer visible, as your kit directs.','Respeta la luz, la posición y el tiempo de espera de las instrucciones. Lee la marca cuando se deje de ver el punto, según indique el kit.'],
   ['If the result is outside the tube’s range, have it checked with a test that can read that level.','Si el resultado queda fuera del rango del tubo, confírmalo con una prueba que pueda medir ese nivel.']),
 ]),
 'overnight-chlorine':title('How do I compare chlorine at dusk and dawn?','¿Cómo comparo el cloro al anochecer y al amanecer?',[
  compare(['At dusk','Al anochecer','After any product has fully mixed, write down the time and free chlorine.','Cuando el producto se haya mezclado del todo, anota la hora y el cloro libre.'],['At dawn','Al amanecer','Use the same test. Note the time, free chlorine and any chlorine added overnight, including by a feeder or salt system.','Usa la misma prueba. Anota la hora, el cloro libre y si se añadió cloro durante la noche, incluso mediante un dosificador o clorador salino.']),
  p('If chlorine holds at night and drops mainly by day, check sun and stabilizer (CYA). If it drops at night too, check for leaves or signs of algae from the deck. A drop gives you a clue. It cannot tell you the cause or the dose on its own.','Si el cloro se mantiene de noche y baja sobre todo de día, revisa el sol y el estabilizante (CYA). Si también baja de noche, busca hojas o señales de algas desde el borde. La bajada es una pista. Por sí sola no indica la causa ni la dosis.'),
  p('Follow the advice for today’s reading. Treat low chlorine when the plan directs.','Sigue las indicaciones del resultado de hoy. Corrige el cloro bajo cuando lo indique el plan.'),
 ]),
 'chlorine-false-low':title('Why might high chlorine read low?','¿Por qué puede parecer bajo un nivel de cloro alto?',[
  p('A very high chlorine level can bleach the color in some tests. A test may then look low or show zero even when the pool has a lot of chlorine.','Un nivel de cloro muy alto puede quitar el color a algunas pruebas. La prueba puede indicar poco cloro o cero aunque haya mucho en la piscina.'),
  p('If you may have added a lot of chlorine, wait before adding more. Retest with a kit for higher levels. If you cannot confirm it at home, a pool shop can test a fresh sample. Note what you added and when.','Si crees que añadiste mucho cloro, espera antes de añadir más. Repite la prueba con un kit para niveles más altos. Si no puedes confirmarlo en casa, una tienda de piscinas puede analizar una muestra nueva. Anota qué añadiste y cuándo.'),
 ]),
 'salt-alert-reading':title('Which salt system message is showing?','¿Qué mensaje muestra el sistema salino?',[
  p('Copy the exact words or code from the display. Find the model on the outside labels of the control box and salt cell. Use the manual for those models.','Copia el texto o el código exacto de la pantalla. Busca el modelo en las etiquetas exteriores del controlador y la célula. Usa los manuales de esos modelos.'),
  compare(['Example: “No flow”','Ejemplo: «Sin caudal»','Use the flow checks in the plan.','Sigue los pasos de caudal del plan.'],['Example: “Check salt”','Ejemplo: «Comprueba la sal»','Use a separate salt test. Compare it with the manual’s range.','Usa una prueba independiente de sal. Compara el resultado con el rango del manual.'],['Example: “Inspect cell”','Ejemplo: «Revisa la célula»','Use the manual to check what the reminder means and whether it permits you to inspect the cell.','Consulta qué significa el aviso y si el manual permite que revises la célula.']),
  p('Keep electrical covers closed. Leave safety devices in place.','Mantén cerradas las tapas eléctricas. No anules las protecciones.'),
 ]),
 'salt-output-percent':title('What does the output percent change?','¿Qué cambia el porcentaje de producción?',[
  p('On many systems, the percent changes how long the cell makes chlorine while the pump runs. A higher percent means a longer on time in the cycle. Check how your model works.','En muchos sistemas, el porcentaje cambia el tiempo que la célula produce cloro mientras funciona la bomba. Un porcentaje más alto alarga el tiempo de producción del ciclo. Comprueba cómo funciona tu modelo.'),
  p('Example: if your manual says 50% means half of each cycle, the cell makes chlorine during that half. Use a water test to measure the actual free chlorine in the pool.','Por ejemplo: si tu manual indica que el 50 % es la mitad de cada ciclo, la célula produce cloro durante esa mitad. Usa un análisis del agua para saber el cloro libre real de la piscina.'),
 ]),
};

export const chemistryCardAdditions={
 'alkalinity':[
  compare(['Example report row: Total alkalinity','Fila de ejemplo: alcalinidad total','Use the result in ppm next to this row. Some reports call it “TA.”','Usa el resultado en ppm junto a esa fila. Algunos informes la llaman «TA».'],['Example report row: pH','Fila de ejemplo: pH','Use the pH row to check how acidic or basic the water is.','Usa la fila de pH para saber lo ácida o básica que es el agua.']),
 ],
 'combined-chlorine':[p('Example from the same sample: 3.0 ppm total chlorine minus 2.8 ppm free chlorine gives 0.2 ppm combined chlorine. The math explains the reading. Use the plan and label to decide what to do.','Ejemplo con la misma muestra: 3,0 ppm de cloro total menos 2,8 ppm de cloro libre dan 0,2 ppm de cloro combinado. La resta explica la lectura. Sigue el plan y la etiqueta para saber qué hacer.')],
 'salt-reading':[compare(['Example display','Pantalla de ejemplo','“Check salt”','«Comprueba la sal»'],['Example test','Prueba de ejemplo','Your separate test is within the range in your manual. Wait before adding salt. Check the manual for the message.','La prueba independiente está en el rango del manual. No añadas sal todavía. Consulta el significado del aviso en el manual.'])],
 'salt-cell-care':[compare(['Model label','Etiqueta del modelo','Look on the outside of the cell and the control box. Read the manual for the exact models.','Busca en el exterior de la célula y del controlador. Lee el manual de los modelos exactos.'],['White buildup','Depósitos blancos','Look for a white crust between the metal plates only after a safe shutdown. Follow the manual.','Busca costra blanca entre las placas metálicas solo después de apagar el equipo con seguridad. Sigue el manual.'])],
};
