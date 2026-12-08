// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const ink='#214b55', water='#a8dbe2', pale='#d4e6e7', teal='#087b83', amber='#bc8553';
const panel=(en,es,art,note)=>({label:[en,es],art,...(note?{note}:{})});
const example=(en,es,photo)=>({label:[en,es],photo});
const outlines=art=>`<g stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
const at=(x,y,art,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
const path=(d,fill='none')=>`<path d="${d}" fill="${fill}"/>`;
const dot=(x,y,r,fill=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const pool=(marks='',fill=water)=>outlines(`
  ${path('M37 38H204l-15 68H52Z',fill)}
  ${path('M27 38h186M48 54h146')}
  <path d="M62 69q8-5 16 0t16 0m48-5q8-5 16 0t16 0" fill="none" stroke="#f8ffff"/>
  ${marks}
`);
const crossSection=marks=>outlines(`
  ${path('M20 35H220v75H20Z',water)}
  ${path('M20 28H220v12H37v70H20Z',pale)}
  ${path('M38 55h181')}
  ${marks}
`);
const camera=outlines(`
  ${path('M3 15h12l7-8h20l7 8h12v32H3Z',pale)}
  ${dot(32,31,10,'#fff')}${dot(32,31,4,teal)}
`);
const clipboard=outlines(`
  ${path('M10 7h42v59H10Z','#fff')}
  ${path('M21 3h20v12H21Z',pale)}
  ${path('M19 29h25m-25 12h25m-25 12h17')}
`);
const clock=outlines(`
  ${dot(30,32,26,pale)}${path('M30 14v18l11 7M25 3h10')}
`);
const poolRing=pool(`<path d="M49 55h142" stroke="${amber}" stroke-width="6"/>`);
const leaf=outlines(`${path('M3 19C8 3 20 2 33 3c-3 14-10 23-24 23Z','#a8b68b')}${path('M3 27 23 11')}`);
const warning=outlines(`
  <path d="M30 3 57 51H3Z" fill="#f3d7ae"/>
  ${path('M30 19v13')}${dot(30,41,1.5,ink)}
