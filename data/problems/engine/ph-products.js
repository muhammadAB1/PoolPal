// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const tr=(en,es)=>({en,'es-ES':es});

// Master product catalog reference rows 26, 79, and 80. Match the dose to the exact product.
export const phCatalog={
  up:{id:'clorox-up',name:tr('Clorox Pool&Spa pH Up','Clorox Pool&Spa pH Up'),direction:'up',asin:'B084GPWRBL',pick:1,row:26,
    ingredient:'sodium-carbonate',strength:1,additionCap:20,
    url:'https://www.amazon.com/dp/B084GPWRBL',image:'clorox-up',
    source:'https://www.kroger.com/product/images/large/back/0081082102306',manufacturer:'https://www.cloroxpool.com/blog/products/ph-up-increaser/',
    bands:[{min:0,max:6.4,rate:20},{min:6.5,max:6.7,rate:16},{min:6.8,max:7.1,rate:12}],retestHours:2,
    application:tr('Keep swimmers out and run the pump. Wearing goggles and rubber gloves, weigh the granules and spread them evenly over the deepest water. Brush away any undissolved clumps. Keep this addition separate from chlorine.','Mantén a los bañistas fuera y la bomba en marcha. Con gafas y guantes de goma, pesa el granulado y repártelo por la zona más profunda. Cepilla los grumos que no se disuelvan. Añádelo por separado del cloro.'),
    retest:tr('Circulate for 2 hours, then retest pH and total alkalinity before another dose.','Haz circular durante 2 horas y mide el pH y la alcalinidad total antes de otra dosis.'),
    kind:tr('First pick · for low pH','Primera opción · para pH bajo'),
    body:tr('Raises low pH. Granular sodium carbonate. The starting dose depends on the measured pH and pool volume; circulate for 2 hours and retest.','Sube el pH bajo. Carbonato de sodio granulado. La dosis inicial depende del pH medido y del volumen; haz circular durante 2 horas y vuelve a medir.')},
  down:{id:'clorox-down',name:tr('Clorox Pool&Spa pH Down','Clorox Pool&Spa pH Down'),direction:'down',asin:'B084GPS6KR',pick:1,row:79,
    ingredient:'sodium-bisulfate',strength:.932,additionCap:40,
    url:'https://www.amazon.com/dp/B084GPS6KR',image:'clorox-down',
    source:'https://www.instacart.com/landing?product_id=21527175&retailer_id=1',manufacturer:'https://www.cloroxpool.com/blog/products/ph-down/',
    bands:[{min:7.7,max:7.8,rate:6},{min:7.9,max:8,rate:12},{min:8.1,max:8.4,rate:20},{min:8.5,max:14,rate:24}],retestHours:2,
    application:tr('Keep swimmers out and run the pump. Wearing goggles and rubber gloves, weigh the granules and spread them evenly over the deepest water. Do not leave granules in piles; brush away undissolved clumps. Add separately from chlorine.','Mantén a los bañistas fuera y la bomba en marcha. Con gafas y guantes de goma, pesa el granulado y repártelo por la zona más profunda. No dejes montones y cepilla los grumos sin disolver. Añádelo por separado del cloro.'),
    retest:tr('Circulate for 2 hours, then retest pH and total alkalinity before another dose.','Haz circular durante 2 horas y mide el pH y la alcalinidad total antes de otra dosis.'),
    kind:tr('First pick · for high pH','Primera opción · para pH alto'),
    body:tr('Lowers high pH. Granular sodium bisulfate; also lowers alkalinity. Its chart starts at pH 7.7. Circulate for 2 hours and retest before another dose.','Baja el pH alto. Bisulfato de sodio granulado; también baja la alcalinidad. Su tabla empieza en pH 7,7. Haz circular durante 2 horas y vuelve a medir antes de otra dosis.')},
  hthDown:{id:'hth-down',name:tr('HTH Pool Care pH Down','HTH Pool Care pH Down'),direction:'down',asin:'B09R82LWY3',pick:2,row:80,
    ingredient:'sodium-bisulfate',strength:.92,additionCap:24,
    url:'https://www.amazon.com/dp/B09R82LWY3',image:'hth-down',
    source:'https://images.thdstatic.com/catalog/pdfImages/75/7533dd82-b4be-4a6b-8b7f-ea1e46a7224d.pdf',manufacturer:'https://hthpools.com/products/hth-pool-care-ph-down',
    bands:[{min:8,max:8.4,rate:16},{min:8.5,max:14,rate:24}],retestHours:2,retestUncertain:true,
    application:tr('Keep swimmers out and run the pump. Wearing goggles and rubber gloves, weigh the granules and spread them evenly over the deepest water. Do not mix with other products. Keep the pump running.','Mantén a los bañistas fuera y la bomba en marcha. Con gafas y guantes de goma, pesa el granulado y repártelo por la zona más profunda. No lo mezcles con otros productos. Mantén la bomba en marcha.'),
    retest:tr('The reviewed HTH package says to retest after 2 hours. HTH’s website also gives conflicting 4–6-hour and 48-hour intervals, so I cannot confirm one interval for every package. Use the interval printed on your bag before adding another dose.','El envase HTH revisado indica medir a las 2 horas. Su web también indica plazos contradictorios de 4–6 y 48 horas, así que no puedo confirmar un plazo para todos los envases. Usa el intervalo impreso en tu bolsa antes de añadir otra dosis.'),
    kind:tr('Second pick · alternative for high pH','Segunda opción · alternativa para pH alto'),
    body:tr('An alternative for lowering high pH. Use this product’s own chart: 16 oz per 10,000 gal at pH 8.0–8.4, or 24 oz above 8.4. The checked package says to circulate and recheck after 2 hours.','Una alternativa para bajar el pH alto. Usa su tabla: 16 oz por 10.000 gal con pH 8,0–8,4, o 24 oz si supera 8,4. El envase comprobado indica circular y medir a las 2 horas.')},
};
