// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {saltCalculatorPrompt} from './salt-calculator.js';
import {phCalculator} from './ph-care.js';
import {chlorineCalculatorPrompt} from './chlorine-care.js';
import {treatmentHasMetalCalculators} from './treatment-description.js';
import {chlorineLimits} from './free-chlorine-finding.js';
import {blackAlgaeDoseCalculator} from './black-algae-dose.js';
export function treatmentCalculatorNeeds(value){const text=typeof value==='string'?value:value?.en??value?.['es-ES']??'';const testing=/\btest|\bmeasure|\bretest|\bcheck|reading|mide|analiza|comprueba/i.test(text);return {chlorine:testing&&/chlorine|\bFC\b|cloro/i.test(text),ph:testing&&/\bpH\b/i.test(text)};}
// Logging readings is available even when this plan must not recommend a dose.
export function treatmentNeedsWaterTest(item){
 const needs=treatmentCalculatorNeeds(item.body??item);
 return needs.chlorine||needs.ph||['chem-save','chem-retest','chem-result','chem-profile','salt-salinity','balance-retest','balance-profile'].includes(item.key);
}
export function treatmentCalculatorState(state,test){
 if(!test)return state;
 const result={...state,tests:[test]},readings=test.readings??{};
 for(const key of ['chlorineCalculator','cleanupChlorineCalculator','sewageChlorineCalculator','metalChlorineCalculator','floodChlorineCalculator'])result[key]={...state[key],current:readings.fc??''};
 for(const key of ['phCalculator','metalPHCalculator','floodPHCalculator','balancePHCalculator'])result[key]={...state[key],current:readings.ph??'',ta:readings.ta??'',cya:readings.cya??0};
 return result;
}
export function treatmentCalculators(item,{assessment={},state,escape,prefix='treatment',saltAddition=false,saltCalculatorLock,chlorineCase,animalCase,stepComplete=false,blackAlgaeFlowReady=false,blackAlgaeReading,blackAlgaeCaseKey}){
 if(saltAddition)return saltCalculatorPrompt(state,escape,prefix+'-salt',{lock:saltCalculatorLock});
 if(assessment.treatmentPrerequisite&&!assessment.treatmentPrerequisite.ready)return '';
 if(assessment.phOnly)return item.key==='chem-ph'?phCalculator(state,escape,{context:assessment.balanceCare||assessment.chlorinePrep?'balance':'cleanup',idPrefix:prefix+'-ph'}):'';
 if(assessment.noDosing||assessment.id==='unknown-residue'||assessment.unidentifiedWater||assessment.unreviewedProduct||assessment.chemicalSource||assessment.productDoseReview)return '';
 if(assessment.animalCare)return item.key==='incident-contact'&&assessment.disinfection?.scope==='animal'&&!stepComplete
  ?phCalculator(state,escape,{context:'cleanup',idPrefix:prefix+'-ph',animalCase:animalCase??prefix})
   +chlorineCalculatorPrompt(state,escape,{context:'cleanup',idPrefix:prefix+'-fc',requireMeasured:true,contactMinutes:assessment.disinfection.minutes,animalCase:animalCase??prefix}):'';
 if(assessment.blackAlgaeRevision){
  if(!blackAlgaeFlowReady)return '';
  if(item.key==='product')return blackAlgaeDoseCalculator({lang:state.lang,escape,prefix,volumeGallons:state.settings.volumeGallons,country:state.settings.country});
  const final=item.key==='verify';
  if(item.key!=='algaeWater'&&!final)return '';
  const en=state.lang==='en';
  if(!blackAlgaeReading?.readings)return '';
  const {fc,ph,ta,cya}=blackAlgaeReading.readings;
  const effectiveCya=blackAlgaeReading.cyaMode==='no'?(cya??0):cya;
  const limits=chlorineLimits(blackAlgaeReading,state.settings);
  const caseKey=blackAlgaeCaseKey+'/'+blackAlgaeReading.id+'/black-algae/'+(final?'final':'prep');
  const phTool=Number.isFinite(fc)&&fc<=10&&Number.isFinite(ph)&&Number.isFinite(ta)&&Number.isFinite(effectiveCya)
    ?phCalculator(state,escape,{context:'balance',idPrefix:prefix+'-ph',caseReading:{caseKey,ph,ta,cya:effectiveCya,target:final?7.4:7.2}}):'';
  const fcTool=Number.isFinite(fc)&&limits.valid&&limits.stabilizerKnown&&Number.isFinite(effectiveCya)
    ?chlorineCalculatorPrompt(state,escape,{idPrefix:prefix+'-fc',requireMeasured:true,
      caseReading:{caseKey,fc,cya:effectiveCya,min:limits.minimum,max:limits.maximum}}):'';
  return phTool+(fcTool?`<p class="muted">${en
    ?'Use the chlorine calculator for a routine adjustment only. Follow the shock label for algae treatment.'
    :'Usa la calculadora de cloro solo para un ajuste habitual. Para tratar las algas, sigue la etiqueta del choque.'}</p>`+fcTool:'');
 }
 if(assessment.id==='algae')return item.key==='algaeWater'
  ?phCalculator(state,escape,{context:'balance',idPrefix:prefix+'-ph'}):'';
 if(assessment.chlorineVerification==='routine'){
  if(item.key!=='chem-boost'||stepComplete||!chlorineCase)return '';
  return chlorineCalculatorPrompt(state,escape,{idPrefix:prefix+'-fc',requireMeasured:true,caseReading:chlorineCase})
    +phCalculator(state,escape,{context:'balance',idPrefix:prefix+'-ph'});
 }
 if(assessment.chemistryRevision&&item.key==='chem-delivery')return '';
 if(assessment.chemistryRevision&&item.key==='chem-ph')return phCalculator(state,escape,{idPrefix:prefix+'-ph'});
 if(assessment.saltCare)return item.key==='salt-restore'
  ?chlorineCalculatorPrompt(state,escape,{context:'routine',idPrefix:prefix+'-fc',requireMeasured:true}):'';
 const key=item.key;
 if(assessment.floodRevision&&key!=='incident-contact'||assessment.sewageStage==='inPlace'&&key!=='sewage-3')return '';
 const needs=treatmentCalculatorNeeds(item.body??item);
 const metal=treatmentHasMetalCalculators(item.body)||assessment.id?.startsWith('metal')||assessment.id?.startsWith('flash-');
 const flood=assessment.floodRevision&&key==='incident-contact';
 const cleanup=assessment.cleanupScope==='residential';
 const ph=needs.ph||flood||cleanup&&key===assessment.id+'-1';
 const chlorine=needs.chlorine||key==='restore'||flood||cleanup&&key===assessment.id+'-2'||assessment.sewageStage==='inPlace'&&key==='sewage-3';
 const fcContext=flood?'flood':metal?'metal':cleanup?'cleanup':assessment.sewageStage==='inPlace'&&key==='sewage-3'?'sewage':'routine';
 return (ph?phCalculator(state,escape,{context:flood?'flood':metal?'metal':'cleanup',idPrefix:prefix+'-ph'}):'')+(chlorine?chlorineCalculatorPrompt(state,escape,{context:fcContext,idPrefix:prefix+'-fc',requireMeasured:true,contactMinutes:assessment.disinfection?.minutes}):'');
}
