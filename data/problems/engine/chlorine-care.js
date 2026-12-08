// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {gallonsFromInput,displayDose,volumeFromGallons,volumeInputForCountry} from './pool-units.js';
import {infoCardArt} from './info-card-art-layout.js';
import {chemistryCardArt} from './info-card-chemistry-art.js';
const tr=(en,es)=>({en,'es-ES':es});
const text=(lang,en,es)=>lang==='en'?en:es;

export const chlorineProducts={
  liquid125:{name:tr('Liquid chlorine (12.5%)','Cloro líquido (12,5 %)'),rate:10.24,unit:'fl oz'},
  liquid10:{name:tr('Liquid chlorine (10%)','Cloro líquido (10 %)'),rate:12.8,unit:'fl oz'},
  dichlor56:{name:tr('Dichlor granules (56% available chlorine)','Dicloro granulado (56 % de cloro disponible)'),rate:1.335/0.56,unit:'oz'},
  calhypo65:{name:tr('Cal-hypo (65% available chlorine)','Hipoclorito cálcico (65 % de cloro disponible)'),rate:1.335/0.65,unit:'oz'},
  trichlor90:{name:tr('Trichlor tablets (90%), maintenance only','Tabletas de tricloro (90 %), solo mantenimiento'),unit:'oz'},
};

// Approximate theoretical boost, before sunlight and chlorine demand.
// Liquid rate: 128 fl oz / nominal ppm delivered by one gallon per 10,000 gal.
// Dry rate: 37.854 g of available chlorine / 28.3495 g per oz / available fraction.
export function chlorineDose({volume,current,target,product,cya,context,min,max},ceiling=4){
  const selected=chlorineProducts[product];
  if([volume,current,target].some(v=>v===''||v==null||!Number.isFinite(Number(v))))return {error:'numbers'};
  const [v,c,t]=[volume,current,target].map(Number);
  const screeningMin=context==='metal'?0:Number(cya)>0||['dichlor56','trichlor90'].includes(product)?2:1;
  const minimum=Math.max(screeningMin,Number(min)||0);
  const maximum=Math.min(ceiling,max==null?ceiling:Number(max));
  if(v<500||v>100000||c<0||c>50||t<minimum||t>maximum)return {error:'range'};
  if(t<=c)return {amount:0,boost:0,unit:selected?.unit??'fl oz'};
  if(!selected)return {error:'product'};
  if(!selected.rate)return {error:'tablets'};
  const amount=selected.rate*(v/10000)*(t-c);
  return {amount,boost:t-c,unit:selected.unit,metric:amount*(selected.unit==='fl oz'?29.5735:28.3495)};
}

export function personalizeChlorinePlan(plan,settings={}){
  return plan.flatMap(item=>{
    if(item.key!=='chlorineDelivery')return [item];
    if(settings.sanitizerKnown===false||!['chlorine','salt'].includes(settings.type))return [item];
    if(settings.type==='chlorine')return [];
    return [{...item,title:tr('Check your salt chlorinator','Comprueba tu clorador salino'),body:tr(
      'Your saved pool profile uses a salt chlorinator. While the pump runs, check that it is producing chlorine. Look for low-salt or flow alerts, measure salt, and restore normal water flow before increasing output. Use a compatible pool chlorine product for a prompt correction instead of relying on the cell to catch up.',
      'Tu perfil guardado usa un clorador salino. Con la bomba en marcha, comprueba que produce cloro. Busca avisos de sal baja o caudal, mide la sal y restablece el caudal normal antes de aumentar la producción. Para una corrección rápida, usa cloro de piscina compatible en lugar de esperar a que la célula lo recupere.',
    )}];
  });
}

const calculatorKey=(context,animalCase)=>animalCase?'animalChlorineCalculator'
  :context==='sewage'?'sewageChlorineCalculator':context==='cleanup'?'cleanupChlorineCalculator'
  :context==='metal'?'metalChlorineCalculator':context==='flood'?'floodChlorineCalculator':'chlorineCalculator';

