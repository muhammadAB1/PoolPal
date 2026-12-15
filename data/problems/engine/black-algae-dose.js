// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {amountUnits,volumeFromGallons,volumeInGallons,volumeUnitForCountry,volumeUnitLabel} from './pool-units.js';

export function labelScaledChlorineDose(amount,labelVolume,poolVolume,labelUnit,poolUnit,amountUnit){
  if(!['gal','L'].includes(labelUnit)||!['gal','L'].includes(poolUnit)||!Object.hasOwn(amountUnits,amountUnit))return null;
  const dose=Number(amount), base=volumeInGallons(labelVolume,labelUnit), pool=volumeInGallons(poolVolume,poolUnit);
  if(![dose,base,pool].every(value=>Number.isFinite(value)&&value>0))return null;
  const scaled=dose*pool/base;
  return Number.isFinite(scaled)&&scaled>0?scaled:null;
}

export function blackAlgaeDoseCalculator({lang,escape,prefix,volumeGallons,country}){
  const s=(en,es)=>lang==='en'?en:es;
  const poolUnit=volumeUnitForCountry(country);
  const field=(key,label,value='')=>`<label for="${prefix}-${key}">${label}<input id="${prefix}-${key}" data-dose-field="${key}" type="number" inputmode="decimal" min="0" step="any" value="${escape(value)}"></label>`;
  const select=(key,label,options,selected='')=>`<label for="${prefix}-${key}">${label}<select id="${prefix}-${key}" data-dose-field="${key}"><option value="">${s('Choose a unit','Elige una unidad')}</option>${options.map(([unit,name])=>`<option value="${unit}" ${unit===selected?'selected':''}>${name}</option>`).join('')}</select></label>`;
  const volumeUnits=['gal','L'].map(unit=>[unit,volumeUnitLabel(unit,lang)]);
  const labelAmountUnits=Object.entries(amountUnits).sort(([a],[b])=>
    Number((poolUnit==='L')!==['mL','L','g','kg'].includes(a))-Number((poolUnit==='L')!==['mL','L','g','kg'].includes(b))
  ).map(([unit,{label}])=>[unit,s(...label)]);
  return `<details class="dose-disclosure">
    <summary>${s('Scale the chlorine dose on your label','Ajusta la dosis de cloro de tu etiqueta')}</summary>
    <section class="chlorine-calculator" data-black-algae-dose data-pool-unit="${poolUnit}">
      <p>${s('Use the algae dose on your product label. Enter the amount and water volume exactly as printed, including both units. For a dose range, use the label to choose the right amount first.','Usa la dosis para algas de la etiqueta de tu producto. Introduce la cantidad y el volumen de agua tal como aparecen, con sus unidades. Si hay un rango, elige primero la cantidad siguiendo la etiqueta.')}</p>
      <div class="context-grid">
        ${field('amount',s('Amount on the label','Cantidad en la etiqueta'))}
        ${select('amount-unit',s('Amount unit on the label','Unidad de cantidad en la etiqueta'),labelAmountUnits)}
        ${field('base',s('Water volume on the label','Volumen de agua en la etiqueta'))}
        ${select('base-unit',s('Water volume unit on the label','Unidad de volumen en la etiqueta'),volumeUnits)}
        ${field('pool',s('Your pool volume','Volumen de tu piscina'),volumeFromGallons(volumeGallons,poolUnit))}
        ${select('pool-unit',s('Your pool volume unit','Unidad de volumen de tu piscina'),volumeUnits,poolUnit)}
      </div>
      <p class="calc-summary" role="status" data-dose-result></p>
    </section>
  </details>`;
}

export function refreshBlackAlgaeDose(calculator,lang,changed){
  const field=key=>calculator.querySelector(`[data-dose-field="${key}"]`);
  const poolUnit=field('pool-unit').value;
  if(changed?.dataset.doseField==='pool-unit'){
    const previous=calculator.dataset.poolUnit, pool=field('pool');
    if(poolUnit&&previous&&pool.value)pool.value=volumeFromGallons(volumeInGallons(pool.value,previous),poolUnit);
    if(poolUnit)calculator.dataset.poolUnit=poolUnit;
  }
  const amountUnit=field('amount-unit').value;
  const dose=labelScaledChlorineDose(field('amount').value,field('base').value,field('pool').value,field('base-unit').value,poolUnit,amountUnit);
  const result=calculator.querySelector('[data-dose-result]');
  result.textContent=dose===null?'':(lang==='en'?'Amount for your pool: ':'Cantidad para tu piscina: ')
    +new Intl.NumberFormat(lang,{maximumSignificantDigits:4}).format(dose)+' '+amountUnits[amountUnit].label[lang==='en'?0:1];
}
