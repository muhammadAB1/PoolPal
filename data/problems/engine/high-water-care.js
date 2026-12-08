// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const question=(en,es,options,tip)=>({
  label:tr(en,es),
  options:Object.fromEntries(Object.entries(options).map(([key,pair])=>[key,tr(...pair)])),
  ...(tip?{tip:tr(...tip)}:{}),
});
const paragraph=(en,es)=>({type:'paragraph',text:tr(en,es)});
const step=(key,en,es,blocks,extra={})=>({
  key,title:tr(en,es),
  body:{blocks,...tr(...['en','es-ES'].map(lang=>blocks.map(block=>block.text[lang]).join(' ')))},
  ...extra,
});

export const highWaterQuestions={
  lossHighSite:question('Is the ground around the pool drained, and did the equipment stay dry?','¿Ya drenó el terreno alrededor de la piscina y se mantuvo seco el equipo?',{
    dry:['Yes, the ground has drained and floodwater did not reach the equipment','Sí, el terreno ya drenó y el agua de inundación no alcanzó el equipo'],
    wet:['Floodwater reached the pump or other electrical equipment','El agua de inundación alcanzó la bomba u otro equipo eléctrico'],
    wait:['The storm is still active, standing water remains, the ground is saturated, or I cannot tell','Sigue la tormenta, queda agua acumulada, el terreno sigue empapado o no puedo comprobarlo'],
  },['If there was a storm, wait until it has passed. Look from a dry spot and leave the equipment off while checking.','Si hubo una tormenta, espera a que pase. Mira desde un lugar seco y deja el equipo apagado mientras compruebas.']),
  lossHighSource:question('Did water from outside the pool flow into it?','¿Entró agua de fuera en la piscina?',{
    direct:['Only rain falling directly into the pool or clean fill water','Solo lluvia que cayó directamente o agua limpia de llenado'],
    outside:['Water flowed in from the yard or street, or sewage may have entered','Entró agua del jardín o de la calle, o pudieron entrar aguas residuales'],
    unknown:['I am not sure what entered','No sé qué agua entró'],
  }),
  lossHighDischarge:question('Do you have a safe, allowed place for the extra water to go?','¿Tienes un lugar seguro y permitido para descargar el agua sobrante?',{
    confirmed:['Yes, I checked local rules and can use that route safely','Sí, comprobé las normas locales y puedo usar esa ruta de forma segura'],
    unknown:['No, or I have not confirmed the route and local rules','No, o aún no he confirmado la ruta y las normas locales'],
  },['Keep discharge away from buildings, electrical equipment, and neighboring properties. Check whether local rules require lowering chlorine or other chemicals first.','Mantén la descarga lejos de edificios, equipos eléctricos y propiedades vecinas. Comprueba si las normas locales exigen reducir el cloro u otros productos primero.']),
  lossHighMethod:question('Which way to remove water can you confirm?','¿Qué método para retirar agua puedes confirmar?',{
    waste:['My manual shows a WASTE setting, and I confirmed the connected drain line','El manual indica una posición WASTE y confirmé la línea de descarga conectada'],
    separate:['My setup guide shows how to use a separate drain valve, and I confirmed its discharge route','La guía de mi instalación muestra cómo usar una válvula de desagüe aparte y confirmé su ruta de descarga'],
    portable:['I have a portable pump approved for removing pool water and a working GFCI outlet or equivalent','Tengo una bomba portátil apta para retirar agua de la piscina y una toma con protección diferencial que funciona'],
    unknown:['I cannot confirm any of these setups','No puedo confirmar ninguna de estas opciones'],
  },['Use the exact equipment manuals. Do not move a valve to see where the water goes.','Usa los manuales de tu equipo exacto. No muevas una válvula para ver adónde va el agua.']),
};

