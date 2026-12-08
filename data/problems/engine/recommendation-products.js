// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {cleanerProductObservation} from './device-observations.js';
import {verifiedProductLink} from './verified-product-links.js';

const tr = (en, es) => ({en, 'es-ES':es});

function product(asin, name, kind, body, chemical = false) {
  return {asin,name,kind,body,chemical,url:verifiedProductLink(asin)};
}

const lightAshProductCopy={
  splashGoggles:tr('Wear these while clearing light plant ash to protect your eyes from dust and splashes. Check that they fit snugly with your respirator.','Úsalas al retirar ceniza ligera de plantas para proteger los ojos del polvo y las salpicaduras. Comprueba que ajusten bien con el respirador.'),
  fineNet:tr('Skim a light layer of plant ash from the deck. Use a pole that lets you reach without leaning over the pool.','Recoge una capa ligera de ceniza de plantas desde el borde. Usa un mango que te permita llegar sin inclinarte sobre la piscina.'),
  nylonBrush:tr('Loosen settled light ash from the deck. Use this brush only if your pool finish allows nylon brushes.','Desprende la ceniza ligera depositada desde el borde. Usa este cepillo solo si tu revestimiento admite cerdas de nailon.'),
  test:tr('Test free chlorine, pH, and total alkalinity after the ash is out and the water has circulated.','Mide el cloro libre, el pH y la alcalinidad total tras retirar la ceniza y dejar que circule el agua.'),
};
const blackAlgaeProductCopy={
  nylonBrush:tr('Use a long pole to brush from the deck. Choose this nylon brush only if your finish maker allows it.','Usa un mango largo para cepillar desde el borde. Elige este cepillo de nailon solo si lo permite el fabricante del revestimiento.'),
};

const stripProducts=new Set(['strips','easyStrips','saltStrips','metalTest']);
const kitProducts=new Set(['test','basicPhKit','saltDrop','dpdKit','digitalKit','saltMeter','chlorineDrop','manganeseKit','phosphateKit']);
const heatingToolKeys=['thermometer','outdoorThermometer','gardenHose','cartridgeRinseNozzle','backwashHose'];
const optionalProducts=new Set(['maintenanceTabs','oilSponge','metalStainPreventer','cartridgeRinseNozzle',
  'outdoorThermometer','gardenHose','backwashHose']);
const shockProducts=new Set(['calHypo','blackAlgaeShock']);
const lowChlorineFindings=new Set(['chlorine-low','lowFC','lowSanitizer']);
const manualCleanerTools=['poolPole','fineNet','nylonBrush','handheldVac'];
const manualCleanerSteps=new Set(['cleaner-power','cleaner-collect','cleaner-obstacle',
  'cleaner-cycle','cleaner-layout','cleaner-source','cleaner-suction','cleaner-booster',
  'cleaner-route-result','cleaner-flow-result','cleaner-drive-result','cleaner-identify']);
const manualCleanerReviewIds=new Set(['cleaner-type-review','cleaner-control-review']);
const vacuumFirstCleanerIds=new Set(['cleaner-collection-check','cleaner-dirt-source','cleaner-debris-lift','cleaner-debris-trail']);
export const cleanerModelParts=[
  {types:['robot'],models:['dolphin nautilus cc plus','dolphin nautilus cc plus w/ wi-fi',
    'dolphin nautilus cc plus wi-fi','nautilus cc plus','99996403-pcf','99996409-pci'],
    parts:{collector:'dolphinPanels',fineDirt:'dolphinPanels'}},
  {types:['pressure'],models:['polaris 280','polaris vac-sweep 280','vac-sweep 280','f5'],
    parts:{collector:'polaris280Bag',swivel:'polarisD20'}},
  {types:['pressure'],models:['polaris 360','polaris vac-sweep 360','vac-sweep 360','f1'],
    parts:{collector:'polaris360Bag',fineDirt:'polarisFineBag',hose:'polaris360Hose'}},
  {types:['pressure'],models:['polaris 380','polaris vac-sweep 380','vac-sweep 380','f3'],
    parts:{collector:'polaris360Bag',fineDirt:'polarisFineBag',swivel:'polarisD20'}},
  {types:['suction'],models:['zodiac mx6','zodiac mx6 elite','zodiac mx8','zodiac mx8 elite',
    'mx6','mx6 elite','mx8','mx8 elite'],
    parts:{track:'zodiacTrack',hose:'zodiacHose',leaves:'zodiacLeafCatcher'}},
  {types:['suction'],models:['zodiac t5 duo','baracuda t5 duo','t5 duo'],
    parts:{connector:'zodiacConnector',hose:'zodiacHose',leaves:'zodiacLeafCatcher'}},
];
const cleanerPartSteps={
  collector:['cleaner-collect','cleaner-debris-timing','cleaner-drive-result'],
  fineDirt:['cleaner-debris-timing','cleaner-collect','cleaner-drive-result'],
  hose:['cleaner-suction','cleaner-pressure-flow','cleaner-layout','cleaner-route-result','cleaner-flow-result'],
  connector:['cleaner-suction','cleaner-layout','cleaner-route-result'],
  swivel:['cleaner-pressure-flow','cleaner-layout','cleaner-route-result','cleaner-flow-result'],
  track:['cleaner-suction','cleaner-obstacle','cleaner-route-result','cleaner-flow-result'],
  leaves:['cleaner-suction','cleaner-flow-result'],
};
const routineTestTools=['dpdKit','digitalKit'];
const spotBrushFinishes=new Set(['plaster','pebble','tile','vinyl','fiberglass']);
const filterReturnIds=new Set(['filter-return-cartridge','filter-return-sand','milkyMedia']);
const chlorineTestMax=20;
const minimumRecommendations=4;
const observationTools=['fieldNotes','timer','inspectionLight','markingTape'];
const atHomeTools=['fieldNotes','timer','labelMarker','markingTape'];
const waterSampleTools=['sampleBottle','timer','fieldNotes','thermometer'];
const surfaceTools=['surfaceCloth','bucket','fieldNotes','inspectionLight'];
const observationOnlyFindings=new Set(['cleaner-safe-access','cleaner-use-conditions','heater-safe-access',
  'control-safe-access','light-water-level','salt-safe-view','salt-cell-damage','loss-safe-check']);
const incidentCleanupFindings=new Set(['formed','vomit','diarrhea','animal-disinfection','animal-gone']);
const zeroProductFindings=new Set(['flood','sewage','visibility','hazard','treatment','ready']);

