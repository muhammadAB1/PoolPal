// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Exact legends and display tokens with original manufacturer sources.
export const saltSources={
 aquarite:{title:'Hayward AquaRite Owner’s Manual, 092540 Rev G',url:'https://commerce.hayward-pool-assets.com/magento/2026/W3AQR9/092540_RevG_585e.pdf#page=8',pages:'7–8, 15–17',gaps:'Standard keypad for firmware 1.50 and later. Older Goldline boards and alternate panel colors are unverified.'},
 aquaTsg:{title:'Hayward AquaRite Residential Troubleshooting Guide, AQR159d',url:'https://hayward.com/media/akeneo_connector/asset_files/A/Q/AQR159d_AquaRite_TSG_94ef.pdf#page=18',pages:'17–20, 37–40',gaps:'Applies to the standard AquaRite, not the Low Salt model.'},
 aquaLow:{title:'Hayward Aqua Rite Low Salt Owner’s Manual, 092458 Rev A',url:'https://commerce.hayward-pool-assets.com/magento/2025/T-CELL-LS-CUL/aqr_low_salt_manual_b6a0.pdf#page=9',pages:'cover, 7–8',gaps:'Canadian low-salt model. The manual excludes Pro Logic and Aqua Logic compatibility.'},
 aqr100:{title:'Hayward AquaRite 100 Owner’s Manual',url:'https://commerce.hayward-pool-assets.com/magento/2025/AQR100/AquaRite100_owners_manual_55ac.pdf#page=18',pages:'12–13, 15–17',gaps:'Indicator labels and documented patterns are covered. The manual does not specify all LED colors.'},
 aquaFamily:{title:'Hayward AquaRite Product Comparison',url:'https://commerce.hayward-pool-assets.com/magento/2026/AQRS340/LITAQRBRO23_AquaRite_Family_Brochure_DIGITAL_9739.pdf#page=4',pages:'4',gaps:'Used to confirm the AquaRite 100 replacement cell SKU.'},
 jandy:{title:'Jandy AquaPure / PureLink Installation and Operation Manual, H0325600 Rev F',url:'https://www.jandy.com/-/media/zodiac/global/downloads/jandy/water-sanitizers/h0325600.pdf?rev=d574cc98f2ee4f07b067174d448bfbd6#page=43',pages:'17, 32–35, 43–45, 47–50',gaps:'Local power-center interface. Code 194 has conflicting rows in this manual. AquaLink and app displays are separate.'},
 classic:{title:'Pentair IntelliChlor IC15/20/40/60 Installation and User’s Guide',url:'https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf#page=13',pages:'2, 7–9, 28–30',gaps:'Classic LED face only. Remote automation and replacement electronics require separate documentation.'},
 plus:{title:'Pentair IntelliChlor Plus and LT Installation and User’s Guide, 523854',url:'https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor-plus-lt/user-documents/intellichlor-ltplus-manual-en-fr-523854.pdf#page=27',pages:'4–6, 21, 26–28',gaps:'Local LCD and LEDs, including messages shown locally while connected to automation. Separate app and automation displays are outside scope.'},
};

export const saltBrands=[
 {id:'hayward',label:'Hayward',terms:['Hayward Pool Products','Goldline Controls','Goldline']},
 {id:'jandy',label:'Jandy',terms:['Jandy Pro Series','Zodiac Pool Systems']},
 {id:'pentair',label:'Pentair',terms:['Pentair Pool','Pentair Water Pool and Spa']},
];
export const saltFamilies=[
 {id:'aquarite',brand:'hayward',label:'AquaRite',terms:['Aqua Rite','Aqua-Rite','AQR']},
 {id:'aqr100',brand:'hayward',label:'AquaRite 100',terms:['Aqua Rite 100','AQR100']},
 {id:'aqualow',brand:'hayward',label:'Aqua Rite Low Salt',terms:['AquaRite Low Salt','AQR-LS-CUL']},
 {id:'aquapure',brand:'jandy',label:'AquaPure / PureLink',terms:['Aqua Pure','Pure Link']},
 {id:'classic',brand:'pentair',label:'IntelliChlor',terms:['Intelli Chlor','classic LED']},
 {id:'plus',brand:'pentair',label:'IntelliChlor Plus / LT',terms:['Intelli Chlor Plus','IntelliChlor LT','LCD']},
];

