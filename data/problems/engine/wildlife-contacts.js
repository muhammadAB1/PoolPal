// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {wildlifeRegions} from './wildlife-locations.js';

const verifiedDate='2026-12-02';
const live=['alive','trapped','missing','access'];
const wildlife=['alive','trapped','missing','access','injured','uncertain','dead'];
const hurt=['injured'];
const reptiles=['snake','iguana'];
const commonWildlife=['snake','other'];
const service=(id,area,agency,mode,situations,url,extra={})=>{
  const [location,locality]=area.split('/');
  return {id,country:location.slice(0,2),subdivision:location.length>2?location:'',locality:locality??'',
    agency,mode,situations,url,source:url,verifiedDate,...extra};
};
const referral=(id,area,agency,situations,url,extra)=>service(id,area,agency,'referral',situations,url,extra);
const directory=(id,area,agency,url,extra)=>service(id,area,agency,'directory',wildlife,url,extra);
const direct=(id,area,agency,situations,phone,tel,url,extra)=>service(id,area,agency,'direct',situations,url,{phone,tel,...extra});

const usda='https://direct.aphis.usda.gov/contact/wildlife';
const fwcAlligators='https://myfwc.com/conservation/you-conserve/wildlife/alligators/';
const flReferral='https://myfwc.com/license/wildlife/nuisance-wildlife-permits/trapper-registration/';
const dcAnimal='https://doee.dc.gov/service/wildlife-and-pesticides-district';
const qld='https://www.detsi.qld.gov.au/contactus/wildlife';
const act='https://www.accesscanberra.act.gov.au/city-services/pets-and-wildlife';
const vicSnake='https://www.wildlife.vic.gov.au/injured-native-wildlife/animals/snake';
const waSnake='https://www.dbca.wa.gov.au/media/2150/download';
const tasSnake='https://nre.tas.gov.au/wildlife-management/living-with-wildlife/living-with-snakes';
const darwin='https://www.darwin.nt.gov.au/community/about-darwin/environment/biodiversity';
const spainNetwork='https://seo.org/centros-de-recuperacion-de-fauna-silvestre/';
const madrid='https://www.comunidad.madrid/centros/centro-recuperacion-animales-silvestres-cras';
const andalucia='https://www.juntadeandalucia.es/medioambiente/portal/areas-tematicas/biodiversidad-y-vegetacion/fauna-amenazada/red-de-centros-de-conservacion-recuperacion-o-reintroduccion-de-fauna/centros-de-recuperacion-de-especies-amenazadas/instalaciones';
const valencia='https://mediambient.gva.es/es/web/biodiversidad/centros-de-recuperacion-de-fauna-de-la-comunitat-valenciana';
const ofb='https://ofb.gouv.fr/comment-contacter-ofb';
const lpo='https://www.lpo.fr/la-lpo-en-actions/agir-pour-la-faune-en-detresse/centres-de-soins';
const lpoPaca='https://paca.lpo.fr/soins-animaux/conseiller/sos-serpents';
const lpoAquitaine='https://www.lpo.fr/lpo-locales/la-lpo-en-nouvelle-aquitaine/lpo-aquitaine/pages-lpo-aquitaine/sos-faune-sauvage-en-detresse';
const animalsInDistress=['7 am–7 pm daily, local time','Todos los días de 7:00 a 19:00, hora local'];
const str=(en,es)=>({'en':en,'es-ES':es});