export const recommendationInventory = {
  fieldNotes:product('B0CWSB1N8F','Rite in the Rain 735-3X Pocket Notebooks, 3-pack',
    tr('Pool logbook','Cuaderno de piscina'),
    tr('Write down what you saw, when it happened, and any readings or settings. A notebook you already own or the notes app on your phone works too.',
      'Anota qué viste, cuándo ocurrió y los valores o ajustes. También sirve un cuaderno que ya tengas o las notas del teléfono.')),
  inspectionLight:product('B00143JZ08','Streamlight 66318 MicroStream Pocket Flashlight',
    tr('Flashlight for outside checks','Linterna para revisiones por fuera'),
    tr('Use from a dry spot to read an outside label or see an area already safe to view. Leave covers closed. Keep the flashlight out of the water.',
      'Úsala desde un lugar seco para leer una etiqueta exterior o ver una zona ya accesible. Deja las tapas cerradas. Mantén la linterna fuera del agua.')),
  labelMarker:product('B00006IFHD','Sharpie Fine Point Black Permanent Markers, 12-pack',
    tr('Marker for records and labels','Rotulador para notas y etiquetas'),
    tr('Write the date or model on your notes or on a removable label. A pen you already have also works.',
      'Escribe la fecha o el modelo en tus notas o en una etiqueta removible. También sirve un bolígrafo que ya tengas.')),
  timer:product('B07D3BFY6R','Antonki Digital Count-Up and Countdown Timers, 2-pack',
    tr('Timer for tests and checks','Temporizador para pruebas y revisiones'),
    tr('Time the wait in the test or equipment guide, or note when a change occurs during normal use. A phone timer works too. Keep it dry.',
      'Mide la espera indicada en la guía o anota cuándo ocurre un cambio durante el uso normal. También sirve el temporizador del teléfono. Mantenlo seco.')),
  sampleBottle:{
    sku:'34236',name:'Nalgene Wide-Mouth HDPE Bottle, 4 oz / 125 mL',url:'https://www.usplastic.com/catalog/item.aspx?itemid=34236',
    kind:tr('Fresh water sample bottle','Botella para una muestra de agua'),
    body:tr('Use a clean bottle for a fresh sample if your test or pool store allows it. Check how much water they need and test promptly. Use any bottle supplied by the lab.',
      'Usa una botella limpia para tomar una muestra reciente si la prueba o tienda lo permite. Comprueba cuánta agua necesitan y analiza pronto. Usa el envase del laboratorio si te da uno.'),
  },
  basicPhKit:product('B00305A80O','Taylor K-1004 DPD Pool and Spa Test Kit',
    tr('pH drop test option','Opción de prueba de pH con gotas'),
    tr('Use the pH test within its 6.8–8.2 range. Choose one test method and follow its guide, including its limits for testing after shock.',
      'Usa la prueba de pH dentro del rango de 6,8 a 8,2. Elige un método y sigue su guía, incluidos los límites para medir tras un choque.')),
  poolPole:product('B0032JSQ5M','Swimline HydroTools 8351 Telescopic Pool Pole, 6–12 ft.',
    tr('Telescopic pool pole','Mango telescópico para piscina'),
    tr('Use with a net or brush that fits this pole. Choose a length that lets you work from the deck.',
      'Úsalo con una red o un cepillo compatibles. Elige un largo que te permita trabajar desde el borde.')),
  leafVac:product('B0007PZN9Q','Poolmaster 28300 Big Sucker Leaf Vacuum',
    tr('Garden-hose leaf vacuum','Limpiahojas para manguera'),
    tr('Use for leaves that have settled on the floor, if it suits your pool finish. It needs a compatible pole and a garden hose, and adds water as it runs.',
      'Úsalo para hojas en el fondo si es apto para tu revestimiento. Necesita un mango compatible y una manguera, y añade agua mientras funciona.')),
  dpdKit:product('B001DNXK78','Taylor K-2005 Complete DPD Pool Test Kit',
    tr('Routine test kit option','Opción de kit para análisis habituales'),
    tr('Choose this kit for routine pool readings within its range. For a high or out-of-range chlorine result, use a suitable FAS-DPD kit.',
      'Elige este kit para valores habituales dentro de su rango. Para un nivel de cloro alto o fuera de rango, usa un kit FAS-DPD adecuado.')),
  digitalKit:product('B08B5NHM1W','LaMotte ColorQ 2x PRO 7 Pool Water Test Kit, 2086',
    tr('Digital water test kit option','Opción de kit digital para analizar el agua'),
    tr('This digital kit measures common pool readings, including chlorine, pH, and stabilizer. Check the range for each test before choosing it.',
      'Este kit digital mide valores habituales, como cloro, pH y estabilizante. Comprueba el rango de cada prueba antes de elegirlo.')),
  chlorineDrop:product('B003V4YZEO','Taylor K-1515-A FAS-DPD Chlorine Drop Test',
    tr('Chlorine drop test, up to 20 ppm','Prueba de cloro con gotas, hasta 20 ppm'),
    tr('Measure free and combined chlorine in one sample up to 20 ppm. Follow the kit directions. If it cannot give a result in range, take a fresh sample to a pool store or lab that can measure higher levels.',
      'Mide el cloro libre y combinado en una sola muestra hasta 20 ppm. Sigue las indicaciones del kit. Si no obtienes un valor dentro del rango, lleva una muestra nueva a una tienda de piscinas o laboratorio que mida valores más altos.')),
  manganeseKit:{
    sku:'3588-02',name:'LaMotte Low Range Manganese Test Kit, 3588-02',
    url:'https://lamotte.com/product/low-range-manganese-test-kit-3588-02/',
    kind:tr('Manganese test, 0.05 to 1.0 ppm','Prueba de manganeso, de 0,05 a 1,0 ppm'),
    body:tr('Use a fresh pool water sample and follow the kit’s directions. If the result is unclear or outside the kit’s range, have a pool store or lab check the sample for manganese.',
      'Usa una muestra reciente de la piscina y sigue las instrucciones del kit. Si el valor no está claro o queda fuera del rango, pide a una tienda de piscinas o laboratorio que mida el manganeso en la muestra.'),
  },
  phosphateKit:{
    sku:'HI7134',name:'Hanna Instruments Pool Line Phosphate Checker HI7134',
    url:'https://hannainst.com/Pool-Line-Phosphate-low-range-Checker-HC-Colorimeter-HI7134.html',
    kind:tr('Optional phosphate test, 0.00 to 2.50 ppm','Prueba opcional de fosfatos, de 0,00 a 2,50 ppm'),
    body:tr('Use a fresh sample and follow the kit instructions. When you save a result, select ppm and PO₄. If it is above the kit’s range, ask a pool store or lab for a phosphate test that covers the level.',
      'Usa una muestra reciente y sigue las instrucciones del kit. Al guardar el resultado, selecciona ppm y PO₄. Si supera el rango del kit, pide a una tienda de piscinas o laboratorio una prueba que cubra ese valor.'),
  },
  dePowder:product('B002WKK6WI','Dicalite DE25BOX Pool Filter Powder, 25 lb',
    tr('Pool-grade D.E. filter powder','Polvo de diatomeas para filtros de piscina'),
    tr('Use only if your D.E. filter guide calls for this type of powder. Measure the refill amount for the work you did. Follow the bag’s dust precautions.',
      'Úsalo solo si la guía de tu filtro de diatomeas indica este tipo de polvo. Mide la cantidad de recarga que corresponda al trabajo hecho. Sigue las precauciones contra el polvo del envase.')),
  deScoop:product('B00C405OW8','Aladdin E-Z Scoop #300',
    tr('D.E. measuring scoop','Cuchara medidora de diatomeas'),
    tr('Use when your filter guide calls for a scoop. Check how much your powder weighs per scoop before you measure a refill.',
      'Úsala si la guía del filtro indica una cuchara medidora. Comprueba cuánto pesa una medida del polvo antes de medir la recarga.')),
  saltMeter:product('B01BXDTSXW','eSeasonGear SALT-3050 Digital Salinity Meter',
    tr('Digital salt test option','Opción de medidor digital de sal'),
    tr('Use the saltwater pool setting with a fresh water sample to check salt. Check the meter’s range and follow its calibration guide.',
      'Usa el ajuste para piscinas salinas con una muestra recién tomada. Comprueba el rango del medidor y sigue su guía de calibración.')),
  markingTape:product('B00004Z4DU','3M ScotchBlue Original Painter’s Tape, 1.88 in.',
    tr('Removable marker tape','Cinta para marcar niveles'),
    tr('Mark the starting water level on the outside of the dry bucket. Keep the tape off the pool finish.',
      'Marca el nivel inicial del agua por fuera del cubo seco. Mantén la cinta fuera del revestimiento de la piscina.')),
  tapeMeasure:product('B00002X2GQ','STANLEY PowerLock 33-425 Tape Measure, 25 ft.',
    tr('Tape measure','Cinta métrica'),
    tr('Compare the pool water level with the same fixed point at the start and end of the check. Take both readings from the deck.',
      'Compara el nivel del agua con el mismo punto fijo al inicio y al final. Toma las dos medidas desde el borde.')),
  cartridgeComb:product('B00GS580BC','Mi-Way Aqua Comb Pool Filter Cartridge Cleaning Tool',
    tr('Cartridge rinse tool option','Opción de herramienta para enjuagar cartuchos'),
    tr('Choose this in place of a regular nozzle only if the comb fits the folds and your filter guide allows it.',
      'Elígela en lugar de una boquilla normal solo si encaja entre los pliegues y la guía del filtro permite usarla.')),
  dolphinPanels:product('B00N4SVMDO','Maytronics Dolphin 9991432-R4 Ultra-Fine Filter Panels, 4-pack',
    tr('Model-matched cleaner filter panels','Paneles filtrantes para modelos compatibles'),
    tr('Use if a panel is damaged or fine dirt passes through a clean, fitted filter. Check that your exact Dolphin model lists 9991432-R4. Reseat an intact loose panel first.',
      'Úsalos si hay un panel dañado o pasa suciedad fina por el filtro limpio y bien puesto. Comprueba que tu modelo Dolphin exacto indique 9991432-R4. Si un panel suelto está intacto, vuelve a colocarlo.')),
  polaris280Bag:product('B002IKLOAA','Polaris K13 All-Purpose Zippered Debris Bag',
    tr('Replacement bag for Polaris 280','Bolsa de repuesto para Polaris 280'),
    tr('Choose this if the bag is torn or missing and your Polaris 280 parts guide lists K13. If the bag is intact, empty it and check the fit first.',
      'Elígela si la bolsa está rota o falta y el manual de tu Polaris 280 indica K13. Si está entera, vacíala y comprueba primero el ajuste.')),
  polaris360Bag:product('B002HRET8I','Polaris 9-100-1014 All-Purpose Debris Bag',
    tr('Replacement bag for Polaris 360 or 380','Bolsa de repuesto para Polaris 360 o 380'),
    tr('Choose this if the bag is torn or missing and your Polaris 360 or 380 guide lists 9-100-1014.',
      'Elígela si la bolsa está rota o falta y el manual de tu Polaris 360 o 380 indica 9-100-1014.')),
  polarisFineBag:product('B000YBS8UE','Polaris 9-100-1015 Sand and Silt Bag',
    tr('Fine debris bag for Polaris 360 or 380','Bolsa para residuos finos de Polaris 360 o 380'),
    tr('Use if fine sand passes through a clean, fitted bag and your Polaris 360 or 380 parts guide lists 9-100-1015. Empty it when it fills.',
      'Úsala si pasa arena fina por una bolsa limpia y bien puesta y el manual de tu Polaris 360 o 380 indica 9-100-1015. Vacíala cuando se llene.')),
  polarisD20:product('B001BLG6HI','Polaris D20 White Ball-Bearing Feed Hose Swivel',
    tr('Replacement pressure hose swivel','Unión giratoria de repuesto para manguera a presión'),
    tr('Use if the swivel leaks or will not turn and the guide for your Polaris 280 or 380 feed hose lists D20. Turn off both pumps and release pressure before replacing it.',
      'Úsala si la unión pierde agua o no gira y la guía de la manguera de tu Polaris 280 o 380 indica D20. Apaga ambas bombas y libera la presión antes de cambiarla.')),
  polaris360Hose:product('B00A47H5S4','Polaris 9-100-3102 White Feed Hose Section, 6 ft.',
    tr('Replacement hose section for Polaris 360','Tramo de manguera de repuesto para Polaris 360'),
    tr('Replace a split or permanently kinked white 6-foot feed section only if your Polaris 360 guide lists 9-100-3102. Reset the hose length and floats as the guide shows.',
      'Cambia un tramo blanco de 6 pies que esté rajado o doblado solo si la guía de tu Polaris 360 indica 9-100-3102. Ajusta el largo y los flotadores como indica la guía.')),
  zodiacTrack:product('B00C404LEA','Zodiac R0526100 Replacement Track, 1 pack',
    tr('Replacement track for Zodiac MX6 or MX8','Oruga de repuesto para Zodiac MX6 o MX8'),
    tr('Use this single track if yours is worn or torn and the parts guide for your MX6, MX6 Elite, MX8 or MX8 Elite lists R0526100.',
      'Usa esta oruga si la tuya está gastada o rota y la guía de tu MX6, MX6 Elite, MX8 o MX8 Elite indica R0526100.')),
  zodiacHose:product('B006GWS5XK','Zodiac R0527700 Twist-Lock Hose Section, 39 in.',
    tr('Replacement twist-lock hose section','Tramo de manguera con cierre de giro'),
    tr('Use if a standard section is split or stays kinked and your Zodiac guide lists R0527700. Reconnect a loose section if it is still intact.',
      'Úsalo si un tramo normal está rajado o sigue doblado y tu guía Zodiac indica R0527700. Vuelve a conectar un tramo suelto si está intacto.')),
  zodiacConnector:product('B00E4QFQB4','Zodiac R0526900 Blue Quick-Connect Hose Clip',
    tr('Cleaner-end hose clip for Zodiac T5 Duo','Clip de manguera para Zodiac T5 Duo'),
    tr('Use only if the clip at the cleaner end is broken and your T5 Duo guide lists R0526900. It is a clip, not a length of hose.',
      'Úsalo solo si el clip de unión al limpiafondos está roto y la guía de tu T5 Duo indica R0526900. Es un clip de unión.')),
  zodiacLeafCatcher:product('B00JJ5I5J0','Zodiac CLC500 Cyclonic Leaf Catcher',
    tr('Optional suction hose leaf catcher','Recogedor de hojas opcional para manguera de aspiración'),
    tr('Use if leaves keep clogging a compatible suction hose and the main pump has normal flow. Turn off the pump before fitting it. Remove it before swimming.',
      'Úsalo si las hojas atascan con frecuencia una manguera de aspiración compatible y la bomba principal tiene caudal normal. Apaga la bomba antes de colocarlo. Retíralo antes del baño.')),
  poolBlasterMax:product('B001B3SKN4','Water Tech Pool Blaster Max Cordless Pool Vacuum, 30000ML',
    tr('Optional manual vacuum for more debris','Aspirador manual opcional para más residuos'),
    tr('Choose this larger manual vacuum for ordinary dirt on the pool floor. It collects debris without using the pool pump. Follow its instructions for your pool finish and depth.',
      'Elige este aspirador manual de mayor tamaño para suciedad normal del fondo. Recoge residuos sin usar la bomba de la piscina. Sigue sus instrucciones para tu acabado y profundidad.')),
  test:product('B004BGF7TI','Taylor K-2006 FAS-DPD Complete Pool Test Kit',
    tr('Drop test kit','Kit de gotas'),
    tr('Use it to measure free and combined chlorine, pH, total alkalinity, calcium hardness, or stabilizer. Check that the kit covers the range you need.',
      'Úsalo para medir cloro libre y combinado, pH, alcalinidad total, dureza cálcica o estabilizante. Comprueba que el kit cubra el rango que necesitas.')),
  strips:product('B0083SMU7C','AquaChek Silver 7-Way Test Strips, 100 count',
    tr('Test strips','Tiras de análisis'),
    tr('Use for a quick chlorine, pH, alkalinity, or stabilizer check. Confirm an unusual or out-of-range result with a suitable drop test.',
      'Úsalas para comprobar rápidamente cloro, pH, alcalinidad o estabilizante. Confirma un valor extraño o fuera de escala con una prueba de gotas adecuada.')),
  easyStrips:product('B09MSY8BLB','EASYTEST 7-Way Pool Test Strips, 150 count',
    tr('Test strips','Tiras de análisis'),
    tr('Use the bottle chart to recheck a routine chlorine, pH, alkalinity, or stabilizer result. Switch to a suitable drop test if the strips disagree.',
      'Usa la tabla del envase para revisar un valor habitual de cloro, pH, alcalinidad o estabilizante. Usa una prueba de gotas adecuada si las tiras no coinciden.')),
  saltDrop:product('B001DO35EU','Taylor K-1766 Saltwater Chloride Drop Test Kit',
    tr('Salt drop test','Prueba de sal con gotas'),
    tr('Use this separate salt test to confirm a reading before changing the salt level or comparing it with your generator display.',
      'Usa esta prueba de sal independiente antes de cambiar el nivel o compararlo con la pantalla del clorador.')),
  saltStrips:product('B0036UNV8E','AquaChek White Salt Titrators, 10 count',
    tr('Salt test strips','Tiras de sal'),
    tr('Use the chart in this package to check salt. Confirm an unexpected or borderline result with a salt drop test.',
      'Usa la tabla de este envase para comprobar la sal. Confirma un valor inesperado o cerca del límite con una prueba de gotas para sal.')),
  thermometer:product('B0F82YHBYQ','TempPro TP211B Wireless Floating Pool Thermometer',
    tr('Pool thermometer','Termómetro de piscina'),
    tr('Measure pool water temperature when the checklist or your equipment manual gives a temperature limit.',
      'Mide la temperatura del agua cuando la lista o el manual de tu equipo indique un límite.')),
  outdoorThermometer:product('B00P05K79O','Taylor 480BZN Heritage Outdoor Dial Thermometer',
    tr('Outdoor air thermometer','Termómetro de aire exterior'),
    tr('If you need a local air reading, place the thermometer in the shade away from the heat pump’s discharge air. Compare the reading with the heat pump’s outdoor limits in its manual.',
      'Si necesitas medir el aire de tu zona, pon el termómetro a la sombra y lejos del aire que expulsa la bomba de calor. Compara la lectura con los límites de temperatura exterior del manual de la bomba de calor.')),
  gardenHose:product('B003TFE7ZM','Flexzilla HFZG550YW Garden Hose, 5/8 in. × 50 ft.',
    tr('Garden hose','Manguera de jardín'),
    tr('Use a garden hose if the water is below your pool’s usual skimmer level. Keep the hose end above the water and stop filling at the normal mark.',
      'Usa una manguera de jardín si el agua está por debajo del nivel habitual del skimmer. Deja el extremo de la manguera por encima del agua y deja de llenar al llegar a la marca habitual.')),
  backwashHose:product('B007OTEJGG','Poolmaster 32170 Heavy-Duty Backwash Hose, 1½ in. × 50 ft.',
    tr('Backwash hose','Manguera para el lavado a contracorriente'),
    tr('Use only if your sand or D.E. filter manual calls for backwashing and your waste outlet needs a hose. Choose this size only for a 1½-inch outlet. Check that it reaches an approved discharge point. Skip it if you have a fixed waste line.',
      'Úsala solo si el manual de tu filtro de arena o diatomeas indica un lavado a contracorriente y la salida necesita una manguera. Elige este tamaño solo si tu salida mide 1½ pulgadas. Comprueba que llegue a un punto de descarga autorizado. Si ya tienes una línea fija de desagüe, no hace falta.')),
  fineNet:product('B07D8JJ5ZT','Sunnyglade Heavy-Duty Fine Mesh Leaf Rake',
    tr('Fine-mesh pool net','Red de piscina de malla fina'),
    tr('Use this net with a compatible pole from the deck to lift reachable small pieces or floating debris when the plan calls for skimming.',
      'Usa esta red con un mango compatible desde el borde para retirar trozos pequeños o residuos flotantes al seguir el paso de recogida.')),
  deepNet:product('B08NPRYKH4','POOLWHALE Professional Deep Leaf Skimmer Net',
    tr('Deep pool net','Red profunda para piscinas'),
    tr('Use this deep net with a compatible pole to lift reachable larger debris from the deck.',
      'Usa esta red profunda con un mango compatible para retirar residuos grandes que alcances desde el borde.')),
  nylonBrush:product('B08QJNFVST','Sepetrel 17.5-inch Reinforced Pool Brush',
    tr('Pool brush','Cepillo para piscinas'),
    tr('Use a compatible pole to brush the areas in your plan if your finish allows this kind of brush.',
      'Usa un mango compatible para cepillar las zonas indicadas si el revestimiento admite este tipo de cepillo.')),
  bagSalt:product('B000NHZIXY','Morton Pool Salt, 40 lb',
    tr('Pool salt','Sal para piscinas'),
    tr('Use after a separate test confirms low salt and your system manual allows this kind of salt. Check the level again after it mixes.',
      'Úsala cuando una prueba independiente confirme sal baja y el manual acepte este tipo de sal. Repite el análisis después de que se mezcle.'),true),
  phUp:product('B084GPWRBL','Clorox Pool&Spa pH Up, 4 lb',
    tr('pH increaser','Aumentador de pH'),
    tr('Use when the plan calls for raising measured low pH and the bag’s starting range fits your reading. Mix and retest as directed.',
      'Úsalo si el plan indica subir un pH bajo medido y el rango inicial del envase coincide con tu valor. Deja mezclar y vuelve a medir según la etiqueta.'),true),
  phDown:product('B084GPS6KR','Clorox Pool&Spa pH Down, 5 lb',
    tr('pH decreaser','Reductor de pH'),
    tr('Use when the plan calls for lowering measured high pH and the bag’s starting range fits your reading. Follow its own dose and retest instructions.',
      'Úsalo si el plan indica bajar un pH alto medido y el rango inicial del envase coincide con tu valor. Sigue su dosis y las indicaciones para volver a medir.'),true),
  hthPhDown:product('B09R82LWY3','HTH Pool Care pH Down, 5 lb',
    tr('Alternative pH decreaser','Reductor de pH alternativo'),
    tr('Choose this alternative if its label covers your measured high pH. Use its own directions for the dose and when to retest.',
      'Elige esta alternativa si su etiqueta admite tu pH alto medido. Sigue sus propias indicaciones de dosis y análisis posterior.'),true),
  alkalinityUp:product('B084GQFX1S','Clorox Pool&Spa Alkalinity Increaser, 5 lb',
    tr('Alkalinity increaser','Aumentador de alcalinidad'),
    tr('Use when the plan confirms low total alkalinity and the label allows the correction for your starting pH.',
      'Úsalo cuando el plan confirme alcalinidad total baja y la etiqueta permita el ajuste con tu pH inicial.'),true),
  calciumUp:product('B084GQH8YF','Clorox Pool&Spa Calcium Hardness Increaser, 4 lb',
    tr('Calcium hardness increaser','Aumentador de dureza cálcica'),
    tr('Use for confirmed low calcium hardness if the directions fit your pool finish and your measured result.',
      'Úsalo si se confirma dureza cálcica baja y las indicaciones son adecuadas para tu revestimiento y el valor medido.'),true),
  stabilizer:product('B084GPVPMM','Clorox Pool&Spa Chlorine Stabilizer, 4 lb',
    tr('Chlorine stabilizer','Estabilizante de cloro'),
    tr('Use when your plan calls for more stabilizer in an outdoor pool. Follow the package’s dissolving and retest times.',
      'Úsalo cuando el plan indique subir el estabilizante en una piscina al aire libre. Respeta los tiempos de disolución y análisis del envase.'),true),
  liquidChlorine:product('B0G5S17MFC','HASA Sani-Clor Liquid Pool Chlorine, 12.5%, 1 gallon',
    tr('Liquid pool chlorine','Cloro líquido para piscinas'),
    tr('Use after a fresh test confirms low free chlorine and the water flows normally. This liquid adds no calcium or stabilizer. Use the label’s routine dose only if it fits your pool and readings. Wear the eye protection and chemical-resistant gloves on the label.',
      'Úsalo si un análisis reciente confirma cloro libre bajo y el agua circula bien. Este líquido no añade calcio ni estabilizante. Usa la dosis de mantenimiento de la etiqueta solo si se ajusta a tu piscina y a tus valores. Usa la protección ocular y los guantes resistentes a químicos indicados.'),true),
  cartridgeRinseNozzle:product('B09X6DRVLR','Melnor RelaxGrip 8-Pattern Hose Nozzle, 65188AMZ',
    tr('Cartridge filter rinse nozzle','Boquilla para enjuagar filtros de cartucho'),
    tr('Use a garden hose with this nozzle when your cartridge filter manual calls for rinsing. Follow the manual to shut off the pump and release pressure. Use the spray setting it allows.',
      'Usa esta boquilla con una manguera de jardín si el manual del filtro de cartucho indica enjuagarlo. Sigue el manual para apagar la bomba y liberar la presión. Usa el tipo de chorro que indique.')),
  calHypo:product('B09R81TQBS','HTH 52040B Pool Care Shock Ultra, 6 × 1 lb',
    tr('Cal-hypo shock','Cloro de choque de hipoclorito cálcico'),
    tr('Choose one shock. This one adds calcium. Use it only with normal flow, room for more calcium, and a label that fits your finish and starting readings.',
      'Elige un solo choque. Este añade calcio. Úsalo solo con caudal normal, si la piscina admite más calcio y la etiqueta permite tu revestimiento y valores iniciales.'),true),
  blackAlgaeShock:product('B0BQCRQ9JV','Clorox Pool&Spa Shock XtraBlue+, 6 × 1 lb',
    tr('Shock for black algae','Choque para algas negras'),
    tr('Test first and follow the bag’s algae directions. Use only with normal flow and room for more stabilizer (CYA). Choose one shock that suits your finish.',
      'Analiza el agua primero y sigue las indicaciones para algas del envase. Úsalo solo con caudal normal y si la piscina admite más estabilizante (CYA). Elige un solo choque apto para tu revestimiento.'),true),
  maintenanceTabs:product('B002WKS5F8','In The Swim 3-inch Stabilized Chlorine Tablets, 10 lb',
    tr('Chlorine tablets for maintenance','Tabletas de cloro para mantenimiento'),
    tr('Use for regular care once treatment is done and free chlorine is back in range. Check your stabilizer (CYA) first. Use only if it is below your pool’s upper target and your feeder or floater takes these tablets. Keep tablets out of the pool and skimmer. Keep them separate from other chlorine products.',
      'Úsalas para el mantenimiento cuando termine el tratamiento y el cloro libre vuelva a su rango. Comprueba primero el estabilizante (CYA). Úsalas solo si está por debajo del límite de tu piscina y tu dosificador o flotador acepta estas tabletas. No las pongas en la piscina ni en el skimmer. Mantenlas separadas de otros productos de cloro.'),true),
  handheldVac:product('B0CB65X7WR','KOKIDO XTROVAC 110 Rechargeable Pool Vacuum with Pole',
    tr('Cordless manual pool vacuum','Limpiafondos manual inalámbrico'),
    tr('Use for reachable settled ordinary dirt in a small pool if the vacuum meets your pool’s depth and size limits. Follow the plan if dirt must go to waste.',
      'Úsalo para suciedad normal depositada y accesible en una piscina pequeña si cumple sus límites de profundidad y tamaño. Sigue el plan si los restos deben salir al desagüe.')),
  cleanupGloves:product('B00GS8VGP6','MedPride Powder-Free Nitrile Exam Gloves, Large, 100 count',
    tr('Disposable cleanup gloves','Guantes desechables de limpieza'),
    tr('Use a pair that fits when the checklist calls for removing waste. Discard them after cleanup and wash your hands.',
      'Usa un par de tu talla cuando la lista indique retirar residuos. Tíralos al terminar y lávate las manos.')),
  splashGoggles:product('B016L26QS0','3M GoggleGear GG501SGAF Clear Splash Goggles',
    tr('Chemical splash goggles','Gafas contra salpicaduras químicas'),
    tr('Wear these during label-directed pool chemical handling when the product requires splash goggles.',
      'Úsalas al manipular productos de piscina según la etiqueta cuando se requieran gafas contra salpicaduras.')),
  surfaceCloth:product('B009FUF6DM','Amazon Basics Microfiber Cleaning Cloths, 24 pack',
    tr('Soft microfiber cloth','Paño suave de microfibra'),
    tr('Use a clean, soft cloth to gently wipe an oily ring if your pool finish allows it.',
      'Usa un paño limpio y suave para limpiar con cuidado un cerco graso si lo permite el revestimiento.')),
  oilSponge:product('B00SYXDGPG','Rola-Chem Scumbug Oil-Absorbing Pool Sponge, 2-Pack',
    tr('Oil-absorbing pool sponge','Esponja absorbente de aceite para piscinas'),
    tr('Use if an oily sheen remains after skimming ordinary floating debris. Follow the package placement directions.',
      'Úsala si queda una película aceitosa tras recoger la suciedad flotante normal. Colócala según las indicaciones del envase.')),
  bucket:product('B0D9KL34N9','MKS 2-Gallon Utility Bucket',
    tr('Bucket for optional level check','Cubo para una comprobación opcional del nivel'),
    tr('Use a clean bucket only if you can set it up securely from dry ground and your pool supports the comparison.',
      'Usa un cubo limpio solo si puedes colocarlo con seguridad desde un lugar seco y tu piscina permite la comparación.')),
  metalTest:product('B007IBOMB2','LaMotte 2994 Copper and Iron Test Strips, 25 tests',
    tr('Copper and iron test','Prueba de cobre y hierro'),
    tr('Screen for copper and iron. If the strip reads zero and the tint remains, ask a pool store to test a fresh sample. The strips cannot test for manganese.',
      'Comprueba si hay cobre o hierro. Si la tira marca cero y sigue el tono, pide en una tienda que analicen una muestra reciente. Las tiras no miden manganeso.')),
  metalCapture:product('B00BGNLQB2','CuLator Metal Eliminator PowerPak 1.0',
    tr('Metal capture pouch','Bolsa para capturar metales'),
    tr('Use in a compatible skimmer basket for the metal named on the package. This pack is for up to 1 ppm total dissolved metals in 20,000 gallons. Check both limits.',
      'Úsala en un cesto de skimmer compatible para el metal que indica el envase. Este paquete admite hasta 1 ppm de metales disueltos totales en 20.000 galones. Comprueba ambos límites.'),true),
  metalStainPreventer:product('B00PZZFOPQ','Clorox Pool&Spa Scale, Metal & Stain Control, 32 fl oz',
    tr('Copper or iron stain preventer','Preventivo de manchas de cobre o hierro'),
    tr('Use only if your treatment calls for stain control for confirmed copper or iron and both product labels allow it. It does not remove the metal.',
      'Úsalo solo si el plan indica controlar las manchas por cobre o hierro confirmados y ambas etiquetas lo permiten. No elimina el metal.'),true),
};

