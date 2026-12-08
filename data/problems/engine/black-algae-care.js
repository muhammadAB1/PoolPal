// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {filterCleaningPoint} from './filter-flow-guidance.js';
const tr=(en,es)=>({en,'es-ES':es});
const step=(key,title,body,infoCards=[])=>({key,title,body,infoCards});

export const blackAlgaeRevision=3;
export const blackAlgaeReason=tr(
  'Firm dark spots that stayed attached or came back after earlier brushing point to black algae. A flat stain can look dark, too.',
  'Los puntos oscuros y firmes que siguieron adheridos o volvieron tras un cepillado previo apuntan a algas negras. Una mancha plana también puede verse oscura.',
);

export const blackAlgaePhases=[
  {first:'flow',title:tr('Get the pool ready', 'Prepara la piscina')},
  {first:'product',title:tr('Brush and treat the spots', 'Cepilla y trata los puntos')},
  {first:'filter',title:tr('Clean up and check again', 'Limpia y vuelve a comprobar')},
];

export const blackAlgaePlan=[
  step('flow',tr('Check water flow and clean the filter', 'Comprueba el caudal y limpia el filtro'),tr(
    'Keep people and pets out of the pool. Check that the jets flow as usual. Compare filter pressure with the clean reading at the same pump speed. Clean the filter when its guide calls for it. Fix weak or stopped flow before adding any product.',
    'Impide que personas y mascotas entren en la piscina. Comprueba que las boquillas den el caudal habitual. Compara la presión con la del filtro limpio a la misma velocidad. Limpia el filtro cuando lo indique su guía. Corrige el caudal débil o parado antes de añadir productos.',
  ),['filter-reading','backwash-discharge','black-algae-untreated']),
  step('debris',tr('Skim leaves and loose debris','Retira hojas y restos sueltos'),tr(
    'Use a long-handled net from the deck. Remove leaves and loose debris. Turn the pump off before emptying a basket. Restart only when the basket and lid are back in place.',
    'Usa una red de mango largo desde el borde. Retira las hojas y los restos sueltos. Apaga la bomba antes de vaciar un cesto. Enciéndela solo cuando el cesto y la tapa estén bien colocados.',
  )),
  step('readings',tr('Test the water before treatment','Analiza el agua antes de tratarla'),tr(
    'Test free chlorine, total chlorine, pH, alkalinity, and stabilizer (CYA). Use a kit that can read the chlorine range on the label. If you plan to use shock with calcium, test calcium hardness first. If stabilizer is high, check your pool’s target and the label before you treat.',
    'Mide cloro libre, cloro total, pH, alcalinidad y estabilizante (CYA). Usa un kit que lea el rango de cloro de la etiqueta. Si vas a usar un choque con calcio, mide primero la dureza cálcica. Si el estabilizante está alto, comprueba el objetivo de tu piscina y la etiqueta antes de tratar.',
  ),['water-tests']),
  step('algaeWater',tr('Adjust alkalinity and pH if needed','Ajusta la alcalinidad y el pH si hace falta'),tr(
    'Use the alkalinity range for your pool. If it is far out of range, fix it first to help pH stay steady. Then use the pH range on the shock label. If the label allows 7.2 to 7.4, aim there. Add products one at a time. Let each one mix for the full label time. Retest pH before adding shock. If chlorine is above your pH kit’s limit, wait or use a kit that can read it.',
    'Usa el rango de alcalinidad de tu piscina. Si está muy fuera de rango, corrígela primero para que el pH se mantenga estable. Luego usa el rango de pH de la etiqueta del choque. Si permite de 7,2 a 7,4, apunta a ese rango. Añade un producto cada vez. Deja que se mezcle durante el tiempo de su etiqueta. Vuelve a medir el pH antes del choque. Si el cloro supera el límite del kit de pH, espera o usa un kit apto.',
  ),['ph']),
  {...step('product',tr('Brush the spots and apply one labeled shock','Cepilla los puntos y aplica un solo choque adecuado'),tr(
    'When pH is in range, brush each raised spot from the deck. Check shaded steps, corners, and behind ladders. Use a brush made for your finish. Brushing breaks the tough coat so chlorine can reach the growth. Leave peeling or cracked areas alone.',
    'Cuando el pH esté en rango, cepilla desde el borde cada punto elevado. Revisa escalones a la sombra, esquinas y detrás de escaleras. Usa un cepillo apto para tu acabado. El cepillo rompe la capa dura y ayuda al cloro a llegar a las algas. Deja en paz las zonas peladas o agrietadas.',
  ),['black-algae-brush','black-algae-finish','shock-choice']),notes:[
    tr('Pick one pool shock labeled to treat algae. Check that it fits your finish and readings. Use the label’s dose for your pool size. Wear the gear listed on the label. Never mix pool chemicals. Keep tablets off the finish.',
      'Elige un solo choque indicado para algas. Comprueba que sea apto para tu acabado y tus valores. Usa la dosis de la etiqueta para tu volumen. Usa la protección indicada. Nunca mezcles productos de piscina. No pongas tabletas sobre el acabado.'),
    tr('Follow the label for when to run the pump and how long to filter. Check flow and filter pressure on the next run. Wait the full label time before you test the water or add more product.',
      'Sigue la etiqueta para saber cuándo poner en marcha la bomba y cuánto filtrar. Revisa el caudal y la presión del filtro en el siguiente ciclo. Respeta la espera de la etiqueta antes de medir el agua o añadir más producto.'),
  ]},
  step('filter',tr('Remove loose algae and clean your tools','Retira algas sueltas y limpia los útiles'),tr(
    'Vacuum loose algae if your finish and filter guides allow it. '+filterCleaningPoint.en+' Wash brushes, nets, floats, and toys away from the pool. Follow each item’s care guide. Rinse off dirt and let the gear dry before using it again. Wash swimwear as its tag directs.',
    'Aspira las algas sueltas si lo permiten las guías del acabado y del filtro. '+filterCleaningPoint['es-ES']+' Lava cepillos, redes, flotadores y juguetes lejos de la piscina. Sigue la guía de cada artículo. Enjuaga la suciedad y deja secar los útiles antes de usarlos. Lava los bañadores según su etiqueta.',
  ),['filter-reading','backwash-discharge']),
  step('verify',tr('Check the same spots after the label wait','Revisa los mismos puntos tras la espera'),tr(
    'Look from the deck after the label wait. Check the same spots again over the next few days. Save a new water test. Once the spots are gone, bring the water back to your pool’s usual ranges. Keep people and pets out until you can see the deepest part, the label allows swimming, and Swim Status is ready.',
    'Mira desde el borde tras la espera de la etiqueta. Vuelve a mirar los mismos puntos durante los próximos días. Guarda un análisis nuevo. Cuando los puntos se vayan, devuelve el agua a los rangos habituales de tu piscina. Impide el baño de personas y mascotas hasta que se vea la parte más profunda, la etiqueta permita nadar y el Estado de baño lo autorice.',
  ),['water-tests','black-algae-untreated']),
];

