// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {heaterMessageTables,heaterModels} from './heater-reference-data.js';

export const heaterBrands=[
 {id:'hayward', label:'Hayward', aliases:['Hayward Pool Products','Hayward Industries']},
 {id:'jandy', label:'Jandy', aliases:['Jandy Pro Series']},
 {id:'pentair', label:'Pentair', aliases:['Pentair Pool','Pentair Water Pool and Spa']},
 {id:'raypak', label:'Raypak', aliases:['Raypak Inc.','Raypak, Inc.']},
];

const text=value=>typeof value==='string'?value.slice(0,160):'';
const picked=(entries,id)=>entries.find(entry=>entry.id===id);
export const heaterBrand=id=>picked(heaterBrands,id);
export const heaterModel=id=>picked(heaterModels,id);

export function messagesForHeater(modelId,source){
 const model=heaterModel(modelId);
 const table=heaterMessageTables[model?.table];
 if(!table||source==='app'||source==='other')return [];
 return table.messages.flatMap(([display,kind,en,es,scope])=>{
   const automation=scope?.displayOn?.includes('automation');
   const local=!scope||scope.displayOn==='heater or automation';
   if(source==='panel'&&!automation||source==='heater'&&!local)return [];
   return [{id:modelId+':'+encodeURIComponent(display),display,kind,meaning:{en,'es-ES':es}}];
 });
}

export function savedHeaterReference(answers={},settings={}){
 const equipment=answers.equipment??{};
 const profile=settings.deviceProfile?.['heat:'+(answers.details?.htType??'unknown')];
 if(equipment.heaterReference)return equipment.heaterReference;
 const remembered=profile?.heaterReference??{};
 return {...remembered,modelText:equipment.heaterModel||remembered.modelText||profile?.heaterModel||'',
  ...(equipment.heaterModel?{brandId:'',modelId:''}:{}),messageText:equipment.equipmentMessage??''};
}

export function readHeaterReference(values,prior={}){
 const has=name=>Object.hasOwn(values,name);
 const get=name=>has(name)?text(values[name]):text(prior[name]);
 const brandText=get('brandText'),modelText=get('modelText'),messageText=get('messageText');
 const source=['heater','panel','app','other'].includes(get('source'))?get('source'):'';
 const brand=heaterBrand(get('brandId'));
 const brandId=brand?.label===brandText?brand.id:'';
 const model=heaterModel(get('modelId'));
 const modelId=model&&model.brand===brandId&&model.label===modelText?model.id:'';
 const match=messagesForHeater(modelId,source).find(item=>item.id===get('messageId')
   &&(item.display===messageText||item.display.replaceAll('\n',' ')===messageText));
 return {brandText,brandId,modelText,modelId,messageText:match?.display??messageText,messageId:match?.id??'',source};
}

export function saveHeaterReference(answers,values,prior){
 const reference=readHeaterReference(values,prior??savedHeaterReference(answers));
 answers.equipment={...answers.equipment,heaterReference:reference,
  heaterModel:[reference.brandText,reference.modelText].filter(Boolean).join(' '),equipmentMessage:reference.messageText};
 return reference;
}

export function confirmedHeaterMessage(reference){
 if(!reference?.source||!reference.messageId)return null;
 const checked=readHeaterReference(reference);
 if(!checked.messageId)return null;
 // The cited heater manuals do not identify the exact external controller.
 // A documented automation string can be recorded while its meaning remains open.
 if(checked.source!=='heater')return null;
 return messagesForHeater(checked.modelId,checked.source).find(item=>item.id===checked.messageId)??null;
}

export function heaterOptions(name,context,lang){
 if(name==='brand')return heaterBrands.map(item=>({id:item.id,label:item.label,terms:item.aliases}));
 if(name==='model')return heaterModels.filter(item=>item.brand===context.brandId)
  .map(item=>({id:item.id,label:item.label,detail:item.numbers.join(', ')+' · '+item.revision,terms:[...item.numbers,item.revision,item.market]}));
 return messagesForHeater(context.modelId,context.source)
  .map(item=>({id:item.id,label:item.display,terms:[item.meaning.en,item.meaning['es-ES']],detail:heaterKindLabel(item.kind,lang)}));
}

export function heaterKindLabel(kind,lang){
 return ({
  fault:['Fault','Fallo'],warning:['Warning','Aviso'],status:['Operating status','Estado de funcionamiento'],
 }[kind]??['',''])[lang==='es-ES'?1:0];
}
