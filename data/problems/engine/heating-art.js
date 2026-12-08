// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {infoCardArt} from './info-card-art-layout.js';

const ink='#214b55',teal='#087b83',water='#d6ecee',body='#d4e6e7',amber='#a65e20',sand='#f5dfbd';
const outline=`stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const rect=(x,y,w,h,color=body,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${outline}/>`;
const flow=d=>`<path d="${d}" fill="none" stroke="${teal}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const labelPlate=(x,y)=>`<rect x="${x}" y="${y}" width="30" height="16" rx="3" fill="#fff3dc" stroke="${amber}" stroke-width="2"/><path d="M${x+5} ${y+6}h20m-20 5h13" stroke="${amber}" stroke-width="2"/>`;

function gasHeater(){
  return `<path d="M35 103V81H65" fill="none" stroke="${amber}" stroke-width="6"/><path d="M44 76v10m-5-5h10" ${outline}/>`
    +rect(63,27,115,73)+`<path d="M76 47h82m-82 10h82m-82 10h82" fill="none" ${outline}/>`+labelPlate(135,76);
}
function heatPump(){
  return rect(60,14,120,96)+`<circle cx="113" cy="56" r="31" fill="#f8fcfc" ${outline}/><path d="M113 56Q78 32 101 32Q116 35 113 56Q146 34 145 55Q140 72 113 56Q124 90 102 81Q86 72 113 56Z" fill="#65b9c2"/><circle cx="113" cy="56" r="5" fill="${teal}"/>`+labelPlate(145,89);
}
const equipment=[
  {label:['Gas heater','Calentador de gas'],note:['Look for a gas pipe and an outside model label.','Busca una tubería de gas y la etiqueta exterior del modelo.'],art:gasHeater()},
  {label:['Heat pump','Bomba de calor'],note:['Look for the fan grille and outside model label.','Busca la rejilla del ventilador y la etiqueta exterior del modelo.'],art:heatPump()},
  {label:['Solar pool heater','Calentador solar'],note:['Look for roof panels with pipes that carry water to and from the pool.','Busca paneles en el tejado con tuberías que llevan y devuelven agua a la piscina.'],diagram:'solarHeatType'},
];
export function heatingTypesIllustration(options){
  return infoCardArt(equipment,{...options,description:[
    'A gas heater with a gas pipe and model label, a heat pump with a fan grille and model label, and a solar heater with roof panels and pipes that carry water to and from the pool.',
    'Un calentador con tubería de gas y etiqueta, una bomba de calor con rejilla y etiqueta, y un calentador solar con paneles en el tejado y tuberías conectadas a la piscina.',
  ]});
}

export function filterCleaningOverviewIllustration(options){
  const hose=`<path d="M36 104Q16 50 58 48m-2 0 18 6" fill="none" stroke="${teal}" stroke-width="7" stroke-linecap="round"/><path d="M77 55l34 1m-34-1 34 17m-34-17 34 30" stroke="#328ca1" stroke-width="2" stroke-dasharray="4 4"/>`;
  const folds=`<path d="M126 39v57m10-57v57m10-57v57m10-57v57m10-57v57m10-57v57" stroke="#689398" stroke-width="2"/><ellipse cx="151" cy="34" rx="35" ry="7" fill="#9ababd" ${outline}/>`;
  return infoCardArt([
    {label:['Cartridge filter','Filtro de cartucho'],note:['Hose rinsing between the cartridge folds.','Manguera enjuagando entre los pliegues del cartucho.'],art:hose+rect(116,34,70,67,'#fffdf2')+folds},
    {label:['Sand filter','Filtro de arena'],note:['Backwash water leaves through the waste hose.','El agua del lavado sale por la manguera de desagüe.'],art:rect(51,45,66,61,body,20)+rect(65,27,42,25,ink)+`<path d="M106 40h29v42h65" stroke="#a1bec4" stroke-width="10" fill="none" stroke-linejoin="round"/>`+flow('M156 82h44m-8-6 8 6-8 6')},
    {label:['D.E. filter','Filtro de diatomeas'],note:['Filter grids next to a bag of D.E. powder.','Rejillas del filtro junto a una bolsa de polvo de diatomeas.'],art:rect(52,33,50,67,'#fffdf2')+rect(64,24,50,67,'#fffdf2')+`<path d="M71 43h35m-35 10h35m-35 10h35m-35 10h35" stroke="#689398" stroke-width="2"/><path d="M139 24h44l10 79h-64z" fill="${sand}" ${outline}/><path d="M148 66h24m-24 9h24" stroke="${amber}" stroke-width="3"/>`},
  ],{...options,description:[
    'A hose rinses a cartridge. Backwash goes to a waste hose on a sand filter. D.E. filter grids are beside D.E. filter powder.',
    'Una manguera enjuaga un cartucho. El lavado de un filtro de arena sale por el desagüe. Las rejillas de un filtro de diatomeas están junto al polvo.',
  ]});
}
function tank({parts=false,plume=''}={}){
  const gauge=parts?`<path d="M91 63V45" fill="none" ${outline}/><circle cx="91" cy="37" r="13" fill="#fff" stroke="${teal}" stroke-width="3"/><path d="M91 37l5-6" ${outline}/>`:'';
  const handle=parts?amber:teal;
  const outlet=plume==='water'?flow('M155 43q31 0 33 26v13'):plume==='air'?`<path d="M155 43q12-14 30-10m-30 12q22-3 37 6m-37-3q16 4 22 19" stroke="#647e86" stroke-width="3" stroke-dasharray="5 5" fill="none"/>`:'';
  return `<path d="M50 96Q50 59 120 59T190 96v18H50z" fill="${body}" ${outline}/><path d="M48 96h144" fill="none" stroke="#527279" stroke-width="8"/><rect x="154" y="91" width="14" height="11" rx="2" fill="${ink}"/>`
    +gauge+`<path d="M139 63V43h16" fill="none" ${outline}/><rect x="130" y="30" width="18" height="10" rx="3" fill="${handle}"/>`+outlet;
}
export function filterAirValveStartupIllustration(options){
  return infoCardArt([
    {label:['Top of the filter','Parte superior del filtro'],art:tank({parts:true}),legend:[{label:['Pressure gauge','Manómetro'],tone:'teal'},{label:['Air valve','Válvula de aire'],tone:'amber'}]},
    {label:['Air escapes','Sale aire'],art:tank({plume:'air'})},
    {label:['Steady stream of water','Chorro continuo de agua'],art:tank({plume:'water'})},
  ],{...options,description:[
    'The pressure gauge is outlined in teal and the air valve is marked in orange. The next panels show air leaving, then a steady stream of water.',
    'El manómetro se destaca en verde azulado y la válvula de aire en naranja. Después se ve el aire saliendo y luego un chorro continuo de agua.',
  ]});
}

export function heaterBypassIllustration(options){
  const path='M23 64H63V33H177V64H217M63 64v30h114V64';
  return infoCardArt([
    {label:['Heater and bypass valve','Calentador y válvula de derivación'],
      note:['Water splits after the filter. One path goes through the heater. Both join before the water returns to the pool.','El agua se divide tras el filtro. Una ruta pasa por el calentador. Las dos se juntan antes de volver a la piscina.'],
      art:`<path d="${path}" fill="none" stroke="#a4ccd0" stroke-width="12" stroke-linejoin="round"/>`+flow(path)
        +rect(92,19,57,29)+flow('M37 59l6 5-6 5m39-41 6 5-6 5m83-10 6 5-6 5m-87 56 6 5-6 5m83-10 6 5-6 5m31-40 6 5-6 5')
        +`<circle cx="120" cy="94" r="11" fill="${sand}" stroke="${amber}" stroke-width="3"/><path d="M115 94h10" stroke="${amber}" stroke-width="3"/>`,
      legend:[{label:['Water from the filter to the pool','Agua del filtro a la piscina']},{label:['Bypass valve','Válvula de derivación'],tone:'amber'}]},
  ],{...options,description:[
    'Water splits in two. The upper path goes through the heater. The lower path passes through the bypass valve. The two routes join before the pool.',
    'El agua se divide en dos. La ruta superior pasa por el calentador y la de abajo va por la válvula de derivación. Las rutas se juntan antes de la piscina.',
  ]});
}

const display=`<rect x="79" y="37" width="82" height="32" rx="5" fill="#e4f4f0" stroke="${teal}" stroke-width="3"/><path d="M95 49h13m-13 8h28m13-8h12m-12 8h12" fill="none" stroke="${teal}" stroke-width="3"/>`;
const wallPanel=rect(66,19,108,86)+display+`<circle cx="98" cy="83" r="5" fill="${ink}"/><circle cx="120" cy="83" r="5" fill="${ink}"/><circle cx="142" cy="83" r="5" fill="${ink}"/>`;
const thermometer=`<path d="M120 18a9 9 0 0 0-9 9v48a17 17 0 1 0 18 0V27a9 9 0 0 0-9-9z" fill="#fff" ${outline}/><path d="M120 46v41" stroke="${teal}" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="89" r="8" fill="${teal}"/><path d="M141 38h10m-10 15h10m-10 15h10" ${outline}/>`;
const clock=`<circle cx="120" cy="64" r="41" fill="${body}" ${outline}/><path d="M120 32v32l19 12" fill="none" ${outline}/><circle cx="120" cy="64" r="4" fill="${teal}"/>`;
function poolRoute(spa){
  return `<rect x="20" y="22" width="82" height="54" rx="12" fill="${spa?'#eef5f5':water}" stroke="${spa?'#97aeb3':ink}" stroke-width="3"/><path d="M32 48q8-5 16 0t16 0t16 0" fill="none" stroke="${spa?'#97aeb3':teal}" stroke-width="3"/>`
    +`<rect x="28" y="86" width="42" height="27" rx="10" fill="${spa?water:'#eef5f5'}" stroke="${spa?ink:'#97aeb3'}" stroke-width="3"/><path d="M37 98q6-4 12 0t12 0" fill="none" stroke="${spa?teal:'#97aeb3'}" stroke-width="3"/>`
    +rect(139,37,81,56)+`<circle cx="158" cy="65" r="9" fill="#fff" ${outline}/><path d="M179 54h27m-27 10h27m-27 10h20" ${outline}/>`
    +(spa?flow('M69 91h47V53h22m-8-6 8 6-8 6M139 80h-11v30H70m8-6-8 6 8 6')
       :flow('M103 32h19v21h16m-8-6 8 6-8 6M139 80h-20V67h-16m8-6-8 6 8 6'));
}

export const heatingCardArt={
  'heater-startup':[
    {label:equipment[0].label,art:gasHeater()},
    {label:equipment[1].label,art:heatPump()},
    {label:equipment[2].label,diagram:equipment[2].diagram},
  ],
  'heater-code-notes':[
    {label:['Heater display and model label','Pantalla y etiqueta del calentador'],note:['Copy the alert and the brand and model.','Copia el aviso, la marca y el modelo.'],art:rect(58,20,124,86)+display+labelPlate(139,78)},
    {label:['Wall panel or app','Panel de pared o app'],note:['Note where the alert appeared and when.','Anota dónde apareció el aviso y a qué hora.'],art:wallPanel},
  ],
  'pool-spa-water-path':[
    {label:['Pool mode','Modo Piscina'],note:['Water goes from the pool through the pump and heater, then back to the pool jets.','El agua va de la piscina a la bomba y al calentador, y vuelve a las boquillas de la piscina.'],art:poolRoute(false)},
    {label:['Spa mode','Modo Spa'],note:['Water goes from the spa through the pump and heater, then back to the spa jets.','El agua va del spa a la bomba y al calentador, y vuelve a las boquillas del spa.'],art:poolRoute(true)},
  ],
  'heating-controls':[
    {label:['Target','Objetivo'],note:['The setting you ask the system to reach.','La temperatura que pides alcanzar.'],art:wallPanel},
    {label:['Current','Actual'],note:['The temperature the sensor reads now.','La temperatura que mide el sensor ahora.'],art:thermometer},
    {label:['Pool or Spa mode','Modo Piscina o Spa'],note:['Which body of water the controls are set to heat.','Qué zona está configurada para calentarse.'],art:poolRoute(false)},
  ],
  'heating-temperature':[
    {label:['Pool thermometer','Termómetro de piscina'],note:['Compare the same pool or spa and use the same units.','Compara la misma piscina o spa y usa las mismas unidades.'],art:thermometer},
    {label:['Current reading on the display','Lectura actual en la pantalla'],note:['Use the measured reading on the screen.','Usa el valor medido que aparece en la pantalla.'],art:wallPanel},
  ],
  'heating-pauses':[
    {label:['Timer or target reached','Horario u objetivo alcanzado'],art:clock},
    {label:['Heat pump delay or frost removal','Espera o desescarche de la bomba de calor'],art:heatPump()},
    {label:['Solar heating waits for sun','La calefacción solar espera al sol'],diagram:equipment[2].diagram},
  ],
  'pump-lid-seal':[
    {label:['Rubber seal and groove','Junta de goma y ranura'],
     note:['The seal sits in a slot under the pump lid. Check the drawing for your model.','La junta encaja en una ranura bajo la tapa de la bomba. Consulta el dibujo de tu modelo.'],
     art:`<circle cx="120" cy="62" r="47" fill="${body}" ${outline}/><circle cx="120" cy="62" r="37" fill="#eff8f8" ${outline}/><circle cx="120" cy="62" r="29" fill="#b4d9dc" stroke="${teal}" stroke-width="7"/><circle cx="120" cy="62" r="21" fill="#f5fcfc" stroke="#96b8be" stroke-width="2"/><path d="M137 39l21-14h35M148 85l21 11h24" stroke="${ink}" stroke-width="2.5" fill="none"/><circle cx="193" cy="25" r="6" fill="${teal}"/><circle cx="193" cy="96" r="5.5" fill="#fff4dc" stroke="${amber}" stroke-width="3"/>`,
     legend:[{label:['Seal','Junta']},{label:['Groove','Ranura'],tone:'amber'}]},
  ],
  'disinfection-clock':[
    {label:['Check before starting','Comprueba antes de empezar'],note:['Use the starting checks in your plan.','Usa las comprobaciones iniciales de tu plan.'],art:clock},
    {label:['Check during treatment','Comprueba durante el tratamiento'],note:['Record the readings your plan calls for.','Anota los valores que pide tu plan.'],art:rect(83,17,74,96,'#fff')+`<path d="m96 43 4 5 8-9m-12 25 4 5 8-9m-12 25 4 5 8-9m12-36h22m-22 20h22m-22 20h22" fill="none" ${outline}/>`},
    {label:['Finish the full time','Completa todo el tiempo'],note:['Follow the final checks before swimming.','Sigue las comprobaciones finales antes del baño.'],art:clock+flow('m103 70 13 13 27-29')},
  ],
};