function algaeProducts(assessment, context, readings, canDose, has) {
  const {settings,record}=context;
  const black=!!assessment.blackAlgaeRevision;
  const flowReady=context.blackAlgaeFlowReady??(context.reference||record?.answers?.flow==='normal'
    ||assessment.treatmentPrerequisite?.ready||assessment.spotOrigin&&record?.answers?.details?.bsFlow==='normal');
  const prep=has('algaeWater')||context.reference;
  const shopShock=canDose&&(has('product')||context.reference)&&(!black||flowReady);
  const hasCalciumRoom=!Number.isFinite(readings.ch)||readings.ch<(settings?.ranges?.ch?.[1]??400);
  const hasStabilizerRoom=!Number.isFinite(readings.cya)||readings.cya<(settings?.ranges?.cya?.[1]??50);
  const phUnknown=!Number.isFinite(readings.ph);
  const lowPh=phUnknown||readings.ph<(black?7.4:7.2);
  const highPh=phUnknown||readings.ph>(black?7.4:7.6);
  const alkalinityLow=!Number.isFinite(readings.ta)||readings.ta<(settings?.ranges?.ta?.[0]??80);
  const shocks=black||assessment.algaeColor==='yellow'
    ?[...(hasStabilizerRoom?['blackAlgaeShock']:[]),...(black&&hasCalciumRoom?['calHypo']:[])]
    :[...(hasCalciumRoom?['calHypo']:[]),...(hasStabilizerRoom?['blackAlgaeShock']:[])];
  return [
    ...(shopShock?shocks:[]),
    ...(canDose&&prep&&(!black||flowReady)?[
      ...(black&&alkalinityLow?['alkalinityUp']:[]),...(lowPh?['phUp']:[]),...(highPh?['phDown']:[]),
    ]:[]),
    'strips','test',
    ...(has('brush','product')||context.reference?['nylonBrush']:[]),
    ...(has('debris')?['fineNet']:[]),
    ...(shopShock&&maintenanceTabletsFit(context,readings)?['maintenanceTabs']:[]),
  ];
}

