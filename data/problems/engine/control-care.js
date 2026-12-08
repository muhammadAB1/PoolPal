// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Owner controls and outside observations only. No wiring, fixture or relay repair.
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([key,text])=>[key,tr(...text)])),...(tip?{tip:tr(...tip)}:{})});
export const controlEntries={
 'CTRL-SCHEDULE':{title:tr('A pool schedule is not working','Un horario de la piscina no funciona'),art:'controlSchedule',group:'controls'},
 'CTRL-CONNECTION':{title:tr('The pool app or controller is disconnected','La app o el controlador está desconectado'),art:'controlConnection',group:'controls'},
 'CTRL-MODE':{title:tr('Equipment follows the wrong setting or mode','El equipo sigue un ajuste o modo equivocado'),art:'controlMode',group:'controls'},
 'CTRL-LIGHTS':{title:tr('Pool lights are not working as expected','Las luces no funcionan como deberían'),art:'poolLighting',group:'controls'},
};
export const isControlEntry=id=>Object.hasOwn(controlEntries,id);
export const controlQuestions={
 ctSafety:q('Have you noticed any warning signs around the pool controls?','¿Has notado alguna señal de peligro cerca de los mandos de la piscina?',{
  safe:['I have not noticed any warning signs.','No he notado ninguna señal de peligro.'],
  electrical:['I noticed wet wiring, sparks, a burning smell, tingling, or a breaker that keeps tripping.','Noté cables mojados, chispas, olor a quemado, cosquilleo o un interruptor eléctrico que salta una y otra vez.'],
  light:['A pool light is loose, cracked, or has water inside.','Una luz de la piscina está suelta, agrietada o tiene agua dentro.'],
  gas:['I smell gas, see smoke, notice exhaust fumes, or hear a carbon monoxide alarm.','Huelo a gas, veo humo, noto gases de escape u oigo una alarma de monóxido de carbono.'],
  hot:['The water is too hot, or the heater will not stop heating.','El agua está demasiado caliente o el calentador no deja de calentar.'],
  tank:['The filter tank, lid, or clamp is damaged or leaking.','El depósito, la tapa o la abrazadera del filtro tiene daños o pierde agua.'],
  unknown:['I cannot check from a safe, dry place.','No puedo revisar desde un lugar seco y seguro.'],
 }),
 ctFocus:q('What is happening now?','¿Qué ocurre ahora?',{
  schedule:['A saved schedule does not run as expected','Un horario guardado no funciona como debería'],
  app:['The app is offline or will not control the pool','La app está desconectada o no controla la piscina'],
  mode:['The wrong setting or equipment seems to run','Parece activarse un ajuste o equipo equivocado'],
  lights:['A light is off, flickers, or shows the wrong color','Una luz está apagada, parpadea o muestra otro color'],
  flow:['The main pump or water flow is the problem','El problema es la bomba principal o el caudal'],
  heating:['The problem is heating or pool/spa heat selection','El problema es el calor o elegir piscina/spa'],
  normal:['It is working normally now','Ahora funciona con normalidad'],
 }),
 ctType:q('What controls this equipment?','¿Qué controla este equipo?',{
  automation:['A pool control panel or pool app','Un panel de control o app de piscina'],
  timer:['A separate timer with a clock or display','Un temporizador separado con reloj o pantalla'],
  switch:['A normal light switch or light controller','Un interruptor o mando de luces'],
  unknown:['I do not know the setup','No conozco la instalación'],
 }),
 ctChange:q('What changed before you noticed this?','¿Qué cambió antes del problema?',{
  none:['No change that I know of','No conozco ningún cambio'],
  power:['A power cut or power surge','Un corte o subida de tensión'],
  network:['The router, Wi-Fi, phone, or app changed','Cambió el router, wifi, teléfono o app'],
  service:['Someone worked on the pool equipment','Alguien trabajó en el equipo'],
  unknown:['I do not know','No lo sé'],
 },['This helps with review. A recent change does not prove that a part failed.','Ayuda a revisar el caso. Un cambio reciente no demuestra que fallara una pieza.']),
 ctLocal:q('What happened the last time you used the pool’s control panel?','¿Qué pasó la última vez que usaste el panel de control de la piscina?',{
  normal:['The screen and buttons worked normally.','La pantalla y los botones funcionaron con normalidad.'],
  blank:['The screen stayed blank.','La pantalla se quedó en blanco.'],
  stuck:['The screen froze, or the buttons did not respond.','La pantalla se bloqueó o los botones no respondieron.'],
  notChecked:['I have not used these controls, or I’m not sure.','No he usado estos controles o no estoy seguro.'],
 },['Use the screen and buttons at the pool equipment. A screen showing “ON” does not prove the equipment is running.','Fíjate en la pantalla y los botones junto al equipo. Que indique «ON» no demuestra que el equipo esté funcionando.']),
 ctMode:q('What mode or message does the local controller show?','¿Qué modo o mensaje muestra el controlador local?',{
  auto:['Normal automatic mode, with no warning','Modo automático normal, sin avisos'],
  service:['Service or maintenance mode','Modo de servicio o mantenimiento'],
  temporary:['A manual override or countdown timer','Control manual temporal o cuenta atrás'],
  protection:['Freeze protection or another manual-described safety wait','Protección contra heladas u otra espera de seguridad del manual'],
  alert:['An error, warning, or lost equipment connection','Un error, aviso o conexión perdida con el equipo'],
  unknown:['I cannot confirm the mode','No puedo confirmar el modo'],
 }),
 ctWork:q('Has all equipment work finished and been cleared for normal use?','¿Terminó todo el trabajo y se autorizó el uso normal?',{
  done:['Yes, the person doing the work confirmed it','Sí: lo confirmó la persona que hizo el trabajo'],
  active:['No, work is still underway','No: el trabajo sigue en curso'],
  unknown:['I have not confirmed this','No lo he confirmado'],
 }),
 ctAlert:q('How does the exact manual describe this message?','¿Cómo describe el manual exacto este mensaje?',{
  flow:['A main-pump or water-flow warning','Un aviso de bomba principal o caudal'],
  heating:['A heater warning','Un aviso del calentador'],
  electrical:['An electrical safety fault or tripped protection','Un fallo de seguridad eléctrica o protección que saltó'],
  communication:['The controller cannot talk to a piece of equipment','El controlador no se comunica con un equipo'],
  unknown:['I have not confirmed what it means','No he confirmado qué significa'],
 }),
 ctClock:q('Does the controlling clock match the local day and time?','¿El reloj del mando coincide con el día y hora local?',{
  correct:['Yes, including AM/PM and time zone if used','Sí: también AM/PM y zona horaria si se usan'],
  wrong:['No, the day or time is wrong','No: el día o la hora es incorrecto'],
  unknown:['I have not checked that clock','No he comprobado ese reloj'],
 }),
 ctSchedule:q('What does the schedule for this exact equipment show?','¿Qué muestra el horario de este equipo concreto?',{
  wrong:['It is disabled, on the wrong days, or has the wrong times','Está desactivado o tiene días u horas incorrectos'],
  overlap:['Schedules or timers overlap','Hay horarios o temporizadores que coinciden'],
  correct:['Enabled, correct days and times, and no known conflict','Activado, días y horas correctos, sin conflictos conocidos'],
  unknown:['I cannot confirm the saved schedule','No puedo confirmar el horario guardado'],
 }),
 ctAccount:q('Is the app open to the right pool with permission to control it?','¿La app muestra la piscina correcta y tienes permiso para controlarla?',{
  correct:['Yes, the pool and access are correct','Sí: la piscina y el acceso son correctos'],
  wrong:['It shows a different pool, account, or device','Muestra otra piscina, cuenta o dispositivo'],
  permission:['It says I do not have access','Dice que no tengo acceso'],
  unknown:['I have not confirmed this','No lo he confirmado'],
 }),
 ctNetwork:q('Which connection problem have you confirmed?','¿Qué problema de conexión has confirmado?',{
  home:['Other devices also cannot use the home internet','Otros dispositivos tampoco pueden usar internet en casa'],
  pool:['Home internet works, but the pool system shows offline','Internet funciona, pero la piscina aparece desconectada'],
  app:['The official app changed or asks to move an existing account','La app oficial cambió o pide trasladar la cuenta'],
  unknown:['I have not found where the connection is lost','No sé dónde se pierde la conexión'],
 }),
 ctTarget:q('Which part is using the wrong mode?','¿Qué parte usa el modo equivocado?',{
  general:['A feature, light group, or saved pool setting','Una función, grupo de luces o ajuste guardado'],
  heat:['Heating or the pool/spa heat selection','La calefacción o elección piscina/spa'],
  pump:['The main pump or water flow','La bomba principal o caudal'],
  unknown:['I cannot identify which equipment is affected','No identifico el equipo afectado'],
 }),
 ctSelection:q('Does the normal control show the pool and feature you intended?','¿El mando habitual muestra la piscina y función que querías?',{
  wrong:['No, the wrong pool, feature, or group is selected','No: está elegida otra piscina, función o grupo'],
  correct:['Yes, but I saw different equipment respond','Sí, pero vi que respondió otro equipo'],
  label:['The right device works, but its label is wrong','Funciona el equipo correcto, pero su etiqueta no coincide'],
  actuator:['The right mode shows, but a valve that should move stays still','Aparece el modo correcto, pero una válvula que debería moverse no se mueve'],
  unknown:['I cannot match the label to the equipment','No puedo relacionar la etiqueta con el equipo'],
 }),
 ctLightKind:q('Which lights are affected?','¿Qué luces están afectadas?',{
  underwater:['Lights built into the pool or spa','Luces instaladas dentro de la piscina o spa'],
  outside:['Lights on the deck or around the pool','Luces del borde o alrededor de la piscina'],
  unknown:['I cannot identify the lights or control','No identifico las luces o el mando'],
 }),
 ctLightWater:q('Are the underwater lights covered as their manual requires?','¿El agua cubre las luces como exige su manual?',{
  covered:['Yes, the water is at the normal operating level','Sí: el agua está en su nivel normal de uso'],
  low:['No, the water is low or the light is exposed','No: el agua está baja o la luz queda expuesta'],
  unknown:['I cannot confirm the required level','No puedo confirmar el nivel necesario'],
 }),
 ctLightState:q('What did you see during the last safe use?','¿Qué viste en el último uso seguro?',{
  off:['The control or schedule was set to OFF','El mando u horario estaba en OFF'],
  dark:['The control said ON, but the lights stayed dark','El mando decía ON, pero las luces no encendieron'],
  one:['One light stayed dark while others worked','Una luz quedó apagada y otras funcionaron'],
  colors:['Some lights show a different color from the others','Algunas luces muestran un color distinto al resto'],
  colorsAll:['Every light follows the same wrong color or show','Todas las luces siguen el mismo color o efecto equivocado'],
  flicker:['Several or all lights flicker outside a light show','Parpadean varias luces o todas fuera de un efecto conocido'],
  flickerOne:['One light flickers while the others look normal','Parpadea una luz y las demás se ven normales'],
  normal:['They now follow the selected light setting','Ahora siguen el ajuste de luces elegido'],
 }),
 ctLightSupport:q('Does the manual confirm color controls for this light and controller?','¿El manual confirma los mandos de color para esta luz y controlador?',{
  known:['Yes, the models and supported settings are known','Sí: conozco los modelos y ajustes compatibles'],
  incompatible:['The lights or controls have different supported features','Las luces o mandos admiten funciones distintas'],
  unknown:['I have not confirmed compatibility','No he confirmado la compatibilidad'],
 }),
 ctAfter:q('What happened after checking the settings or connection?','¿Qué pasó después de revisar los ajustes o la conexión?',{
  normal:['The intended equipment or light now works','El equipo o la luz ahora funciona como esperaba'],
  local:['The local controls work, but the app is still offline','Los mandos del equipo funcionan, pero la app sigue desconectada'],
  networkRestored:['It worked after restoring the internet or controller connection','Funcionó al recuperar internet o la conexión del controlador'],
  appRestored:['It worked after updating or reopening the app','Funcionó al actualizar o volver a abrir la app'],
  accessRestored:['It worked after correcting the account, access, or selected pool','Funcionó al corregir la cuenta, el acceso o la piscina elegida'],
  repeat:['The same problem returned with the correct settings','Volvió el mismo problema con los ajustes correctos'],
  pending:['I have not finished the checks yet','Aún no he terminado las comprobaciones'],
  warning:['I noticed damage or a new warning sign','Noté daños o una nueva señal de peligro'],
 }),
};
controlQuestions.ctAfterWarning=controlQuestions.ctSafety;
export const controlQuestionKeys=Object.keys(controlQuestions);
export const controlCareRevision=3;
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(a.includes('\n\n')?{blocks:a.split('\n\n').map((text,i)=>({type:'paragraph',text:tr(text,b.split('\n\n')[i])}))}:{}),...(cards?{infoCards:cards}:{})}});
function checklist(key,en,es,items,cards){
 const result=step(key,en,es,items.map(x=>x[0]).join(' '),items.map(x=>x[1]).join(' '),cards);
 result.body.blocks=[{type:'ordered',items:items.map(([a,b])=>tr(a,b))}];
 return result;
}
const recheck={ownerRecheckQuestion:'ctAfter'};
const manual=step('control-manual','Save the equipment details','Guarda los datos del equipo',
 'Take photos of the brand and model labels on the outside and record the exact display message. Write down the app name and what stopped working.',
 'Haz fotos de las etiquetas exteriores de marca y modelo y guarda el mensaje exacto de la pantalla. Anota el nombre de la app y qué dejó de funcionar.',['control-connection']);
