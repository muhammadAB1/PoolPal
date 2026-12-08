// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
export const combinedChlorineReviewThreshold = .2;
export const combinedChlorineStopThreshold = .4;

function decimalParts(value) {
  const [mantissa, exponent = '0'] = String(value).split('e');
  const [whole, fraction = ''] = mantissa.split('.');
  return { digits: BigInt(whole + fraction), places: fraction.length - Number(exponent) };
}

export function combined(fc, tc) {
  if (!Number.isFinite(fc) || !Number.isFinite(tc) || tc < fc) return null;
  // Subtract at the entered decimal precision so values on the threshold stay on it.
  const free = decimalParts(fc);
  const total = decimalParts(tc);
  const places = Math.max(free.places, total.places);
  const freeDigits = free.digits * 10n ** BigInt(places - free.places);
  const totalDigits = total.digits * 10n ** BigInt(places - total.places);
  return Number(`${totalDigits - freeDigits}e${-places}`);
}

export function formatChlorineReading(value, lang) {
  return new Intl.NumberFormat(lang, { maximumFractionDigits: 20, useGrouping: false }).format(value);
}

export function combinedTestIncrement(value) {
  const increment=Number(String(value??'').trim().replace(',','.'));
  return Number.isFinite(increment)&&increment>=.01&&increment<=10?increment:null;
}

export function combinedReadingEvidence(test, tests=[]) {
  const {fc,tc}=test?.readings??{};
  const cc=combined(fc,tc);
  if(cc==null)return null;
  const increment=combinedTestIncrement(test.combinedTestIncrement);
  const previous=test.combinedRepeatOf?(tests??[]).find(item=>item.id===test.combinedRepeatOf):null;
  const elapsed=Date.parse(test.sampleAt)-Date.parse(previous?.sampleAt);
  const repeated=test.method==='dpd'&&Boolean(previous&&previous.id!==test.id&&previous.hazard==='none'
   &&combined(previous.readings?.fc,previous.readings?.tc)!=null&&test.hazard==='none'
   &&test.guidedCaseId&&(!previous.guidedCaseId||previous.guidedCaseId===test.guidedCaseId)&&elapsed>0);
  return {fc,tc,cc,increment,repeated};
}

export function combinedEvidenceText(evidence, lang) {
  if(!evidence)return [];
  const {fc,tc,cc,increment,repeated}=evidence;
  const format=value=>formatChlorineReading(value,lang);
  if(lang==='en')return [
    `Total ${format(tc)} − free ${format(fc)} = combined ${format(cc)} ppm.`,
    increment==null?'Kit step: unknown.':`Kit step: ${format(increment)} ppm.`,
    repeated?'A repeat sample is saved.':'A repeat sample is not yet on file.',
  ];
  return [
    `Total ${format(tc)} − libre ${format(fc)} = combinado ${format(cc)} ppm.`,
    increment==null?'Paso del kit: desconocido.':`Paso del kit: ${format(increment)} ppm.`,
    repeated?'Hay una segunda muestra guardada.':'Aún no hay una segunda muestra guardada.',
  ];
}

export const combinedScreeningContext={
  en:'For home pool checks, Pool Tonic flags readings above 0.2 ppm for review. It pauses swimming above 0.4 ppm on a paired DPD test. At public pools, operators follow local rules. Many use 0.4 ppm as the level to act.',
  'es-ES':'Para piscinas de casa, Pool Tonic señala los valores superiores a 0,2 ppm para revisarlos. Indica que no se debe nadar por encima de 0,4 ppm en una prueba DPD de ambos valores. Las piscinas públicas siguen sus normas locales. Muchas actúan a partir de 0,4 ppm.',
};
