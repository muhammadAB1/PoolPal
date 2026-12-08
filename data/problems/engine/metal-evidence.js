// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {surfaceQuestions} from './surface-buildup.js';
const tr=(en,es)=>({en,'es-ES':es});
export const metalNames={
 copper:tr('Copper','Cobre'),iron:tr('Iron','Hierro'),manganese:tr('Manganese','Manganeso'),
 'copper-iron':tr('Copper and iron','Cobre y hierro'),
 'copper-manganese':tr('Copper and manganese','Cobre y manganeso'),
 'iron-manganese':tr('Iron and manganese','Hierro y manganeso'),
 'copper-iron-manganese':tr('Copper, iron, and manganese','Cobre, hierro y manganeso'),
};
export const metalQuestions={
 metalCombination:{label:tr('Which metals does the report name?','¿Qué metales indica el informe?'),tip:tr('Use the metal names and levels on the report. Color alone cannot identify them.','Usa los nombres y niveles del informe. El color por sí solo no los identifica.'),options:{...Object.fromEntries(Object.entries(metalNames).filter(([k])=>k.includes('-'))),unknown:tr('The report does not name all the metals','El informe no indica todos los metales')}},
 metalStainTest:{label:tr('Has a pool stain test identified these surface marks?','¿Una prueba de manchas ha identificado estas marcas?'),tip:tr('Choose a kit labeled for your pool finish. Use it as directed on a small accessible spot. A metal test of the water alone does not identify the stain.','Elige un kit indicado para el acabado de tu piscina. Úsalo según sus instrucciones en una zona pequeña y accesible. Una prueba de metales del agua por sí sola no identifica la mancha.'),options:{matched:tr('Yes, the stain result matches the metals identified in the water','Sí: la prueba de la mancha coincide con los metales del agua'),other:tr('The result points to a different cause','El resultado apunta a otra causa'),unknown:tr('It has not been tested, or the result is unclear','No se ha analizado o el resultado no está claro')}},
 metalFinish:{...surfaceQuestions.surfaceFinish,label:tr('What finish is around the new stain?','¿Qué acabado hay alrededor de la mancha nueva?')},
};
export function reportedMetal(d){const key=d.metalIdentity??d.greenMetals??d.metals;return key==='multiple'?d.metalCombination:key;}
export function combinedMetalCheck(d){
 if((d.metalIdentity??d.greenMetals??d.metals)!=='multiple')return null;
 if(!Object.hasOwn(metalQuestions.metalCombination.options,d.metalCombination))return {status:'stop',question:'metalCombination'};
 if(d.metalCombination==='unknown')return {status:'stop',pendingMetal:true};
 return null;
}

const step=(key,en,es,a,b)=>({key,title:tr(en,es),body:tr(a,b)});
export function metalStainStep(finish,ready,key='flash-stain'){
 return ready?step(key,'Treat the confirmed stain safely','Trata la mancha confirmada con seguridad',
    'You selected '+metalQuestions.metalFinish.options[finish].en+'. Confirm the exact finish before choosing a stain remover. Use only a product labeled for the identified stain and that finish. Follow its chlorine, pH, dose, and waiting instructions. Do not use household acid, metal scrapers, or draining as a shortcut.',
    'Has elegido '+metalQuestions.metalFinish.options[finish]['es-ES']+'. Confirma el acabado exacto antes de elegir un quitamanchas. Usa solo un producto para la mancha identificada y ese acabado. Respeta su cloro, pH, dosis y espera. No uses ácido doméstico, raspadores metálicos ni el vaciado como atajo.'):
    step(key,'Identify the stain before treating it','Identifica la mancha antes de tratarla',
      'Check the exact finish on your pool records. If the stain kit lists that finish and you can reach the spot from the deck, follow the kit’s small-area test. Note the treatment sample that changes the mark. Then use Update observations. Leave cleaners, scrapers and household acids aside while the finish or result is unclear.',
      'Comprueba el acabado exacto en los documentos de la piscina. Si el kit indica ese acabado y alcanzas la marca desde el borde, sigue la prueba en una zona pequeña. Anota qué muestra del kit cambia la marca. Luego pulsa Actualizar observaciones. Evita limpiadores, raspadores y ácidos domésticos si no conoces el acabado o el resultado.');
}
