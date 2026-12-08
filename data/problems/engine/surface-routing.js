// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {addSurfaceCompanion,asksSurfaceLocation,readSurfaceLocation,surfaceAreaReview} from './surface-location.js';

const ask=question=>({status:'stop',question});
const finishedSurface=new Set(['tile','plaster','pebble','vinyl','fiberglass']);
const algaeColors={green:'green',yellow:'yellow',dark:'black'};
const waterConcernEntries=new Set(['PT-001','PT-002','PT-003','PT-004','PT-009','PT-011']);
const spotLooks={spots:'dark',film:'dark',flat:'stain',loose:'loose'};
const physicalLooks={white:'scale',stain:'stain'};
const growthLooks={pink:'pink',white:'white'};
const finishReview={unknown:'unknown',fitting:'other'};

// These internal delegations ask for the evidence needed by the target treatment.
// Location has already been collected, so the target must not repeat it.
export function routeSurfaceMaterial(answers,location,kind,assess,{retainWater=false}={}){
  const d={...answers.details};
  const both=location.area==='both';
  const belowFinish=both?(finishReview[location.belowFinish]??location.belowFinish):undefined;
  if(location.area==='unknown'||location.area==='line'||location.area==='above'){
    if(!retainWater)return surfaceAreaReview(location);
    const water=retainWater();
    if(!water?.assessment)return water;
    return addSurfaceCompanion(water,location,{surfaceOnly:true});
  }
  const reported=both?location.belowLook:kind;
  const next=(id,details={},clue='')=>assess(id,{...answers,skipSurfaceLocation:true,clue,details:{...d,...details}});
  let result;
  if(reported==='scale'){
    result=next('PT-002',{surfaceDeposit:'attached',surfaceFinish:belowFinish??d.surfaceFinish??d.sfFinish},'surface');
  }else if(reported==='stain'){
    result=next('SURF-MARK',{sfFocus:'stain',sfFinish:belowFinish??d.sfFinish??d.bsFinish},'');
  }else if(reported==='dark'){
    result=next('SPOT-BLACK',{bsSource:d.bsSource??'none',bsPlace:'underwater',bsWet:'yes',
      bsLook:['spots','film','unknown'].includes(d.bsLook)?d.bsLook:'spots',bsFinish:belowFinish??d.bsFinish},'');
  }else if(reported==='green'||reported==='yellow'){
    result=both&&!finishedSurface.has(location.belowFinish)
      ?surfaceAreaReview({area:'unknown'})
      :next('PT-003',{growthObserved:'yes',algaeColor:algaeColors[reported]},'recurring');
  }else if(reported==='pink'||reported==='white'){
    if(both&&!finishedSurface.has(location.belowFinish)){
      return addSurfaceCompanion(surfaceAreaReview({area:'unknown'}),location);
    }
    result=next(reported==='pink'?'GROW-PINK':'GROW-WHITE',{
      gwFocus:reported,algaeColor:reported,gwSource:d.gwSource??'none',
      ...(reported==='pink'?{gwPink:'film'}:{gwWhite:'soft'}),
    });
  }else if(reported==='loose'){
    result=next('PT-001',{sample:'settles',cloudTrigger:'debris'},'');
  }else result=surfaceAreaReview({area:'unknown'});
  return addSurfaceCompanion(result,location);
}

