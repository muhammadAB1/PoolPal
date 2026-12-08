// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// These facts can stay with the same incident when a different observation changes.
// Follow-up results that depend on the edited observation must be collected again.
const stableFacts=new Set((
  'ffSource ffProduct rainSource rainEquipment rainDebris fireAccess fireSource contaminant '+
  'eqSafety clSafety htSafety ctSafety sgSafety lossSafety saSafety sfSafety pfSafety '+
  'htType clType filterKind ctType lossFillType htControl chemDelivery gwSystem anRegion anCountry anSubdivision anLocality '+
  'eqPressure eqSpeed eqLevel lossLevel jetLocation jetTiming bsFinish sfFinish surfaceFinish '+
  'surfaceLocation surfaceAboveFinish surfaceBelowFinish bsWet bsPlace '+
  'htFlow clPoolFlow lossPump pumpState runningPumpState htFocus clSymptom ctFocus sgFocus balFocus gwFocus '+
  'sanitizer greenChlorine chemMethod chemSample chemReading balContact chemContact'
).split(' '));

const dependentFacts={
  contaminant:['rainDebris','rainSource','rainEquipment'],
  debrisSource:['rainEquipment'],pfSymptoms:['pfSafety'],surfaceDeposit:['surfaceFinish'],sfFocus:['sfFinish'],
  clue:['bsPlace','surfaceLocation','bsWet','surfaceAboveFinish','surfaceBelowFinish'],
  surfaceLocation:['surfaceAboveFinish','surfaceBelowFinish','bsWet','bsPlace'],
  bsWet:['bsPlace','surfaceLocation','surfaceAboveFinish','surfaceBelowFinish'],
  bsPlace:['bsFinish','surfaceAboveFinish','surfaceBelowFinish'],
  surfaceAboveFinish:['surfaceBelowFinish'],
  flow:['eqPressure','jetTiming','eqSpeed','htFlow','htCurrentFlow','clPoolFlow','lossPump','pumpState','runningPumpState'],
  htType:['htControl'],
  chemMethod:['chemReading','chemSample'],chemSample:['chemReading','greenChlorine','sanitizer'],
  balContact:['chemContact'],chemContact:['balContact'],
  ffSource:['ffProduct','rainSource','rainEquipment','rainDebris'],
  rainSource:['rainDebris'],
};
const equivalentSets=[
  ['htFlow','htCurrentFlow','clPoolFlow','lossPump','pumpState','runningPumpState','eqJets'],
  ['algaeColor','growthObserved'],['surfaceLocation','bsWet'],
  ['balContact','chemContact'],['sanitizer','greenChlorine'],
];

export function independentlyReported(details,question){
  const affected=new Set([question,...(dependentFacts[question]??[])]);
  for(const keys of equivalentSets)if(keys.includes(question))for(const key of keys)affected.add(key);
  return Object.fromEntries(Object.entries(details??{}).filter(([key])=>stableFacts.has(key)&&!affected.has(key)));
}

export function retainedDangerReports(details){
  const keep={};
  const positive={
    safety:['contamination','fumes','electrical','access','drain'],
    eqSafety:['wet','damaged'],clSafety:['electrical','battery','drain','tank'],
    htSafety:['gas','electrical','hot','tank','roof'],ctSafety:['electrical','light','gas','hot','tank'],
    sgSafety:['electrical','pressure'],lossSafety:['electrical','tank','urgent'],sfSafety:['sharp','movement','drain','electrical'],
    saSafety:['electrical','drain','ground'],pfSafety:['electrical'],rainEquipment:['wet'],
    bsSource:['flood','mixed'],chemContact:['mixed','extra','unknown'],balContact:['mixed','extra','unknown'],
    products:['mixed'],ffProduct:['mixed','extra'],reactionSigns:['active','exposure'],anExposure:['yes'],
    debrisSource:['outside','chemical'],fireAccess:['active','power','barrier','unknown'],
  };
  for(const [key,values] of Object.entries(positive))if(values.includes(details?.[key]))keep[key]=details[key];
  if(details?.contaminant&&!['yard','rain'].includes(details.contaminant))keep.contaminant=details.contaminant;
  const events=[details?.ffSource].flat();
  if(events.some(value=>['fire','runoff','fuel','soap','unknown'].includes(value)))keep.ffSource=details.ffSource;
  if(details?.fireSource)keep.fireSource=details.fireSource;
  if(['outside','runoff'].includes(details?.rainSource))keep.rainSource=details.rainSource;
  if(details?.pfSymptoms?.includes('trip'))keep.pfSymptoms=details.pfSymptoms;
  return keep;
}
