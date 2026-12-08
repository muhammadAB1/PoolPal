// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {freeChlorineEvidence} from './free-chlorine-finding.js';
import {waterTestCandidate} from './water-test-review.js';

const tr=(en,es)=>({en,'es-ES':es});

export const eventInterviewEntries=new Set(['PT-001','PT-002','PT-003','PT-004','PT-011','GROW-RETURN']);

export const recentPoolEventQuestion={
 label:tr('What happened before you noticed the problem?','¿Qué pasó antes de que notaras el problema?'),
 tip:tr('Pick all that fit.','Marca todas las que correspondan.'),
 multiple:true,
 legacySingle:true,
 exclusive:'ordinary',
 options:{
  rain:tr('We had heavy rain.','Llovió mucho.'),
  heavySwim:tr('The pool got more use than usual, like a pool party or several busy days.','La piscina se usó más de lo normal, por ejemplo, en una fiesta o durante varios días de mucho uso.'),
  debris:tr('Leaves or dust blew into the pool.','El viento arrastró hojas o polvo a la piscina.'),
  product:tr('A pool product was added.','Se añadió un producto para piscinas.'),
  runoff:tr('Runoff, floodwater, or sewage may have entered the pool.','Puede que entrara agua de escorrentía, de una inundación o del alcantarillado.'),
  fuel:tr('Fuel, motor oil, or another chemical may have spilled into the pool.','Puede que cayera combustible, aceite de motor u otro producto químico en la piscina.'),
  soap:tr('Soap, detergent, or a household cleaner got into the pool.','Entró jabón, detergente o un limpiador doméstico en la piscina.'),
  fire:tr('Ash, burned debris, or water used to fight a fire got into the pool.','Entraron cenizas, restos quemados o agua usada para apagar un incendio.'),
  ordinary:tr('I didn’t notice anything unusual.','No noté nada fuera de lo normal.'),
  unknown:tr('Something may have entered the pool, but I don’t know what it was.','Puede que entrara algo en la piscina, pero no sé qué fue.'),
 },
};

export const reportedPoolEvents=value=>Array.isArray(value)
 ?value.filter(event=>Object.hasOwn(recentPoolEventQuestion.options,event))
 :Object.hasOwn(recentPoolEventQuestion.options,value)?[value]:[];

export function priorityPoolEvent(events){
 return ['runoff','fuel','soap','fire','unknown','product'].find(event=>events.includes(event));
}

export function linkedEventTest(answers,settings){
 const tests=settings.savedTests??[],id=answers.savedTestId;
 if(!id)return null;
 const selected=tests.find(test=>test.id===id);
 if(!selected)return null;
 const latest=waterTestCandidate(tests,{key:'fc',keys:['fc','tc','ph'],mode:'alternate'},{now:settings.assessmentNow});
 if(latest?.id!==id||selected.readings.tc<selected.readings.fc)return null;
 const chlorine=freeChlorineEvidence(selected,settings);
 return chlorine&&chlorine.kind!=='check'?{test:selected,chlorine}:null;
}

export const rainAccessNotice=tr(
 'Stay out of the water while you check what entered. Keep equipment off if floodwater may have reached it.',
 'No entres en el agua mientras aclaras qué entró. Deja el equipo apagado si pudo llegarle agua de inundación.'
);

export const rainWaterCheck={
 key:'stormChemistry',
 title:tr('Check the pool after rain','Revisa la piscina después de la lluvia'),
 body:tr(
  'Once the area and equipment are safe, test free chlorine and pH. Check the water level and the flow from the jets. Look from the deck to see if the water is cloudy green or clear with a green tint.',
  'Cuando la zona y el equipo sean seguros, mide el cloro libre y el pH. Revisa el nivel del agua y el caudal de las boquillas. Desde el borde, mira si el agua está verde y turbia o si está clara con un tono verde.'
 ),
 infoCards:['water-tests'],
};

export const busySwimWaterCheck={
 key:'readings',
 title:tr('Test the water and check the filter','Analiza el agua y revisa el filtro'),
 body:tr(
  'Heavy swimming can lower free chlorine. Test free chlorine, total chlorine, and pH. Check stabilizer (CYA) if you use it or aren’t sure. Compare the flow from the jets and filter pressure at the usual pump speed. Keep everyone out if you can’t see the deepest part of the pool.',
  'Bañarse mucho puede bajar el cloro libre. Mide el cloro libre, el cloro total y el pH. Mide el estabilizante (CYA) si lo usas o no estás seguro. Compara el caudal de las boquillas y la presión del filtro a la velocidad habitual de la bomba. Impide el baño si no se ve el fondo en la parte más profunda.'
 ),
 infoCards:['water-tests','filter-reading'],
};

export function canCheckEventWater(record) {
 const {assessment,answers}=record;
 const events=reportedPoolEvents(answers?.details?.ffSource);
 return !!assessment&&!record.closedAt&&!record.chlorineDoseAt&&!assessment.safety&&!assessment.urgentInterruption
  &&(!assessment.treatmentPrerequisite||assessment.treatmentPrerequisite.ready)
  &&events.some(event=>event==='rain'||event==='heavySwim')
  &&assessment.plan?.some(step=>step.key==='readings'||step.key==='stormChemistry');
}

export function newestEventWaterTest(record,settings) {
 const latest=[...(settings.savedTests??[])].sort((a,b)=>Date.parse(b.sampleAt)-Date.parse(a.sampleAt))[0];
 return latest&&linkedEventTest({...record.answers,savedTestId:latest.id},settings)?.test;
}
