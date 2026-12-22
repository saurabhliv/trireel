import {TAU, backdrop, beat, circle, ellipse, path, story, subject, texture} from "./draw.mjs";

import {butterflyFlight,ridge} from "./illustration.mjs";

function canopy(c, growth, trunk, leaves, offset = 0) {
  if (!growth) return;
  c.save();
  c.translate(46, 109);
  c.scale(growth, growth);
  path(c, [[0,0], [1,-61], [8,-120]], {stroke:trunk,width:9});
  path(c, [[2,-53],[-31,-88],[-57,-100]], {stroke:trunk,width:5});
  path(c, [[6,-82],[40,-108],[62,-127]], {stroke:trunk,width:5});
  [[-49,-103,34],[-18,-139,39],[28,-148,42],[63,-126,30],[10,-105,34]].forEach(([x,y,r],i) => {
    ellipse(c,x,y,r,r*.75,leaves[(i+offset)%leaves.length]);
  });
  for(let i=0;i<15;i++){
    const a=i*2.4;
    ellipse(c,-4+Math.cos(a)*(20+i*3.9),-122+Math.sin(a)*(14+i*1.65),4.2,2.15,"#b9784a");
  }
  c.restore();
}

export function paper(c, f) {
  backdrop(c,f,"#f1b977","#f8d597");
  const d = story(f.t);
  const {w,h} = f;
  circle(c,w*.7,h*.24,Math.min(w,h)*.09,"#ffebad");
  const drift=Math.sin(f.t*.19)*w*.012;
  ridge(c,f,[[-.12,.57],[.13,.39],[.22,.45],[.38,.23],[.53,.49],[.62,.38],[.77,.47],[.91,.31],[1.12,.54]],"#de927c",drift);
  ridge(c,f,[[-.12,.6],[.11,.54],[.23,.47],[.37,.55],[.52,.42],[.68,.54],[.8,.44],[.98,.51],[1.12,.47]],"#bf776f",-drift);
  path(c,[[w*.305,h*.354],[w*.38+drift,h*.23],[w*.449,h*.35],[w*.395,h*.318],[w*.379,h*.336],[w*.36,h*.309]],{fill:"#fbe1a5"});
  const hills = [[.57,"#cf745f",52],[.64,"#98615d",39],[.71,"#515b50",23],[.78,"#354943",11]];
  hills.forEach(([y,color,a],i) => {
    const contour = Array.from({length: 28}, (_,k) => [k*w/27,h*y + Math.sin(k*.45+i*2+f.t*.09)*a]);
    path(c,[...contour,[w,h],[0,h]],{fill:color});
  });
  path(c,[[w*.54,h*.66],[w*.68,h*.72],[w*.48,h*.77],[w*.61,h*.83],[w*.29,h],[w*.08,h],[w*.51,h*.82],[w*.41,h*.76],[w*.63,h*.72]],
    {fill:"#b0beb0"});
  path(c,[[w*.61,h*.825],[w*.52,h*.87],[w*.38,h*.918],[w*.25,h*.976]],{stroke:"#e2e3b8",width:2});
  subject(c,f,Math.min(1,w/710));
  c.translate(0,10);
  c.shadowColor = "#23182670";
  c.shadowOffsetX = 3;
  c.shadowOffsetY = 4;
  c.shadowBlur = 4;
  canopy(c,d.grow,"#442d39",["#dea654","#f4d279","#efbe62"]);
  c.save();
  c.translate(d.x,108);
  path(c,[[-13,-40],[-19+d.stride*18,-4],[-35+d.stride*18,-4]],{stroke:"#252b4b",width:10});
  path(c,[[10,-40],[16-d.stride*18,-2],[2-d.stride*18,-2]],{stroke:"#324155",width:10});
  c.rotate(d.plant*(1-d.grow)*.55);
  path(c,[[-24,-79],[11,-84],[31,-40],[-29,-34]],{fill:"#f17b65"});
  circle(c,-4,-103,20,"#f8ba80");
  path(c,[[-36,-116],[18,-116],[31,-108],[-41,-107]],{fill:"#334e56"});
  path(c,[[-17,-115],[-12,-133],[11,-131],[16,-116]],{fill:"#334e56"});
  path(c,[[8,-73],[29,-54],[44,-53+d.plant*35]],{stroke:"#f8ba80",width:10});
  circle(c,8,-102,2,"#382738");
  if(d.seed) ellipse(c,48,-54+d.plant*35,7,4,"#ffc95e");
  c.restore();
  c.shadowColor = "transparent";
  c.setTransform(f.scale,0,0,f.scale,0,0);
  [[.05,.9],[.13,.97],[.79,.92],[.95,.86],[.91,.96],[.72,.88]].forEach(([x,y],i)=>{
    const baseX=x*w, baseY=y*h, bloom=13+(i%3)*9, sway=Math.sin(f.t*2+i)*4;
    path(c,[[baseX,baseY+7],[baseX+sway,baseY-bloom]],{stroke:"#b2ba73",width:3});
    ellipse(c,baseX+sway,baseY-bloom,6,4,i%2?"#f6c473":"#f2927c");
    ellipse(c,baseX-5,baseY-bloom*.45,6,2,"#78946c");
  });
  butterflyFlight(c,f,{start:.6,end:9.9,from:[-.04,.64],to:[1.02,.29],palette:["#f5a66d","#da654f","#fce9ae"]});
  butterflyFlight(c,f,{start:5.5,end:10,from:[.95,.77],to:[.53,.42],phase:2,size:.76,palette:["#d7edb5","#88bf9f","#37505a"]});
  texture(c,f,"#59423b",.25);
}

