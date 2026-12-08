// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const focusByEntry={'BAL-PH':'ph','BAL-TA':'ta','BAL-CH':'ch','BAL-CYA':'cya','BAL-CC':'cc','BAL-DEMAND':'demand'};

export function chemistryObservationDefaults(id,answers={},settings={}){
 const d=answers.details??{},defaults=[];
 const focus=focusByEntry[id];
 if(focus&&!d.balFocus)defaults.push({question:'balFocus',answer:focus});
 if(settings.sanitizerKnown===true&&['chlorine','salt'].includes(settings.type)){
  if((focus||id==='CHEM-LOW')&&!d.chemDelivery&&!supplyProblemNeedsDetail(id,answers,settings))defaults.push({question:'chemDelivery',answer:'profile'});
  const growth=d.gwFocus??d.algaeColor??({'GROW-PINK':'pink','GROW-WHITE':'white'})[id];
  if(['pink','white'].includes(growth)&&!d.gwSystem)defaults.push({question:'gwSystem',answer:'chlorine'});
 }
 return defaults;
}

export function withChemistryObservations(id,answers,settings){
 const defaults=chemistryObservationDefaults(id,answers,settings);
 if(!defaults.length)return answers;
 const details={...answers.details};
 for(const {question,answer} of defaults)details[question]=answer;
 return {...answers,details};
}

// Carry an answer only across the direct handoff reviewing this chemical event.
export function highChlorineHandoff(answers){
 const d=answers.details??{};
 return {delegate:{id:'CHEM-HIGH',answers:d.chemContact||!d.balContact?answers:{...answers,details:{...d,chemContact:d.balContact}}}};
}

export function supplyProblemNeedsDetail(id,answers={},settings={}){
 return (id==='BAL-DEMAND'||answers.details?.balFocus==='demand')&&answers.details?.balDemand==='supply'
  &&settings.type==='chlorine'&&!['manual','feeder'].includes(answers.details?.chemDelivery);
}