const progress=step('verify','Check the next normal use','Comprueba el próximo uso normal','Check that the right device, light or schedule responds as expected. Use Verification to save the result.','Comprueba que el equipo, la luz o el horario correcto responda como esperabas. Guarda el resultado en Verificación.');
const holdProgress=step('verify','Recheck after the fault is corrected','Comprueba tras corregir el fallo','Leave the affected equipment off until the fault is corrected. Use Verification to save the result.','Mantén apagado el equipo afectado hasta corregir el fallo. Guarda el resultado en Verificación.');
function finding(id,en,es,a,b,steps,extra={}){
 const status=extra.status??'stop';
 return {status,assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...steps,extra.safety||extra.holdOperation?holdProgress:progress],status,
  editable:true,requiresChecklist:true,alternatives:[],controls:true,controlRevision:controlCareRevision,noDosing:true,...extra}};
}
const delegate=(id,answers,details={})=>({delegate:{id,answers:{...answers,details:{...answers.details,...details}}}});
export const controlResult=result=>result?.assessment?{...result,assessment:{...result.assessment,controls:true,noDosing:true}}:result;
const noResets=step('control-no-reset','Keep the affected equipment off until checked','Mantén apagado el equipo afectado hasta revisarlo','Use only a clearly identified normal OFF control from a safe, dry place. Do not force a relay, open wiring, or keep resetting a breaker. A qualified person must check the fault before normal use.','Usa solo un mando OFF normal bien identificado desde un lugar seco y seguro. No fuerces relés, abras cables ni restablezcas el interruptor repetidamente. Una persona cualificada debe revisar el fallo antes del uso.');
function controlService(id,en,es,a,b){
 return finding(id,en,es,a,b,[manual,checklist('control-review','Check what the local panel can still do','Comprueba qué puede hacer el panel',[
  ['If the display is blank, use the normal wake control shown in the guide. Check whether other equipment at the panel is also off. Leave the panel closed.','Si la pantalla está en blanco, usa el mando normal para activarla que indica la guía. Mira si también están apagados otros equipos del panel. Deja el panel cerrado.'],
  ['If you see a message, copy it. Use the troubleshooting entry for the exact model to check whether it points to setup, a lost connection or a fault.','Si ves un mensaje, cópialo. Busca esa entrada en la guía del modelo para saber si se refiere a un ajuste, falta de conexión o avería.'],
  ['If the display still stays blank or buttons do not respond, share the model and result with the equipment maker. If a breaker keeps tripping or wiring is wet or damaged, leave power off and use the electrical warning.','Si la pantalla sigue en blanco o no responden los botones, comunica el modelo y el resultado al fabricante. Si salta a menudo un interruptor o hay cables mojados o dañados, deja apagado el equipo y elige el aviso eléctrico.']
 ],['control-connection'])],{ownerRecheckQuestion:id==='control-message-review'?'ctAlert':'ctLocal',holdOperation:true});
}

