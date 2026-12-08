// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {chemistryObservationDefaults} from './chemistry-observations.js';
import {entryEquipmentFocus} from './interview-equipment.js';
import {followups} from './visible-diagnosis-questions.js';
import {clueQuestions,observationLabels,presentations,sharedObservationKeys,sharedQuestions} from './visible-problems.js';
import {validQuestionAnswer} from './question-answers.js';

export function interviewDefaults(id,answers,settings){
  const defaults=[];
  const equipment=entryEquipmentFocus(id);
  if(equipment)defaults.push({question:equipment.key,answer:equipment.value});
  return [...defaults,...chemistryObservationDefaults(id,answers,settings)];
}

export function editableObservations(record,settings){
  const {id,answers}=record,clue=presentations[id]?.clue;
  const values=new Map();
  if(clue&&(answers.clueObserved||!answers.weeklyGreenInterview))values.set('clue',answers.clue);
  for(const {question,answer} of interviewDefaults(id,answers,settings))values.set(question,answer);
  for(const key of sharedObservationKeys(id))values.set(key,answers[key]);
  for(const [key,value] of Object.entries(answers.details??{}))values.set(key,value);
  return [...values].flatMap(([question,answer])=>{
    const definition=question==='clue'?clueQuestions[clue]:sharedQuestions[question]??followups[question];
    if(!validQuestionAnswer(definition,answer))return [];
    return [{question,answer,label:observationLabels[id]?.[question]??definition.label,options:definition.options}];
  });
}
