// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {gallonsFromInput,amountUnits,convertAmount,displayDose,volumeFromGallons,volumeInGallons,volumeInputForCountry,volumeUnitForCountry} from './pool-units.js';
import {phCatalog} from './ph-products.js';
import {phDemand} from './ph-chemistry.js';
const t=(en,es)=>({en,'es-ES':es});
export const phProducts={auto:{name:t('Choose a recommended product for my pH','Elegir un producto recomendado para mi pH')},...phCatalog,custom:{name:t('Another product (use its label dose)','Otro producto (usa la dosis de su etiqueta)')}};
const missing=v=>v===''||v==null||!Number.isFinite(Number(v));
const oneDecimal=v=>Math.abs(v*10-Math.round(v*10))<1e-8;

export function phDose({volume,current,target=7.4,context='cleanup',ta,cya=0,borates=0,product='auto',labelDose,unit='oz',labelVolume,labelVolumeUnit}){
  if([volume,current].some(missing))return {error:'numbers'};
  const v=Number(volume),ph=Number(current),goal=Number(target);
  if(v<500||v>100000||ph<6||ph>9||!oneDecimal(ph))return {error:'range'};
  if(missing(target)||goal<(context==='flood'?7.2:7)||goal>(['metal','balance'].includes(context)?7.8:7.5)||!oneDecimal(goal))return {error:'target'};
  if(Math.abs(ph-goal)<1e-8)return {amount:0,target:goal};
  const direction=ph<goal?'up':'down',key=product==='auto'?direction:product;
  if(!phProducts[key])return {error:'product'};
  if(key!=='custom'&&phProducts[key].direction!==direction)return {error:'direction',direction};
  if(key==='custom'){
    if(!Object.hasOwn(amountUnits,unit)||missing(labelDose)||Number(labelDose)<=0)return {error:'label',direction};
    const volumeUnit=labelVolumeUnit??'gal',base=volumeInGallons(labelVolume??10000,volumeUnit);
    const standardUnit=amountUnits[unit].kind==='weight'?'oz':'fl oz';
    const rate=convertAmount(labelDose,unit,standardUnit)*10000/base;
    if(!['gal','L'].includes(volumeUnit)||!Number.isFinite(rate)||rate<=0||rate>128+1e-8)return {error:'label',direction};
    const amount=rate*v/10000;
    return {amount,total:amount,rate,unit:standardUnit,direction,product:key,target:goal,metric:amount*amountUnits[standardUnit].factor,method:'measured',labelUnit:unit};
  }
  if(missing(ta)||Number(ta)<10||Number(ta)>400)return {error:'alkalinity',direction,product:key};
  if([cya,borates].some(missing)||Number(cya)<0||Number(cya)>200||Number(borates)<0||Number(borates)>100)return {error:'buffers',direction,product:key};
  const demand=phDemand({volume:v,current:ph,target:goal,ta:Number(ta),cya:Number(cya),borates:Number(borates)});
  if(demand.error)return {error:demand.error,direction,product:key};
  const p=phCatalog[key],molarMass=direction==='up'?105.9888:120.0603;
  const total=demand.moles*molarMass/p.strength/28.349523125;
  // Clorox Down: 40 oz/10k label maximum. Up/HTH: conservative per-addition caps
  // at their largest chart amounts; NOT claimed as manufacturer maxima.
  const amount=Math.min(total,p.additionCap*v/10000);
  return {amount,total,staged:total>amount+1e-8,rate:total*10000/v,unit:'oz',direction,product:key,target:goal,metric:amount*28.349523125,finalTA:demand.finalTA,method:'buffer'};
}

