// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Schematic choice art. Show visible symptoms and status, without depicting
// chemical combinations, exact settings, or instructions to open equipment.
export function drawObservation(p, kind, waterTint) {
  const {box,dot,oval,line,poly,wave,text,arrow,mark,drop,leaf}=p;
  const ink='#22505c', teal='#087e85', blue='#57b8ca', aqua='#a3e9ed';
  const white='#fcfffe', amber='#ad5836', sand='#ebd8ba', green='#6e9d51';
  const alert=(x,y)=>{
    poly([[x,y-18],[x+20,y+16],[x-20,y+16]],'#fae1b6',amber);
    line([[x,y-7],[x,y+4]],amber,3);
    dot(x,y+10,1.8,amber);
  };
  const pool=(water=aqua)=>{
    box(18,20,124,72,12,sand,ink);
    box(23,25,114,62,8,water,teal);
    wave(34,45,40,white);
    wave(81,70,42,white);
  };
  const bottle=(x,y,color)=>{
    box(x+7,y-11,18,12,3,white,ink);
    box(x,y,32,48,7,color,ink);
    box(x+5,y+15,22,16,3,white,ink);
    line([[x+10,y+21],[x+22,y+21]],ink,1.5);
  };
  const chamber=(x,y)=>{
    box(x,y+10,53,23,5,'#78bac1',ink);
    box(x+39,y+3,37,38,8,'#c5e7e7',ink);
    box(x+36,y-2,43,8,3,white,ink);
    line([[x+42,y+26],[x+71,y+26]],teal,2);
    for(const [dx,dy,r] of [[46,14,3],[56,20,3.5],[67,11,2.8]])dot(x+dx,y+dy,r,white,blue);
  };
  switch(kind) {
    case 'surfaceAboveBelow':
      box(20,18,120,76,10,sand,ink);
      box(21,51,118,42,7,aqua);
      line([[21,51],[139,51]],teal,3);
      for(const [x,y] of [[43,34],[54,31],[87,66],[100,72]])dot(x,y,4,amber);
      wave(105,83,24,white);
      return true;
    case 'depthClear':
    case 'depthHidden': {
      const clear=kind==='depthClear';
      const wall=[[18,27],[18,63],[54,63],[112,90],[141,90],[141,27]];
      poly(wall,clear?'#9ce5e9':'#a9c4c8',ink);
      line([[18,27],[141,27]],teal,3);
      if(clear){
        line([[115,84],[133,84]],ink,3);
        for(let i=0;i<4;i++)line([[117+i*4,81],[117+i*4,86]],ink,1.5);
        line([[48,18],[111,76]],white,2);
      }else{
        for(const [x,y,w] of [[25,46,68],[58,58,70],[82,71,52],[109,81,27]])wave(x,y,w,'#dce9e7',3);
      }
      return true;
    }
    case 'spill':
    case 'fuel':
      pool();bottle(29,22,kind==='fuel'?'#9a6260':'#e7ab80');
      oval(99,61,29,11,kind==='fuel'?'#62698b':'#b4ac73');
      alert(117,37);return true;
    case 'contaminatedWater':
      pool('#b1c4b7');
      arrow(22,24,56,52,amber);
      bottle(70,34,'#e7ab80');
      for(const [x,y] of [[40,67],[52,70],[63,74]])oval(x,y,5,3,'#815838');
      alert(125,30);return true;
    case 'fumes':
      bottle(38,52,'#c6a284');alert(110,61);
      for(let i=0;i<2;i++)wave(38+i*15,31-i*7,27,amber,6);
      return true;
    case 'electrical':
      box(33,29,71,47,7,white,ink);box(41,36,33,32,4,'#b8d8da',ink);
      poly([[61,39],[49,54],[58,53],[53,64],[69,48],[60,49]],amber);
      alert(114,68);return true;
    case 'drainDamage':
      pool();oval(80,60,36,22,white,ink);
      for(let i=0;i<6;i++)line([[57+i*8,50],[57+i*8,70]],ink,3);
      poly([[86,50],[112,45],[116,65],[98,73],[92,63]],aqua);
      line([[88,47],[95,58],[90,65],[98,74]],amber,3);
      return true;
    case 'unsafeAccess':
      box(19,78,126,14,4,sand);
      for(let i=0;i<3;i++)box(25+i*20,36,5,47,2,white,ink);
      line([[27,47],[67,47]],teal,2.5);line([[27,67],[67,67]],teal,2.5);
      poly([[67,35],[112,43],[112,83],[67,73]],'#b8dcda',ink);
      for(let i=0;i<3;i++)line([[76+i*11,39+i*2],[76+i*11,74+i*2]],teal,2);
      box(132,34,6,50,2,white,ink);alert(121,25);return true;
    case 'jetStopped':
      pool();box(25,29,25,54,4,'#77b4bf');dot(43,55,11,white,ink);
      dot(43,55,5,ink);line([[67,55],[103,55]],'#d0ecee',2);
      alert(111,55);return true;
    case 'pumpAir':
    case 'jetPumpAir':
      chamber(kind==='jetPumpAir'?70:40,44);
      if(kind==='jetPumpAir'){
        dot(25,58,9,white,ink);dot(26,58,4,ink);
        for(let i=0;i<4;i++)dot(41+i*5,62-i*4,2.5,white,blue);
      }
      return true;
    case 'tinted':
    case 'lightTint':
    case 'tintBoth':
    case 'rustRefill':
      pool(waterTint??(kind==='rustRefill'?'#c4ac89':'#a7c4cf'));
      if(kind==='lightTint'){
        dot(51,34,11,'#f4d990',amber);
        for(const [x,y] of [[36,24],[36,44],[66,24],[66,44]])line([[51,34],[x,y]],'#e0b95f',2);
        poly([[69,28],[111,28],[78,82],[49,82]],waterTint?'#f1f8dd':'#cee8d4',waterTint?'#a3b889':undefined);
      }
      if(kind==='tintBoth'){
        arrow(18,54,42,54);arrow(142,54,118,54);
      }
      if(kind==='rustRefill'){
        if(waterTint)oval(70,61,16,5,'#b9966f');
        line([[40,17],[40,39],[64,39]],ink,5);drop(65,49,.7,'#ba7551');
      }
      return true;
    case 'paleDust':
    case 'brushCloud':
    case 'suspendedParticles':
    case 'bothParticles': {
      const paleDust=kind==='paleDust';
      pool(waterTint??(paleDust?'#a9dce4':aqua));
      const particleColor=paleDust?white:waterTint?'#53773b':green;
      const particleRim=paleDust&&waterTint?'#69866b':undefined;
      for(let i=0;i<23;i++)dot(32+(i*19)%98,paleDust?66+(i*11)%13:35+(i*13)%45,1.2+i%3/2,particleColor,particleRim,1);
      if(kind==='brushCloud'){
        line([[42,25],[76,63]],ink,5);box(67,58,33,9,4,sand,ink);
        for(let i=0;i<5;i++)line([[70+i*6,67],[70+i*6,72]],ink,1.5);
      }
      if(kind==='bothParticles')for(let i=0;i<12;i++)dot(41+i*7,76+i%3*3,2,amber);
      return true;
    }
    case 'productPair':
    case 'bottleCloud':
    case 'doseMatch':
    case 'doseExtra':
      if(kind==='productPair'){bottle(35,36,'#80c8c4');bottle(94,36,'#e7ab80');return true;}
      if(kind==='bottleCloud'){
        pool();bottle(32,34,'#a2d1ca');oval(93,59,24,12,'#e6f1ef');oval(104,57,12,9,white);return true;
      }
      box(29,26,38,57,5,white,ink);
      for(let i=0;i<4;i++)line([[37,37+i*10],[58,37+i*10]],teal,2);
      poly([[86,38],[126,38],[121,86],[91,86]],white,ink);
      const high=kind==='doseExtra';
      poly([[88,high?48:61],[123,high?48:61],[120,84],[92,84]],high?'#eac089':'#8ed0cb');
      line([[89,61],[123,61]],ink,2);
      if(high)alert(124,33);else mark(126,37);
      return true;
    case 'flood':
    case 'floodPump':
    case 'runoff':
    case 'yardRunoff':
    case 'rainDebris':
    case 'muddyWater':
    case 'solidWaste': {
      const dirty=['flood','floodPump','runoff','muddyWater'].includes(kind);
      pool(dirty?'#bcaa89':aqua);
      if(kind==='floodPump'){chamber(33,38);wave(35,81,94,white);return true;}
      if(['flood','runoff','yardRunoff'].includes(kind)){
        for(let i=0;i<3;i++)arrow(26+i*16,21,58+i*17,51,dirty?amber:teal);
        if(kind==='yardRunoff')leaf(81,45,.5,green);
      }
      if(kind==='rainDebris'){
        for(let i=0;i<6;i++)drop(37+i*15,35+(i%3)*7,.48);
        leaf(72,70,.75);leaf(109,53,.2,green);
      }
      if(kind==='solidWaste')for(let i=0;i<4;i++)oval(62+i*8,60+i%2*5,8,5,'#815838',undefined,.4);
      return true;
    }
    case 'darkSpots':
    case 'surfaceCrack':
    case 'slipperyDeck':
    case 'coverPuddle':
    case 'deck':
    case 'deckLight':
    case 'raisedPool':
    case 'poolIndoor': {
      pool();
      if(kind==='surfaceCrack')line([[47,37],[62,54],[57,62],[74,73],[70,88]],amber,3.5);
      if(kind==='darkSpots')for(let i=0;i<7;i++)dot(30+i*10,40+(i*7)%39,2+i%4,'#3e4147');
      if(kind==='coverPuddle'){
        box(24,26,112,60,4,'#a8bbad',ink);oval(80,55,31,13,blue,ink);wave(55,55,46,white);
      }
      if(['slipperyDeck','deck','deckLight'].includes(kind)){
        box(19,21,122,32,5,sand,ink);
        for(let i=0;i<4;i++)line([[41+i*24,23],[41+i*24,51]],'#b29776',1.6);
        if(kind==='slipperyDeck'){oval(80,40,28,8,blue);alert(115,46);}
        if(kind==='deckLight'){dot(81,39,9,'#fae1a1',ink);line([[81,24],[81,17]],amber,2.4);}
      }
      if(kind==='raisedPool'){oval(80,45,55,19,aqua,ink);box(25,46,110,35,9,'#b9d6d9',ink);oval(80,43,55,17,aqua,ink);}
      if(kind==='poolIndoor'){line([[26,34],[26,24],[81,11],[135,24],[135,34]],ink,3);}
      return true;
    }
    case 'controlScreen':
      box(33,26,94,57,9,'#97c6c8',ink);box(40,34,80,32,4,'#bed9d9',ink);
      for(let i=0;i<3;i++)dot(60+i*20,74,3,teal);
      return true;
    case 'thermometer':
      box(69,18,22,64,8,white,ink);
      dot(80,83,14,white,ink);
      box(77,45,6,38,2,'#db8278');dot(80,84,7,'#db8278');
      for(let i=0;i<5;i++)line([[93,29+i*8],[101,29+i*8]],ink,1.6);
      return true;
    case 'chlorinePair':
      for(const [x,y,label,color] of [[57,38,'FC','#f0acc0'],[102,30,'TC','#db87a3']]){
        box(x-14,23,28,63,6,white,ink);
        box(x-11,y,22,82-y,3,color);text(label,x,96,ink,13);
      }
      return true;
    case 'copper': case 'iron': case 'manganese':
    case 'copperIron': case 'copperManganese': case 'ironManganese': case 'copperIronManganese': {
      const metals=[['copper','Cu','#a7d8d0'],['iron','Fe','#e8af89'],['manganese','Mn','#cebada']]
        .filter(([name])=>kind.toLowerCase().includes(name));
      metals.forEach(([,symbol,color],i)=>{
        const x=80+(i-(metals.length-1)/2)*39;
        box(x-17,32,34,44,6,color,ink);text(symbol,x,55,ink,19);
      });
      return true;
    }
    case 'wasteTanker':
      box(19,43,83,31,14,'#b1d0d4',ink);box(103,48,30,27,4,white,ink);
      box(23,70,112,9,3,teal);dot(40,79,8,white,ink);dot(113,79,8,white,ink);
      drop(62,58,.65);return true;
    case 'floridaMap': case 'usaMap': case 'spainMap': case 'globe':
      if(kind==='globe'){
        dot(80,56,30,'#c8ebe8',ink);oval(80,56,13,30,undefined,teal);
        line([[50,56],[110,56]],teal,2);return true;
      }
      poly({
        floridaMap:[[30,31],[70,32],[75,41],[95,37],[108,51],[125,73],[119,90],[105,83],[97,61],[84,51],[71,46],[30,41]],
        usaMap:[[26,28],[51,31],[84,35],[111,35],[131,23],[138,42],[119,60],[115,76],[110,78],[103,69],[88,73],[76,83],[66,70],[49,63],[36,65],[24,45]],
        spainMap:[[32,39],[63,32],[94,33],[122,43],[133,54],[112,60],[102,72],[84,74],[64,85],[45,75],[35,60]],
      }[kind],'#a1d4d1',ink);
      return true;
    case 'paw': case 'alligator': case 'iguana': case 'snake':
    case 'raccoon': case 'farmAnimal': case 'bat': case 'smallAnimals': case 'animalStill': {
      const body=kind==='animalStill'?'#a5a7a1':green;
      if(kind==='paw'){
        oval(80,67,23,16,'#bbc9b7',ink);
        for(let i=0;i<4;i++)oval(54+i*17,47-(i===1||i===2?9:0),6,9,'#bbc9b7',ink);
      } else if(kind==='snake'){
        wave(30,57,98,green,29);wave(30,59,98,green,26);oval(124,55,12,6,green,ink);dot(128,53,1.8,ink);
      } else if(kind==='bat'){
        poly([[23,34],[54,41],[68,55],[76,35],[80,45],[84,35],[92,55],[105,41],[137,34],[124,51],[120,69],[107,62],[96,81],[86,76],[80,91],[74,76],[64,81],[53,62],[40,69],[36,51]],'#9299b3',ink);
      } else if(kind==='raccoon'){
        oval(80,58,31,23,'#b5bebd',ink);dot(57,39,8,'#b5bebd',ink);dot(103,39,8,'#b5bebd',ink);
        oval(70,56,10,7,ink);oval(90,56,10,7,ink);dot(70,55,2,white);dot(90,55,2,white);dot(80,67,4,ink);
      } else if(kind==='farmAnimal'){
        oval(73,55,30,17,'#e2d2ba',ink);
        for(let i=0;i<4;i++)line([[54+i*12,63],[54+i*12,81]],ink,3);
        oval(105,45,16,13,'#e2d2ba',ink);dot(110,43,2,ink);
      } else if(kind==='smallAnimals'){
        oval(64,59,19,15,'#a7b8be',ink);poly([[79,53],[94,56],[79,62]],sand,ink);
        oval(62,62,10,7,blue);dot(73,52,2,ink);oval(108,69,14,8,'#b7c2bb',ink);dot(118,61,4,'#b7c2bb',ink);
      } else {
        oval(77,60,28,12,body,ink);
        poly([[51,56],[24,45],[32,56],[55,65]],body,ink);
        const longSnout=kind==='alligator';
        oval(longSnout?109:102,55,longSnout?24:11,7,body,ink);
        dot(100,53,1.9,ink);
        for(let i=0;i<3;i++)line([[59+i*13,65],[54+i*15,75]],ink,2.5);
        if(kind==='iguana')for(let i=0;i<6;i++)poly([[57+i*6,52],[61+i*6,43],[64+i*6,52]],green,ink);
        if(kind==='animalStill')line([[48,80],[125,80]],'#acc3be',2);
      }
      return true;
    }
    case 'filmAndJets':
      pool();line([[32,33],[114,33],[130,43]],'#ac9b76',5);
      dot(125,64,6,white,ink);
      for(let i=0;i<7;i++)dot(115-i*7,62-(i%3)*5,2+i%2,white,blue);
      return true;
    default:
      return false;
  }
}

export function drawObservationStatus(p, status) {
  const {dot,line,text,mark}=p;
  if(status==='check'){mark(134,24);return;}
  const danger=['alert','cross','off'].includes(status);
  const ink=danger?'#9b492e':'#22505c';
  dot(134,24,12,danger?'#fae4d3':'#fcfffe',ink);
  if(status==='wait'){
    line([[134,18],[134,24],[140,27]],ink,2.5);
    return;
  }
  const symbols={alert:'!',cross:'×',off:'⏻',up:'↑',down:'↓',expand:'↗',small:'↘',equal:'=',repeat:'↻',new:'+',back:'←','?':'?'};
  text(symbols[status],134,24,ink,17);
}