function rough(c, points, color, width, seed) {
  for (let i=0;i<4;i++) {
    const offset = points.map(([x,y], j) => [x+Math.sin(j*81+i*23+seed)*2,y+Math.cos(j*21+i*19+seed)*2]);
    c.globalAlpha = [.6,.23,.17,.27][i];
    path(c,offset,{stroke:color,width:width*(1-i*.16)});
  }
  c.globalAlpha = 1;
}

export function chalk(c,f) {
  backdrop(c,f,"#173c37","#0b2325");
  texture(c,f,"#e1ede3",.17);
  const framing=beat(f.t,0,4.7);
  subject(c,f,Math.min(1.32,f.w/580)+framing*.17);
  c.translate((1-framing)*103,0);
  const d = story(f.t);
  const snow = "#f6ead0";
  for (let k=0;k<9;k++) rough(c,[[-355,106+k*4],[-143,113+k*4],[81,110+k*4],[355,109+k*4]],snow,.7,k);
  const mountains=[[-352,87],[-268,24],[-202,43],[-109,-45],[-42,5],[47,-72],[94,-35],[133,-48],[246,37],[352,-17]];
  rough(c,mountains.slice(0,1+Math.ceil(9*beat(f.t,.05,2.5))),"#78aa9f",2,3);
  for(let i=0;i<16;i++){
    const x=-318+i*38, y=74+Math.sin(i*2.19)*9;
    rough(c,[[x-8,y+9],[x,y-9],[x+7,y+6]],"#79afa3",1.25,i);
  }
  const halo=Array.from({length:30},(_,i)=>[150+25*Math.cos(i*TAU/29),-120+25*Math.sin(i*TAU/29)]);
  rough(c,halo,"#e1bb68",2,23);
  for(let i=0;i<6;i++){
    const x=-279+i*27+Math.sin(f.t*.6+i)*15, y=-103-i*5+Math.sin(i*2.3)*15;
    rough(c,[[x-7,y],[x,y-4],[x+7,y+1]],"#9cd6c1",1.5,i+2);
  }
  const cloud = [[-183,-115],[-146,-115],[-135,-128],[-113,-125],[-100,-111],[-76,-112]];
  rough(c,cloud,"#a2c3b8",3,4);
  c.save();
  c.translate(d.x,108);
  const bend = d.plant*(1-d.grow)*22;
  const head = Array.from({length:28},(_,i)=>[bend+17*Math.cos(i*TAU/27),-92+16*Math.sin(i*TAU/27)]);
  rough(c,head,snow,4,10);
  rough(c,[[-25+bend,-105],[26+bend,-105],[12+bend,-117],[-15+bend,-115],[-20+bend,-105]],"#f1c16b",5,4);
  rough(c,[[bend,-78],[-20,-41],[23,-41],[bend,-78],[35+bend,-58+d.plant*48]],snow,4,13);
  rough(c,[[-12,-41],[-18+d.stride*19,0],[-32+d.stride*19,0]],snow,4,5);
  rough(c,[[12,-41],[19-d.stride*19,0],[29-d.stride*19,0]],snow,4,7);
  if(d.seed) circle(c,40+bend,-57+d.plant*48,5,"#f1c16b");
  c.restore();
  if(d.grow){
    c.save();
    c.translate(47,110); c.scale(d.grow,d.grow);
    rough(c,[[0,0],[4,-94],[2,-124]],snow,5,1);
    rough(c,[[3,-69],[-20,-96],[-48,-115]],snow,4,2);
    rough(c,[[3,-77],[31,-116],[58,-131]],snow,4,3);
    for(let i=0;i<14;i++){
      const a=i*2.39;
      const x=Math.cos(a)*(15+i*3.7), y=-126+Math.sin(a)*(11+i*2.5);
      rough(c,[[x,y],[x-12,y-7],[x-16,y-19],[x-1,y-14],[x,y]],"#e9c16d",3,i);
    }
    c.restore();
  }
  for(let i=0;i<26;i++){
    const lift=(f.t*15+i*31)%55;
    c.globalAlpha=beat(f.t,4.4,5.6)*(1-lift/55)*.65;
    circle(c,46+Math.sin(i*45+f.t*2)*(6+lift),108-lift,1+i%3*.45,snow);
  }
  c.globalAlpha=1;
}

