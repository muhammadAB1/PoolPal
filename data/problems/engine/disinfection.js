// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {validRecoveryPlan} from './recovery-plan.js';
import {toCelsius,toFahrenheit,volumeUnitForCountry} from './pool-units.js';
export function recordedFilterCleanup(record){
 const {filterCleanupKey,id}=record.assessment;
 const step=filterCleanupKey??id+'-4';
 return record.contactEvidence?.contactFilter==='on'||record.checked?.includes(step)===true;
}

export function checkDisinfection(protocol,evidence,now=Date.now(),sampleAt){
  if(!protocol)return {accepted:true};
  const e=evidence??{};
  const start=Date.parse(e.contactStart),end=Date.parse(e.contactEnd);
  if(!Number.isFinite(start)||!Number.isFinite(end)||end>now||start>end)return {accepted:false,error:'times'};
  if(end-start<protocol.minutes*60000)return {accepted:false,error:protocol.scope==='animal-raccoon'?'raccoonDuration':'duration'};
  if(protocol.scope==='animal-raccoon'){
    if(e.contactConfirmed!=='on'||e.contactFilter!=='on')return {accepted:false,error:'raccoonConfirmation'};
    if(sampleAt!=null&&!(Date.parse(sampleAt)>end))return {accepted:false,error:'sample'};
    return {accepted:true,start,end};
  }
  const read=key=>e[key]==null||e[key]===''?NaN:Number(e[key]);
  const minTemp=Number.isFinite(read('contactTempC'))?toFahrenheit(read('contactTempC')):read('contactTempF');
  if(![read('contactStartFC'),read('contactEndFC')].every(n=>Number.isFinite(n)&&n>=protocol.fc&&n<=50))return {accepted:false,error:'chlorine'};
  const minPH=protocol.phMin??7,maxPH=protocol.phMax??7.5;
  const phInRange=value=>value>=minPH&&value<=maxPH;
  if(!phInRange(read('contactPH'))||protocol.verifyEndPH&&!phInRange(read('contactEndPH')))
    return {accepted:false,error:protocol.scope==='spa-stool'?'spaConditions':'conditions'};
  if(['sewage','flood'].includes(protocol.scope)){
    if(!(read('contactCYA')>=protocol.cyaMin&&read('contactCYA')<=protocol.cyaMax))return {accepted:false,error:'cya'};
    if(!(minTemp>=toFahrenheit(protocol.tempMin)&&minTemp<=110))return {accepted:false,error:'temperature'};
  }
  if(protocol.scope==='animal'&&e.contactEndPH!=null&&!(read('contactEndPH')>=7&&read('contactEndPH')<=7.5))return {accepted:false,error:'conditions'};
  if(protocol.scope==='animal'){
    if(!(minTemp>=toFahrenheit(protocol.tempMin)&&minTemp<=110))return {accepted:false,error:'temperature'};
  }
  if(protocol.scope==='flood'){
    if(e.flowReview||!validRecoveryPlan(e.recoveryPlan,'flood')||e.recoveryPlan.method!=='timed')return {accepted:false,error:'confirmation'};
    if(e.contactStartRegistered!=='on'||e.floodSource!=='assessed'||e.floodDebris!=='on'||e.floodSafe!=='on')return {accepted:false,error:'start'};
    if(!(read('contactEndPH')>=7.2&&read('contactEndPH')<=7.5))return {accepted:false,error:'conditions'};
    if(!(read('contactEndTempF')>=77&&read('contactEndTempF')<=110))return {accepted:false,error:'temperature'};
    if(!Array.isArray(e.checks)||!e.checks.length||!e.checks.every(c=>Date.parse(c.at)>start&&Date.parse(c.at)<end&&c.fc>=20&&c.fc<=50&&c.ph>=7.2&&c.ph<=7.5&&c.temp>=77&&c.temp<=110&&c.flow===true))return {accepted:false,error:'checks'};
  }
  if(e.contactConfirmed!=='on'||e.contactEquipment!=='on')return {accepted:false,error:'confirmation'};
  if(sampleAt!=null&&(!Number.isFinite(Date.parse(sampleAt))||Date.parse(sampleAt)<end))return {accepted:false,error:'sample'};
  if(sampleAt!=null&&protocol.needsFilter&&e.contactFilter!=='on')return {accepted:false,error:'filter'};
  return {accepted:true,start,end};
}

