// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {animalQuestions} from './animal-care.js';
import {spotQuestions} from './spot-care.js';
import {surfaceLocationQuestions} from './surface-location.js';
import {floatingQuestions} from './floating-care.js';
import {fireQuestions} from './fire-care.js';
import {growthQuestions} from './growth-care.js';
import {balanceQuestions} from './balance-care.js';
import {saltQuestions} from './salt-care.js';
import {accessQuestions} from './access-care.js';
import {physicalQuestions} from './surface-care.js';
import {controlQuestions} from './control-care.js';
import {heatingQuestions} from './heating-care.js';
import {cleanerQuestions} from './cleaner-care.js';
import {chemistryQuestions} from './chemistry-care.js';
import {equipmentQuestions} from './equipment-care.js';
import {waterLossQuestions} from './water-loss-care.js';
import {productDoseQuestions} from './product-dose-review.js';
import {metalNames,metalQuestions} from './metal-evidence.js';
import {particleQuestions} from './particle-care.js';
import {refinementQuestions} from './problem-refinement.js';
import {surfaceQuestions} from './surface-buildup.js';
import {handoffQuestions} from './presentation-handoffs.js';
import {debrisQuestions} from './dark-water-care.js';
import {en as tr} from './diagnosis.js';
import {nextFlashQuestion} from './metal-flash.js';
import {sewageQuestions} from './sewage-care.js';
import {incidentChoices} from './pool-incidents.js';

const question = (label, options, tip) => ({
  label:tr(...label),
  tip:tip&&tr(...tip),
  options:Object.fromEntries(Object.entries(options).map(([key,value])=>[key,tr(...value)])),
});