export function spotSurfaceRoute(answers,assess){
  const d=answers.details??{};
  if(answers.skipSurfaceLocation)return null;
  if(!asksSurfaceLocation(answers)&&!['both','line'].includes(d.bsWet))return null;
  // A legacy location answer remains valid and still lets older cases be edited.
  const legacy={yes:'below',no:'above',line:'line',both:'both',unknown:'unknown'}[d.bsWet];
  if(['mixed','flood'].includes(d.bsSource))return null;
  const effective=legacy&&!d.surfaceLocation?{...answers,details:{...d,surfaceLocation:legacy}}:answers;
  if(!d.surfaceLocation&&!d.bsWet&&['grout','steps','waterline'].includes(d.bsPlace))return ask('bsWet');
  if((d.surfaceLocation||legacy)&&!d.bsSource)return ask('bsSource');
  // A single exterior area uses the more specific spot question, which also covers damage.
  const exterior=(d.surfaceLocation??legacy)==='above';
  const location=readSurfaceLocation(effective,spotLooks[d.bsLook]??(exterior?'dark':''),{
    aboveOnly:exterior,knownBelow:!d.surfaceLocation&&d.bsPlace==='underwater',
  });
  if(!location)return null;
  if(location.question)return location;
  if(!d.bsSource)return ask('bsSource');
  if(d.bsSource==='product'&&location.area==='both'){
    const residue=assess('PT-009',{...answers,skipSurfaceLocation:true,clue:'local'});
    return addSurfaceCompanion(residue,{...location,aboveLook:'unknown'});
  }
  if(location.area==='below'||location.area==='above'){
    const below=location.area==='below';
    const place=d.bsPlace??(!below?{tile:'grout',deck:'deck',vinyl:'liner'}[location.aboveFinish]:undefined);
    if(!place)return ask('bsPlace');
    const expectedLook={loose:'loose',stain:'flat'}[d.surfaceAboveLook];
    // Deck and cover responses are valid exterior locations. An above-water
    // liner must go through the exterior material checks.
    return assess('SPOT-BLACK',{...answers,skipSurfaceLocation:true,details:{...d,
      bsWet:below?'yes':'no',bsPlace:below
        ?(['grout','steps','waterline','liner','unknown'].includes(place)?place:'underwater')
        :(place==='liner'||place==='underwater'?'waterline':place),
      ...(!below&&!d.bsLook&&expectedLook?{bsLook:expectedLook}:{}),
      ...(below&&!d.bsFinish&&['liner','grout'].includes(place)?{bsFinish:place==='liner'?'vinyl':'tile'}:{}),
    }});
  }
  return routeSurfaceMaterial(answers,{...location,...(d.bsSource==='product'?{aboveLook:'unknown'}:{})},'dark',assess);
}

export function growthSurfaceRoute(answers,assess){
  const d=answers.details??{};
  if(!asksSurfaceLocation(answers)||d.gwSource!=='none')return null;
  const special={pink:'pink',white:'white',pollen:'yellow'}[d.algaeColor];
  const focus=special??d.gwFocus;
  if(focus==='yellow'){
    if(!d.gwYellow)return ask('gwYellow');
    if(d.gwYellow!=='mixed'&&d.gwYellow!=='attached')return null;
    const location=readSurfaceLocation(answers,'yellow');
    if(location.question)return location;
    const algae=routeSurfaceMaterial(answers,location,'yellow',assess);
    if(d.gwYellow!=='mixed'||!algae?.assessment||algae.assessment.safety||algae.assessment.urgentInterruption)return algae;
    const pollen=assess('GROW-POLLEN',{...answers,skipSurfaceLocation:true,details:{...d,algaeColor:undefined,gwFocus:'yellow',gwYellow:'floating'}});
    if(!d.gwPollen&&pollen?.question)return pollen;
    const a=algae.assessment;
    const skim=pollen?.assessment?.id==='growth-pollen'
      ?pollen.assessment.plan.find(item=>item.key==='growth-skim')
      :{key:'growth-skim',title:{en:'Remove loose yellow dust','es-ES':'Retira el polvo amarillo suelto'},body:{
        en:'Skim loose dust you can identify as ordinary debris. Keep the attached patches in the diagnosis and note if new dust falls into the pool.',
        'es-ES':'Recoge el polvo suelto que puedas identificar como suciedad normal. Mantén las manchas adheridas en el diagnóstico y anota si cae más polvo en la piscina.',
      }};
    return {...algae,assessment:{...a,plan:[skim,...a.plan]}};
  }
  if(focus==='pink'&&!special&&d.gwPink!=='film')return null;
  if(focus==='white'&&!special&&d.gwWhite!=='soft')return null;
  const kind=growthLooks[focus];
  if(!kind)return null;
  const location=readSurfaceLocation(answers,kind);
  if(location.question)return location;
  if(location.area==='below')return null;
  return routeSurfaceMaterial(answers,location,kind,assess);
}

