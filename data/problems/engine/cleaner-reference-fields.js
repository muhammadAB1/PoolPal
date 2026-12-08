// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {bindSearchableInput,searchableInput} from './searchable-input.js';
import {readCleanerReference} from './cleaner-reference.js';

export function cleanerReferenceFields(reference,{lang,escape,type}){
 const en=lang==='en';
 const field=(key,english,spanish,hint)=>searchableInput({
  name:key+'Text',id:'cleaner-'+key,catalog:'cleaner-'+key,label:en?english:spanish,
  value:reference[key+'Text'],selection:reference[key+'Id'],escape,hint,
 });
 return `<div class="context-grid cleaner-reference-fields" data-cleaner-reference="${escape(type??'')}">
  ${field('brand','What brand is your cleaner?','¿De qué marca es tu limpiafondos?')}
  ${field('model','What is your cleaner’s model?','¿Cuál es el modelo de tu limpiafondos?',
   en?'Look for the name or number on the cleaner’s label. Leave this blank if you can’t find it.':
   'Busca el nombre o número en la etiqueta del limpiafondos. Déjalo en blanco si no lo encuentras.')}
 </div>`;
}

let loadSearch;
export function wireCleanerReference(root,lang){
 const wrapper=root.querySelector('[data-cleaner-reference]');
 if(!wrapper)return;
 const form=wrapper.closest('form'),input=key=>form.elements.namedItem(key);
 const snapshot=()=>readCleanerReference(Object.fromEntries(new FormData(form)));
 const finding=input('cleanerPartFinding');
 let lookup;
 let modelKey=equipmentKey(snapshot());
 const update=()=>{
  const ref=snapshot();
  for(const field of ['brand','model'])input(field+'Id').value=ref[field+'Id'];
  const next=equipmentKey(ref);
  if(finding&&next!==modelKey)finding.value='';
  modelKey=next;
 };
 const inputs=['brand','model'].map(key=>bindSearchableInput(input(key+'Text').closest('.search-answer'),
  ()=>lookup?.(key,snapshot(),lang,wrapper.dataset.cleanerReference),lang,update));
 loadSearch??=import('./cleaner-reference-search.js');
 loadSearch.then(module=>{
  lookup=module.cleanerOptions;
  inputs.forEach(input=>input.refreshOptions());
 }).catch(()=>{loadSearch=undefined;});
}

// Changing the brand or model makes a previously reported matching part stale.
const equipmentKey=ref=>JSON.stringify([ref.brandText,ref.brandId,ref.modelText,ref.modelId]);