export const followups = {
  ...Object.fromEntries(Object.entries(incidentChoices).map(([key,{label,options}])=>[key,question(label,options)])),
  ...animalQuestions,...spotQuestions,...surfaceLocationQuestions,
  ...floatingQuestions,...fireQuestions,
  ...growthQuestions,
  ...balanceQuestions,
  ...saltQuestions,...accessQuestions,
  ...physicalQuestions,
  ...waterLossQuestions,
  ...cleanerQuestions,
  ...heatingQuestions,
  ...controlQuestions,
  ...equipmentQuestions,
  ...chemistryQuestions,
  ...productDoseQuestions,
  ...metalQuestions,
  ...particleQuestions,
  ...refinementQuestions,
  ...surfaceQuestions,
  ...handoffQuestions,
  ...debrisQuestions,
  ...sewageQuestions,
  safety:question(['Which of these hazards have you noticed?','¿Cuál de estos peligros has observado?'],{
    none:['None of these observed','No he observado ninguno de estos peligros'],
    contamination:['Possible floodwater, sewage, a chemical spill, poop, or vomit','Posible inundación, aguas residuales, derrame químico, heces o vómito'],
    fumes:['Strong fumes, heat, or an unusual chemical reaction','Gases intensos, calor o reacción química extraña'],
    electrical:['An electrical hazard near the pool or pump','Un peligro eléctrico cerca de la piscina o la bomba'],
    access:['An unsafe gate, barrier, pool cover, or entry','Puerta, barrera, cubierta o entrada inseguras'],
    drain:['A damaged or missing drain cover','Una tapa de desagüe dañada o ausente'],
  }),
  sample:question(['Looking at the pool from the deck, what do you see?','Al mirar la piscina desde el borde, ¿qué ves?'],{
    surface:['White marks or buildup are on the walls, steps, or tiles','Hay marcas o depósitos blancos en paredes, escalones o azulejos'],
    bubbles:['Most of the haze is around the jets, where I can see tiny bubbles','La turbidez se concentra cerca de las boquillas, donde veo burbujas pequeñas'],
    settles:['I can see small bits of dirt or debris in the cloudy water','Veo partículas pequeñas de suciedad o residuos en el agua turbia'],
    afterAlgae:['Fine pale dust remains after an algae treatment','Queda polvo claro fino tras tratar las algas'],
    granules:['Grains or powder remain where a product was added','Quedan granos o polvo donde se añadió un producto'],
    returned:['Material keeps coming out of a return jet','Sale material repetidamente por una boquilla'],
    stays:['The water looks cloudy or discolored, and I don’t see either clue','El agua sigue turbia o de otro color y no veo ninguna de esas pistas'],
  },['The jets are the openings where water flows back into the pool.','Las boquillas son las aberturas por donde el agua vuelve a la piscina.']),
  circulation:question(['When the jets seem weak, what else can you see from the deck or outside the equipment?','Cuando las boquillas tienen poco caudal, ¿qué más se ve desde el borde o por fuera del equipo?'],{
    basket:['The skimmer basket is visibly packed with debris','El cesto del skimmer está visiblemente lleno de restos'],
    gauge:['The filter gauge is higher than its usual clean reading','El manómetro está por encima de la lectura habitual con el filtro limpio'],
    neither:['Neither of those','Ninguna de las dos cosas'],
    unknown:['I can’t see the basket or gauge safely','No puedo ver el cesto o el manómetro con seguridad'],
  },['Only look from the outside. Leave the equipment closed.','Mira solo desde fuera y deja el equipo cerrado.']),
  whiteSource:question(['Was there a recent change that matches the white dust or flakes?','¿Hubo algún cambio reciente que coincida con el polvo o las escamas blancas?'],{
    plaster:['White dust appeared after a new plaster finish','Apareció polvo blanco tras estrenar un revestimiento de yeso'],
    product:['White flakes appeared right after one known calcium, alkalinity or pH product','Salieron escamas blancas justo después de usar un solo producto conocido para el calcio, la alcalinidad o el pH'],
    neither:['Neither of those','Ninguno de esos cambios'],
  }),
  milkyChange:question(['What changed shortly before the water turned milky?','¿Qué cambió poco antes de que el agua se pusiera lechosa?'],{
    plaster:['The pool was newly plastered and I noticed white dust','Se aplicó un revestimiento de yeso nuevo y vi polvo blanco'],
    product:['The haze started soon after adding a calcium, alkalinity, or pH product','La turbidez empezó poco después de añadir un producto para el calcio, la alcalinidad o el pH'],
    filter:['It started after the filter was cleaned, serviced, or restarted','Empezó después de limpiar, revisar o volver a poner en marcha el filtro'],
    algae:['Fine pale particles remained after an algae treatment','Quedaron partículas claras tras tratar las algas'],
    none:['I didn’t notice any of those changes','No observé ninguno de esos cambios'],
  }),
  milkyFilter:question(['What do you notice at the return jets or filter?','¿Qué notas en las boquillas de retorno o en el filtro?'],{
    de:['I have a DE (diatomaceous earth) filter and saw white powder coming from the jets','Tengo un filtro de tierra de diatomeas y vi salir polvo blanco por las boquillas'],
    bubbles:['Tiny bubbles are visible where the water comes back into the pool','Se ven burbujas pequeñas donde vuelve el agua a la piscina'],
    gauge:['Filter pressure is higher than my clean-filter reading at the same pump speed','La presión supera la lectura del filtro limpio a la misma velocidad de la bomba'],
    returned:['Sand or other dirt keeps coming out of the jets','Sale arena u otra suciedad repetidamente por las boquillas'],
    none:['None of these match what I see','Ninguna de estas opciones coincide con lo que veo'],
  }),
  persistentCloud:question(['What stays cloudy or keeps coming back?','¿Qué sigue turbio o vuelve a aparecer?'],{
    first:['This is the first time, or I haven’t checked again yet','Es la primera vez o aún no he vuelto a comprobarlo'],
    haze:['The haze stays or comes back even when the filter runs normally. I don’t see green water or colored growth','La turbidez sigue o vuelve aunque el filtro funcione bien. No veo agua verde ni manchas de color'],
    greenWater:['Cloudy green water came back, and I can see it now','El agua verde y turbia volvió y la veo ahora'],
    greenPatches:['Green patches came back, and I can see them now','Las manchas verdes volvieron y las veo ahora'],
    mustard:['Yellow dust on a wall or step brushed off, then came back. I can see it now','El polvo amarillo de una pared o escalón se desprendió al cepillar y volvió. Lo veo ahora'],
  },['Choose a green or yellow option if it cleared after brushing and a full algae treatment, then came back.','Elige una opción verde o amarilla si desapareció tras cepillar y hacer un tratamiento completo contra las algas, y luego volvió.']),
  milkyReadings:question(['Which result best fits your latest water test?','¿Qué resultado coincide mejor con tu último análisis del agua?'],{
    mineral:['pH is high, and calcium hardness or total alkalinity is also high','El pH está alto y la dureza cálcica o la alcalinidad total también están altas'],
    low:['Free chlorine is below my pool’s target','El cloro libre está por debajo del objetivo de mi piscina'],
    high:['Free chlorine is above my pool’s target','El cloro libre está por encima del objetivo de mi piscina'],
    inRange:['Free chlorine, pH, alkalinity, and calcium hardness are all in range','El cloro libre, el pH, la alcalinidad y la dureza cálcica están dentro de sus intervalos'],
    other:['I have results, but none of these describe them','Tengo resultados, pero ninguna opción los describe'],
    unknown:['I don’t have these readings yet','Aún no tengo estos valores'],
  },['Use recent results or test free chlorine, pH, alkalinity, and calcium hardness.','Usa resultados recientes o mide cloro libre, pH, alcalinidad y dureza cálcica.']),
  mineralProduct:question(['Which product went in before you saw the white particles?','¿Qué producto se añadió antes de que vieras las partículas blancas?'],{
    calcium:['A calcium hardness increaser','Un producto para subir la dureza cálcica'],
    alkalinity:['An alkalinity increaser or pH increaser','Un producto para subir la alcalinidad o el pH'],
    calhypo:['Cal-hypo chlorine shock','Cloro de choque de hipoclorito cálcico'],
    phosphate:['A phosphate remover','Un eliminador de fosfatos'],
    other:['A different product','Otro producto'],
    unknown:['I don’t know which product was added','No sé qué producto se añadió'],
  },['Use the label or your treatment log.','Usa la etiqueta o tu registro de tratamientos.']),
  patches:question(['What happened the last time the patches were cleaned?','¿Qué pasó la última vez que limpiaste las manchas?'],{
    recurring:['The patches returned after cleaning','Las manchas volvieron después de limpiar'],
    brushed:['The patches released a colored cloud when brushed','Las manchas soltaron una nube de color al cepillarlas'],
    neither:['Neither of those','No pasó ninguna de esas cosas'],
  }),
  algaeColor:question(['Which description best matches the algae or growth you can see?','¿Qué descripción coincide mejor con las algas o el crecimiento que ves?'],{
    green:['Green patches, a green film, or a green cloud when brushed','Manchas verdes, película verde o una nube verde al cepillar'],
    yellow:['Yellow or mustard-colored dust that brushes away and returns','Polvo amarillo o mostaza que se desprende al cepillar y vuelve'],
    black:['Firm black or very dark spots that stayed attached or came back after earlier brushing','Puntos negros o muy oscuros y firmes que siguieron adheridos o volvieron tras un cepillado previo'],
    pink:['A soft-looking pink or reddish film','Una película blanda de color rosa o rojizo'],
    white:['Soft white flakes, clumps, or strings','Escamas, grumos o hilos blancos blandos'],
    pollen:['Yellow powder floating on the water','Polvo amarillo flotando en el agua'],
    water:['The water is green, but I see no surface patches','El agua está verde, pero no veo manchas en las superficies'],
  },['A flat dark stain alone does not point to black algae.','Una mancha oscura y plana, por sí sola, no apunta a algas negras.']),
  algaeRecurrence:question(['Did the algae clear and then come back after a full treatment?','¿Desaparecieron las algas y luego volvieron tras un tratamiento completo?'],{
    returned:['Yes. I brushed and finished the treatment. The growth or cloudy green water cleared, then came back','Sí. Cepillé y terminé el tratamiento. Las algas o el agua verde y turbia desaparecieron y luego volvieron'],
    first:['No. This is the first time I’ve seen it','No. Es la primera vez que lo veo'],
    still:['It hasn’t cleared, or I haven’t finished a full treatment','No ha desaparecido o aún no he terminado un tratamiento completo'],
    unknown:['I’m not sure','No lo sé'],
  },['If you have readings from before the algae came back, check free chlorine, pH, and stabilizer (CYA).','Si tienes resultados de antes de que volviera el alga, revisa el cloro libre, el pH y el estabilizante (CYA).']),
  greenClarity:question(['From the deck, does the water look clear or cloudy?','Desde el borde, ¿el agua se ve clara o turbia?'],{
    clear:['Clear. The water looks transparent, with a green or turquoise tint.','Clara. El agua se ve transparente, con un tono verde o turquesa.'],
    cloudy:['Cloudy. The green water looks hazy or murky.','Turbia. El agua verde se ve opaca o con neblina.'],
    local:['The color or haze is mostly in one area','El color o la turbidez se concentra en una zona'],
  }),
  greenAppearance:question(['From the deck, which best describes the green water?','Desde el borde, ¿cómo se ve el agua verde?'],{
    cloudy:['The water is green and cloudy across most of the pool','El agua se ve verde y turbia en casi toda la piscina'],
    clear:['The water has a green or turquoise tint but looks clear where I can see it','El agua tiene un tono verde o turquesa, pero se ve transparente donde puedo verla'],
    local:['The color or cloudiness is mostly in one area','El color o la turbidez se concentra en una zona'],
  }),
  greenTiming:question(['How did the green color start?','¿Cómo apareció el color verde?'],{
    gradual:['The water got greener over time','El agua fue poniéndose verde con el tiempo'],
    metalEvent:['It turned green soon after adding chlorine, using a copper-based product, or topping up the pool','Se puso verde poco después de añadir cloro, usar un producto con cobre o rellenar la piscina'],
    dirt:['It started when visible dirt or debris blew in or got stirred up','Empezó cuando entraron o se removieron tierra o residuos visibles'],
    treated:['It changed after I treated algae','Cambió después de tratar las algas'],
    noPattern:['I didn’t notice a change that explains it','No observé ningún cambio que lo explique'],
  }),
  greenChlorine:question(['What did your latest free chlorine test show before treating the green water?','¿Qué indicó el último análisis de cloro libre antes de tratar el agua verde?'],{
    low:['Free chlorine was below my pool’s target','El cloro libre estaba por debajo del objetivo de mi piscina'],
    inRange:['Free chlorine was within my pool’s target range','El cloro libre estaba dentro del intervalo objetivo de mi piscina'],
    high:['Free chlorine was above my pool’s target','El cloro libre estaba por encima del objetivo de mi piscina'],
    unknown:['I don’t have a recent free chlorine reading','No tengo un valor reciente de cloro libre'],
  },['Use a recent reading you already have, or test the water if you do not have a reading.','Usa un valor reciente que ya tengas o analiza el agua si no tienes un resultado.']),
  greenMetals:question(['Do you have any evidence of metals in the water?','¿Tienes alguna pista de que haya metales en el agua?'],{
    copper:['A recent test detected copper','Un análisis reciente detectó cobre'],
    iron:['A recent test detected iron','Un análisis reciente detectó hierro'],
    manganese:['A recent test detected manganese','Un análisis reciente detectó manganeso'],
    ...Object.fromEntries(Object.entries(metalNames).filter(([key])=>key.includes('-'))
      .map(([key,name])=>[key,[name.en,name['es-ES']]])),
    confirmed:['A test detected metal, but I’m not sure which one','Un análisis detectó metal, pero no sé cuál'],
    source:['The fill water is known to contain metals or I used a product that lists copper','Sé que el agua de llenado tiene metales o usé un producto que indica cobre en la etiqueta'],
    negative:['A recent test found no copper, iron, or manganese','Un análisis reciente no detectó cobre, hierro ni manganeso'],
    unknown:['I don’t have a recent metal test result','No tengo un resultado reciente de metales'],
  },['Use a recent metal test result, or test the pool water if you do not have one. Record which metal was found.','Usa un resultado reciente de metales o analiza el agua de la piscina si no tienes uno. Anota qué metal se detectó.']),
  greenDebris:question(['What happens to the green cloud when the water settles?','¿Qué pasa con la nube verde cuando el agua se calma?'],{
    settles:['It stays near the disturbed area and fades as the dirt settles','Se queda cerca de la zona removida y se disipa cuando la tierra se deposita'],
    persists:['I can see bits of debris, but the water stays green throughout the pool','Veo partículas de residuos, pero el agua sigue verde en toda la piscina'],
    none:['I haven’t seen dirt settle or the color fade','No he visto que se deposite tierra ni que se disipe el color'],
  }),
  tintSample:question(['Does the color change when you look from another side of the pool or when the light changes?','¿Cambia el color cuando miras desde otro lado de la piscina o cuando cambia la luz?'],{
    lighting:['The tint only shows up in certain light or from certain angles','El tono solo se ve con cierta luz o desde ciertos ángulos'],
    colored:['I can still see the tint from different spots around the pool','Sigo viendo el tono desde distintos lugares alrededor de la piscina'],
  }),
  metals:question(['What did a recent metal test or refill tell you?','¿Qué indicó un análisis reciente de metales o el agua de llenado?'],{
    unknown:['I don’t have a recent metal test result','No tengo un resultado reciente de metales'],
    neither:['A recent metal test found none of these metals','Un análisis reciente no detectó ninguno de estos metales'],
    copper:['A recent test detected copper','Un análisis reciente detectó cobre'],
    iron:['A recent test detected iron','Un análisis reciente detectó hierro'],
    manganese:['A recent test detected manganese','Un análisis reciente detectó manganeso'],
    confirmed:['A test detected metal, but I’m not sure which one','Un análisis detectó metal, pero no sé cuál'],
    source:['The tint appeared right after I added water that looked rusty or was known to contain metals','El tono apareció justo después de añadir agua que tenía color óxido o que ya sabía que contenía metales'],
  },['Use a recent metal test result, or test the pool water if you do not have one. Use a test that identifies copper and iron, and include manganese if it is suspected.','Usa un resultado reciente de metales o analiza el agua de la piscina si no tienes uno. Usa una prueba que identifique cobre y hierro e incluye manganeso si lo sospechas.']),
  manganeseCheck:question(['Did the report include a manganese test?','¿El informe incluía una prueba de manganeso?'],{
    detected:['It found manganese','Detectó manganeso'],
    negative:['Manganese was tested and was not detected','Se analizó el manganeso y no se detectó'],
    notTested:['I only tested copper and iron, or the report does not list manganese','Solo medí cobre y hierro, o el informe no incluye manganeso'],
  }),
  algaeAfterCare:question(['What do you see after algae treatment and the full label wait?','¿Qué ves tras tratar las algas y completar la espera?'],{
    clear:['The water is clear and the patches are gone','El agua está clara y las manchas desaparecieron'],
    patches:['Attached patches are coming back','Están volviendo manchas adheridas'],
    dust:['The patches faded. Pale dust is on the floor.','Las manchas disminuyeron y queda polvo claro en el fondo'],
  }),
  blackAlgaeAfterCare:question(['What do the spots look like after the label wait?','¿Cómo se ven los puntos tras la espera de la etiqueta?'],{
    clear:['The water is clear and the raised spots are gone','El agua está clara y los puntos elevados desaparecieron'],
    patches:['Black spots are still raised or are growing back','Los puntos negros siguen elevados o están volviendo'],
    flat:['Only flat dark marks remain','Solo quedan manchas oscuras planas'],
    damage:['The finish is pitted, peeling, or cracked','El acabado tiene huecos, se pela o está agrietado'],
    dust:['The spots are gone. Loose dust is on the floor.','Se fueron los puntos. Queda polvo suelto en el fondo.'],
  }),
  metalIdentity:question(['Which metal does your test report name?','¿Qué metal indica tu informe de análisis?'],{
    copper:['Copper','Cobre'],
    iron:['Iron','Hierro'],
    manganese:['Manganese','Manganeso'],
    multiple:['More than one metal','Más de un metal'],
    unknown:['My report does not identify the metal','Mi informe no identifica el metal'],
  },['Check the test report. If it only says “metals,” use a test that identifies copper and iron, plus manganese if suspected. The metal name helps you choose the right removal product.','Consulta el informe. Si solo indica «metales», usa una prueba que identifique cobre y hierro, y manganeso si se sospecha. El nombre del metal te ayuda a elegir el producto de eliminación adecuado.']),
  chlorinatedAppearance:question(['How did the color and clarity change after adding chlorine?','¿Cómo cambiaron el color y la claridad después de añadir cloro?'],{
    tinted:['The pool stayed clear but quickly took on a different color','El agua siguió transparente pero cambió de color enseguida'],
    clouded:['The water became cloudy or I saw suspended particles','El agua se enturbió o vi partículas en suspensión'],
    existing:['The color was already there before I added chlorine','El color ya estaba antes de añadir cloro'],
    other:['None of these describes the change','Ninguna de estas opciones describe el cambio'],
  }),
  debris:question(['What did you actually see in the water when the color changed?','¿Qué viste en el agua cuando cambió de color?'],{
    leaves:['A lot of leaves or other plant debris','Muchas hojas u otros restos vegetales'],
    soil:['Visible soil or sediment that settled','Tierra o sedimentos visibles que se depositaron'],
    runoff:['Floodwater or runoff visibly flowed into the pool','Vi entrar agua de inundación o escorrentía en la piscina'],
    none:['None of these clues','Ninguna de estas pistas'],
  }),
  products:question(['How did the cloudiness relate to the products you added?','¿Qué relación tuvo la turbidez con los productos que añadiste?'],{
    dose:['I may have added too much of a pool product','Puede que haya añadido demasiado producto para piscinas'],
    local:['I used one product, and a cloudy patch appeared where I poured it in','Usé un producto y apareció una nube turbia donde lo eché'],
    particles:['White flakes appeared after using a calcium, alkalinity, or pH product','Aparecieron escamas blancas tras usar un producto para el calcio, la alcalinidad o el pH'],
    separate:['Products were added separately to the pool, and the water changed color','Los productos se añadieron por separado a la piscina y cambió el color del agua'],
    mixed:['Products touched in a bucket, feeder, or skimmer before they were diluted in the pool','Los productos se tocaron en un cubo, dosificador o skimmer antes de diluirse en la piscina'],
    none:['None of these, or I’m not sure which products were used','Ninguna de estas opciones o no sé qué productos se usaron'],
  },['Use the labels or notes you already have. Leave the chemicals where they are.','Consulta las etiquetas o notas que ya tengas. Deja los productos donde están.']),
  reactionSigns:question(['Apart from water color, what happened around the chemicals?','Además del color del agua, ¿qué ocurrió cerca de los productos?'],{
    none:['Only a change in the water. No fumes, unusual heat, splashing, or physical symptoms.','No hubo gases, calor extraño, salpicaduras ni síntomas físicos; solo cambió el agua'],
    active:['There are fumes, unusual heat, bubbling in a container, or splashing from the mixture','Hay gases, calor extraño, burbujeo en un recipiente o salpicaduras de la mezcla'],
    exposure:['Someone has breathing irritation or chemical contact with skin or eyes','Alguien tiene irritación al respirar o contacto del producto con piel u ojos'],
  },['Answer from what you already observed. Do not approach a container or feeder to inspect it.','Responde según lo que ya observaste. No te acerques a un recipiente o dosificador para revisarlo.']),
  flashColor:question(['What color did the water turn after chlorination?','¿De qué color se puso el agua tras añadir cloro?'],{
    green:['Green or turquoise','Verde o turquesa'],
    rust:['Tea-brown, rusty orange, or red-brown','Marrón té, naranja óxido o marrón rojizo'],
    purple:['Purple, violet, or very dark purplish water','Morado, violeta o muy oscuro con tono morado'],
    white:['White or milky, with or without visible flakes','Blanco o lechoso, con o sin escamas visibles'],
    other:['Another tint, or none of these examples matches','Otro tono o ninguna de estas imágenes coincide'],
  },['Images are visual examples. Color can suggest a cause, but a test confirms the metal.','Las imágenes son ejemplos visuales. El color puede sugerir una causa, pero el análisis confirma el metal.']),
  flashTiming:question(['How soon did the color change after chlorine was added?','¿Cuánto tardó en cambiar el color tras añadir cloro?'],{
    immediate:['Within minutes or as the treated water mixed','En minutos o al mezclarse el agua tratada'],
    later:['It developed gradually later that day or afterward','Fue apareciendo más tarde ese día o después'],
    existing:['The color was already present beforehand','El color ya estaba antes'],
    unknown:['I did not see when the change started','No vi cuándo empezó el cambio'],
  }),
  secondProduct:question(['Which product category was used with or before the chlorine?','¿Qué tipo de producto se usó con el cloro o antes de él?'],{
    copper:['An algaecide whose label lists copper or chelated copper','Un alguicida que indica cobre o cobre quelado en la etiqueta'],
    nonmetal:['An algaecide labeled non-metallic, polyquat, or quat','Un alguicida indicado como sin metales, policuaternario o quat'],
    balancer:['A calcium, alkalinity, or pH adjustment product','Un producto para ajustar calcio, alcalinidad o pH'],
    phosphate:['A phosphate remover','Un eliminador de fosfatos'],
    chlorineOnly:['Only chlorine was added','Solo se añadió cloro'],
    unknown:['Another product category, or I cannot identify it from the label','Otro tipo de producto o no puedo identificarlo en la etiqueta'],
  },['Choose the category printed on the label; no product name is required. Do not handle a reacting container.','Elige el tipo indicado en la etiqueta; no hace falta escribir el nombre. No manipules un recipiente que esté reaccionando.']),
  flashStain:question(['Is the color in the water, on the pool finish, or both?','¿El color está en el agua, en el revestimiento o en ambos?'],{
    water:['The water is tinted, with no new surface marks I can see','El agua tiene color y no veo manchas nuevas en el revestimiento'],
    surface:['New stains or deposits are attached to the pool finish','Hay manchas o depósitos nuevos adheridos al revestimiento'],
    both:['Both tinted water and new surface stains','El agua tiene color y hay manchas nuevas'],
  }),
  sanitizer:question(['What did a fresh free chlorine test show?','¿Qué indicó un análisis reciente de cloro libre?'],{
    low:['It was below the target for my pool','Estaba por debajo del objetivo para mi piscina'],
    inRange:['It was within the target range for my pool','Estaba dentro del intervalo objetivo de mi piscina'],
    high:['It was above the target range for my pool','Estaba por encima del intervalo objetivo de mi piscina'],
    unknown:['I don’t have a recent free chlorine reading','No tengo un valor reciente de cloro libre'],
  },['Use a recent free chlorine result, or test your water now if you do not have one.','Usa un resultado reciente de cloro libre o analiza el agua ahora si no tienes uno.']),
  cloudBalance:question(['With chlorine in range, what do your pH, alkalinity, and calcium tests show?','Con el cloro en rango, ¿qué indican los análisis de pH, alcalinidad y calcio?'],{
    mineral:['pH is high, and calcium hardness or alkalinity is also high','El pH está alto y la dureza cálcica o la alcalinidad también están altas'],
    lowPH:['pH is below my pool’s target','El pH está por debajo del objetivo de mi piscina'],
    normal:['All three are within my pool’s target ranges','Los tres están dentro de los intervalos de mi piscina'],
    other:['One is outside range, but none of these descriptions match','Alguno está fuera de rango, pero ninguna descripción coincide'],
    unknown:['I need to test these values','Necesito medir estos valores'],
  },['Test pH, total alkalinity, and calcium hardness to choose between water-balance correction and filtration.','Mide pH, alcalinidad total y dureza cálcica para elegir entre corregir el equilibrio y filtrar.']),
  cloudFilter:question(['At the usual pump speed, how does the filter compare with its clean baseline?','A la velocidad habitual, ¿cómo está el filtro respecto a cuando está limpio?'],{
    loaded:['Pressure is about 8–10 psi above its clean reading at the same pump speed','La presión está unos 8–10 psi sobre su lectura limpia a la misma velocidad'],
    weak:['Flow is weak, but I cannot confirm high filter pressure','El caudal es débil, pero no puedo confirmar presión alta'],
    normal:['Return flow is normal and the filter is clean or near its normal pressure','El caudal es normal y el filtro está limpio o cerca de su presión habitual'],
  },['Compare at the same pump speed. Use the return-flow help if you are unsure how to judge movement.','Compara a la misma velocidad de la bomba. Usa la ayuda del caudal si no sabes valorar el movimiento.']),
  swimmers:question(['Was there a new oily ring or film after people got out?','¿Apareció un cerco o película aceitosa después de que salieran los bañistas?'],{
    foam:['A layer of foam stays on the water','Una capa de espuma permanece en el agua'],
    film:['Yes, I saw an oily ring or film','Sí, vi un cerco o película aceitosa'],
    no:['No, I didn’t see either','No vi ninguna de las dos cosas'],
  }),
  rainSource:question(['How did the rainwater get into the pool?','¿Cómo entró el agua de lluvia en la piscina?'],{
    rain:['Rain fell straight into the pool.','La lluvia cayó directamente en la piscina.'],
    yard:['Water washed in from my yard or planter. I only saw soil or leaves.','Entró agua de mi jardín o jardinera. Solo vi tierra u hojas.'],
    outside:['Water may have come from the street, a flood, a sewer, or somewhere else.','El agua pudo venir de la calle, una inundación, el alcantarillado u otro lugar.'],
    unknown:['I’m not sure.','No lo sé.'],
  },['Answer from what you saw during or just after the rain.','Responde según lo que viste durante la lluvia o justo después.']),
  contaminant:question(['What did you see enter the pool or find in the water?','¿Qué viste entrar en la piscina o encontraste en el agua?'],{
    animal:['An animal, animal remains, or animal droppings','Un animal, restos de animal o sus heces'],
    flood:['Floodwater or storm surge came over the edge','Entró agua de inundación o de una marejada por el borde'],
    sewage:['Water from a sewer, septic system, or sewage backup','Agua del alcantarillado, un sistema séptico o un desbordamiento de aguas residuales'],
    chemical:['Pesticides, a cleaner, or another chemical spilled into the pool','Pesticidas, un limpiador u otro producto químico derramado en la piscina'],
    fuel:['A fuel or oil spill, or a clear fuel smell','Un derrame de combustible o aceite, o un claro olor a combustible'],
    fire:['Ash, burned debris, or water used to fight a fire','Cenizas, restos quemados o agua de extinción'],
    formed:['Solid stool','Heces sólidas'],
    diarrhea:['Diarrhea or loose stool','Diarrea o heces líquidas'],
    vomit:['Vomit','Vómito'],
    yard:['Only rainwater from my own yard or planter with ordinary soil or leaves','Solo agua de lluvia de mi propio jardín o jardinera, con tierra u hojas normales'],
    rain:['Only direct rain and windblown leaves or dirt','Solo lluvia directa y hojas o tierra arrastradas por el viento'],
    unknown:['I can’t identify what entered the pool','No puedo identificar lo que entró en la piscina'],
  },['Use what you already observed from a dry spot.','Usa lo que ya observaste desde un lugar seco.']),
  rainDebris:question(['What else can you see in or around the water from the deck?','¿Qué más ves en el agua o alrededor desde el borde?'],{
    large:['Leaves, sticks, or other large plant debris','Hojas, ramas u otros restos vegetales grandes'],
    silt:['Settled dirt or silt on the floor','Tierra o limo depositados en el fondo'],
    both:['Both large debris and settled dirt','Restos grandes y tierra depositada'],
    haze:['Only cloudy water, with no visible large debris or settled dirt','Solo agua turbia, sin restos grandes ni tierra depositada a la vista'],
    suspicious:['A suspicious spill or material I can’t identify','Un derrame sospechoso o material que no puedo identificar'],
  }),
  rainEquipment:question(['Did floodwater reach the pump, electrical controls, or outlets?','¿Llegó agua de inundación a la bomba, a los controles eléctricos o a los enchufes?'],{
    none:['No sign that floodwater reached the equipment','No hay señales de que el agua de inundación llegara al equipo'],
    wet:['Water reached the equipment or I see a floodwater mark','El agua llegó al equipo o veo una marca de inundación'],
  },['Look from dry ground. If you cannot see the equipment safely, pause here and keep it off.','Mira desde un lugar seco. Si no puedes ver el equipo con seguridad, pausa aquí y mantenlo apagado.']),
  cloudTrigger:question(['What else changed just before the pool turned cloudy?','¿Qué más cambió justo antes de que el agua se enturbiara?'],{
    debris:['I saw windblown dirt or plant debris enter the water','Vi entrar tierra o restos vegetales arrastrados por el viento'],
    green:['The water also started turning cloudy green','El agua también empezó a verse verde y turbia'],
    growth:['I see colored patches, a film, or dust that keeps returning','Veo manchas de color, una película o polvo que vuelve'],
    usage:['It followed heavy swimming','Ocurrió después de mucho uso'],
    product:['It started after adding a pool product','Empezó después de añadir un producto para piscinas'],
    none:['Nothing else I could identify','Nada más que pudiera identificar'],
  }),
  rustNow:question(['Is the rusty color still in the water?','¿Sigue el color a óxido en el agua?'],{
    tinted:['Only the water still looks tinted','Solo el agua sigue teñida'],
    mark:['The water is clear but a fixed mark remains','El agua está clara pero queda una marca fija'],
    both:['The water is tinted and there are fixed marks on a surface','El agua tiene color y hay manchas fijas en una superficie'],
    clear:['The water and the surface are both clear','Tanto el agua como la superficie están limpias'],
  }),
  darkOrigin:question(['Where can you see the dark color?','¿Dónde se ve el color oscuro?'],{
    water:['The water itself looks dark in a clear sample','El agua se ve oscura en una muestra transparente'],
    sediment:['Most of the dark material is on the floor','Casi todo el material oscuro está en el fondo'],
    outside:['Dark water flowed into the pool from outside','Entró agua oscura desde fuera de la piscina'],
    unknown:['I can’t tell','No lo distingo'],
  }),
  stainCheck:question(['Where do you see the discoloration?','¿Dónde ves el cambio de color?'],{
    floats:['Loose material floats and skims off','El material flota y sale con la red'],
    surface:['Marks are mostly where leaves or debris rested','Las marcas están sobre todo donde se acumularon hojas o restos'],
    settles:['Loose dirt settles on the floor and the water above it looks clearer','La tierra suelta se deposita en el fondo y el agua de arriba se ve más clara'],
    tint:['Only the water stays colored. I see no fixed marks.','Solo el agua sigue teñida. No veo manchas fijas.'],
    fixed:['The water is clear but a fixed mark remains on a wall, step, floor, or tile','El agua está clara pero queda una marca fija en una pared, escalón, fondo o azulejo'],
    tintAndMarks:['Colored water and fixed marks on a surface','Agua teñida y manchas fijas en una superficie'],
    outside:['Dark water flowed in from outside the pool','Entró agua oscura desde fuera de la piscina'],
    fuel:['There was a known oil or fuel spill, or it smells like fuel','Hubo un derrame conocido de aceite o combustible, o huele a combustible'],
    none:['None of these descriptions match what I see','Ninguna de estas descripciones coincide con lo que veo'],
  }),

};