export function physicalSurfaceRoute(answers,assess){
  const d=answers.details??{};
  if(!asksSurfaceLocation(answers)||d.sfSafety!=='safe'||['drain','light','unknown'].includes(d.sfFitting))return null;
  const kind=physicalLooks[d.sfFocus]??(d.sfFocus==='finish'&&d.sfDamage==='crust'?'scale'
    :d.sfFocus==='tile'&&d.sfTile==='marks'||d.sfFocus==='fitting'&&d.sfFittingState==='stain'?'stain':null);
  if(!kind)return null;
  const location=readSurfaceLocation(answers,kind);
  if(location.question)return location;
  // A mark on an identified fitting retains the maker's care and safety checks.
  if(d.sfFocus==='fitting'&&(location.area!=='both'||location.belowFinish==='fitting')){
    const fitting=assess('SURF-FITTING',{...answers,skipSurfaceLocation:true});
    return addSurfaceCompanion(fitting,location);
  }
  if(location.area==='below'&&d.sfFocus!=='tile')return null;
  return routeSurfaceMaterial(answers,location,kind,assess);
}

export function colorSurfaceRoute(id,answers,assess){
  if(!asksSurfaceLocation(answers)||!['PT-005','PT-006','PT-007','PT-008','PT-010'].includes(id))return null;
  const d=answers.details??{};
  const flash=id==='PT-010';
  const leafStain=['PT-005','PT-007'].includes(id)&&d.stainCheck==='surface';
  const fixedStain=d.stainCheck==='fixed';
  const marks=leafStain||fixedStain||d.stainCheck==='tintAndMarks'
    ||flash&&['surface','both'].includes(d.flashStain)||d.colorSurfaceMarks==='yes';
  if(!marks)return null;
  const location=readSurfaceLocation(answers,'stain');
  if(location.question)return location;
  const water=()=>assess(id,{...answers,skipSurfaceLocation:true,details:{
    ...d,...(flash?{flashStain:'water'}:d.stainCheck==='tintAndMarks'?{stainCheck:'tint'}:{}),
  }});
  if(flash&&d.flashStain==='both'&&['above','line'].includes(location.area)){
    return routeSurfaceMaterial(answers,location,'stain',assess,{retainWater:water});
  }
  if(location.area==='below'&&flash&&d.chlorinatedAppearance!=='existing'&&d.flashTiming!=='existing')return null;
  if(leafStain&&location.area==='below')return null;
  if(flash&&location.area==='both'&&location.belowLook==='stain'
    &&d.chlorinatedAppearance!=='existing'&&d.flashTiming!=='existing'){
    return addSurfaceCompanion(assess(id,{...answers,skipSurfaceLocation:true,details:{
      ...d,metalFinish:finishReview[location.belowFinish]??location.belowFinish,
    }}),location);
  }
  // Preserve a separately reported water color. Reuse the existing water
  // finding and the affected-surface path independently.
  const result=routeSurfaceMaterial(answers,location,'stain',assess);
  if(!result?.assessment||leafStain||fixedStain||flash&&d.flashStain==='surface'||location.area==='unknown')return result;
  const separate=water();
  if(!separate?.assessment)return separate??result;
  if(separate.assessment.safety||separate.assessment.urgentInterruption||separate.assessment.chemicalSource)return separate;
  return combineSurfaceWork(separate,result);
}

export function floatingSurfaceRoute(answers,film,assess){
  if(!asksSurfaceLocation(answers)||film?.assessment?.id!=='film'&&!film?.assessment?.waterlineCompanion)return null;
  const d=answers.details??{};
  if(!d.surfaceCompanion)return ask('surfaceCompanion');
  if(d.surfaceCompanion!=='yes')return null;
  const location=readSurfaceLocation(answers,'');
  if(location.question)return location;
  const target=location.area==='below'?'surfaceBelowLook':'surfaceAboveLook';
  if(location.area!=='both'&&location.area!=='unknown'&&!location.aboveLook){
    if(!d[target])return ask(target);
    location.aboveLook=d[target];
  }
  const mark=routeSurfaceMaterial(answers,location,location.area==='below'?d.surfaceBelowLook:location.aboveLook,assess);
  return mark?.assessment?combineSurfaceWork(film,mark):mark;
}

