// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const polarisSupport='https://www.polarispool.com/support/parts';
const haywardCatalog='https://commerce.hayward-pool-assets.com/magento/MAP_Schedule/2026_MAP_Schedule_-_Effective_April_1_2026.pdf#page=1';
const zodiacSupport='https://www.zodiacpoolsystems.com/en/parts';
const pentairCatalog='https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/rebate-forms/2024-forms/pentair-cleaners-combined-rebate-tearoff-p2-282-2024.pdf#page=2';
const pentair='https://www.pentair.com/en-us/pool-spa/products/cleaners/';
const dolphin='https://www.maytronics.com/en-us/';
const aiperSupport='https://aiper.com/us/support';
const aiperManuals='https://aadd.aiper.com/pages/download-user-manual';
const beatbotCatalog='https://beatbot.com/collections/aquasense-2-series';
const wybotManuals='https://www.wybotpool.com/pages/download';
const intexParts='https://intexcorp.com/replacement-parts/12861-inlet-filter-o-ring-for-28001/';
const bestwaySupport='https://www.bestwayservice.de/produkt/1058622XXX21';

const brand=(id,label,source,aliases=[])=>({id,label,source,aliases});
export const cleanerBrands=[
 brand('dolphin','Dolphin',dolphin+'store/residential-pools/',['Maytronics']),
 brand('polaris','Polaris',polarisSupport),
 brand('zodiac','Zodiac',zodiacSupport,['Baracuda']),
 brand('hayward','Hayward',haywardCatalog),
 brand('pentair','Pentair',pentairCatalog,['Kreepy Krauly']),
 brand('aiper','Aiper',aiperSupport),
 brand('beatbot','Beatbot',beatbotCatalog),
 brand('wybot','WYBOT',wybotManuals),
 brand('intex','Intex',intexParts),
 brand('bestway','Bestway',bestwaySupport,['Flowclear']),

];

function models(brandId,source,type,rows){
 return rows.map(([id,label,numbers=[],aliases=[],modelSource=source])=>({
  id:brandId+'-'+id,brandId,type,label,numbers,aliases,source:modelSource,
 }));
}

