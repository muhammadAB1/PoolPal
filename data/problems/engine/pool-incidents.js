// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {phPreparation} from './treatment-description.js';
import {floodGuide} from './flood-care.js';
import {sewageGuide} from './sewage-care.js';

export const householdIncidents=new Set(['formed','vomit','diarrhea']);
export const incidentChoices={
  incidentVenue:{
    label:['Where did it happen?','¿Dónde ocurrió?'],
    options:{
      home:['A private home pool','Una piscina privada en casa'],
      shared:['A public or shared pool or hot tub','Una piscina o bañera de hidromasaje pública o compartida'],
      hotTub:['A private hot tub','Una bañera de hidromasaje privada'],
      unknown:['I’m not sure','No lo sé'],
    },
  },
  incidentVomit:{
    label:['What came up?','¿Qué salió al vomitar?'],
    options:{
      water:['Only pool water, right after swallowing it','Solo agua de la piscina, justo después de tragarla'],
      food:['Food or other stomach contents','Comida u otro contenido del estómago'],
      unknown:['I’m not sure','No lo sé'],
    },
  },
};

export function incidentQuestion(hazard,details={}){
  if(!householdIncidents.has(hazard))return null;
  if(!Object.hasOwn(incidentChoices.incidentVenue.options,details.incidentVenue))return 'incidentVenue';
  if(hazard==='vomit'&&['home','hotTub'].includes(details.incidentVenue)
      &&!Object.hasOwn(incidentChoices.incidentVomit.options,details.incidentVomit))return 'incidentVomit';
  return null;
}