function maintenanceTabletsFit({settings,reference},readings){
  const upperCya=Math.min(settings?.ranges?.cya?.[1]??50,50);
  const minimumChlorine=settings?.ranges?.fc?.[0]??1;
  return settings?.type!=='salt'&&(reference||settings?.sanitizerKnown!==false)&&minimumChlorine<=4
    &&(!Number.isFinite(readings.cya)||readings.cya<upperCya)
    &&Math.max(readings.fc??0,readings.tc??0)<=Math.min(settings?.fcMax??4,4);
}

function lowChlorineProducts(assessment, context, readings, canDose, has){
  const {record,settings,reference}=context;
  const needsChlorine=has('restore','chem-boost')||assessment.id==='lowFC'&&(reference||assessment.steps?.length);
  const normalFlow=!record||record.answers?.flow==='normal'||assessment.treatmentPrerequisite?.ready===true;
  const min=assessment.chlorineEvidence?.minimum??settings?.ranges?.fc?.[0]
    ??(readings.cya===0?1:2);
  const lowReading=!Number.isFinite(readings.fc)||readings.fc<min;
  const eligible=needsChlorine&&canDose&&normalFlow&&lowReading;
  const liquid=eligible&&settings?.sanitizerKnown!==false;
  const cleanup=has('chem-clean')||assessment.id==='lowFC'&&!!assessment.steps?.length;
  return [...(liquid?['liquidChlorine']:[]),'strips','test',
    ...(cleanup?['fineNet','nylonBrush','handheldVac']:[]),
    ...(eligible&&maintenanceTabletsFit(context,readings)?['maintenanceTabs']:[])];
}