function calculatorValues(state,context='routine',requireMeasured=false,caseReading,animalCase){
  if(caseReading){
    const draft=state.chlorineTreatmentCalculator;
    const saved=draft?.caseKey===caseReading.caseKey?draft:null;
    return {context:'routine',current:caseReading.fc,cya:caseReading.cya,min:caseReading.min,max:caseReading.max,volume:saved?.volume??state.settings.volumeGallons??'',target:saved?.target??'',product:saved?.product??''};
  }
  const latest=[...(state.tests??[])].sort((a,b)=>String(b.sampleAt).localeCompare(String(a.sampleAt)))[0];
  const draft=state[calculatorKey(context,animalCase)];
  const saved=animalCase&&draft?.caseKey!==animalCase?{}:draft??{};
  const volume=saved.volume??state.settings.volumeGallons??(animalCase?'':15000);
  return {current:animalCase?'':(requireMeasured||context==='sewage'||context==='flood'||context==='metal')?(latest?.readings?.fc??''):0,target:context==='metal'?'':Math.min(context==='cleanup'?2:3,state.settings.fcMax??4),product:animalCase?'':'liquid10',...saved,...(['sewage','flood'].includes(context)?{target:20}:{}),volume:Number(volume)>100000?(animalCase?'':15000):volume,cya:latest?.readings?.cya,context};
}