export const cleanerModels=[
 ...models('dolphin',dolphin+'store/residential-pools/','robot',[
  ['nautilus-cc-plus','Nautilus CC Plus',['99996403-PCF'],[],
   'https://www.maytronics.com/global/robotic-pool-cleaners/dolphin-pool-cleaners/best-seller/dolphin-nautilus-cc-plus/99996403-PCF.html'],
  ['nautilus-cc-plus-wifi','Nautilus CC Plus w/ Wi-Fi',['99996409-PCI'],['Nautilus CC Plus Wi-Fi','Nautilus CC Plus Wifi'],
   dolphin+'store/residential-pools/best-performance-cleaners/dolphin-nautilus-cc-plus-w%2Fwi-fi/99996409-PCI.html'],
  ['nautilus-cc','Nautilus CC',['99996113-USB'],[],
   dolphin+'store/residential-pools/best-value-cleaners/dolphin-nautilus-cc/99996113-USB.html'],
  ['nautilus-cc-supreme','Nautilus CC Supreme',['99991083-PC'],[],
   dolphin+'store/residential-pools/best-performance-cleaners/dolphin-nautilus-cc-supreme/99991083-PC.html'],
  ['explorer-e10','Explorer E10',['99996133-USW'],[],
   dolphin+'robotic-pool-cleaners/dolphin-residential-pool-cleaners/best-value/dolphin-explorer-e10/99996133-USW.html'],
  ['explorer-e20','Explorer E20',['99996115-XP'],[],
   dolphin+'robotic-pool-cleaners/dolphin-residential-pool-cleaners/best-value/dolphin-explorer-e20/99996115-XP.html'],
  ['explorer-e30','Explorer E30',['99996240-XP'],[],
   'https://www.maytronics.com/global/robotic-pool-cleaners/dolphin-pool-cleaners/best-value/dolphin-explorer-e30/99996240-XP.html'],
  ['explorer-e30-wifi','Explorer E30 with Wi-Fi',['99996241-XPI'],['Explorer E30 WiFi'],
   dolphin+'store/residential-pools/best-value-cleaners/dolphin-explorer-e30-with-wi-fi/99996241-XPI.html'],
  ['proteus-dx3','Proteus DX3',['99996114-LSB'],[],
   dolphin+'robotic-pool-cleaners/dolphin-residential-pool-cleaners/dolphin-proteus-dx3/99996114-LSB.html'],
  ['s200','S200',[],[],dolphin+'parts-and-accessories.html'],
  ['m400','M400',['99991049-FRI'],[],
   dolphin+'store/residential-pools/best-seller-cleaners/dolphin-m400/99991049-FRI.html'],
 ]),
 ...models('dolphin',dolphin+'robotic-pool-cleaners/dolphin-residential-pool-cleaners/cordless/','cordless',[
  ['liberty-300','LIBERTY 300',['99998130-US','99998150-US']],
  ['liberty-400','LIBERTY 400',['99998140-US']],
 ]),
 ...models('polaris',polarisSupport,'pressure',[
  ['280','Vac-Sweep 280',['F5'],['280','Vac Sweep 280']],
  ['360','Vac-Sweep 360',['F1'],['360','Vac Sweep 360']],
  ['380','Vac-Sweep 380',['F3'],['380','Vac Sweep 380']],
  ['3900','3900 Sport',['F6']],
  ['quattro-sport','Quattro Sport',['F4TR']],
  ['quattro-trax','Quattro TRAX',['F4TTR']],
  ['quattro-p40','Quattro P40',['F40']],
  ['quattro-t2','Quattro T2',['F4T2']],
  ['180','180',['F20']],
  ['165','165',['6-120-00']],
  ['vac-sweep-65','Vac-Sweep 65',['6-130-00'],['65']],
  ['turbo-turtle','Turbo Turtle',['6-130-00T']],
  ['q4000','Q4000',['F4000D']],
  ['tr28p','TR28P',['F5TR']],
  ['tr35p','TR35P',['WE000003']],
  ['tr36p','TR36P',['F1TR']],
 ]),
 ...models('polaris',polarisSupport,'suction',[
  ['maxx','MAXX',['FSMAXX']],
  ['atlas','ATLAS',['FSATLAS']],
  ['atlas-xt','ATLAS XT',['FSATLASXT']],
 ]),
 ...models('polaris',polarisSupport,'robot',[
  ['p70','P70',['F70']],
  ['p825','P825',['WR000044']],
  ['p935','P935',['F935']],
  ['p945','P945',['F945']],
  ['p955','P955',['F955']],
  ['p965iq','P965iQ',['F965IQ']],
  ['7000','7000',['F7000']],
  ['7240-sport','7240 Sport',['F7240']],
  ['8050','8050',['F8050']],
  ['9350','9350',['F9350']],
  ['9450','9450',['F9450']],
  ['9550','9550',['F9550']],
  ['9650iq-sport','9650iQ Sport',['F9650IQ']],
  ['alpha-iq','ALPHA iQ',['FALPHAIQ']],
  ['epic-8520','EPIC 8520',['FEPIC8520']],
  ['epic-8640','EPIC 8640',['FEPIC8640']],
  ['epic-8642-iq','EPIC 8642 iQ',['FEPIC8642IQ']],
  ['vrx-iq-plus','VRX iQ+',['FVRXIQP'],['VRX iQ Plus']],
 ]),
 ...models('polaris',polarisSupport,'cordless',[
  ['freedom','FREEDOM',['FFREEDOM']],
  ['freedom-lt','FREEDOM LT',['FFREEDOMLT']],
 ]),
 ...models('zodiac',zodiacSupport,'suction',[
  ['mx6','MX6',['MX6'],[],'https://www.zodiacpoolsystems.com/en/products/suction/mx6'],
  ['mx6-elite','MX6 Elite',['MX6EL'],[],'https://www.zodiacpoolsystems.com/en/products/suction/mx6-elite'],
  ['mx8','MX8',['MX8']],
  ['mx8-elite','MX8 Elite',['MX8EL'],[],'https://www.zodiacpoolsystems.com/en/products/suction/mx8-elite'],
  ['t5-duo','T5 Duo',[],['Baracuda T5 Duo']],
  ['g3','G3',['W03000'],['Baracuda G3'],'https://www.zodiacpoolsystems.com/en/products/suction/g3'],
  ['g3-pro','G3 PRO',['W03000TR'],['Baracuda G3 Pro'],'https://www.zodiacpoolsystems.com/en/products/suction/g3-pro'],
  ['ranger','Ranger',['W01698'],['Baracuda Ranger'],'https://www.zodiacpoolsystems.com/en/products/suction/ranger'],
 ]),
 ...models('hayward',haywardCatalog,'suction',[
  ['tracvac','TracVac',['HSCTRACCU','W3HSCTRACCU']],
  ['poolvac-xl-concrete','PoolVac XL (Concrete)',['W32025ADC']],
  ['poolvac-xl-vinyl','PoolVac XL (Vinyl)',['W32025ADV']],
  ['navigator-pro-concrete','Navigator Pro (Concrete)',['W3925ADC']],
  ['navigator-pro-vinyl','Navigator Pro (Vinyl)',['W3925ADV']],
  ['aquanaut-200','AquaNaut 200',['W3PHS21CST']],
  ['aquanaut-400','AquaNaut 400',['W3PHS41CST']],
  ['poolcleaner-2-wheel','The PoolCleaner 2 Wheel',['W3PVS20JST'],['PoolCleaner 2 Wheel']],
  ['poolcleaner-4-wheel','The PoolCleaner 4 Wheel',['W3PVS40JST'],['PoolCleaner 4 Wheel']],
  ['poolcleaner-2-wheel-limited','The PoolCleaner 2 Wheel Limited Edition',['W3PVS20GST']],
  ['poolcleaner-4-wheel-limited','The PoolCleaner 4 Wheel Limited Edition',['W3PVS40GST']],
 ]),
 ...models('hayward',haywardCatalog,'pressure',[
  ['trivac-500','TriVac 500',['W3TVP500C']],
  ['trivac-700','TriVac 700',['W3TVP700C']],
 ]),
 ...models('hayward',haywardCatalog,'robot',[
  ['sharkvac','SharkVac',['W3RC9740CUB','W3RC9742CUBY']],
  ['sharkvac-xl','SharkVac XL',['W3RC9740WCCUB','W3RC9742WCCUBY']],
  ['tigershark','TigerShark',['W3RC9950CUB']],
  ['tigershark-qc','TigerShark QC',['W3RC9990CUB']],
 ]),
 ...models('hayward',haywardCatalog,'cordless',[
  ['aquavac-250li','AquaVac 250Li',['W3RCH200CU']],
 ]),
 ...models('pentair',pentairCatalog,'robot',[
  ['prowler-910','Prowler 910',['360321']],
  ['prowler-920','Prowler 920',['360322'],[],pentair+'prowler-920-inground-robotic-pool-cleaner.html'],
  ['prowler-930','Prowler 930',['360323'],[],pentair+'prowler-930-robotic-inground-pool-cleaner.html'],
  ['prowler-930w','Prowler 930W',['360540']],
 ]),
 ...models('pentair',pentairCatalog,'suction',[
  ['rebel','Rebel',['360473'],[],pentair+'rebel-suction-side-inground-pool-cleaner.html'],
  ['lil-shark','Kreepy Krauly Lil Shark',['360100'],["'Lil Shark"],pentair+'kreepy-krauly-lil-shark-aboveground-pool-cleaner.html'],
 ]),
 ...models('pentair',pentairCatalog,'pressure',[
  ['legend','Kreepy Krauly Legend',['LL505G','LL505GG']],
  ['legend-ii','Kreepy Krauly Legend II',['LL505PM','LL505PMG']],
  ['racer','Racer',['360228'],['Kreepy Krauly Racer'],pentair+'racer-pressure-side-inground-pool-cleaner.html'],
  ['racer-ls','Racer LS',['360330'],[],pentair+'racer-ls-pressure-side-inground-pool-cleaner.html'],
 ]),
 ...models('aiper',aiperSupport,'cordless',[
  ['scuba-s1','Scuba S1'],
  ['scuba-s1-pro','Scuba S1 Pro'],
  ['scuba-s3','Scuba S3'],
  ['scuba-n1','Scuba N1',[],[],aiperManuals],
  ['scuba-n1-pro','Scuba N1 Pro',[],[],aiperManuals],
  ['scuba-n1-ultra','Scuba N1 Ultra',[],[],aiperManuals],
  ['scuba-se','Scuba SE',[],[],'https://aiper.com/us/aiper-scuba-series/aiper-scuba-se'],
  ['scuba-e1','Scuba E1',[],[],'https://aiper.com/us/aiper-scuba-series/aiper-scuba-e1'],
  ['scuba-x1','Scuba X1'],
  ['scuba-x1-pro','Scuba X1 Pro'],
  ['scuba-x1-pro-max','Scuba X1 Pro Max'],
  ['scuba-v3','Scuba V3'],
  ['scuba-v3-ultra','Scuba V3 Ultra'],
  ['seagull-se','Seagull SE'],
  ['seagull-pro-zt6001','Seagull Pro (ZT6001)',['ZT6001'],[],'https://aiper.com/us/seagullpro-recall'],
  ['seagull-pro-zt6002','Seagull Pro (ZT6002)',['ZT6002'],[],'https://aiper.com/us/aiper-seagull-series/aiper-seagull-pro'],
 ]),
 ...models('beatbot',beatbotCatalog,'cordless',[
  ['aquasense','AquaSense',[],[],'https://beatbot.com/products/aquasense'],
  ['aquasense-pro','AquaSense Pro',[],[],'https://beatbot.com/products/aquasense-pro'],
  ['aquasense-2','AquaSense 2'],
  ['aquasense-2-pro','AquaSense 2 Pro'],
  ['aquasense-2-ultra','AquaSense 2 Ultra'],
  ['aquasense-x','AquaSense X',[],[],'https://beatbot.com/pages/aquasense-x'],
 ]),
 ...models('wybot',wybotManuals,'cordless',[
  ['osprey-200','Osprey 200'],
  ['a1','A1'],
  ['b1','B1'],
  ['c1','C1'],
  ['c1-pro','C1 Pro'],
  ['c1-max','C1 Max'],
  ['c2','C2'],
  ['c2-vision','C2 Vision',['C2V']],
  ['s2','S2'],
  ['s2-pro','S2 Pro'],
  ['s2-solar','S2 Solar'],
  ['s2-solar-vision','S2 Solar Vision'],
 ]),
 ...models('intex',intexParts,'pressure',[
  ['zx300','ZX300',['28005E'],[],'https://intexcorp.com/products/above-ground-pools/pool-accessories/maintenance-cleaning/zx300-deluxe-automatic-pool-cleaner/'],
  ['zx100','ZX100',['28006E'],[],'https://intexcorp.com/products/zx100-automatic-pool-vacuum/'],
  ['auto-pool-vacuum','Auto Pool Vacuum',['28001E']],
 ]),
 ...models('intex',intexParts,'suction',[
  ['zx50','ZX50',['28007E'],[],'https://intexcorp.com/products/above-ground-pools/pool-accessories/maintenance-cleaning/zx50-auto-pool-cleaner/'],
 ]),
 ...models('bestway',bestwaySupport,'cordless',[
  ['aquarover-eu','Flowclear AquaRover',['58622']],
  ['aquarover-us','Flowclear AquaRover (US)',['58623E'],[],'https://mcprod.bestwayusa.com/flowclear-aquarover-autonomous-pool-cleaning-robot-58623e'],
  ['aquaglide','Flowclear AquaGlide',['58620'],[],'https://www.bestwaycorp.com.mt/Product/Item?id=1058620GBX21'],
 ]),
];