const controller=(id,family,label,numbers,display,market='US/CA',cellRequired=false,extra={})=>({id,family,label,numbers,display,market,cellRequired,...extra});
export const saltControllers=[
 controller('aqr3','aquarite','AquaRite AQR3 / W3AQR3',['AQR3','W3AQR3'],'092540 Rev G · standard LED / firmware 1.50+'),
 controller('aqr9','aquarite','AquaRite AQR9 / W3AQR9',['AQR9','W3AQR9'],'092540 Rev G · standard LED / firmware 1.50+'),
 controller('aqr15','aquarite','AquaRite AQR15 / W3AQR15',['AQR15','W3AQR15'],'092540 Rev G · standard LED / firmware 1.50+'),
 controller('aqr15-legacy','aquarite','AquaRite AQR15 · pre-1.50 firmware',['AQR15','r1.40','pre-1.50','Goldline'],'Older AquaRite; alert table unverified','US/CA',false,{source:'aquaTsg'}),
 controller('aqr100','aqr100','AquaRite 100 AQR100',['AQR100'],'AquaRite 100 · curved LED panel'),
 controller('aqr-low','aqualow','Aqua Rite Low Salt AQR-LS-CUL',['AQR-LS-CUL'],'092458 Rev A · Low Salt LED','CA'),
 controller('apurem','aquapure','AquaPure APUREM',['APUREM'],'H0325600 Rev F · local power-center display'),
 controller('purelink','aquapure','PureLink with AquaPure local display',['PureLink','6613AP','6614AP'],'H0325600 Rev F · local AquaPure screen'),
 controller('ic15-pack','classic','IntelliChlor IC15 power supply',['IC15','520888'],'classic LED · air-cooled supply',undefined,true),
 controller('pc100-classic','classic','PC100 with IntelliChlor classic LED cell',['PC100','520556','IC20','IC40','IC60'],'classic LED panel on the cell',undefined,true),
 controller('lt15-pack','plus','IntelliChlor LT15 Power Pack',['LT15','523753','523744'],'523854 · LCD panel on the cell',undefined,true),
 controller('pc100-plus','plus','PC100 with IntelliChlor Plus / LT LCD cell',['PC100','520556','LT15','LT25','PLUS30','PLUS40','PLUS60'],'523854 · LCD panel on the cell',undefined,true),
];

