import {TAU, backdrop, beat, circle, clamp, ellipse, fract, grid, label, mix, path, random, rect, subject} from "./draw.mjs";

import {butterflyFlight,concentric,ridge} from "./illustration.mjs";

function title(c,f,heading,sub,color="#eff6ea",muted="#9dbab6"){
  label(c,heading,f.w*.085,f.h*.144,{size:Math.min(58,f.w*.097),color,weight:800});
  label(c,sub,f.w*.087,f.h*.218,{size:Math.min(14,f.w*.034),color:muted,family:"monospace"});
}
export function headline(c,f){
  const {w,h,t}=f;
  const portrait=w<h;
  backdrop(c,f,"#211936","#101524");
  const words=["Make","motion","matter."];
  const colors=["#fff5dc","#ff7959","#e4f884"];
  const size=Math.min(w*.215,h*.237);
  const left=w*.075, top=portrait?h*.22:h*.25;
  const stride=size*.98;
  const finish=beat(t,6.3,8.7);
  const players=[0,1,2].map(i=>beat(t,i*.39-.52,i*.39+.7));
  for(let i=0;i<3;i++){
    const y=top+stride*i;
    const bounce=beat(t,2.3+i*.48,3.4+i*.48)-beat(t,4.6+i*.31,5.9+i*.31);
    c.save();
    c.beginPath();
    c.rect(0,y-stride*.54,w,stride*1.07);
    c.clip();
    const p=players[i];
    const offset=1+2.7*(p-1)**3+1.7*(p-1)**2;
    const x=left+bounce*w*.105;
    for(let j=4;j>=0;j--){
      c.globalAlpha=j===0?1:bounce*.16;
      label(c,words[i],x-j*w*.024,y+(1-offset)*stride,{size,weight:900,color:colors[i]});
    }
    c.restore();
  }
  const orbit=Math.min(w,h)*.145;
  const cx=portrait?w*.5:w*.812, cy=portrait?h*.774:h*.45;
  const spin=beat(t,0,6.5)*TAU*1.75;
  c.save();
  c.translate(cx,cy);
  c.rotate(spin);
  for(let i=0;i<24;i++){
    c.rotate(TAU/24);
    rect(c,orbit*.82,-2,orbit*(i%3?.12:.29),4,i%3?"#755778":"#ffc36e",2);
  }
  c.rotate(-spin*.43);
  for(let i=0;i<3;i++){
    c.rotate(TAU/3);
    path(c,[[0,-orbit*.72],[orbit*.43,-orbit*.21],[0,0],[-orbit*.15,-orbit*.33]],{fill:colors[i]});
  }
  c.restore();
  const y=portrait?h*.54:h*.862;
  const tip=mix(left,w*.907,finish);
  path(c,[[left,y],[tip,y]],{stroke:"#ff7959",width:7});
  path(c,[[tip-7,y-13],[tip+16,y],[tip-7,y+13]],{fill:"#ff7959"});
}
export const sampleCues=[
  {start:0,end:2.2,text:"कागज़ की एक चिट्ठी"},
  {start:2.2,end:4.6,text:"A gust of wind"},
  {start:4.6,end:7.2,text:"छतों के पार"},
  {start:7.2,end:10,text:"Straight to you"}
];

function captionCard(c,{w,h,t},cue){
  const tokens=cue.text.trim().split(/\s+/);
  const progress=clamp((t-cue.start)/(cue.end-cue.start));
  const font='system-ui, "Noto Sans Devanagari", "Devanagari Sangam MN", sans-serif';
  const maxSize=Math.min(w*.082,46);
  c.font="700 "+maxSize+"px "+font;
  // Page long cues at word boundaries so the active word stays readable.
  const index=Math.min(tokens.length-1,Math.floor(progress*tokens.length));
  let first=0;
  let words=[];
  for(const word of tokens){
    const candidate=[...words,word];
    if(words.length && c.measureText(candidate.join(" ")).width>w*1.08){
      if(index<first+words.length)break;
      first+=words.length;
      words=[];
    }
    words.push(word);
  }
  const size=Math.min(maxSize,maxSize*w*.8/Math.max(1,c.measureText(words.join(" ")).width));
  c.font="700 "+size+"px "+font;
  const gap=c.measureText(" ").width;
  const widths=words.map(word=>c.measureText(word).width);
  const length=widths.reduce((a,b)=>a+b,0)+gap*(words.length-1);
  let x=(w-length)/2;
  const y=h*.842;
  rect(c,x-21,y-size*.91,length+42,size*1.82,"#161831f5",16);
  const active=index-first;
  words.forEach((word,i)=>{
    if(i===active)rect(c,x-5,y-size*.68,widths[i]+10,size*1.36,"#ffdb79",8);
    label(c,word,x,y,{size,family:font,color:i===active?"#241931":"#fff8e9"});
    x+=widths[i]+gap;
  });
}

