// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {filterCleaningPoint} from './filter-flow-guidance.js';
import {problemTestingText,waterLogLocation} from './app-feature-links.js';
import {ownerTreatmentCopies,legacyAlgaeBalance} from './owner-treatment-copy.js';
import {approvedTreatmentCopies} from './approved-treatment-copy.js';
import {mobileTreatmentEdit,waterFormatEdits,waterTreatmentCopies} from './mobile-treatment-edits.js';
const tr=(en,es)=>({en,'es-ES':es});

export const phPreparation={
  format:'ph-preparation',
  ...tr(
    'Test pH before adding chlorine. If it is above 7.5, add a pool pH decreaser; if below 7.0, add a pH increaser. If it is already 7.0–7.5, no adjustment is needed. Dose for your pool volume, let the product circulate for its stated mixing time, then retest. Add the pH product and chlorine separately, allowing the mixing interval required by their labels.',
    'Mide el pH antes de añadir cloro. Si supera 7,5, añade un reductor de pH; si está por debajo de 7,0, añade un aumentador. Si ya está entre 7,0 y 7,5, no hace falta ajustarlo. Dosifica según el volumen, deja circular durante el tiempo de mezcla indicado y vuelve a medir. Añade el producto de pH y el cloro por separado, respetando el intervalo de mezcla de sus etiquetas.'
  ),
  intro:tr('Test pH before adding chlorine.','Mide el pH antes de añadir cloro.'),
  bullets:[
    {label:tr('Above 7.5:','Más de 7,5:'),text:tr('Add a pool pH decreaser.','Añade un reductor de pH para piscinas.')},
    {label:tr('Below 7.0:','Menos de 7,0:'),text:tr('Add a pool pH increaser.','Añade un aumentador de pH para piscinas.')},
    {label:tr('7.0–7.5:','7,0–7,5:'),text:tr('No adjustment needed.','No hace falta ajustarlo.')},
    {label:tr('Dose, circulate, retest:','Dosifica, haz circular y mide:'),text:tr('Dose for your pool volume. Circulate for the product’s stated mixing time, then retest pH.','Dosifica según el volumen de tu piscina. Deja circular durante el tiempo de mezcla indicado y vuelve a medir el pH.')},
    {label:tr('Add chemicals separately:','Añade los productos por separado:'),text:tr('Allow the required mixing interval between the pH product and chlorine.','Respeta el intervalo de mezcla indicado entre el producto de pH y el cloro.')},
  ],
};

// Match the stored paragraphs while changing presentation only. Treatment
// progress and clinical protocol records do not need to be rewritten.
export const sewageChlorination={
  format:'sewage-chlorination',
  title:tr('Raise chlorine after the safety checks','Sube el cloro después de las comprobaciones'),
  ...tr(
    'With all sludge removed and the CYA, temperature, testing, and compatibility checks complete, bring free chlorine to 20 ppm using compatible unstabilized liquid pool chlorine. Calculate from measured free chlorine, pool gallons, and bottle strength. Do not use dichlor or trichlor: they add CYA. Run the pump to mix and confirm 20 ppm throughout the pool. Keep swimmers out.',
    'Con todo el lodo retirado y completas las comprobaciones de CYA, temperatura, análisis y compatibilidad, sube el cloro libre a 20 ppm con cloro líquido compatible sin estabilizante. Calcula según cloro medido, galones y concentración. No uses dicloro ni tricloro: añaden CYA. Haz circular y confirma 20 ppm en toda la piscina. No permitas el baño.'
  ),
  intro:tr('Keep everyone out. Remove all sludge and finish the water and equipment checks first.','Impide el baño. Retira todo el lodo y termina primero las comprobaciones del agua y del equipo.'),
  bullets:[
    {label:tr('Use liquid chlorine:','Usa cloro líquido:'),text:tr('Choose a compatible, unstabilized product. Do not use dichlor or trichlor; they add CYA.','Elige un producto compatible y sin estabilizante. No uses dicloro ni tricloro: añaden CYA.')},
    {label:tr('Calculate the dose:','Calcula la dosis:'),text:tr('Use your measured free chlorine, pool gallons, and bottle strength.','Usa el cloro libre medido, los galones de la piscina y la concentración del envase.')},
    {label:tr('Mix and test:','Mezcla y mide:'),text:tr('Run the pump. Use a high-range test to confirm 20 ppm at several pool locations.','Pon la bomba en marcha. Confirma 20 ppm en varios puntos con una prueba de rango alto.')},
  ],
};

