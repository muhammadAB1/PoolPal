// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
const step=(key,en,es,body,infoCards)=>({key,title:tr(en,es),body,...(infoCards?{infoCards}:{})});

const poolWaterLevel=tr(
  'From the deck, look at the skimmer, the rectangular opening that catches leaves. If the water is low, add water up to your pool’s normal level, usually about halfway up the opening. Follow any water level mark on the skimmer.',
  'Desde el borde, mira el skimmer, la abertura rectangular que recoge hojas. Si el nivel está bajo, añade agua hasta el nivel habitual de tu piscina, que suele estar a mitad de la abertura. Respeta la marca de nivel del skimmer si la hay.');

const skimmerWaterPath=tr(
  'With the pump and its timer off, check that the small flap in the skimmer swings freely. Empty the skimmer basket from the dry deck, then put the basket and cover back. Keep your hands out of the pipes.',
  'Con la bomba y el temporizador apagados, comprueba que la pequeña compuerta del skimmer se mueva libremente. Vacía el cesto desde el borde seco y vuelve a poner el cesto y la tapa. No metas las manos en las tuberías.');

const pumpBasketCheck=tr(
  'Cut power at the breaker and turn off any controls that can start the pump. If it ran dry or got hot, let it cool before touching the lid. Follow your pump and filter manuals to let all pressure out. Open the pump lid only after a working gauge reads 0 psi. If you cannot do these checks safely, keep the pump off and call a pool technician. Leave the filter lid and clamp closed. Empty the pump basket. Keep your hands out of the pump opening behind it. Make sure the rubber seal under the pump lid is clean and sits flat. Use only the lubricant your manual calls for.',
  'Corta la corriente en el cuadro eléctrico y apaga los mandos que puedan arrancar la bomba. Si funcionó en seco o se calentó, deja que se enfríe antes de tocar la tapa. Sigue los manuales de la bomba y del filtro para liberar toda la presión. Abre la tapa de la bomba solo cuando el manómetro funcione bien y marque 0 psi. Si no puedes hacer estas comprobaciones con seguridad, deja apagada la bomba y llama a un técnico de piscinas. Deja cerradas la tapa y la abrazadera del filtro. Vacía el cesto de la bomba. No metas las manos en la abertura detrás del cesto. Comprueba que la junta de goma bajo la tapa esté limpia y quede plana. Usa solo el lubricante indicado en el manual.');

export const pumpAirClues=tr(
  'A large air pocket under the clear lid or bubbles that keep coming from the jets can mean air is getting in before the pump. Use what you already saw or look from a dry spot if the pump is running safely. A few bubbles at startup can be normal.',
  'Una bolsa grande de aire bajo la tapa transparente o burbujas que salen sin parar por las boquillas pueden indicar que entra aire antes de la bomba. Usa lo que ya viste o mira desde un lugar seco si la bomba funciona con seguridad. Unas pocas burbujas al arrancar pueden ser normales.');

const suctionAirNext=tr(
  'First check the water level, skimmer flap, baskets, and lid seal. Look for a drip at the drain plug after shutdown. Check its seal yourself only if your pump guide lists this as owner care and shows how to cut power and release all pressure. If air keeps coming in or flow stops after these checks, leave the pump off and ask a pool technician to check the inlet valves and pipe joints.',
  'Revisa primero el nivel de agua, la compuerta del skimmer, los cestos y la junta de la tapa. Mira si gotea el tapón de vaciado al apagar la bomba. Revisa su junta solo si el manual indica cómo hacerlo, cortar la corriente y liberar toda la presión. Si sigue entrando aire o se corta el caudal tras estas revisiones, deja la bomba apagada y pide a un técnico que revise las válvulas de entrada y las uniones.');

export const pumpFlowStop=step('pump-prime-stop','Turn off the pump if water stops flowing','Apaga la bomba si el agua deja de circular',tr(
  'A pump can overheat if it runs without water. Turn it off from a dry control you can reach safely. If you cannot reach it, stay clear and get help. Leave the pump off and keep the pump and filter lids closed until you make the safety checks below.',
  'Una bomba puede calentarse demasiado si funciona sin agua. Apágala desde un mando seco y accesible. Si no puedes llegar con seguridad, aléjate y pide ayuda. Deja la bomba apagada y las tapas de la bomba y del filtro cerradas hasta hacer las comprobaciones de seguridad de abajo.'),['pump-prime']);

export const pumpSkimmerStep=step('pump-water-level','Check the water level and skimmer','Revisa el nivel del agua y el skimmer',
  tr(poolWaterLevel.en+' '+skimmerWaterPath.en,poolWaterLevel['es-ES']+' '+skimmerWaterPath['es-ES']),['normal-water-level']);

export const pumpBasketStep=step('pump-basket-seal','Check the pump basket and lid seal','Revisa el cesto de la bomba y la junta de la tapa',
  pumpBasketCheck,['which-basket']);

