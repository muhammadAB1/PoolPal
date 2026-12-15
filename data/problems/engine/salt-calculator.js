// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {gallonsFromInput,litersPerGallon,volumeInputForCountry} from './pool-units.js';
const kilogramsPerPound=0.45359237;
const maxVolume=200000;
const maxTarget=10000;
const maxSliderSalinity=5000;

export function saltDose({volume,current,target}){
  if([volume,current,target].some(value=>value==null||String(value).trim()===''))return {error:'missing'};
  const [gallons,measured,goal]=[volume,current,target].map(Number);
  if(![gallons,measured,goal].every(Number.isFinite)||gallons<500||gallons>maxVolume||measured<0||goal<=0||goal>maxTarget)return {error:'range'};
  const increase=Math.max(0,goal-measured);
  // Pool salinity is measured in mg/L. Multiply by liters, then convert mg to kg.
  const kilograms=increase*gallons*litersPerGallon/1e6;
  return {kilograms,pounds:kilograms/kilogramsPerPound,increase};
}

export function saltCalculatorPrompt({lang,settings},escape,id,{lock}={}){
  const s=(en,es)=>lang==='en'?en:es;
  const volume=volumeInputForCountry(settings?.country,lang,settings?.volumeGallons,maxVolume,1);
  const fields=[
    ['volume',s('Pool volume','Volumen de la piscina'),volume.label,volume.min,volume.max,volume.value],
    ['current',s('Salt from a separate test','Sal medida con una prueba independiente'),'ppm',0,undefined,''],
    ['target',s('Salt target from your manual','Nivel de sal objetivo del manual'),'ppm',1,maxTarget,''],
  ];
  return `<details class="dose-disclosure">
    <summary id="${id}-heading">${s('How much salt should I add?','¿Cuánta sal debo añadir?')}</summary>
    <section class="chlorine-calculator salt-calculator" data-salt-calculator data-volume-unit="${volume.unit}" ${lock?'data-salt-locked':''} aria-labelledby="${id}-heading">
      <ul class="treatment-bullets calc-input-guide" aria-label="${s('What you need','Qué necesitas')}">
        <li>${s('Your actual pool volume.','El volumen real de tu piscina.')}</li>
        <li>${s('A fresh salt test from a separate kit or pool shop.','Un análisis reciente de sal con otro kit o en una tienda de piscinas.')}</li>
        <li>${s('The salt target in your system manual.','El nivel de sal indicado en el manual de tu equipo.')}</li>
      </ul>
      <fieldset class="salt-calculator-fields" aria-labelledby="${id}-heading" ${lock?'disabled':''}>
      <div class="calc-controls">${fields.map(([key,label,unit,min,max,value])=>`<div class="calc-control">
        <label for="${id}-${key}">${label}</label>
        <div class="input-unit"><input id="${id}-${key}" type="number" inputmode="numeric" min="${min}" ${max?`max="${max}"`:''} step="${key==='volume'?volume.step:1}" data-salt-field="${key}" value="${escape(value??'')}" autocomplete="off"><small>${unit}</small></div>
        ${key==='volume'?'':`<input type="range" min="0" max="${maxSliderSalinity}" step="50" value="0" data-salt-slider="${key}" aria-label="${label} (ppm, ${s('slider','control deslizante')})">`}
      </div>`).join('')}</div>
      </fieldset>
      <div class="calc-summary" data-salt-result aria-live="polite" aria-atomic="true">${escape(lock??'')}</div>
      <p class="calc-footnote">${s('Follow the manual and salt label. Retest after the salt has dissolved and circulated before adding more.','Sigue el manual y la etiqueta de la sal. Repite la prueba cuando la sal se haya disuelto y repartido por toda la piscina antes de añadir más.')}</p>
    </section>
  </details>`;
}

export function refreshSaltCalculator(calculator,lang,changed){
  if(calculator.dataset?.saltLocked!==undefined)return;
  const field=key=>calculator.querySelector(`[data-salt-field="${key}"]`);
  const sliderKey=changed?.dataset.saltSlider;
  if(sliderKey)field(sliderKey).value=sliderKey==='target'&&changed.value==='0'?'':changed.value;
  for(const key of ['current','target']){
    const slider=calculator.querySelector(`[data-salt-slider="${key}"]`);
    if(slider&&slider!==changed)slider.value=field(key).value||'0';
  }
  const result=calculator.querySelector('[data-salt-result]');
  const unit=calculator.dataset?.volumeUnit??'gal';
  const dose=saltDose({volume:gallonsFromInput(field('volume').value,unit,maxVolume),current:field('current').value,target:field('target').value});
  const s=(en,es)=>lang==='en'?en:es;
  const format=value=>new Intl.NumberFormat(lang,{maximumFractionDigits:value>=10?0:1}).format(value);
  if(dose.error==='missing'){
    result.textContent=s('Enter the pool volume, salt test result, and target.','Introduce el volumen, el resultado de sal y el objetivo.');
  }else if(dose.error==='range'){
    result.textContent=s('Check the volume range shown in the form. Enter a salt reading of zero or more and a target from 1 to 10,000 ppm.','Comprueba el intervalo de volumen del formulario. Introduce una lectura de sal de cero o más y un objetivo de 1 a 10.000 ppm.');
  }else if(dose.increase===0){
    result.innerHTML=`<strong>${s('No salt needed','No hace falta añadir sal')}</strong><span>${s('Your reading is at or above the target.','La lectura ya está en el objetivo o por encima.')}</span>`;
  }else{
    const amount=dose.pounds>=1?`${format(dose.pounds)} lb`:`${format(dose.pounds*16)} oz`;
    const metric=dose.kilograms>=1?`${format(dose.kilograms)} kg`:`${format(dose.kilograms*1000)} g`;
    result.innerHTML=`<span>${s('Estimated pool salt to add','Cantidad estimada de sal para añadir')}</span><strong>${unit==='L'?metric:amount} <small>(${unit==='L'?amount:metric})</small></strong>`;
  }
}