const wait=step('high-water-wait','Wait for dry ground after a storm','Espera a que el suelo se seque tras la tormenta',[
  paragraph('Wait for the storm to pass and standing water around the pool to drain away. Keep everyone out of the pool while lowering the water. If floodwater reached the pump or electrical equipment, leave it off and have a licensed electrician check it before use.','Espera a que pase la tormenta y desaparezca el agua acumulada alrededor de la piscina. No permitas el baño mientras bajas el nivel. Si el agua de inundación alcanzó la bomba o el equipo eléctrico, déjalo apagado y pide a un electricista autorizado que lo revise antes de usarlo.'),
  paragraph('If the ground remains soaked or groundwater is high or unknown after flooding, leave the water in place. A pool contractor can assess how much water can be removed safely.','Si el suelo sigue empapado o el agua subterránea está alta o se desconoce su nivel tras una inundación, deja el agua en la piscina. Un contratista de piscinas puede evaluar cuánta agua se puede retirar con seguridad.'),
]);
const fill=step('high-water-fill','Stop extra water from entering','Detén la entrada de agua adicional',[
  paragraph('Turn off the hose or use the refill’s labeled shutoff if you can reach it from dry ground. If your refill uses a float, look for loose leaves in the float’s path. Remove them with the supply off if your refill guide allows it. Keep wiring and plumbing closed.','Cierra la manguera o la llave marcada del llenado si puedes alcanzarla desde suelo seco. Si el llenado usa un flotador, mira si hay hojas sueltas que lo bloquean. Retíralas con el suministro cerrado si la guía lo permite. No abras el cableado ni las tuberías.'),
  paragraph('Once the level is back to normal, watch the next refill. It should stop at the normal line. If it keeps running, close the known shutoff again. A pool technician or plumber can check the valve or sensor.','Cuando el nivel vuelva a la normalidad, observa el siguiente llenado. Debe cortarse en el nivel habitual. Si sigue, vuelve a cerrar la llave conocida. Un técnico de piscinas o fontanero puede revisar la válvula o el sensor.'),
],{infoCards:['autofill']});
const discharge=step('high-water-discharge','Choose where the water will go','Elige adónde irá el agua',[
  paragraph('Use a route allowed locally. Keep discharged water away from buildings, electrical equipment, and neighboring properties. Use a storm drain or waterway only if your local authority explicitly allows it for your pool water. Local rules may require lowering chlorine or other chemicals first.','Usa una ruta permitida en tu zona. Mantén la descarga lejos de edificios, equipos eléctricos y propiedades vecinas. Usa un sumidero pluvial o un cauce solo si la autoridad local lo permite expresamente para el agua de tu piscina. Puede que debas reducir primero el cloro u otros productos.'),
]);
const stopLine=paragraph('Stay nearby and watch the level. Stop at your pool’s normal water line. For a typical skimmer pool, that is about halfway up the skimmer opening. Use the specified level for other pools. Stop before the skimmer opening is above the water.','Quédate cerca y vigila el nivel. Detente en el nivel normal de tu piscina. En una piscina con skimmer suele estar a media altura de la abertura. En otras piscinas, usa el nivel especificado. Detente antes de que la abertura del skimmer quede por encima del agua.');
const remove=(en,es,blocks)=>step('high-water-remove','Remove only the extra water','Retira solo el agua sobrante',[
  paragraph('**'+en+'**','**'+es+'**'),...blocks,
],{infoCards:['normal-water-level']});
const methods={
  waste:remove('Use the confirmed WASTE setting and drain line','Usa la posición WASTE y la línea de descarga confirmadas',[
    paragraph('Follow the heater and salt system manuals to turn them off. Let the heater cool as directed before stopping the pump. Stop the pump and disable any timer or automation that could restart it. Lay out the discharge hose without kinks, if used. Open only the confirmed drain-line valve if your setup requires it.','Sigue los manuales del calentador y el clorador salino para apagarlos. Deja enfriar el calentador como indique su manual antes de parar la bomba. Para la bomba y desactiva cualquier horario o automatización que pueda reiniciarla. Si usas una manguera de descarga, extiéndela sin dobleces. Abre solo la válvula confirmada de la línea de descarga si tu instalación lo requiere.'),
    paragraph('**Stop the pump before moving the selector.** With the pump off, select WASTE. Start the pump as directed in its manual. Stop sooner if the pump draws air or water stops flowing.','**Para la bomba antes de mover el selector.** Con la bomba apagada, selecciona WASTE (desagüe). Arranca la bomba según su manual. Para antes si aspira aire o deja de salir agua.'),
    stopLine,
    paragraph('Stop the pump before returning the selector to FILTER. Close any drain-line valve you opened for this job and verify that water stops leaving.','Para la bomba antes de devolver el selector a FILTER (filtración). Cierra la válvula de la línea de descarga si la abriste y comprueba que deje de salir agua.'),
  ]),
  portable:remove('Use your portable pool-water pump','Usa tu bomba portátil para agua de piscina',[
    paragraph('Use a pump approved for removing water from a pool. With power disconnected, attach the hose and position the pump as its manual directs. Use an outlet with working shock protection, such as a GFCI. Keep plugs and connections dry and keep everyone out of the water.','Usa una bomba apta para retirar agua de una piscina. Con la alimentación desconectada, coloca la manguera y la bomba según el manual. Usa una toma con protección contra descargas que funcione, como un interruptor diferencial. Mantén secos el enchufe y las conexiones e impide el baño.'),
    stopLine,
    paragraph('Disconnect power at the normal water line. Keep it disconnected before touching or moving the pump. Check that water stops draining through the hose.','Desconecta la alimentación al llegar al nivel normal. Déjala desconectada antes de tocar o mover la bomba. Comprueba que deje de salir agua por la manguera.'),
  ]),
  separate:remove('Use the documented drain valve','Usa la válvula de desagüe indicada en tu guía',[
    paragraph('Find the owner steps for this drain in your pool setup guide. Confirm where the water goes and whether the drain uses gravity or the pump. Start only if the guide shows which valve to use, which equipment must be off, and how to stop the drain. Leave other valves alone.','Busca en la guía de tu instalación los pasos para este desagüe. Confirma adónde va el agua y si sale por gravedad o con la bomba. Empieza solo si la guía indica qué válvula usar, qué equipos apagar y cómo detener el desagüe. Deja las demás válvulas en su sitio.'),
    stopLine,
    paragraph('Follow the setup guide to stop draining and restore the valve position. Check that water stops leaving. If you cannot confirm the setup, leave the valve alone and update your answer.','Sigue la guía para detener el desagüe y devolver la válvula a su posición. Comprueba que deje de salir agua. Si no puedes confirmar la instalación, deja la válvula en su sitio y actualiza tu respuesta.'),
  ]),
};
const progress=step('verify','Check your progress','Comprueba tu progreso',[
  paragraph('Restore normal filtration when safe, then test free chlorine and pH. For a saltwater pool, test salt after the water has mixed. Use Verification to save progress and check Swim Status before swimming.','Restablece la filtración normal cuando sea seguro y mide el cloro libre y el pH. Si la piscina es salina, mide la sal cuando el agua se haya mezclado. Usa Verificación para guardar el progreso y revisa el estado de baño antes de nadar.'),
]);
const pending=step('verify','Check your progress','Comprueba tu progreso',[
  paragraph('Keep everyone out and leave the water in place. Update your observations once you have the information or clearance you need.','Impide el baño y deja el agua en la piscina. Actualiza tus observaciones cuando tengas la información o autorización necesaria.'),
]);
const confirm=(en,es)=>step('high-water-help','Confirm the missing detail','Confirma el dato que falta',[paragraph(en,es)]);
const overfillIntro=tr('Heavy rain or added water may have overfilled your pool.','La lluvia intensa o el agua añadida pueden haber llenado demasiado tu piscina.');
const overfillAction=tr('Drain only enough water to bring it back to its normal level.','Retira solo el agua necesaria para volver al nivel normal.');
const overfillLimit=tr('You only need to remove the extra water. Do not empty the pool.','Solo tienes que retirar el agua sobrante. No vacíes la piscina.');
const overfillText=(lang,format)=>[overfillIntro[lang],format(overfillAction[lang]),overfillLimit[lang]].join(' ');
const overfillReason={
  ...tr(overfillText('en',text=>text),overfillText('es-ES',text=>text)),
  blocks:[paragraph(overfillText('en',text=>'**'+text+'**'),overfillText('es-ES',text=>'**'+text+'**'))],
};
export const highWaterFinding={title:tr('Water level too high','Nivel del agua demasiado alto'),reason:overfillReason};
const overfill=(steps,ownerRecheckQuestion)=>({status:'stop',assessment:{
  id:'loss-high-water',...highWaterFinding,
  planTitle:tr('Lower the water level','Baja el nivel del agua'),
  plan:[...steps,ownerRecheckQuestion?pending:progress],status:'stop',editable:true,requiresChecklist:true,requiresRestorationReview:!!ownerRecheckQuestion,alternatives:[],noDosing:true,waterLoss:true,waterLossRevision:2,
  ...(ownerRecheckQuestion?{ownerRecheckQuestion}:{}),
}});

