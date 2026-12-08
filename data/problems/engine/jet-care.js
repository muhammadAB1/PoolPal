// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {waterTests} from './owner-treatment-copy.js';

import {pumpSkimmerStep,pumpBasketStep,pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues,pumpAirClues} from './pump-water-checks.js';

const tr=(en,es)=>({en,'es-ES':es});
const step=(key,title,body)=>({key,title,body});

export const jetTitle=tr('Bubbles coming from the pool jets','Burbujas que salen de las boquillas de la piscina');
export const jetTimingQuestion={
 label:tr('Do the bubbles stop shortly after the pump starts?','¿Se acaban las burbujas poco después de arrancar la bomba?'),
 options:{
  startup:tr('Yes, they stop shortly after startup.','Sí, se acaban poco después del arranque.'),
  persistent:tr('No, they keep coming while the pump runs.','No, siguen saliendo mientras funciona la bomba.'),
  unknown:tr('I’m not sure.','No estoy seguro.'),
 },
};
export const jetLocationQuestion={
 label:tr('Where did you see the air or bubbles?','¿Dónde viste el aire o las burbujas?'),
 options:{
  jets:tr('Coming out of the pool jets','Saliendo de las boquillas de la piscina'),
  pump:tr('Under the pump’s clear lid, seen from a safe, dry spot','Bajo la tapa transparente de la bomba, vista desde un lugar seco y seguro'),
  both:tr('At the pool jets and inside the pump','En las boquillas de la piscina y dentro de la bomba'),
  unknown:tr('I’m not sure.','No estoy seguro.'),
 },
};
export const jetStopTitle=tr('Stop here if water stops flowing.','Detente aquí si el agua deja de circular.');
export const jetStopBody=tr('If the pump is running but water stops coming out of the jets, turn it off from a dry control you can reach safely. Open the no-flow troubleshooting plan before restarting.','Si la bomba funciona pero deja de salir agua de las boquillas, apágala desde un control seco al que puedas llegar con seguridad. Abre el plan para falta de caudal antes de volver a encenderla.');
export const noFlowAction=tr('Open the no-flow troubleshooting plan','Abrir el plan para falta de caudal');

export function jetCaseTitle(answers,assessment){
 const d=answers?.details??{};
 return assessment?.jetSource||['jets','startup','persistent'].includes(d.ffBubbles)||['jets','oilyJets'].includes(d.ffWaterline)
   ||['jets','both'].includes(d.jetLocation)||d.eqFocus==='air'||d.jetTiming?jetTitle:null;
}

export function bubbleCaseTitle(answers,assessment){
 if(assessment?.id==='floating-foam')return tr('Foam stays on the surface','La espuma permanece en la superficie');
 return jetCaseTitle(answers,assessment)??(assessment?.id==='floating-feature'
   ?tr('Bubbles from a spa jet or water feature','Burbujas de un chorro del spa o de una fuente'):null);
}

export function hasSurfaceBubbles(id,answers){
 const {clue,details:d={}}=answers??{};
 return ['PT-001','PT-002','PT-011'].includes(id)&&(clue==='bubbles'||d.sample==='bubbles'||d.milkyFilter==='bubbles');
}

const progress=step('verify',tr('Save what you see','Guarda lo que observas'),tr(
 'In Verification, mark the problem fixed once the unusual bubbles are gone and water flows normally. If either issue remains, save your progress and keep the case open. Check Swim Status separately before swimming.',
 'En Verificación, marca el problema como resuelto cuando desaparezcan las burbujas inusuales y el agua circule con normalidad. Si queda alguno de los dos problemas, guarda tu progreso y mantén el caso abierto. Revisa por separado el Estado de baño antes de nadar.'));
const watch=tr('If the pump is already running safely, watch from the deck. Check whether the bubbles stop soon after startup or keep coming.','Si la bomba ya funciona de forma segura, observa desde el borde. Comprueba si las burbujas se acaban poco después del arranque o siguen saliendo.');
const briefWatch=tr('Watch during the next normal pump cycle. If the bubbles continue after startup or the flow weakens, use Update observations.','Observa el siguiente ciclo normal de la bomba. Si las burbujas continúan tras el arranque o baja el caudal, usa Actualizar observaciones.');
const result=(id,title,reason,steps,extra={})=>({status:'stop',assessment:{
 id,title,reason,plan:[...steps,progress],status:'stop',alternatives:[],noDosing:true,editable:true,requiresChecklist:true,jetCare:true,...extra,
}});

