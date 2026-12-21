// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {drawWildlife} from './wildlife-diagrams.js';
import {drawObservation,drawObservationStatus} from './observation-diagrams.js';

// The drawings are schematic. They illustrate what to observe without
// depicting exact product settings, dosages, or equipment repair steps.
const ink = '#22505c';
const teal = '#087e85';
const blue = '#57b8ca';
const aqua = '#a3e9ed';
const white = '#fcfffe';
const amber = '#bb6939';
const sand = '#ebd8ba';
const green = '#6e9d51';
const purple = '#8d72ae';

function painter(ctx) {
  const fill = (color) => {if(color){ctx.fillStyle=color;ctx.fill();}};
  const stroke = (color,width) => {if(color){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}};
  function box(x,y,w,h,r,color,border) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);fill(color);stroke(border,2);
  }
  function dot(x,y,r,color,border,borderWidth=1.9) {
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);fill(color);stroke(border,borderWidth);
  }
  function oval(x,y,rx,ry,color,border,angle=0) {
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);fill(color);stroke(border,1.8);
  }
  function line(points,color=ink,width=2) {
    ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);stroke(color,width);
  }
  function poly(points,color,border) {
    ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.closePath();fill(color);stroke(border,2);
  }
  function wave(x,y,width,color=teal,amp=3) {
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.bezierCurveTo(x+width*.18,y-amp,x+width*.32,y-amp,x+width*.5,y);
    ctx.bezierCurveTo(x+width*.68,y+amp,x+width*.82,y+amp,x+width,y);
    stroke(color,2.2);
  }
  function text(value,x,y,color=ink,size=14) {
    ctx.fillStyle=color;ctx.font='700 '+size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value,x,y);
  }
  function arrow(x1,y1,x2,y2,color=teal) {
    const a=Math.atan2(y2-y1,x2-x1);
    line([[x1,y1],[x2,y2]],color,2.5);
    line([[x2-8*Math.cos(a-.55),y2-8*Math.sin(a-.55)],[x2,y2],[x2-8*Math.cos(a+.55),y2-8*Math.sin(a+.55)]],color,2.5);
  }
  function mark(x,y,color=teal) {
    dot(x,y,10,white,color);line([[x-4,y],[x-1,y+3],[x+5,y-4]],color,2.2);
  }
  function drop(x,y,scale=1,color=blue) {
    ctx.beginPath();ctx.moveTo(x,y-10*scale);
    ctx.bezierCurveTo(x-5*scale,y-4*scale,x-8*scale,y,x-7*scale,y+4*scale);
    ctx.bezierCurveTo(x-6*scale,y+11*scale,x+6*scale,y+11*scale,x+7*scale,y+4*scale);
    ctx.bezierCurveTo(x+8*scale,y,x+5*scale,y-4*scale,x,y-10*scale);
    ctx.closePath();fill(color);stroke(teal,1.6);
  }
  function leaf(x,y,angle=0,color=amber) {
    oval(x,y,8,4,color,undefined,angle);
    line([[x-7*Math.cos(angle),y-7*Math.sin(angle)],[x+7*Math.cos(angle),y+7*Math.sin(angle)]],ink,1);
  }

  return {box,dot,oval,line,poly,wave,text,arrow,mark,drop,leaf};
}

function drawSolarPoolHeating({box,dot,line,poly,wave,arrow}) {
  const collector='#31545f', rib='#a5c5c9', supply='#087e85', returning='#b26935';
  dot(18,15,6,'#f6d991',amber,1.8);
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4, dx=Math.cos(angle), dy=Math.sin(angle);
    line([[18+dx*8,15+dy*8],[18+dx*11,15+dy*11]],amber,1.6);
  }

  box(31,49,90,32,2,'#f2e6d3',ink);
  box(67,58,24,23,3,'#f9f3e8','#a58d72');
  poly([[41,22],[105,22],[128,54],[23,54]],sand,ink);
  // Long, parallel tubes distinguish a pool-water collector from a solar electric panel.
  for(let panel=0;panel<3;panel++){
    const top=43+panel*20, bottom=33+panel*29;
    poly([[top,28],[top+17,28],[bottom+26,48],[bottom,48]],collector,ink);
    for(let tube=1;tube<=4;tube++){
      line([[top+tube*3.4,30],[bottom+tube*5.2,46]],rib,1.45);
    }
  }
  line([[42,28],[102,28]],ink,3);
  line([[32,48],[117,48]],ink,3);

  box(34,79,117,23,8,'#fff4de',ink);
  box(39,82,107,16,5,'#a3e9ed',teal);
  wave(61,90,67,white,2);

  line([[117,48],[135,48],[135,84],[142,84]],supply,3.6);
  arrow(135,73,135,56,supply);
  line([[42,28],[16,28],[16,90],[47,90]],returning,3.6);
  arrow(25,90,48,90,returning);
}