export function incidentGuides(tr,details={}) {
  const guide = (title, reason, confirmation, actions, extra = {}) => ({
    title:tr(...title), reason:tr(...reason), confirmation:tr(...confirmation),
    steps:actions.map(([,body])=>Array.isArray(body)?tr(...body):body), stepTitles:actions.map(([heading])=>tr(...heading)),
    status:'stop', ...extra,
  });
  const followupTest=[
    ['Retest after cleanup','Repite el análisis tras la limpieza'],
    ['Use a fresh sample to check free and total chlorine and pH. Check that the water is clear, the equipment runs normally, and any required cleanup or waiting period is complete before reopening.','Usa una muestra nueva para medir cloro libre, cloro total y pH. Antes de volver a usar la piscina, comprueba que el agua está clara, que el equipo funciona normalmente y que terminó la limpieza y el plazo de espera aplicable.'],
  ];
  const contain=[
    ['Keep people out and leave the water in place','Impide el acceso y deja el agua en la piscina'],
    ['Keep the pool closed. Leave the pump off and pause chemical additions or draining until you have cleanup and disposal instructions for the reported contaminant.','Mantén la piscina cerrada. Deja la bomba apagada y espera las instrucciones de limpieza y eliminación del contaminante antes de añadir productos o vaciarla.'],
  ];
  const spillInstructions=[
    ['From a safe place, tell a qualified spill-cleanup professional what entered. Share the product label if you already have it.','Desde un lugar seguro, indica a un profesional de limpieza de derrames qué entró. Comparte la etiqueta si ya la tienes.'],
    ['Do not touch or smell the material to identify it.','No toques ni huelas el material para identificarlo.'],
    ['Keep the pump off. Do not add chlorine, neutralizer, or other chemicals.','Mantén la bomba apagada. No añadas cloro, neutralizante ni otros productos.'],
    ['Do not drain or lower the pool until safe removal and disposal are confirmed.','No vacíes ni bajes el nivel hasta confirmar una retirada y eliminación seguras.'],
  ];
  const spillCleanup={...tr(...['en','es-ES'].map(lang=>spillInstructions.map(pair=>tr(...pair)[lang]).join(' '))),blocks:[{type:'list',items:spillInstructions.map(pair=>tr(...pair))}]};
  const homeMinutes=30, spaMinutes=30;
  const stayOut=[['Keep people out','Impide el acceso'],
    ['Close the pool or hot tub until you know which cleanup applies.','Cierra la piscina o la bañera de hidromasaje hasta saber qué limpieza corresponde.']];
  const removal=(vomit=false)=>[
    [vomit?'Remove the vomit with a net':'Remove the stool with a net',vomit?'Retira el vómito con una red':'Retira las heces con una red'],
    ['Keep swimmers out. Wear disposable gloves. Use a net or bucket from the deck to remove any visible material. Do not vacuum it. Dispose of the waste, take off the gloves, and wash your hands. Remove any waste from the tool and disinfect it. You can leave the clean tool in the pool during the chlorine treatment.',
     'Impide el baño. Ponte guantes desechables. Retira el material visible con una red o un cubo desde el borde. No lo aspires. Desecha los restos, quítate los guantes y lávate las manos. Retira los restos de la herramienta y desinféctala. Puedes dejar la herramienta limpia en la piscina durante el tratamiento con cloro.'],
  ];
  const household=(kind,title,reason)=>guide(title,reason,
    ['I removed the visible material, recorded the full cleanup period, and retested the water.',
     'Retiré el material visible, registré todo el periodo de limpieza y volví a medir el agua.'],[
      removal(kind==='vomit'),
      [['Check and adjust pH first','Comprueba y ajusta primero el pH'],phPreparation],
      [['Bring free chlorine to at least 2 ppm','Sube el cloro libre a al menos 2 ppm'],
        ['Once pH is 7.0 to 7.5, test free chlorine. Add chlorine only if it is below 2 ppm. Use the dose on your product label for your pool size and measured level. Let it mix with the filter running. Recheck both readings before timing the cleanup.',
         'Con el pH entre 7,0 y 7,5, mide el cloro libre. Añádelo solo si está por debajo de 2 ppm. Usa la dosis de la etiqueta para el volumen y la lectura de tu piscina. Deja que se mezcle con el filtro en marcha. Vuelve a medir ambos valores antes de contar el tiempo.']],
      [[`Maintain the levels for ${homeMinutes} minutes`,`Mantén los valores durante ${homeMinutes} minutos`],
        [`Run the filter for ${homeMinutes} minutes. Keep free chlorine at 2 ppm or more and pH from 7.0 to 7.5. Start when both readings are in range. If either goes out of range or filtration stops, correct the issue and start the full ${homeMinutes} minutes again.`,
         `Deja el filtro en marcha durante ${homeMinutes} minutos. Mantén el cloro libre en 2 ppm o más y el pH entre 7,0 y 7,5. Empieza cuando ambos valores estén en rango. Si alguno sale del rango o el filtro se detiene, corrige el problema y vuelve a contar los ${homeMinutes} minutos completos.`]],
      [['Retest after cleanup','Vuelve a medir tras la limpieza'],
        [`After ${homeMinutes} minutes, take a fresh sample. Test free and total chlorine and pH. Check that the water is clear and flow is normal. Wait until the readings meet the pool’s normal targets and the product label allows swimming.`,
         `Tras ${homeMinutes} minutos, toma una muestra nueva. Mide el cloro libre, el cloro total y el pH. Comprueba que el agua esté clara y circule bien. Espera hasta que las lecturas cumplan los valores habituales y la etiqueta permita el baño.`]],
    ],{contactMinutes:homeMinutes,contactIndex:3,editable:true,cleanupScope:'residential',
      cryptoCleared:false,cleanupNote:kind==='diarrhea'?tr('Some germs, such as Cryptosporidium, can survive this cleanup. Normal chlorine and pH readings cannot tell you whether they are gone.','Algunos gérmenes, como Cryptosporidium, pueden sobrevivir a esta limpieza. Las lecturas normales de cloro y pH no indican si se eliminaron.'):null,
      disinfection:{fc:2,minutes:homeMinutes,scope:'residential',verifyEndPH:true,needsFilter:false}});
  const spaStool=kind=>guide(
    ['Stool in a private hot tub','Heces en una bañera de hidromasaje privada'],
    ['Contaminated water can stay in the pipes and filter. Clean them before you refill.','Puede quedar agua contaminada en las tuberías y el filtro. Límpialos antes de rellenar.'],
    ['I cleaned the hot tub, followed the full chlorine and pH checks, and confirmed its normal operating levels.',
     'Limpié la bañera, completé los controles de cloro y pH y confirmé sus valores habituales.'],[
      removal(),
      [['Drain and clean the tub and filter','Vacía y limpia la bañera y el filtro'],
        ['Follow the maker’s drain and waste instructions. Drain the tub and as much water as possible from its pipes. Scrub every surface the water touched that you can reach. Clean or replace the filter as the manual directs.',
         'Sigue las instrucciones del fabricante para el vaciado y el desecho. Vacía la bañera y saca toda el agua posible de las tuberías. Frota las superficies accesibles que tocaron el agua. Limpia o cambia el filtro según el manual.']],
      [['Refill and hold the levels for 30 minutes','Rellena y mantén los valores durante 30 minutos'],
        ['Refill as the manual directs. Run the filter and bring free chlorine to at least 3 ppm and pH to 7.0 to 7.8. Hold both levels for 30 minutes. Use the product label for the dose and wait.',
         'Rellena según el manual. Enciende el filtro y sube el cloro libre a al menos 3 ppm y el pH a entre 7,0 y 7,8. Mantén ambos valores durante 30 minutos. Respeta la dosis y el tiempo de espera de la etiqueta.']],
      [['Check the hot tub before using it','Comprueba la bañera antes de volver a usarla'],
        ['Take a fresh sample. Check that the water is clear, the filter runs, and chlorine and pH meet the hot tub’s normal limits and the product’s bathing directions.',
         'Toma una muestra fresca. Comprueba que el agua esté clara, el filtro funcione y los valores de cloro y pH cumplan los límites de la bañera y de la etiqueta para el baño.']],
    ],{contactMinutes:spaMinutes,contactIndex:2,editable:true,noDosing:true,cleanupScope:'spa',
      ...(kind==='diarrhea'?{cleanupNote:tr('Normal chlorine and pH readings cannot confirm that Cryptosporidium is gone.','Las lecturas normales de cloro y pH no confirman que se eliminó Cryptosporidium.')}:{}),
      disinfection:{fc:3,minutes:spaMinutes,scope:'spa-stool',phMax:7.8,verifyEndPH:true,needsFilter:false}});
  const shared=()=>guide(
    ['A shared-facility incident needs its operator','Un incidente en una instalación compartida requiere a su responsable'],
    ['The operator handles cleanup and decides when the facility can reopen.','El responsable gestiona la limpieza y decide cuándo se puede reabrir el recinto.'],
    ['The facility operator completed the cleanup and reopened the facility.','El responsable completó la limpieza y reabrió la instalación.'],[
      stayOut,
      [['Tell the operator what happened','Informa al responsable de lo ocurrido'],
        ['Tell staff what entered the water, where it happened, and when. Follow their directions. Wait for the operator to reopen before getting back in.',
         'Indica al personal qué entró en el agua, dónde y cuándo. Sigue sus indicaciones. Espera a que el responsable reabra la instalación antes de volver al agua.']],
    ],{editable:true,noDosing:true,cleanupScope:'shared'});
  const unknown=()=>guide(
    ['Identify where the incident happened','Identifica dónde ocurrió el incidente'],
    ['The right cleanup depends on the type of pool or hot tub.','La limpieza depende del tipo de piscina o bañera de hidromasaje.'],
    ['The venue and its cleanup still need to be checked.','Aún hay que confirmar el lugar y su limpieza.'],[
      stayOut,
      [['Check the type of pool or hot tub','Comprueba el tipo de piscina o bañera'],
        ['Ask who operates the water. If it belongs to a hotel, condo, gym, or other shared facility, tell the operator. Once you know the type, update your answers for the right cleanup.',
         'Pregunta quién gestiona el agua. Si es un hotel, una comunidad, un gimnasio u otra instalación compartida, avisa al responsable. Cuando sepas el tipo, actualiza tus respuestas para ver la limpieza indicada.']],
    ],{editable:true,noDosing:true,requiresRestorationReview:true,cleanupScope:'venue-review'});
  const poolWaterOnly=()=>guide(
    ['Only swallowed pool water came back up','Solo salió agua tragada de la piscina'],
    ['Illness is unlikely to spread when someone brings up only water they just swallowed.','Es poco probable que se propague una enfermedad cuando alguien devuelve solo el agua que acaba de tragar.'],
    ['The normal water checks passed, and no food or other stomach contents were present.','Se completaron las comprobaciones habituales y no había comida ni otro contenido del estómago.'],[
      [['Check the water before swimming again','Comprueba el agua antes de volver a nadar'],
        ['Check that the water is clear and that the sanitizer and pH are in the normal range for your pool or hot tub. Update your answers if you see food, other stomach contents, or you’re unsure what came up.',
         'Comprueba que el agua esté clara y que el desinfectante y el pH estén en el rango habitual de tu piscina o bañera. Actualiza tus respuestas si ves comida, otro contenido del estómago o si no sabes qué salió.']],
    ],{editable:true,noDosing:true,cleanupScope:'water-only'});
  const spaVomit=()=>guide(
    ['Vomit in a private hot tub','Vómito en una bañera de hidromasaje privada'],
    ['Food or stomach contents can spread germs. Use the cleanup for your hot tub model.','La comida o el contenido del estómago pueden propagar gérmenes. Usa la limpieza indicada para tu modelo.'],
    ['I completed the hot tub’s contamination cleanup and checked its normal operating levels.','Completé la limpieza por contaminación y comprobé los valores habituales de la bañera.'],[
      removal(true),
      [['Follow the hot tub’s cleanup instructions','Sigue las instrucciones de limpieza de la bañera'],
        ['Use the maker’s contamination instructions for draining, cleaning the pipes and surfaces, and cleaning or replacing the filter. If the guide does not cover this, ask the maker for the steps before use. Check the fresh water and wait as directed before getting back in.',
         'Sigue las instrucciones del fabricante sobre contaminación para vaciar, limpiar las tuberías y superficies, y limpiar o cambiar el filtro. Si no lo explica, pide al fabricante los pasos antes de usarla. Comprueba el agua nueva y espera lo indicado antes de volver a usarla.']],
    ],{editable:true,noDosing:true,cleanupScope:'spa'});
  const byVenue=(kind,title,reason)=>{
    if(incidentQuestion(kind,details)||details.incidentVenue==='unknown')return unknown();
    if(details.incidentVenue==='shared')return shared();
    if(kind==='vomit'&&details.incidentVomit==='water')return poolWaterOnly();
    if(details.incidentVenue==='hotTub')return kind==='vomit'?spaVomit():spaStool(kind);
    return household(kind,title,reason);
  };
  return {
    formed:byVenue('formed',['Formed stool in the pool','Heces sólidas en la piscina'],
      ['Remove the stool first. Then clean the water with chlorine and filtration.','Retira las heces primero. Luego limpia el agua con cloro y filtración.']),
    vomit:byVenue('vomit',['Vomit in the pool','Vómito en la piscina'],
      ['Food or stomach contents can spread germs. Remove visible material and clean the water.','La comida o el contenido del estómago pueden propagar gérmenes. Retira el material visible y limpia el agua.']),
    diarrhea:byVenue('diarrhea',['Diarrhea in a backyard pool','Diarrea en una piscina doméstica'],
      ['Remove any visible material and follow the home-pool cleanup. Some germs, such as Cryptosporidium, can survive it.','Retira cualquier material visible y sigue la limpieza para piscinas domésticas. Algunos gérmenes, como Cryptosporidium, pueden sobrevivir.']),
    flood:floodGuide(),
    sewage:sewageGuide(),
    fuel:guide(
      ['Suspected fuel or oil in the pool','Posible combustible o aceite en la piscina'],
      ['You reported a fuel smell or a known fuel or oil spill. Pool chlorine tests can’t measure petroleum contamination.','Indicaste olor a combustible o un derrame conocido de combustible o aceite. Los análisis de cloro no miden la contaminación por hidrocarburos.'],
      ['The spill response is complete and the pool and equipment have been cleared for use.','Se completó la respuesta al derrame y se autorizó el uso de la piscina y el equipo.'],
      [
        [['Move away from the spill','Aléjate del derrame'],
          ['Close off the area. Keep people away from fumes and leave the pump and switches alone. Call emergency services if there’s an immediate fire or breathing risk.','Cierra el acceso a la zona. Mantén a todos lejos de los vapores y no toques la bomba ni los interruptores. Llama a emergencias si hay peligro inmediato de incendio o dificultad para respirar.']],
        [['Report the spill and keep it out of drains','Informa del derrame y mantenlo fuera de los desagües'],
          ['Tell your local fire department or environmental spill authority what spilled and roughly how much, if known. Leave the water in the pool until they advise how to contain and remove it.','Indica a los bomberos o a la autoridad ambiental qué se derramó y cuánto, si lo sabes. Deja el agua en la piscina hasta que te indiquen cómo contenerla y retirarla.']],
        followupTest,
      ],{chemicalSource:true,requiresSourceClearance:true,editable:true}),
    chemical:guide(
      ['Possible chemical contamination in the pool','Posible contaminación química en la piscina'],
      ['A pesticide, cleaner, or another chemical spill needs cleanup for that specific substance. Chlorine does not make an unknown spill safe.','Un derrame de pesticida, limpiador u otro producto necesita una limpieza específica. El cloro no vuelve seguro un derrame desconocido.'],
      ['A qualified cleanup professional confirmed the spill cleanup is complete, including any required chemical testing, and cleared the pool and equipment for use.','Un profesional cualificado confirmó la limpieza del derrame, incluidos los análisis químicos necesarios, y autorizó el uso de la piscina y el equipo.'],
      [
        contain,
        [['Report the spilled product to a cleanup professional','Informa del producto derramado a un profesional de limpieza'],
          spillCleanup],
        followupTest,
      ],{chemicalSource:true,requiresSourceClearance:true,editable:true}),
    contamination:guide(
      ['Unidentified material or outside water entered the pool','Entró agua de fuera o material sin identificar en la piscina'],
      ['Something may have entered the water, but its source is still uncertain.','Puede haber entrado algo en el agua, pero aún se desconoce su origen.'],
      ['The source was resolved and the cleanup required for that source is complete.','Se resolvió el origen y se completó la limpieza requerida para ese origen.'],
      [
        contain,
        [['Use the source evidence to choose cleanup','Usa las pistas sobre el origen para elegir la limpieza'],
          ['Trace the entry point from the deck: ordinary yard soil or leaves, a sewage overflow, a named product spill, or fuel. Update Diagnosis with the source to get its cleanup plan. If the material is still unidentified, leave it isolated and do not mix in chlorine or drain it; routine pool tests cannot identify an unknown chemical.','Identifica la entrada desde el borde: tierra u hojas normales del jardín, aguas residuales, un producto derramado conocido o combustible. Actualiza Diagnóstico con el origen para ver su plan de limpieza. Si sigue sin identificarse, aísla la zona y no añadas cloro ni vacíes; un kit normal no identifica un producto químico desconocido.']],
        followupTest,
      ],{editable:true,chemicalSource:true,requiresRestorationReview:true}),
  };
}