const aqr=['aqr3','aqr9','aqr15'];
const jandy=['apurem','purelink'];
const cell=(id,brand,label,numbers,controllers,sources)=>({id,brand,label,numbers,controllers,sources});
export const saltCells=[
 cell('tcell3','hayward','TurboCell T-CELL-3',['T-CELL-3','GLX-CELL-3-W'],aqr,['aquarite']),
 cell('tcell5','hayward','TurboCell GLX-CELL-5',['GLX-CELL-5','GLX-CELL-5-W'],aqr,['aquarite']),
 cell('tcell9','hayward','TurboCell T-CELL-9',['T-CELL-9','GLX-CELL-9-W'],aqr,['aquarite']),
 cell('tcell15','hayward','TurboCell T-CELL-15',['T-CELL-15','GLX-CELL-15-W'],[...aqr,'aqr15-legacy'],['aquarite','aquaTsg']),
 cell('ccell','hayward','AquaRite 100 CCELL',['CCELL'],['aqr100'],['aquaFamily']),
 cell('tcell-ls','hayward','TurboCell T-CELL-LS-CUL',['T-CELL-LS-CUL'],['aqr-low'],['aquaLow']),
 cell('plc700','jandy','AquaPure PLC700 / 7-blade cell',['PLC700','R0452300'],jandy,['jandy']),
 cell('plc1400','jandy','AquaPure PLC1400 / 14-blade cell',['PLC1400','R0452400'],jandy,['jandy']),
 cell('ic15','pentair','IntelliChlor IC15',['IC15','520888'],['ic15-pack'],['classic']),
 cell('ic20','pentair','IntelliChlor IC20',['IC20','520554'],['pc100-classic'],['classic']),
 cell('ic40','pentair','IntelliChlor IC40',['IC40','520555','520912'],['pc100-classic'],['classic']),
 cell('ic60','pentair','IntelliChlor IC60',['IC60','521105'],['pc100-classic'],['classic']),
 cell('lt15','pentair','IntelliChlor LT15',['LT15','523741'],['lt15-pack','pc100-plus'],['plus']),
 cell('lt25','pentair','IntelliChlor LT25',['LT25','523747'],['pc100-plus'],['plus']),
 cell('plus30','pentair','IntelliChlor PLUS30',['PLUS30','523730'],['pc100-plus'],['plus']),
 cell('plus40','pentair','IntelliChlor PLUS40',['PLUS40','523735'],['pc100-plus'],['plus']),
 cell('plus60','pentair','IntelliChlor PLUS60',['PLUS60','523738'],['pc100-plus'],['plus']),
];

const message=(id,display,kind,route,en,es,extra={})=>({id,display,kind,route,meaning:{en,'es-ES':es},...extra});
const light=(id,display,pattern,color,kind,route,en,es,extra={})=>message(id,display,kind,route,en,es,
 {indicators:[{label:display,pattern,color}],...extra});
const code=(display,kind,route,en,es,extra)=>message(display,display,kind,route,en,es,extra);
const aquaLeds=[
 light('power','POWER','solid',null,'status',null,'The controller has power.','El controlador recibe corriente.'),
 light('generating','GENERATING','solid',null,'status',null,'The generator is in normal operation.','El clorador funciona con normalidad.'),
 light('generating-flash','GENERATING','flashing',null,'warning','temperature','The controller reports that the water is too hot or too cold to run.','El controlador indica que el agua está demasiado caliente o fría para funcionar.'),
 light('super','SUPER CHLORINATE','solid',null,'status',null,'Super chlorination is active.','La supercloración está activa.'),
 light('remote','REMOTELY CONTROLLED','solid',null,'status',null,'A remote controller is setting production.','Un controlador remoto ajusta la producción.'),
 light('remote-flash','REMOTELY CONTROLLED','flashing',null,'status',null,'The remote controller is in service or time-out mode. The local controls are active.','El controlador remoto está en servicio o en pausa. Los mandos locales están activos.'),
 light('noflow','NO FLOW','solid',null,'warning','flow','The flow switch reports no water flow. Chlorine production has stopped.','El interruptor indica que no pasa agua. Se detuvo la producción de cloro.'),
 light('noflow-flash','NO FLOW','flashing',null,'status',null,'The flow switch is in a brief startup delay.','El interruptor de caudal está en una breve espera de arranque.'),
 light('checksalt','CHECK SALT','solid',null,'warning','salt','The controller reports low salt and has stopped production. Confirm with a separate salt test.','El controlador indica poca sal y paró la producción. Confírmalo con una prueba de sal aparte.'),
 light('checksalt-flash','CHECK SALT','flashing',null,'warning','salt','The controller reports low salt and reduced output. Confirm with a separate salt test.','El controlador indica poca sal y menor producción. Confírmalo con una prueba de sal aparte.'),
 light('hisalt','HIGH SALT','solid',null,'warning','salt','The controller reports high salt and has stopped production. Confirm it with a separate test.','El controlador indica demasiada sal y paró la producción. Confírmalo con una prueba aparte.'),
 light('inspect','INSPECT CELL','solid',null,'warning','cell','Cell output is greatly reduced. The controller has stopped making chlorine.','El rendimiento de la célula es muy bajo. El controlador dejó de producir cloro.'),
 light('inspect-flash','INSPECT CELL','flashing',null,'warning','cell','An inspection may be due, or the cell may be working less well than usual.','Puede que toque una revisión o que la célula rinda menos de lo normal.'),
];
const aquaPairs=['solid','flashing'].map(pattern=>message('check-inspect-'+pattern,'CHECK SALT + INSPECT CELL','warning','salt',
 'The controller reports low salt or a low cell reading. Check salt with a separate test and verify the cell type.',
 'El controlador indica poca sal o una lectura baja de la célula. Mide la sal por separado y confirma el tipo de célula.',
 {source:'aquaTsg',indicators:['CHECK SALT','INSPECT CELL'].map(label=>({label,pattern,color:null}))}));