export function highWaterAssessment(d,ask){
  if(!d.lossHighSite)return ask('lossHighSite');
  if(d.lossHighSite==='wet')return {hazard:'wetEquipment'};
  if(!d.lossHighSource)return ask('lossHighSource');
  if(d.lossHighSource==='outside'||d.lossHighSource==='unknown')return {outsideWater:true};
  if(d.lossHighSite==='wait')return overfill([wait],'lossHighSite');
  if(!d.lossHighDischarge)return ask('lossHighDischarge');
  if(d.lossHighDischarge==='unknown')return overfill([wait,fill,discharge,confirm(
    'Look up your local pool-water discharge rules. Check where the water can go and what to test or adjust first. Ask the local water authority if the published rules do not cover your setup. Wait until you have a confirmed route.',
    'Busca las normas locales de descarga de agua de piscinas. Comprueba adónde puede ir el agua y qué debes medir o ajustar primero. Si las normas publicadas no cubren tu caso, pregunta a la autoridad local del agua. Espera hasta confirmar una ruta.',
  )],'lossHighDischarge');
  if(!d.lossHighMethod)return ask('lossHighMethod');
  const method=methods[d.lossHighMethod];
  if(method)return overfill([wait,fill,discharge,method]);
  return overfill([wait,fill,discharge,confirm(
    'Check the filter manual for a WASTE setting, the pool setup guide for a separate drain, or the label on a portable pool-water pump. Match one method to your equipment and confirm where the water goes. Leave valves as they are until you have a method you can use. If the setup cannot be confirmed, ask the installer about the drain path.',
    'Busca la posición WASTE en el manual del filtro, un desagüe aparte en la guía de la piscina o una bomba portátil apta en su etiqueta. Elige un método que coincida con tu equipo y confirma adónde va el agua. Deja las válvulas en su sitio hasta tener un método que puedas usar. Si no puedes confirmar la instalación, pregunta al instalador por la ruta de desagüe.',
  )],'lossHighMethod');
}
