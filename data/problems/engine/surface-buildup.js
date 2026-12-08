// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Restores CAL-SCALE within the current presentations, without a new catalog ID.
const tr=(en,es)=>({en,'es-ES':es});
const question=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)])),tip:tr(...tip)});
export const surfaceQuestions={
  surfaceDeposit:question('What best describes the white material?','¿Qué describe mejor el material blanco?',{
    attached:['A white, chalky crust stays attached to the surface','Una costra blanca, de aspecto calcáreo, sigue adherida a la superficie'],
    loose:['Loose dust or dirt lifted away during earlier cleaning','El polvo o la suciedad suelta se desprendieron al limpiar antes'],
    product:['Loose grains remain where a product went in','Quedan granos sueltos donde se añadió un producto'],
    newFinish:['The plaster or finish is new, and white dust has appeared','El revestimiento es nuevo y ha aparecido polvo blanco'],
    damage:['The surface is peeling, flaking, or seems damaged','La superficie se pela, se descama o parece dañada'],
  },['Use what you have already seen. Do not enter cloudy water, scrape the surface, or test it with acid.','Usa lo que ya has observado. No entres en agua turbia, no rasques la superficie ni la pruebes con ácido.']),
  surfaceFinish:question('What surface is the buildup attached to?','¿A qué superficie está adherido el depósito?',{
    tile:['Pool tile','Azulejos de piscina'],plaster:['Plaster','Revestimiento de mortero'],pebble:['Pebble or exposed aggregate','Piedras o árido visto'],
    fiberglass:['Fiberglass','Fibra de vidrio'],vinyl:['Vinyl liner','Lámina de vinilo'],other:['Another surface or coating','Otra superficie o pintura'],unknown:['I need to check the pool records','Necesito consultar los documentos de la piscina'],
  },['Check the finish where the marks are, not just the type of pool shell. Use the builder’s records if needed.','Comprueba el acabado donde están las marcas, no solo el tipo de vaso. Consulta los documentos del constructor si hace falta.']),
  surfaceBalance:question('Has a recent water-balance check shown a risk of calcium scale?','¿Un análisis reciente del equilibrio del agua indica riesgo de depósitos de cal?',{
    scaleRisk:['Yes. A recent balance check showed that my water could form scale.','Sí. Una revisión reciente indicó que mi agua podría formar cal.'],
    notSupported:['No, the check did not show scale-forming water','No, la revisión no indicó tendencia a formar cal'],
    unknown:['I only have some readings, or this has not been checked','Solo tengo algunos valores o aún no se ha comprobado'],
  },['White color alone does not confirm calcium scale. A balance check also considers stabilizer and salt or dissolved minerals when needed.','El color blanco por sí solo no confirma cal. La revisión también considera el estabilizante y la sal o los minerales disueltos cuando hace falta.']),
};
const step=(key,en,es,bodyEn,bodyEs,cards=[])=>({key,title:tr(en,es),body:{...tr(bodyEn,bodyEs),infoCards:cards}});
const readings=step('surface-readings','Test the water balance','Analiza el equilibrio del agua',
  'Save pH, total alkalinity, calcium hardness, free and total chlorine, and CYA in Weekly Test. Note water temperature and the salt or dissolved solids reading if your balance guide uses it. Compare the readings with the ranges for your finish. Use a test that works at your chlorine level.',
  'Guarda el pH, la alcalinidad total, la dureza cálcica, el cloro libre y total y el CYA en Análisis semanal. Anota la temperatura y el nivel de sal o sólidos disueltos si lo usa tu guía. Compara los valores con los rangos de tu acabado. Usa una prueba válida a tu nivel de cloro.',['scale','water-tests','balance-targets']);
const recheck=step('verify','Check the buildup again','Revisa los depósitos',
  'Compare the cleaned spot with a photo. If the crust returns, retest pH, alkalinity, and calcium before cleaning again. If the finish peels, lifts, or flakes, pause the cleaner and report finish damage. Confirm the outcome in Verification.',
  'Compara la zona limpia con una foto. Si vuelve la costra, mide de nuevo el pH, la alcalinidad y el calcio antes de limpiar otra vez. Si el acabado se pela, levanta o descama, para el limpiador e indica el daño. Confirma el resultado en Verificación.');