export const sewageReopening={
  format:'sewage-reopening',
  ...tr(
    'After the full contact period and filter cleanup, allow chlorine to return to the pool profile and product’s normal swimming range. Retest free/total chlorine, pH, and CYA. Confirm no waste, clear visibility to the deepest floor, normal circulation, and the stopped sewage source. A clear appearance alone does not complete cleanup.',
    'Tras el periodo completo y la limpieza del filtro, deja que el cloro vuelva al intervalo normal de baño del perfil y del producto. Mide cloro libre/total, pH y CYA. Confirma que no hay residuos, se ve el fondo más profundo, el caudal es normal y se detuvo el origen. Que el agua parezca clara no completa la limpieza.'
  ),
  intro:tr('After the full disinfection time and filter cleanup:','Tras completar el tiempo de desinfección y la limpieza del filtro:'),
  bullets:[
    {label:tr('Wait for chlorine to fall:','Espera a que baje el cloro:'),text:tr('It must meet your pool profile’s normal range and the product’s swimming limits.','Debe cumplir el intervalo normal de tu perfil y los límites de baño del producto.')},
    {label:tr('Retest the water:','Vuelve a analizar el agua:'),text:tr('Check free chlorine, total chlorine, pH, and CYA.','Mide cloro libre, cloro total, pH y CYA.')},
    {label:tr('Check before swimming:','Comprueba antes del baño:'),text:tr('No waste, a clearly visible deepest floor, normal flow, and no further sewage entry. All cleanup and water checks must be complete.','No debe haber residuos ni nuevas entradas de aguas residuales. El fondo más profundo debe verse claramente y el caudal ser normal. Completa toda la limpieza y los controles del agua.')},
  ],
};

export const sewageDoseRequirement={
  format:'sewage-dose-requirement',
  ...tr('Finish the highlighted removal and water checks before adding chlorine.','Completa las comprobaciones destacadas de retirada y del agua antes de añadir cloro.'),
  legacy:tr('Complete the highlighted removal and testing checks before adding the high chlorine dose. The full treatment is shown below so you can prepare.','Completa las comprobaciones destacadas de retirada y análisis antes de añadir la dosis alta de cloro. El tratamiento completo aparece abajo para prepararlo.'),
};