export const pumpBasketIfNeeded={...pumpBasketStep,body:tr(
  'After the skimmer check, look through the clear pump lid from dry ground. Check the basket and seal if you see debris, saw the chamber lose water, or already know flow is still weak. If flow returned and the basket stayed full and looks clear, leave the lid closed. Otherwise, use these safety checks before opening it. '+pumpBasketCheck.en,
  'Tras revisar el skimmer, mira por la tapa transparente de la bomba desde suelo seco. Revisa el cesto y la junta si ves residuos, viste bajar el agua del depósito o ya sabes que sigue el caudal débil. Si volvió el caudal y el cesto sigue lleno de agua y se ve limpio, deja cerrada la tapa. Si necesitas abrirla, haz primero estas comprobaciones de seguridad. '+pumpBasketCheck['es-ES'])};

export const pumpPrimeStep=step('pump-prime-restart','Prime the pump and check the flow','Ceba la bomba y comprueba el caudal',tr(
  'Priming means filling the pump chamber with water. Follow your pump manual to fill it and restart. If you need to open the pump lid, use the safety checks above first. Put the basket and lid back in place. Use the valve positions shown in your manual. Stand to the side of the filter during startup. Check for steady flow from the jets. Turn the pump off if flow fails to return within the time given in the manual, stops again, or you see a leak or hear a new noise.',
  'Cebar significa llenar de agua el depósito de la bomba. Sigue el manual para llenarlo y volver a arrancar. Si necesitas abrir la tapa de la bomba, haz primero las comprobaciones de seguridad de arriba. Vuelve a colocar el cesto y la tapa. Usa las posiciones de las válvulas que indica el manual. Ponte a un lado del filtro durante el arranque. Comprueba que el agua salga de forma continua por las boquillas. Apaga la bomba si el caudal no vuelve en el plazo del manual, vuelve a cortarse, ves una fuga u oyes un ruido nuevo.'));

const pumpFlowClueIntro=tr(
  'Use what you noticed on the last normal run. If the jets stop, the gauge seems faulty, or pressure goes past the safe limit in the manual, leave the pump off.',
  'Usa lo que viste en el último ciclo normal. Si se cortan los chorros, el manómetro parece fallar o la presión supera el límite seguro del manual, deja la bomba apagada.');

export const pumpFlowClues=step('pump-flow-clues','If the flow drops again, use these clues','Si vuelve a bajar el caudal, fíjate en estas pistas',{
  ...pumpFlowClueIntro,
  intro:pumpFlowClueIntro,
  bullets:[
    {label:tr('Bubbles keep coming from the jets, or the pump chamber loses water.','Siguen saliendo burbujas o baja el agua dentro de la bomba.'),
     text:suctionAirNext},
    {label:tr('The jets are weak and filter pressure is higher than usual.','Los chorros pierden fuerza y la presión del filtro es más alta de lo habitual.'),
     text:tr('Compare with the clean filter reading at the same pump speed and in the same pool or spa mode. Use your filter manual to decide if it is time to clean or backwash. A partly closed return valve or a blocked pipe back to the pool can also raise pressure.',
      'Compara con la lectura del filtro limpio a la misma velocidad y en el mismo modo de piscina o spa. Usa el manual del filtro para saber si toca limpiarlo o hacer un lavado a contracorriente. Una válvula de retorno medio cerrada o una tubería tapada de vuelta a la piscina también pueden subir la presión.')},
    {label:tr('The jets are weak, pressure is lower than usual, and both baskets are clean.','Los chorros pierden fuerza, la presión es más baja de lo habitual y los dos cestos están limpios.'),
     text:tr('Compare at the same pump speed and check whether the marked inlet valves match their normal positions. Leave unknown valves in place. If the jets stay weak after these checks, a pool technician can check the inlet pipe and impeller. The impeller is the part inside the pump that moves water.',
      'Compara a la misma velocidad de la bomba y comprueba si las válvulas de entrada marcadas están en su posición normal. Deja las válvulas desconocidas como están. Si el caudal sigue débil, un técnico puede revisar la tubería de entrada y el impulsor. El impulsor es la pieza que mueve el agua dentro de la bomba.')},
  ],
},['filter-reading']);

export const pumpFlowVerification=tr(
  'Check the jets again later in the same normal pump cycle. If the flow gets weaker, use Update observations to note when it drops, whether bubbles keep coming, and what the filter gauge reads. If the flow stops, turn the pump off from a dry, safe control.',
  'Vuelve a revisar los chorros más tarde en el mismo ciclo normal. Si pierden fuerza, pulsa Actualizar observaciones y anota cuándo bajó el caudal, si siguen saliendo burbujas y qué marca el manómetro. Si se corta el caudal, apaga la bomba desde un mando seco y seguro.');

export const showsPumpFlowReview=assessment=>!assessment?.safety&&assessment?.plan?.some(item=>item.key===pumpFlowClues.key);
