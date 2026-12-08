// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Draw the exact example readings rather than relying on a generic gauge image.
export function filterPressureIllustration({lang,escape}){
  const s=(en,es)=>lang==='en'?en:es;
  const point=(value,radius)=>{
    const angle=(135+value*9)*Math.PI/180;
    return [110+radius*Math.cos(angle),92+radius*Math.sin(angle)];
  };
  const gauge=(value,label,warning=false)=>{
    const ticks=Array.from({length:31},(_,n)=>{
      const major=n%5===0,a=point(n,major?57:62),b=point(n,69);
      return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#6c838d" stroke-width="${major?2:1}"/>`;
    }).join('');
    const [x,y]=point(value,54),a=point(18,63),b=point(20,63);
    return `<svg class="filter-pressure-gauge" viewBox="0 0 220 190" role="img" aria-label="${escape(label)}" focusable="false">
      <rect x="100" y="166" width="20" height="16" rx="3" fill="#9bb0b7"/>
      <path d="M90 183h40" stroke="#6c838d" stroke-width="6" stroke-linecap="round"/>
      <circle cx="110" cy="92" r="78" fill="#e4ecef" stroke="#9bb0b7" stroke-width="2"/>
      <circle cx="110" cy="92" r="71" fill="#fff"/>
      ${warning?`<path d="M${a.join(' ')} A63 63 0 0 1 ${b.join(' ')}" fill="none" stroke="#f6d79b" stroke-width="14"/>`:''}
      ${ticks}
      <line x1="110" y1="92" x2="${x}" y2="${y}" stroke="${warning?'#a76112':'#087f83'}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="110" cy="92" r="8" fill="${warning?'#a76112':'#087f83'}"/>
      <circle cx="110" cy="92" r="3" fill="#fff"/>
    </svg>`;
  };
  return `<figure class="filter-pressure-example">
    <figcaption>${s('An example with a 10 psi clean reading','Un ejemplo con una lectura limpia de 10 psi')}. ${s('The gauges show a scale from 0 to 30 psi.','Los manómetros muestran una escala de 0 a 30 psi.')}</figcaption>
    <div class="filter-pressure-comparison">
      <div class="filter-pressure-card">
        <h3>${s('Just cleaned','Recién limpiado')}</h3>
        ${gauge(10,s('Pressure gauge pointing to 10 psi after cleaning','Manómetro que marca 10 psi después de limpiar'))}
        <p class="filter-pressure-value">10 <span>psi</span></p>
        <p class="filter-pressure-note">${s('Save this as your clean reading.','Guarda esta lectura limpia.')}</p>
      </div>
      <div class="filter-pressure-card filter-pressure-card--clean">
        <h3>${s('Time to clean again','Toca volver a limpiar')}</h3>
        ${gauge(19,s('Pressure gauge pointing to 19 psi, within the 18 to 20 psi cleaning range for this example','Manómetro que marca 19 psi, dentro del rango de limpieza de 18 a 20 psi de este ejemplo'),true)}
        <p class="filter-pressure-value">18–20 <span>psi</span></p>
        <p class="filter-pressure-note">${s('8–10 psi above the clean reading. The needle shows 19 psi.','8–10 psi por encima de la lectura limpia. La aguja marca 19 psi.')}</p>
      </div>
    </div>
    <p class="filter-pressure-reminder">${s('Compare at the same pump speed and in the same pool or spa mode.','Compara a la misma velocidad y en el mismo modo de piscina o spa.')}</p>
  </figure>`;
}
