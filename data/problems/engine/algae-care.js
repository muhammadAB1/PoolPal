// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {algaePreparation,algaeShock,algaeFilter,algaeRetest} from './owner-treatment-copy.js';
import {en as tr} from './diagnosis.js';
import {recommendedProductsSection} from './shop-products.js';
import {chlorineCalculatorPrompt} from './chlorine-care.js';

export const algaeCare={chlorine:algaePreparation,shock:algaeShock,filter:algaeFilter,verify:algaeRetest};

export const algaeNames = {
  green:tr('Green algae','Algas verdes'),
  yellow:tr('Yellow or mustard algae','Algas amarillas o mostaza'),
  black:tr('Black algae','Algas negras'),
};

export {filterCare} from './filter-care.js';



export function shopPage({state,t,loc,escape,link,pageTitle},selection) {
  const record=state.visibleCases[selection];
  const routine=record?record.assessment:selection==='lowFC'?{id:'lowFC'}:selection==='salt'?{id:'salt'}:selection==='heating'?{id:'heater-tools',heating:true}:selection==='cleaners'?{id:'cleaner-tools',cleaner:true}:selection==='ph'?{id:'phOptions'}:selection==='ph-up'?{id:'lowPH'}:selection==='ph-down'?{id:'ph',readings:{ph:8}}:null;
  if(routine)return `${record?link('problems/'+record.id+'/plan',t('visibleTreatment'),'breadcrumb','left'):link('dashboard',t('dashboard'),'breadcrumb','left')}${pageTitle(t('shop'),state.lang==='en'?'Products matched to your treatment.':'Productos adaptados a tu tratamiento.')}${recommendedProductsSection(routine,{state,loc,escape,record,reference:!record})}${['lowFC','lowSanitizer'].includes(routine.id)?chlorineCalculatorPrompt(state,escape):''}`;
  const color=Object.hasOwn(algaeNames,selection)?selection:'green';
  const language=state.lang==='en'?0:1;
  const text=(english,spanish)=>[english,spanish][language];
  const comparison={id:'algae',algaeColor:color,...(color==='black'?{blackAlgaeRevision:1}:{})};
  return `${link('dashboard',t('dashboard'),'breadcrumb','left')}
    ${pageTitle(t('shop'),text('Choose products for your algae treatment and pool chemistry.','Elige productos según las algas y los valores de tu piscina.'))}
    <div class="button-group shop-colors">${Object.entries(algaeNames).map(([key,name])=>link('shop/'+key,loc(name),'button '+(key===color?'primary':'secondary'))).join('')}</div>
    <p class="shop-routine-link">${link('shop/ph',text('View pH products','Ver productos para el pH'),'button secondary')} ${link('shop/lowFC',text('View the low-chlorine calculator','Ver la calculadora de cloro bajo'),'button secondary')} ${link('shop/heating',text('View heating tools','Ver herramientas para calefacción'),'button secondary')} ${link('shop/cleaners',text('View pool cleaner tools','Ver herramientas para limpiafondos'),'button secondary')}</p>
    ${recommendedProductsSection(comparison,{state,loc,escape,reference:true})}
    <details class="panel form-panel shop-other"><summary>${text('Understanding algaecide ingredients','Cómo entender los ingredientes de los alguicidas')}</summary>
      <p>${text('Polyquat is a polymeric quat. Non-metallic, non-foaming formulas can support treatment and prevention. Check the specific surface and sanitizer compatibility on the bottle.','El policuaternario es un quat polimérico. Las fórmulas sin metales ni espuma pueden apoyar el tratamiento y la prevención. Comprueba en el envase la compatibilidad con el revestimiento y el desinfectante.')}</p>
      <p>${text('Standard quats are often used for prevention and slime control. Some can foam. Select a product labeled for the algae you are treating.','Los quats convencionales suelen usarse para prevención y control de películas. Algunos producen espuma. Elige un producto indicado para las algas que estés tratando.')}</p>
      <p>${text('Copper-based formulas can treat persistent algae but add metal. Multi-action products may combine an algaecide, clarifier, or other ingredients, so their treatment sequence and filter compatibility matter.','Las fórmulas con cobre pueden tratar algas persistentes, pero añaden metal. Los productos de acción múltiple pueden combinar alguicida, clarificante u otros ingredientes. Importan su secuencia y su compatibilidad con el filtro.')}</p>
    </details>`;
}