function draw(p,kind,waterTint) {
  const {box,dot,oval,line,poly,wave,text,arrow,mark,drop,leaf}=p;
  if(['safetyGate','safetyFence','safetyCover','safetyCoverAuto','safetyCoverManual','safetyCoverSolar','safetyCoverOther','safetyEntry','safetyAlarm'].includes(kind)){
    if(kind==='safetyAlarm'){
      box(27,26,70,73,6,white,ink);box(81,38,16,24,3,'#e1c59b',ink);box(101,38,12,24,3,'#e1c59b',ink);dot(52,51,13,'#d8efeb',teal);line([[48,47],[56,55],[48,55],[56,47]],teal,2);line([[117,45],[124,40]],amber,2);line([[119,53],[128,53]],amber,2);line([[117,62],[124,67]],amber,2);return;
    }
    if(kind==='safetyGate'||kind==='safetyFence'){
      box(14,90,132,10,3,sand);for(let i=0;i<7;i++)box(21+i*19,30,5,66,2,white,ink);
      line([[20,46],[141,46]],teal,3);line([[20,77],[141,77]],teal,3);
      if(kind==='safetyGate'){box(52,35,58,53,2,'#d2e8e5',ink);for(let i=0;i<4;i++)line([[62+i*12,40],[62+i*12,82]],teal,2);dot(105,55,5,amber,ink);}return;
    }
    if(kind==='safetyEntry'){
      box(19,71,121,28,4,aqua,ink);line([[20,71],[141,71]],sand,8);line([[47,96],[47,35],[53,25],[64,25],[71,34],[71,86]],ink,5);line([[49,49],[68,49]],white,4);line([[49,64],[68,64]],white,4);line([[49,80],[68,80]],white,4);box(99,57,27,15,4,sand,ink);return;
    }
    box(17,30,126,67,7,sand,ink);box(24,38,112,51,5,aqua,teal);
    if(kind==='safetyCoverSolar'){
      poly([[33,49],[115,49],[126,80],[37,80]],'#9ed6e4',ink);for(let i=0;i<18;i++)dot(39+i*13%77,56+i*11%18,2.2,white,teal);return;
    }
    poly([[27,41],[129,41],[133,85],[29,85]],kind==='safetyCoverOther'?'#c7cbc1':'#93b8b8',ink);
    if(kind==='safetyCoverManual')for(let i=0;i<3;i++){line([[39+i*39,41],[39+i*39,31]],ink,3);line([[41+i*39,85],[41+i*39,96]],ink,3);}
    if(kind==='safetyCoverOther')line([[34,60],[69,65],[97,52],[123,67]],'#6d8c94',3);
    if(['safetyCover','safetyCoverAuto'].includes(kind)){box(132,42,15,41,4,white,ink);dot(139,59,3,teal);}
    if(kind==='safetyCover')line([[72,46],[79,58],[69,70],[82,81]],amber,3);return;
  }
  if(['surfaceMarks','surfacePeel','surfaceTileClean','surfaceTile','surfaceRail','surfaceLid','surfaceDrain','surfacePlaster','surfacePebble','surfaceFiberglass','surfaceVinyl'].includes(kind)){
    if(kind==='surfaceRail'){
      box(19,76,122,23,5,sand,ink);box(28,90,102,15,4,aqua);line([[49,87],[49,35],[54,23],[66,20],[78,24],[81,34],[81,89]],ink,7);line([[52,83],[52,35],[56,26],[65,23],[75,27],[78,35],[78,85]],white,2);return;
    }
    if(kind==='surfaceLid'||kind==='surfaceDrain'){
      box(22,30,116,66,7,kind==='surfaceLid'?sand:aqua,ink);box(45,43,70,38,7,white,ink);
      if(kind==='surfaceDrain')for(let i=0;i<6;i++)line([[53+i*11,51],[53+i*11,73]],teal,3);
      else{box(66,56,27,10,4,'#dbe4e0',ink);line([[92,46],[84,59],[93,68],[86,79]],amber,3);}return;
    }
    box(20,24,120,76,8,'#d4e9e8',ink);line([[23,43],[137,43]],blue,3);
    if(kind==='surfaceTile'||kind==='surfaceTileClean'){
      for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(28+i*27,52+j*20,24,17,2,kind==='surfaceTile'&&i===2&&j===0?'#b2b4aa':white,teal);
      if(kind==='surfaceTile')line([[89,53],[96,60],[90,67]],amber,3);
    }else if(kind==='surfaceMarks'){
      oval(57,70,20,12,'#b67b54');for(let i=0;i<7;i++)dot(95+i*3,65+i%3*7,4,white,teal);
    }else if(kind==='surfacePeel'){
      poly([[47,53],[80,48],[106,61],[98,85],[68,91],[44,76]],'#e5d5b6',ink);poly([[80,48],[106,61],[89,69]],white,teal);line([[57,56],[66,65],[59,74],[70,85]],amber,2);
    }else if(kind==='surfacePebble'){
      for(let i=0;i<30;i++)dot(30+i*17%100,53+i*19%36,2+i%2,['#a6a79b',sand,white][i%3]);
    }else if(kind==='surfaceVinyl'){
      for(let i=0;i<4;i++)wave(31,58+i*9,98,'#6faab7',2);line([[35,54],[35,92]],teal,2);
    }else if(kind==='surfaceFiberglass'){
      oval(78,69,39,17,'#8acbd4');line([[52,65],[96,65]],white,3);
    }else{for(let i=0;i<32;i++)dot(29+i*13%100,51+i*17%40,.9,'#93a9a7');}return;
  }
  if(['controlSchedule','controlConnection','controlMode','poolLighting'].includes(kind)){
    if(kind==='controlSchedule'){
      box(32,23,96,70,9,white,ink);box(40,31,80,19,4,'#d3ecec',teal);
      dot(64,68,18,white,ink);line([[64,56],[64,68],[74,73]],teal,2.5);
      for(let i=0;i<3;i++)line([[92,60+i*10],[115,60+i*10]],i===1?amber:teal,3);return;
    }
    if(kind==='controlConnection'){
      box(17,26,37,67,7,white,ink);box(105,38,42,39,7,'#d2e7e6',ink);
      box(112,45,28,13,3,white,teal);dot(126,67,4,teal);
      line([[60,59],[73,59]],blue,2);line([[89,59],[99,59]],blue,2);text('?',81,64,teal,22);return;
    }
    if(kind==='controlMode'){
      box(24,26,111,66,9,white,ink);box(34,35,91,15,4,'#cceaea',teal);
      for(let i=0;i<3;i++){line([[37,61+i*10],[86,61+i*10]],teal,2);box(101,56+i*10,19,7,4,i===1?amber:'#b7dcdd');}return;
    }
    box(18,36,124,60,8,'#d7eff0',teal);wave(26,48,108,blue,3);
    dot(40,71,11,white,ink);poly([[53,61],[118,54],[118,88],[53,80]],'#b8e0dc');
    for(let i=0;i<3;i++)line([[57,68+i*5],[108,61+i*10]],'#6eafb6',1.5);return;
  }
  if(['heatPumpType','gasHeaterType','solarHeatType','heaterPause','heaterCompare','heaterAlert','poolSpaHeat'].includes(kind)){
    if(kind==='solarHeatType')return drawSolarPoolHeating(p);
    if(kind==='poolSpaHeat'){
      box(17,48,89,47,9,aqua,teal);box(107,28,37,28,7,'#f2cfad',ink);
      wave(28,68,65,white,3);wave(114,40,22,white,2);line([[100,67],[128,67],[128,56]],ink,3);
      text('?',77,33,amber,22);return;
    }
    if(kind==='heaterCompare'){
      box(19,28,72,43,7,white,ink);text('SET',37,40,teal,9);text('ACT',70,40,teal,9);
      line([[29,55],[45,55]],amber,3);line([[62,55],[79,55]],blue,3);
      box(112,23,13,58,6,white,ink);dot(118,83,12,'#e6b58d',ink);line([[118,70],[118,39]],amber,4);wave(18,91,77,blue,3);return;
    }
    box(37,34,87,59,9,'#d2e7e6',ink);box(46,40,25,14,3,white,teal);
    if(kind==='gasHeaterType'){
      box(95,16,16,20,2,'#97aeb4',ink);
      for(let i=0;i<4;i++)line([[50,65+i*5],[107,65+i*5]],teal,2);
      poly([[78,58],[70,72],[79,80],[88,72]],'#e4af7a',amber);
    }else{
      dot(94,65,20,white,ink);dot(94,65,5,teal);
      for(let i=0;i<4;i++){const a=i*Math.PI/2;oval(94+9*Math.cos(a),65+9*Math.sin(a),8,4,blue,undefined,a);}
    }
    if(kind==='heaterPause'){box(14,12,30,30,6,white,ink);line([[24,20],[24,34]],amber,4);line([[34,20],[34,34]],amber,4);}
    if(kind==='heaterAlert'){poly([[126,23],[145,57],[108,57]],'#fae2ad',amber);text('!',127,46,amber,22);}
    return;
  }
  if(['cleanerRobot','cleanerCordless','cleanerSuction','cleanerPressure','cleanerStuck','cleanerCoverage','cleanerTangle','cleanerBag'].includes(kind)){
    box(17,32,126,67,9,'#d5f0f1',ink);wave(23,43,114,blue,2);
    if(kind==='cleanerCoverage'){
      line([[33,57],[57,57],[57,68],[34,68],[34,82],[67,82]],teal,4);
      box(96,56,29,29,6,'#eedcba',amber);line([[102,64],[119,78]],amber,2);line([[102,78],[119,64]],amber,2);
    }
    if(kind==='cleanerStuck'){
      box(102,47,37,39,3,sand,ink);line([[102,59],[138,59]],white,2);line([[102,72],[138,72]],white,2);
    }
    if(kind==='cleanerTangle'){
      line([[28,21],[46,24],[65,49],[91,42],[94,24],[72,24],[70,45],[91,61]],teal,3.5);
    }
    const x=kind==='cleanerStuck'?72:65;
    if(kind==='cleanerSuction'){
      oval(x,79,30,9,white,ink);box(x-10,59,20,16,5,'#69bcc6',ink);
      line([[x,59],[x-7,42],[32,39],[27,20]],teal,7);line([[x,59],[x-7,42],[32,39],[27,20]],'#b6dfe1',3);
    }else{
      box(x-26,65,52,22,7,white,ink);dot(x-18,86,7,teal,ink);dot(x+18,86,7,teal,ink);
      box(x-13,57,26,11,4,blue,ink);
      if(['cleanerPressure','cleanerBag'].includes(kind)){
        poly([[x-16,58],[x-19,33],[x+19,33],[x+15,58]],'#cae5c5',ink);
        for(let i=0;i<4;i++)line([[x-13+i*8,37],[x-10+i*6,54]],'#7eae84',1.2);
        line([[x+26,70],[115,66],[126,47],[142,47]],teal,5);arrow(136,47,120,56,blue);
        if(kind==='cleanerBag')for(let i=0;i<5;i++)dot(x-10+i*5,46+i%2*5,2.6,amber);
      }else if(kind==='cleanerRobot'){
        box(119,9,25,20,4,white,ink);line([[144,18],[153,18],[153,9]],ink,2);
        line([[119,23],[100,32],[99,49],[x+18,58]],teal,2.5);
      }else if(kind==='cleanerCordless'){
        box(x-10,39,20,12,2,white,ink);box(x+10,43,3,5,1,teal);box(x-7,42,10,6,1,teal);
      }
    }
    return;
  }
  if(kind==='refill'){
    box(18,42,123,52,8,'#edf2e8',ink);box(20,61,119,31,5,aqua);
    line([[27,21],[27,43],[63,43],[63,54]],ink,7);
    drop(63,66,.65,blue);wave(39,77,59,white);arrow(123,81,123,51,teal);
    line([[78,51],[132,51]],amber,1.7);return;
  }
  if(kind==='spaLevel'){
    box(15,25,61,51,7,'#edf2e8',ink);box(17,53,57,21,3,aqua);
    box(84,51,62,42,6,'#edf2e8',ink);box(86,69,58,22,3,aqua);
    line([[19,37],[72,37]],amber,2);arrow(45,38,45,51,amber);
    line([[58,76],[58,94],[112,94],[112,81]],teal,2.5);arrow(112,90,112,79);
    wave(25,63,38,white,2);wave(96,80,39,white,2);return;
  }
  if(kind==='entryUnsure'){
    box(0,0,160,108,0,teal);
    box(12,14,136,80,19,'#34c8c3');
    box(18,20,124,68,15,aqua);
    wave(23,36,29,white,3);
    wave(106,70,31,white,3);
    dot(80,54,37,'#07525f');
    text('?',80,55,white,65);
    return;
  }
  if(['surfaceFoam','surfaceBubbles','surfaceFilm','surfaceDebris','surfaceUnknown'].includes(kind)){
    box(16,18,128,76,15,sand);box(22,23,116,66,12,aqua,teal);wave(40,57,75,white);
    if(kind==='surfaceFoam')for(let i=0;i<17;i++)dot(56+(i%8)*9,34+Math.floor(i/8)*9,5,white,blue);
    if(kind==='surfaceBubbles'){dot(125,65,5,white,teal);for(let i=0;i<7;i++)dot(119-i*6,62-(i%3)*4,1.8,white,blue);}
    if(kind==='surfaceFilm')line([[29,31],[112,31],[130,39]],'#baaf82',5);
    if(kind==='surfaceDebris'){for(const [x,y]of [[48,38],[81,67],[112,40]])oval(x,y,6,3,green,undefined,.4);dot(62,61,2,ink);line([[58,59],[65,63]],ink,1);}
    if(kind==='surfaceUnknown'){oval(79,52,26,14,'#b8c4bd');text('?',79,53,ink,25);}
    return;
  }
  if(['growthPink','growthWhite','growthPollen'].includes(kind)){
    box(16,18,128,76,15,sand);box(22,23,116,66,12,waterTint??aqua,teal);
    line([[28,30],[28,81],[131,81]],white,4);wave(58,61,50,white);
    if(kind==='growthPink'){oval(33,49,8,18,waterTint?'#b76e85':'#d28b9c');oval(41,42,6,10,waterTint?'#93465f':'#bd7187');}
    if(kind==='growthWhite'){poly([[65,41],[78,38],[83,47],[75,56],[64,52]],white,'#8ba9b0');poly([[96,64],[109,59],[118,66],[109,74],[98,71]],white,'#8ba9b0');line([[89,33],[93,41],[88,47]],white,3);}
    if(kind==='growthPollen')for(let i=0;i<24;i++)dot(47+i*3.4,32+(i%3)*3,1.8,'#be9b37');
    return;
  }
  if(kind==='animalPool'){box(16,18,128,76,15,sand);box(22,23,116,66,12,aqua,teal);oval(80,53,24,10,green);poly([[100,49],[126,54],[99,58]],green,ink);line([[57,51],[39,37]],green,5);dot(90,49,2,ink);line([[70,45],[64,35]],green,4);line([[72,61],[65,72]],green,4);return;}
  const poolColors={clear:aqua,haze:'#c3e7e8',green:'#9acb99',foam:aqua,leaves:aqua,milky:'#e0edee',greenHaze:'#b7cc9c',stains:aqua,greenSpot:aqua,brownSpot:aqua,floorDirt:aqua,steps:aqua,swimmers:aqua};
  if(kind in poolColors){
    box(16,18,128,76,15,sand);
    box(22,23,116,66,12,waterTint??poolColors[kind],teal);
    const obscured=['haze','milky','greenHaze'].includes(kind);
    box(23,25,32,17,5,obscured?'#c8e1dc':'#d8fafd');
    line([[33,27],[33,40],[53,40]],obscured?'#b6d3d1':blue,1.3);
    line([[42,25],[42,34],[54,34]],obscured?'#b6d3d1':blue,1.3);
    dot(108,68,6,obscured?'#c5d9d4':'#daf7ed',obscured?'#c6d8d3':teal);
    if(!obscured)line([[105,67],[111,67]],teal,1.4);
    wave(41,57,33,obscured?'#c5dfdb':white);
    wave(86,42,32,obscured?'#d9ebe7':white);
    if(obscured){
      for(const [x,y,rx,ry] of [[68,59,30,13],[94,48,27,13],[108,74,23,8]]) oval(x,y,rx,ry,kind==='greenHaze'?'#b2c890':'#d9e9e6');
      wave(76,57,29,white,2);
      if(kind==='milky')oval(106,67,24,13,'#edf6f5');
    }
    if(kind==='leaves'){leaf(61,40,-.45);leaf(81,61,.65);leaf(103,50,-.15);leaf(63,73,.7,green);}
    if(kind==='foam')for(const [x,y,r] of [[85,36,7],[94,38,6],[102,36,8],[108,41,6],[111,32,4],[115,39,6],[122,35,4]])dot(x,y,r,white,blue);
    if(['greenSpot','brownSpot','stains','floorDirt'].includes(kind)){
      const color=kind==='greenSpot'?(waterTint?'#53773b':green):amber;
      for(const [x,y,r] of [[46,52,6],[61,49,4],[69,53,3],[49,59,3],[78,65,5],[85,68,2]])dot(x,y,r,color);
    }
    if(kind==='steps'){
      for(let i=0;i<3;i++)box(25+i*9,27,10,24-i*4,3,'#c9f4f2',blue);
    }
    if(kind==='swimmers')for(const [x,y] of [[62,58],[105,49]]){
      dot(x,y-6,5,sand,ink);wave(x-14,y+5,29,white,4);
    }
    return;
  }

  if(['skimmer','skimmerLow','skimmerHigh','sampleSpot','depth','bucket'].includes(kind)){
    box(17,19,126,74,12,'#eef3e9');
    box(20,27,120,10,3,sand);
    const level={skimmer:58,skimmerLow:78,skimmerHigh:45,sampleSpot:52,depth:50,bucket:62}[kind];
    const skimmer=kind.startsWith('skimmer');
    if(skimmer)box(52,40,55,36,4,'#345963',ink);
    box(18,level,124,94-level,4,'#9bdeea');
    line([[21,level],[140,level]],teal,2.8);
    wave(26,level+10,29,white,2);
    if(skimmer){
      line([[52,level<=76?level:40],[52,76],[107,76],[107,level<=76?level:40]],ink,1.3);
      if(kind==='skimmer'){arrow(128,42,128,55);mark(124,76);}
      else arrow(126,kind==='skimmerLow'?51:70,126,kind==='skimmerLow'?72:50,amber);
    }
    if(kind==='sampleSpot'){
      dot(27,59,6,white,ink);box(120,36,17,24,2,ink);
      line([[79,30],[79,70]],teal,1.8);box(69,61,20,20,4,white,ink);box(72,69,14,9,2,blue);mark(99,73);
    }
    if(kind==='depth'){
      poly([[19,73],[68,73],[111,92],[141,92],[141,99],[19,99]],sand,ink);
      arrow(48,54,48,69);arrow(118,55,118,84);
    }
    if(kind==='bucket'){
      poly([[61,51],[104,51],[99,87],[65,87]],white,ink);
      box(68,65,29,12,2,blue);line([[61,65],[103,65]],teal,2);
      line([[47,62],[58,62]],teal,2.2);
    }
    return;
  }

  if(['pump','pumpNoise','leak','puddle','pipe','filter','gauge','equipmentLabel','heater','saltCell'].includes(kind)){
    oval(80,92,58,8,'#dbe9e4');
    if(kind==='gauge'){
      dot(80,56,34,'#d5e9e6',ink);dot(80,56,27,white,ink);
      for(let i=0;i<7;i++){
        const a=Math.PI*(.82+i*.23);
        line([[80+Math.cos(a)*20,56+Math.sin(a)*20],[80+Math.cos(a)*23,56+Math.sin(a)*23]],teal,2);
      }
      line([[80,56],[92,40]],amber,3);dot(80,56,4,ink);text('psi',80,71,ink,9);
      return;
    }
    if(kind==='filter'){
      box(59,30,51,57,17,'#95cfd1',ink);box(52,70,65,7,2,'#397483',ink);
      dot(83,27,10,white,ink);line([[83,27],[87,23]],amber,1.8);
      line([[38,88],[38,66],[59,66]],ink,5);line([[110,54],[130,54],[130,85]],ink,5);
      return;
    }
    if(kind==='equipmentLabel'){
      box(28,30,104,53,9,'#80c1c3',ink);
      box(48,41,62,30,4,white);
      line([[56,49],[101,49]],ink,2.4);line([[56,56],[92,56]],teal,1.9);
      for(let i=0;i<9;i++) line([[58+i*4,61],[58+i*4,65]],ink,1);
      return;
    }
    if(kind==='heater'){
      box(49,30,62,55,8,'#a9cece',ink);
      box(56,40,48,15,3,white,ink);text('°',81,51,teal,22);
      for(let i=0;i<4;i++)line([[62,62+i*5],[98,62+i*5]],ink,1.5);return;
    }
    if(kind==='saltCell'){
      box(27,44,106,31,10,'#9bdadb',ink);box(19,51,30,17,4,white,ink);box(109,51,30,17,4,white,ink);
      for(let i=0;i<5;i++)line([[63+i*8,51],[63+i*8,68]],teal,2.3);
      line([[81,44],[81,27],[115,27]],ink,2.5);arrow(60,84,100,84,teal);return;
    }
    line([[24,80],[24,42],[71,42]],ink,10);line([[24,80],[24,42],[71,42]],'#a0c4c6',6);
    box(47,35,11,14,2,white,ink);box(20,54,9,11,2,white,ink);
    if(kind!=='pipe'){
      box(62,51,65,30,9,'#78b9be',ink);box(111,55,18,22,4,'#286171',ink);
      dot(66,65,19,'#c0dedb',ink);dot(66,65,11,'#6bb3bd',teal);box(59,80,65,8,3,ink);
      for(let i=0;i<4;i++)line([[88+i*5,59],[88+i*5,72]],ink,1.4);
    }
    if(kind==='leak'){drop(52,61,.65);drop(49,78,.47);oval(43,93,17,3,blue);}
    if(kind==='puddle'){oval(45,92,23,6,blue);oval(119,91,18,4,blue);wave(30,92,26,white,1);}
    if(kind==='pumpNoise')for(let i=0;i<3;i++)line([[106+i*7,42-i*5],[113+i*7,33-i*5],[119+i*7,36-i*5]],amber,2.2);
    return;
  }

  if(kind==='flowLoop'){
    box(10,30,64,53,11,sand);
    box(15,35,53,43,9,aqua,teal);
    wave(21,61,43,white);
    box(51,36,17,8,2,'#6aa7ac',ink);
    line([[68,40],[86,40],[86,51],[104,51]],blue,4);
    arrow(73,40,82,40);
    box(105,40,29,22,5,'#8ec7cc',ink);
    dot(107,51,9,'#d8eae3',ink);
    line([[134,51],[145,51],[145,71],[132,71]],blue,4);
    arrow(145,53,145,66);
    box(113,64,20,30,7,'#91c9c9',ink);
    line([[113,84],[84,84],[84,69],[69,69]],blue,4);
    arrow(107,84,89,84);
    arrow(82,69,63,69);
    return;
  }

  if(['jet','jetWeak','jetMaterial','bubbles','spa'].includes(kind)){
    box(17,25,126,67,12,aqua,teal);
    box(21,29,22,59,6,'#76bcc9');
    dot(39,57,10,white,ink);dot(41,57,5,ink);
    if(kind==='jet'){
      for(let i=0;i<3;i++)arrow(55,42+i*14,120,42+i*14,teal);
    }
    if(kind==='jetWeak'){arrow(53,57,76,57,amber);wave(89,57,28,white,1);}
    if(kind==='jetMaterial'){
      arrow(53,57,112,57,amber);
      for(const [x,y] of [[61,51],[69,62],[78,53],[87,67],[98,60],[108,73],[121,81]])dot(x,y,2.5,amber);
    }
    if(kind==='bubbles'||kind==='spa'){
      for(const [x,y,r] of [[52,60,3],[61,55,4],[72,61,4],[80,47,5],[90,56,5],[102,39,5],[117,48,6],[120,34,4]])dot(x,y,r,white,blue);
      if(kind==='spa') for(let i=0;i<3;i++)wave(90+i*13,82,12,teal,3);
    }
    return;
  }

  const tests={testCl:['FC','#ee94af'],testTc:['TC','#df85a6'],testCc:['CC','#c994be'],testBr:['Br','#e2a96d'],testPh:['pH','#efb878'],testTa:['TA','#7ec7a8'],testCh:['CH','#a99bd7'],testCya:['CYA','#8dc8d9'],testMetal:['','#c9896a'],testPo:['PO₄','#abb0de'],testTds:['TDS','#63c0b9'],testLow:['FC','#f7cbd1']};
  if(kind in tests||['testPair','sample','strip','phScale','phLow','phHigh'].includes(kind)){
    function tube(x,code,color,low=false){
      box(x-15,26,30,58,7,white,ink);
      box(x-11,low?66:48,22,low?14:32,4,color);
      box(x-17,24,34,8,3,'#b5d8d9',ink);
      for(let i=0;i<4;i++)line([[x-11,40+i*9],[x-5,40+i*9]],ink,1);
      if(code)text(code,x,95,ink,11);
    }
    if(kind==='testPair'){tube(59,'Cl','#ee94af');tube(102,'pH','#efb878');}
    else if(kind==='sample'){tube(80,'',blue);drop(107,41,.63);}
    else if(kind==='strip'){
      box(29,46,99,15,3,white,ink);
      for(let i=0;i<4;i++)box(36+i*13,48,9,11,2,['#d7a663','#b49cc9','#68b9a1','#ef9dba'][i]);
      for(let i=0;i<4;i++)box(57+i*14,74,11,8,2,['#edc998','#e9a875','#e1839b','#b56ea8'][i]);
    }
    else if(kind.startsWith('ph')){
      const colors=['#e2a078','#efbe7e','#f2d28e','#9cd0b2','#75c5c8','#91a9d3','#b49bcf'];
      for(let i=0;i<7;i++)box(22+i*17,51,15,17,3,colors[i]);
      const index=kind==='phLow'?0:kind==='phHigh'?6:3;
      arrow(29+index*17,34,29+index*17,46);text('pH',80,83,teal,13);
    } else tube(80,...tests[kind],kind==='testLow');
    return;
  }

  if(['net','brush','vacuum','robot','basket','cartridge','sandFilter','deFilter'].includes(kind)){
    if(kind==='basket'){
      poly([[45,48],[115,48],[103,88],[57,88]],'#bde3df',ink);
      for(let i=0;i<7;i++)line([[54+i*8,55],[60+i*6.5,84]],teal,1.5);
      oval(80,47,36,9,white,ink);leaf(71,46,-.2);leaf(89,45,.45,green);return;
    }
    if(['cartridge','sandFilter','deFilter'].includes(kind)){
      box(48,24,64,66,15,'#c6dfdf',ink);
      if(kind==='sandFilter'){
        box(55,43,50,38,8,sand);
        for(let i=0;i<15;i++)dot(60+i*11%40,47+i*17%30,1.7,amber);
      }else{
        box(55,31,50,53,7,kind==='cartridge'?white:'#dce8f6');
        for(let i=0;i<8;i++)line([[59+i*6,34],[59+i*6,80]],kind==='cartridge'?blue:purple,kind==='cartridge'?2.9:1.5);
      }
      return;
    }
    box(20,66,120,25,8,'#c7edec');wave(24,71,110,white,3);
    if(kind==='robot'){
      box(48,48,65,37,10,'#72c2cb',ink);box(54,74,51,15,5,ink);
      for(let i=0;i<4;i++)dot(62+i*11,81,3,'#cce8e4');
      line([[80,48],[87,33],[111,25]],teal,2.5);return;
    }
    line([[119,26],[81,61]],ink,7);line([[119,26],[81,61]],'#8dc9cf',3);
    if(kind==='net'){
      oval(65,67,26,17,'#d1f1ec',ink,-.35);
      for(let i=0;i<4;i++){line([[48+i*8,59],[53+i*8,75]],blue,1);line([[46,64+i*4],[79,58+i*4]],blue,1);}
      leaf(59,66,-.3);leaf(70,69,.4,green);
    }else if(kind==='brush'){
      box(48,58,49,14,5,'#a5d9cf',ink);
      for(let i=0;i<8;i++)line([[53+i*5.5,72],[53+i*5.5,83]],ink,2);
    }else poly([[47,79],[61,61],[89,61],[101,79]],'#70c7cd',ink);
    return;
  }

  if(['clock','calendar','bell','chart','clipboard','review','book','phone','camera'].includes(kind)){
    if(kind==='clock'){
      dot(80,56,34,'#cfe8e7',ink);dot(80,56,27,white);
      for(const [x,y] of [[80,35],[100,56],[80,77],[60,56]])dot(x,y,1.8,teal);
      line([[80,43],[80,57],[92,63]],ink,3);return;
    }
    if(kind==='bell'){
      oval(80,62,25,23,'#f0d8a4',ink);box(52,62,56,10,4,'#f0d8a4',ink);dot(80,81,5,amber);return;
    }
    if(kind==='camera'){
      box(37,41,86,42,7,'#98cfd0',ink);box(52,35,19,11,3,'#98cfd0',ink);
      dot(82,62,16,'#e1f9f5',ink);dot(82,62,10,blue,ink);dot(110,48,4,white);return;
    }
    if(kind==='chart'){
      box(27,25,106,62,8,white,ink);line([[41,40],[41,73],[119,73]],ink,2);
      const points=[[45,66],[61,54],[77,62],[98,42],[113,48]];
      line(points,teal,2.5);points.forEach(([x,y])=>dot(x,y,3.3,blue,teal));return;
    }
    if(kind==='calendar'){
      box(42,29,76,57,8,white,ink);box(42,30,76,17,7,'#76c5cb',ink);
      line([[58,25],[58,35]],ink,2.5);line([[102,25],[102,35]],ink,2.5);
      for(let i=0;i<10;i++)box(51+i%5*12,53+Math.floor(i/5)*13,7,7,2,i===6?teal:'#c6e6e4');return;
    }
    if(kind==='book'){
      box(32,33,49,51,7,white,ink);box(80,33,48,51,7,'#d4efea',ink);
      for(const x of [42,89])for(let i=0;i<4;i++)line([[x,45+i*8],[x+28,45+i*8]],teal,1.7);
      return;
    }
    if(kind==='phone')box(57,20,46,72,8,white,ink);
    else box(49,27,62,63,7,white,ink);
    if(kind==='clipboard'||kind==='review')box(63,21,34,13,4,'#90d3d0',ink);
    if(kind==='phone')line([[74,25],[86,25]],ink,1.5);
    for(let i=0;i<3;i++){
      const x=kind==='phone'?65:58;
      dot(x+3,46+i*13,3,i===1&&kind==='review'?amber:teal);
      line([[x+10,46+i*13],[kind==='phone'?94:101,46+i*13]],'#78b5b8',2);
    }
    return;
  }

  switch(kind){
    case 'bottle':
      box(55,36,50,53,10,'#7fc9cc',ink);box(70,24,22,15,4,white,ink);
      box(61,50,38,24,4,white);drop(80,61,.55);break;
    case 'tablet':
      oval(76,61,33,21,'#adcfd0',ink);oval(76,54,33,17,white,ink);wave(61,54,30,blue,2);break;
    case 'granules':
      oval(80,70,44,18,'#d3e5da',teal);
      for(let i=0;i<29;i++){
        const angle=i*2.4;
        const radius=6+Math.sqrt(i)*4.9;
        dot(80+Math.cos(angle)*radius,66+Math.sin(angle)*radius*.5,2.5,white,blue);
      }break;
    case 'saltReadingMismatch':
      // A system display and a separate salinity meter disagree.
      box(13,30,59,46,8,'#80c1c3',ink);
      box(19,37,47,28,4,white,ink);
      box(110,23,33,65,7,'#aecfd7',ink);
      box(115,30,23,29,4,white,ink);
      dot(126.5,69,3.5,teal);
      box(117,88,19,7,2,'#bfdfe3',ink);
      for(let i=0;i<4;i++){
        box(24+i*10,49-i*2,7,11+i*2,1,i<3?teal:'#cfe2e5');
        box(118+i*4,47-i*2,3,7+i*2,1,i===0?teal:'#cfe2e5');
      }
      text('ppm',42,84,ink,10);
      text('ppm',126,100,ink,10);
      text('≠',91,53,ink,29);
      break;
    case 'saltCellInspection':
    case 'saltIssueCleared': {
      const inspection=kind==='saltCellInspection';
      box(25,43,110,41,11,'#b3e1e5',ink);
      box(14,52,23,23,4,white,ink);
      box(123,52,23,23,4,white,ink);
      for(let i=0;i<4;i++){
        line([[44,51+i*8],[113,51+i*8]],teal,2.6);
      }
      if(inspection){
        // A cutaway shows raised, irregular crust bridging the plate gaps.
        poly([[51,49],[59,44],[66,48],[74,46],[82,54],[77,60],[83,68],[74,76],[65,72],[58,76],[53,68],[57,62],[50,57]],'#fff8e9','#aa7746');
        poly([[90,57],[100,53],[109,59],[107,66],[112,72],[103,77],[94,73],[96,67]],'#fff8e9','#aa7746');
        dot(68,59,2.4,'#cfac7c');dot(72,69,2,'#cfac7c');dot(102,67,2,'#cfac7c');
        dot(124,29,14,'#f9e4c5','#986025');
        line([[124,21],[124,29],[129,31]],'#805123',2.5);
      }else{
        dot(124,29,15,'#d0eee4',teal);
        line([[116,29],[121,34],[132,23]],teal,3.3);
        arrow(46,94,111,94);
      }
      break;
    }
    case 'saltCrystal':
      for(const [x,y,s] of [[55,55,13],[80,64,19],[104,54,12],[57,77,9],[101,78,8]]){
        poly([[x,y-s],[x+s,y-3],[x+s*.8,y+8],[x,y+13],[x-s,y+3]],white,blue);
        line([[x,y-s],[x,y+13]],'#a5cbd0',1.3);
      }break;
    case 'surface':
      for(let i=0;i<3;i++){box(21+i*41,39,35,37,7,[sand,'#d1e7f3','#8bcbca'][i],teal);}
      for(let i=0;i<5;i++){dot(30+i*5,50+i*3,1.4,amber);wave(69,49+i*5,19,white,2);}
      break;
    case 'scale':
      box(24,29,111,57,9,'#68b4c7',ink);
      line([[30,54],[129,54]],white,2);
      for(let i=0;i<15;i++)dot(32+i*6.6,49+i*13%11,2.8+i%3,white);
      wave(36,71,86,white,2);break;
    case 'measure':
    case 'shapes':
      if(kind==='measure'){
        box(27,29,106,53,11,sand);box(34,35,92,40,8,aqua,teal);
        arrow(42,55,113,55);arrow(113,55,42,55);line([[35,88],[125,88]],ink,2);
        for(let i=0;i<9;i++)line([[43+i*9,86],[43+i*9,92]],teal,1.3);
      }else{
        box(17,41,34,31,6,aqua,teal);oval(78,56,20,15,aqua,teal);
        poly([[107,43],[139,43],[139,66],[127,66],[127,75],[107,75]],aqua,teal);
      }break;
    case 'sun':
      dot(80,55,20,'#fae1a1',amber);
      for(let i=0;i<8;i++){const a=i*Math.PI/4;line([[80+25*Math.cos(a),55+25*Math.sin(a)],[80+34*Math.cos(a),55+34*Math.sin(a)]],amber,2.3);}break;
    case 'cold':
      for(let i=0;i<3;i++){const a=i*Math.PI/3;line([[80-29*Math.cos(a),55-29*Math.sin(a)],[80+29*Math.cos(a),55+29*Math.sin(a)]],blue,4);}
      dot(80,55,9,white,blue);break;
    case 'rain':
      oval(81,41,36,14,'#b6cdd9',ink);dot(70,34,17,'#b6cdd9');dot(92,32,14,'#b6cdd9');
      for(let i=0;i<5;i++)drop(48+i*15,65+i%2*11,.53);break;
    case 'wind':
      wave(37,42,81,teal,9);wave(31,58,97,blue,10);wave(45,76,64,teal,7);leaf(98,72,.5);break;
    case 'odor':
      box(35,73,90,11,6,aqua,teal);for(let i=0;i<3;i++)line([[58+i*22,67],[53+i*22,58],[63+i*22,47],[57+i*22,37],[63+i*22,26]],purple,2.6);break;
    case 'eye':
      oval(80,56,34,19,white,ink);dot(80,56,11,'#83bdc8',ink);dot(80,56,4,ink);line([[52,39],[43,34]],amber,2);line([[108,39],[117,34]],amber,2);break;
    case 'repeat':
      oval(80,56,28,22,'#d3efec',teal);arrow(61,35,81,34,teal);arrow(100,77,80,78,teal);drop(80,55,.75);break;
    case 'lock':
      oval(80,42,17,18,white,ink);box(55,44,50,37,7,'#efc88d',ink);dot(80,58,4,ink);line([[80,59],[80,69]],ink,2.5);break;
    case 'shield':
      poly([[80,21],[103,31],[101,63],[92,75],[80,85],[68,75],[59,63],[57,31]],'#aee0d7',ink);mark(80,52);break;
    default:
      throw new Error('Unknown pool illustration: '+kind);
  }
}

export function paintDiagram(canvas) {
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  ctx.setTransform(2,0,0,2,0,0);
  ctx.lineCap='round';
  ctx.lineJoin='round';
  const p=painter(ctx);
  const [kind,status]=canvas.dataset.diagram.split(':');
  const waterTint=canvas.dataset.waterTone==='pale-green'?'#d4e8bd':undefined;
  if(!drawWildlife(p,kind)&&!drawObservation(p,kind,waterTint))draw(p,kind,waterTint);
  if(status)drawObservationStatus(p,status);
}