export function captions(c,f){
  const {w,h,t}=f;
  const fly=beat(t,.55,8.72);
  const sky=c.createLinearGradient(0,0,0,h*.71);
  sky.addColorStop(0,"#424486");
  sky.addColorStop(.58,"#ff9280");
  sky.addColorStop(1,"#ffd885");
  c.fillStyle=sky;
  c.fillRect(0,0,w,h);
  circle(c,w*(.75-.55*fly),h*(.31+.1*fly),81,"#ffdf96");
  for(let i=0;i<12;i++){
    const x=w*(fract(i*.618-t*.009-.12*fly+1)*1.4-.2);
    const y=h*(.09+.36*fract(i*.438));
    ellipse(c,x,y,84,5,"#ffd4b84a");
    ellipse(c,x+24,y-5,37,9,"#ffdfc347");
  }
  const pick=random(801);
  for(let layer=0;layer<3;layer++){
    const width=54+layer*36;
    const pan=fly*width*(layer+1)*2;
    for(let i=0;i<Math.ceil(w/width)+8;i++){
      const x=i*width-pan;
      const y=h*(.44+.105*layer+pick()*.14);
      const wall=["#a45772","#613e67","#282542"][layer];
      rect(c,x,y,width+1,h-y,wall);
      rect(c,x+9,y-14,width*.37,14,wall);
      for(let j=0;j<4;j++)for(let k=0;k<4;k++){
        const light=pick();
        if(light<.15+.44*fly)rect(c,x+(j+.4)*width/4,y+13+k*22,width*.098,10,"#ffcb77");
      }
    }
  }
  const ledge=w*(1.36-.56*beat(t,5,8.25));
  const sill=h*.68;
  rect(c,ledge-78,sill,270,h-sill,"#171934");
  rect(c,ledge-83,sill,277,9,"#ef9276");
  // A rooftop cat tracks the approaching letter.
  const cat=ledge+39;
  ellipse(c,cat,sill-27,24,32,"#14152e");
  circle(c,cat-6,sill-57,24,"#14152e");
  for(const sign of [-1,1]){
    const ear=cat-6+sign*15;
    path(c,[[ear-9,sill-67],[ear+sign*7,sill-92],[ear+10,sill-67]],{fill:"#14152e"});
    circle(c,ear-sign*6,sill-57,4,"#ffdb83");
    circle(c,ear-sign*6-1,sill-57,1.8,"#14152e");
  }
  c.beginPath();
  c.moveTo(cat+13,sill-6);
  c.bezierCurveTo(cat+62,sill,cat+49,sill-48,cat+64+7*Math.sin(t*4),sill-48);
  c.lineWidth=10;
  c.strokeStyle="#14152e";
  c.stroke();
  const track=u=>[
    mix(w*.2,w*.80-45,u),
    mix(h*.42,sill-18,u)-h*.285*Math.sin(Math.PI*u)+h*.074*Math.sin(4*Math.PI*u)
  ];
  const [x,y]=track(fly);
  for(let j=0;j<20;j++){
    const u=fly-j*.015;
    if(u>.012)path(c,[track(u),track(u-.007)],{stroke:"#fff4dba8",width:2});
  }
  c.save();
  c.translate(x,y);
  const [nextX,nextY]=track(fly+.001);
  c.rotate(Math.atan2(nextY-y,nextX-x)*(1-beat(t,7.25,8.65)));
  const scale=1.2-.58*fly;
  c.scale(scale,scale);
  path(c,[[-68,-40],[76,0],[-34,4]],{fill:"#fffcdf"});
  path(c,[[-34,4],[76,0],[-32,29]],{fill:"#aa7291"});
  path(c,[[-32,29],[76,0],[-19,10]],{fill:"#ea9593"});
  path(c,[[-62,21],[76,0],[-34,0]],{fill:"#ffddaa"});
  c.restore();
  const cues=f.inputs.cues||sampleCues;
  const cue=cues.find(item=>t>=item.start&&(t<item.end||t===10&&item.end===10));
  if(cue)captionCard(c,f,cue);
}
export function bars(c,f){
  const {w,h,t}=f;
  const samples=[["Prototype",32],["Research",24],["Editing",18],["Review",13],["Sound",8]];
  const colors=["#ffe289","#86ddcc","#96b4fc","#e89dc5","#f39670"];
  const total=samples.reduce((sum,[,value])=>sum+value,0);
  const values=samples.map(([,value],i)=>value*beat(t,i*1.04-.65,i*1.04+2.1));
  const sum=values.reduce((a,b)=>a+b,0);
  const x=w*.258, span=w*.575;
  backdrop(c,f,"#192747","#101722");
  label(c,"Where time goes",w*.06,h*.12,{size:Math.min(51,w*.084),color:"#fff8e6"});
  const dialX=w*.87,dialY=h*.13;
  const minute=TAU*sum/total;
  circle(c,dialX,dialY,46,"#36425d");
  c.beginPath();
  c.arc(dialX,dialY,41,-TAU/4,Math.min(minute,TAU-.001)-TAU/4);
  c.lineWidth=7;
  c.strokeStyle=colors[0];
  c.stroke();
  label(c,Math.round(sum)+"h",dialX,dialY,{size:23,align:"center",color:"#fff8e6"});
  samples.forEach(([name,value],i)=>{
    const y=h*(.293+i*.111), length=span*values[i]/32;
    label(c,name,x-13,y,{align:"right",size:Math.min(23,w*.039),color:"#ebebee"});
    rect(c,x,y-15,span,30,"#36425d",7);
    rect(c,x,y-15,length,30,colors[i],7);
    for(let n=1;n<values[i];n++){
      const mark=x+span*n/32;
      rect(c,mark,y-14,1.6,28,"#17233666");
    }
    label(c,String(Math.round(values[i])),x+length+10,y,{size:23,color:colors[i]});
  });
  const recap=beat(t,6.4,8.6);
  let left=w*.06;
  for(const [i,value] of values.entries()){
    const width=w*.88*value/total*recap;
    rect(c,left,h*.82,width,9,colors[i]);
    left+=width;
  }
  c.globalAlpha=recap;
  label(c,"Prototyping took "+Math.round(samples[0][1]/total*100)+"% of the time",w*.06,h*.881,
    {size:Math.min(29,w*.048),color:colors[0]});
}
export function spiro(c,f){
  backdrop(c,f,"#271d3f","#120f27");
  title(c,f,"Rose engine","ROLLING-CIRCLE CURVE","#f1dbf3","#bc9fcf");
  const r=Math.min(f.w*.425,f.h*.307);
  const bloom=beat(f.t,5.7,8.8);
  c.save();
  c.translate(f.w*.5,f.h*.58);
  for(let i=0;i<18;i++){
    c.rotate(TAU/18);
    const length=r*(.31+bloom*.66);
    path(c,[[0,0],[-length*.15,-length*.54],[0,-length],[length*.15,-length*.54]],
      {fill:i%2?"#e47aab40":"#8050c476",stroke:"#fbb2cd66",width:1});
    circle(c,0,-length,3,"#fcd6a8");
  }
  c.restore();
  concentric(c,f.w*.5,f.h*.58,r*1.17,6,"#a98bd931");
  for(let i=0;i<36;i++){
    const a=i*TAU/36,x=f.w*.5,y=f.h*.58;
    path(c,[[x+Math.cos(a)*r*1.11,y+Math.sin(a)*r*1.11],[x+Math.cos(a)*r*1.17,y+Math.sin(a)*r*1.17]],{stroke:"#e8bde156",width:1});
  }
  const points=Array.from({length:901},(_,i)=>{
    const a=i*TAU*5/900;
    return [f.w*.5+r*(.72*Math.cos(a)+.28*Math.cos(2.6*a)),f.h*.58+r*(.72*Math.sin(a)-.28*Math.sin(2.6*a))];
  });
  const end=1+Math.floor((points.length-1)*beat(f.t,0,7.8));
  path(c,points,{stroke:"#9966c621",width:1});
  const g=c.createLinearGradient(f.w*.2,0,f.w*.8,f.h);
  g.addColorStop(0,"#ffb0cb"); g.addColorStop(.48,"#c9a0ff"); g.addColorStop(1,"#86f2da");
  for(let i=3;i>=0;i--){
    c.save();
    c.translate(f.w*.5,f.h*.58);
    c.rotate(i*bloom*TAU/72);
    c.scale(1-i*bloom*.127,1-i*bloom*.127);
    c.translate(-f.w*.5,-f.h*.58);
    c.globalAlpha=i===0?1:bloom*.75;
    path(c,points.slice(0,end),{stroke:g,width:i===0?3:1.7});
    c.restore();
  }
  c.globalAlpha=1-beat(f.t,7.8,8.8);
  const [x,y]=points[end-1], a=(end-1)*TAU*5/900;
  const cx=f.w*.5+r*.72*Math.cos(a),cy=f.h*.58+r*.72*Math.sin(a);
  concentric(c,cx,cy,r*.28,1,"#bde8d36b");
  path(c,[[f.w*.5,f.h*.58],[cx,cy],[x,y]],{stroke:"#c0d6f16e",width:1});
  circle(c,cx,cy,3,"#bb94ed");
  circle(c,x,y,5,"#f8f0e1");
}
function flare(c,x,y,r,ink){
  const halo=c.createRadialGradient(x,y,0,x,y,r);
  halo.addColorStop(0,ink);
  halo.addColorStop(1,ink.slice(0,7)+"00");
  circle(c,x,y,r,halo);
}

