// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {saltAlertTables,saltBrands,saltCells,saltControllers,saltFamilies} from './salt-reference-data.js';

export const saltReferenceFieldsFor=question=>['sgAlert','sgState','sgSalt','sgCell','sgManual'].includes(question);
const equipmentKeys={brand:'saltBrand',controller:'saltModel',cell:'saltCellModel',alert:'equipmentMessage'};
const valuesFor=['brand','controller','cell','alert'];
const find=(entries,id)=>entries.find(item=>item.id===id);
const getText=value=>typeof value==='string'?value.slice(0,160):'';
const joinDisplay=text=>text.replaceAll('\n',' ');
export const saltController=id=>find(saltControllers,id);
export const saltFamilyFor=item=>find(saltFamilies,item?.family);

export function savedSaltReference(answers={}){
 const equipment=answers.equipment??{};
 if(equipment.saltReference)return equipment.saltReference;
 return Object.fromEntries(valuesFor.map(key=>[key+'Text',getText(equipment[equipmentKeys[key]])]));
}

export function saltAlertsFor(controllerId,cellId){
 const controller=saltController(controllerId);
 if(!controller)return [];
 const alerts=saltAlertTables[controller.id]??saltAlertTables[controller.family];
 const compatible=find(saltCells,cellId)?.controllers.includes(controllerId);
 return alerts.alerts.map(alert=>({...alert,source:alert.source??alerts.source,
   id:controllerId+':'+alert.id,
   identified:(!controller.cellRequired&&!cellId)||Boolean(compatible),
 }));
}

export function readSaltReference(values,prior={}){
 const get=key=>getText(Object.hasOwn(values,key)?values[key]:prior[key]);
 const fields=Object.fromEntries(valuesFor.map(key=>[key+'Text',get(key+'Text')]));
 const source=['local','remote','unknown'].includes(get('source'))?get('source'):'';
 const brand=find(saltBrands,get('brandId'));
 const brandId=brand?.label===fields.brandText?brand.id:'';
 const controller=saltController(get('controllerId'));
 const controllerId=brandId&&saltFamilyFor(controller)?.brand===brandId&&controller.label===fields.controllerText?controller.id:'';
 const cell=find(saltCells,get('cellId'));
 // Keep independent cell observations even with no identified controller.
 const cellId=cell?.label===fields.cellText&&(!brandId||cell.brand===brandId)?cell.id:'';
 const alert=saltAlertsFor(controllerId,cellId).find(item=>item.id===get('alertId')
   &&item.identified&&(item.display===fields.alertText||joinDisplay(item.display)===fields.alertText));
 return {...fields,brandId,controllerId,cellId,alertId:alert?.id??'',alertText:alert?.display??fields.alertText,source};
}

export function saveSaltReference(answers,values,prior=savedSaltReference(answers)){
 const reference=readSaltReference(values,prior);
 const legacy=Object.fromEntries(valuesFor.map(key=>[equipmentKeys[key],reference[key+'Text']]));
 answers.equipment={...answers.equipment,...legacy,saltReference:reference};
 return reference;
}

export function confirmedSaltAlert(reference){
 const current=reference&&readSaltReference(reference);
 if(current?.source!=='local'||!current.alertId)return null;
 return saltAlertsFor(current.controllerId,current.cellId).find(item=>item.id===current.alertId&&item.identified&&!item.unconfirmed)??null;
}

export function saltAlertKind(kind,lang){
 return {warning:['Warning','Aviso'],fault:['Fault','Fallo'],status:['Operating status','Estado de funcionamiento']}[kind][lang==='en'?0:1];
}

export const saltLightColors={green:['green','verde'],red:['red','rojo']};
export const saltLightPatterns={solid:['steady','fijo'],flashing:['flashing','intermitente'],off:['off','apagado'],scrolling:['scrolling','en secuencia']};
const connections={standalone:['Standalone','Sin automatización'],automation:['Connected to automation','Con automatización']};
export function saltAlertDetails(alert,lang){
 const index=lang==='en'?0:1;
 const indicators=alert.indicators?.map(({label,pattern,color,count})=>
   [label+(count?' × '+count:''),saltLightColors[color]?.[index],saltLightPatterns[pattern]?.[index]].filter(Boolean).join(' '))??[];
 return [alert.second,connections[alert.connection]?.[index],...indicators,saltAlertKind(alert.kind,lang)].filter(Boolean).join(' · ');
}