const displayMatch=checklist('control-identify','Match the display, app and equipment','Relaciona la pantalla, la app y el equipo',[
 ['Find the controller or light model on an outside label or in your records. Note the names shown on the local panel and in the app.','Busca el modelo del mando o la luz en una etiqueta exterior o en tus documentos. Anota los nombres que muestran el panel y la app.'],
 ['Compare those names with the saved instructions for your pool. Use the equipment shown by the guide before choosing a switch or app command.','Compara los nombres con las instrucciones de tu piscina. Identifica el equipo según la guía antes de elegir un interruptor u orden de la app.'],
 ['Leave unknown controls, installer settings and wiring as they are.','Deja como están los mandos desconocidos, los ajustes de instalación y el cableado.']
],['control-connection','control-modes']);

const scheduleCheck=checklist('control-schedule','Review the active schedule','Revisa el horario activo',[
 ['Select the exact device or pool feature. Check that its schedule is on and has the right days, start time and stop time. Check AM or PM if used.','Elige el equipo o función exactos. Comprueba que el horario esté activo y tenga los días y horas de inicio y parada correctos. Revisa AM o PM si se usa.'],
 ['Look for a second schedule, a countdown or a manual override for the same device. Overlap rules vary by model. Edit only the schedule you recognize.','Busca un segundo horario, una cuenta atrás o un mando manual para ese equipo. Las coincidencias funcionan según el modelo. Edita solo el horario que reconozcas.'],
 ['Watch the planned start and stop. Note the actual times and what the local panel shows. Do not force relays, change wiring or reset the system.','Observa el inicio y la parada previstos. Anota las horas reales y lo que muestra el panel. No fuerces relés, cambies cables ni restablezcas el sistema.']
],['control-schedule','control-modes']);