export function comet(c,{w,h,t}){
  const pick=random(381);
  const split=5.15;
  const age=Math.max(0,t-split);
  const flash=Math.exp(-((t-split)**2)/.065);
  const flight=time=>{
    const u=Math.min(time/split,1);
    return [w*(.17+.36*u+.036*u*u),h*(.135+.145*u+.066*u*u)];
  };
  const [x,y]=flight(t);
  const glow=1-beat(age,.05,.72);
  const sky=c.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,"#070d28");
  sky.addColorStop(.49,"#243967");
  sky.addColorStop(.8,"#d27683");
  c.fillStyle=sky;
  c.fillRect(0,0,w,h);
  for(let i=0;i<176;i++){
    const sx=pick()*w,sy=pick()*h*.72;
    const radius=pick()**4*1.8+.5;
    c.globalAlpha=.65+.32*Math.sin(i+t*1.7);
    circle(c,sx,sy,radius,"#cce9fe");
    if(radius>2)flare(c,sx,sy,9,"#9acaff73");
  }
  c.globalAlpha=1;
  const moonX=w*.82,moonY=h*.154;
  flare(c,moonX,moonY,85,"#cadbff59");
  circle(c,moonX,moonY,27,"#e5f3ff");
  circle(c,moonX+10,moonY-7,25,"#1c2b51");
  // Sample earlier positions on the same trajectory for the luminous wake.
  for(let i=0;i<58;i++){
    const u=i/58;
    const [px,py]=flight(t-u*2.75);
    c.globalAlpha=(1-u)**2*(1-beat(age,.05,1.1));
    circle(c,px,py,9+u*11,"#f2744d31");
    circle(c,px,py,5-u*4,"#ffcf80");
    circle(c,px+(pick()-.5)*u*46,py+(pick()-.5)*u*58,1+pick()*2,"#fff0b5");
  }
  c.globalAlpha=glow;
  flare(c,x,y,91,"#ff7f36");
  circle(c,x,y,11,"#fff7c9");
  c.globalAlpha=1;
  flare(c,x,y,224,"#ffd5a5"+Math.round(flash*240).toString(16).padStart(2,"0"));
  for(let i=0;i<54;i++){
    const angle=TAU*pick(),speed=32+pick()*94;
    const vx=18+Math.cos(angle)*speed,vy=Math.sin(angle)*speed-22;
    const life=1.7+pick()*3;
    const point=a=>[x+vx*a,y+vy*a+17*a*a];
    const elapsed=age*2.4/(age+1.45);
    const [fx,fy]=point(elapsed);
    c.globalAlpha=beat(age,0,.15)*(1-beat(age,life*.46,life));
    const ink=i%4?"#ffc179":"#a9efff";
    path(c,[point(Math.max(0,elapsed-.27/(1+age))),[fx,fy]],{stroke:ink,width:1.8});
    circle(c,fx,fy,1.6+pick()*1.7,ink);
    if(i%3===0)flare(c,fx,fy,12,"#ff984d9c");
  }
  c.globalAlpha=1;
  const peaks=[[0,.58],[.16,.43],[.27,.54],[.41,.64],[.55,.59],[.64,.66],[.84,.47],[1,.6]];
  ridge(c,{w,h},peaks,"#24345a");
  for(const i of [1,4,6]){
    const [u,v]=peaks[i];
    const edge=other=>[mix(u,other[0],.46)*w,mix(v,other[1],.46)*h];
    const left=edge(peaks[i-1]),right=edge(peaks[i+1]);
    path(c,[[u*w,v*h],right,[(u+.012)*w,(v+.047)*h],
      [(u-.016)*w,(v+.069)*h],[(u-.036)*w,(v+.051)*h],left],
      {fill:"#a6bada"});
    path(c,[[u*w,v*h],[(u+.028)*w,(v+.13)*h],right],{fill:"#57668c"});
  }
  ridge(c,{w,h},[[0,.62],[.18,.67],[.28,.63],[.49,.73],[.76,.66],[1,.59]],"#142540");
  const lake=c.createLinearGradient(0,h*.737,0,h);
  lake.addColorStop(0,"#496185");
  lake.addColorStop(1,"#0b152d");
  rect(c,0,h*.737,w,h*.263,lake);
  for(let i=0;i<95;i++){
    const u=pick();
    const cx=x+(pick()-.5)*(36+u*147)+5*Math.sin(i+t*3);
    const cy=h*(.74+.26*u);
    c.globalAlpha=(.13+.45*glow+.36*flash)*pick();
    rect(c,cx,cy,4+pick()*23,1.6,"#ffdfa5");
  }
  c.globalAlpha=1;
  ridge(c,{w,h},[[0,.82],[.26,.98],[.56,.93],[.68,.87],[1,.82]],"#080f23");
  for(let i=0;i<23;i++){
    const px=w*(i%2?pick()*.19:1-pick()*.11),py=h*(.845+.08*pick());
    const height=35+pick()*99;
    for(let j=0;j<4;j++){
      const width=height*(.088+.024*j);
      path(c,[[px-width,py-j*height*.16],[px,py-height*(.58+j*.14)],[px+width,py-j*height*.16]],{fill:"#080f23"});
    }
  }
  const cx=w*.73,cy=h*.824;
  if(age>1.8){
    const gleam=beat(age,1.8,3.4);
    flare(c,cx,cy+25,53,"#ffb141"+Math.round(gleam*95).toString(16).padStart(2,"0"));
  }
  rect(c,cx-54,cy,108,h*.176,"#182641");
  ellipse(c,cx,cy,54,39,"#485773");
  rect(c,cx-54,cy,108,8,"#94a4b4");
  for(let i=-1;i<=1;i++)rect(c,cx+i*29-7,cy+17,14,15,age>.1?"#ffd58a":"#647996",2);
  c.save();
  c.translate(cx,cy-31);
  c.rotate(Math.atan2(y-(cy-31),x-cx));
  rect(c,-8,-10,99,20,"#a6c7d6",4);
  rect(c,8,2,75,6,"#495782");
  rect(c,77,-14,17,28,"#ffae6b",2);
  circle(c,0,0,12,"#192541");
  circle(c,0,0,6,"#ffd587");
  c.restore();
}
export function hub(c,f){
  backdrop(c,f,"#1a4144","#102b31");
  title(c,f,"One to many","SIGNAL DISTRIBUTION");
  const {w,h,t}=f,cx=w*.5,cy=h*.588,rx=Math.min(w*.33,h*.48),ry=h*.242;
  const connected=beat(t,6.9,8.6);
  for(let i=0;i<6;i++){
    const start=i*TAU/6-.10;
    const angle=start+TAU/6*beat(t,6+i*.27,7+i*.27);
    c.beginPath();
    c.ellipse(cx,cy,rx,ry,0,start,angle);
    c.strokeStyle="#ffca7b";
    c.lineWidth=3;
    c.stroke();
  }
  const halo=25+fract(t*.57)*Math.min(w*.18,h*.19);
  concentric(c,cx,cy,halo,2,"#89dcb34a");
  grid(c,w,h,32,"#b6e8d50a");
  ["Capture","Tag","Index","Deliver","Review","Archive"].forEach((node,i)=>{
    const a=i*TAU/6-.10,dx=Math.cos(a)*rx,dy=Math.sin(a)*ry,k=beat(t,.37+i*.20,1.22+i*.21);
    path(c,[[cx,cy],[cx+dx*k,cy+dy*k]],{stroke:"#80d3b784",width:2});
    if(k>.94){
      const received=beat(t,2.3+i*.67,2.9+i*.67);
      circle(c,cx+dx,cy+dy,19,received===1?"#ffca7b":"#3f766e");
      circle(c,cx+dx,cy+dy,15,"#144750");
      circle(c,cx+dx,cy+dy,8,"#c2e5bc");
      rect(c,cx+dx-3,cy+dy-3,6,6,"#2d675e",1);
      label(c,node,cx+dx,cy+dy+(dy>0?36:-36),{align:"center",size:Math.min(22,w*.042),color:"#daebe1"});
      const p=beat(t,1.6+i*.67,2.5+i*.67);
      circle(c,cx+dx*p,cy+dy*p,7,"#fff6cb");
    }
  });
  circle(c,cx,cy,43,connected===1?"#ffca7b":"#a7dcae"); circle(c,cx,cy,38,"#1a494a");
  label(c,connected===1?"6 / 6":"HUB",cx,cy,{align:"center",color:"#e2f1d7",size:20,family:"monospace"});
}
export function blueprint(c,f){
  backdrop(c,f,"#193e66","#0d2848"); grid(c,f.w,f.h,19,"#91ccf21e"); grid(c,f.w,f.h,95,"#91ccf236");
  title(c,f,"Field station","FLOOR PLAN  /  SCHEMATIC","#e4effe","#9bc7eb");
  const portrait=f.w<f.h;
  subject(c,f,Math.min(f.w/628,f.h/493));
  c.translate(9,portrait?0:63);
  // Start with the survey marks, then draw the building between them.
  for(const x of [-273,253]) for(const y of [-105,131]){
    path(c,[[x-10,y],[x+10,y]],{stroke:"#ffc56a",width:2});
    path(c,[[x,y-10],[x,y+10]],{stroke:"#ffc56a",width:2});
  }
  const segments=[
    [[-273,-105],[253,-105],[253,131],[52,131]],[[52,131],[52,-105]],
    [[-273,-105],[-273,131],[-30,131]], [[-30,131],[-30,54],[-101,54]],
    [[-174,-105],[-174,11],[-273,11]], [[52,-21],[253,-21]],
    [[131,-21],[131,131]], [[-273,99],[-202,99],[-202,131]]
  ];
  segments.forEach((vertices,i)=>{
    const k=beat(f.t,.22+i*.51,1.12+i*.51)*(vertices.length-1), last=Math.floor(k);
    if(!k) return;
    const points=vertices.slice(0,last+1);
    if(last<vertices.length-1) points.push(vertices[last].map((a,j)=>mix(a,vertices[last+1][j],fract(k))));
    path(c,points,{stroke:i<3?"#d0e9fe":"#7eb9e4",width:i<3?4:2.5});
  });
  c.globalAlpha=beat(f.t,4.4,6);
  path(c,[[-273,-122],[-273,-161],[253,-161],[253,-122]],{stroke:"#9ecced",width:1.3});
  path(c,[[-262,-167],[-273,-161],[-262,-155]],{stroke:"#9ecced",width:1.6});
  path(c,[[242,-167],[253,-161],[242,-155]],{stroke:"#9ecced",width:1.6});
  for(const [x,y,w,h] of [[-25,42,56,29],[-244,34,31,45],[73,47,24,47],[165,74,66,18]]){
    rect(c,x,y,w,h,"#6ea9d044",2);
    path(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{stroke:"#71aed2",close:true});
  }
  for(let i=0;i<5;i++){
    const x=83+i*33;
    path(c,[[x,-106],[x,-91],[x+23,-91],[x+23,-106]],{stroke:"#8ad7e6",width:1.5});
  }
  const scan=beat(f.t,6.1,9.4);
  c.save();
  c.beginPath();
  c.rect(-272,-104,524,234*scan);
  c.clip();
  for(const [x,y,width,height] of [[-272,-104,97,114],[-172,-104,222,156],[54,-104,198,82],[132,-19,120,149]]){
    rect(c,x,y,width,height,"#6be6cf26");
  }
  for(let i=0;i<5;i++){
    const x=-242+i*44;
    circle(c,x,80,10,"#ffc56a");
    circle(c,x,80,6,"#214b69");
  }
  c.restore();
  if(portrait){
    const base=323;
    path(c,[[-245,base],[225,base]],{stroke:"#84cef4"});
    const rise=beat(f.t,5.2,8.1);
    const roof=base-rise*104;
    path(c,[[-217,base],[-217,roof],[195,roof],[195,base]],{stroke:"#def5ff",width:3});
    path(c,[[-249,roof],[-13,roof-53*rise],[218,roof]],{stroke:"#ffc56a",width:4});
    for(let i=0;i<7;i++)rect(c,-195+i*54,roof+22*rise,40,48*rise,"#ffc56a",1);
    label(c,"SOUTH ELEVATION",0,base+38,{size:21,align:"center",color:"#c5e3f5"});
  }
  if(scan>0){
    const y=mix(-103,129,scan);
    path(c,[[-267,y],[245,y]],{stroke:"#9dfef287",width:2});
    circle(c,245,y,3,"#c5ffee");
  }
  [[-4,-178,"12.40 m"],[-76,-22,"WORKSHOP"],[153,-63,"OBSERVATION"],[192,54,"STORE"]]
    .forEach(([x,y,name])=>label(c,name,x,y,{align:"center",size:portrait?20:16,color:"#c5e3f5",family:"monospace"}));
  c.globalAlpha=1;
}
export function iris(c,f){
  const {w,h,t}=f, extent=Math.hypot(w*.55,h*.57),open=beat(t,1,5.2);
  const r=Math.min(w,h)*.124;
  const outline=[[-.12,.74],[.04,.62],[.14,.66],[.31,.47],[.40,.57],[.53,.50],[.63,.61],[.83,.42],[1.12,.70]];
  const foreground=[[-.12,.93],[.16,.85],[.29,.88],[.5,.77],[.62,.82],[.83,.74],[1.12,.81]];
  backdrop(c,f,"#231b36","#283a60");
  for(let i=0;i<47;i++){
    const shade=i%3===0?"#ffebd7":"#b9b7dd";
    circle(c,w*fract(i*.618),h*(.05+fract(i*.36)*.61),.8+i%4*.44,shade);
  }
  circle(c,w*.50,h*.45,r*.66,"#ece2e9"); circle(c,w*.534,h*.41,r*.62,"#332c51");
  ridge(c,f,outline,"#262743");
  ridge(c,f,foreground,"#171e37");
  c.save();
  c.beginPath(); c.arc(w*.5,h*.47,extent*open,0,TAU); c.clip();
  backdrop(c,f,"#efac78","#f4d299");
  circle(c,w*.50,h*.45,r*1.12,"#ffedb573");
  circle(c,w*.50,h*.45,r,"#fff0b8");
  ridge(c,f,outline,"#bc796f");
  ridge(c,f,foreground,"#587269");
  path(c,[[w*.47,h*.79],[w*.53,h*.79],[w*.38,h*.86],[w*.54,h*.94],[w*.46,h],[w*.23,h],[w*.42,h*.94],[w*.32,h*.87]],{fill:"#ebbd8b"});
  for(let i=0;i<52;i++){
    const x=w*fract(i*.618);
    if(x>w*.22&&x<w*.55) continue;
    const height=(28+fract(i*.35)*64)*beat(t,3.4+i*.065,5+i*.065);
    const tip=x+Math.sin(t*2+i)*height*.1;
    path(c,[[x,h],[tip,h-height]],{stroke:"#264d47",width:3});
    if(height<10) continue;
    for(let j=0;j<5;j++){
      const angle=j*TAU/5;
      circle(c,tip+Math.cos(angle)*7,h-height+Math.sin(angle)*7,5,i%2?"#fff2bd":"#e6765a");
    }
    circle(c,tip,h-height,4,"#863e35");
  }
  butterflyFlight(c,f,{size:2.4,start:1.2,end:9.9,from:[-.12,.71],to:[1.12,.35],palette:["#f5d283","#de876b","#924c60"]});
  butterflyFlight(c,f,{start:4.2,end:10,from:[1.03,.77],to:[.27,.43],phase:2,palette:["#dbeab9","#91ae89","#344f49"],size:1.9});
  c.restore();
}
