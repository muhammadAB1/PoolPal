// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Integration point for the host Pool Tonic app. Add its real water-testing
// feature URL here. An empty value deliberately leaves the button unwired;
// never fall back to this prototype's #testing or #verify screens.
export const appFeatureLinks={waterTesting:''};

export function waterTestingDestination(value=appFeatureLinks.waterTesting){
  if(typeof value!=='string'||!value.trim())return null;
  try{
    const url=new URL(value.trim());
    if(!['https:','pooltonic:'].includes(url.protocol)||url.username||url.password)return null;
    return url.href;
  }catch{return null;}
}

export const waterTestingHint=lang=>lang==='en'
  ?'Open water testing from the Pool Tonic app’s menu, then return here to continue.'
  :'Abre el análisis del agua desde el menú de Pool Tonic y vuelve aquí para continuar.';

export function waterTestingLink({lang='en',escape,problemId='',className='button secondary',label,iconHTML='',destination=appFeatureLinks.waterTesting,hint=false}={}){
  const text=label??(lang==='en'?'Test My Water':'Analizar mi agua');
  const url=waterTestingDestination(destination);
  const attributes=`class="${escape(className)} water-testing-link" data-feature-link="water-testing" data-value="${escape(problemId)}"`;
  const content=iconHTML?`${iconHTML}<span>${escape(text)}</span>`:escape(text);
  const control=url?`<a ${attributes} data-action="open-water-testing" href="${escape(url)}">${content}</a>`
    :`<button type="button" ${attributes} disabled aria-disabled="true" title="${escape(waterTestingHint(lang))}">${content}</button>`;
  return control+(hint&&!url?`<p class="muted water-testing-hint">${escape(waterTestingHint(lang))}</p>`:'');
}

// Render current and historical problem instructions for the separate app
// feature without rewriting clinical evidence, checklists, or saved history.
export function waterLogLocation(text,en,es){
  return text
    .replace(/\bIn (\*\*)?Verification(?:\*\*)?, (?=(?:log|record|enter|save)\b[^.!?\n]*?\b(?:readings|results|test|measurements)\b)/g,
      (_,strong)=>'In '+(strong?'**':'')+en+(strong?'**':'')+', ')
    .replace(/\bEn (\*\*)?Verificación(?:\*\*)?, (?=(?:guarda|registra|anota|introduce)\b[^.!?\n]*?\b(?:resultados|valores|mediciones|análisis)\b)/g,
      (_,strong)=>'En '+(strong?'**':'')+es+(strong?'**':'')+', ')
    .replace(/(\b(?:save|log|record|enter)\b[^.!?\n]*?\b(?:readings|results|test|measurements)\b[^.!?\n]*?)(?:\bin (\*\*)?Verification\b)(?:\*\*)?/gi,
      (_,lead,strong)=>lead+'in '+(strong?'**':'')+en+(strong?'**':''))
    .replace(/(\b(?:guard[ae]|registra|anota|introduce)\b[^.!?\n]*?\b(?:resultados|valores|mediciones|análisis)\b[^.!?\n]*?)(?:\ben (\*\*)?Verificación\b)(?:\*\*)?/gi,
      (_,lead,strong)=>lead+'en '+(strong?'**':'')+es+(strong?'**':''));
}

export function problemTestingText(text){
  if(typeof text!=='string')return text;
  return waterLogLocation(text,'the app’s water-testing feature','el análisis del agua de la app')
    .replace(/\bWeekly Test\b|\bWeekly test\b/g,'the app’s water-testing feature')
    .replace(/\bAnálisis semanal\b|\banálisis semanal\b/g,'el análisis del agua de la app');
}

export const problemFeatureArea=section=>['problems','open-problems','problem-history','issue-closed','safety-checks'].includes(section);

export function questionNeedsWaterTest(question){
  const strings=[question?.label,question?.tip,...Object.values(question?.options??{})]
    .flatMap(value=>typeof value==='string'?[value]:Object.values(value??{})).filter(value=>typeof value==='string').join(' ');
  return /test|readings?|measur|an[aá]lisis|mide|resultado/i.test(strings)
    && /chlorine|cloro|\bpH\b|alkalinity|alcalinidad|calcium hardness|dureza c[aá]lcica|\bCYA\b|stabilizer|estabilizante|salt reading|nivel de sal/i.test(strings);
}
