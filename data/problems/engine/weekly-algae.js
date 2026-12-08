// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// A weekly test can flag green water, but it cannot confirm algae by itself.
// Keep the original finding and readings while the shared visual flow asks
// about clarity, debris, and growth before choosing a treatment.
export const weeklyGreenTitle={en:'Green water needs checking','es-ES':'Hay que revisar el agua verde'};

export function guidedAlgaeRecord(issue,test,now=new Date().toISOString()){
  if(issue.result?.id!=='green')throw new Error('NOT_ALGAE_SCREENING');
  const source=structuredClone(issue);
  for(const key of ['cloudId','cloudRevision','_legacy'])delete source[key];
  const hazard=['none','fumes','electrical','drain','access','contamination'].includes(test?.hazard)?test.hazard:'';
  const sourceTestId=test?.id??issue.latestId;
  return {
    id:'PT-003',caseId:issue.cloudId??issue.id,stage:'assessment',
    answers:{hazard,bottom:'',flow:'',clue:'none',details:{},savedTestId:sourceTestId,weeklyGreenInterview:true,
      primaryQuestionsFirst:true,recentEventsInterview:true,recurringSymptomsInterview:true,surfaceLocationInterview:true},
    checked:[],prep:null,
    assessment:null,assessmentVersion:21,hold:issue.hold??issue.result.status??'more',
    openedAt:issue.openedAt??now,updatedAt:now,sourceTestId,
    sourceChemistry:source,
  };
}
