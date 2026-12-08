// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Reuse supported diagnosis flows while retaining the original issue identity.
import {metalNames} from './metal-evidence.js';

const tr=(en,es)=>({en,'es-ES':es});
export const handoffQuestions={
  growthObserved:{label:tr('Have you seen colored growth on a pool surface?','¿Has visto crecimiento de color en alguna superficie de la piscina?'),
    tip:tr('Use what you have already seen from the deck. Water color alone does not confirm algae. Do not enter cloudy water to check.','Usa lo que ya has visto desde el borde. El color del agua por sí solo no confirma algas. No entres en agua turbia para comprobarlo.'),
    options:{yes:tr('Yes, colored patches, a film, or dust that keeps returning','Sí, manchas de color, una película o polvo que vuelve'),no:tr('No, I only see color in the water','No, solo veo color en el agua')}},
};
export function presentationHandoff(id,answers){
  const d=answers.details??{};
  // An earlier screen may identify a clue without being its treatment owner.
  if(['PT-001','PT-011'].includes(id)&&d.cloudTrigger==='green'){
    return {id:'PT-003',answers:{...answers,clue:'none',details:{...d,greenAppearance:d.greenAppearance??'cloudy'}}};
  }
  if(['PT-001','PT-011'].includes(id)&&d.cloudTrigger==='growth'){
    if(!d.algaeColor)return {question:'algaeColor'};
    return {id:'PT-003',answers:{...answers,clue:'none',details:{...d,growthObserved:d.algaeColor==='water'?'no':'yes'}}};
  }
  if(id==='PT-001'&&d.cloudTrigger==='usage')return {id:'PT-011',answers:{...answers,clue:'',details:{...d}}};
  if(id==='PT-011'&&d.cloudTrigger==='usage'&&!d.swimmers)return {question:'swimmers'};
  if(['PT-001','PT-011'].includes(id)&&d.cloudTrigger==='product'){
    if(!d.products)return {question:'products'};
    const clue=d.products==='local'?'local':d.products==='particles'?'particles':'multiple';
    return {id:'PT-009',answers:{...answers,clue,details:{...d}}};
  }
  if(id==='PT-011'&&d.sample==='stays'&&d.sanitizer&&!d.cloudTrigger)return {question:'cloudTrigger'};
  const knownMetal=[d.metalIdentity,d.greenMetals,d.metals].some(value=>Object.hasOwn(metalNames,value)||['multiple','confirmed','source'].includes(value));
  const unknownMetal=['unknown','neither','negative'].includes(d.metals);
  const persistentTint=d.tintSample==='colored'||id==='PT-004'&&answers.clue==='colored';
  const growthEntry=!knownMetal&&answers.clue!=='source'&&persistentTint&&d.tintSample!=='lighting'&&answers.clue!=='lighting'
    &&(id==='PT-004'||unknownMetal&&['PT-005','PT-007'].includes(id)&&d.stainCheck==='tint');
  if(growthEntry){
    if(!d.growthObserved&&!d.algaeColor)return {question:'growthObserved'};
    if(d.growthObserved==='yes'||d.algaeColor&&d.algaeColor!=='water'){
      if(!d.algaeColor)return {question:'algaeColor'};
      if(d.algaeColor!=='water'||id!=='PT-004'){
        return {id:'PT-003',answers:{...answers,clue:'none',details:{...d,...(d.algaeColor==='water'?{growthObserved:'no'}:{})}}};
      }
    }
    if(id==='PT-004'){
      const appearance=d.greenClarity??d.greenAppearance;
      if(!appearance)return {question:'greenClarity'};
      if(appearance!=='clear'){
        return {id:'PT-003',answers:{...answers,clue:'none',details:{...d,growthObserved:'no'}}};
      }
    }
  }
  return null;
}