// Actionable starting amounts come from each product's own verified label chart.
// phDose above remains an optional, clearly separate chemistry estimate.
export function phLabelDose(input){
  const {volume,current,target=7.4,context='cleanup',product='auto'}=input;
  if([volume,current].some(missing))return {error:'numbers'};
  const v=Number(volume),ph=Number(current),goal=Number(target);
  if(v<500||v>100000||ph<6||ph>9||!oneDecimal(ph))return {error:'range'};
  if(missing(target)||goal<(context==='flood'?7.2:7)||goal>(['metal','balance'].includes(context)?7.8:7.5)||!oneDecimal(goal))return {error:'target'};
  if((context!=='metal'&&ph>=(context==='flood'?7.2:7)&&ph<=(context==='balance'?7.8:7.5))||Math.abs(ph-goal)<1e-8)return {amount:0,reason:'cleanup-range',target:goal};
  const direction=ph<goal?'up':'down',key=product==='auto'?direction:product;
  if(!phProducts[key])return {error:'product'};
  if(key!=='custom'&&phCatalog[key].direction!==direction)return {error:'direction',amount:0,product:key,direction,alternative:phLabelDose({...input,product:direction})};
  if(key==='custom')return phDose({...input,product});
  const p=phCatalog[key],band=p.bands.find(b=>ph>=b.min&&ph<=b.max);
  if(!band){
    const alternative=key==='hthDown'?phLabelDose({...input,product:'down'}):undefined;
    return {error:'unverified',product:key,direction,alternative:alternative&&!alternative.error?alternative:undefined};
  }
  const amount=band.rate*v/10000;
  return {amount,rate:band.rate,unit:'oz',metric:amount*28.349523125,product:key,direction,target:goal,method:'label'};
}

const calculatorKey=(context,animalCase)=>animalCase?'animalPHCalculator'
  :context==='metal'?'metalPHCalculator':context==='flood'?'floodPHCalculator'
  :context==='balance'?'balancePHCalculator':'phCalculator';

const measuredPHField=key=>['current','ta','cya'].includes(key);

function casePHReading(dataset){
  if(!dataset?.phCase)return;
  return {caseKey:dataset.phCase,ph:dataset.phMeasured,ta:dataset.phMeasuredTa,cya:dataset.phMeasuredCya,target:dataset.phDefaultTarget};
}

function matchingPHDraft(state,caseKey){
  const draft=state.phTreatmentCalculator;
  return draft?.caseKey===caseKey?draft??{}:{};
}

function valuesFor(state,context='cleanup',animalCase,caseReading){
  const labelVolumeUnit=volumeUnitForCountry(state.settings.country);
  const labelDefaults={labelVolumeUnit,labelVolume:'',unit:labelVolumeUnit==='L'?'g':'oz'};
  if(caseReading){
    const saved=matchingPHDraft(state,caseReading.caseKey);
    const volume=saved.volume??state.settings.volumeGallons??'';
    return {target:caseReading.target??7.4,product:'auto',borates:0,labelDose:'',...(saved.labelDose&&saved.labelVolume==null?{labelVolume:10000,labelVolumeUnit:'gal',unit:'oz'}:labelDefaults),...saved,
      current:caseReading.ph??'',ta:caseReading.ta??'',cya:caseReading.cya??'',volume:Number(volume)>100000?'':volume,context};
  }
  const latest=[...(state.tests??[])].sort((a,b)=>String(b.sampleAt).localeCompare(String(a.sampleAt)))[0];
  const draft=state[calculatorKey(context,animalCase)];
  const saved=animalCase&&draft?.caseKey!==animalCase?{}:draft??{};
  const product=animalCase?saved.product??'':saved.catalogRevision===2||saved.product==='custom'?saved.product??'auto':'auto';
  const volume=saved.volume??state.settings.volumeGallons??(animalCase?'':15000);
  return {current:animalCase?'':latest?.readings?.ph??'',target:context==='metal'?'':7.4,ta:latest?.readings?.ta??'',cya:latest?.readings?.cya??0,borates:0,labelDose:'',...(saved.labelDose&&saved.labelVolume==null?{labelVolume:10000,labelVolumeUnit:'gal',unit:'oz'}:labelDefaults),...saved,volume:Number(volume)>100000?(animalCase?'':15000):volume,product,catalogRevision:2,calculationRevision:3,context};
}