const routes={
  'PT-001':['sample','cloudTrigger','sanitizer'],
  'PT-004':['tintSample'],
  'PT-005':['stainCheck','debris','tintSample','metals'],
  'PT-006':['tintSample','metals','debris'],
  'PT-007':['stainCheck','debris','tintSample','metals'],
  'PT-008':['tintSample','metals'],
  'PT-009':['products','whiteSource','sample'],
  'PT-010':['products','chlorinatedAppearance','metals','tintSample'],
  'PT-011':['swimmers','sample','sanitizer'],
};

function greenQuestions(clue,details) {
  return [
    ...(clue==='patches'?['patches']:[]),
    ...(details.greenClarity?[]:['greenAppearance']),
    ...(details.algaeResponse==='active'?[]:['greenTiming']),
    ...(details.sanitizer?[]:['greenChlorine']),
    'greenDebris',
  ];
}

export function nextProblemQuestion(id,{hazard,flow,clue,details={}}) {
  if(id==='PT-010')return nextFlashQuestion(details);
  if (hazard==='unknown'&&details.safety!=='none') return details.safety?null:'safety';
  const milkyQuestions=[
    ...(details.whiteSource?[]:['milkyChange']),
    ...(details.milkyChange==='filter'?['milkyFilter','milkyReadings']:['milkyReadings','milkyFilter']),
  ];
  const questions=id==='PT-003'?greenQuestions(clue,details):id==='PT-002'?milkyQuestions:routes[id]??[];
  const queue=[...questions,...(flow==='weak'?['circulation']:[])];
  return queue.find(key=>!Object.hasOwn(followups[key].options,details[key])
    && !(key==='sample'&&clue==='stays')
    && !(key==='tintSample'&&clue==='colored')
    && !(key==='debris'&&['leaves','soil','none'].includes(clue)&&details.stainCheck==='tint')
    && !(key==='swimmers'&&clue==='cloud'))??null;
}