export const blackAlgaeReturn=step('black-algae-return',tr('Brush again and check before adding more','Vuelve a cepillar y comprueba antes de añadir más'),tr(
  'Brush the raised spots again if the finish allows it. Test free chlorine and check flow. If the label says to repeat, use its dose and wait. If the spots keep spreading after a full repeat, or the finish pits or peels, have the finish checked before adding more. A flat mark needs a stain test.',
  'Vuelve a cepillar los puntos elevados si lo permite el acabado. Mide el cloro libre y revisa el caudal. Si la etiqueta indica repetir, respeta su dosis y espera. Si los puntos se extienden tras repetir el ciclo completo o el acabado tiene huecos o se pela, pide que revisen el acabado antes de añadir más. Una marca plana requiere una prueba de manchas.',
),['black-algae-brush','black-algae-finish','surface-marks']);

export const blackAlgaeInfoCards={
  'black-algae-untreated':{title:tr('What happens if black algae is left untreated?','¿Qué pasa si no se tratan las algas negras?'),blocks:[
    {illustration:'black-algae-brush',alt:tr('A brush loosens the tough coat on a patch of dark pool growth.','Un cepillo afloja la capa dura de una mancha oscura en la piscina.')},
    {items:[
      tr('**More spots.** Patches can spread to shaded steps, walls, and corners. Check brushes, nets, and toys before putting them back in the pool.','**Más puntos.** Las manchas pueden llegar a escalones, paredes y esquinas a la sombra. Revisa cepillos, redes y juguetes antes de volver a meterlos en la piscina.'),
      tr('**Growth in small gaps.** Black algae can stay in pits in plaster or grout. If you see new pits or loose grout, check the finish before you brush harder.','**Crecimiento en huecos.** Las algas negras pueden quedar en huecos del revoco o de las juntas. Si ves huecos nuevos o juntas sueltas, revisa el acabado antes de cepillar con más fuerza.'),
      tr('**Growth that comes back.** The tough coat helps the growth last. A spot may fade and come back if some of it stays attached.','**Crecimiento que vuelve.** La capa dura protege las algas. El punto puede perder color y volver si queda una parte adherida.'),
    ]},
    {text:tr('Keep people and pets out while you check and treat the spots. Use a fresh water test and Swim Status before swimming again.','Impide que personas y mascotas entren mientras revisas y tratas los puntos. Usa un análisis reciente y consulta el Estado de baño antes de volver a nadar.')},
  ]},
  'black-algae-brush':{title:tr('Why do I need to brush black algae?','¿Por qué debo cepillar las algas negras?'),blocks:[
    {illustration:'black-algae-brush',alt:tr('A homeowner brushes from the deck. A close-up shows bristles loosening a dark coating on the pool wall.','Una persona cepilla desde el borde. Un acercamiento muestra las cerdas desprendiendo una capa oscura de la pared.')},
    {text:tr('Brush black algae to loosen its tough outer coat. This helps chlorine reach more of the growth. Green algae can float in the water. Black algae clings to the pool surface. It is made up of bacteria that grow together under a protective coat called a biofilm.','Cepilla las algas negras para aflojar su capa dura. Así el cloro llega a más partes de la zona. Las algas verdes pueden flotar en el agua. Las algas negras se adhieren a la piscina. Son bacterias que crecen juntas bajo una capa protectora llamada biopelícula.')},
    {heading:tr('Why chlorine alone may not clear black algae','Por qué el cloro solo puede no quitar las algas negras')},
    {items:[
      tr('The outer coat protects the growth. Brushing breaks up this coat so the chlorine can reach more of the spot.', 'La capa exterior protege las algas. Al cepillar, se rompe la capa y el cloro puede llegar a más partes de la zona.'),
      tr('Growth can hide in tiny gaps. Some can stay in pits in rough plaster, gunite, or grout and grow back after the spot fades.', 'Las algas pueden quedar en huecos pequeños del yeso rugoso, la gunita o las juntas y volver a crecer cuando el punto ya no se ve.'),
      tr('One pass may loosen only the top. Use a brush made for your finish and follow the treatment label. Use a long pole from the deck. Leave spots beyond its reach alone and report where they are.', 'Una pasada puede quitar solo la parte de arriba. Usa un cepillo apto para tu revestimiento y sigue la etiqueta. Usa un mango largo desde el borde. Deja en paz los puntos que no alcances e indica dónde están.'),
    ]},
  ]},
  'black-algae-finish':{title:tr('Which brush is best for removing black algae?','¿Qué cepillo es mejor para quitar las algas negras?'),blocks:[
    {illustration:'black-algae-finish',alt:tr('A steel-bristle pool brush beside rough plaster and a nylon-bristle brush beside vinyl and fiberglass samples.','Un cepillo de acero junto a yeso rugoso y un cepillo de nailon junto a muestras de vinilo y fibra de vidrio.')},
    {table:{headers:[tr('Pool finish','Revestimiento'),tr('Brush to use','Cepillo adecuado')],rows:[
      [tr('White plaster, gunite, or concrete','Yeso blanco, gunita u hormigón'),tr('Use a compatible brush. Use stainless steel only if your finish maker allows it.','Usa un cepillo apto. Usa acero inoxidable solo si lo permite el fabricante del revestimiento.')],
      [tr('Pebble, quartz, or colored plaster','Piedra, cuarzo o yeso de color'),tr('Start with nylon if your finish guide allows it. Use a wire brush only if the guide lists it.','Empieza con nailon si lo permite la guía de tu acabado. Usa un cepillo metálico solo si lo indica la guía.')],
      [tr('Vinyl, fiberglass, or paint','Vinilo, fibra de vidrio o pintura'),tr('Use a soft nylon brush made for your finish. Wire can scratch or tear it.','Usa un cepillo de nailon suave apto para ese acabado. El metal puede rayarlo o rasgarlo.')],
    ]}},
    {text:tr('Use direct spot treatment only if the exact product label gives that method and the finish maker allows it. Check both first. Chlorine tablets or dry shock can leave lasting marks on a finish. Never mix chlorine into a paste or put it in a sock. If the label gives only water treatment directions, use those.','Trata un punto directamente solo si la etiqueta del producto indica ese método y el fabricante del revestimiento lo permite. Comprueba ambos primero. Las tabletas o el choque granulado pueden dejar marcas permanentes. Nunca prepares una pasta de cloro ni lo pongas en un calcetín. Si la etiqueta solo indica cómo tratar el agua, sigue esas indicaciones.')},
  ]},
};
