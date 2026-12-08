// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Product-label review only. No automatic overdose diagnosis or correction dose.
const tr=(en,es)=>({en,'es-ES':es});
export const productDoseQuestions={
 productDose:{label:tr('Did the amount match the label for your pool size?','¿La cantidad coincide con la etiqueta para el tamaño de tu piscina?'),tip:tr('Check the exact product, its strength, the amount added, and your pool volume. A cloudy patch alone does not prove too much was added.','Comprueba el producto exacto, su concentración, la cantidad añadida y el volumen de la piscina. Una nube turbia por sí sola no demuestra que se haya añadido demasiado.'),options:{
  checked:tr('Yes, I checked the exact label and amount','Sí: comprobé la etiqueta exacta y la cantidad'),
  extra:tr('I may have added more than the label allows','Puede que haya añadido más de lo indicado'),
  unknown:tr('I cannot confirm the product, amount, or pool size','No puedo confirmar el producto, la cantidad o el tamaño de la piscina'),
 }},
 productDoseInstructions:{label:tr('Do you have steps for the exact product and amount added?','¿Tienes pasos para el producto y la cantidad exactos?'),tip:tr('Check the product name, strength and amount, the time you added it, and the pool volume. Use directions that cover what you added.','Comprueba el nombre del producto, su concentración, la cantidad, la hora y el volumen de la piscina. Usa indicaciones que cubran lo que añadiste.'),options:{
  given:tr('Yes. The label or maker’s instructions cover this amount.','Sí. La etiqueta o las instrucciones del fabricante cubren esta cantidad.'),
  unknown:tr('I need to identify the product, check the amount, or find the right steps.','Necesito identificar el producto, comprobar la cantidad o encontrar los pasos adecuados.'),
 }},
 productDoseReview:{label:tr('Have you finished the product steps and the full wait?','¿Terminaste los pasos del producto y toda la espera?'),options:{
  complete:tr('Yes. I finished the steps and waited the full time.','Sí. Terminé los pasos y esperé todo el tiempo requerido.'),
  pending:tr('Not yet. I still have steps to finish or time left to wait.','Todavía no. Me quedan pasos o tiempo de espera.'),
  unsure:tr('I’m not sure. I need help checking what to do.','No estoy seguro. Necesito ayuda para saber qué hacer.'),
 }},
};
export function hasProductDoseContext(id,{clue,details:d={}}){
 if(['extra','unknown'].includes(d.productDose)||d.products==='dose')return true;
 if(clue==='afterAlgae'||d.sample==='afterAlgae'||d.milkyChange==='algae'||d.greenTiming==='treated')return d.products==='dose';
 if(clue==='granules'||d.sample==='granules'||d.products==='granules'||d.residueForm==='granules')return d.residueProduct==='known'&&!!d.residueLabel;
 return ['local','particles','separate','dose'].includes(d.products)
  ||['product'].includes(d.milkyChange)||d.whiteSource==='product'
  ||d.sample==='granules'||d.residueProduct==='known'
  ||id==='PT-009'&&['local','particles','granules'].includes(clue);
}
export function needsDoseReactionCheck(id,answers){
 return hasProductDoseContext(id,answers)&&['extra','unknown'].includes(answers.details?.productDose);
}
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(cards?{infoCards:cards}:{})}});
export function productDoseCheck(id,answers,{chlorine=false}={}){
 if(!hasProductDoseContext(id,answers))return null;
 const d=answers.details??{};
 if(!Object.hasOwn(productDoseQuestions.productDose.options,d.productDose))return {status:'stop',question:'productDose'};
 if(d.productDose==='checked'&&d.products!=='dose')return null;
 // Preserve prior completion answers when opening a saved case.
 const review=d.productDoseReview;
 const instructions=chlorine?d.chemDoseInstructions:d.productDoseInstructions;
 const existingReview=!instructions&&Object.hasOwn(productDoseQuestions.productDoseReview.options,review);
 if(!instructions&&!existingReview)return {status:'stop',question:chlorine?'chemDoseInstructions':'productDoseInstructions'};
 if(instructions==='given'&&!Object.hasOwn(productDoseQuestions.productDoseReview.options,review))return {status:'stop',question:'productDoseReview'};
 const complete=(instructions==='given'||existingReview)&&review==='complete';
 if(chlorine&&(complete||d.productDose==='extra'&&instructions==='label'))return null;
 const pending=instructions==='given'&&review==='pending';
 const gettingHelp=!complete&&!pending;
 const reason=complete
  ?tr('You finished the product-specific steps and the full wait. Check the water as directed for that product before returning to normal use.','Terminaste los pasos específicos y toda la espera. Comprueba el agua según las indicaciones del producto antes de volver al uso normal.')
  :tr('The product and amount need a label-specific review. Water color cannot confirm an overdose or tell us how to correct it.','El producto y la cantidad necesitan una revisión de su etiqueta. El color no confirma una sobredosis ni indica cómo corregirla.');
 return {status:'stop',assessment:{id:'product-dose-review',title:complete?tr('Check the water after the product steps','Comprueba el agua tras completar los pasos del producto'):tr('Check a possible extra product dose','Comprueba una posible dosis de más'),reason,status:'stop',requiresChecklist:true,requiresRestorationReview:!complete,productDoseReview:true,doseRevision:3,
  ...(complete?{}:{doseReviewQuestion:instructions==='given'?'productDoseReview':chlorine?'chemDoseInstructions':'productDoseInstructions'}),editable:true,alternatives:[],plan:[
  step('dose-pause','Pause more chemicals and keep everyone out','Pausa más productos e impide el baño',
   'Do not add more product or another chemical to cancel it out. Keep the containers and labels. Do not drain the pool as a shortcut.','No añadas más producto ni otro químico para anularlo. Guarda los envases y las etiquetas. No vacíes la piscina como atajo.',['product-dose']),
  ...(!complete?[gettingHelp
   ?step('dose-review','Check the exact product and amount','Comprueba el producto y la cantidad exactos',
     'Write down the product name, strength, amount and unit, time added, and pool size. Check the label for steps that cover that amount. If the label does not cover it, contact the product maker with those details. Update the product steps when you know what applies.','Anota el nombre, la concentración, la cantidad y la unidad, la hora y el volumen de la piscina. Busca en la etiqueta pasos para esa cantidad. Si la etiqueta no la cubre, consulta al fabricante con esos datos. Actualiza los pasos del producto cuando sepas cuáles se aplican.',['product-dose','water-label-ingredients'])
   :step('dose-review','Finish the steps and the remaining wait','Termina los pasos y la espera pendiente',
     'Follow the directions for this product and amount. Wait the full time they specify. Update the product steps after the wait, then save a fresh test.','Sigue las indicaciones para este producto y esta cantidad. Respeta todo el tiempo que indican. Cuando termine la espera, actualiza los pasos del producto y guarda un análisis reciente.',['product-dose'])]:[]),
  step('dose-test','Test only when the instructions allow it','Analiza solo cuando lo permitan las instrucciones',
   'Use a test that can measure the expected chemical level. Very high chlorine can make some tests read falsely low or zero. Do not add more chlorine based on that result alone. Save fresh readings in Weekly Test after cleanup and mixing. Include any extra tests the product maker requires.',
   'Usa una prueba que pueda medir el nivel esperado. Un cloro muy alto puede hacer que algunas pruebas indiquen un valor bajo o cero falso. No añadas más cloro solo por ese resultado. Guarda análisis recientes en Análisis semanal tras limpiar y mezclar. Incluye las pruebas adicionales que pida el fabricante.',['water-tests']),
  step('verify','Check your progress','Comprueba tu progreso',
   'Check whether the original problem is gone. Use Verification to save your progress. Check Swim Status and the product’s swimming limits separately before swimming.',
   'Comprueba si desapareció el problema. Usa Verificación para guardar tu progreso. Revisa por separado el estado de baño y los límites de baño del producto antes de nadar.'),
 ]}};
}
