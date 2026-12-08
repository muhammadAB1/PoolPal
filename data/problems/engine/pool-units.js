// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
export const litersPerGallon = 3.785411784;
const gramsPerOunce = 28.349523125;
const millilitersPerFluidOunce = 29.5735295625;

export const volumeUnitForCountry = country => !country || country === 'US' ? 'gal' : 'L';
const blank = value => value == null || value === '';
export const volumeInGallons = (value, unit) => blank(value) ? '' : unit === 'L' ? Number(value) / litersPerGallon : Number(value);
export const volumeFromGallons = (value, unit) => blank(value) ? '' : unit === 'L' ? Math.round(Number(value) * litersPerGallon * 1000) / 1000 : Number(value);
export function gallonsFromInput(value, unit, max){
  const gallons=volumeInGallons(value,unit);
  if(value!==''&&unit==='L'){
    // Keep exact physical limits after displaying them to three decimals.
    if(Number(value)===volumeFromGallons(500,unit))return 500;
    if(Number(value)===volumeFromGallons(max,unit))return max;
  }
  return gallons;
}
export const volumeUnitLabel = (unit, lang) => unit === 'L' ? 'L' : lang === 'en' ? 'US gal' : 'gal EE. UU.';

export const amountUnits = {
  'fl oz': {kind:'volume', factor:millilitersPerFluidOunce, label:['US fl oz','fl oz EE. UU.']},
  'gal': {kind:'volume', factor:litersPerGallon * 1000, label:['US gal','gal EE. UU.']},
  'mL': {kind:'volume', factor:1, label:['mL','mL']},
  'L': {kind:'volume', factor:1000, label:['L','L']},
  'oz': {kind:'weight', factor:gramsPerOunce, label:['oz by weight','oz de peso']},
  'lb': {kind:'weight', factor:453.59237, label:['lb','lb']},
  'g': {kind:'weight', factor:1, label:['g','g']},
  'kg': {kind:'weight', factor:1000, label:['kg','kg']},
};

export function volumeInputForCountry(country, lang, gallons, max, step){
  const unit=volumeUnitForCountry(country);
  return {
    unit,label:volumeUnitLabel(unit,lang),value:volumeFromGallons(gallons,unit),
    min:volumeFromGallons(500,unit),max:volumeFromGallons(max,unit),step:unit==='L'?0.001:step,
  };
}

export function convertAmount(value, from, to){
  if(!Object.hasOwn(amountUnits,from)||!Object.hasOwn(amountUnits,to))return NaN;
  return amountUnits[from].kind===amountUnits[to].kind?Number(value)*amountUnits[from].factor/amountUnits[to].factor:NaN;
}

export function displayDose(amount, unit, metric, lang){
  const target=metric ? (unit==='fl oz'?'mL':'g') : unit;
  const value=convertAmount(amount,unit,target);
  const format=new Intl.NumberFormat(lang,{maximumFractionDigits:value>0&&value<0.1?4:1});
  const label=target==='fl oz'?target:amountUnits[target].label[lang==='en'?0:1];
  return format.format(value)+' '+label;
}

export const toCelsius = fahrenheit => (Number(fahrenheit)-32)*5/9;
export const toFahrenheit = celsius => Number(celsius)*9/5+32;