export function phCalculator(state,escape,{context='cleanup',idPrefix,animalCase,caseReading}={}){
  const s=(en,es)=>state.lang==='en'?en:es,v=valuesFor(state,context,animalCase,caseReading),metal=context==='metal',flood=context==='flood',balance=context==='balance',prefix=idPrefix??(flood?'flood-ph-calc':metal?'metal-ph-calc':'ph-calc');
  const volume=volumeInputForCountry(state.settings.country,state.lang,v.volume,100000,500);
  const control=(key,label,unit,min,max,step)=>{
    const value=key==='volume'?volume.value:v[key];
    const labelField=['labelDose','labelVolume'].includes(key);
    const locked=caseReading&&measuredPHField(key);
    return `<div class="calc-control"><label for="${prefix}-${key}">${label}</label><div class="input-unit"><input id="${prefix}-${key}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" data-ph-field="${key}" ${locked?'readonly ':''}value="${escape(value)}"><small>${unit}</small></div>${animalCase||locked||labelField?'':`<input type="range" min="${min}" max="${max}" step="${step}" value="${escape(value||min)}" data-ph-field="${key}" aria-label="${label}">`}</div>`;
  };
  const sample=caseReading?`data-ph-case="${escape(caseReading.caseKey)}" data-ph-measured="${escape(v.current)}" data-ph-measured-ta="${escape(v.ta)}" data-ph-measured-cya="${escape(v.cya)}" data-ph-default-target="${escape(caseReading.target??7.4)}"`:'';
  const volumeHint=state.settings.volumeGallons&&Number(state.settings.volumeGallons)<=100000?s('Your saved pool volume is filled in; check it below.','Se rellena el volumen guardado; compruébalo abajo.'):animalCase||caseReading?s('Enter your actual pool volume.','Introduce el volumen real de la piscina.'):s('Replace the example with your actual pool volume.','Sustituye el ejemplo por el volumen real de tu piscina.');
  const bufferHint=caseReading?s('This uses pH, alkalinity, and CYA from the test saved for this step. If you did not test for borates, the estimate uses 0.','Se usan el pH, la alcalinidad y el CYA del análisis guardado para este paso. Si no mediste los boratos, se estima con 0.'):s('Saved CYA is used when available; otherwise CYA and borates assume 0.','Se usa el CYA guardado si existe; si no, CYA y boratos suponen 0.');
  return `<details class="dose-disclosure"><summary>${s('Help me adjust pH','Ayúdame a ajustar el pH')}</summary>
    <section class="chlorine-calculator ph-calculator" data-ph-calculator data-ph-context="${context}" ${animalCase?`data-animal-dose-case="${escape(animalCase)}"`:''} ${sample} aria-labelledby="${prefix}-heading">
      <div class="calc-heading"><div><p class="eyebrow">${s('pH ADJUSTMENT','AJUSTE DE pH')}</p><h3 id="${prefix}-heading">${s('How much pH product to add','Cuánto producto de pH añadir')}</h3></div><span class="calc-target" data-ph-target>${s('Target pH','pH objetivo')}: ${escape(v.target)}</span></div>
      <p class="muted calc-context">${flood?s('For floodwater treatment, confirm pH 7.2–7.5 before raising chlorine. ','Para el tratamiento por inundación, confirma pH 7,2–7,5 antes de subir el cloro. '):metal?s('Enter the starting pH required by your metal-treatment label as the target. Add products separately and retest before starting treatment. ','Introduce como objetivo el pH inicial que exige la etiqueta del tratamiento de metales. Añade los productos por separado y vuelve a medir antes de empezar. '):''}${s('Start with the dose on your product label. Use your pool size and current pH. Let the product mix for the time on the label. Then test again before adding more.','Empieza con la dosis de la etiqueta de tu producto. Usa el volumen de la piscina y el pH actual. Respeta el tiempo de mezcla indicado. Después, vuelve a medir antes de añadir más.')} ${volumeHint}</p>
      <ul class="treatment-bullets calc-input-guide" aria-label="${s('What you need','Qué necesitas')}">
        <li>${s('Your pool volume and a fresh pH result.','El volumen de tu piscina y un resultado reciente de pH.')}</li>
        <li>${s('The target pH from your treatment plan.','El pH objetivo de tu plan de tratamiento.')}</li>
        <li>${s('The exact product and directions on its label.','El producto exacto y las instrucciones de su etiqueta.')}</li>
      </ul>
      <label class="calc-product">${s('pH product','Producto de pH')}<select data-ph-field="product">${animalCase?`<option value="">${s('Select the exact product','Elige el producto exacto')}</option>`:''}${Object.entries(phProducts).filter(([key])=>!animalCase||key!=='auto').map(([key,p])=>`<option value="${key}" ${v.product===key?'selected':''}>${escape(p.name[state.lang])}${p.direction?s(p.direction==='up'?' (raises pH)':' (lowers pH)',p.direction==='up'?' (sube el pH)':' (baja el pH)'):''}</option>`).join('')}</select></label>
      <div class="calc-controls ph-controls ph-main-controls">${control('current',s('Starting pH (your test result)','pH inicial (resultado del análisis)'),'pH',6,9,.1)}${control('target',s('Target pH','pH objetivo'),'pH',flood?7.2:7,metal||balance?7.8:7.5,.1)}${control('volume',s('Pool volume','Volumen de la piscina'),volume.label,volume.min,volume.max,volume.step)}</div>
      <div data-ph-custom ${v.product==='custom'?'':'hidden'}><p class="calc-footnote">${s('I have not verified a dose for another product. Enter its label dose, or the dose from an acid/base-demand test that matches your starting and target pH. Select its matching unit.','No he verificado una dosis para otro producto. Introduce la dosis de su etiqueta o de una prueba de demanda de ácido/base que corresponda al pH inicial y objetivo. Elige la unidad correspondiente.')}</p><div class="calc-controls ph-controls">${control('labelDose',s('Amount on the label','Cantidad en la etiqueta'),'',
        0,100000,'any')}<div class="calc-control ph-unit-control"><label for="${prefix}-unit">${s('Label unit','Unidad de etiqueta')}</label><select id="${prefix}-unit" data-ph-field="unit">${Object.entries(amountUnits).map(([key,{label}])=>`<option value="${key}" ${v.unit===key?'selected':''}>${s(...label)}</option>`).join('')}</select></div>
        ${control('labelVolume',s('Water volume on the label','Volumen de agua en la etiqueta'),'',0,1000000,'any')}<div class="calc-control"><label for="${prefix}-labelVolumeUnit">${s('Label volume unit','Unidad de volumen en la etiqueta')}</label><select id="${prefix}-labelVolumeUnit" data-ph-field="labelVolumeUnit"><option value="gal" ${v.labelVolumeUnit==='gal'?'selected':''}>US gal</option><option value="L" ${v.labelVolumeUnit==='L'?'selected':''}>L</option></select></div></div></div>
      <div class="calc-summary ph-summary" data-ph-result aria-live="polite" aria-atomic="true"></div>
      <div class="calc-footnote ph-instructions" data-ph-next></div><div class="ph-product-match" data-ph-product hidden></div>
      <details class="calc-footnote ph-buffers" data-ph-model-wrap><summary>${s('Optional pH estimate (use the label to dose)','Estimación del pH (usa la dosis de la etiqueta)')}</summary><p>${s('Use the starting dose on your label. Then retest. The estimate assumes water at 77°F (25°C). Salt, air in the water, temperature, and water balance can change the result.','Usa la dosis inicial de la etiqueta y vuelve a medir. La estimación supone que el agua está a 25 °C (77 °F). La sal, el aire, la temperatura y el equilibrio del agua pueden cambiar el resultado.')} ${bufferHint}</p><div class="calc-controls ph-controls">${control('ta',s('Total alkalinity (your test result)','Alcalinidad total (resultado del análisis)'),'ppm',10,400,1)}${control('cya',s('CYA / stabilizer','CYA / estabilizante'),'ppm',0,200,1)}${control('borates',s('Borates (as boron)','Boratos (como boro)'),'ppm',0,100,1)}</div><p data-ph-model></p></details>
      <details class="calc-footnote"><summary>${s('Verified label charts for 10,000 gallons','Tablas verificadas para 10.000 galones')}</summary><p>${s('Amounts are ounces by weight. Use the same granular formula and active strength, regardless of bag size. These charts give a starting dose, not a guaranteed final pH.','Las cantidades son onzas de peso. Usa la misma fórmula granulada y concentración, independientemente del tamaño de la bolsa. Las tablas dan una dosis inicial, no un pH final garantizado.')}</p>${Object.values(phCatalog).map(p=>`<h4>${escape(p.name[state.lang])}</h4><div class="dose-table-wrap"><table class="dose-table"><thead><tr><th>pH</th><th>${s('oz / 10,000 gal','oz / 10.000 gal')}</th></tr></thead><tbody>${p.bands.map(b=>`<tr><td>${b.min===0?s('Below 6.5','Menos de 6,5'):b.max===14?s('Above 8.4','Más de 8,4'):b.min.toFixed(1)+'–'+b.max.toFixed(1)}</td><td>${b.rate}</td></tr>`).join('')}</tbody></table></div><p>${p.application[state.lang]} ${p.retest[state.lang]}</p>`).join('')}</details>
    </section></details>`;
}