`);

export const waterCardArt={
  'surface-foam':[
    panel('Lasting foam','Espuma persistente',crossSection(
      [[72,56,8],[85,52,10],[102,56,8],[117,50,12],[135,55,8],[151,52,10],[165,57,7],[76,44,6],[100,42,8],[140,43,8]].map(([x,y,r])=>dot(x,y,r,'#fff')).join('')
    ),['A layer of bubbles stays on top.','Una capa de burbujas permanece arriba.']),
    panel('Bubbles from a jet','Burbujas de una boquilla',crossSection(
      dot(208,89,9,pale)+[[192,87,5],[177,81,4],[162,76,4],[147,79,3],[136,69,4],[120,65,3]].map(([x,y,r])=>dot(x,y,r,'#fff')).join('')
    ),['Check the feature and normal flow.','Comprueba la función y el caudal normal.']),
    panel('Film or waterline ring','Película o cerco',crossSection(
      `<path d="M41 55h146" stroke="${amber}" stroke-width="7"/>`
    ),['Check the source before cleaning.','Comprueba el origen antes de limpiar.']),
  ],
  'growth-lookalikes':[
    panel('Film on a surface','Película en la superficie',crossSection(
      `<path d="M39 58q16-8 20 5t-8 27q-11 4-12-6Z" fill="#ce8194" stroke="#ad5d77"/>`
    ),['Pink film differs from a flat stain.','Una película rosa es distinta de una mancha plana.']),
    panel('Soft white material','Material blanco blando',crossSection(
      `<path d="M81 76q11-13 22 1l-6 10-15-3Zm44 14q11-13 21-4l-4 12-13-2Zm33-21q11-9 16 2l-8 9Z" fill="#fff" stroke="#73a0ac"/>`
    ),['Flakes or strings differ from hard crust or gritty powder.','Escamas o hilos son distintos de costra dura o polvo arenoso.']),
    panel('Dust at the water surface','Polvo flotando en el agua',crossSection(
      `<g fill="#d2aa38" stroke="none">${Array.from({length:24},(_,i)=>dot(46+i*6.3,54+(i%3)*3,2.25,'#d2aa38')).join('')}</g>`
    ),['Pollen may collect along the waterline.','El polen puede acumularse en la línea del agua.']),
  ],
  'fire-draining':[
    panel('Professional check of pool and ground','Revisión profesional de la piscina y el terreno',outlines(`
      <path d="M19 49h201v59H19Z" fill="#eadbc4"/>
      ${path('M55 49l13 44h104l13-44Z',water)}
      <path d="M22 98q9-7 18 0t18 0m126 0q9-7 18 0t18 0" fill="none" stroke="${teal}"/>
      ${path('M31 92V68m-5 5 5-6 5 6m173 19V68m-5 5 5-6 5 6')}
    `)),
    panel('Keep it out of storm drains','Evita los desagües de lluvia',outlines(`
      ${path('M44 102h153M71 91h99',pale)}
      ${path('M75 70h90v24H75Z',pale)}
      ${path('M94 76v11m18-11v11m18-11v11m18-11v11')}
      ${dot(120,56,43,'none')}
      <path d="M89 25l62 62" fill="none" stroke="${amber}" stroke-width="6"/>
    `)),
  ],
  'fire-protection':[
    panel('Fitted respirator and goggles','Mascarilla bien ajustada y gafas',outlines(`
      ${path('M86 99c0-14 15-22 26-24l16 0c11 2 26 10 26 24v9H86Z',pale)}
      ${dot(120,52,32,'#f6dfc6')}
      ${path('M90 45c10-16 28-21 46-13l13 14M92 51h56v13H92Z','#fff')}
      ${path('M120 47v12m-25 4 13 15h24l13-15-25-8Z',pale)}
      ${path('m89 63 13 4m49-4-13 4m-25 4h14')}
    `)),
    panel('Gloves and covered skin','Guantes y piel cubierta',outlines(`
      ${path('M78 35l27-16 15 11 15-11 28 17 23 37-19 11-14-19v42H87V65L73 84 54 73Z',pale)}
      ${path('M105 20q15 25 30 0M89 72h62')}
      ${path('m51 78-9 22 17 9 14-21m116-10 9 22-17 9-14-21',water)}
    `)),
  ],
  'fire-sources':[
    panel('Ash from plants','Ceniza de plantas',outlines(`
      ${path('M40 98h161M108 85v14m-22-25 23-35 23 35h-46ZM66 83l17-25 18 25Z',pale)}
      ${path('M149 43l6-4m18 15 7 2m11 17 5 5m-51-7 5-4m26 23 7-5')}
    `)),
    panel('Ash from buildings or vehicles','Ceniza de edificios o vehículos',outlines(`
      ${path('M47 49l45-25 45 25v45H47Z',pale)}
      ${path('M44 49l48-29 48 29M75 94V66h27v28')}
      ${path('M138 90h58V77l-12-13h-21l-8 13h-17Z',water)}
      ${dot(151,92,6,ink)}${dot(185,92,6,ink)}
      ${path('M137 27l7 4m16 12 7-3m14 7 7 3')}
    `)),
    example('Water used to fight a fire','Agua de extinción','/troubleshooting-art/surface-source-fire.svg'),
  ],
  'dark-spots':[
    example('Dark spots on a pool surface','Puntos oscuros en una superficie','/problem-photos/algae-black-spots.webp'),
    panel('Note the location from the deck','Anota la ubicación desde el borde',
      pool(path('M63 86h50m-42 7h47','none'))+at(151,13,camera,.8)),
  ],
  'surface-mold':[
    panel('Small sealed spot above water','Zona pequeña y sellada fuera del agua',outlines(`
      ${path('M56 29h128v79H56Z','#fff')}
      ${path('M58 73h124v33H58Z',water)}
      ${path('M83 30v42m26-42v42m26-42v42m26-42v42M57 51h125')}
      ${dot(117,61,4,teal)}${dot(124,57,3,teal)}${dot(126,64,2,teal)}
    `)),
    panel('Cover or hidden damp area','Cubierta o humedad oculta',outlines(`
      ${path('M46 43h149v57H46Z',pale)}
      ${path('M48 52h145v19H48Z',water)}
      ${path('M53 52l19 19m16-19 19 19m16-19 19 19m16-19 19 19')}
    `)+at(156,22,warning,.66)),
  ],
  'surface-ring':[
    panel('Greasy ring at the waterline','Cerco graso en la línea del agua',poolRing),
    panel('Test one small spot','Prueba en una zona pequeña',
      poolRing+`<rect x="99" y="54" width="38" height="26" rx="6" fill="none" stroke="#00797b" stroke-width="2" stroke-dasharray="4 3"/><path d="M107 71h20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
      ['Look for what stays after one gentle wipe.','Fíjate en lo que queda tras una limpieza suave.']),
    example('Hard white crust','Costra blanca dura','/problem-photos/milky-surface-buildup.webp'),
  ],
  'unknown-surface':[
    panel('Photograph from the deck','Haz la foto desde el borde',
      pool(path('M73 88q27-18 55 1t42-5','#c7c2a0'))+at(143,7,camera,.86)),
    panel('Record where and when','Anota dónde y cuándo',
      at(65,31,clipboard,1.08)+at(139,43,clock,.7)),
  ],
  'pollen-growth':[
    example('Dust on the water or its edge','Polvo sobre el agua o en el borde','/problem-photos/cloudy-green-floating-pollen.webp'),
    example('Growth below the waterline','Crecimiento bajo la línea del agua','/problem-photos/algae-mustard-dust.webp'),
  ],
  'disinfection-restart':[
    panel('A condition goes out of range','Una condición sale de rango',
      at(77,19,clipboard,1.22)+at(138,35,warning,.75)),
    panel('Test again, then restart at zero','Vuelve a medir y empieza de cero',
      at(60,28,clipboard,1.02)+at(134,32,clock,.98)+outlines(path('M132 53q-12 24 12 39m-14-22-3-16 15 3'))),
  ],
  'water-metal-test':[
    panel('Pool water sample','Muestra del agua de piscina',outlines(`
      ${path('M67 30h40v67H67Z',pale)}
      ${path('M63 27h48v13H63Z',water)}
      ${path('M69 66h36v29H69Z',water)}
      ${path('M137 25h42v72h-42Z','#fff')}
      ${path('M144 40h27m-27 12h27m-27 12h27m-27 12h20')}
    `)),
    panel('Fill water sample, if needed','Muestra de relleno, si hace falta',outlines(`
      ${path('M72 24h51q27 0 27 25h-23q0-9-9-9H72Z',pale)}
      ${path('M137 54q-9 12 0 15 9-3 0-15Z',water)}
      ${path('M118 79h42v34h-42Z',pale)}
      ${path('M121 96h36v14h-36Z',water)}
    `)),
  ],
  'water-dark-stop':[
    panel('Deepest floor is hidden','No se ve el fondo más profundo',
      pool(path('M55 86q19-9 41 0t45 0 44-1','none'),'#587e88')+at(159,12,warning,.75)),
    example('Water entered from outside','Entró agua de fuera','/troubleshooting-art/pool-source-runoff.svg'),
  ],
  'water-growth-return':[
    panel('Clear after treatment','Clara tras el tratamiento',pool()),
    panel('New patches appear later','Aparecen manchas más tarde',pool(outlines(
      `${dot(83,82,7,'#92a777')}${dot(98,89,5,'#92a777')}${dot(89,92,4,'#92a777')}`
    ))),
  ],
  'water-repeat-haze':[
    panel('Clear between checks','Clara entre comprobaciones',pool()),
    panel('Haze comes back','Vuelve la turbidez',pool(
      `<path d="M50 64h146l-8 34H58Z" fill="#eef4f1" stroke="none"/>
      <path d="M60 76h90m-70 12h100" fill="none" stroke="#b1c7c7"/>`
    )),
  ],
  'water-rain-or-runoff':[
    example('Rain falls straight into the pool','La lluvia cae directamente en la piscina','/troubleshooting-art/pool-source-direct.svg'),
    example('Outside water crosses the edge','El agua de fuera cruza el borde','/troubleshooting-art/pool-source-runoff.svg'),
  ],
  'water-film-source':[
    panel('A line at the water’s edge','Un cerco en el borde del agua',poolRing),
    panel('Visible drips by equipment','Goteos visibles junto al equipo',outlines(`
      ${path('M50 34h84q20 0 20 20v18h-19V54H50Z',pale)}
      ${path('M144 79q-12 15 0 19 12-4 0-19Z',water)}
      ${path('M103 107q11-7 23 0t23 0 23 0')}
    `)),
    example('Water came over the edge','El agua entró por el borde','/troubleshooting-art/pool-source-runoff.svg'),
  ],
  'water-debris-tool':[
    panel('Pool net for floating debris','Red para restos flotantes',pool()+at(113,54,leaf,.7)+outlines(`
      ${path('M161 73l32-52')}
      <ellipse cx="145" cy="79" rx="19" ry="12" fill="none"/>
      ${path('M130 72l12 17m-5-21 15 20m-23-8h31')}
    `)),
    panel('Fine mesh when approved','Malla fina si el plan lo permite',pool()+outlines(`
      ${path('M147 75l34-50')}
      <ellipse cx="131" cy="83" rx="22" ry="13" fill="#effafa"/>
      ${path('M115 75l17 20m-7-23 17 22m-29-14h34m-38 5h38m-33 5h32')}
    `)),
    panel('Pool vacuum when approved','Aspirador si el plan lo permite',pool()+outlines(`
      ${path('M136 91l30-46M104 83h40l11 13H94Z',pale)}
      ${dot(102,100,3,ink)}${dot(146,100,3,ink)}
    `)),
  ],
};