export function chlorineCalculator(state,escape,{context='routine',idPrefix,requireMeasured=false,contactMinutes=60,caseReading,animalCase}={}){
  const lang=state.lang;
  const s=(en,es)=>text(lang,en,es);
  const values=calculatorValues(state,context,requireMeasured,caseReading,animalCase);
  const cleanup=context==='cleanup',flood=context==='flood',sewage=context==='sewage'||flood,metal=context==='metal',incident=cleanup||sewage||metal,prefix=idPrefix??(flood?'flood-calc':metal?'metal-calc':sewage?'sewage-calc':cleanup?'cleanup-calc':'calc');
  const choices=Object.entries(chlorineProducts).filter(([key])=>!incident||key.startsWith('liquid'));
  const ceiling=sewage?20:state.settings.fcMax??4;
  const volume=volumeInputForCountry(state.settings.country,lang,values.volume,100000,500);
  const controls=[
    ['volume',s('Pool volume','Volumen de la piscina'),volume.label,volume.min,volume.max,volume.step],
    ['current',s('Current free chlorine','Cloro libre actual'),'ppm',0,50,.1],
    ['target',s('Target free chlorine','Cloro libre objetivo'),'ppm',sewage?20:cleanup?2:metal?0:caseReading?.min??1,caseReading?.max??ceiling,.1],
  ];
  const fieldValue=key=>key==='volume'?volume.value:values[key];
  return `<section class="chlorine-calculator" data-chlorine-calculator data-chlorine-context="${context}" data-calc-require-measured="${requireMeasured}" ${caseReading?`data-treatment-case="${escape(caseReading.caseKey)}" data-measured-fc="${escape(caseReading.fc)}" data-measured-cya="${escape(caseReading.cya)}" data-target-min="${escape(caseReading.min)}" data-target-max="${escape(caseReading.max)}"`:''} data-contact-minutes="${contactMinutes===30?30:60}" ${animalCase?`data-animal-dose-case="${escape(animalCase)}"`:''} aria-labelledby="${prefix}-heading">
    <div class="calc-heading"><div><p class="eyebrow">${s('CHLORINE CORRECTION','CORRECCIÓN DE CLORO')}</p><h3 id="${prefix}-heading">${s('Calculate your chlorine boost','Calcula cuánto cloro añadir')}</h3></div>${metal?'':sewage?`<span class="calc-target">${flood?s('Floodwater treatment: 20 ppm','Tratamiento por inundación: 20 ppm'):s('Sewage protocol: 20 ppm','Protocolo de aguas residuales: 20 ppm')}</span>`:`<button class="text-button" type="button" data-action="chlorine-help">${s('How to add chlorine','Cómo añadir cloro')}</button>`}</div>
    <ul class="treatment-bullets calc-input-guide" aria-label="${s('What you need','Qué necesitas')}">
      <li>${s('Your pool volume.','El volumen de tu piscina.')}</li>
      <li>${s('A measured free chlorine result.','Un resultado medido de cloro libre.')}</li>
      <li>${s('The product name and strength on the label. Match the percentage on the bottle.','El nombre del producto y su concentración en la etiqueta. Elige el porcentaje indicado en el envase.')}</li>
    </ul>
    <button type="button" class="text-button treatment-info-trigger" data-action="treatment-info" data-value="chemical-label" aria-haspopup="dialog">${s('Where is the strength on my label?','¿Dónde aparece la concentración en mi etiqueta?')}</button>
    <p class="muted calc-context">${animalCase?s('Use your current chlorine reading, your actual pool volume, and the strength printed on the bottle.','Usa el valor actual de cloro, el volumen real de la piscina y la concentración indicada en el envase.'):caseReading?s('Enter the pool volume and the target that fits your pool, CYA level, and product label. Choose the strength printed on your product.','Introduce el volumen y el objetivo adecuado para tu piscina, el CYA y la etiqueta. Elige la concentración indicada en el envase.'):`${state.settings.volumeGallons&&Number(state.settings.volumeGallons)<=100000?s('Starts with your saved pool volume.','Usa el volumen guardado de tu piscina.'):s('Replace the example with your actual pool volume before dosing.','Sustituye el ejemplo por el volumen real antes de dosificar.')} ${metal?s('Enter measured free chlorine and the starting chlorine level required by the metal-treatment label. This calculator only estimates increases; do not add chlorine if the label requires a lower level.','Introduce el cloro libre medido y el nivel inicial exigido por la etiqueta del tratamiento de metales. Esta calculadora solo estima subidas; no añadas cloro si la etiqueta exige un nivel inferior.'):flood?s('Enter measured free chlorine. This estimate uses 20 ppm for the floodwater plan. Before dosing, finish cleanup and check stabilizer (CYA), pH, temperature, equipment, and product.','Introduce el cloro libre medido. Esta estimación usa 20 ppm para el plan de inundación. Antes de añadir cloro, termina la limpieza y comprueba estabilizante (CYA), pH, temperatura, equipo y producto.'):sewage?s('Enter measured free chlorine. The 20 ppm target applies only to the sewage protocol whose CYA, temperature, testing, and equipment conditions were confirmed in Diagnosis. It is not a swimming or routine-maintenance target.','Introduce el cloro libre medido. El objetivo de 20 ppm solo corresponde al protocolo de aguas residuales con CYA, temperatura, análisis y equipo confirmados en Diagnóstico. No es un objetivo de baño ni de mantenimiento.'):cleanup?s('Enter your measured chlorine. The starting target is 2 ppm for this cleanup step.','Introduce el cloro medido. El objetivo inicial de este paso de limpieza es 2 ppm.'):s('Enter your measured free chlorine first. Change the 3 ppm example to a target that fits your pool, stabilizer (CYA), and product label.','Introduce primero el cloro libre medido. Cambia el ejemplo de 3 ppm por el objetivo de tu piscina, según el estabilizante (CYA) y la etiqueta.')}`}</p>
    <div class="calc-summary" data-calc-result aria-live="polite" aria-atomic="true"></div>
    <div class="calc-chart" aria-hidden="true"><div class="calc-chart-label"><span>${s('Current','Actual')}</span><strong data-calc-current></strong></div><div class="calc-track"><i data-calc-current-bar></i></div><div class="calc-chart-label"><span>${s('Target','Objetivo')}</span><strong data-calc-target></strong></div><div class="calc-track target"><i data-calc-target-bar></i></div><p data-calc-boost></p></div>
    <label class="calc-product">${s('Chlorine product and strength','Producto de cloro y concentración')}<select data-calc-field="product">${caseReading||animalCase?`<option value="">${s('Select your product','Elige tu producto')}</option>`: ''}${choices.map(([key,p])=>`<option value="${key}" ${values.product===key?'selected':''}>${escape(p.name[lang])}</option>`).join('')}</select></label>
    <div class="calc-controls">${controls.map(([key,label,unit,min,max,step])=>`<div class="calc-control"><label for="${prefix}-${key}">${label}</label><div class="input-unit"><input id="${prefix}-${key}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" data-calc-field="${key}" ${sewage&&key==='target'||caseReading&&key==='current'?'readonly':''} value="${escape(fieldValue(key))}"><small>${unit}</small></div>${caseReading||animalCase?'':`<input type="range" min="${min}" max="${max}" step="${step}" value="${escape(fieldValue(key))}" data-calc-field="${key}" ${sewage&&key==='target'?'disabled':''} aria-label="${label}">`}</div>`).join('')}</div>
    <p class="calc-footnote">${metal?s('Use only if the metal-treatment label calls for more chlorine. Match the bottle strength, add products separately, circulate and retest. This target is a treatment starting condition, not clearance for swimming.','Úsala solo si la etiqueta del tratamiento de metales exige subir el cloro. Comprueba la concentración, añade los productos por separado, haz circular y vuelve a medir. Este objetivo es una condición inicial del tratamiento, no autoriza el baño.'):flood?s('This is a theoretical dose before chlorine demand. Confirm the product permits this treatment. Add separately from pH products with safe circulation running, then confirm 20 ppm at several locations. Start the 28 hours only in the treatment form after all starting conditions are met.','Es una dosis teórica antes del consumo de cloro. Confirma que el producto admite el tratamiento. Añádelo por separado del producto de pH con circulación segura y confirma 20 ppm en varios puntos. Empieza las 28 horas solo en el formulario, tras cumplir todas las condiciones.'):sewage?s('This is a theoretical liquid-chlorine amount before demand. Use only the compatible product confirmed in Diagnosis. Add separately from the pH product with circulation running, then measure 20 ppm throughout the pool. Keep the pool closed and use the contact period in this sewage plan.','Es una cantidad teórica de cloro líquido antes del consumo. Usa solo el producto compatible confirmado en Diagnóstico. Añádelo por separado del producto de pH con circulación y confirma 20 ppm en toda la piscina. Mantén cerrada la piscina y cumple el tiempo de este plan.'):cleanup?s('Liquid chlorine estimate for this cleanup step. Match your bottle strength, add separately from the pH product, then circulate and confirm both readings before starting the '+(contactMinutes===30?30:60)+' minutes.','Estimación de cloro líquido para este paso de limpieza. Comprueba la concentración, añade por separado del producto de pH, deja circular y confirma ambos valores antes de contar los '+(contactMinutes===30?30:60)+' minutos.'):s('Estimate for a routine chlorine adjustment. Match the concentration on your bottle, confirm the label dose, add products separately, then circulate and retest. Dichlor raises CYA; cal-hypo raises calcium hardness.','Estimación para una corrección habitual del cloro. Comprueba la concentración del envase y la dosis de la etiqueta, aplica los productos por separado, haz circular y vuelve a medir. El dicloro sube el CYA; el hipoclorito cálcico sube la dureza cálcica.')}</p>
  </section>`;
}

