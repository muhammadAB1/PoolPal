// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Panel labels are live text so the original art stays readable in either language.
const local=(text,lang)=>text[lang==='en'?0:1];
const toneClass=tone=>tone==='amber'?' info-card-art-amber':'';

export function infoCardArt(panels,{lang='en',escape,description}){
  if(!panels?.length)return '';
  const label=description? ` role="img" aria-label="${escape(local(description,lang))}"`:'';
  return `<div class="info-card-art" data-panel-count="${panels.length}"${label}>
    <div class="info-card-art-grid">${panels.map(({label,note,art,photo,alt,legend,diagram})=>`
      <figure class="info-card-art-panel">
        ${photo?`<img class="info-card-art-image" src="${escape(photo)}" alt="${alt?escape(local(alt,lang)):''}" loading="lazy" decoding="async">`
          :diagram?`<canvas class="info-card-art-image" width="320" height="216" data-diagram="${escape(diagram)}" aria-hidden="true"></canvas>`
          :`<svg class="info-card-art-image" viewBox="0 0 240 128" aria-hidden="true" focusable="false">${art}</svg>`}
        <figcaption>
          <strong>${escape(local(label,lang))}</strong>
          ${note?`<span>${escape(local(note,lang))}</span>`:''}
          ${legend?`<ul class="info-card-art-legend">${legend.map(item=>`<li><span class="info-card-art-key${toneClass(item.tone)}" aria-hidden="true"></span>${escape(local(item.label,lang))}</li>`).join('')}</ul>`:''}
        </figcaption>
      </figure>`).join('')}</div>
  </div>`;
}
