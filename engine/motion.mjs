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
  {start:0,end:2.1,text:"हर छोटी शुरुआत"},
  {start:2.1,end:4.2,text:"कुछ बड़ा बन सकती है"},
  {start:4.2,end:6.8,text:"Give it time to grow"},
  {start:6.8,end:10,text:"अपनी कहानी बनाओ"}
];
export function captions(c,f){
  backdrop(c,f,"#252548","#15192d");
  const cues=f.inputs.cues||sampleCues;
  const center=f.w*.5, yTrack=f.h*.883;
  for(let i=0;i<53;i++){
    const x=f.w*(.085+i*.83/52), a=Math.abs(Math.sin(i*2.1)*Math.sin(i*.19));
    const h=f.h*(.006+a*.045);
    rect(c,x,yTrack-h/2,Math.max(1,f.w*.004),h,x<center+f.w*(f.t/10-.5)*.83?"#e6aacf":"#71648d",1);
  }
  title(c,f,"Words in focus","TIMED CAPTIONS","#f0ece9","#bfb9e7");
  const active=cues.findIndex(cue=>f.t>=cue.start&&f.t<cue.end);
  const next=cues.findIndex(cue=>cue.start>=f.t);
  const first=Math.max(0,(active<0?(next<0?cues.length-1:next):active)-1);
  cues.slice(first,first+4).forEach((cue,i)=>{
    const y=f.h*(.36+i*.124), current=cue===cues[active], max=Math.min(35,f.w*.081);
    c.font="700 "+max+"px system-ui";
    const size=Math.min(max,max*f.w*.78/Math.max(1,c.measureText(cue.text).width));
    if(current){
      rect(c,f.w*.06,y-f.h*.047,f.w*.88,f.h*.094,"#e0bde7",10);
      rect(c,f.w*.075,y+f.h*.034,f.w*.85*clamp((f.t-cue.start)/(cue.end-cue.start)),2,"#8b5897");
    }
    label(c,cue.text,f.w*.11,y,{size,color:current?"#231e3d":"#bdb8d4"});
  });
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
const rand=random(381), comets=Array.from({length:44},()=>[rand(),rand(),rand()]);
export function comet(c,f){
  backdrop(c,f,"#171f40","#0b0c1d");
  const {w,h,t}=f;
  const burst=beat(t,4.7,7.5);
  const sky=c.createRadialGradient(w*.55,h*.43,0,w*.55,h*.43,w*.63);
  sky.addColorStop(0,"#a5557a");
  sky.addColorStop(1,"#3c478000");
  c.globalAlpha=.25+.68*Math.sin(burst*Math.PI);
  c.fillStyle=sky;
  c.fillRect(0,0,w,h);
  c.globalAlpha=1;
  for(let i=0;i<58;i++){
    c.globalAlpha=.25+.5*(.5+.5*Math.sin(f.t*.86+i));
    circle(c,f.w*fract(i*.618),f.h*(.25+.55*fract(i*.231)),i%5===0?1.8:.95,"#d1d3f8");
  }
  c.globalAlpha=1;
  circle(c,f.w*.82,f.h*.20,Math.min(f.w,f.h)*.042,"#dcc9f4");
  circle(c,f.w*.835,f.h*.191,Math.min(f.w,f.h)*.04,"#151a36");
  const progress=beat(t,-1.7,5.3);
  const headX=w*(.035+.515*progress),headY=h*(.09+.34*progress);
  for(const [i,[phase,alt,velocity]] of comets.entries()){
    if(i>=10){
      const angle=i*2.4;
      const radius=(.34+velocity*.66)*Math.min(w,h)*.41;
      const dx=radius*Math.cos(angle),dy=radius*Math.sin(angle);
      const travel=1-(1-burst)**3;
      const tail=travel*(.25+.75*burst);
      c.globalAlpha=burst;
      const color=i%3?"#fbb99f":"#a3ddff";
      path(c,[[headX+dx*tail,headY+dy*tail],[headX+dx*travel,headY+dy*travel]],{stroke:color,width:2});
      circle(c,headX+dx*travel,headY+dy*travel,2+phase*2,color);
      c.globalAlpha=1;
      continue;
    }
    const length=43+velocity*111, x=fract(phase+f.t*(.085+velocity*.085))*(f.w+length*2)-length*.3;
    const y=f.h*(.33+alt*.45);
    const g=c.createLinearGradient(x-length,y+length*.25,x,y);
    g.addColorStop(0,"#a9baff00"); g.addColorStop(1,alt>.69?"#edb8d8":"#a6d9ff");
    path(c,[[x-length,y+length*.25],[x,y]],{stroke:g,width:1+velocity*1.7});
    circle(c,x,y,1.1+velocity*1.4,"#d5e7ff");
  }
  const glow=c.createRadialGradient(headX,headY,0,headX,headY,76);
  glow.addColorStop(0,"#fff4cb");
  glow.addColorStop(.21,"#ff9476aa");
  glow.addColorStop(1,"#f3624b00");
  circle(c,headX,headY,76,glow);
  for(let i=0;i<7;i++){
    c.globalAlpha=(1-burst)*(.95-i*.11);
    const trail=w*(.16+i*.019);
    path(c,[[headX-trail,headY-trail*h/w*.66+(i-3)*6],[headX,headY]],{stroke:"#ffba82",width:3});
  }
  c.globalAlpha=1;
  circle(c,headX,headY,9,"#fff6d0");
  ridge(c,f,[[-.12,.92],[.12,.79],[.26,.86],[.4,.71],[.52,.84],[.69,.76],[.89,.82],[1.12,.70]],"#232640");
  ridge(c,f,[[-.12,.98],[.17,.93],[.32,.946],[.53,.879],[.67,.924],[.92,.876],[1.12,.90]],"#101125");
  const x=f.w*.73,y=f.h*.896,d=Math.min(f.w,f.h)*.112;
  c.save();
  c.translate(x,y-d*.45);
  c.rotate(Math.atan2(headY-y,headX-x));
  rect(c,0,-8,d*1.63,16,"#9695b1",3);
  rect(c,d*1.48,-13,12,26,"#f0b47d",3);
  c.restore();
  rect(c,x-d,y-d*.16,d*2,d*.91,"#0d0f20");
  ellipse(c,x,y-d*.15,d,d*.66,"#0d0f20");
  path(c,[[x,y-d*.43],[x+d*.18,y-d*.2],[x+d*.18,y+d*.11]],{stroke:"#e2ac9f",width:2});
  rect(c,x-d*.19,y+d*.25,d*.37,d*.28,burst>.3?"#ffdc92":"#b381a9",1);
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