const aquaCodes=[
 ...['t-3','t-5','t-9','t-15'].map(label=>code(label,'status',null,'This shows the selected TurboCell type.','Muestra el tipo de TurboCell seleccionado.')),
 code('AL-0','status',null,'The diagnostic display identifies this system as AquaRite.','La pantalla de diagnóstico identifica el sistema como AquaRite.'),
 ...['°F','°C'].map(label=>code(label,'status',null,'This shows the temperature display unit.','Indica la unidad de temperatura de la pantalla.')),
];
const aquaLowLeds=aquaLeds.map(row=>row.id==='checksalt-flash'?{...row,meaning:{
 en:'The Low Salt controller reads under 900 ppm and is making chlorine less efficiently. Confirm with a separate salt test.',
 'es-ES':'El modelo Low Salt mide menos de 900 ppm y produce cloro con menor eficiencia. Confírmalo con una prueba aparte.',
 }}:row);

const jandyCodes=[
 code('120','fault','service','Cell current is low in the forward direction.','La corriente de la célula es baja en el sentido directo.'),
 code('121','fault','service','Cell current is low in the reverse direction.','La corriente de la célula es baja en el sentido inverso.'),
 code('123','fault','service','The controller detected very low cell current.','El controlador detectó una corriente muy baja en la célula.'),
 code('124','fault','service','The controller detected more cell current than normal.','El controlador detectó más corriente de lo normal en la célula.'),
 code('125','warning','cell','The controller calls for a cell inspection and possible cleaning.','El controlador indica revisar la célula y limpiarla si hace falta.'),
 code('126','fault','service','Forward cell current and input voltage are low.','La corriente directa de la célula y el voltaje de entrada son bajos.'),
 code('127','fault','service','Reverse cell current and input voltage are low.','La corriente inversa de la célula y el voltaje de entrada son bajos.'),
 code('144','warning','salt','The sensor reports low salt. Confirm it with a separate test.','El sensor indica poca sal. Confírmalo con una prueba aparte.'),
 code('145','warning','salt','The sensor reports high salt. Confirm it with a separate test.','El sensor indica demasiada sal. Confírmalo con una prueba aparte.'),
 code('170','fault','service','The front board or incoming power may need service.','Puede que la placa frontal o la alimentación necesiten revisión.'),
 code('171','fault','service','The rear board may need service.','Puede que la placa trasera necesite revisión.'),
 code('172','fault','service','The flow sensor may need service or be disconnected.','Puede que el sensor de caudal esté desconectado o necesite revisión.'),
 code('173','fault','service','Low input voltage or a power supply or wiring issue is possible.','Puede haber bajo voltaje o un problema de alimentación o cableado.'),
 code('174','warning','temperature','The sensor reports water too hot for the generator.','El sensor indica que el agua está demasiado caliente para el clorador.'),
 code('175','fault','service','Air at the flow sensor or very low salt could cause this code.','El aire en el sensor de caudal o un nivel muy bajo de sal pueden causar este código.'),
 code('180','fault','service','The heated element in the sensor is not warming up.','El elemento calefactor del sensor no se calienta.'),
 code('181','fault','service','The temperature probe in the flow sensor reports a fault.','La sonda de temperatura del sensor de caudal indica un fallo.'),
 code('182','fault','service','The salt sensor reads very low salt or has trapped air around it.','El sensor mide muy poca sal o tiene aire atrapado a su alrededor.'),
 ...['183','184','185','186'].map(label=>code(label,'fault','service','A temperature probe in the combined flow and salt sensor reports a problem.','Una sonda de temperatura del sensor de caudal y sal indica un problema.')),
 code('187','fault','service','The front board’s supply is too high or too low.','La tensión de la placa frontal es demasiado alta o baja.'),
 code('188','fault','service','The controller detected low AC input voltage.','El controlador detectó un voltaje de entrada bajo.'),
 code('189','fault','service','The relay did not conduct in the forward direction.','El relé no condujo en el sentido directo.'),
 code('190','fault','service','The relay did not conduct in the reverse direction.','El relé no condujo en el sentido inverso.'),
 code('191','fault','service','The front board reports high cell current and low cell voltage.','La placa frontal indica alta corriente y bajo voltaje en la célula.'),
 code('192','fault','service','The rear-board check reports high cell current and low cell voltage.','La comprobación de la placa trasera indica alta corriente y bajo voltaje en la célula.'),
 code('193','fault','service','The front board detected current when the cell output should be off.','La placa frontal detectó corriente cuando la salida debería estar apagada.'),
 code('194','fault','service','The manual lists two meanings for this code. Use the accompanying service code to identify which one applies.','El manual da dos significados para este código. Usa el código de servicio que lo acompaña para distinguirlos.',{unconfirmed:true}),
 code('EC','status',null,'An external controller has paused chlorine production.','Un mando externo ha pausado la producción de cloro.'),
 code('Lo','warning','temperature','The low-temperature cutoff has stopped chlorine production.','La protección por baja temperatura paró la producción de cloro.'),
 code('bo','status',null,'Boost is active.','El modo intensivo está activo.'),
 code('HH','warning','salt','The salt reading is above the sensor’s range. Confirm it with a separate test.','La lectura supera el rango del sensor. Confírmala con una prueba aparte.'),
 code('JA','status',null,'AquaLink RS is controlling the generator and output settings.','AquaLink RS controla el clorador y el ajuste de producción.'),
 code('Jb','status',null,'AquaLink RS is controlling the generator and Boost is active.','AquaLink RS controla el clorador y el modo intensivo está activo.'),
 code('NO FLOW','warning','flow','The panel reports no water passing its sensor. The cell is off.','La pantalla indica que no pasa agua por el sensor. La célula está apagada.'),
 code('00%','status',null,'The set output is zero percent.','La producción está ajustada al cero por ciento.'),
 code('gpl','status',null,'The salinity reading is in grams per liter.','La lectura de sal está en gramos por litro.'),
];
const jandyLeds=[
 light('power','POWER ON','solid',null,'status',null,'The power center is on.','El centro de alimentación está encendido.'),
 light('cell','CELL ON','solid',null,'status',null,'The controller has turned on the cell.','El controlador encendió la célula.'),
 light('rest','CELL RESTING','solid',null,'status',null,'The cell is between production periods. This is normal below full output.','La célula está entre ciclos de producción. Es normal si no está al máximo.'),
 light('flow','FLOW','solid',null,'status',null,'The sensor reports water passing through.','El sensor detecta el paso de agua.'),
 light('reverse','CELL REVERSING','solid',null,'status',null,'The cell is in its automatic cleaning cycle. The manual says chlorine production continues.','La célula está en limpieza automática. El manual indica que sigue produciendo cloro.'),
 light('add-salt','ADD SALT','solid',null,'warning','salt','The sensor reports low salinity. Confirm with a separate salt test.','El sensor indica poca sal. Confírmalo con una prueba aparte.'),
 light('service','SERVICE','solid',null,'warning',null,'Read the three-digit service code that accompanies this light.','Lee el código de servicio de tres dígitos que acompaña al indicador.'),
];
const classicLights=[
 light('salt-ok','GOOD','solid','green','status',null,'The cell reports that salt is in the normal range.','La célula indica que la sal está en el rango habitual.'),
 light('salt-high','GOOD','flashing','green','warning','salt','The cell reports high salt. Confirm this with a separate test.','La célula indica demasiada sal. Confírmalo con una prueba aparte.'),
 light('salt-low','LOW','solid','red','warning','salt','The cell reports low or very low salt. Confirm with a separate salt test.','La célula indica poca o muy poca sal. Confírmalo con una prueba aparte.'),
 light('salt-check','SALT LEVEL','scrolling',null,'status',null,'The salt indicators sweep while the cell measures salinity.','Los indicadores se encienden en secuencia mientras la célula mide la sal.'),
 light('cold-off','COLD WATER','off',null,'status',null,'The cold-water cutoff is inactive.','La protección por agua fría no está activa.'),
 light('cold','COLD WATER','solid','red','warning','temperature','Cold water has paused chlorine production.','El agua fría ha pausado la producción de cloro.'),
 light('cell','CELL','solid','green','status',null,'The cell is producing chlorine.','La célula está produciendo cloro.'),
 light('cell-flash','CELL','flashing','green','warning','cell','The cell needs inspection and is not making chlorine. Deposits are one possible cause.','La célula necesita una revisión y no produce cloro. Los depósitos son una posible causa.'),
 light('cell-off','CELL','off',null,'status',null,'The cell is not making chlorine right now. It may be in a normal off-cycle.','La célula no produce cloro en este momento. Puede estar en una pausa normal.'),
 light('flow-low','FLOW','solid','red','warning','flow','The cell reports insufficient water flow and has stopped chlorine production.','La célula indica caudal insuficiente y ha parado la producción de cloro.'),
 light('flow-ok','FLOW','solid','green','status',null,'The cell reports enough flow to make chlorine.','La célula indica que hay caudal suficiente para producir cloro.'),
 light('output-off','SANITIZER OUTPUT','off',null,'status',null,'No output lights are on. The unit is not making chlorine.','No hay luces de producción encendidas. La unidad no produce cloro.'),
 light('boost','SANITIZER OUTPUT','scrolling',null,'status',null,'The output lights scroll when Boost is active.','Los indicadores avanzan en secuencia cuando el modo intensivo está activo.'),
 message('low-cell-combo','LOW + CELL','warning','salt','A red low-salt light and flashing green cell light can indicate very low salt. Confirm with a separate test.','La luz roja de sal baja y la luz verde intermitente de la célula pueden indicar muy poca sal. Confírmalo con una prueba aparte.',{indicators:[{label:'LOW',pattern:'solid',color:'red'},{label:'CELL',pattern:'flashing',color:'green'}]}),
 ...[1,2,3,4,5].flatMap(count=>[['flashing',count*2],['solid',count*20]].map(([pattern,pct])=>
  light('output-'+pct,'SANITIZER OUTPUT',pattern,null,'status',null,'The output is set to '+pct+'%.','La producción está ajustada al '+pct+'%.',{indicators:[{label:'SANITIZER OUTPUT',pattern,color:null,count}]}))),
];

