// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Presentation only. Match the saved instruction as well as the step key so
// variants sharing a key keep their own directions and safety limits.
import {accessRewrites} from './mobile-access-copy.js';
import {editChemistryStep} from './mobile-chemistry-copy.js';
import {gearEdits} from './mobile-equipment-copy.js';
import {incidentEdits} from './mobile-incident-copy.js';
export {waterFormatEdits,waterTreatmentCopies} from './mobile-water-copy.js';

const local=([en,es])=>({en,'es-ES':es});
const editsByKey=new Map();
for(const {key,match,title,intro,before,items,ordered,after,cards} of [...accessRewrites,...gearEdits,...incidentEdits]){
  const blocks=[
    ...(before??[]).map(pair=>({text:local(pair)})),
    ...(intro?[{text:local(intro)}]:[]),
    ...(items?.length?[{type:ordered?'ordered':'bullets',items:items.map(local)}]:[]),
    ...(after?[{text:local(after)}]:[]),
  ];
  const entries=editsByKey.get(key)??[];
  entries.push({match,copy:{...(title?{title:local(title)}:{}),...(blocks.length?{blocks}:{}),...(cards?.length?{infoCards:cards}:{})}});
  editsByKey.set(key,entries);
}

export function mobileTreatmentEdit(body,key){
  const text=typeof body==='string'?body:body?.en;
  return typeof text==='string'?(editChemistryStep(key,body)??editsByKey.get(key)?.find(entry=>entry.match.test(text))?.copy):undefined;
}