function filterTools(type,{refillOnly=false}={}){
  if (type==='cartridge') return ['gardenHose','cartridgeRinseNozzle','cartridgeComb'];
  if (type==='sand') return ['backwashHose',...(!refillOnly?['gardenHose']:[])];
  return type==='de'?['dePowder','deScoop',...(!refillOnly?['bucket','backwashHose']:[])]:[];
}

function recommendedSupportTools(assessment,context){
  const {id,plan=[],waterTestReview}=assessment;
  const answers=context.record?.answers;
  const details=answers?.details??{};
  const readings=assessment.readings??assessment.balanceContext?.readings??context.readings
    ??context.tests?.find(test=>test.id===(assessment.savedTestId??answers?.savedTestId))?.readings??{};
  const chlorine=Math.max(readings.fc??assessment.chlorineEvidence?.value??0,readings.tc??0);
  const ph=readings.ph;
  const has=(...keys)=>plan.some(step=>keys.includes(step.key));
  if(context.reference&&['phOptions','lowPH','ph'].includes(id))
    return ['strips','basicPhKit','test'];
  if(id==='phosphate-test-choice')return ['sampleBottle','timer','fieldNotes'];
  if(incidentCleanupFindings.has(id)){
    const needsRemoval=has('animal-removal')&&!['removed',undefined].includes(assessment.animalWaste);
    return needsRemoval||['formed','vomit','diarrhea'].includes(id)
      ?['timer','fieldNotes','bucket','sampleBottle']:['timer','fieldNotes','sampleBottle','thermometer'];
  }
  if(observationOnlyFindings.has(id)||assessment.treatmentPrerequisite?.ready===false
    ||assessment.requiresSourceClearance)return atHomeTools;
  if(assessment.cleaner){
    if(answers?.bottom==='no'||details.clUse==='no'||details.clUse==='unknown'
      ||assessment.holdOperation)return atHomeTools;
    return observationTools;
  }
  if(assessment.heating)return has('heater-thermometer','heater-progress','heater-observe','heater-after-pause',
    'heater-flow-recheck','heater-mode-next','heater-weather')
    ?['thermometer','timer','fieldNotes','inspectionLight']:observationTools;
  if(assessment.waterLoss)return has('loss-level-restore','loss-record','high-water-remove','loss-spa-service')
    ?['tapeMeasure','markingTape','fieldNotes','timer']:observationTools;
  if(assessment.controls||assessment.accessCare)return observationTools;
  if(assessment.saltCare||id==='salt'){
    if(has('salt-salinity','salt-recheck','salt-change')||id==='salt-reading-check')
      return ['saltMeter','sampleBottle','timer','fieldNotes'];
    return has('salt-operating','salt-cell-conditions')?['thermometer','timer','fieldNotes','inspectionLight']:observationTools;
  }
  if(has('filter-inspect','filterMedia','filterPressure','heater-filter-pressure'))
    return observationTools;
  if(has('pump-water-level','pump-basket-seal'))return ['gardenHose','surfaceCloth','tapeMeasure','fieldNotes'];
  if(has('spot-clean')||id==='surface-exterior'&&has('area-above-clean'))return surfaceTools;
  if(has('identifyMetal','flash-test','surface-readings')||/^(metal|flash|surface-stain)-/.test(id))return waterSampleTools;
  if(waterTestReview||assessment.chemistryRevision||assessment.balanceCare||assessment.phOnly
    ||has('readings','spot-water-test','milkyBalance','mineralReadings','stormChemistry')
    ||['cc','sample','balance','lowFC','highFC','ph','cya','incomplete'].includes(id)){
    const phFit=(!Number.isFinite(ph)||ph>=6.8&&ph<=8.2)&&chlorine<=5;
    const phPlan=assessment.phOnly||['ph','lowPH','milkyMineral'].includes(id)||waterTestReview?.key==='ph';
    const routineCheck=has('readings','mineralReadings','stormChemistry')&&!waterTestReview
      && id!=='milkyMineral'&&id!=='mineral-review'&&chlorine<=5;
    return [...(phPlan&&phFit?['basicPhKit']:[]),...(routineCheck?['strips','test']:[]),...waterSampleTools];
  }
  return observationTools;
}

function canAddRecommendations(assessment,hasProducts){
  const {id,plan=[],steps=[],animalCare}=assessment;
  if(assessment.urgentInterruption||assessment.chemicalSource||assessment.unidentifiedWater
    ||assessment.requiresSourceClearance)return false;
  if(assessment.safety){
    return hasProducts;
  }
  if(assessment.cleanupScope&&assessment.cleanupScope!=='residential')return hasProducts;
  if(zeroProductFindings.has(id)||animalCare)return false;
  return hasProducts||plan.length>0||steps.length>0||!!assessment.waterTestReview;
}

function testReviewProducts(review, details, readings, canConfirmChlorine){
  if (review.key==='other') return [];
  if (review.key==='salt') return review.mode==='range'?[]:['saltDrop','saltMeter'];
  if (review.mode==='range') {
    // An unresolved result can still go above the documented range. The card gives that limit.
    return ['fc','tc','cc'].includes(review.key)&&canConfirmChlorine
      && !['count','digital','store'].includes(details.chemMethod)
      && (review.warning||['strip','color'].includes(details.chemMethod))?['chlorineDrop']:[];
  }
  if (!canConfirmChlorine&&['fc','tc','cc'].includes(review.key)) return [];
  if (review.key==='cc') return ['test','chlorineDrop'];
  if (review.mode==='strip'&&!(review.keys?.length>1)&&['fc','tc','ph','ta','cya'].includes(review.key))
    return ['strips','easyStrips','test'];
  if (!['ph','ta','ch','cya'].includes(review.key)) return ['test'];
  const dpdFit=(readings.fc??0)<=5&&(readings.tc??0)<=5
    &&(review.key!=='ch'||(readings.ch??0)<=500);
  const digitalFit=(readings.fc??0)<=10&&(readings.tc??0)<=10
    &&(review.key!=='ch'||(readings.ch??0)<=600);
  return ['test',...(dpdFit?['dpdKit']:[]),...(digitalFit?['digitalKit']:[])];
}