export function jetAssessment(answers){
 const d=answers.details??{};
 const observed=d.ffBubbles;
 const equipment=d.equipmentClue==='air'||d.eqFocus==='air'||d.eqClue==='air';
 const sourced=!!jetCaseTitle(answers);
 const ambiguousLocation=!sourced&&(d.equipmentClue==='air'||d.eqClue==='air');
 if(ambiguousLocation&&!d.jetLocation)return {status:'stop',question:'jetLocation'};
 const timing=d.jetTiming??(['startup','persistent'].includes(observed)?observed:equipment&&d.jetLocation==='pump'?'pump':null);
 const feature=observed==='feature'||d.airSource==='feature';
 if(feature&&answers.flow==='normal')return result('floating-feature',
  tr('The bubbles match the known air feature','Las burbujas coinciden con la función de aire conocida'),
  tr('They appear with that feature and clear when it stops.','Aparecen con esa función y se van al apagarla.'),[
   {...step('floating-feature',tr('Use the normal feature controls','Usa los controles normales'),tr('Follow the feature’s manual. If bubbles start at other times, flow weakens, or a lasting film appears, update the diagnosis.','Sigue el manual. Si aparecen en otros momentos, baja el caudal o queda una película, actualiza el diagnóstico.')),infoCards:['surface-foam']},
   {...step('readings',tr('Test your pool water','Analiza el agua de tu piscina'),waterTests),infoCards:['water-tests']},
  ],{jetSource:sourced,jetCheck:'feature'});
 if(feature)return result('air-feature',
  tr('Check flow without the air feature','Comprueba el caudal sin la función de aire'),
  tr('The expected bubbles only explain what you see while that feature is running. Compare the flow with the pool’s usual operation.','Las burbujas esperadas solo explican lo que ves mientras funciona esa función. Compara el caudal con el funcionamiento habitual.'),[
   step('air-source',tr('Compare with the air feature off','Compara con la función de aire apagada'),tr('Use the normal controls to turn off the known air feature. Compare return flow at the usual pump speed and in the same mode. If flow is still weak, check the water level and baskets, then use the pressure clues below.','Usa los mandos normales para apagar la función de aire. Compara el caudal a la velocidad habitual y en el mismo modo. Si sigue débil, revisa el nivel del agua y los cestos. Luego usa las pistas de presión de abajo.')),
   pumpSkimmerStep,pumpBasketIfNeeded,pumpFlowClues,
  ],{jetSource:sourced,jetCheck:'feature',equipment:true});
 if(!d.airSource&&!['startup','persistent','unknown'].includes(observed)&&!d.jetTiming&&!['unknown','pump'].includes(d.jetLocation))return {status:'stop',question:'airSource'};
 if(!timing&&d.airSource==='unwanted'&&d.jetLocation!=='unknown')return {status:'stop',question:'jetTiming'};
 if(timing==='startup'&&!['weak','abnormal','stopped','noFlow'].includes(answers.flow))return result('jet-startup',
  tr('Watch for bubbles during the next normal pump cycle.','Observa las burbujas durante el próximo ciclo normal de la bomba.'),briefWatch,[
   step('jet-watch',tr('Watch the next normal cycle','Observa el próximo ciclo normal'),briefWatch),
  ],{jetSource:true,jetCheck:'startup'});
 if(timing==='startup')return result('jet-startup-flow',
  tr('Check why water flow is weak','Revisa por qué el caudal es débil'),
  tr('You reported that the bubbles stop after startup, but steady flow still needs checking.','Indicaste que las burbujas se acaban después del arranque, pero aún falta comprobar que el caudal sea constante.'),[
   pumpSkimmerStep,pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues,
 ],{jetSource:true,jetCheck:'startup'});
 if(!['persistent','pump'].includes(timing))return result('floating-bubble-check',
  tr('Check when the bubbles appear','Comprueba cuándo aparecen las burbujas'),watch,[
   step('bubble-compare',tr('Watch from the deck','Observa desde el borde'),watch),
  ],{jetSource:sourced,jetCheck:'pending',jetQuestion:d.jetLocation==='unknown'?'jetLocation':observed==='unknown'?'ffBubbles':d.airSource==='unknown'?'airSource':'jetTiming',requiresRestorationReview:true});
 return result('suction-air',
  tr('Air may be getting into your pool’s pipes','Puede estar entrando aire en las tuberías de la piscina'),
  sourced?tr('You reported that bubbles keep coming out of the jets while the pump runs. Air may be getting into the pipes. Start by checking the water level and skimmer.','Indicaste que siguen saliendo burbujas por las boquillas mientras funciona la bomba. Puede estar entrando aire en las tuberías. Empieza por revisar el nivel del agua y el skimmer.'):tr('Air visible in the pump can point to air entering the pipes. Start by checking the water level and skimmer.','El aire visible en la bomba puede indicar que entra aire en las tuberías. Empieza por revisar el nivel del agua y el skimmer.'),[
  {...pumpSkimmerStep,key:'air-source'},
  pumpBasketStep,
  pumpPrimeStep,
  step('air-service',tr('Check the jets again','Vuelve a revisar las boquillas'),tr(
   pumpAirClues.en+' If they keep coming, use the checks below.',
   pumpAirClues['es-ES']+' Si siguen saliendo, usa las comprobaciones de abajo.')),
  pumpFlowClues,
 ],{jetSource:sourced,jetCheck:'bubbles',equipment:true});
}

export function jetVerificationError(assessment,checks){
 if(assessment?.jetCheck==='flow'||assessment?.jetCheck&&assessment.treatmentPrerequisite&&!assessment.treatmentPrerequisite.ready)return 'JET_FLOW_REQUIRED';
 if(assessment?.jetCheck==='pending')return 'JET_TIMING_REQUIRED';
 if(assessment?.jetCheck&&checks.jetCheck!=='yes')return 'JET_CHECK_REQUIRED';
 if(assessment?.waterlineCompanion&&checks.ringCheck!=='yes')return 'JET_RING_CHECK_REQUIRED';
}