const networkChecks={
 home: [
  ['Check the home internet with another device on the same Wi-Fi. If it is down, use the router or provider’s normal steps to restore it.','Prueba internet con otro equipo en la misma red wifi. Si no funciona, sigue los pasos habituales del router o proveedor para recuperarlo.'],
  ['Once internet is back, check that the pool controller shows online, then refresh the app.','Cuando vuelva internet, comprueba que el controlador esté conectado y luego actualiza la app.'],
 ],
 pool: [
  ['Check the network name or link status on the local controller. If it uses Wi-Fi, check the signal at the equipment from a dry place.','Mira el nombre o estado de la red en el controlador. Si usa wifi, comprueba la señal junto al equipo desde un lugar seco.'],
  ['Use the reconnect or internet test in the guide for your model. If Wi-Fi changed, enter the new network details only on the controller or its official app.','Usa la función de reconexión o prueba de internet indicada en la guía. Si cambió el wifi, escribe los datos nuevos solo en el mando o su app oficial.'],
 ],
 app: [
  ['Open the current official app and sign in to the same account. Try its sign-in or account move steps if it shows them.','Abre la app oficial actual y entra en la misma cuenta. Si te los muestra, sigue los pasos para entrar o trasladar la cuenta.'],
  ['Check that the existing pool is listed and up to date. Keep the saved pool and controller setup.','Comprueba que aparezca la piscina guardada y que esté al día. Conserva la piscina y los ajustes del mando.'],
 ],
 unknown: [
  ['Check whether the local panel works. Try a different device on your home internet. Look for an offline message on the local controller and in the app.','Comprueba si funciona el panel. Prueba internet con otro equipo. Busca avisos de desconexión en el mando y la app.'],
  ['Use the model’s connection test if it has one. If the panel is online and only the app is offline, check the app account and refresh it.','Usa la prueba de conexión del modelo si la tiene. Si el panel está conectado y solo la app no lo está, revisa la cuenta y actualiza la app.'],
 ],
};

