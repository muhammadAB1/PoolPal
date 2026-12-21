// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Shared option artwork. The keys mirror the existing answers, never the routing.
export const pumpOptionVisuals={off:'pump-off.png',prime:'pump-prime.png',fault:'pump-fault.png',running:'pump-running.png',unknown:'pump-unknown.png'};
const picture=file=>({src:'./pump-visuals/'+file,pump:true});
const {unknown, ...pumpState}=Object.fromEntries(Object.entries(pumpOptionVisuals).map(([key,file])=>[key,picture(file)]));
const {off,...runningPumpState}=pumpState;
const {prime,fault,running}=runningPumpState;
const equipmentFlow={off,prime,fault,normal:running,unknown};

export const pumpQuestionVisuals={
  pumpState,runningPumpState,
  htFlow:equipmentFlow,
  clPoolFlow:equipmentFlow,
  lossPump:{normal:picture('pump-normal-cycle.png'),prime,fault,unknown},
};
export function pumpPrimeIllustration({lang,escape}){
 const es=lang==='es-ES',code=es?'es':'en',s=(en,sp)=>es?sp:en;
 return `<figure class="pump-prime-example"><div class="pump-prime-comparison">${[
   ['running',s('Working normally','Funciona bien'),s('Cutaway: the basket chamber is filled with blue water. Solid arrows show steady water flow from the pool into the chamber and up toward the filter.','Vista interior: la cámara del cesto está llena de agua azul. Las flechas muestran un caudal continuo desde la piscina hacia la cámara y el filtro.')],
   ['prime',s('Losing prime','Pierde el cebado'),s('Cutaway: pale yellow air fills most of the chamber. The blue water level is low, and a downward arrow shows it falling. Flow weakens or stops.','Vista interior: el aire amarillo claro ocupa casi toda la cámara. El agua azul está baja y una flecha indica que baja más. El caudal disminuye o se corta.')],
 ].map(([state,title,alt])=>`<section class="pump-prime-panel"><h3 class="sr-only">${escape(title)}</h3><img src="./pump-visuals/pump-${state}-detail-${code}.png" alt="${escape(alt)}" width="1800" height="1520" decoding="async"></section>`).join('')}</div><figcaption>${s('Blue is water. Pale yellow is air. Keep the lid closed while checking.','El azul es agua. El amarillo claro es aire. Deja la tapa cerrada mientras miras.')}</figcaption></figure>`;
}
