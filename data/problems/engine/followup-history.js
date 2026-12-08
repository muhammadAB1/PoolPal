// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {independentlyReported,retainedDangerReports} from './interview-edits.js';
import {normalizeWildlifeLocation} from './wildlife-directory.js';
import {validQuestionAnswer,normalizeQuestionAnswer,sameQuestionAnswer} from './question-answers.js';
import {assessProblem} from './visible-problems.js';
import {followups} from './visible-diagnosis-questions.js';
import {reportedPoolEvents} from './recent-pool-events.js';
import {hasFireReport} from './fire-care.js';

const sourceQuestions=new Set(['ffSource','rainSource','rainEquipment','rainDebris','contaminant','fireAccess','fireSource']);
const comparable=(question,value)=>followups[question]?.legacySingle?normalizeQuestionAnswer(followups[question],value):value;

export function retiredGreenFollowup(id,question){
  return ['PT-003','PT-004'].includes(id)&&['metals','greenMetals','metalIdentity'].includes(question)
    ||['PT-001','PT-011'].includes(id)&&question==='greenMetals';
}

export function followupHistory(record,settings){
  const details=record.answers.details??{};
  if(record.followupHistory)return record.followupHistory.filter(item=>!retiredGreenFollowup(record.id,item.question)&&sameQuestionAnswer(comparable(item.question,details[item.question]),comparable(item.question,item.answer))&&validQuestionAnswer(followups[item.question],item.answer));
  const history=[],seen=new Set();
  const replay={...record.answers,details:{}};
  for(let i=0;i<60;i++){
    const {question}=assessProblem(record.id,replay,settings);
    if(!question||retiredGreenFollowup(record.id,question)||seen.has(question)||!validQuestionAnswer(followups[question],details[question]))break;
    seen.add(question);history.push({question,answer:details[question]});
    replay.details[question]=details[question];
  }
  return history;
}

export function previousFollowup(record,settings){
  const history=followupHistory(record,settings);
  const editing=history.findIndex(item=>item.question===record.editQuestion);
  return history[(editing>=0?editing:history.length)-1]?.question??null;
}

export function answerFollowup(record,question,answer,settings){
  if(!validQuestionAnswer(followups[question],answer))return {changed:false,invalid:true};
  answer=normalizeQuestionAnswer(followups[question],answer);
  if(question==='balFocus'&&record.answers.details?.balFocus!==answer){
    for(const key of Object.keys(record.answers.details??{})){
      if(key.startsWith('bal')&&!['balFocus','balContact','balRecent'].includes(key))delete record.answers.details[key];
    }
  }
  const history=followupHistory(record,settings);
  const index=history.findIndex(item=>item.question===question);
  const previous=index>=0?history[index].answer:record.answers.details?.[question];
  const changed=previous!==undefined&&!sameQuestionAnswer(comparable(question,previous),answer);
  if(changed){
    const prefix=index<0?[]:history.slice(0,index);
    const details=record.answers.details??{};
    let retained=[];
    if(question==='ffSource'){
      const previous=reportedPoolEvents(details.ffSource),events=reportedPoolEvents(answer);
      const sameProduct=previous.includes('product')===events.includes('product');
      const stillRain=previous.includes('rain')||previous.includes('runoff')||events.includes('rain')||events.includes('runoff');
      // Appearance and readings describe the same case. Only remove context that belongs to a removed event.
      const preserved={...details};
      if(!sameProduct)delete preserved.ffProduct;
      if(!events.includes('fire')&&previous.includes('fire')) {
        if(preserved.ffLoose==='ash')delete preserved.ffLoose;
        if(preserved.contaminant!=='fire')for(const key of ['fireAccess','fireSource'])delete preserved[key];
      }
      if(events.some(event=>['runoff','fuel','soap','fire','unknown'].includes(event)))delete preserved.ffWaterlineDetail;
      if(!stillRain)for(const key of ['rainSource','rainEquipment','rainDebris'])delete preserved[key];
      record.answers.details=preserved;
      retained=history.slice(index+1).filter(item=>Object.hasOwn(preserved,item.question));
    }else if(question==='fireAccess'){
      record.answers.details={...details};
      if(answer==='safe'){
        // Ask about the source again after the access condition changes.
        delete record.answers.details.fireSource;
      }
    }else if(question==='jetTiming'||question==='jetLocation'||question==='fireSource'){
      // Updating timing leaves the source, waterline, and equipment observations in place.
      record.answers.details={...record.answers.details};
    }else if(question==='ffWaterline'&&record.answers.details?.ffWaterline==='oilyJets'){
      const {ffWaterlineDetail, ...independent}=record.answers.details;
      record.answers.details={...independent,ffBubbles:independent.ffBubbles??'jets'};
    }else{
      const location=['anState','anKind','anInjury'].includes(question)&&record.answers.details?.anRegion
        ?normalizeWildlifeLocation(record.answers.details):{};
      // Timing or appearance edits cannot erase separately recorded runoff or a spill.
      const preserveSource=!sourceQuestions.has(question)&&(hasFireReport(details)||Array.isArray(details.ffSource)
        ||reportedPoolEvents(details.ffSource).some(event=>['runoff','fuel','soap','fire','unknown'].includes(event))
        ||['outside','runoff','unknown'].includes(details.rainSource)||details.rainEquipment==='wet');
      const warnings=retainedDangerReports(details);
      delete warnings[question];
      if(['pumpState','runningPumpState'].includes(question)&&answer!=='fault')delete warnings.pfSymptoms;
      const source=preserveSource?Object.fromEntries(Object.entries(details).filter(([key])=>sourceQuestions.has(key))):{};
      if(preserveSource&&details.ffLoose==='ash'&&question!=='ffLoose')source.ffLoose='ash';
      record.answers.details={...Object.fromEntries(prefix.map(item=>[item.question,item.answer])),...independentlyReported(details,question),...warnings,...source,...location};
      if(preserveSource)retained=history.slice(index+1).filter(item=>sourceQuestions.has(item.question));
    }
    record.followupHistory=[...prefix,{question,answer},...retained];
    record.followupDrafts={};
  }else if(index<0)record.followupHistory=[...history,{question,answer}];
  else record.followupHistory=history;
  record.answers.details={...record.answers.details,[question]:answer};
  if(question==='surfaceDeposit')delete record.answers.details.surfaceReview;
  delete record.editQuestion;
  return {changed};
}
