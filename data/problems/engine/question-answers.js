// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Shared validation for radio answers and bounded checkbox answers.
const selectedChoices=(question,value)=>Array.isArray(value)?value:question.legacySingle&&typeof value==='string'?[value]:[];
export function validQuestionAnswer(question,value){
 if(!question)return false;
 if(question.multiple){
  const choices=selectedChoices(question,value);
  return choices.length>0&&choices.length<=Object.keys(question.options).length&&new Set(choices).size===choices.length
   &&(!choices.includes(question.exclusive)||choices.length===1)
   &&choices.every(v=>typeof v==='string'&&Object.hasOwn(question.options,v));
 }
 return typeof value==='string'&&Object.hasOwn(question.options,value);
}
export function normalizeQuestionAnswer(question,value){
 return question?.multiple?Object.keys(question.options).filter(v=>selectedChoices(question,value).includes(v)):value;
}
export function sameQuestionAnswer(a,b){return Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every(v=>b.includes(v)):a===b;}