// State and local agency pages list the licensed or official services available in that jurisdiction.
const usStateGuidance=[
  ['AK','Alaska Department of Fish and Game','general','https://www.adfg.alaska.gov/index.cfm?adfg=reportwildlifeencounter.main'],
  ['AL','Alabama Department of Conservation and Natural Resources','live','https://outdooralabama.com/nuisance-animal-control/permitted-nuisance-wildlife-control-operators'],
  ['AL','Alabama permitted wildlife rehabilitators','injured','https://www.outdooralabama.com/wildlife-rehabilitation/permitted-wildlife-rehabilitators'],
  ['AR','University of Arkansas Cooperative Extension','live','https://www.uaex.uada.edu/environment-nature/wildlife/dealing-with-wildlife/nuisance.aspx'],
  ['AZ','Arizona Game and Fish Department','general','https://www.azgfd.com/wildlife-conservation/living-with-wildlife/'],
  ['CA','California Department of Fish and Wildlife','general','https://wildlife.ca.gov/living-with-wildlife/opossum'],
  ['CO','Colorado Parks and Wildlife','general','https://cpw.state.co.us/living-wildlife'],
  ['CT','Connecticut DEEP, Nuisance and Distressed Wildlife','both','https://portal.ct.gov/DEEP/Wildlife/Nuisance-and-Distressed-Wildlife'],
  ['DC','DC Department of Energy & Environment','general',dcAnimal],
  ['DE','Delaware Office of Animal Welfare','both','https://animalservices.delaware.gov/detail/22'],
  ['FL','Florida Fish and Wildlife Conservation Commission','general','https://myfwc.com/contact/incident-reporting/'],
  ['GA','Georgia DNR Wildlife Resources Division','general','https://georgiawildlife.com/living-with-wildlife'],
  ['HI','Hawaiʻi Invasive Species Council','general','https://dlnr.hawaii.gov/hisc/info/reporting/'],
  ['IA','Iowa DNR, Nuisance Wildlife Control','live','https://www.iowadnr.gov/programs-services/wildlife-landowner-assistance/nuisance-wildlife-control'],
  ['IA','Iowa DNR, Wildlife Rehabilitation','injured','https://www.iowadnr.gov/programs-services/wildlife-rehabilitation'],
  ['ID','Idaho Fish and Game','injured','https://idfg.idaho.gov/blog/2017/07/injured-or-orphaned-wildlife'],
  ['IL','Wildlife Illinois, Licensed rehabilitators','injured','https://wildlifeillinois.org/get-help-for-injured-wildlife/list-of-licensed-wildlife-rehabilitators/'],
  ['IL','Illinois DNR, Nuisance Animal Removal','live','https://wild.wildlifeillinois.org/narp'],
  ['IN','Indiana Department of Natural Resources','live','https://faqs.in.gov/hc/en-us/articles/115005069367-How-do-you-eliminate-a-nuisance-animal-on-your-property'],
  ['KS','Kansas Department of Wildlife and Parks','live','https://kdwpt.ks.gov/Services/Wildlife-Damage-Control/Nuisance-Wildlife-Damage-Control'],
  ['KY','Kentucky Department of Fish and Wildlife Resources','injured','https://fw.ky.gov/Wildlife/Pages/Wildlife-Rehabilitation.aspx'],
  ['LA','Louisiana Department of Wildlife and Fisheries','general','https://www.wlf.louisiana.gov/'],
  ['MA','MassWildlife, Problem animal control agents','live','https://www.mass.gov/info-details/find-a-problem-animal-control-agent'],
  ['MA','MassWildlife, Wildlife rehabilitators','injured','https://www.mass.gov/info-details/find-a-wildlife-rehabilitator'],
  ['MD','Maryland DNR, Nuisance Wildlife','live','https://dnr.maryland.gov/wildlife/Pages/plants_wildlife/nw.aspx'],
  ['MD','Maryland DNR, Sick and Injured Wildlife','injured','https://dnr.maryland.gov/wildlife/Pages/plants_wildlife/sickorinjured.aspx'],
  ['ME','Maine Department of Inland Fisheries and Wildlife','live','https://www.maine.gov/ifw/fish-wildlife/wildlife/living-with-wildlife/avoid-resolve-conflict/index.html'],
  ['MI','Michigan DNR, Nuisance wildlife','live','https://www.michigan.gov/dnr/managing-resources/wildlife/nuisance-wildlife'],
  ['MN','Minnesota DNR, Wildlife Control','live','https://www.dnr.state.mn.us/livingwith_wildlife/taking.html'],
  ['MN','Minnesota DNR, Wildlife Rehabilitation','injured','https://www.dnr.state.mn.us/eco/nongame/rehabilitation/index.html'],
  ['MO','Missouri Department of Conservation','live','https://mdc.mo.gov/wildlife/nuisance-problem-species/nuisance-wildlife-control-operator-lookup'],
  ['MS','Mississippi DWFP, Nuisance Wildlife','live','https://www.mdwfp.com/wildlife-hunting/nuisance-wildlife'],
  ['MS','Mississippi DWFP, Wildlife Rehabilitation','injured','https://www.mdwfp.com/wildlife-hunting/wildlife-rehabilitation'],
  ['MT','Montana Fish, Wildlife & Parks','injured','https://fwp.mt.gov/conservation/living-with-wildlife/injured-orphaned-wildlife'],
  ['NC','N.C. Wildlife Resources Commission','general','https://www.ncwildlife.gov/connect/have-wildlife-problem'],
  ['ND','North Dakota Department of Agriculture Wildlife Services','live','https://www.ndda.nd.gov/divisions/administrative-services/wildlife-services'],
  ['NE','Nebraska Game and Parks Commission','general','https://outdoornebraska.gov/'],
  ['NH','New Hampshire Fish and Game Department','general','https://www.wildlife.nh.gov/'],
  ['NJ','New Jersey Fish & Wildlife, Permitted Rehabilitators','injured','https://dep.nj.gov/njfw/wildlife/rehabilitator-information/'],
  ['NJ','New Jersey Department of Health, Animal Control','live','https://www.nj.gov/health/vph/animal-control/'],
  ['NM','New Mexico Department of Wildlife','injured','https://wildlife.dgf.nm.gov/rehabilitating-injured-wildlife/'],
  ['NV','Nevada Department of Wildlife','general','https://www.ndow.org/learn-discover/wildlife-discovery/living-with-wildlife/'],
  ['NY','New York State Department of Environmental Conservation','live','https://dec.ny.gov/nature/animals-fish-plants/nuisance-wildlife-species/remove-take-legally'],
  ['OH','Ohio Department of Natural Resources, Wildlife Customer Service','general','https://ohiodnr.gov/discover-and-learn/safety-conservation/about-ODNR/wildlife/wildlife-contacts/customer-service'],
  ['OK','Oklahoma Department of Wildlife Conservation','injured','https://www.wildlifedepartment.com/law/rehabilitator-list'],
  ['OR','Oregon Department of Fish & Wildlife','live','https://www.dfw.state.or.us/wildlife/license_permits_apps/wildlife_control_operator_contacts.asp'],
  ['PA','Pennsylvania Game Commission','live','https://www.pa.gov/services/pgc/request-help-with-wildlife-on-my-property'],
  ['RI','Rhode Island DEM, Licensed Wildlife Rehabilitators','injured','https://dem.ri.gov/sites/g/files/xkgbur861/files/2025-10/ri-wildlife-rehab.pdf'],
  ['SC','South Carolina DNR, Wildlife Control Operators','live','https://www.dnr.sc.gov/wildlife/nuisance.html'],
  ['SC','South Carolina DNR, Wildlife Rehabilitation','injured','https://www.dnr.sc.gov/wildlife/rehab/'],
  ['SD','South Dakota Game, Fish & Parks','general','https://gfp.sd.gov/contactus/'],
  ['TN','Tennessee Wildlife Resources Agency','both','https://www.tn.gov/twra/wildlife/report-wildlife.html'],
  ['TX','Texas Parks and Wildlife Department','general','https://tpwd.texas.gov/faq/huntwild/general_questions.phtml'],
  ['UT','Utah Division of Wildlife Resources','injured','https://wildlife.utah.gov/rehabilitators'],
  ['VA','Virginia DWR, Wildlife Control Specialists','live','https://dwr.virginia.gov/wildlife/nuisance/trappers/'],
  ['VT','Vermont Fish & Wildlife Department','injured','https://vtfishandwildlife.com/learn-more/living-with-wildlife/injured-and-orphaned-wildlife'],
  ['WA','Washington Department of Fish & Wildlife','injured','https://wdfw.wa.gov/species-habitats/living/injured-wildlife/rehabilitation/find'],
  ['WI','Wisconsin DNR, Licensed Wildlife Rehabilitators','injured','https://dnr.wisconsin.gov/topic/WildlifeHabitat/directory'],
  ['WV','West Virginia DNR, Wildlife Damage Control Agents','live','https://wvdnr.gov/wp-content/uploads/2026/05/2026-WDCA-Website-List-1.pdf'],
  ['WY','Wyoming Game and Fish Department','injured','https://wgfd.wyo.gov/Regulations/Wildlife/Wildlife-Rehabilitation'],
];

