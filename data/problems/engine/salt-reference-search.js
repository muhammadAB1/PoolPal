// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {saltBrands,saltCells,saltControllers} from './salt-reference-data.js';
import {saltAlertsFor,saltAlertDetails,saltFamilyFor,saltLightColors,saltLightPatterns} from './salt-reference.js';

export function saltOptions(key,context,lang){
 const en=lang==='en';
 if(key==='brand')return saltBrands;
 if(key==='controller')return saltControllers.filter(item=>saltFamilyFor(item).brand===context.brandId).map(item=>({
  id:item.id,label:item.label,terms:[...item.numbers,...saltFamilyFor(item).terms,item.display],
  detail:item.numbers.join(', ')+' · '+item.display,
 }));
 if(key==='cell'){
  const entries=saltCells.filter(item=>!context.brandId||item.brand===context.brandId);
  const option=item=>{
   const verified=item.controllers.includes(context.controllerId);
   return {id:item.id,label:item.label,terms:item.numbers,detail:item.numbers.join(', ')+(verified?(en?' · Verified for this controller':' · Verificada para este controlador'):'')};
  };
  return [...entries.filter(item=>item.controllers.includes(context.controllerId)),...entries.filter(item=>!item.controllers.includes(context.controllerId))].map(option);
 }
 return saltAlertsFor(context.controllerId,context.cellId).filter(item=>item.identified&&context.source!=='remote')
  .map(item=>({id:item.id,label:item.display,detail:saltAlertDetails(item,lang),terms:[
   item.second,item.meaning.en,item.meaning['es-ES'],item.connection,
   ...(item.indicators??[]).flatMap(({label,pattern,color})=>[label,pattern,...saltLightPatterns[pattern]??[],...saltLightColors[color]??[]]),
  ]}));
}
