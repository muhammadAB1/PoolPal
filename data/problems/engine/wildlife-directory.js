// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {wildlifeCountries,wildlifeRegions,wildlifeLocalAreas} from './wildlife-locations.js';
import {wildlifeContacts} from './wildlife-contacts.js';

export const countryChoices={us:'US',australia:'AU',spain:'ES',france:'FR'};
const countryOption=Object.fromEntries(Object.entries(countryChoices).map(([choice,code])=>[code,choice]));
const provinces=code=>wildlifeRegions[code]??[];
const isCountry=code=>Object.hasOwn(wildlifeCountries,code);

export function normalizeWildlifeLocation(details={}){
  const legacy=details.anRegion==='florida'||details.anRegion==='Florida, USA';
  const known=Object.hasOwn(countryChoices,details.anRegion);
  const country=legacy?'US':known?countryChoices[details.anRegion]:isCountry(details.anCountry)?details.anCountry:'';
  const choice=legacy?'us':known?details.anRegion:countryOption[country]??(country||['other','unknown'].includes(details.anRegion)?'other':'');
  const selection=legacy?'US-FL':details.anSubdivision;
  const subdivision=provinces(country).some(([code])=>code===selection)?selection:'';
  const locality=(wildlifeLocalAreas[subdivision]??[]).some(([code])=>code===details.anLocality)?details.anLocality:'';
  const raw={};
  for(const field of ['anCountry','anSubdivision','anLocality']){
   const text=details[field+'Text'];
   if(typeof text==='string'&&text.trim())raw[field+'Text']=text.slice(0,160);
  }
  return {anRegion:choice,anCountry:country,anSubdivision:subdivision,anLocality:locality,...raw};
}

export function wildlifeLocationValues(record){
  const details=record.answers?.details??{};
  const choice=record.followupDrafts?.anRegion;
  const draft=record.wildlifeLocationDraft??(choice&&choice!==details.anRegion?{anRegion:choice}:details);
  return normalizeWildlifeLocation(draft);
}

export function saveWildlifeLocation(details,selection){
  const prior=normalizeWildlifeLocation(details);
  const next=normalizeWildlifeLocation(selection);
  const allowed=wildlifeLocalities(next.anSubdivision,details);
  if(!allowed.some(([code])=>code===next.anLocality))next.anLocality='';
  for(const field of ['anCountryText','anSubdivisionText','anLocalityText'])delete details[field];
  Object.assign(details,next);
  return Object.keys(next).some(key=>next[key]!==prior[key]);
}

export function migrateWildlifeLocation(record){
  const details=record.answers?.details;
  if(details?.anRegion)Object.assign(details,normalizeWildlifeLocation(details));
  if(record.followupDrafts?.anRegion){
    const choice=record.followupDrafts.anRegion;
    if(!record.wildlifeLocationDraft)record.wildlifeLocationDraft=normalizeWildlifeLocation({...details,anRegion:choice});
    delete record.followupDrafts.anRegion;
  }
  delete record.followupHistory;
}

export function wildlifeSituation(details){
  if(details.anClear==='yes'||details.anState==='gone')return details.anClear==='yes'?'cleared':'access';
  if(details.anState==='knownInjured')return 'injured';
  if(details.anState==='injured')return ({injured:'injured',trapped:'trapped'})[details.anInjury]??'uncertain';
  return details.anState??'access';
}

function relevant(service,details){
  const kind=details.anKind;
  return service.situations.includes(wildlifeSituation(details))
    &&(!service.kinds||service.kinds.includes(kind))
    &&(!service.otherKinds||kind==='other'&&service.otherKinds.includes(details.anOther));
}

export function wildlifeLocalities(region,details){
  const local=wildlifeContacts.filter(service=>service.subdivision===region&&service.locality&&relevant(service,details));
  return (wildlifeLocalAreas[region]??[]).filter(([code])=>local.some(service=>service.locality===code));
}

const typeWeight={direct:3,referral:2,directory:0};
export function wildlifeContact(details){
  const loc=normalizeWildlifeLocation(details);
  const match=wildlifeContacts.filter(service=>service.country===loc.anCountry
    &&(!service.subdivision||service.subdivision===loc.anSubdivision)
    &&(!service.locality||service.locality===loc.anLocality)
    &&relevant(service,details));
  // A local or species-specific referral can take precedence over a general directory.
  const rank=service=>(typeWeight[service.mode]??0)*10+(service.locality?6:service.subdivision?3:0)+(service.kinds?2:0)+(service.otherKinds?1:0);
  return match.sort((a,b)=>rank(b)-rank(a))[0]??null;
}

export function wildlifeLocationLabel(details,lang='en'){
  const loc=normalizeWildlifeLocation(details);
  const country=wildlifeCountries[loc.anCountry]?.[lang==='es-ES'?1:0];
  const region=provinces(loc.anCountry).find(([code])=>code===loc.anSubdivision)?.[1];
  const local=(wildlifeLocalAreas[loc.anSubdivision]??[]).find(([code])=>code===loc.anLocality)?.[1];
  return [local??loc.anLocalityText,region??loc.anSubdivisionText,country??loc.anCountryText].filter(Boolean).join(', ');
}