function controlAfter(d){
 if(d.ctAfter==='normal'||d.ctFocus==='app'&&['networkRestored','appRestored','accessRestored'].includes(d.ctAfter))return finding('control-normal','The intended equipment now responds','El equipo elegido ya responde',
  'The latest check matched the setting you chose.','La última comprobación coincidió con el ajuste elegido.',[
   step('control-result','Save the result','Guarda el resultado','Use Verification to mark the problem resolved.','Usa Verificación para marcar el problema como resuelto.')
  ],{status:'more'});
 if(d.ctAfter==='local'){
  return finding('control-app-still-offline','The problem is limited to the app connection','El problema se limita a la conexión de la app',
   'Local control is available while you check the app connection.','Puedes usar los mandos locales mientras revisas la conexión de la app.',[
    checklist('control-app-result','Check the link and account','Revisa la conexión y la cuenta',[
     ['Leave the pool on its usual local schedule. Open the official app and confirm the existing pool and account.','Deja la piscina en su horario local habitual. Abre la app oficial y comprueba la piscina y la cuenta guardadas.'],
     ['Run the app or controller’s documented connection test. Check for a service outage if the maker publishes its status.','Haz la prueba de conexión del mando o la app según la guía. Si el fabricante publica el estado del servicio, consulta si hay un corte.'],
     ['If the controller is online and the app still cannot connect, send the app support team the model and error. Keep the pool setup saved.','Si el mando está conectado y la app sigue sin conectar, comunica el modelo y error a soporte. Conserva los ajustes de la piscina.']
    ],['control-connection'])
   ],{status:'more',...recheck});
 }
 if(d.ctAfter!=='repeat')return null;
 const area={
  lights:['which fixtures responded','qué luces respondieron'],
  schedule:['planned and actual start and stop times','horas de inicio y parada previstas y reales'],
  app:['connection status in the app and on the panel','estado de conexión de la app y el panel'],
  mode:['mode on the panel and which device responded','modo del panel y equipo que respondió'],
 }[d.ctFocus];
 return finding('control-result-review','Use the result from the local controls','Usa el resultado de los mandos locales',
  'The problem returned with the checked settings. Match the next step to what you saw.','El problema volvió con los ajustes revisados. Elige el paso siguiente según lo que viste.',[
   checklist('control-repeat','Record what still fails','Anota qué sigue fallando',[
    ['Write down the '+area[0]+'. Save the model and any message.','Anota '+area[1]+'. Guarda el modelo y cualquier mensaje.'],
    ['If the panel behaves as expected and the app does not, check the app connection. Choose Report what changed to record that result.','Si el panel responde bien y la app no, revisa la conexión de la app. Pulsa Indica qué cambió para guardar el resultado.'],
    ['If the local panel repeatedly misses the saved time or operates the wrong equipment, ask the maker or installer to check which control drives that device. Leave wiring and installer settings alone.','Si el panel falla varias veces a la hora guardada o activa otro equipo, pide al fabricante o instalador que revise qué mando controla ese equipo. No toques el cableado ni los ajustes de instalación.']
   ],['control-modes','control-connection'])
  ],{...recheck,...(d.ctFocus==='schedule'?{needsControlRun:true}:{})});
}
function localMode(d){
 if(['service','temporary'].includes(d.ctMode)){
  if(!d.ctWork)return {status:'stop',question:'ctWork'};
  const done=d.ctWork==='done';
  return finding('control-work-mode',done?'Review the normal running mode':'Leave the work mode in place',done?'Revisa el modo normal de uso':'Mantén el modo de trabajo',
   'Service and temporary modes can change how schedules and remote commands work. Their behavior depends on the model.','Los modos de servicio y temporales pueden cambiar horarios y órdenes remotas. Su efecto depende del modelo.',[
    step('control-work','Confirm that no one is working on the equipment','Confirma que nadie trabaja en el equipo',done?'The work was reported complete. Follow the exact manual to restore the normal owner mode. Check that no temporary timer or manual command remains. Do not change safety or installer settings.':'Do not restore automatic mode or send remote commands while work is underway or uncertain. Ask the person doing the work to confirm when normal operation is safe.',done?'Se indicó que terminó el trabajo. Sigue el manual exacto para volver al modo normal del usuario. Comprueba temporizadores y órdenes manuales. No cambies ajustes de seguridad o instalación.':'No restaures el modo automático ni envíes órdenes remotas mientras haya trabajo o dudas. Pide a quien trabaja confirmar cuándo es seguro el uso normal.',['control-modes']),
    step('control-observe','Check the next safe scheduled run','Observa el próximo ciclo programado seguro','Only after work is complete, check the intended equipment at its next normal run. An app showing ON is not proof that water is moving. Update this same issue if it still does not work.','Solo cuando termine el trabajo, observa el equipo previsto en su próximo ciclo normal. Que la app diga ON no demuestra que se mueva el agua. Actualiza este caso si sigue fallando.')
   ],{status:done?'more':'stop',holdOperation:!done,ownerRecheckQuestion:'ctWork'});
 }
 if(d.ctMode==='protection')return finding('control-protection','Keep the protection setting in place','Mantén el ajuste de protección','A safety wait can delay a scheduled start.','Una espera de seguridad puede retrasar el inicio programado.',[
  checklist('control-protect','Check when protection should end','Comprueba cuándo debería acabar la protección',[
   ['Match the message to the guide. Compare the temperature and timer on the screen with the conditions it lists.','Busca el aviso en la guía. Compara la temperatura y el tiempo de la pantalla con las condiciones que indica.'],
   ['Leave freeze protection and safety waits on. Check the display again after the listed conditions or wait have passed.','Deja activadas la protección contra heladas y las esperas de seguridad. Vuelve a mirar la pantalla tras pasar las condiciones o el tiempo indicados.'],
   ['If the mode stays active outside those limits, save the message and readings. The maker can check why protection stays on.','Si el modo sigue activo fuera de esos límites, guarda el mensaje y las lecturas. El fabricante puede revisar por qué sigue activa la protección.']
  ],['control-modes'])
 ],{holdOperation:true,ownerRecheckQuestion:'ctMode'});
 if(d.ctMode==='unknown')return finding('control-mode-unknown','Identify the displayed mode first','Identifica primero el modo indicado','Look for the mode name or icon on the normal display.','Busca el nombre o icono del modo en la pantalla habitual.',[manual,
  checklist('control-mode-read','Match the display to a mode','Busca el modo que muestra la pantalla',[
   ['Read the normal screen. Match the words or icon to Auto, Service, a timer, freeze protection or an alert in the guide.','Lee la pantalla habitual. Busca el texto o icono de Auto, Servicio, un temporizador, la protección contra heladas o un aviso en la guía.'],
   ['Select Report what changed when you know the mode. Wait to send commands if you cannot match it.','Pulsa Indica qué cambió cuando sepas el modo. Espera para enviar órdenes si no puedes identificarlo.']
  ],['control-modes'])
 ],{holdOperation:true,ownerRecheckQuestion:'ctMode'});
 return null;
}
export function controlAssessment(id,answers){
 if(!isControlEntry(id))return null;
 const d=answers.details??{},ask=question=>({status:'stop',question});
 const safety=d.ctSafety==='safe'&&d.ctAfter==='warning'?d.ctAfterWarning:d.ctSafety;
 // Known danger must win even when stale later answers are invalid.
 if(['electrical','light'].includes(safety)||d.ctAlert==='electrical')return {hazard:'electrical'};
 if(safety==='gas')return delegate('HEAT-NO',answers,{htSafety:'gas'});
 if(safety==='hot')return delegate('HEAT-NO',answers,{htSafety:'hot'});
 if(safety==='tank')return delegate('EQ-FLOW',answers,{eqSafety:'damaged'});
 if(!Object.hasOwn(controlQuestions.ctSafety.options,d.ctSafety))return ask('ctSafety');
 const invalid=controlQuestionKeys.find(k=>d[k]!=null&&!Object.hasOwn(controlQuestions[k].options,d[k]));if(invalid)return ask(invalid);
 if(d.ctAfter==='warning'&&!d.ctAfterWarning&&d.ctSafety==='safe')return ask('ctAfterWarning');
 if(safety==='unknown')return finding('control-safe-access','Check the panel when you can reach it','Revisa el panel cuando puedas llegar','Start with the app or outside labels you can see from dry ground.','Empieza por la app o las etiquetas que puedas ver desde suelo seco.',[
  step('control-access','Wait for a dry path to the panel','Espera a que se seque el acceso al panel','Keep electrical boxes closed. Wait if reaching the panel would mean stepping into water. If water reached wiring or equipment, keep away and choose the electrical warning.',
   'Deja cerradas las cajas eléctricas. Si para llegar al panel tienes que pisar agua, espera. Si el agua llegó a los cables o al equipo, aléjate y elige el aviso eléctrico.')
 ],{holdOperation:true,ownerRecheckQuestion:d.ctAfter==='warning'?'ctAfterWarning':'ctSafety'});
 if(!d.ctFocus)return ask('ctFocus');
 if(d.ctFocus==='flow')return delegate('EQ-FLOW',answers,{eqSafety:d.eqSafety??'dry'});
 if(d.ctFocus==='heating')return delegate('HEAT-NO',answers,{htSafety:d.htSafety??'safe'});
 if(d.ctFocus==='normal')return finding('control-normal','No current control fault is confirmed','No se confirma un fallo actual del mando','Your current observation shows normal operation.','Ahora observas un uso normal.',[step('control-next','Watch the next normal use','Observa el próximo uso normal','If the problem returns, record the time, exact message, and equipment affected. Update this issue rather than replacing parts based on the selected heading.','Si vuelve, anota hora, mensaje y equipo afectado. Actualiza este caso en vez de cambiar piezas por el título elegido.')],{status:'more'});
 if(!d.ctType)return ask('ctType');
 if(d.ctType==='unknown'||d.ctType==='switch'&&d.ctFocus!=='lights'||d.ctType==='timer'&&['app','mode'].includes(d.ctFocus))return finding('control-identify','Find which control manages the equipment','Busca qué mando gestiona el equipo','Check which control is linked to the feature you want.','Comprueba qué mando controla la función que quieres usar.',[manual,displayMatch],{holdOperation:true,ownerRecheckQuestion:'ctType'});
 if(!d.ctChange)return ask('ctChange');
 if(d.ctChange==='service'){
  if(!d.ctWork)return ask('ctWork');
  if(d.ctWork!=='done')return localMode({...d,ctMode:'service'});
 }
 if(d.ctType==='automation'){
  if(!d.ctLocal)return ask('ctLocal');
  if(['blank','stuck'].includes(d.ctLocal))return controlService('control-local-review','Get your pool controls checked.','Haz revisar los controles de la piscina.','The local control is not responding normally. An app reconnection alone may not fix that.','El mando local no responde con normalidad. Reconectar la app puede no resolverlo.');
  if(d.ctLocal==='notChecked')return finding('control-local-check','Check the local display before changing settings','Comprueba la pantalla local antes de cambiar ajustes','Use the equipment panel to see if the problem is only in the app.','Usa el panel del equipo para saber si el problema es solo de la app.',[manual,step('control-local','Read the local display','Lee la pantalla del equipo','Record the mode and exact message from the local display. Update this issue with what you saw.','Anota el modo y el mensaje exacto de la pantalla del equipo. Actualiza el caso con lo que viste.',['control-connection'])],{ownerRecheckQuestion:'ctLocal'});
  if(!d.ctMode)return ask('ctMode');
  const mode=localMode(d);if(mode)return mode;
  if(d.ctMode==='alert'){
   if(!d.ctAlert)return ask('ctAlert');
   if(d.ctAlert==='flow')return delegate('EQ-FLOW',answers,{eqSafety:d.eqSafety??'dry'});
   if(d.ctAlert==='heating')return delegate('HEAT-ALERT',answers,{htSafety:d.htSafety??'safe',htFocus:d.htFocus??'alert'});
   return controlService('control-message-review','Review the exact equipment message','Revisa el mensaje exacto del equipo','A communication warning or unknown code does not identify the failed part.','Un aviso de comunicación o código desconocido no identifica la pieza averiada.');
  }
 }
 if(d.ctFocus==='lights')return lightAssessment(d,ask);
 const after=controlAfter(d);
 if(after)return after;
 if(d.ctFocus==='app'){
  if(!d.ctAccount)return ask('ctAccount');
  if(d.ctAccount!=='correct')return finding('control-account','Check the selected pool and access','Comprueba la piscina elegida y el acceso','The app may be showing a different pool or account.','La app puede mostrar otra piscina u otra cuenta.',[checklist('control-account','Choose your existing pool','Elige tu piscina guardada',[
   ['Check the pool and device names in the official app. Switch to the account that already has this pool.','Comprueba los nombres de piscina y equipo en la app oficial. Cambia a la cuenta que ya tiene esta piscina.'],
   ['If the app says you lack permission, ask the account owner to grant access. Keep the existing pool setup.','Si la app dice que no tienes permiso, pide al titular de la cuenta que te dé acceso. Conserva la piscina guardada.'],
   ['Check that the expected equipment appears and select Report what changed.','Comprueba que aparezca el equipo correcto y pulsa Indica qué cambió.']
  ],['control-connection'])],{status:'more',ownerRecheckQuestion:'ctAccount'});
  if(!d.ctNetwork)return ask('ctNetwork');
  return finding('control-network','Review the app connection separately','Revisa por separado la conexión de la app','The local panel responded. Let it keep running the usual schedule while you check the app.','El panel local funciona. Deja que siga con el horario habitual mientras revisas la app.',[
   checklist('control-connect','Check where the link dropped','Revisa dónde se perdió la conexión',[
    ...networkChecks[d.ctNetwork],
    ['Keep the router security and saved pool settings in place.','Conserva la seguridad del router y los ajustes de la piscina.'],
   ],['control-connection']),
   step('control-check-app','Compare the app with the local equipment','Compara la app con el equipo local','Once connected, check the pool name, current state and next schedule against the local panel. Select Report what changed to record the result.','Tras conectar, compara el nombre de la piscina, el estado y el próximo horario con el panel. Pulsa Indica qué cambió para anotar el resultado.')
  ],{status:'more',...recheck});
 }
 if(d.ctFocus==='schedule'){
  if(!d.ctClock)return ask('ctClock');
  if(d.ctClock!=='correct')return finding('control-clock','Review the clock that runs the schedule','Revisa el reloj que gestiona el horario','The controlling day or time is wrong or not yet confirmed.','El día u hora del mando es incorrecto o no se confirma.',[
   step('control-clock','Check the controller’s day and time','Comprueba día y hora del controlador','Compare its clock with local time, including AM/PM and time zone if used. Follow its owner manual to correct a wrong clock. Do not open a timer box or move exposed electrical parts.','Compara su reloj con la hora local, también AM/PM y zona horaria si se usan. Corrige un reloj erróneo según el manual. No abras el temporizador ni muevas piezas eléctricas expuestas.',['control-schedule']),
   step('control-next-run','Recheck the saved schedule','Revisa el horario guardado','Confirm the correct equipment, enabled days, and start/stop times. Watch its next normal run once safe. A power cut does not prove the timer or controller needs replacement.','Confirma equipo, días activados y horas de inicio y parada. Observa el próximo ciclo normal cuando sea seguro. Un corte de luz no demuestra que haga falta cambiar el mando.')
  ],{status:'more',ownerRecheckQuestion:'ctClock',needsControlRun:answers.primaryQuestionsFirst===true});
  if(!d.ctSchedule)return ask('ctSchedule');
  const correct=d.ctSchedule==='correct';
  return finding(correct?'control-schedule-review':'control-schedule-setting',correct?'Check why the enabled schedule did not run':'Review the saved schedule',correct?'Revisa por qué no funcionó el horario activo':'Revisa el horario guardado',
   correct?'The clock and schedule look correct, so a simple timing error is not confirmed.':'A disabled schedule, overlap, or missing detail may explain the timing.',correct?'El reloj y horario parecen correctos; no se confirma un simple error de hora.':'Un horario desactivado, coincidencias o datos sin confirmar pueden explicar el momento.',[
    scheduleCheck,
    step('control-observe','Check the next normal run','Observa el próximo ciclo normal','Keep any heater cooling time and freeze protection required by the manual. If the pump runs without water or equipment acts unexpectedly, stop normal testing and use the equipment-specific checks.','Mantén el tiempo de enfriamiento del calentador y protección contra heladas del manual. Si la bomba funciona sin agua o el equipo actúa de forma inesperada, deja las pruebas y usa su revisión específica.')
   ],{status:correct?'stop':'more',...recheck,needsControlRun:answers.primaryQuestionsFirst===true});
 }
 if(!d.ctTarget)return ask('ctTarget');
 if(d.ctTarget==='heat')return delegate('HEAT-MODE',answers,{htSafety:d.htSafety??'safe',htFocus:d.htFocus??'mode'});
 if(d.ctTarget==='pump')return delegate('EQ-FLOW',answers,{eqSafety:d.eqSafety??'dry'});
 if(d.ctTarget==='unknown')return finding('control-label-review','Match the control to the actual equipment','Relaciona el mando con el equipo real','Find the label and check which device it is meant to run.','Busca la etiqueta y comprueba qué equipo debe controlar.',[manual,displayMatch],{holdOperation:true,ownerRecheckQuestion:'ctTarget'});
 if(!d.ctSelection)return ask('ctSelection');
 if(d.ctSelection==='label')return finding('control-label-mismatch','The label and the equipment do not match','La etiqueta no coincide con el equipo',
  'The intended equipment responds. Its name on the screen may be wrong.','El equipo elegido funciona. Su nombre en la pantalla puede estar mal.',[displayMatch,
   step('control-label-record','Record the label and what ran','Anota la etiqueta y qué equipo funcionó',
    'Compare the label with the pool setup. Change only a user-editable name if your guide shows how. If you cannot match it, ask the installer to check which device belongs to that label.',
    'Compara la etiqueta con la instalación. Cambia solo un nombre editable por el usuario si el manual explica cómo. Si no puedes relacionar el nombre con el equipo, pide al instalador que lo revise.',['control-modes'])],{status:'more',...recheck});
 if(d.ctSelection==='actuator')return finding('control-valve-response','The valve did not move for the selected mode','La válvula no se movió con el modo elegido',
  'The mode is correct on the screen, but the part that moves the valve did not respond.','La pantalla muestra el modo correcto, pero no respondió la pieza que mueve la válvula.',[displayMatch,
   step('control-valve-record','Leave the valve in place','Deja la válvula en su sitio',
    'Stop sending mode changes. Save the mode and which valve stayed still. Ask the installer to check its setup and control. Do not force the valve or open its cover.',
    'Deja de enviar cambios de modo. Anota el modo y qué válvula no se movió. Pide al instalador que revise su ajuste y mando. No fuerces la válvula ni abras su tapa.',['control-modes','pool-spa-water-path'])],{holdOperation:true,...recheck});
 return finding('control-selection','Check the selected feature and pool','Comprueba la función y piscina elegidas','A wrong label or selection is different from a confirmed failed valve or relay.','Una etiqueta o selección equivocada es distinta de una válvula o relé averiado.',[
  displayMatch,
  checklist('control-selection','Compare the feature on both controls','Compara la función en ambos mandos',[
   ['Check the pool, mode and feature on the app and the panel. Look for a timer or manual override for that feature.','Revisa la piscina, el modo y la función en la app y el panel. Busca un temporizador o mando manual de esa función.'],
   d.ctSelection==='wrong'
    ?['Choose the intended feature with a normal control only when the guide shows what it runs. Watch that it starts and stops as expected.','Elige la función con un mando habitual solo si la guía indica qué activa. Mira si arranca y se detiene como esperas.']
    :['If the wrong equipment responds, stop sending commands. Record both labels and which device ran. If the correct setting still runs the wrong device, have the installer check the control or valve.','Si responde otro equipo, deja de enviar órdenes. Anota ambas etiquetas y qué equipo se activó. Si el ajuste correcto sigue activando otro equipo, pide al instalador que revise el mando o la válvula.'],
   ['Leave Fill, Drain, service settings and valve overrides alone. Select Report what changed to record the result.','No uses Llenar, Vaciar, ajustes de servicio ni mandos que fuercen válvulas. Pulsa Indica qué cambió para anotar el resultado.'],
  ],['control-modes']),
 ],recheck);
}
function lightAssessment(d,ask){
 if(!d.ctLightKind)return ask('ctLightKind');
 if(d.ctLightKind==='unknown')return finding('light-identify','Identify the lights before changing settings','Identifica las luces antes de cambiar ajustes','Find the light and controller models in your records or on outside labels.','Busca los modelos de la luz y el mando en tus documentos o en etiquetas exteriores.',[manual,displayMatch],{holdOperation:true,ownerRecheckQuestion:'ctLightKind'});
 if(d.ctLightKind==='underwater'){
  if(!d.ctLightWater)return ask('ctLightWater');
  if(d.ctLightWater!=='covered')return finding('light-water-level','Leave underwater lights off','Deja apagadas las luces sumergidas','The required water coverage is low or unconfirmed.','La cobertura de agua necesaria es baja o no se confirma.',[step('light-water','Confirm safe water coverage first','Confirma primero que el agua cubre la luz con seguridad','Do not turn on an exposed underwater light to test it. Follow the exact light manual and review why the pool level is low. Do not lower or drain the pool for a lighting repair.','No enciendas una luz sumergida expuesta para probarla. Sigue su manual y revisa por qué el nivel está bajo. No bajes ni vacíes la piscina para reparar luces.',['light-controls'])],{holdOperation:true,ownerRecheckQuestion:'ctLightWater'});
 }
 if(!d.ctLightState)return ask('ctLightState');
 if(d.ctLightState==='normal')return finding('light-normal','No current light fault is confirmed','No se confirma un fallo actual de luces','The lights now follow the selected setting.','Ahora siguen el ajuste elegido.',[step('light-next','Check the next normal light setting','Comprueba el próximo ajuste normal','If it returns, save the exact effect, model, and affected lights. Do not replace a fixture based only on its color.','Si vuelve, guarda efecto exacto, modelo y luces afectadas. No cambies una luz solo por su color.')],{status:'more'});
 if(d.ctLightState==='off')return finding('light-off-setting','Review the normal light setting','Revisa el ajuste normal de luces','An OFF setting does not prove a failed light.','Un ajuste OFF no demuestra una luz averiada.',[
  checklist('light-control','Check the known switch or light group','Comprueba el interruptor o grupo conocido',[
   ['Check the normal switch, light group and schedule in the guide. Make sure you picked the intended pool or spa.','Revisa el interruptor normal, el grupo y el horario en la guía. Comprueba que elegiste la piscina o spa correctos.'],
   ['From the deck, check which lights come on during normal use. Keep everyone out of the pool while checking the lights.','Desde el borde, mira qué luces se encienden durante el uso normal. Mantén a todos fuera de la piscina mientras las revisas.'],
   ['Select Report what changed. Choose any unexpected dark light or flicker. If a breaker trips or you see damage, leave the lights off and report the electrical warning.','Pulsa Indica qué cambió. Elige si una luz sigue apagada o parpadea. Si salta un interruptor o ves daños, deja apagadas las luces e indica el aviso eléctrico.']
  ],['light-controls'])
 ],{status:'more',ownerRecheckQuestion:'ctLightState'});
 if(['colors','colorsAll'].includes(d.ctLightState)){
  if(!d.ctLightSupport)return ask('ctLightSupport');
  return finding('light-color-controls','Check the supported color settings','Comprueba los ajustes de color compatibles','A selected light show or incompatible controls can explain different colors. This does not prove a failed light.','Un efecto elegido o mandos incompatibles pueden explicar colores distintos. No demuestra una luz averiada.',[
   checklist('light-colors','Match the light group and color mode','Comprueba el grupo y modo de color',[
    d.ctLightState==='colorsAll'?['Check the group’s selected color or show first.','Comprueba primero el color o efecto elegido para el grupo.']:['Note which lights are out of step and which follow the group.','Anota qué luces van por separado y cuáles siguen al grupo.'],
    ['Check which lights are in the group and whether the model is set to a fixed color or a show.','Comprueba qué luces están en el grupo y si el modelo está en color fijo o en un efecto.'],
    d.ctLightSupport==='known'
     ?['Select a fixed color or a show the guide lists for your light and controller. Watch whether all lights in the group follow it. Do not use a generic on/off count.','Elige un color fijo o un efecto de la guía de tu luz y mando. Mira si lo siguen todas las luces del grupo. No uses una cuenta genérica de encendidos.']
     :['Compare the model numbers with the guide’s list of compatible controls. Use only the color modes the light and controller both support.','Compara los modelos con la lista de mandos compatibles de la guía. Usa solo los modos de color que admiten tanto la luz como el mando.'],
    ['Leave dimmers and wiring alone. Select Report what changed to record which lights worked, stayed dark or flickered.','No toques reguladores ni cables. Pulsa Indica qué cambió para anotar qué luces funcionaron, quedaron apagadas o parpadearon.']
   ],['light-controls'])
  ],{status:d.ctLightSupport==='known'?'more':'stop',ownerRecheckQuestion:d.ctLightSupport==='known'?'ctLightState':'ctLightSupport'});
 }
 return finding('light-service',d.ctLightState.startsWith('flicker')?'Have the unexpected flicker checked':'Have the light that stays dark checked',d.ctLightState.startsWith('flicker')?'Pide revisar el parpadeo inesperado':'Pide revisar la luz que sigue apagada',
  'A dark or flickering light does not identify a failed bulb, transformer, cable, or controller.','Una luz apagada o que parpadea no identifica una bombilla, transformador, cable o mando averiado.',[
   noResets,step('light-service','Use a qualified lighting repair','Pide una reparación de luces cualificada','Give a licensed electrician qualified for pool lighting the model and which lights are affected. Do not remove the fixture, open a junction box, test wiring, or drain the pool. Low voltage does not make a pool light safe to repair yourself.','Da a un electricista autorizado y cualificado para luces de piscina el modelo y las luces afectadas. No quites la luz, abras cajas, pruebes cables ni vacíes la piscina. La baja tensión no permite repararla sin formación.',['light-controls'])
  ],{safety:true,confirmation:tr('The lighting fault has been checked and corrected, and the lights and pool area are cleared for use.','Se revisó y corrigió el fallo de luces y se autorizó usar las luces y la zona de piscina.')});
}
