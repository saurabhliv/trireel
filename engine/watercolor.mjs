import {TAU,beat,mix,random,circle,ellipse,path} from "./draw.mjs";

const pigments = {
  indigo:"38,62,98", teal:"36,91,99", pine:"29,63,62", amber:"223,136,66",
  lilac:"88,89,127", coral:"190,101,79", cream:"251,235,187"
};
const rgba=(pigment,alpha)=>"rgba("+pigments[pigment]+","+alpha+")";
const colour=(c,name,opacity=1)=>{c.fillStyle=rgba(name,opacity);};

const ridgeNotes = [
  {edge:[[0,244],[104,229],[194,176],[269,130],[314,149],[377,102],[426,166],[486,170],[559,235],[647,258],[820,257],[960,275]], hue:"lilac", floor:307, strength:.28, seed:14},
  {edge:[[0,251],[105,239],[181,200],[259,215],[354,159],[397,131],[441,64],[469,99],[502,105],[535,152],[620,206],[707,220],[775,257],[960,269]], hue:"indigo", floor:316, strength:.52, seed:61},
  {edge:[[0,246],[105,182],[144,160],[197,192],[240,199],[290,254],[414,280],[491,288],[727,290],[805,257],[855,220],[960,193]], hue:"teal", floor:318, strength:.77, seed:246}
];

function makeRidge({edge,hue,floor,strength,seed}){
  const rng=random(seed);
  const broken=[];
  for(let i=0;i<edge.length-1;i++){
    const [x,y]=edge[i], [nextX,nextY]=edge[i+1];
    broken.push([x,y]);
    for(let j=1;j<=5;j++){
      const p=j/6;
      broken.push([mix(x,nextX,p),mix(y,nextY,p)+(rng()-.5)*9]);
    }
  }
  broken.push(edge.at(-1));
  const wash=Array.from({length:170},()=>{
    const x=rng()*960;
    const right=broken.findIndex(point=>point[0]>x);
    const [xa,ya]=broken[right-1], [xb,yb]=broken[right];
    const dy=mix(ya,yb,(x-xa)/(xb-xa));
    return [x,dy+rng()*(floor-dy),rng(),rng()];
  });
  return {broken,wash,hue,floor,strength};
}

const ridges=ridgeNotes.map(makeRidge);
const seeded=random(103249);
const waterMarks=Array.from({length:144},()=>[seeded(),seeded(),seeded(),seeded()]);
const paperGrain=Array.from({length:3200},()=>[seeded(),seeded(),seeded()]);
const firs=Array.from({length:78},()=>[seeded(),seeded(),seeded()]).sort((a,b)=>a[1]-b[1]);
const reeds=Array.from({length:39},()=>[seeded(),seeded(),seeded()]);
const rain=Array.from({length:180},()=>[seeded(),seeded(),seeded()]);

function wash(c,x,y,rx,ry,hue,alpha,edge=0){
  if(rx<1||ry<1||alpha<=0) return;
  c.save();c.translate(x,y);c.scale(1,ry/rx);
  const g=c.createRadialGradient(0,0,0,0,0,rx);
  g.addColorStop(0,rgba(hue,alpha*.83));
  g.addColorStop(.59,rgba(hue,alpha*.69));
  g.addColorStop(.82,rgba(hue,alpha*.23));
  g.addColorStop(.91,rgba(hue,alpha*(.08+edge*.22)));
  g.addColorStop(.96,rgba(hue,alpha*(.027+edge*.12)));
  g.addColorStop(1,rgba(hue,0));
  c.fillStyle=g;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore();
}

function traceRidge(c,points,floor){
  c.beginPath();c.moveTo(...points[0]);
  for(let i=1;i<points.length;i++) c.lineTo(...points[i]);
  c.lineTo(960,floor);c.lineTo(0,floor);c.closePath();
}

function ridge(c,{broken,wash:hachures,hue,floor,strength},light,shift){
  c.save();c.translate(shift,0);
  traceRidge(c,broken,floor);c.clip();
  const g=c.createLinearGradient(0,83,0,floor);
  g.addColorStop(0,rgba(hue,strength*.92));
  g.addColorStop(.53,rgba(hue,strength));
  g.addColorStop(.82,rgba(hue,strength*.85));
  g.addColorStop(1,rgba(hue,0));
  c.fillStyle=g;c.fillRect(0,0,960,floor);
  colour(c,hue,strength*.21);
  for(const [x,y,a,b] of hachures){
    c.fillRect(x,y,3+a*14,.42+b*.8);
    if(a>.62) c.fillRect(x+2,y+3,2+b*7,.65);
  }
  for(let i=0;i<6;i++){
    const x=360+i*23;
    wash(c,x,131+i*15,43+i*5,15+i*1.2,"cream",light*.24);
  }
  c.restore();
}

