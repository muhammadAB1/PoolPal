// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Closed-water acid/base demand estimate at 25 C, before CO2 exchange or precipitation.
// Carbonate speciation: https://or.water.usgs.gov/alk/methods.html
// Carbonate pKa 6.35 / 10.33 at 25 C: TU Delft Water Quality, section 4.5.2.
// CYA pKa 6.88 / 11.40 / 13.50: PubChem CID 7956.
// Borate pKa 9.24; borates expressed as mg/L elemental B, CYA as mg/L cyanuric acid.
// Alkalinity is measured total alkalinity, mg/L as CaCO3; NOT pre-corrected carbonate alkalinity.
// This model is an estimate, not a guarantee of final pH or a product-label dosage table.
const LITERS_PER_GALLON=3.785411784;
const TA_EQUIVALENT_MG=50043.45;
export function carbonateCharge(ph){
  const h=10**-ph,k1=10**-6.35,k2=10**-10.33;
  return (k1*h+2*k1*k2)/(h*h+k1*h+k1*k2);
}
function cyanurateCharge(ph){
  const h=10**-ph,k1=10**-6.88,k2=10**-11.4,k3=10**-13.5;
  return (k1*h*h+2*k1*k2*h+3*k1*k2*k3)/(h**3+k1*h*h+k1*k2*h+k1*k2*k3);
}
function otherAlkalinity(ph,cya,borates){
  const h=10**-ph;
  return cya/129070*cyanurateCharge(ph)+borates/10810/(1+10**(9.24-ph))+1e-14/h-h;
}
export function phDemand({volume,current,target,ta,cya=0,borates=0}){
  const alk=ta/TA_EQUIVALENT_MG,otherInitial=otherAlkalinity(current,cya,borates);
  const carbon=(alk-otherInitial)/carbonateCharge(current);
  if(!Number.isFinite(carbon)||carbon<=0)return {error:'buffer'};
  const targetCharge=carbonateCharge(target),otherTarget=otherAlkalinity(target,cya,borates);
  const targetAlk=carbon*targetCharge+otherTarget;
  // Acid removes one equivalent/mol. Soda ash adds one carbonate plus two equivalents/mol.
  const direction=current>target?'down':'up';
  const molPerLiter=direction==='down'?alk-targetAlk:(targetAlk-alk)/(2-targetCharge);
  const finalAlk=direction==='down'?targetAlk:alk+2*molPerLiter;
  return {direction,moles:Math.max(0,molPerLiter)*volume*LITERS_PER_GALLON,finalTA:finalAlk*TA_EQUIVALENT_MG};
}