const plusLeds=[
 light('flow','FLOW','solid','green','status',null,'There is enough water flow through the cell.','Hay suficiente caudal por la célula.'),
 light('flow-off','FLOW','off',null,'warning','flow','There is not enough water flowing through the cell to make chlorine.','No pasa suficiente agua por la célula para producir cloro.'),
 light('chlorinating','CHLORINATING','solid','green','status',null,'The cell is making chlorine.','La célula produce cloro.'),
 light('chlorinating-off','CHLORINATING','off',null,'status',null,'The cell is not making chlorine right now. This can be a normal off-cycle.','La célula no produce cloro en este momento. Puede ser una pausa normal.'),
 light('warning','WARNING','solid','red','warning',null,'Read the LCD. This light covers low salt and several other alerts.','Lee la pantalla. Esta luz puede indicar poca sal u otros avisos.'),
 light('warning-off','WARNING','off',null,'status',null,'The warning indicator is off.','El indicador de aviso está apagado.'),
];
const pair=(id,display,second,kind,route,en,es,more={})=>message(id,display,kind,route,en,es,{second,...more});
const plusPairs=[
 pair('sensor','SYS OFF\nSENS ERR','CHK MANL\nSENS ERR','fault','service','The panel reports a sensor module error.','La pantalla indica un fallo del módulo del sensor.'),
 pair('low','SYS OFF\nLOW SALT','CHK MANL\n---- PPM','warning','salt','The cell stopped because it reads very low salt. Confirm with a separate test.','La célula se detuvo porque lee muy poca sal. Confírmalo con una prueba aparte.'),
 pair('add','SET --%\n---- PPM','CHK MANL\nADD SALT','warning','salt','The panel reports low salt. Confirm with a separate salt test.','La pantalla indica poca sal. Confírmalo con una prueba aparte.'),
 pair('high','SET --%\n---- PPM','CHK MANL\nHI SALT','warning','salt','The panel reports high salt. Confirm with a separate salt test.','La pantalla indica demasiada sal. Confírmalo con una prueba aparte.'),
 pair('temp','SYS OFF\nLOW TEMP','CHK MANL\n--F --C','warning','temperature','The cell stopped because the water is too cold.','La célula se detuvo porque el agua está demasiado fría.'),
 pair('cell-producing','SET --%\nCHK CELL','CHK MANL\nINSPECT','warning','cell','The cell is still making chlorine but may need cleaning.','La célula todavía produce cloro pero puede necesitar limpieza.',{indicators:[{label:'CHLORINATING',pattern:'solid',color:'green'}]}),
 pair('cell-stopped','SYS OFF\nCHK CELL','CHK MANL\nINSPECT','warning','cell','The cell stopped making chlorine and may need cleaning.','La célula dejó de producir cloro y puede necesitar limpieza.',{indicators:[{label:'CHLORINATING',pattern:'off',color:null}]}),
 pair('overload','SYS OFF\nOVERLOAD','CHK MANL\nOVERLOAD','fault','service','The cell has reported an electrical overload.','La célula indica una sobrecarga eléctrica.'),
 pair('waiting','WAITING\nFOR FLOW','SET --%\n---- PPM','warning','flow','The cell is waiting for enough water to pass through it.','La célula espera a que pase suficiente agua.'),
 pair('low-flow','SYS OFF\nLOW SALT','WAITING\nFOR FLOW','warning',null,'The panel reports both very low salt and low flow. Check flow and verify salt separately.','La pantalla indica muy poca sal y poco caudal. Revisa el caudal y mide la sal por separado.'),
];
const automated=[
 ['sensor','SYS OFF\nRS485','CHK MANL\nSENS ERR'],['low','SYS OFF\nRS485','LOW SALT\n---- PPM'],
 ['add','SET --%\nRS485','SET --%\nADD SALT'],['high','SET --%\n---- PPM','CHK MANL\nHI SALT'],
 ['temp','RS485\nLOW TEMP','CHK MANL\nLOW TEMP'],['cell-producing','SET --%\nRS485','CHK MANL\nINSPECT'],
 ['cell-stopped','SET --%\nRS485','CHK MANL\nINSPECT'],['overload','SYS OFF\nRS485','CHK MANL\nOVERLOAD'],
 ['waiting','WAITING\nFOR FLOW','SYS OFF\nRS485'],['low-flow','SYS OFF\nLOW SALT','WAITING\nFOR FLOW'],
].map(([id,display,second])=>({...plusPairs.find(row=>row.id===id),id:'auto-'+id,display,second,connection:'automation'}));