function baseTreatmentCandidates(assessment, context) {
  const {id,plan = [],waterTestReview} = assessment;
  if (!id) return [];
  const answers = context.record?.answers;
  const details = answers?.details ?? {};
  const readings = assessment.readings ?? assessment.balanceContext?.readings ?? context.readings
    ?? context.tests?.find(test => test.id === (assessment.savedTestId ?? answers?.savedTestId))?.readings ?? {};
  const has = (...keys) => plan.some(step => keys.includes(step.key));
  const exteriorWipe=plan.some(step=>step.key==='area-above-clean'&&step.infoCards?.includes('surface-mold'));
  const blocked = assessment.treatmentPrerequisite && !assessment.treatmentPrerequisite.ready;
  const canDose = !context.dosingPaused && !assessment.requiresRestorationReview && !assessment.noDosing;
  const filterType=assessment.filterKind??(details.milkyFilter==='de'?'de':details.filterKind??context.settings?.filterType);
  const chlorine=Math.max(readings.fc??assessment.chlorineEvidence?.value??0,readings.tc??0);
  const readyToTestChlorine=chlorine<=chlorineTestMax;
  const routineKits=chlorine<=5?routineTestTools:[];
  const routineTests=chlorine<=5?['strips','test']:readyToTestChlorine?['test']:[];
  const rinseNozzle=filterType==='cartridge'&&has('flow','filterPressure','fineFilter','settle','filter',
    'flow-filter','equipment-filter-clean','mineralAfterTest','phosphateFilter','stormFilter','stormSilt')
    ?['cartridgeRinseNozzle']:[];

  if (blocked || assessment.urgentInterruption || assessment.chemicalSource || assessment.unidentifiedWater
    || assessment.pendingMetal || assessment.productDoseReview) return [];
  if (id === 'fire-light') return ['strips',...Object.keys(lightAshProductCopy)];
  if (waterTestReview) return assessment.safety?[]:testReviewProducts(waterTestReview,details,readings,readyToTestChlorine);

  if (assessment.animalCare) {
    if (id === 'animal-disinfection' || id === 'animal-readings' && has('animal-sanitizer')) {
      const waste = assessment.animalWaste;
      const removal = waste === 'small' ? ['deepNet','cleanupGloves']
        : ['bird','solid'].includes(waste) ? ['fineNet','cleanupGloves'] : [];
      return [...removal,'test','thermometer'];
    }
    if (id === 'animal-gone') return ['test'];
    // Possible raccoon exposure and other unclear contamination follow local removal guidance.
    return [];
  }

  if (id === 'flood') return has('incident-contact') ? ['thermometer'] : [];
  if (id === 'sewage') return assessment.sewagePreview?['thermometer']:[];

  if (['formed','vomit','diarrhea'].includes(id)) {
    // A cleanup plan and authorized residential scope must both be known.
    if (!has('incident-contact') || assessment.requiresRestorationReview || assessment.noDosing
      || assessment.cleanupScope !== 'residential') return [];
    return ['test','fineNet','cleanupGloves'];
  }
  if (assessment.safety && !['balance-ph','chlorine-ph-start'].includes(id)) return [];
  if (lowChlorineFindings.has(id)) {
    const cards=lowChlorineProducts(assessment,context,readings,canDose,has);
    return !context.reference&&cards.length<4&&plan.length?[...cards,...routineKits.slice(0,4-cards.length)]:cards;
  }
  if (id==='test-result-check'&&assessment.chlorineReadingPending&&has('chem-kit','chem-save')) {
    if (!readyToTestChlorine) return [];
    if (assessment.needsAlternateTest&&(details.balFocus==='cc'||details.chemConcern==='pair'))
      return ['test','chlorineDrop'];
    if (['higher','low'].includes(assessment.stripGuidance))
      return ['count','digital','store'].includes(details.chemMethod)?[]:['chlorineDrop'];
    return routineTests;
  }
  if (id==='phosphate-test-choice') return ['phosphateKit'];

  if (assessment.saltCare || id === 'salt') {
    if (id.startsWith('salt-temperature-')) return [...routineTests,...(has('salt-salinity')?['saltDrop']:[]),'thermometer'];
    if (id === 'salt-reading-check' || id === 'salt') {
      const targetMin = context.settings?.ranges?.salt?.[0];
      const lowOnWeeklyTest = id === 'salt' && Number.isFinite(readings.salt) && Number.isFinite(targetMin)
        && readings.salt < targetMin;
      const saltAdditionAllowed = !context.dosingPaused && !assessment.requiresRestorationReview;
      const saltAddition = saltAdditionAllowed && (lowOnWeeklyTest || plan.some(step => step.key === 'salt-change' && step.saltAddition === true));
      const retestWater = id === 'salt' || has('salt-backup','salt-balance','salt-recheck') || details.sgSalt === 'match';
      return [...(saltAddition ? ['bagSalt'] : []),'saltStrips',...(retestWater ? ['strips'] : []),'saltDrop',
        ...(retestWater ? ['test'] : []),...(assessment.requiresRestorationReview ? ['saltMeter'] : []),...(details.sgSalt === 'within' ? ['thermometer'] : [])];
    }
    if (id.startsWith('salt-')) {
      if (['salt-cell-damage','salt-safe-view','salt-flow-alert'].includes(id)) return [];
      if (has('salt-operating','salt-cell-conditions','salt-recheck','salt-salinity')) {
        return ['saltStrips','strips','saltDrop','test',
          ...(has('salt-operating','salt-cell-conditions') ? ['thermometer'] : []),
          ...(has('salt-balance') ? ['fineNet'] : []),
          ...(has('salt-clean')&&details.sgCell==='buildup' ? ['splashGoggles'] : [])];
      }
      return [];
    }
  }

  if (context.reference && ['phOptions','lowPH','ph'].includes(id)) {
    return id === 'phOptions' ? ['phUp','phDown','hthPhDown']
      : id === 'lowPH' ? ['phUp'] : ['phDown','hthPhDown'];
  }
  if (assessment.phOnly || ['lowPH','milkyMineral','ph'].includes(id)) {
    const {ph} = readings;
    const recordedLow = id === 'lowPH' && details.cloudBalance === 'lowPH';
    const recordedMilkyHigh = id === 'milkyMineral' && (details.cloudBalance === 'mineral' || details.milkyReadings === 'mineral');
    const choices = [];
    if (canDose) {
      if (id !== 'milkyMineral' && (Number.isFinite(ph) ? ph < 7 || recordedLow && ph <= 7.1 : recordedLow)) choices.push('phUp');
      if (id !== 'lowPH' && (Number.isFinite(ph) ? ph > 7.8 || recordedMilkyHigh && ph >= 7.7 : recordedMilkyHigh)) {
        choices.push('phDown');
        if (ph >= 8) choices.push('hthPhDown');
      }
    }
    return [...choices,'strips','test',...(has('fineFilter')?['fineNet','handheldVac']:[]),...rinseNozzle];
  }

  if (assessment.balanceCare) {
    const match = {'balance-ta-low':'alkalinityUp','balance-ch-low':'calciumUp','balance-cya-low':'stabilizer'}[id];
    const stripApplies = ['balance-ta-low','balance-ta-high','balance-cya-low','stabilizer-high-review','balance-ph-start','balance-ph-recheck'].includes(id);
    // These plans hide the calculator, but the confirmed correction still uses its own product label.
    const labelCorrection = match && !context.dosingPaused && !assessment.requiresRestorationReview && has('balance-correct');
    return [...(labelCorrection ? [match] : []),...(stripApplies ? ['strips'] : []),'test',
      ...(id === 'combined-chlorine-review' ? ['fineNet'] : []),
      ...(id === 'combined-chlorine-repeat'&&readyToTestChlorine?['chlorineDrop']:[])];
  }
  if (id === 'loss-measure-first' && has('loss-compare')) return ['bucket'];
  if (assessment.heating) {
    if (assessment.safety) return [];
    if (context.reference) return heatingToolKeys;
    const type=assessment.filterKind??filterType;
    const cleaning=has('heater-filter-pressure','equipment-filter-clean','pump-flow-clues');
    return [
      ...(has('heater-thermometer','heater-progress','heater-observe','heater-after-pause','heater-flow-recheck','heater-mode-next')?['thermometer']:[]),
      ...(has('heater-weather')?['outdoorThermometer']:[]),
      ...(has('heater-flow-jets','pump-water-level','air-source')?['gardenHose']:[]),
      ...(cleaning&&(type==='cartridge'||!['sand','de'].includes(type))?['cartridgeRinseNozzle']:[]),
      ...(cleaning&&type!=='cartridge'?['backwashHose']:[]),
    ];
  }
  if (assessment.waterlineRevision || assessment.waterlineCompanion)
    return has('waterline-wipe') ? ['strips','test','surfaceCloth','fineNet','oilSponge'] : [];
  if (id === 'floating-debris' || id === 'growth-pollen') return ['strips','test','fineNet'];
  if (id==='floating-foam'&&has('readings','filter'))
    return [...routineTests,...(has('filter')?['fineNet','poolPole']:[])];
  if (['floating-bubbles','swimming-water-check'].includes(id)) return has('readings') ? routineTests : [];
  if (assessment.growthCare) {
    if (has('growth-prepare')) return [...(readyToTestChlorine?['test']:[]),'nylonBrush','fineNet','poolPole'];
    if (has('growth-identify','growth-ready','growth-skim')) return [...routineTests,'fineNet','poolPole'];
    return has('readings')?routineTests:[];
  }
  if (id==='spot-small-surface'&&has('spot-clean')) return ['surfaceCloth'];
  if (assessment.spotCare) {
    if (!has('spot-water-test')) return [];
    const finish=details.bsFinish??(details.surfaceBelowFinish==='same'?details.surfaceAboveFinish:details.surfaceBelowFinish);
    return [...routineTests,...(has('spot-check')&&spotBrushFinishes.has(finish)?['nylonBrush','poolPole']:[])];
  }
  if (id==='surface-exterior'&&has('area-above-clean'))
    return details.surfaceAboveLook==='oily'||exteriorWipe&&details.surfaceAboveFinish==='tile'?['surfaceCloth']:[];
  if (id==='mineral-review'&&has('mineralReadings')) return readyToTestChlorine?['test',...routineKits]:[];
  if (['particle-review','algae-review','gauge'].includes(id)&&has('readings'))
    return [...routineTests,...routineKits,...(id==='gauge'&&has('filterPressure')?filterTools(filterType):[])];
  if (id==='loss-high-water'&&has('high-water-remove')) return [
    ...routineTests,...(context.settings?.type==='salt'?['saltDrop']:[]),'tapeMeasure',
    ...(details.lossHighDischarge==='confirmed'&&details.lossHighMethod==='waste'?['backwashHose']:[]),
  ];
  if (filterReturnIds.has(id)) {
    if (!assessment.requiresRestorationReview&&has('filter-inspect')&&has('equipment-recheck')) {
      const type=filterType??(id==='milkyMedia'?'de':id.slice('filter-return-'.length));
      return filterTools(type,{refillOnly:true});
    }
    if (id==='milkyMedia'&&has('filterMedia')) return [...routineTests,...filterTools('de',{refillOnly:true})];
    return [];
  }
  if (assessment.debrisCare || ['storm-large','storm-both','plant'].includes(id))
    return ['strips','test','deepNet',...(has('stormSilt')?['handheldVac']:[]),...(id === 'plant' ? ['nylonBrush'] : []),...rinseNozzle];
  if (['particles','settledDirt','mixedDirt','fineParticles','greenSediment','storm-silt','storm-haze','film','algae-residue'].includes(id)){
    const skims=has('settle','fineFilter','greenSkim','stormSkim','surfaceFilm');
    const vacuums=has('settle','fineFilter','greenSediment','stormVacuum','stormSilt')||id==='algae-residue'&&has('filter')
      ||['greenSediment','storm-silt'].includes(id);
    return ['strips','test',...(skims?['fineNet']:[]),...(vacuums?['handheldVac']:[]),...rinseNozzle];
  }
  if (id === 'plaster'&&has('startup')) return ['strips','test','nylonBrush'];
  if (id === 'cloud' && assessment.steps) return ['strips','test','fineNet'];
  if (id === 'cc' && assessment.steps) return readyToTestChlorine?['test','chlorineDrop','fineNet']:[];
  const confirmedMetal = /^(metal-|flash-(?:metal-)?|surface-stain-)(copper|iron|manganese)(-(copper|iron|manganese))*$/.test(id);
  if (id==='manganese-unmeasured'&&has('identifyMetal')) return ['manganeseKit'];
  if (confirmedMetal || assessment.flash || id.startsWith('metal-')) {
    const capture = confirmedMetal && canDose && !assessment.requiresMetalIdentity
      && !assessment.requiresStainReview && has('captureMetal','flash-capture');
    if (!confirmedMetal && (has('identifyMetal') || assessment.requiresMetalIdentity && has('flash-test')))
      return details.metalIdentity==='manganese'?['manganeseKit']:['metalTest'];
    const volume = context.settings?.volumeGallons;
    return confirmedMetal ? [
      ...(capture&&(!Number.isFinite(volume)||volume<=20000)?['metalCapture']:[]),
      ...(!id.includes('copper')&&!id.includes('iron')?[]:['metalTest']),
      ...(id.includes('manganese')?['manganeseKit']:[]),'test',
      ...(capture&&!id.includes('manganese')?['metalStainPreventer']:[]),
    ] : [];
  }
  if (assessment.surfaceCare&&has('surface-readings')) return [...routineTests,'thermometer',...(id==='surface-review'?routineKits.slice(0,1):[])];
  if (id === 'algae') return algaeProducts(assessment,context,readings,canDose,has);
  if (['highSanitizer','highFC','chlorine-high'].includes(id)){
    const quickCheck=chlorine>0&&chlorine<10&&has('highChlorine');
    return [...(quickCheck?['strips']:[]),...(readyToTestChlorine?(chlorine>5?['chlorineDrop','test']:['test']):[]),
      ...(has('fineFilter')?['fineNet','handheldVac']:[]),...rinseNozzle];
  }
  if (['optical','green-tint-review','green','localizedProduct','milkyPressure'].includes(id)) return ['strips','test',...rinseNozzle];
  if (id==='phosphateCloud'&&has('phosphateFilter')) return [...routineTests,...filterTools(filterType)];
  if (id==='precipitate') return [...routineTests,...(has('mineralAfterTest')?['handheldVac']:[]),...rinseNozzle];
  if (rinseNozzle.length&&assessment.equipment) return rinseNozzle;
  if (assessment.chemistryRevision || ['sample','cya','balance'].includes(id))
    return assessment.needsProfile && !has('chem-kit','chem-retest','readings') ? [] : ['test'];
  if (['ph-up','ph-down','phOptions'].includes(id)) return [];
  if (context.record && details.contaminant) return [];
  return [];
}