// Keep the saved answer keys while asking only about the part still unknown.
export function waterQuestionFor(key,definition,answers={},id){
  if(!definition)return definition;
  const d=answers.details??{};
  const returning=answers.clue==='recurring'||d.patches==='recurring'||d.gwPattern==='recurring'||id==='GROW-RETURN';
  if(key==='algaeRecurrence'&&returning){
    const {first,...options}=definition.options;
    return {...definition,label:tr('Did it fully clear after you finished the treatment?','¿Desapareció del todo tras terminar el tratamiento?'),options};
  }
  if(key==='algaeColor'&&d.growthObserved==='yes'){
    const {water,...options}=definition.options;
    return {...definition,label:tr('What does the growth look like?','¿Qué aspecto tiene el crecimiento?'),options,
      tip:tr('Use Previous question to change your earlier answer about surface growth.','Usa Pregunta anterior para cambiar tu respuesta sobre el crecimiento en las superficies.')};
  }
  if(key==='swimmers'&&answers.clue==='cloud'){
    return {...definition,label:tr('Did foam stay on the water after swimming?','¿Quedó espuma en el agua después del baño?'),
      options:{foam:definition.options.foam,no:tr('No, I only saw haze','No, solo vi turbidez')}};
  }
  if(key==='stainCheck'&&id==='PT-005'){
    const {outside,...options}=definition.options;
    return {...definition,options};
  }
  if(key==='darkOrigin'&&d.stainCheck==='none'){
    return {...definition,label:tr('Did dark water enter from outside, or does a clear cup of pool water look dark?','¿Entró agua oscura de fuera o se ve oscura una muestra en un vaso transparente?')};
  }
  if(key==='milkyChange'&&[d.ffSource].flat().includes('product')){
    return {...definition,label:tr('When and where did the haze first show up?','¿Cuándo y dónde apareció la turbidez?'),
      options:{...definition.options,product:tr('Where a calcium, alkalinity, or pH product went in, or soon after','Donde añadí un producto de calcio, alcalinidad o pH, o poco después')}};
  }
  if(key==='cloudTrigger'&&d.ffSource){
    const events=[d.ffSource].flat();
    const options={...definition.options};
    if(!events.includes('product'))delete options.product;
    if(!events.includes('heavySwim')&&id!=='PT-011')delete options.usage;
    // Debris may become visible later even if no one saw it blow in.
    options.debris=tr('Loose dirt or plant debris is visible','Veo tierra suelta o restos de plantas');
    return {...definition,label:tr('What else can you see in the cloudy water?','¿Qué más ves en el agua turbia?'),options};
  }
  if(key==='flashTiming'&&d.chlorinatedAppearance==='tinted'){
    return {...definition,label:tr('Did the tint appear as the chlorine mixed or later that day?','¿Apareció el color al mezclarse el cloro o más tarde ese día?')};
  }
  return definition;
}
