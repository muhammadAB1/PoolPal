// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {cleanerBrands,cleanerModels} from './cleaner-reference-data.js';
import {cleanerModelLabel} from './cleaner-reference.js';

const typeLabels={
 robot:['Corded robot','Robot con cable'],cordless:['Cordless robot','Robot sin cable'],
 pressure:['Pressure-side cleaner','Limpiafondos de presión'],suction:['Suction-side cleaner','Limpiafondos de aspiración'],
};
const brandAliases=new Map(cleanerBrands.map(brand=>[brand.id,brand.aliases]));
export function cleanerOptions(field,reference,lang,type){
 if(field==='brand')return cleanerBrands.map(({id,label,aliases})=>({id,label,terms:aliases}));
 if(reference.brandText&&!reference.brandId)return [];
 const models=reference.brandId?cleanerModels.filter(row=>row.brandId===reference.brandId):cleanerModels;
 // A homeowner can correct the reported cleaner type after finding the label.
 const preferred=models.filter(model=>model.type===type);
 return [...preferred,...models.filter(model=>model.type!==type)].map(model=>({
  id:model.id,label:cleanerModelLabel(model),
  terms:[...model.numbers,...model.numbers.map(number=>number.replace(/[^a-z0-9]/gi,'')),...model.aliases,...brandAliases.get(model.brandId)],
  detail:[typeLabels[model.type][lang==='en'?0:1],...model.numbers].join(' · '),
 }));
}