function cleanerProductCandidates(assessment,context) {
  const {record,settings,reference}=context;
  if (reference&&assessment.id==='cleaner-tools') return [...manualCleanerTools,'poolBlasterMax','leafVac'];
  if (!assessment.cleaner) return null;
  const {id,plan=[]}=assessment;
  if (!plan.some(step=>manualCleanerSteps.has(step.key))&&!manualCleanerReviewIds.has(id)) return null;
  const d=record?.answers?.details;
  if (d&&(['no','unknown'].includes(d.clUse)||d.clSafety&&d.clSafety!=='safe'
    ||d.clAfter==='warning'||d.clBooster==='fault'||record.answers.bottom==='no')) return [];
  const normalFlow=d?.clPoolFlow==='normal'||['robot','cordless'].includes(d?.clType);
  const {model,part}=cleanerProductObservation(record,settings);
  const exactModel=typeof model==='string'?model.toLowerCase().trim().replace(/\s+/g,' '):'';
  const compatible=cleanerModelParts.find(item=>item.types.includes(d?.clType)&&item.models.includes(exactModel));
  const jobFits=cleanerPartSteps[part]?.some(key=>plan.some(step=>step.key===key));
  const fineDirtFits=part!=='fineDirt'||d?.clSymptom==='debris'&&d?.clDebris!=='lift';
  const replacement=normalFlow&&jobFits&&fineDirtFits&&!assessment.holdOperation&&compatible?.parts[part];
  const backup=vacuumFirstCleanerIds.has(id)?['handheldVac','poolPole','fineNet','nylonBrush']:manualCleanerTools;
  const moreFloorDirt=(id==='cleaner-debris-trail'&&part==='fineDirt'||id==='cleaner-route-review'&&d?.clStuck==='corner');
  return [...(replacement?[replacement]:[]),...backup,...(moreFloorDirt?['poolBlasterMax']:[])];
}

export function treatmentProductCandidates(assessment, context = {}) {
  const candidates=baseTreatmentCandidates(assessment,context);
  const {id,plan=[],waterTestReview}=assessment;
  if (!id || assessment.safety || assessment.urgentInterruption || assessment.requiresRestorationReview
    || assessment.chemicalSource || assessment.unidentifiedWater || assessment.pendingMetal
    || assessment.productDoseReview || assessment.treatmentPrerequisite?.ready===false
    || plan.some(step=>step.key==='control-review')) return candidates;

  const has=(...keys)=>plan.some(step=>keys.includes(step.key));
  const details=context.record?.answers?.details??{};
  const readings=assessment.readings??assessment.balanceContext?.readings??context.readings
    ??context.tests?.find(test=>test.id===(assessment.savedTestId??context.record?.answers?.savedTestId))?.readings??{};
  const filter=assessment.filterKind??details.filterKind??context.settings?.filterType;
  const cleaner=cleanerProductCandidates(assessment,context);
  if (cleaner) return cleaner;
  if (context.reference) return candidates;
  if (id==='loss-measure-first'&&has('loss-compare')) return [...candidates,'markingTape','tapeMeasure','thermometer'];

  if (waterTestReview) return candidates;

  const additions=[];
  if (has('heater-flow-jets','pump-water-level','clearBasket','air-source')) {
    additions.push('gardenHose','deepNet','poolPole');
  }
  if (has('pump-basket-seal')) additions.push('surfaceCloth');
  if (has('loss-level-restore')) additions.push('gardenHose','tapeMeasure','markingTape');
  if (has('loss-record')&&['loss-refill-masks','loss-refill-recheck','loss-not-observed',
    'loss-refill-with-loss','loss-evaporation-check','loss-exceeds-evaporation','loss-spa-review'].includes(id)) {
    additions.push('tapeMeasure','markingTape');
  }
  if (has('heater-filter-pressure','equipment-filter-clean')||assessment.equipment&&has('pump-flow-clues')) {
    if (has('equipment-filter-clean')||filter==='cartridge') additions.push(...filterTools(filter));
    else if (filter==='sand'||filter==='de') additions.push('backwashHose');
    if (has('heater-filter-pressure')) additions.push('thermometer');
  }
  if ((assessment.debrisCare||['storm-large','storm-both','plant'].includes(id))
    && has('stormSilt','stormVacuum') && details.contaminant==='none') additions.push('leafVac');
  if (candidates.length<4 && candidates.some(key=>['fineNet','deepNet','nylonBrush'].includes(key))
    && id!=='algae' && !assessment.animalCare && !['formed','vomit','diarrhea'].includes(id)) additions.push('poolPole');

  const routineReadings=assessment.balanceCare||assessment.phOnly||assessment.growthCare
    ||['cloud','cc','cya','balance','sample','optical','green','green-tint-review','storm-haze','storm-silt',
      'localizedProduct','milkyPressure','algae-residue','floating-foam','floating-bubbles','swimming-water-check'].includes(id)
    ||assessment.surfaceCare&&has('surface-readings');
  const chlorine=Math.max(readings.fc??assessment.chlorineEvidence?.value??0,readings.tc??0);
  if (candidates.includes('test')&&candidates.length<4&&routineReadings&&chlorine<=5
    && !has('highChlorine')) {
    if (assessment.steps&&['cya','balance'].includes(id)) additions.push('strips');
    additions.push(...routineTestTools);
  }
  if (candidates.includes('saltDrop')&&candidates.length<4&&!context.reference) additions.push('saltMeter');
  const exteriorWipe=plan.some(step=>step.key==='area-above-clean'&&step.infoCards?.includes('surface-mold'));
  if (has('area-above-clean')&&(details.surfaceAboveLook==='oily'||exteriorWipe&&details.surfaceAboveFinish==='tile'))
    additions.push('surfaceCloth');
  return [...new Set([...candidates,...additions])];
}

