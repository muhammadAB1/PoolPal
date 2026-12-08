// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function searchInputOptions(options, query){
 const tokens=normalize(query).trim().split(/\s+/).filter(Boolean);
 return options.filter(item=>{
  const index=normalize([item.label,item.id,...item.terms??[]].join(' '));
  return tokens.every(token=>index.includes(token));
 }).slice(0,12);
}

export function searchableInput({name,id,value='',selection='',catalog,label,escape,hint,limit=160,required=false,selectionName=name.replace(/Text$/,'')+'Id'}){
 return `<div class="search-answer" data-search-catalog="${escape(catalog)}">
  <label for="${id}">${escape(label)}</label>
  ${hint?`<p id="${id}-hint" class="muted">${escape(hint)}</p>`:''}
  <input id="${id}" name="${name}" type="text" value="${escape(value)}" maxlength="${limit}" autocomplete="off" spellcheck="false"
    role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-options" ${hint?`aria-describedby="${id}-hint"`:''} ${required?'required':''}>
  <input type="hidden" name="${selectionName}" value="${escape(selection)}" data-search-id>
  <div id="${id}-options" class="search-answer-options" aria-label="${escape(label)}" role="listbox" hidden></div>
 </div>`;
}

export function bindSearchableInput(group,getOptions,lang,onChange=()=>{}){
 const input=group.querySelector('[role="combobox"]');
 const selected=group.querySelector('[data-search-id]');
 const list=group.querySelector('[role="listbox"]');
 const doc=group.ownerDocument;
 let matches=[],active=-1;
 const close=()=>{
   list.hidden=true;
   input.setAttribute('aria-expanded','false');
   input.removeAttribute('aria-activedescendant');
   active=-1;
 };
 function show(){
   const raw=input.value;
   let options;
   try{options=getOptions();}catch{options=[];}
   matches=searchInputOptions(Array.isArray(options)?options:[],raw);
   if(raw.trim())matches=[...matches,{id:'',label:lang==='es-ES'?`Usar «${raw}»`:`Use “${raw}”`,custom:true}];
   list.replaceChildren(...matches.map((item,index)=>{
     const option=doc.createElement('div');
     option.id=list.id+'-'+index;
     option.setAttribute('role','option');
     option.setAttribute('aria-selected',String(!!item.id&&item.id===selected.value));
     option.dataset.index=index;
     option.className='search-answer-option';
     const title=doc.createElement('span');
     title.textContent=item.label;
     option.append(title);
     if(item.detail){
       const detail=doc.createElement('small');
       detail.textContent=item.detail;
       option.append(detail);
     }
     return option;
   }));
   if(!matches.length)return close();
   list.hidden=false;
   active=-1;
   input.removeAttribute('aria-activedescendant');
   input.setAttribute('aria-expanded','true');
 }
 function choose(index){
   const item=matches[index];
   if(!item)return;
   selected.value=item.id;
   if(!item.custom)input.value=(item.value??item.label).replaceAll('\n',' ');
   close();
   onChange();
 }
 input.addEventListener('focus',show);
 input.addEventListener('click',()=>{if(list.hidden)show();});
 input.addEventListener('input',()=>{
   selected.value='';
   onChange();
   show();
 });
 input.addEventListener('blur',()=>setTimeout(()=>{
   if(!group.contains(doc.activeElement))close();
 },160));
 list.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')event.preventDefault();});
 list.addEventListener('click',event=>{
   const option=event.target.closest('[role=option]');
   if(option)choose(Number(option.dataset.index));
 });
 input.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&!list.hidden){event.preventDefault();close();return;}
   if(event.key==='Enter'&&!list.hidden&&active>=0){
     event.preventDefault();choose(active);return;
   }
   if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
   if(list.hidden)show();
   if(list.hidden)return;
   event.preventDefault();
   active=active<0?(event.key==='ArrowDown'?0:matches.length-1)
     :Math.max(0,Math.min(matches.length-1,active+(event.key==='ArrowDown'?1:-1)));
   const option=list.children[active];
   for(const node of list.children)node.classList.toggle('active',node===option);
   input.setAttribute('aria-activedescendant',option.id);
   option.scrollIntoView({block:'nearest'});
 });
 return {close,refreshOptions:()=>{if(!list.hidden)show();}};
}