function warliPerson(c,x,y,k,arm,bend,ink) {
  c.save(); c.translate(x,y); c.scale(k,k);
  path(c,[[-15,-64],[15,-64],[0,-47],[-15,-27],[15,-27],[0,-47]],{fill:ink});
  circle(c,bend,-78,9,ink);
  path(c,[[-14,-59],[-30,-52-arm],[-40,-66-arm]],{stroke:ink,width:3});
  path(c,[[14,-59],[29,-50+arm],[37+bend,-61+arm+bend]],{stroke:ink,width:3});
  path(c,[[-9,-27],[-10+arm*.55,-10],[-24+arm*.55,0]],{stroke:ink,width:3});
  path(c,[[9,-27],[12-arm*.55,-8],[25-arm*.55,0]],{stroke:ink,width:3});
  c.restore();
}
export function warli(c,f) {
  backdrop(c,f,"#b45e3f","#79361f");
  texture(c,f,"#f8b281",.22);
  const ink="#fff1cd";
  for(const y of [38,f.h-38]){
    path(c,[[30,y],[f.w-30,y]],{stroke:ink,width:1});
    for(let x=40;x<f.w-49;x+=14) path(c,[[x,y+7],[x+6,y+14],[x+12,y+7]],{stroke:ink,width:1});
  }
  const gather=beat(f.t,5.6,8.4);
  subject(c,f,Math.min(1.34,f.w/555)*(1-.06*gather));
  c.translate((1-beat(f.t,0,4.5))*85,0);
  const d=story(f.t);
  circle(c,150,-139,25,ink); circle(c,150,-139,20,"#9a4b30");
  for(let i=0;i<14;i++){
    const a=i*TAU/14;
    path(c,[[150+30*Math.cos(a),-139+30*Math.sin(a)],[150+38*Math.cos(a),-139+38*Math.sin(a)]],{stroke:ink});
  }
  path(c,[[-335,112],[335,112]],{stroke:ink,width:2});
  warliPerson(c,d.x,109,1.22,d.stride*13+d.plant*(1-d.grow)*23,d.plant*(1-d.grow)*12,ink);
  if(d.seed) circle(c,d.x+49,41+d.plant*34,4,ink);
  if(d.grow){
    c.save(); c.translate(46,109); c.scale(d.grow,d.grow);
    path(c,[[0,0],[3,-118]],{stroke:ink,width:4});
    for(let i=0;i<8;i++){
      const y=-29-i*10, x=(66-i*5)*(i%2?1:-1);
      path(c,[[1,y],[x,y-39],[x*.75,y-26],[x*.64,y-29]],{stroke:ink,width:2});
      path(c,[[x,y-39],[x+5,y-56],[x-7,y-50]],{fill:ink});
    }
    c.restore();
  }
  if(d.flourish){
    c.globalAlpha=d.flourish;
    [-191,153,225].forEach((x,i)=>warliPerson(c,x,109,1,Math.sin(f.t*5+i)*13,0,ink));
    c.globalAlpha=1;
  }
  const huts=[[-247,-39,45],[-320,22,32],[252,28,40]];
  huts.forEach(([x,y,s],i)=>{
    path(c,[[x-s,y],[x,y-s*.68],[x+s,y],[x+s*.74,y],[x+s*.74,y+s*.64],[x-s*.74,y+s*.64],[x-s*.74,y]],{stroke:ink,width:1.6,close:true});
    for(let j=0;j<7;j++) path(c,[[x+(j-3)*s*.22,y-3],[x+(j-3)*s*.13,y-s*.42]],{stroke:ink,width:1});
    path(c,[[x-s*.1,y+s*.64],[x-s*.1,y+s*.24],[x+s*.17,y+s*.24],[x+s*.17,y+s*.64]],{stroke:ink,width:1.4});
    if(i===0) for(let j=0;j<6;j++) circle(c,x+6+j*7,y-s*.77-j*4+Math.sin(f.t*2+j)*3,1.4,ink);
  });
  for(let i=0;i<9;i++){
    const x=-324+i*76,y=127-i%2*3;
    path(c,[[x-8,y+10],[x,y],[x+8,y+10],[x,y+20]],{stroke:ink,width:1});
  }
}