export function treatmentProductOptions(assessment, context = {}) {
  const keys=treatmentProductCandidates(assessment,context);
  const details=context.record?.answers?.details;
  const filter=assessment.filterKind??details?.filterKind??context.settings?.filterType;
  const cartridgeRinse=(filter==='cartridge'||assessment.id==='filter-return-cartridge')
    && assessment.plan?.some(step=>['heater-filter-pressure','equipment-filter-clean','pump-flow-clues','phosphateFilter','filter-inspect'].includes(step.key));
  const rank=key=>optionalProducts.has(key)?4
    :recommendationInventory[key].chemical?0:stripProducts.has(key)?1:kitProducts.has(key)?2:3;
  const seen=new Set();
  const isAvailable=key=>{
    const item=recommendationInventory[key];
    if(!item?.url)return false;
    const productId=item.asin??item.sku;
    if(seen.has(productId))return false;
    seen.add(productId);
    return true;
  };
  const listed=keys.filter(isAvailable);
  const additions=listed.length<minimumRecommendations&&canAddRecommendations(assessment,listed.length>0)
    ?recommendedSupportTools(assessment,context).filter(isAvailable).slice(0,minimumRecommendations-listed.length):[];
  listed.push(...additions);
  const added=new Set(additions);
  const firstShock=listed.find(key=>shockProducts.has(key));
  return listed.sort((a,b)=>Number(added.has(a))-Number(added.has(b))||rank(a)-rank(b)).map(key=>{
    const item=recommendationInventory[key];
    let {kind,body}=item;
    if(key==='gardenHose'&&cartridgeRinse)body=tr(
      'Use with a gentle nozzle to rinse a cartridge when your filter guide calls for it. It can also top up a low pool.',
      'Úsala con una boquilla suave para enjuagar un cartucho cuando lo indique la guía del filtro. También sirve para subir un nivel de agua bajo.');
    if(key==='gardenHose'&&filter==='sand'&&assessment.plan?.some(step=>['equipment-filter-clean','filterPressure','phosphateFilter'].includes(step.key)))
      body=tr('Use if your pool needs a top-up after backwashing. Stop at the normal water line.',
        'Úsala si toca reponer agua tras el lavado a contracorriente. Detente al llegar al nivel habitual.');
    if(key==='backwashHose'&&assessment.id==='loss-high-water')body=tr(
      'Use only if your confirmed WASTE route needs a hose and has a 1½-inch outlet. Check that the hose reaches the approved discharge point.',
      'Úsala solo si la ruta WASTE confirmada necesita una manguera y la salida mide 1½ pulgadas. Comprueba que llegue al punto de descarga autorizado.');
    if(key==='surfaceCloth'&&assessment.plan?.some(step=>['spot-clean','area-above-clean'].includes(step.key)))body=tr(
      'Use a soft cloth if the finish maker allows damp wiping. For a small dark patch on a sealed surface, use a second clean cloth to pick up dirt. Keep dirty water out of the pool.',
      'Usa un paño suave si el fabricante del acabado permite la limpieza húmeda. Para una mancha oscura pequeña en una superficie sellada, usa otro paño limpio para retirar la suciedad. Evita que el agua sucia entre en la piscina.');
    if(key==='nylonBrush'&&assessment.spotCare)body=tr(
      'Choose this brush only if your finish guide allows these nylon bristles. Use a compatible pole and brush one small spot gently from the deck.',
      'Elige este cepillo solo si la guía de tu acabado permite estas cerdas de nailon. Usa un mango compatible y cepilla con suavidad un punto pequeño desde el borde.');
    if(key==='markingTape'&&assessment.waterLoss&&assessment.id!=='loss-measure-first')body=tr(
      'If you compare the level later, mark the starting point on a dry, fixed spot outside the pool. Keep tape off the pool finish.',
      'Si comparas el nivel más tarde, marca el punto de partida en una zona fija y seca fuera de la piscina. Mantén la cinta fuera del revestimiento.');
    if(key==='markingTape'&&added.has(key)&&!assessment.waterLoss){
      kind=tr('Removable tape for labels','Cinta removible para etiquetas');
      body=tr('Label your notes with the date, model, or reading you are tracking. Leave equipment labels, controls, and pool surfaces clear.',
        'Marca tus notas con la fecha, el modelo o el valor que estás siguiendo. Deja libres las etiquetas, los mandos y el revestimiento.');
    }
    if(key==='fieldNotes'&&assessment.plan?.some(step=>['equipment-filter-clean','equipment-pressure-recheck'].includes(step.key)))
      body=tr('Record the pressure before and after cleaning, along with the pump speed and Pool or Spa mode. Compare readings taken at the same settings.',
        'Anota la presión antes y después de limpiar, junto con la velocidad de la bomba y el modo Piscina o Spa. Compara valores tomados con los mismos ajustes.');
    if(key==='bucket'&&added.has(key)&&assessment.id!=='loss-measure-first'){
      kind=tr('Separate cleanup bucket','Cubo separado para limpiar');
      body=tr('Use a separate bucket for rinse water or tools if the checklist calls for cleanup. Keep dirty water and leftover products out of the pool.',
        'Usa un cubo separado para el agua de enjuague o los útiles si el plan pide limpiar. Evita que el agua sucia y los restos de productos entren en la piscina.');
    }
    if(key==='bucket'&&listed.includes('dePowder')){
      kind=tr('Bucket for D.E. refill','Cubo para la recarga de diatomeas');
      body=tr('Use a clean bucket sized for the water and powder in your filter guide. Use it only for D.E. and keep it separate from pool chemicals.',
        'Usa un cubo limpio del tamaño que indique la guía para el agua y el polvo. Úsalo solo para diatomeas y sepáralo de otros productos de piscina.');
    }
    if(key==='dePowder'&&assessment.id==='milkyMedia')body=tr(
      'Check the last amount used against your D.E. filter guide. Use fresh powder only if it calls for a recharge after the work you did. Follow the bag’s dust precautions.',
      'Compara la última cantidad con la guía de tu filtro de diatomeas. Usa polvo nuevo solo si la guía indica recargar tras el trabajo hecho. Sigue las precauciones contra el polvo del envase.');
    if(key==='tapeMeasure'&&assessment.id==='loss-high-water')body=tr(
      'Use the same fixed point to track the level from the deck. Stop at your pool’s normal water line.',
      'Usa el mismo punto fijo para seguir el nivel desde el borde. Detente al llegar al nivel habitual de tu piscina.');
    if(assessment.heating&&key==='thermometer')body=tr(
      'Measure the actual water temperature from the deck. Use it to compare with the heater display or to check whether the same pool or spa warms during a normal run.',
      'Mide la temperatura real del agua desde el borde. Compárala con la pantalla del calentador o comprueba si la misma piscina o spa se calienta durante un ciclo normal.');
    if(assessment.id==='loss-measure-first'&&key==='thermometer')body=tr(
      'Optional. Note the water temperature if you compare results on different days. Use the bucket comparison to measure water loss.',
      'Opcional. Anota la temperatura del agua si comparas resultados de días distintos. Usa la prueba del cubo para medir la pérdida.');
    if(key==='surfaceCloth'&&assessment.plan?.some(step=>step.key==='pump-basket-seal'))body=tr(
      'Use a clean, soft cloth to wipe grit from the pump lid seal if your pump guide allows it. Follow the shutdown steps before opening the lid.',
      'Usa un paño limpio y suave para retirar suciedad de la junta de la tapa si la guía de la bomba lo permite. Sigue los pasos de apagado antes de abrirla.');
    if(assessment.id==='fire-light')body=lightAshProductCopy[key]??body;
    if(assessment.blackAlgaeRevision)body=blackAlgaeProductCopy[key]??body;
    if(lowChlorineFindings.has(assessment.id)&&key==='test')body=tr(
      'Use the FAS-DPD test to confirm free chlorine before adding any, then test again after the label’s mixing time. Use the kit to check pH and stabilizer (CYA) too.',
      'Usa la prueba FAS-DPD para confirmar el cloro libre antes de añadirlo. Vuelve a medir tras el tiempo de mezcla de la etiqueta. Usa el kit también para comprobar el pH y el estabilizante (CYA).');
    if(assessment.id==='highSanitizer'&&key==='strips')body=tr(
      'Use for quick checks while the chlorine level falls, within the strip’s range. Use the drop kit to confirm that chlorine is back in your pool’s target range.',
      'Úsalas para comprobaciones rápidas mientras baja el cloro, dentro del rango de la tira. Usa el kit de gotas para confirmar que el cloro volvió al rango objetivo de tu piscina.');
    if(assessment.id==='plaster'&&key==='nylonBrush')body=tr(
      'Use only if your finish maker’s startup sheet calls for a nylon brush. Follow its brushing schedule.',
      'Úsalo solo si la hoja de puesta en marcha del fabricante indica un cepillo de nailon. Sigue el horario de cepillado de esa hoja.');
    if(assessment.id==='algae'&&key==='strips')body=tr(
      'Use for a quick check when readings are within the strip range. Use the drop kit for treatment decisions and to verify chlorine after shock.',
      'Úsalas para una revisión rápida cuando los valores estén dentro del rango. Usa el kit de gotas para decidir el tratamiento y comprobar el cloro tras el choque.');
    if(assessment.id==='algae'&&key==='test')body=tr(
      'Use the FAS-DPD test for free and combined chlorine. Check that it covers the range on your shock label. Use the kit to measure calcium before choosing a calcium-based shock.',
      'Usa la prueba FAS-DPD para cloro libre y combinado. Comprueba que cubra el rango de la etiqueta del choque. Mide el calcio con el kit antes de elegir un choque con calcio.');
    if(assessment.id==='algae'&&key==='phUp')body=assessment.blackAlgaeRevision?tr(
      'Use only if pH is below the target for your current step. After the spots are gone, use the final target in the plan. Add separately and retest.',
      'Úsalo solo si el pH está por debajo del objetivo de tu paso actual. Cuando ya no haya manchas, usa el objetivo final del plan. Añádelo por separado y vuelve a medir.'):tr(
      'Use if your measured pH is below 7.2 and the shock label allows that starting range. Add separately, let it mix, and retest before shock.',
      'Úsalo si el pH medido es inferior a 7,2 y la etiqueta del choque permite ese rango inicial. Añádelo por separado, deja que se mezcle y vuelve a medir antes del choque.');
    if(assessment.id==='algae'&&key==='phDown')body=assessment.blackAlgaeRevision?tr(
      'Use only if pH is high for your current step. Check the target in the plan and the shock label. Add separately, let it mix, and retest.',
      'Úsalo solo si el pH está alto para tu paso actual. Comprueba el objetivo del plan y la etiqueta del choque. Añádelo por separado, deja que se mezcle y vuelve a medir.'):tr(
      'Use if your measured pH is above 7.6 and the shock label allows the target range. Add separately, let it mix, and retest before shock.',
      'Úsalo si el pH medido supera 7,6 y la etiqueta del choque permite el rango objetivo. Añádelo por separado, deja que se mezcle y vuelve a medir antes del choque.');
    if(assessment.id==='algae'&&assessment.algaeColor==='yellow'&&key==='blackAlgaeShock')body=tr(
      'Choose this only if the package directions fit your mustard-algae treatment and your pool can take more stabilizer (CYA). Test first and use just one shock.',
      'Elígelo solo si las instrucciones del envase sirven para las algas mostaza y la piscina admite más estabilizante (CYA). Analiza el agua primero y usa un solo choque.');
    if(key==='digitalKit'&&['ch','mineral-review'].includes(assessment.waterTestReview?.key??assessment.id))body=tr(
      'Use the calcium hardness test in this kit for readings up to 600 ppm. Choose a test that covers your expected level.',
      'Usa la prueba de dureza cálcica de este kit hasta 600 ppm. Elige una prueba que cubra el valor esperado.');
    if(key==='test'&&(assessment.waterTestReview?.key==='ch'||['balance-ch-low','mineral-review'].includes(assessment.id)))body=tr(
      'Use the calcium hardness test in this kit to confirm the reading. A total hardness strip cannot confirm calcium hardness.',
      'Usa la prueba de dureza cálcica de este kit para confirmar el valor. Una tira de dureza total no confirma la dureza cálcica.');
    if(key==='test'&&(assessment.waterTestReview?.key==='cc'||assessment.id==='combined-chlorine-review'))body=tr(
      'Use the FAS-DPD test to check free and combined chlorine from the same sample. Check that the kit covers the expected range.',
      'Usa la prueba FAS-DPD para medir el cloro libre y combinado en la misma muestra. Comprueba que el kit cubra el rango esperado.');
    if(key==='easyStrips')kind=tr('Alternative test strips','Tiras de análisis alternativas');
    if(key==='phDown'&&listed.includes('hthPhDown'))body=tr(
      'Use for the high pH noted in this plan if the label covers your reading. Choose one pH reducer and retest after mixing.',
      'Úsalo para el pH alto indicado en este plan si la etiqueta cubre tu valor. Elige un solo reductor de pH y vuelve a medir tras la mezcla.');
    if(key==='hthPhDown')body=context.reference?tr(
      'An alternative to Clorox pH Down for confirmed high pH. Choose one pH reducer and use it only if its label fits your reading.',
      'Una alternativa a Clorox pH Down si se confirma pH alto. Elige un solo reductor de pH y úsalo solo si su etiqueta cubre tu valor.'):tr(
      'Choose this instead of Clorox pH Down when your measured pH is 8.0 or higher and its label covers the reading. Follow its mixing and retest directions.',
      'Elige este en lugar de Clorox pH Down si el pH medido es de 8,0 o más y la etiqueta cubre el valor. Sigue sus indicaciones de mezcla y análisis.');
    if(key==='splashGoggles'&&assessment.plan?.some(step=>step.key==='salt-clean'))body=tr(
      'Wear these when preparing a cell-cleaning solution if buildup remains and the manual and label call for it. Check that the goggles seal around your eyes and use the other protection listed on the label.',
      'Úsalas al preparar una solución para limpiar la célula si quedan depósitos y lo indican el manual y la etiqueta. Comprueba que las gafas sellen alrededor de los ojos y usa la demás protección indicada.');
    if(key==='blackAlgaeShock'&&!assessment.blackAlgaeRevision)kind=tr('Stabilized algae shock','Choque estabilizado para algas');
    if(shockProducts.has(key)&&key!==firstShock)kind=tr('Alternative shock treatment','Tratamiento de choque alternativo');
    if(optionalProducts.has(key)||added.has(key)&&!kitProducts.has(key)&&!stripProducts.has(key))
      kind=tr(`Optional · ${kind.en}`,`Opcional · ${kind['es-ES']}`);
    return {...item,kind,body,supplemental:added.has(key)};
  });
}
