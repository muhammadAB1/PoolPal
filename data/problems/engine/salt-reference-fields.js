// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {bindSearchableInput,searchableInput} from './searchable-input.js';
import {refreshQuestionScreen} from './question-screens.js';
import {confirmedSaltAlert,readSaltReference,saltAlertDetails,savedSaltReference} from './salt-reference.js';

export function saltReferenceFields(answers,{lang,escape,prefix,includeAlert}){
 const en=lang==='en',ref=savedSaltReference(answers);
 const field=(key,english,spanish,hint)=>searchableInput({
  name:key+'Text',selectionName:key+'Id',id:prefix+'-'+key,catalog:'salt-system-'+key,label:en?english:spanish,
  value:ref[key+'Text']?.replaceAll('\n',' '),selection:ref[key+'Id'],escape,hint,
 });
 const sources=[
  ['local','On the salt controller or cell','En el controlador o en la célula salina'],
  ['remote','In an app or on a separate automation panel','En una app o un panel de automatización aparte'],
  ['unknown','I’m not sure','No estoy seguro'],
 ];
 return `<div data-salt-reference>
  ${field('brand','Salt system brand','Marca del sistema salino')}
  ${field('controller','Salt controller model','Modelo del controlador salino',en?'Use the model on the controller or power box. Leave this blank if you only know the cell model.':'Usa el modelo del controlador o de la caja de alimentación. Déjalo en blanco si solo conoces el modelo de la célula.')}
  ${field('cell','Salt cell model','Modelo de la célula salina',en?'Look for a model number on the part attached to the pool pipes.':'Busca el número de modelo en la pieza que está conectada a las tuberías de la piscina.')}
  ${includeAlert?`${field('alert','Exact message, code, or light','Mensaje, código o luz exactos',
   en?'Copy what you see. For a light, choose the label, color, and whether it is steady or flashing. Leave this blank if nothing is showing.':
   'Copia lo que ves. Si es una luz, elige su etiqueta, color y si queda fija o parpadea. Déjalo en blanco si no aparece nada.')}
  <div data-salt-source><label>${en?'Where did you see it?':'¿Dónde lo viste?'}<select name="source">
   <option value="">${en?'Choose, if known':'Elige si lo sabes'}</option>
   ${sources.map(([id,a,b])=>`<option value="${id}" ${ref.source===id?'selected':''}>${en?a:b}</option>`).join('')}
  </select></label><p class="heater-match heater-display-text muted" aria-live="polite" data-salt-source-note hidden></p></div>`:''}
 </div>`;
}

let loadSearch;
export function wireSaltReference(root,lang){
 const wrappers=root.querySelectorAll('[data-salt-reference]');
 if(!wrappers.length)return;
 const en=lang==='en';
 const refresh=[];
 let search;
 loadSearch??=import('./salt-reference-search.js');
 loadSearch.then(module=>{
  search=module.saltOptions;
  refresh.forEach(update=>update());
 }).catch(()=>{ loadSearch=undefined; });
 for(const wrapper of wrappers){
  const form=wrapper.closest('form');
  const fields=[...wrapper.querySelectorAll('[data-search-catalog]')];
  const input=key=>form.elements.namedItem(key);
  const source=wrapper.querySelector('[data-salt-source]');
  const category=form.querySelector('[data-salt-alert-category]');
  const categoryNote=category?.querySelector('[data-salt-alert-note]');
  const saltAlert=wrapper.querySelector('[data-search-catalog="salt-system-alert"]');
  const note=saltAlert&&root.ownerDocument.createElement('p');
  if(note){
   note.className='heater-match muted';
   note.setAttribute('aria-live','polite');
   saltAlert.append(note);
  }
  const snapshot=()=>readSaltReference(Object.fromEntries(new FormData(form)));
  let last;
  function update(){
   const ref=snapshot(),match=confirmedSaltAlert(ref);
   for(const field of fields){
    const key=field.dataset.searchCatalog.replace('salt-system-','');
    input(key+'Id').value=ref[key+'Id'];
   }
   if(category&&last&&Object.keys(ref).some(key=>ref[key]!==last[key])){
    const checked=category.querySelector('input[name="answer"]:checked');
    if(checked)checked.checked=false;
   }
   last=ref;
   if(note)note.textContent=match?preview(match,lang)
    :ref.alertText.trim()?en?'The exact text will be saved. A match needs the correct equipment and display.':'Se guardará el texto exacto. Para confirmarlo, hace falta saber en qué equipo y pantalla apareció.':'';
   if(source){
    const sourceNote=source.querySelector('[data-salt-source-note]');
    source.hidden=!ref.alertText.trim();
    sourceNote.hidden=!match;
    sourceNote.textContent=match?preview(match,lang):'';
   }
   if(category){
    category.hidden=Boolean(match&&(match.route||match.kind==='status'));
    categoryNote.textContent=match?preview(match,lang):'';
    categoryNote.hidden=!match;
   }
   refreshQuestionScreen(form);
  }
  for(const field of fields){
   const key=field.dataset.searchCatalog.replace('salt-system-','');
   const {refreshOptions}=bindSearchableInput(field,()=>search?.(key,snapshot(),lang),lang,update);
   refresh.push(refreshOptions);
  }
  input('source')?.addEventListener('change',update);
  update();
 }
}

const preview=(match,lang)=>saltAlertDetails(match,lang)+' · '+match.meaning[lang];

export function saltReferenceSummary(answers,lang,escape){
 const ref=savedSaltReference(answers),match=confirmedSaltAlert(ref);
 if(!ref.alertText?.trim())return '';
 const en=lang==='en';
 return `<section class="callout compact" aria-label="${en?'Saved salt system alert':'Aviso salino guardado'}">
  <p><strong>${en?'Saved salt system alert':'Aviso salino guardado'}</strong> <span class="heater-display-text">${escape(ref.alertText)}</span></p>
  <p class="heater-display-text">${escape(match?preview(match,lang):en?'Check the guide for the exact model and display to confirm what it means.':'Comprueba el manual del modelo y la pantalla exactos para saber qué significa.')}</p>
 </section>`;
}

export function saltObservationForm(record,{lang,escape}){
 if(record.closedAt||record.assessment?.safety||record.assessment?.urgentInterruption)return '';
 const en=lang==='en';
 return `<details class="filter-care">
  <summary>${en?'Save your salt system details (optional)':'Guarda los datos del sistema salino (opcional)'}</summary>
  <form id="salt-observations" data-problem="${escape(record.id)}" novalidate>
   ${saltReferenceFields(record.answers,{lang,escape,prefix:'saved-salt',includeAlert:true})}
   <p class="form-error" role="alert" hidden></p>
   <button type="submit" class="button secondary small">${en?'Save observations':'Guarda las observaciones'}</button>
  </form>
 </details>`;
}