function result(id,title,reason,plan,extra={}){
  return {status:'stop',assessment:{id,title,reason,plan,status:'stop',requiresChecklist:true,editable:true,surfaceRevision:1,surfaceCare:true,alternatives:[],...extra}};
}
function review(reason,{damaged=false,unknown=false}={}){
  return result('surface-review',tr(damaged?'Check the surface before cleaning':'Identify the white buildup before treatment',damaged?'Revisa la superficie antes de limpiar':'Identifica los depósitos blancos antes de tratar'),reason,[
    step('surface-pause','Pause surface cleaners','Pausa los limpiadores de superficies',
      'Do not scrape, sand, acid-test, or acid-wash the marks. Do not drain the pool to reach them. White marks can have more than one cause.',
      'No rasques, lijes ni pruebes las marcas con ácido. No hagas un lavado ácido ni vacíes la piscina para alcanzarlas. Las marcas blancas pueden tener varias causas.',['scale']),
    step('surface-identify',damaged?'Have the damaged finish checked':'Check the finish and water report',damaged?'Pide que revisen el acabado dañado':'Comprueba el acabado y el informe del agua',
      damaged?'Have the finish installer check peeling, flaking, or other damage before using a cleaner. Keep photos and your water-test results.':unknown?'Use the pool records to identify the finish. Compare the spot with the examples in the finish guide. Look up which brush or cloth that surface allows.':'On an intact, known finish, brush one reachable spot gently with a soft pool brush approved for it. If the material lifts like dust, update the description. If it stays hard and raised, compare your water readings with the ranges for the finish before choosing a cleaner.',
      damaged?'Pide al instalador que revise la descamación u otros daños antes de usar un limpiador. Guarda fotos y los resultados del agua.':unknown?'Consulta los documentos para identificar el acabado. Compara la zona con los ejemplos de la guía. Busca qué cepillo o paño admite esa superficie.':'Si el acabado está intacto y lo conoces, cepilla con suavidad una zona pequeña que alcances con un cepillo suave apto. Si el material se suelta como polvo, actualiza la descripción. Si sigue duro y elevado, compara los valores del agua con los rangos de tu acabado antes de elegir un limpiador.', ['surface-finish','scale']),
    readings,
    step('verify','Update the diagnosis when you know more','Actualiza el diagnóstico cuando sepas más',
      'Use Update observations to answer these checks again after the surface and cause are identified. Keep any surface cleaner paused until you have directions for that finish. Closing this issue does not clear its swimming checks.',
      'Usa Actualizar observaciones para repetir estas comprobaciones cuando conozcas la superficie y la causa. No uses un limpiador hasta tener instrucciones para ese acabado. Cerrar el problema no completa sus comprobaciones para el baño.'),
  ],{requiresRestorationReview:true,extraReadings:['ta','ch'],ownerRecheckQuestion:damaged?undefined:unknown?'surfaceFinish':'surfaceDeposit'});
}
export function refineSurface(id,answers){
  const d=answers.details??{};
  if(answers.clue!=='surface'&&d.sample!=='surface')return null;
  // Old saved uncertainty and the explicit help action never imply attached scale.
  if(d.surfaceReview==='requested'||d.surfaceDeposit==='unknown')return review(tr('The material is still unclear. Use the finish records and the next water test to narrow down the cause.','El material aún no está claro. Usa los documentos del acabado y el próximo análisis para reducir las posibles causas.'));
  if(!Object.hasOwn(surfaceQuestions.surfaceDeposit.options,d.surfaceDeposit))return {status:'stop',question:'surfaceDeposit'};
  if(['loose','product','newFinish'].includes(d.surfaceDeposit))return {delegateSurface:d.surfaceDeposit};
  if(d.surfaceDeposit==='damage')return review(tr('Peeling or flaking may be finish damage rather than a removable calcium deposit.','La descamación puede ser daño del acabado en lugar de un depósito de cal que se pueda quitar.'),{damaged:true});
  if(!Object.hasOwn(surfaceQuestions.surfaceFinish.options,d.surfaceFinish))return {status:'stop',question:'surfaceFinish'};
  if(['other','unknown'].includes(d.surfaceFinish))return review(tr('The exact surface or coating needs to be identified before selecting a cleaner.','Hay que identificar la superficie o pintura exactas antes de elegir un limpiador.'),{unknown:true});
  if(!Object.hasOwn(surfaceQuestions.surfaceBalance.options,d.surfaceBalance))return {status:'stop',question:'surfaceBalance'};
  if(d.surfaceBalance!=='scaleRisk')return review(tr('Attached white buildup can be scale, but your current balance evidence does not establish that cause.','Un depósito blanco adherido puede ser cal, pero los datos actuales no permiten establecer esa causa.'));
  return result('calcium-scale',tr('Possible calcium scale attached to pool surfaces','Posibles depósitos de cal adheridos a la piscina'),
    tr('Attached chalky buildup and the reported water-balance check support possible calcium scale. This is different from loose particles clouding the water.','Los depósitos blanquecinos adheridos y la revisión indicada del agua apuntan a posible cal. Es distinto de las partículas sueltas que enturbian el agua.'),[
      step('surface-finish','Check the pool surface','Comprueba la superficie de la piscina',
        'You selected '+surfaceQuestions.surfaceFinish.options[d.surfaceFinish].en+'. Confirm the exact finish in the pool records before choosing a cleaner or brush.',
        'Has elegido '+surfaceQuestions.surfaceFinish.options[d.surfaceFinish]['es-ES']+'. Confirma el acabado exacto en los documentos antes de elegir limpiador o cepillo.',['scale']),
      readings,
      step('surface-clean','Choose surface-safe scale care','Elige un tratamiento de cal seguro para la superficie',
        'Start with a soft pool brush or cloth that the finish guide allows. Clean one reachable area from the deck. If the crust stays, use a scale product whose label covers this exact finish and waterline or underwater use. Follow its amount and wait. Leave metal scrapers, household acid, and acid washing out of this cleanup.',
        'Empieza con un cepillo suave o un paño que permita la guía del acabado. Limpia una zona que alcances desde el borde. Si queda la costra, usa un producto cuya etiqueta cubra ese acabado y su uso en la línea de agua o bajo el agua. Respeta la cantidad y la espera. No uses raspadores metálicos, ácido doméstico ni lavados ácidos.',['scale','surface-finish']),
      step('surface-balance','Correct the water balance if needed','Corrige el equilibrio del agua si hace falta',
        'Use your current readings and the finish maker’s targets. Make only the adjustment those results and the product label call for. Add chemicals separately and retest after the label’s mixing time. Do not make the water acidic to force scale to dissolve.',
        'Usa los valores actuales y los objetivos del fabricante del acabado. Haz solo el ajuste que indiquen esos resultados y la etiqueta. Añade los productos por separado y repite el análisis tras el tiempo de mezcla. No hagas el agua ácida para forzar que se disuelva la cal.'),
      recheck,
    ],{extraReadings:['ta','ch']});
}