function fir(c,x,y,height,tone){
  colour(c,"pine",tone*.68);
  c.fillRect(x-.52,y-height,1.04,height);
  for(let i=1;i<=6;i++){
    const growth=i/6, branch=height*(.03+growth*.20);
    const yy=y-height+height*growth*.82;
    path(c,[[x,yy-height*.16],[x-branch,yy+height*.18],[x-branch*.54,yy+height*.17],[x,yy+height*.06],[x+branch*.85,yy+height*.19]],{fill:rgba("pine",tone*(.61+.34*growth))});
  }
}

function landing(c,light){
  path(c,[[657,315],[694,304],[719,307],[763,285],[816,273],[864,276],[960,257],[960,333],[795,339],[750,328],[702,328]],{fill:"#43594f"});
  for(const [u,v,a] of firs){
    const x=722+u*248;
    const y=305+(1-u)*16+v*15-u*25;
    fir(c,x,y,15+a*45+u*28,.21+v*.45);
  }
  const hut="#544844";
  path(c,[[767,293],[805,293],[805,314],[767,314]],{fill:hut});
  path(c,[[759,293],[783,276],[811,291],[802,295],[765,295]],{fill:"#724c47"});
  path(c,[[768,295],[804,295]],{stroke:"#d0a388",width:.9});
  colour(c,"cream",.34+.62*light);c.fillRect(775,298,7,10);c.fillRect(791,298,5,8);
  path(c,[[775,302],[781,302],[778,302],[778,298]],{stroke:hut,width:.65});
  wash(c,776,303,28,21,"amber",light*.77);
  path(c,[[794,317],[684,346],[690,350],[802,321]],{fill:"#61554c"});
  for(let i=0;i<7;i++){
    const x=691+i*15,y=346-i*4;
    path(c,[[x,y-6],[x,y+9]],{stroke:"#4a4840",width:2});
    path(c,[[x-4,y],[x+3,y+1]],{stroke:"#bb927a",width:.7});
  }
  path(c,[[691,347],[691,328]],{stroke:"#4a4840",width:2.4});
  wash(c,690,329,25,19,"amber",light);
  circle(c,690,329,2.9,rgba("cream",.54+.46*light));
}

function wake(c,x,y,t,settle){
  for(let i=0;i<6;i++){
    const travelling=(t*.86+i/6)%1;
    const reach=14+travelling*(62-17*settle);
    const alpha=(1-travelling)*(.58-.24*settle);
    c.strokeStyle=rgba(i%2?"cream":"teal",alpha);
    c.lineWidth=.5+(1-travelling)*.9;
    c.beginPath();
    c.moveTo(x-reach-18,y+travelling*15);
    c.quadraticCurveTo(x-10,y+travelling*3,x+reach*.4,y+travelling*17);
    c.stroke();
  }
}

function boat(c,x,y,t,light){
  c.save();c.translate(x,y);c.rotate(Math.sin(t*3.1)*.023);
  c.beginPath();c.moveTo(-35,-3);c.quadraticCurveTo(-7,5,34,-6);
  c.quadraticCurveTo(28,10,13,12);c.quadraticCurveTo(-13,17,-35,-3);
  c.fillStyle="#2b393f";c.fill();
  path(c,[[-28,1],[-8,5],[16,4],[30,-2]],{stroke:"#bd785e",width:2.2});
  path(c,[[-17,9],[4,10],[21,6]],{stroke:"#51616a",width:1});
  path(c,[[-7,3],[-4,-53],[-3,-54]],{stroke:"#493c3e",width:1.3});
  c.beginPath();c.moveTo(-3,-51);c.quadraticCurveTo(23,-39,27,-8);
  c.quadraticCurveTo(12,-16,-4,-13);c.closePath();
  const sail=c.createLinearGradient(0,-56,22,-7);
  sail.addColorStop(0,"#f1cc9a");sail.addColorStop(.6,"#e4ab7e");sail.addColorStop(1,"#ba6f54");
  c.fillStyle=sail;c.fill();
  c.strokeStyle="#c6916d";c.lineWidth=.8;
  c.beginPath();c.moveTo(2,-46);c.quadraticCurveTo(14,-30,17,-16);c.stroke();
  path(c,[[-5,-43],[-25,-12],[-8,-11]],{fill:"#d8b89a"});
  path(c,[[15,6],[17,-9],[22,-10]],{stroke:"#44383d",width:1});
  wash(c,18,-7,21,19,"amber",.51+light*.29);
  circle(c,18,-8,2.65,"#fff2b6");
  c.restore();
}