export const stormWaterTest={
  format:'storm-water-test',
  title:tr('Test and balance your water','Analiza y equilibra el agua'),
  ...tr(
    'Use Weekly Test. Check free chlorine, total chlorine, and pH. Test stabilizer (CYA) if you use it or stabilized chlorine, or you’re unsure. Check salt for a saltwater pool. Raise low chlorine and correct pH if needed. Use each label’s dose for your pool size. Add products separately.',
    'Usa Análisis semanal. Mide cloro libre, cloro total y pH. Mide el estabilizante (CYA) si lo usas, usas cloro estabilizado o no estás seguro. Mide la sal si tu piscina es salina. Sube el cloro si está bajo y ajusta el pH si hace falta. Usa la dosis de cada etiqueta para el volumen de tu piscina. Añade los productos por separado.'
  ),
  legacy:tr(
    'Measure free chlorine, total chlorine and pH. Test CYA (the chlorine stabilizer) if you use stabilizer, dichlor, or trichlor, or do not know whether the water contains it. Check salt if your pool has a salt chlorinator. Use Weekly Test to review the results. If free chlorine is low, use a compatible pool chlorine product. If pH is out of range, use the appropriate pH product. Follow each label for your pool volume and apply adjustments separately.',
    'Mide cloro libre, cloro total y pH. Mide CYA (el estabilizante del cloro) si usas estabilizante, dicloro o tricloro, o si no sabes si el agua lo contiene. Mide la sal si tienes clorador salino. Revisa los resultados en Análisis semanal. Si el cloro libre está bajo, usa un producto de cloro compatible. Si el pH está fuera de rango, usa el producto de pH adecuado. Sigue la etiqueta según el volumen de tu piscina y aplica los ajustes por separado.'
  ),
  intro:tr('Use Weekly Test.','Usa Análisis semanal.'),
  bullets:[
    {label:tr('Test:','Mide:'),text:tr('Free chlorine, total chlorine, and pH.','Cloro libre, cloro total y pH.')},
    {label:tr('Stabilizer (CYA):','Estabilizante (CYA):'),text:tr('Test if you use it or stabilized chlorine, or you’re unsure.','Mídelo si lo usas, usas cloro estabilizado o no estás seguro.')},
    {label:tr('Saltwater pool:','Piscina salina:'),text:tr('Check salt too.','Mide también la sal.')},
    {label:tr('Adjust if needed:','Ajusta si hace falta:'),text:tr('Raise low chlorine and correct pH. Use each label’s dose for your pool size. Add products separately.','Sube el cloro si está bajo y corrige el pH. Usa la dosis de cada etiqueta para el volumen de tu piscina. Añade los productos por separado.')},
  ],
};

export const stormFiltration={
  format:'storm-filtration',
  title:tr('Run the filter for 12–24 hours','Filtra durante 12–24 horas'),
  ...tr(
    'For rainwater or ordinary yard debris, keep the pump and filter on for 12–24 hours. Clean the filter at the cleaning point in its manual. If the jets weaken, compare pressure with the clean reading. If the water is still cloudy, keep cleaning.',
    'Para agua de lluvia o restos normales del jardín, deja la bomba y el filtro en marcha durante 12–24 horas. Limpia el filtro al llegar al punto de limpieza del manual. Si los chorros pierden fuerza, compara la presión con la lectura del filtro limpio. Si el agua sigue turbia, continúa la limpieza.'
  ),
  legacy:tr(
    'For ordinary rain or yard-debris cleanup, run filtration continuously for 12–24 hours. Check and clean the filter if pressure rises or flow drops. After that checkpoint and any longer product wait, retest chlorine and pH and check clarity. Continue cleanup if the water is still cloudy.',
    'Para lluvia normal o restos del jardín, filtra de forma continua durante 12–24 horas. Revisa y limpia el filtro si sube la presión o baja el caudal. Tras ese periodo y cualquier plazo más largo del producto, vuelve a medir cloro y pH y comprueba la claridad. Si sigue turbia, continúa la limpieza.'
  ),
  intro:tr('For rainwater or ordinary yard debris:','Para agua de lluvia o restos normales del jardín:'),
  bullets:[
    {label:tr('Run nonstop:','Sin parar:'),text:tr('Keep the pump and filter on for 12–24 hours.','Deja la bomba y el filtro en marcha durante 12–24 horas.')},
    {label:tr('Watch the filter:','Vigila el filtro:'),text:filterCleaningPoint},
    {label:tr('Check clarity:','Comprueba la claridad:'),text:tr('If the water is still cloudy, keep cleaning.','Si el agua sigue turbia, continúa la limpieza.')},
  ],
};