export function disinfectionFields(protocol,{lang,escape,values={},verification=false,country}){
  const s=(en,es)=>lang==='en'?en:es;
  const sewage=protocol.scope==='sewage';
  if(protocol.scope==='animal-raccoon')return `<fieldset class="disinfection-fields">
    <legend>${s('Record the filter run and backwash','Registra la filtración y el contralavado')}</legend>
    <div class="context-grid">
      <label>${s('Filter started after removal','Inicio de la filtración tras la retirada')}<input name="contactStart" type="datetime-local" step="1" value="${escape(values.contactStart)}"></label>
      <label>${s('Backwash finished','Fin del contralavado')}<input name="contactEnd" type="datetime-local" step="1" value="${escape(values.contactEnd)}"></label>
    </div>
    <div class="button-group"><button type="button" class="text-button" data-action="contact-now" data-value="contactStart">${s('Use now as start time','Usa ahora como hora de inicio')}</button><button type="button" class="text-button" data-action="contact-now" data-value="contactEnd">${s('Use now as end time','Usa ahora como hora de fin')}</button></div>
    <label class="check-row"><input name="contactConfirmed" type="checkbox" ${values.contactConfirmed==='on'?'checked':''}><span>${s('The filter ran for at least 24 hours before I started backwashing.','El filtro funcionó al menos 24 horas antes de empezar el contralavado.')}</span></label>
    <label class="check-row"><input name="contactFilter" type="checkbox" ${values.contactFilter==='on'?'checked':''}><span>${s('I finished backwashing and handled the filter material as directed.','Terminé el contralavado y seguí las indicaciones para el material filtrante.')}</span></label>
  </fieldset>`;
  const animal=protocol.scope==='animal';
  const fields=[
    ['contactStart',s('Contact period started','Inicio del periodo de contacto'),'datetime-local','',null,null],
    ['contactEnd',s('Contact period ended','Fin del periodo de contacto'),'datetime-local','',null,null],
    ['contactStartFC',s('Free chlorine at start','Cloro libre al inicio'),'number','ppm',protocol.fc,50],
    ['contactEndFC',s('Free chlorine at end','Cloro libre al final'),'number','ppm',protocol.fc,50],
    ['contactPH',s('pH at start','pH al inicio'),'number','pH',protocol.phMin??7,protocol.phMax??7.5],
  ];
  if(sewage)fields.push(['contactCYA',s('Measured CYA before treatment','CYA medido antes del tratamiento'),'number','ppm',protocol.cyaMin,protocol.cyaMax]);
  if(animal||protocol.verifyEndPH)fields.push(['contactEndPH',s('pH at end','pH al final'),'number','pH',protocol.phMin??7,protocol.phMax??7.5]);
  if(sewage||animal){
    const useCelsius=country?volumeUnitForCountry(country)==='L':animal&&lang==='es-ES';
    const temperatureField=useCelsius?'contactTempC':'contactTempF';
    const otherTemp=values[useCelsius?'contactTempF':'contactTempC'];
    if((values[temperatureField]==null||values[temperatureField]==='')&&otherTemp!=null&&otherTemp!==''&&Number.isFinite(Number(otherTemp))){
      values={...values,[temperatureField]:(useCelsius?toCelsius(otherTemp):toFahrenheit(otherTemp)).toFixed(1)};
    }
    fields.push([temperatureField,s('Minimum water temperature during treatment','Temperatura mínima del agua durante el tratamiento'),'number',useCelsius?'°C':'°F',useCelsius?25:77,useCelsius?43.3:110]);
  }
  return `<fieldset class="disinfection-fields"><legend>${s('Record the disinfection period','Registra el periodo de desinfección')}</legend>
    <p>${s('Enter measured values and actual times. The full contact period starts only after chlorine has mixed and both free chlorine and pH meet the targets. Keep checking chlorine at several locations during treatment.','Introduce valores medidos y horas reales. El periodo completo empieza cuando el cloro se ha mezclado y el cloro libre y el pH alcanzan sus objetivos. Sigue midiendo cloro en varios puntos durante el tratamiento.')}</p>
    <div class="context-grid">${fields.map(([name,label,type,unit,min,max])=>`<label>${label}${unit?' ('+unit+')':''}<input name="${name}" type="${type}" ${type==='number'?`min="${min}" max="${max}" step="0.1" inputmode="decimal"`:'step="1"'} value="${escape(values[name])}"></label>`).join('')}</div>
    <div class="button-group"><button type="button" class="text-button" data-action="contact-now" data-value="contactStart">${s('Use now as start time','Usar ahora como hora de inicio')}</button><button type="button" class="text-button" data-action="contact-now" data-value="contactEnd">${s('Use now as end time','Usar ahora como hora de fin')}</button></div>
    <label class="check-row"><input name="contactEquipment" type="checkbox" ${values.contactEquipment==='on'?'checked':''}><span>${sewage?s('My high-range chlorine/pH method is suitable for 20 ppm, the finish/equipment and liquid chlorine product permit this treatment, and the pump is electrically safe.','Mi método de cloro/pH de rango alto sirve con 20 ppm, el revestimiento/equipo y el cloro líquido admiten este tratamiento y la bomba es segura eléctricamente.'):animal?s('I used a suitable chlorine and pH test. If I added chlorine, I used a compatible pool product and followed its label.','Usé una prueba adecuada de cloro y pH. Si añadí cloro, usé un producto compatible con mi piscina y seguí la etiqueta.'):s('I used a suitable chlorine/pH test and a compatible liquid pool chlorine product.','Usé una prueba adecuada de cloro/pH y cloro líquido compatible con la piscina.')}</span></label>
    <label class="check-row"><input name="contactConfirmed" type="checkbox" ${values.contactConfirmed==='on'?'checked':''}><span>${s('Throughout the full period, filtration ran continuously, free chlorine stayed at or above '+protocol.fc+' ppm, and pH stayed within the treatment range.','Durante todo el periodo, la filtración fue continua, el cloro libre se mantuvo en al menos '+protocol.fc+' ppm y el pH se mantuvo en el rango del tratamiento.')}${sewage||animal?s(' Water also stayed at least 77°F (25°C), and I repeatedly checked the readings.',' El agua también se mantuvo a 25 °C (77 °F) o más y comprobé los valores repetidamente.'):''}</span></label>
    ${verification&&protocol.needsFilter?`<label class="check-row"><input name="contactFilter" type="checkbox" ${values.contactFilter==='on'?'checked':''}><span>${sewage?s('After disinfection, I completed the filter-specific cleaning and media replacement in this plan and collected the contaminated waste water.','Después de desinfectar, completé la limpieza y el cambio de material indicados para mi filtro y recogí el agua residual contaminada.'):s('After disinfection, I cleaned or backwashed the filter to waste without returning the wash water to the pool.','Después de desinfectar, limpié o contralavé el filtro desechando el agua de lavado sin devolverla a la piscina.')}</span></label>`:''}
  </fieldset>`;
}