const aqr100Leds=[
 light('remaining','CELL LIFE LOW','solid',null,'warning','service','The cell has reached the end of its expected life.','La célula llegó al final de su vida útil prevista.'),
 light('problem','PROBLEM DETECTED','solid',null,'warning',null,'Look for a flashing output light to identify the problem.','Busca qué luz de producción parpadea para identificar el problema.'),
 light('standby','STANDING BY','solid',null,'status',null,'The system is waiting for the pump or is between normal production cycles.','El sistema espera a la bomba o está entre ciclos normales de producción.'),
 light('standby-flash','STANDING BY','flashing',null,'warning','temperature','The water is too cold or too hot for chlorine production.','El agua está demasiado fría o caliente para producir cloro.'),
 light('generating','GENERATING CHLORINE','solid',null,'status',null,'Chlorine production is active.','La producción de cloro está activa.'),
 light('super','SUPER CHLORINATING','solid',null,'status',null,'Super chlorination is active.','La supercloración está activa.'),
 light('flow','INADEQUATE WATER FLOW','solid',null,'warning','flow','The controller reports low or no flow and has stopped making chlorine.','El controlador indica poco caudal o ausencia de caudal y dejó de producir cloro.'),
 ...[1,2,3,4,5,6,7,8,9,10].map(count=>light('output-'+count,'DAILY CHLORINE OUTPUT','solid',null,'status',null,
  'The set output is '+(count*6)+' minutes of production per hour.','La producción está ajustada a '+(count*6)+' minutos por hora.',
  {indicators:[{label:'DAILY CHLORINE OUTPUT',pattern:'solid',color:null,count}]})),
];
const aqr100Codes=[
 ['MIN','warning','salt','The controller reports low salt. Confirm it with a separate test.','El controlador indica poca sal. Confírmalo con una prueba aparte.'],
 ['LED 2','warning','salt','The controller reports high salt, which should be checked with a separate test.','El controlador indica demasiada sal. Confírmalo con una prueba aparte.'],
 ['LED 3','fault','service','The controller detected low input power.','El controlador detectó baja alimentación eléctrica.'],
 ['LED 4','fault','service','The temperature sensor reports an error.','El sensor de temperatura indica un fallo.'],
 ...['LED 5','LED 6','LED 7','LED 9'].map(label=>[label,'fault','service','The controller reports an internal error.','El controlador indica un fallo interno.']),
 ['LED 8','fault','service','The controller detected no current to the cell.','El controlador no detectó corriente hacia la célula.'],
 ['MAX','fault','service','The controller reports a cell communication error.','El controlador indica un fallo de comunicación con la célula.'],
].map(([label,kind,route,en,es])=>message('problem-'+label,'PROBLEM DETECTED + '+label,kind,route,en,es,
 {indicators:[{label:'PROBLEM DETECTED',pattern:'solid',color:null},{label,pattern:'flashing',color:null}]}));

export const saltAlertTables={
 'aqr15-legacy':{source:'aquaTsg',alerts:[]},
 aquarite:{source:'aquarite',alerts:[...aquaLeds,...aquaPairs,...aquaCodes,
  code('COLD','warning','temperature','The controller reads water that is too cold for chlorine production.','El controlador mide agua demasiado fría para producir cloro.',{source:'aquaTsg'}),
  code('HOT','warning','temperature','The controller reads water that is too hot for chlorine production.','El controlador mide agua demasiado caliente para producir cloro.',{source:'aquaTsg'}),
 ]},
 aqr100:{source:'aqr100',alerts:[...aqr100Leds,...aqr100Codes]},
 aqualow:{source:'aquaLow',alerts:[...aquaLowLeds,...aquaCodes.filter(row=>['AL-0','°F','°C'].includes(row.id))]},
 aquapure:{source:'jandy',alerts:[...jandyCodes,...jandyLeds]},
 classic:{source:'classic',alerts:classicLights},
 plus:{source:'plus',alerts:[...plusLeds,...plusPairs.map(row=>({...row,connection:'standalone'})),...automated]},
};