export const stormRecheck={
  format:'storm-recheck',
  title:tr('Retest and check the water','Vuelve a analizar y revisar el agua'),
  ...tr(
    'Finish filtering and any longer wait on the product label. From the deck, check that the deepest floor is visible and return flow is normal. In Verification, log fresh free chlorine, total chlorine, and pH results. Include CYA or salt if needed.',
    'Termina la filtración y respeta cualquier plazo más largo de la etiqueta. Desde el borde, comprueba que se ve el fondo más profundo y el caudal es normal. En Verificación, registra cloro libre, cloro total y pH recientes. Incluye CYA o sal si hace falta.'
  ),
  legacy:tr(
    'Check from the deck that the deep end is clear and the return flow is normal. In Verification, log a fresh free chlorine, total chlorine and pH test, plus CYA or salt when applicable.',
    'Desde el borde, comprueba que se ve la zona profunda y que el caudal es normal. En Verificación, registra un análisis nuevo de cloro libre, cloro total y pH, y de CYA o sal cuando corresponda.'
  ),
  intro:tr('Finish filtering and any longer wait on the product label.','Termina la filtración y respeta cualquier plazo más largo de la etiqueta.'),
  bullets:[
    {label:tr('Look from the deck:','Mira desde el borde:'),text:tr('Make sure you can see the deepest floor and water flow is normal.','Comprueba que se ve el fondo más profundo y el caudal es normal.')},
    {label:tr('Retest:','Vuelve a medir:'),text:tr('In Verification, log new free chlorine, total chlorine, and pH results. Include CYA or salt if needed.','En Verificación, registra cloro libre, cloro total y pH recientes. Incluye CYA o sal si hace falta.')},
  ],
};

const logLocation=text=>waterLogLocation(text,'Weekly Test','Análisis semanal');
const normalize=text=>typeof text==='string'?text.normalize('NFKC').replace(/[‐‑‒–—−]/g,'-').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim():'';
const descriptions=[phPreparation,sewageChlorination,sewageReopening,sewageDoseRequirement,stormWaterTest,stormFiltration,stormRecheck,...approvedTreatmentCopies,...ownerTreatmentCopies,...waterTreatmentCopies]
  .map(copy=>({...copy,...waterFormatEdits[copy.format]}));
const formats=new Map(descriptions.map(copy=>[copy.format,copy]));
const descriptionText=new Map(descriptions.flatMap(copy=>[copy.en,copy['es-ES'],...Object.values(copy.legacy??{}),...(copy.aliases??[]).flatMap(Object.values)].map(text=>[normalize(text),copy]).filter(([text])=>text)));
const sharedDescription=value=>formats.get(value?.format)??[typeof value==='string'?value:null,value?.en,value?.['es-ES']].map(text=>descriptionText.get(normalize(text))).find(Boolean)??value;

