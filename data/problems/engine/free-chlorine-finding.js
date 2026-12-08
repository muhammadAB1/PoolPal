// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});
export const chlorineReadingNeeded=tr('Your chlorine level needs checking','Hay que comprobar el nivel de cloro');

export const chlorineFindingCopy={
 low:{
  title:tr('Your free chlorine is below target','El cloro libre está por debajo del objetivo'),
  reason:tr('Your latest test shows less free chlorine than your pool needs. Free chlorine is the chlorine available to kill germs and help prevent algae.','El último análisis muestra menos cloro libre del que necesita tu piscina. El cloro libre ayuda a eliminar gérmenes y prevenir las algas.'),
  next:tr('Your treatment plan explains how much chlorine to add, how to circulate it, and when to test again.','El plan explica cuánto cloro añadir, cómo hacerlo circular y cuándo volver a medir.'),
 },
 within:{
  title:tr('Your free chlorine is within target','El cloro libre está dentro del objetivo'),
  reason:tr('Your latest free chlorine reading is within the range shown below. Keep your regular chlorine routine and check Swim Status separately.','El último valor de cloro libre está dentro del rango indicado abajo. Mantén tu rutina de cloro y comprueba por separado el estado del baño.'),
 },
 high:{
  title:tr('Your free chlorine is above target','El cloro libre está por encima del objetivo'),
  reason:tr('Your latest test shows more free chlorine than your pool’s target. Free chlorine is the chlorine available to kill germs and help prevent algae.','El último análisis muestra más cloro libre que el objetivo de tu piscina. El cloro libre ayuda a eliminar gérmenes y prevenir las algas.'),
  next:tr('Your treatment plan explains how to pause chlorine additions or reduce output and when to test again.','El plan explica cómo pausar las adiciones de cloro o reducir el aporte y cuándo volver a medir.'),
 },
 aboveLimit:{
  title:tr('Your free chlorine is above the swimming limit','El cloro libre supera el límite para el baño'),
  reason:tr('Your latest free chlorine reading exceeds the swimming limit used for your pool. Keep everyone out, pause chlorine additions, and follow the product label before testing again.','El último valor de cloro libre supera el límite de baño que se aplica a tu piscina. Impide el baño, pausa las adiciones de cloro y sigue la etiqueta antes de volver a medir.'),
  next:tr('Your treatment plan explains how to pause or reduce chlorine output and when to retest.','El plan explica cómo pausar o reducir el aporte de cloro y cuándo volver a medir.'),
 },
};

export const chlorineChartEvidence={
 within:tr('The color matched a level inside the chart’s measuring range. Use the ppm shown for that color to check your pool’s target.','El color coincidió con un nivel dentro del rango de la tabla. Usa las ppm de ese color para comprobar el objetivo de tu piscina.'),
 lowest:tr('The result was at the bottom of the chart. Use the number on your label. The lowest mark does not always mean zero.','El resultado quedó en la parte baja de la tabla. Usa el número de la etiqueta. La marca más baja no siempre significa cero.'),
 outside:tr('The result reached the top of the chart or went beyond it. The chart cannot tell how high the level is.','El resultado llegó al valor máximo de la tabla o lo superó. La tabla no permite saber cuánto subió el nivel.'),
 unreadable:tr('No color matched the chart closely enough to use a reading.','Ningún color coincidió lo suficiente con la tabla para usar el resultado.'),
 unknown:tr('There is no confirmed reading yet.','Aún no hay un valor confirmado.'),
};

export function chlorineLimits(entry,settings={}){
 const cya=entry?.readings?.cya;
 const stabilized=entry?.cyaMode==='yes'||cya>0;
 const stabilizerKnown=stabilized||entry?.cyaMode==='no';
 const screeningMin=stabilized||!stabilizerKnown?2:1;
 const swimmingMax=Number.isFinite(settings.fcMax)?settings.fcMax:4;
 const [low,high]=settings.ranges?.fc??[];
 const hasTarget=Number.isFinite(low)&&Number.isFinite(high)&&low>=1&&low<high;
 const minimum=Math.max(screeningMin,hasTarget?low:0);
 const maximum=Math.min(swimmingMax,hasTarget?high:swimmingMax);
 return {stabilized,stabilizerKnown,minimum,maximum,swimmingMax,hasTarget,valid:minimum<=maximum};
}

export function freeChlorineEvidence(entry,settings){
 const value=entry?.readings?.fc;
 if(!Number.isFinite(value)||value<0||value>50)return null;
 const limits=chlorineLimits(entry,settings);
 const kind=value>limits.swimmingMax?'aboveLimit':!limits.stabilizerKnown||!limits.valid?'check'
  :value<limits.minimum?'low':value>limits.maximum?'high':'within';
 return {value,sampleAt:entry.sampleAt,kind,...limits};
}

export function chlorineEvidenceMarkup(evidence,{lang,escape,timestamp}){
 if(!evidence||evidence.kind==='check')return '';
 const en=lang==='en';
 const format=new Intl.NumberFormat(lang,{maximumFractionDigits:3});
 const {value,minimum,maximum,swimmingMax,hasTarget,sampleAt,stabilizerKnown,stabilized}=evidence;
 const range=minimum<=maximum&&stabilizerKnown?(minimum===maximum?format.format(minimum):format.format(minimum)+(en?' to ':' a ')+format.format(maximum))+' ppm':null;
 const items=[
  [en?'Free chlorine':'Cloro libre',format.format(value)+' ppm'],
  ...(range?[[hasTarget?(en?'Pool target':'Objetivo de la piscina'):(en?'Screening range':'Rango de referencia'),range]]:[]),
  ...(evidence.kind==='aboveLimit'?[[en?'Swimming limit':'Límite para el baño',format.format(swimmingMax)+' ppm']]:[]),
  ...(stabilizerKnown?[[en?'Stabilizer (CYA)':'Estabilizante (CYA)',stabilized?(en?'Used or detected':'Usado o detectado'):(en?'None reported':'Sin estabilizante')]]:[]),
  ...(Number.isFinite(Date.parse(sampleAt))?[[en?'Sample taken':'Muestra tomada',timestamp(sampleAt)]]:[]),
 ];
 return `<dl class="chlorine-finding-readings">${items.map(([label,value])=>`<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
}
