// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {cleanerBrands,cleanerModels} from './cleaner-reference-data.js';

const brands=new Map(cleanerBrands.map(brand=>[brand.id,brand]));
const models=new Map(cleanerModels.map(model=>[model.id,model]));
const text=value=>typeof value==='string'&&value.trim()?value.slice(0,160):'';

export const cleanerModelLabel=model=>brands.get(model.brandId).label+' '+model.label;

export function readCleanerReference({brandText,brandId,modelText,modelId}={}){
 brandText=text(brandText);
 modelText=text(modelText);
 const brand=brands.get(brandId);
 brandId=brandText===brand?.label?brand.id:'';
 const model=models.get(modelId);
 const validModel=model&&modelText===cleanerModelLabel(model)&&(!brandText||brandId===model.brandId);
 return {brandText,brandId,modelText,modelId:validModel?model.id:''};
}

export function savedCleanerReference(equipment={},profile={}){
 if(equipment.cleanerReference)return readCleanerReference(equipment.cleanerReference);
 if(Object.hasOwn(equipment,'cleanerModel'))return readCleanerReference({modelText:equipment.cleanerModel});
 return readCleanerReference(profile.cleanerReference??{modelText:profile.cleanerModel});
}

export function cleanerEquipmentLabel({brandText,modelText,modelId}){
 if(modelId||!brandText||!modelText)return modelText||brandText;
 const brand=brandText.trim().toLowerCase(),model=modelText.trim().toLowerCase();
 return model===brand||model.startsWith(brand+' ')?modelText:brandText+' '+modelText;
}

export function cleanerPartModel(equipment,profile){
 const reference=savedCleanerReference(equipment,profile);
 const fromCatalog=models.get(reference.modelId);
 // Keep exact matching for older observations and use the verified name for catalog picks.
 // New custom input remains available as a note without asserting a parts match.
 if(fromCatalog)return cleanerModelLabel(fromCatalog);
 const hasReference=equipment?.cleanerReference||!Object.hasOwn(equipment??{},'cleanerModel')&&profile?.cleanerReference;
 return hasReference?'':reference.modelText;
}