// Some open and archived plans still contain earlier punctuation.
export const treatmentPlainText=text=>typeof text==='string'
  ?text.replace(/\s*(?:\u2014|&mdash;|&#(?:0*8212|x0*2014);)\s*/gi,', '):text;

export function treatmentTitle(step,{loc,escape}){
  return escape(treatmentPlainText(loc(mobileTreatmentEdit(step.body,step.key)?.title??sharedDescription(step.body)?.title??step.title)));
}

// Saved plans may use an older step key. Match the shared title as well so
// every optional professional-help card uses the same continuation action.
export function isProfessionalHelpStep(step){
  const title=sharedDescription(step.body)?.title??step.title;
  return step.key==='flood-help'||[typeof title==='string'?title:null,title?.en,title?.['es-ES']].some(text=>['consider professional help','considera pedir ayuda profesional'].includes(normalize(text).toLowerCase()));
}

export function treatmentStepNotes(step){
  const copy=sharedDescription(step.body);
  return (step.notes??[]).filter(note=>!copy?.includesBalance||![typeof note==='string'?note:note?.en,note?.['es-ES']].some(text=>Object.values(legacyAlgaeBalance).some(old=>normalize(old)===normalize(text))));
}

export function treatmentCards(...values){
  return [...new Set(values.flatMap(value=>{
    const copy=sharedDescription(value);if(copy?.infoCards)return copy.infoCards;
    const text=copy?.en??(typeof copy==='string'?copy:'');
    if(/free chlorine/i.test(text)&&/total chlorine/i.test(text)&&/\bpH\b/.test(text)&&/\bCYA\b/.test(text))return ['water-tests'];
    return [...(/clean reading|lectura limpia|lectura del filtro limpio/i.test(text)?['filter-reading']:[]),...(/CYA/.test(text)&&/20 ppm|15 ppm|28.hour/.test(text)?['cya-low']:[]),...(/free chlorine|total chlorine|cloro libre|cloro total/i.test(text)?['chlorine']:[]),...(/\bpH\b/.test(text)?['ph']:[]),...(/sequestrant|secuestrante/.test(text)?['metal-stain']:[])];
  }))];
}
export const treatmentHasMetalCalculators=value=>!!sharedDescription(value)?.calculators;

export function mobileTreatmentCards(step){
  return mobileTreatmentEdit(step.body,step.key)?.infoCards??[];
}

const sentenceSegmenters=typeof Intl.Segmenter==='function'?{
  en:new Intl.Segmenter('en',{granularity:'sentence'}),
  'es-ES':new Intl.Segmenter('es-ES',{granularity:'sentence'}),
}:{};

function stepParagraphs(text,lang){
  if(text.split(/\s+/).length<=50)return [text];
  const segmenter=sentenceSegmenters[lang]??sentenceSegmenters.en;
  if(!segmenter)return [text];
  const sentences=[...segmenter.segment(text)].map(item=>item.segment.trim()).filter(Boolean);
  if(sentences.length<3)return [text];
  const chunks=[];
  let chunk='';
  for(const sentence of sentences){
    if(chunk&&(chunk+' '+sentence).split(/\s+/).length>36){chunks.push(chunk);chunk='';}
    chunk=chunk?chunk+' '+sentence:sentence;
  }
  if(chunk)chunks.push(chunk);
  return chunks;
}

export function treatmentDescription(value,{loc,escape,paragraph=true,testing='internal',saltCalculator=false,stepKey,lang}){
  // Saved plans can contain plain localized text or bilingual objects without
  // formatting metadata. Recognize the shared wording before rendering either.
  const original=sharedDescription(value);
  const revision=mobileTreatmentEdit(value,stepKey);
  const copy=revision?.blocks?{...original,...revision}:original;
  const logging=value=>{
    const text=treatmentPlainText(logLocation(value));
    return testing==='external'?problemTestingText(text):text;
  };
  if(copy?.blocks){
    const rich=text=>escape(logging(loc(text))).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
    const content=text=>saltCalculator&&copy.format==='approved-salt-add-amount'
      ?rich(text).replace(/<strong>(salt calculator|calculadora de sal)<\/strong>/, '<button type="button" class="text-button salt-calc-shortcut" data-action="show-salt-calculator">$1</button>')
      :rich(text);
    return copy.blocks.map(block=>{
      if(!block.items){
        const value=loc(block.text);
        if(!stepKey||saltCalculator||!value||value.includes('**'))return `<p>${content(block.text)}</p>`;
        return stepParagraphs(value,lang).map(line=>`<p>${escape(logging(line))}</p>`).join('');
      }
      const list=block.type==='ordered'?'ol':'ul';
      return `<${list} class="treatment-bullets">${block.items.map(text=>`<li>${rich(text)}</li>`).join('')}</${list}>`;
    }).join('');
  }
  if(!copy?.bullets){
    const text=logging(typeof copy==='string'?copy:loc(copy));
    const rich=value=>escape(value).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
    if(!paragraph)return rich(text);
    return (stepKey&&text?stepParagraphs(text,lang):[text]).map(line=>`<p>${rich(line)}</p>`).join('');
  }
  return `<p class="treatment-intro">${escape(logging(loc(copy.intro)))}</p><ul class="treatment-bullets">${copy.bullets.map(item=>`<li><strong>${escape(treatmentPlainText(loc(item.label)))}</strong> ${escape(logging(loc(item.text)))}</li>`).join('')}</ul>`;
}