function combineSurfaceWork(main,other){
  const a=main.assessment,b=other.assessment;
  if(b.safety||b.urgentInterruption||b.chemicalSource||b.requiresSourceClearance)return other;
  // The more specific water treatment owns its dosing, prerequisites, and
  // products. Keep mechanical film steps without suggesting a second dose.
  const waterSurfaceCare=['algae','calcium-scale','growth-pink-care','growth-white-care'].includes(b.id);
  const primary=waterSurfaceCare||a.id==='film'&&!b.noDosing?b:a;
  const secondary=primary===a?b:a;
  const secondarySteps=secondary.plan.filter(item=>item.key!=='verify'
    &&(secondary.id==='film'?['waterline-skim','waterline-wipe'].includes(item.key):
      primary.id==='film'||item.key.startsWith('area-')||item.key==='surface-stain'||item.key==='flash-stain'));
  if(primary===b&&secondary.id!=='film')secondarySteps.push({
    key:'area-water-color',title:{en:'Check the water color again','es-ES':'Vuelve a mirar el color del agua'},body:{
      en:'Look at the water away from the marks. If it still has a tint, use Update observations to review the water color before adding another pool product.',
      'es-ES':'Mira el agua lejos de las manchas. Si sigue teñida, usa Actualizar observaciones para revisar el color antes de añadir otro producto para piscinas.',
    },
  });
  const plan=[...primary.plan];
  const at=plan.findIndex(item=>item.key==='verify');
  plan.splice(at<0?plan.length:at,0,...secondarySteps.filter(item=>!plan.some(step=>step.key===item.key)));
  return {status:primary.status,assessment:{...primary,plan,
    ...(a.surfaceAreas||b.surfaceAreas?{surfaceAreas:'both'}:{}),
    requiresRestorationReview:!!(a.requiresRestorationReview||b.requiresRestorationReview),
    requiresStainReview:!!(a.requiresStainReview||b.requiresStainReview),
  }};
}

export function whiteSurfaceRoute(id,answers,assess){
  if(answers.details?.surfaceDeposit!=='attached')return null;
  const location=readSurfaceLocation(answers,'scale',{waterConcern:waterConcernEntries.has(id)});
  if(!location||location.area==='below')return null;
  if(location.question)return location;
  const d=answers.details;
  const water=()=>assess('PT-002',{...answers,skipSurfaceLocation:true,clue:'uniform',details:{
    ...d,sample:'stays',surfaceDeposit:undefined,surfaceFinish:undefined,surfaceBalance:undefined,
  }});
  const result=routeSurfaceMaterial(answers,location,'scale',assess,{retainWater:location.waterReported?water:false});
  if(location.area!=='both'||!result?.assessment?.surfaceAreas)return result;
  const a=result.assessment;
  const plan=a.plan.flatMap(step=>step.key==='verify'?[{
    key:'area-water-haze',title:{en:'Look at the water away from the marks','es-ES':'Mira el agua lejos de las manchas'},body:{
      en:'If the water still looks milky or cloudy, use Update observations to check the water as well as the marks.',
      'es-ES':'Si el agua sigue blanquecina o turbia, usa Actualizar observaciones para revisar tanto el agua como las manchas.',
    },
  },step]:[step]);
  return {...result,assessment:{...a,plan}};
}

export function algaeSurfaceRoute(id,answers,assess){
  const d=answers.details;
  const kind={black:'dark',green:'green',yellow:'yellow'}[d.algaeColor];
  if(!kind)return null;
  const location=readSurfaceLocation(answers,kind,{waterConcern:waterConcernEntries.has(id)});
  if(!location||location.area==='below'&&kind!=='dark')return null;
  if(location.question)return location;
  const water=()=>assess('PT-003',{...answers,skipSurfaceLocation:true,clue:'none',details:{
    ...d,algaeColor:'water',growthObserved:'no',patches:undefined,
  }});
  if(location.area==='both'&&kind!=='dark'&&location.belowLook===kind&&finishedSurface.has(location.belowFinish)){
    const shared=assess('PT-003',{...answers,skipSurfaceLocation:true,details:{...d,growthObserved:'yes'}});
    return addSurfaceCompanion(shared,location);
  }
  // If a homeowner sees dark spots in the pool, the black-spots flow
  // checks the finish and the evidence before choosing a black algae plan.
  return routeSurfaceMaterial(answers,location,kind,assess,{retainWater:location.waterReported?water:false});
}