export function disinfectionError(error,lang){
  const messages={
    cya:['This 28-hour plan requires measured stabilizer (CYA) of 0–15 ppm. A higher or unknown result cannot use this plan.','Este plan de 28 horas requiere estabilizante (CYA) medido de 0–15 ppm. Un resultado superior o desconocido no permite usar este plan.'],
    temperature:['This disinfection schedule requires water at least 77°F (25°C) throughout the contact period.','Este tiempo de desinfección requiere agua a 25 °C (77 °F) o más durante todo el periodo.'],
    times:['Enter real start and end times that have already passed.','Introduce horas reales de inicio y fin que ya hayan pasado.'],
    raccoonDuration:['Record at least 24 hours of filtration before backwashing. Keep the pool closed until the filter cleanup is complete.','Registra al menos 24 horas de filtración antes del contralavado. Mantén la piscina cerrada hasta terminar la limpieza del filtro.'],
    raccoonConfirmation:['Confirm the filter ran for at least 24 hours before backwashing and that you finished the filter cleanup.','Confirma que el filtro funcionó al menos 24 horas antes del contralavado y que terminaste la limpieza del filtro.'],
    duration:['The full required contact period has not been recorded yet. Keep the pool closed and complete it.','Aún no se ha registrado el periodo completo de contacto. Mantén la piscina cerrada y complétalo.'],
    chlorine:['Both chlorine readings must meet the disinfection target. If chlorine fell below it during treatment, restore it and restart the full period.','Ambas lecturas de cloro deben alcanzar el objetivo de desinfección. Si bajó durante el tratamiento, recupéralo y empieza el periodo completo de nuevo.'],
    conditions:['Maintain pH 7.0–7.5 for the full contact period. Adjust it separately, let it mix, and confirm both pH and chlorine before restarting the timer.','Mantén el pH entre 7,0 y 7,5 durante todo el periodo. Ajústalo por separado, deja mezclar y confirma pH y cloro antes de reiniciar el tiempo.'],
    spaConditions:['Record pH from 7.0 to 7.8 at both the start and end of the hot tub treatment. Restart the full period if pH goes outside that range.','Registra un pH entre 7,0 y 7,8 al inicio y al final del tratamiento. Si sale de ese rango, reinicia el periodo completo.'],
    confirmation:['Confirm the suitable test, compatible chlorine product, continuous filtration, and maintained chlorine and pH.','Confirma el análisis adecuado, el cloro compatible, la filtración continua y el mantenimiento del cloro y el pH.'],
    sample:['Take the final verification sample after the disinfection period ends.','Toma la muestra final de verificación después de terminar la desinfección.'],
    filter:['Clean or backwash the filter after disinfection before final verification.','Limpia o contralava el filtro tras desinfectar y antes de la verificación final.'],
  };
  return (messages[error]??messages.confirmation)[lang==='en'?0:1];
}