export function chlorineCalculatorPrompt(state,escape,options={}){
  return `<details class="dose-disclosure"><summary>${state.lang==='en'?'Help me calculate the chlorine dose':'Ayúdame a calcular la dosis de cloro'}</summary>${chlorineCalculator(state,escape,options)}</details>`;
}

function treatmentReading(el){
  const d=el?.dataset;
  return d?.treatmentCase?{caseKey:d.treatmentCase,fc:d.measuredFc,cya:d.measuredCya,min:d.targetMin||undefined,max:d.targetMax||undefined}:undefined;
}

export function refreshChlorineCalculators(root,state,changed){
  const volume=volumeInputForCountry(state.settings.country,state.lang,null,100000,500);
  if(changed?.dataset.calcField){
    const field=changed.dataset.calcField;
    if(field==='volume'&&Number(changed.value)>volume.max)changed.value=String(volume.max);
    const calculator=changed.closest?.('[data-chlorine-calculator]');
    const context=calculator?.dataset.chlorineContext??'routine';
    const caseReading=treatmentReading(calculator),animalCase=calculator?.dataset?.animalDoseCase;
    if(['sewage','flood'].includes(context)&&changed.dataset.calcField==='target')changed.value='20';
    const value=field==='volume'&&volume.unit==='L'?String(gallonsFromInput(changed.value,volume.unit,100000)):changed.value;
    if(caseReading){
      const {volume,target,product}=calculatorValues(state,context,true,caseReading);
      state.chlorineTreatmentCalculator={caseKey:caseReading.caseKey,volume,target,product,[field]:value};
    }else{
      const key=calculatorKey(context,animalCase);
      state[key]={...calculatorValues(state,context,calculator?.dataset.calcRequireMeasured==='true',undefined,animalCase),
        ...(animalCase?{caseKey:animalCase}:{}),[field]:value};
    }
  }
  const lang=state.lang;
  const s=(en,es)=>text(lang,en,es);
  const format=value=>new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(value);
  const range=volume.unit==='L'?`${format(volume.min)}–${format(volume.max)} L`:s('500–100,000 gal','500–100.000 gal');
  for(const el of root.querySelectorAll('[data-chlorine-calculator]')){
    const flood=el.dataset?.chlorineContext==='flood',sewage=el.dataset?.chlorineContext==='sewage'||flood,cleanup=el.dataset?.chlorineContext==='cleanup',metal=el.dataset?.chlorineContext==='metal';
    const animalCase=el.dataset?.animalDoseCase;
    const v=calculatorValues(state,flood?'flood':sewage?'sewage':cleanup?'cleanup':metal?'metal':'routine',el.dataset?.calcRequireMeasured==='true',treatmentReading(el),animalCase);
    const dose=animalCase&&!v.product?{error:'product'}:(cleanup||sewage||metal)&&((sewage?Number(v.target)!==20:cleanup?Number(v.target)<2:false)||!['liquid10','liquid125'].includes(v.product))?{error:'range'}:chlorineDose(v,sewage?20:state.settings.fcMax??4);
    if(changed)for(const input of el.querySelectorAll('[data-calc-field]'))if(input!==changed)input.value=input.dataset.calcField==='volume'?volumeFromGallons(v.volume,volume.unit):v[input.dataset.calcField];
    const result=el.querySelector('[data-calc-result]');
    if(dose.error){
      result.textContent=dose.error==='product'&&(animalCase||treatmentReading(el))?s('Select the product and strength on your label.','Elige el producto y la concentración de la etiqueta.'):dose.error==='tablets'?s('Use liquid chlorine or measured granules for a quick boost. Tablets dissolve too slowly.','Para una subida rápida, usa cloro líquido o granulado medido. Las tabletas se disuelven demasiado despacio.'):
        metal?s('Enter measured free chlorine, the starting target on your metal-treatment label, and ' + range + '. Use compatible liquid chlorine only when an increase is required.','Introduce el cloro libre medido, el objetivo inicial de la etiqueta y un volumen de ' + range + '. Usa cloro líquido compatible solo cuando sea necesario subir el nivel.'):flood?s('Enter measured free chlorine and a pool volume of ' + range + '. Floodwater treatment uses compatible unstabilized liquid chlorine and a fixed 20 ppm target.','Introduce el cloro libre medido y un volumen de ' + range + '. El tratamiento por inundación usa cloro líquido compatible sin estabilizante y un objetivo fijo de 20 ppm.'):sewage?s('Enter a measured free-chlorine result and ' + range + '. This approved sewage calculation uses compatible liquid chlorine and a fixed 20 ppm target.','Introduce el cloro libre medido y un volumen de ' + range + '. Este cálculo de aguas residuales usa cloro líquido compatible y un objetivo fijo de 20 ppm.'):cleanup?s('Use liquid chlorine, a volume of ' + range + ', a current reading of 0–50 ppm, and a target of at least 2 ppm within your saved limit.','Usa cloro líquido, un volumen de ' + range + ', una lectura de 0–50 ppm y un objetivo de al menos 2 ppm dentro del límite guardado.'):
        s('Enter a pool volume of ' + range + ', a measured current result of 0–50 ppm, and a target within your saved chlorine limit. Stabilized chlorine needs a target of at least 2 ppm.','Introduce un volumen de ' + range + ', un valor medido de 0–50 ppm y un objetivo dentro del límite de cloro guardado. El cloro estabilizado necesita un objetivo de al menos 2 ppm.');
    }else if(dose.amount===0){result.textContent=metal?s('Do not add chlorine. If your reading is above the label’s starting level, pause additions and retest until it meets the label.','No añadas cloro. Si el valor supera el nivel inicial de la etiqueta, pausa las adiciones y repite el análisis hasta cumplirla.'):s('No chlorine boost needed for these values.','No hace falta añadir cloro con estos valores.');}
    else{
      result.innerHTML=`<span>${s('Estimated amount to add','Cantidad estimada que añadir')}</span><strong>${displayDose(dose.amount,dose.unit,volume.unit==='L',lang)}</strong><small>≈ ${displayDose(dose.amount,dose.unit,volume.unit!=='L',lang)}</small>`;
    }
    for(const key of ['current','target']){
      const valid=Number.isFinite(Number(v[key]))&&v[key]!=='';
      el.querySelector(`[data-calc-${key}]`).textContent=valid?format(Number(v[key]))+' ppm':s('Pending','Pendiente');
      el.querySelector(`[data-calc-${key}-bar]`).style.width=(valid?Math.max(0,Math.min(100,Number(v[key])/Math.max(4,Number(v.current)||0,Number(v.target)||0)*100)):0)+'%';
    }
    el.querySelector('[data-calc-boost]').textContent=dose.error?'':`${s('Boost needed','Subida necesaria')}: ${format(dose.boost)} ppm`;
  }
}