function foreground(c,t,portrait,bottom){
  const left=portrait?250:0, right=portrait?708:960;
  const bank=bottom-(portrait?144:59);
  const leftBank=rgba("pine",.55);
  const rightBank=rgba("teal",.59);
  path(c,[[left-42,bank-16],[left+18,bank-30],[left+42,bank-12],[left+89,bank+9],[left+151,bank+33],[left+209,bottom],[left-42,bottom]],{fill:leftBank});
  path(c,[[right+70,bank-18],[right+9,bank-16],[right-37,bank+8],[right-104,bank+22],[right-132,bottom],[right+70,bottom]],{fill:rightBank});
  for(const [i,[u,v,a]] of reeds.entries()){
    const x=i%2?left+u*119:right-u*108;
    const y=bottom-v*(portrait?103:61), top=y-39-a*58;
    const breeze=Math.sin(t*2.2+v*7)*2.8;
    const dx=(u-.5)*44+breeze;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-dx*.25,y-25,x+dx,top);
    c.strokeStyle=rgba("pine",.28+.33*a);c.lineWidth=1.05+v*1.9;c.stroke();
    if(a>.51){
      c.save();c.translate(x+dx,top);c.rotate(dx*.018);
      ellipse(c,0,0,2.4+a,7+v*7,"#64594b");
      c.restore();
    }else{
      path(c,[[x,y-24],[x+dx+9,top+5],[x+dx+13,top+8]],{fill:rgba("teal",.55)});
    }
  }
}

export function watercolor(c,{w,h,t}){
  const portrait=w<h, light=beat(t,2.4,7.7), clear=beat(t,.6,4.65);
  const scale=portrait?w/536:w/960;
  const camera=portrait?mix(465,549,beat(t,3.25,9.6)):480;
  const horizon=portrait?h*.47:h*.548;
  c.fillStyle="#e4d8bb";c.fillRect(0,0,w,h);
  c.save();c.translate(w/2-camera*scale,horizon-300*scale);c.scale(scale,scale);
  const top=300-horizon/scale, bottom=top+h/scale;
  wash(c,373,top+65,550,260,"indigo",.50-clear*.19,.44);
  wash(c,241,90,510,238,"indigo",.40-clear*.18,.35);
  wash(c,665,112,420,253,"lilac",.40-clear*.18,.45);
  wash(c,620,153,154+light*214,69+light*84,"amber",light*.53,.65);
  wash(c,583,138,63+light*45,38+light*47,"cream",light*.89);
  c.globalAlpha=light*.88;circle(c,586,140,26,"#edb479");c.globalAlpha=1;
  for(let i=0;i<ridges.length;i++) ridge(c,ridges[i],light,(camera-480)*(i-1)*.11);
  wash(c,382,287,306,25,"cream",.56,.12);
  wash(c,637,295,247,16,"cream",.60,.18);
  const water=c.createLinearGradient(0,295,0,bottom);
  water.addColorStop(0,"#c0bfac");water.addColorStop(.33,"#759c9e");
  water.addColorStop(1,"#304f62");
  c.fillStyle=water;c.fillRect(-18,309,996,bottom-309);
  wash(c,575,373,336,166,"amber",light*.36,.61);
  wash(c,308,427,365,148,"teal",.33,.55);
  for(const [u,v,a,b] of waterMarks){
    const y=315+v*(bottom-320);
    const spread=26+v*82;
    const x=mod(u*995+Math.sin(t*.77+b*TAU)*9,995)-15;
    const flash=Math.max(0,1-Math.abs(x-587)/(72+v*127))*light;
    const ink=flash>.3?"cream":a<.55?"teal":"indigo";
    c.fillStyle=rgba(ink,.11+b*.17+flash*.25);
    c.fillRect(x,y,3+a*spread,.35+v*2.1);
  }
  landing(c,light);
  const boatTravel=beat(t,.85,9.15), rest=beat(t,8.2,9.7);
  const x=mix(344,672,boatTravel), y=mix(415,353,boatTravel)+Math.sin(t*3.1)*1.5;
  wake(c,x,y+10,t,rest);boat(c,x,y,t,light);
  foreground(c,t,portrait,bottom);
  for(const [u,v,a] of rain){
    const x=mod(u*978+t*(13+a*18),978)-10;
    const y=top+mod(v*(bottom-top)+t*(82+a*140),bottom-top);
    path(c,[[x,y],[x-3-a*5,y+9+a*15]],{stroke:rgba("cream",(.12+a*.26)*(1-clear)),width:.45+a*.75});
  }
  for(let i=0;i<5;i++){
    const x=510+i*17-(t-6.15)*14,y=193+Math.sin(t*2+i)*6+i*6;
    const lift=2.7+Math.sin(t*8+i)*3.1;
    path(c,[[x-7,y-lift],[x,y],[x+7,y-lift]],{stroke:rgba("indigo",beat(t,5.25+i*.21,6.55+i*.21)*.51),width:1.15});
  }
  c.restore();
  for(const [x,y,a] of paperGrain){
    c.fillStyle=a>.54?"rgba(94,73,54,.14)":"rgba(245,231,204,.36)";
    c.fillRect(x*w,y*h,.38+a*.96,.46+a*.62);
  }
}

function mod(value,period){return ((value%period)+period)%period;}