export function refreshPHCalculators(root,state,changed){
  const volume=volumeInputForCountry(state.settings.country,state.lang,null,100000,500);
  const metric=volume.unit==='L';
  if(changed?.dataset.phField==='volume'&&Number(changed.value)>volume.max)changed.value=String(volume.max);
  if(changed?.dataset.phField){
    const dataset=changed.closest?.('[data-ph-calculator]')?.dataset;
    const context=dataset?.phContext??'cleanup',animalCase=dataset?.animalDoseCase;
    const caseReading=casePHReading(dataset),field=changed.dataset.phField;
    const value=field==='volume'&&volume.unit==='L'?String(gallonsFromInput(changed.value,volume.unit,100000)):changed.value;
    if(caseReading){
      const {caseKey}=caseReading;
      if(!measuredPHField(field))state.phTreatmentCalculator={...matchingPHDraft(state,caseKey),caseKey,[field]:value};
    }else{
      const key=calculatorKey(context,animalCase);
      state[key]={...valuesFor(state,context,animalCase),...(animalCase?{caseKey:animalCase}:{}),[field]:value};
    }
  }
  const s=(en,es)=>state.lang==='en'?en:es;
  const f=n=>new Intl.NumberFormat(state.lang,{maximumFractionDigits:1}).format(n);
  for(const el of root.querySelectorAll('[data-ph-calculator]')){
  const caseReading=casePHReading(el.dataset);
  const context=el.dataset?.phContext??'cleanup',metal=context==='metal',flood=context==='flood',balance=context==='balance',v=valuesFor(state,context,el.dataset?.animalDoseCase,caseReading),d=phLabelDose(v);
  const weight=n=>n>=16?`${Math.floor(n/16)} lb ${f(n%16)} oz`:`${f(n)} oz`;
  const switchButton=key=>`<button type="button" class="button secondary small" data-action="ph-product" data-value="${key}">${s('Use','Usar')} ${phCatalog[key].name[state.lang]}</button>`;
  const amountHTML=(dose,alternative=false)=>{
    const p=phProducts[dose.product],name=dose.product==='custom'?s('your product','tu producto'):p.name[state.lang];
    const amount=dose.labelUnit
      ? `${f(convertAmount(dose.amount,dose.unit,dose.labelUnit))} ${s(...amountUnits[dose.labelUnit].label)}`
      : displayDose(dose.amount,dose.unit,metric,state.lang);
    const equivalent=dose.labelUnit===dose.unit||!dose.labelUnit
      ? metric&&dose.labelUnit==null?displayDose(dose.amount,dose.unit,false,state.lang)
        : dose.unit==='oz'?`${weight(dose.amount)} · ≈ ${f(dose.metric>=1000?dose.metric/1000:dose.metric)} ${dose.metric>=1000?'kg':'g'}`:`≈ ${f(dose.metric)} mL`
      : '';
    return `<span>${s(alternative?'If you switch to':'Starting dose for',alternative?'Si cambias a':'Dosis inicial de')} ${name}</span><strong>${s('Add','Añade')} ${amount}</strong>${equivalent?`<small>${equivalent}</small>`:''}<small>${s('For','Para')} ${f(volumeFromGallons(v.volume,volume.unit))} ${metric?'L':'gal'} · pH ${f(Number(v.current))} → ${s('target','objetivo')} ${f(Number(v.target))}</small>${!metric&&!dose.labelUnit?`<small>${f(dose.rate)} ${dose.unit} × (${f(Number(v.volume))} ÷ 10,000) = ${f(dose.amount)} ${dose.unit}</small>`:''}<p class="ph-uncertainty">${s('This is a starting dose. I cannot confirm it will reach pH','Es una dosis inicial. No puedo confirmar que alcance un pH de')} ${f(Number(v.target))} ${s('in one addition. Circulate and retest before adding more.','con una sola adición. Haz circular y vuelve a medir antes de añadir más.')}</p>${alternative?switchButton(dose.product):''}`;
  };
    if(changed)for(const input of el.querySelectorAll('[data-ph-field]'))if(input!==changed||caseReading&&measuredPHField(input.dataset.phField))input.value=input.dataset.phField==='volume'?volumeFromGallons(v.volume,volume.unit):v[input.dataset.phField];
    const select=el.querySelector('select[data-ph-field="product"]'),needed=Number(v.current)<Number(v.target)?'up':'down';
    for(const option of select?.options??[])option.disabled=!missing(v.current)&&!missing(v.target)&&phCatalog[option.value]&&phCatalog[option.value].direction!==needed;
    el.querySelector('[data-ph-custom]').hidden=v.product!=='custom';
    el.querySelector('[data-ph-target]').textContent=s('Target pH','pH objetivo')+': '+v.target;
    const result=el.querySelector('[data-ph-result]'),next=el.querySelector('[data-ph-next]');
    const messages={numbers:s('Enter your pool volume and starting pH test result.','Introduce el volumen y el resultado de pH inicial.'),range:s('Use a volume within the range shown and a starting pH of 6.0–9.0, to one decimal place.','Usa un volumen dentro del intervalo indicado y un pH inicial de 6,0–9,0 con un decimal.'),target:balance?s('Choose a pH target within 7.0–7.8 and check the product’s starting conditions.','Elige un objetivo entre 7,0 y 7,8 y comprueba las condiciones iniciales del producto.'):flood?s('Choose a pH target of 7.2–7.5 for floodwater treatment.','Elige un pH objetivo de 7,2–7,5 para el tratamiento por inundación.'):metal?s('Enter the starting pH required by your metal-treatment label (7.0–7.8).','Introduce el pH inicial exigido por la etiqueta del tratamiento de metales (7,0–7,8).'):s('Choose a target pH of 7.0–7.5 for this cleanup step.','Elige un pH objetivo de 7,0–7,5 para este paso de limpieza.'),product:s('Choose a product from the list.','Elige un producto de la lista.'),label:s('Use a label dose that matches your starting and target pH. Enter its amount and water volume with their units.','Introduce la cantidad y el volumen de agua de la etiqueta con sus unidades, según el pH inicial y objetivo.')};
    if(d.error==='direction'){
      const selected=phCatalog[d.product];
      result.innerHTML=`<strong>${s('Add 0 oz of','Añade 0 oz de')} ${selected.name[state.lang]}</strong><p>${s('Your pH needs to go','Tu pH necesita')} ${d.direction==='down'?s('down. This product raises pH, so it would make the problem worse.','bajar. Este producto sube el pH y empeoraría el problema.'):s('up. This product lowers pH, so it would make the problem worse.','subir. Este producto baja el pH y empeoraría el problema.')}</p>${d.alternative&&!d.alternative.error?amountHTML(d.alternative,true):s('<p>I cannot verify a starting dose for the required product at this reading.</p>','<p>No puedo verificar una dosis inicial del producto necesario para este valor.</p>')}`;
    }else if(d.error==='unverified'){
      result.innerHTML=`<p>${s('I cannot verify a label dose for','No puedo verificar una dosis de etiqueta para')} ${phCatalog[d.product].name[state.lang]} ${s('at pH','con pH')} ${f(Number(v.current))}. ${d.product==='hthDown'?s('Its chart starts at pH 8.0.','Su tabla empieza en pH 8,0.'):s('The reviewed label does not cover this adjustment. Use an acid/base-demand test and enter its measured dose under “Another product.”','La etiqueta revisada no cubre este ajuste. Usa una prueba de demanda de ácido/base e introduce su dosis medida en «Otro producto».')}</p>${d.alternative?amountHTML(d.alternative,true):''}`;
    }else if(d.error)result.textContent=messages[d.error];
    else if(d.amount===0)result.innerHTML=`<strong>${s('No pH adjustment needed','No hace falta ajustar el pH')}</strong><p>${balance?s('Your pH is within the existing 7.0–7.8 screening range. Check your pool and product guidance before another adjustment.','Tu pH está en el rango de referencia actual 7,0–7,8. Comprueba las indicaciones de tu piscina y producto antes de otro ajuste.'):flood?s('Your pH is already within 7.2–7.5 for floodwater treatment.','Tu pH ya está entre 7,2 y 7,5 para el tratamiento por inundación.'):metal?s('Your pH matches the target you entered. Confirm it meets the treatment label.','Tu pH coincide con el objetivo introducido. Confirma que cumple la etiqueta del tratamiento.'):s('Your pH is already within 7.0–7.5 for this cleanup step.','Tu pH ya está entre 7,0 y 7,5 para este paso de limpieza.')}</p>`;
    else result.innerHTML=amountHTML(d);
    const actionable=d.error?d.alternative:d,product=phCatalog[actionable?.product],match=el.querySelector('[data-ph-product]');
    match.hidden=!product||!actionable?.amount;
    if(!match.hidden){
      const caption=product.url?s('View product','Ver producto'):s('View manufacturer instructions','Consulta las instrucciones del fabricante');
      match.innerHTML=`<img src="./shop-photos/${product.image}.webp" width="120" height="120" alt="${product.name[state.lang]}"><div><p class="shop-kind">${product.kind[state.lang]}</p><h4>${product.name[state.lang]}</h4><a class="button secondary small" href="${product.url??product.manufacturer}" target="_blank" rel="noopener">${caption}</a></div>`;
    }
    if(product&&actionable.amount){
      next.innerHTML=`<h4>${s('How to add','Cómo añadir')} ${product.name[state.lang]}</h4><ol><li>${s('Check total alkalinity first, then weigh','Comprueba primero la alcalinidad total y pesa')} ${metric?displayDose(actionable.amount,actionable.unit,true,state.lang):f(actionable.amount)+' oz'} ${s('of','de')} ${product.name[state.lang]}.</li><li>${product.application[state.lang]}</li><li>${product.retest[state.lang]}</li></ol><p>${balance?s('Retest pH and total alkalinity. Stop once the readings meet your pool and product guidance. Use the new measured pH before another dose.','Vuelve a medir pH y alcalinidad total. Para cuando cumplan las indicaciones de tu piscina y producto. Usa el pH nuevo antes de otra dosis.'):flood?s('Retest and confirm pH 7.2–7.5 before raising chlorine or starting the 28-hour treatment.','Vuelve a medir y confirma pH 7,2–7,5 antes de subir el cloro o empezar el tratamiento de 28 horas.'):metal?s('Retest and confirm the pH meets your metal-treatment label before starting treatment.','Vuelve a medir y confirma que el pH cumple la etiqueta antes de empezar el tratamiento de metales.'):s('Once retested pH is 7.0–7.5, stop adjusting pH for this cleanup step. If another dose is needed, use the new pH reading in the calculator.','Cuando el pH medido esté entre 7,0 y 7,5, deja de ajustarlo para este paso de limpieza. Si hace falta otra dosis, introduce el nuevo pH en la calculadora.')}</p>`;
    }else next.innerHTML=actionable?.product==='custom'&&!actionable.error?s('<p>Add this measured dose separately from chlorine. Use its stated mixing interval, then retest before another dose.</p>','<p>Añade esta dosis medida por separado del cloro. Usa su intervalo de mezcla y vuelve a medir antes de otra dosis.</p>'):'';
    const modelWrap=el.querySelector('[data-ph-model-wrap]'),model=el.querySelector('[data-ph-model]');
    modelWrap.hidden=v.product==='custom'||d.amount===0&&!d.error;
    const estimate=phDose({...v,product:actionable?.product??v.product});
    if(estimate.error||!estimate.total)model.textContent=s('A target estimate requires valid total alkalinity, CYA, and borate readings. I cannot confirm an exact dose from the product label.','La estimación necesita valores válidos de alcalinidad total, CYA y boratos. No puedo confirmar una dosis exacta con la etiqueta.');
    else model.textContent=s('Estimated total toward the target: ','Total estimado para el objetivo: ')+displayDose(estimate.total,estimate.unit,metric,state.lang)+s('. This is not a verified manufacturer dose. Add only the starting dose on the label. Then retest.','. No es una dosis verificada del fabricante. Añade solo la dosis inicial de la etiqueta. Luego vuelve a medir.');
  }
}