export function showChlorineHelp(trigger,{state,escape}){
  const cleanup=trigger?.closest?.('[data-chlorine-context="cleanup"]');
  const minutes=cleanup?.dataset?.contactMinutes==='30'?30:60;
  const s=(en,es)=>text(state.lang,en,es);
  const dialog=document.createElement('dialog');
  dialog.className='reminder-dialog chlorine-help-dialog';
  dialog.setAttribute('aria-labelledby','chlorine-help-heading');
  dialog.innerHTML=`<section class="form-panel"><div class="feature-head"><h2 id="chlorine-help-heading">${s('How much chlorine should I add?','¿Cuánto cloro debo añadir?')}</h2><button type="button" class="icon-button close-dialog" data-action="close-dialog" aria-label="${s('Close','Cerrar')}">×</button></div>
    ${infoCardArt(chemistryCardArt['chemical-label'],{lang:state.lang,escape})}
    <p>${s('Use your pool’s total volume, measured free chlorine, target level, and the strength printed on the product. The calculator estimates how much is needed to bridge the gap.','Usa el volumen total, el cloro libre medido, el objetivo y la concentración del producto. La calculadora estima la cantidad necesaria para cubrir la diferencia.')}</p>
    <p>${cleanup?s('This cleanup step starts at 2 ppm free chlorine and requires pH 7.0–7.5. Enter your actual current chlorine reading and match the strength on your liquid chlorine bottle.','Este paso empieza con un objetivo de 2 ppm de cloro libre y requiere pH 7,0–7,5. Introduce la lectura actual y la concentración de tu envase de cloro líquido.'):s('The minimum is 1 ppm without stabilizer and 2 ppm when you use CYA or stabilized chlorine. Use the target for your pool and CYA level, within the limits on the product label.','El mínimo es 1 ppm sin estabilizante y 2 ppm si usas CYA o cloro estabilizado. Usa el objetivo de tu piscina y su nivel de CYA, dentro de los límites de la etiqueta.')}</p>
    <h3>${s('1. Approximate dose per 10,000 gallons for +1 ppm','1. Dosis aproximada por cada 10.000 galones para subir 1 ppm')}</h3>
    <div class="dose-table-wrap"><table class="dose-table"><thead><tr><th>${s('Product','Producto')}</th><th>${s('Amount','Cantidad')}</th></tr></thead><tbody>${Object.values(chlorineProducts).filter(p=>p.rate).map(p=>`<tr><td>${escape(p.name[state.lang])}</td><td>${p.rate.toFixed(1)} ${p.unit}${p.unit==='oz'?s(' by weight',' de peso'):''}</td></tr>`).join('')}</tbody></table></div>
    <p>${s('Trichlor tablets are for gradual maintenance, not a quick correction. Never mix chlorine types or put a different chlorine into a feeder that held another type.','Las tabletas de tricloro sirven para mantenimiento gradual, no para una corrección rápida. Nunca mezcles tipos de cloro ni pongas uno distinto en un dosificador que contenía otro tipo.')}</p>
    <h3>${s('2. Calculate your dose','2. Calcula tu dosis')}</h3><ol><li>${s('Test free chlorine with a suitable test kit or strip.','Mide el cloro libre con una prueba adecuada.')}</li><li>${s('Subtract the current ppm from your target ppm. If the result is zero or negative, do not add more chlorine.','Resta el valor actual al objetivo. Si el resultado es cero o negativo, no añadas más cloro.')}</li><li>${s('Amount = table dose × (pool gallons ÷ 10,000) × ppm increase.','Cantidad = dosis de la tabla × (galones de la piscina ÷ 10.000) × subida en ppm.')}</li></ol>
    <p class="callout">${s('Example: 20,000 gallons, from 0 to 3 ppm, with 12.5% liquid chlorine: 10.24 × 2 × 3 ≈ 61.4 fl oz. This is a theoretical boost before chlorine demand and sunlight.','Ejemplo: 20.000 galones, de 0 a 3 ppm, con cloro líquido al 12,5 %: 10,24 × 2 × 3 ≈ 61,4 fl oz. Es una subida teórica antes del consumo de cloro y la luz solar.')}</p>
    <h3>${s('3. Apply and retest','3. Aplica y vuelve a medir')}</h3><p>${cleanup?s('Add the measured liquid chlorine dose with filtration running. After mixing, confirm free chlorine is at least 2 ppm and pH is 7.0–7.5. Maintain both for the cleanup plan’s '+minutes+' minutes, then retest.','Añade la dosis de cloro líquido con la filtración en marcha. Tras mezclar, confirma al menos 2 ppm de cloro libre y pH 7,0–7,5. Mantén ambos durante los '+minutes+' minutos del plan y vuelve a medir.'):s('With normal circulation running, add the measured dose using the product’s application method. Keep chemicals separate. Follow the product’s mixing and waiting times, then retest free chlorine and pH before adding more.','Con la circulación normal en marcha, añade la dosis medida siguiendo el modo de aplicación del producto. Mantén separados los productos. Respeta los tiempos de mezcla y espera del producto. Vuelve a medir el cloro libre y el pH antes de añadir más.')}</p>
    <h3>${s('4. Zero chlorine or visible algae','4. Cloro a cero o algas visibles')}</h3><p>${s('A zero result needs correction, but does not by itself prove an algae bloom. If you see green water or attached algae, use the algae diagnosis and treatment plan. Shock dose depends on the product, CYA, and the type of growth; this routine calculator does not choose a 10–30 ppm shock target.','Un resultado de cero necesita corregirse, pero por sí solo no demuestra que haya algas. Si ves agua verde o algas adheridas, usa el diagnóstico y plan de tratamiento de algas. La dosis de choque depende del producto, el CYA y el tipo de crecimiento; esta calculadora no fija un objetivo de choque de 10–30 ppm.')}</p>
    <div class="button-group"><button class="button primary" type="button" data-action="close-dialog">${s('Got it','Entendido')}</button></div></section>`;
  dialog.addEventListener('close',()=>{dialog.remove();trigger?.focus();});
  document.body.append(dialog);dialog.showModal();
}
