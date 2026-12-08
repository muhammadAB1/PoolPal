// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {confirmedHeaterMessage,heaterKindLabel,heaterOptions,heaterModel,readHeaterReference,savedHeaterReference} from './heater-reference.js';
import {refreshQuestionScreen} from './question-screens.js';
import {bindSearchableInput,searchableInput} from './searchable-input.js';

const sourceOptions=[
 ['heater','On the heater’s own display','En la pantalla del calentador'],
 ['panel','On a separate control panel','En un panel de control aparte'],
 ['app','In an app','En una app'],
 ['other','Somewhere else or I can’t tell','En otro lugar o no lo sé'],
];
export function heaterReferenceFields(record,{lang,settings,escape,prefix}){
 const entry=savedHeaterReference(record.answers,settings);
 const en=lang==='en';
 const field=(key,enLabel,esLabel,hint)=>searchableInput({name:key+'Text',id:prefix+'-'+key,
   catalog:'heater-'+key,value:entry[key+'Text']?.replaceAll('\n',' '),selection:entry[key+'Id'],label:en?enLabel:esLabel,escape,hint});
 return `<div data-heater-reference class="heater-reference-fields">
  ${field('brand','What brand is your heater?','¿De qué marca es tu calentador?')}
  ${field('model','What is your heater’s model?','¿Cuál es el modelo de tu calentador?',
    en?'Match the full model number and the controller listed in your guide. If you’re unsure, use the text on your label.':'Busca el número completo y el mando que indica tu manual. Si tienes dudas, usa el texto de la etiqueta.')}
  ${field('message','What exact code or message do you see?','¿Qué código o mensaje exacto ves?')}
  <label>${en?'Where did the message appear?':'¿Dónde apareció el mensaje?'}<select name="source">
    <option value="">${en?'Choose, if known':'Elige si lo sabes'}</option>
    ${sourceOptions.map(([id,a,b])=>`<option value="${id}" ${entry.source===id?'selected':''}>${en?a:b}</option>`).join('')}
  </select></label>
  <p class="heater-match muted" aria-live="polite" data-heater-preview hidden></p>
 </div>`;
}

export function wireHeaterReference(root,lang){
 const en=lang==='en';
 for(const wrapper of root.querySelectorAll('[data-heater-reference]')){
   const form=wrapper.closest('form');
   const fields=['brand','model','message'];
   const input=key=>form.elements.namedItem(key+'Text');
   const selected=key=>form.elements.namedItem(key+'Id');
   const source=form.elements.namedItem('source');
   const preview=wrapper.querySelector('[data-heater-preview]');
   const category=form.querySelector('[data-heater-category-note]');
   const categoryGroup=category?.parentElement;
   const messageField=input('message').closest('.search-answer');
   messageField.append(preview);
   const snapshot=()=>readHeaterReference(Object.fromEntries(new FormData(form)));
   let lastReference;
   function update(){
     const ref=snapshot();
     if(categoryGroup&&lastReference&&Object.keys(ref).some(key=>ref[key]!==lastReference[key])){
       for(const choice of categoryGroup.querySelectorAll('input[name="answer"]:checked'))choice.checked=false;
     }
     lastReference=ref;
     for(const key of fields)selected(key).value=ref[key+'Id'];
     const match=confirmedHeaterMessage(ref);
     preview.hidden=false;
     if(category){
       const hideCategory=match?.kind==='status';
       const changed=categoryGroup.hidden!==hideCategory;
       categoryGroup.hidden=hideCategory;
       category.hidden=!match;
       category.textContent=match?heaterKindLabel(match.kind,lang)+' · '+match.meaning[lang]:'';
       if(changed)refreshQuestionScreen(form);
     }
     if(match){
       preview.textContent=heaterKindLabel(match.kind,lang)+' · '+match.meaning[lang];
       return;
     }
     preview.textContent=ref.messageId&&!ref.source
       ?(en?'Choose where the message appeared to confirm the match.':'Elige dónde apareció el mensaje para confirmar la coincidencia.')
       :ref.messageText.trim()?(en?'Exact text will be saved. Confirm the meaning with the guide for your model and display.':'Se guardará el texto exacto. Confirma su significado en la guía de tu modelo y pantalla.')
       :(en?'Copy the message as shown, or leave it blank if there is none.':'Copia el mensaje tal como aparece. Si no hay mensaje, deja el campo vacío.');
   }
   for(const key of fields)bindSearchableInput(input(key).closest('.search-answer'),
     ()=>heaterOptions(key,snapshot(),lang),lang,update);
   source.addEventListener('change',update);
   update();
 }
}

export function heaterReferenceSummary(record,lang,escape){
 const ref=record.answers?.equipment?.heaterReference;
 if(!ref?.messageText)return '';
 const en=lang==='en';
 const match=confirmedHeaterMessage(ref);
 const model=heaterModel(ref.modelId);
 return `<section class="callout compact heater-message-summary" aria-label="${en?'Saved heater message':'Mensaje guardado del calentador'}">
   <p><strong>${en?'Saved heater message':'Mensaje guardado del calentador'}</strong> <span class="heater-display-text">${escape(ref.messageText)}</span></p>
   <p>${escape(match?heaterKindLabel(match.kind,lang)+' · '+match.meaning[lang]
      :en?'Use the guide for your exact model and display to confirm what it means.':'Consulta la guía de tu modelo y pantalla exactos para confirmar qué significa.')}</p>
   ${match&&model?`<p class="muted">${escape(model.label+' · '+model.revision)}</p>`:''}
 </section>`;
}