export const wildlifeContacts=[
  directory('us-wildlife-services','US','USDA APHIS Wildlife Services',usda,{
    note:str('Choose your state in the federal directory, or contact local animal control. Ask who can help with the animal you reported.','Elige tu estado en el directorio federal o contacta con el servicio municipal de animales. Pregunta quién puede ayudarte con el animal que has indicado.'),
  }),
  ...usStateGuidance.map(([state,agency,scope,url])=>{
    const code='US-'+state;
    const id='us-'+state.toLowerCase()+'-'+scope;
    if(scope==='general')return directory(id,code,agency,url);
    return referral(id,code,agency,scope==='both'?[...live,...hurt]:scope==='live'?live:hurt,url);
  }),
  direct('fl-alligator-crocodile','US-FL','Florida Fish and Wildlife Conservation Commission (FWC)',['alive','trapped','injured','uncertain','missing','access'],'866-392-4286','+18663924286','https://myfwc.com/contact/incident-reporting/',{
    source:fwcAlligators,kinds:['gator'],
    note:str('Tell FWC it may be an alligator or crocodile and that you saw it in or near your pool.','Dile a FWC que puede ser un caimán o cocodrilo y que lo viste en la piscina o cerca de ella.'),
  }),
  referral('fl-removal','US-FL','FWC Nuisance Wildlife Control Operator Directory',live,flReferral,{
    kinds:['snake','iguana','other','unknown'],
    note:str('Use FWC’s directory to find a wildlife removal service in your county. Ask whether it handles this animal.','Busca un servicio de retirada de fauna en tu condado en el directorio de FWC. Pregunta si atiende a este animal.'),
  }),
  referral('fl-injured','US-FL','FWC wildlife rehabilitator referrals',hurt,'https://myfwc.com/conservation/you-conserve/wildlife/injured-orphaned/',{
    kinds:commonWildlife, note:str('Use this service for injured native wildlife. Call the wildlife carer before going anywhere.','Usa este servicio si hay fauna autóctona herida. Llama al centro antes de desplazarte.'),
  }),
  direct('fl-palm-beach-wildlife','US-FL/US-FL:palm-beach','FWC South Region wildlife referrals',[
    'alive','trapped','injured','uncertain','missing','access',
  ],'561-625-5122','+15616255122','https://discover.pbc.gov/publicsafety/animalcare/Pages/Wildlife.aspx',{
    source:'https://myfwc.com/contact/fwc-office/regional-offices/',
    kinds:['snake','iguana','other','unknown'],
    hours:str('Mon–Fri, 8 am–5 pm Eastern','De lunes a viernes, de 8:00 a 17:00, hora del este'),
    note:str('Tell FWC what you saw. Ask for a local wildlife removal service or a wildlife rehabilitator if the animal is injured. Stay back and leave the animal where it is.',
      'Dile a FWC qué viste. Pide un servicio local de retirada de fauna o un centro de recuperación si el animal está herido. Mantén la distancia y deja al animal donde está.'),
  }),
  referral('dc-control','US-DC','DC Department of Energy & Environment',live,dcAnimal,{
    note:str('Use the District’s wildlife control guidance to find a qualified provider.','Consulta la orientación del Distrito para encontrar un servicio autorizado.'),
  }),
  direct('dc-city-wildlife','US-DC','City Wildlife',hurt,'202-882-1000','+12028821000','https://doee.dc.gov/service/wildlife-rehabilitation',{kinds:commonWildlife}),
  direct('nc-helpline','US-NC','N.C. Wildlife Resources Commission Wildlife Helpline',['alive','trapped','injured'],'866-318-2401','+18663182401','https://www.ncwildlife.gov/connect/have-wildlife-problem',{
    kinds:commonWildlife,hours:str('Mon–Fri, 8 am–5 pm, local time','De lunes a viernes, de 8:00 a 17:00, hora local'),
    note:str('The helpline can explain what to do and refer you to local help.','La línea te orienta y puede derivarte a un servicio local.'),
  }),
  referral('az-control','US-AZ','Arizona Game and Fish Department licensed wildlife services',live,'https://www.azgfd.com/wildlife-conservation/living-with-wildlife%20/wildlife-control-businesses/'),
  referral('ca-rehab','US-CA','California Department of Fish and Wildlife rehabilitation directory',hurt,'https://wildlife.ca.gov/Conservation/Laboratories/Wildlife-Health/Rehab/Faq',{kinds:commonWildlife}),

  directory('au-act','AU-ACT','Access Canberra pets and wildlife',act),
  direct('au-act-wildlife','AU-ACT','ACT Wildlife',hurt,'0432 300 033','+61432300033',act,{
    kinds:commonWildlife, hours:str('24 hours','24 horas'),
    source:'https://legislation.act.gov.au/DownloadFile/ni/2025-87/current/PDF/2025-87.PDF#page=4',
  }),
  referral('au-nsw-reptile','AU-NSW','NSW licensed reptile handlers',live,'https://www.environment.nsw.gov.au/licences-and-permits/wildlife-licences/catch-and-release-licence/reptile-catch-and-release-licences/list-licensed-reptile-handlers',{kinds:reptiles}),
  referral('au-nsw-rehab','AU-NSW','NSW licensed wildlife rehabilitation providers',hurt,'https://www.environment.nsw.gov.au/topics/animals-and-plants/native-animals/rehabilitating-native-animals/licensed-wildlife-rehabilitation-providers-in-nsw',{kinds:commonWildlife}),
  directory('au-nsw','AU-NSW','NSW Environment and Heritage','https://www.environment.nsw.gov.au/topics/animals-and-plants/native-animals/sick-or-injured-animals'),
  directory('au-nt','AU-NT','Northern Territory Parks and Wildlife','https://nt.gov.au/environment/animals/caring-for-wildlife/about-caring-for-wildlife'),
  direct('au-nt-snake','AU-NT','Northern Territory snake handlers',live,'1800 453 210','1800453210','https://nt.gov.au/environment/animals/report-a-snake',{kinds:['snake']}),
  referral('au-nt-darwin-injured','AU-NT/AU-NT:darwin','Wildcare NT, Greater Darwin',hurt,darwin,{kinds:commonWildlife}),
  directory('au-qld','AU-QLD','Queensland wildlife contacts',qld),
  direct('au-qld-croc','AU-QLD','Queensland crocodile reporting',['alive','trapped','injured','missing','access','uncertain'],'1300 130 372','1300130372',qld,{
    kinds:['gator'],note:str('If it may be a crocodile, choose option 1 to report the sighting.','Si puede ser un cocodrilo, elige la opción 1 para avisar del avistamiento.'),
  }),
  direct('au-qld-injured','AU-QLD','1300 ANIMAL, Queensland wildlife advice',hurt,'1300 264 625','1300264625',qld,{
    kinds:commonWildlife,hours:str(...animalsInDistress),
    note:str('Call for advice on injured wildlife. This service excludes crocodiles, cassowaries, and marine mammals.','Llama para pedir ayuda con fauna herida. Este servicio no atiende a cocodrilos, casuarios ni mamíferos marinos.'),
  }),
  referral('au-qld-removal','AU-QLD','Queensland licensed wildlife removal guidance',live,qld,{
    kinds:['snake','iguana','other','unknown'],
    note:str('Queensland directs homeowners to a licensed local wildlife removal specialist.','Queensland deriva a los hogares a un servicio local autorizado de retirada de fauna.'),
  }),
  referral('au-sa-reptile','AU-SA','South Australia licensed snake removal guidance',live,'https://www.environment.sa.gov.au/topics/animals-and-plants/living-with-wildlife/snakes',{kinds:['snake']}),
  directory('au-sa','AU-SA','South Australia Department for Environment and Water','https://www.environment.sa.gov.au/licences-and-permits/wildlife-permits/rescue'),
  referral('au-tas-snake','AU-TAS','Tasmania NRE snake catcher directory',live,tasSnake,{kinds:['snake']}),
  directory('au-tas','AU-TAS','Tasmania NRE Wildlife Management','https://nre.tas.gov.au/wildlife-management'),
  referral('au-vic-snakes','AU-VIC','Wildlife Victoria, licensed snake controllers',live,vicSnake,{kinds:['snake']}),
  referral('au-vic-injured','AU-VIC','Victoria injured wildlife finder',hurt,'https://www.wildlife.vic.gov.au/injured-native-wildlife/help-for-injured-wildlife',{kinds:commonWildlife}),
  directory('au-vic','AU-VIC','Victoria wildlife services','https://www.wildlife.vic.gov.au/'),
  direct('au-wa-snake','AU-WA','Western Australia Wildcare Helpline',[...live,...hurt],'(08) 9474 9055','+61894749055',waSnake,{
    kinds:['snake'],note:str('Wildcare can refer you to a licensed snake remover or wildlife carer.','Wildcare puede derivarte a un servicio autorizado de retirada de serpientes o a un centro de recuperación.'),
  }),
  directory('au-wa','AU-WA','Western Australia Department of Biodiversity, Conservation and Attractions','https://www.dbca.wa.gov.au/'),

  directory('es-local-government','ES','Directorio de entidades locales de España','https://administracion.gob.es/pagFront/espanaAdmon/directorioOrganigrama/entidadesLocales/entidadesLocales.htm?idioma=es',{
    note:str('Find your town hall in the directory and ask for the local wildlife or animal service.','Busca tu ayuntamiento en el directorio y pregunta por el servicio local de fauna o de animales.'),
  }),
  referral('es-rescue-network','ES','SEO/BirdLife, Centros de recuperación de fauna silvestre',hurt,spainNetwork),
  referral('es-and','ES-AN','Junta de Andalucía, Centros de Recuperación de Especies Amenazadas',hurt,andalucia),
  ...[
    ['ES-AL','Las Almohallas','670 944 592'],['ES-CA','Dunas de San Antón','670 946 198'],
    ['ES-CO','Los Villares','670 947 901'],['ES-GR','El Blanqueo','670 945 699'],
    ['ES-H','Marismas del Odiel','671 569 081'],['ES-J','Quiebrajano','670 946 263'],
    ['ES-MA','El Boticario','670 944 598'],['ES-SE','San Jerónimo','670 941 592'],
  ].map(([code,name,phone])=>direct('es-and-'+code.slice(3).toLowerCase(),'ES-AN/'+code,'Junta de Andalucía, CREA '+name,hurt,phone,'+34'+phone.replaceAll(' ',''),andalucia,{kinds:commonWildlife})),
  referral('es-ar','ES-AR','Gobierno de Aragón, Centro de Recuperación de Fauna Silvestre',hurt,'https://www.aragon.es/biodiversidad/centro-de-recuperacion-de-fauna-silvestre/que-hacer-si-te-encuentras-un-animal-herido'),
  referral('es-as','ES-AS','Principado de Asturias, Centro de Recuperación de la Fauna Silvestre',hurt,'https://www.asturias.es/documents/d/guest/agenda-comunicacion-2026#page=175'),
  referral('es-cb','ES-CB','SEO/BirdLife, Centros de recuperación en Cantabria',hurt,spainNetwork),
  directory('es-ce','ES-CE','Ciudad Autónoma de Ceuta, OBIMASA','https://www.ceuta.es/ceuta/124-educacion-cultura-y-mujer/educacion/actividades-guia/ceuta-y-el-medio-ambiente/1287-10-5-programa-de-actividades-de-o-b-i-m-a-s-a'),
  referral('es-cl','ES-CL','Junta de Castilla y León, Centros de Recuperación de Animales Silvestres',hurt,'https://patrimonionatural.org/paginas/cras/los-centros-de-recuperacion-y-recepcion-de-animales-silvestres'),
  referral('es-cm','ES-CM','Junta de Castilla-La Mancha, Red de Centros de Fauna',hurt,'https://www.castillalamancha.es/sites/default/files/documentos/pdf/20211021/plan_regional_de_centros_de_fauna.pdf'),
  referral('es-cn','ES-CN','Gobierno de Canarias, Cabildos y centros de recuperación',hurt,'https://www.gobiernodecanarias.org/medioambiente/descargas/Biodiversidad/documentos-interes/buenas-practicas/20240215-MANUAL-BUENAS-PRACTICAS-CICLISMO-EN-LA-NATURALEZA.pdf#page=44',{
    note:str('Contact your island’s cabildo or wildlife centre for local advice.','Consulta al cabildo de tu isla o al centro de recuperación de fauna para pedir orientación.'),
  }),
  referral('es-ct','ES-CT','Generalitat de Catalunya, Agents Rurals',hurt,'https://mediambient.gencat.cat/web/.content/home/dades-documentacio/publicacions/infografies/infografia-animals-salvatges-ferits.pdf'),
  referral('es-ex','ES-EX','Junta de Extremadura, Centros de recuperación de fauna',hurt,'https://www.juntaex.es/documents/77055/30546966/Guia%2BEquipamientos%2BAbril%2B2024.pdf/554925ca-c1df-a485-5b61-f795807a33b3?t=1721719991859#page=61'),
  referral('es-ga','ES-GA','Xunta de Galicia, Centros de recuperación de fauna silvestre',hurt,'https://medioambiente.xunta.gal/seccion-organizacion/c/Espazos_Naturais_Biodiversidade?content=Direccion_Xeral_Conservacion_Natureza%2FBiodiversidade%2Fseccion.html&std=Centros_recuperacion_fauna_silvestre.html'),
  referral('es-ib','ES-IB','Govern de les Illes Balears, COFIB',hurt,'https://www.caib.es/webgoib/es/w/consorcio-recuperacion-fauna-illes-balears'),
  referral('es-ml','ES-ML','Ciudad Autónoma de Melilla, Centro de Recuperación de Especies Amenazadas',hurt,'https://www.melilla.es/melillaportal/contenedor.jsp?codMenu=610&codMenuPN=602&contenido=46593&nivel=1400&seccion=s_fnot_d4_v1.jsp&tipo=8'),
  referral('es-mc','ES-MC','Región de Murcia, Comunicación de hallazgos',hurt,'https://murcianatural.carm.es/-/comunicaci%C3%B3n-de-hallazgos'),
  referral('es-md','ES-MD','Comunidad de Madrid, orientación sobre fauna silvestre',hurt,madrid),
  direct('es-md-injured','ES-MD','Centro de Recuperación de Animales Silvestres (CRAS)',hurt,'91 276 06 26','+34912760626',madrid,{
    kinds:commonWildlife,hours:str('9 am–6 pm daily, local time','Todos los días de 9:00 a 18:00, hora local'),
    note:str('Call the centre for advice on an injured wild animal. Stay clear of it.','Llama al centro para pedir ayuda con un animal silvestre herido. Mantén la distancia.'),
  }),
  referral('es-nc','ES-NC','Gobierno de Navarra, Centro de Recuperación de Fauna Silvestre Ilundáin',hurt,'https://www.navarra.es/es/web/crsf-ilundain/que-hago-si-encuentro-un-animal-herido'),
  referral('es-pv','ES-PV','Gobierno Vasco, Centros territoriales de acogida',hurt,'https://www.euskadi.eus/centros-de-acogida/web01-a2nekabe/es/'),
  referral('es-ri','ES-RI','Gobierno de La Rioja, Centro de Recuperación La Fombera',hurt,'https://www.larioja.org/medio-ambiente/es/biodiversidad/centro-recuperacion-fauna-silvestre-fombera'),
  referral('es-vc','ES-VC','Generalitat Valenciana, Centros de recuperación de fauna',hurt,valencia),
  direct('es-val-injured','ES-VC/ES-V','Granja El Saler, Generalitat Valenciana',hurt,'963 868 025','+34963868025',valencia,{
    kinds:commonWildlife,source:'https://sede.gva.es/es/detall-departament?id_dept=6193',
  }),

  directory('fr-ofb','FR','Office français de la biodiversité (OFB)',ofb,{
    note:str('Choose your region or department in the official directory. For a live animal on your property, you can also ask your mairie who can help.','Busca tu región o departamento en el directorio oficial. Si hay un animal vivo en tu propiedad, también puedes preguntar en el ayuntamiento quién puede ayudarte.'),
  }),
  ...wildlifeRegions.FR.map(([code,name])=>directory('fr-ofb-'+code.slice(3).toLowerCase(),code,'Office français de la biodiversité (OFB), '+name,ofb,{
    note:str('Find your regional or local office in the OFB directory. For a live animal on your property, you can also ask your mairie who can help.','Busca tu oficina regional o local en el directorio de OFB. Si hay un animal vivo en tu propiedad, también puedes preguntar en el ayuntamiento quién puede ayudarte.'),
  })),
  referral('fr-rescue-network','FR','Ligue pour la Protection des Oiseaux (LPO), Centres de soins',hurt,lpo),
  referral('fr-idf-injured','FR-IDF','LPO Île-de-France, Centres de soins',hurt,'https://www.lpo.fr/lpo-locales/lpo-ile-de-france/faune-sauvage-en-detresse/centres-de-soins-en-ile-de-france2'),
  referral('fr-paca-sos','FR-PAC','SOS Serpents en PACA, LPO local referral',live,lpoPaca,{kinds:['snake']}),
  direct('fr-paca-var-snake','FR-PAC/FR-83','SOS Serpents 83 / SOPTOM',live,'04 94 78 26 41','+33494782641','https://www.tortuesoptom.org/sos-serpents',{kinds:['snake'],source:lpoPaca}),
  direct('fr-paca-bdr-snake','FR-PAC/FR-13','LPO PACA, SOS Serpents',live,'06 18 20 46 80','+33618204680',lpoPaca,{kinds:['snake']}),
  direct('fr-aquitaine-gironde','FR-NAQ/FR-33','Centre de soins LPO Aquitaine',hurt,'05 56 91 33 81','+33556913381',lpoAquitaine,{kinds:['other']}),

  referral('gb-council','GB','GOV.UK, Local council wildlife guidance',['injured','dead'],'https://www.gov.uk/report-dead-animal'),
  referral('ca-ont-damage','CA-ON','Ontario, Local wildlife removal guidance',live,'https://www.ontario.ca/page/harass-capture-or-kill-wild-animal-damaging-private-property'),
  referral('ca-ont-injured','CA-ON','Ontario, Authorized wildlife custodians',hurt,'https://www.ontario.ca/page/how-help-sick-injured-or-orphaned-wild-animal'),
  referral('nz-doc','NZ','New Zealand wildlife guidance for native and non-native animals',['injured','dead'],'https://www.doc.govt.nz/sick-injured-and-dead-wildlife',{
    note:str('Use the DOC guidance for native wildlife. Ask your council who can help with other animals.','Consulta la guía de DOC para fauna autóctona. Pregunta en tu ayuntamiento quién puede atender a otros animales.'),
  }),
];
