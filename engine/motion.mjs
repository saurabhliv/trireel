import {TAU, backdrop, beat, circle, clamp, ellipse, fract, grid, label, mix, path, random, rect, subject} from "./draw.mjs";

import {butterflyFlight,concentric,ridge} from "./illustration.mjs";

function title(c,f,heading,sub,color="#eff6ea",muted="#9dbab6"){
  label(c,heading,f.w*.085,f.h*.144,{size:Math.min(58,f.w*.097),color,weight:800});
  label(c,sub,f.w*.087,f.h*.218,{size:Math.min(14,f.w*.034),color:muted,family:"monospace"});
}
export function headline(c,f){
  backdrop(c,f,"#e4edb3","#c0d28b");
  const sweep=beat(f.t,.5,2.8);
  const emblem=Math.min(f.w,f.h)*.235;
  const ex=f.w*.81,ey=f.h*.49;
  circle(c,ex,ey,emblem,"#aebf7d");
  concentric(c,ex,ey,emblem,8,"#536e4233");
  c.save(); c.translate(ex,ey); c.rotate(-1+sweep*.8);
  path(c,[[-emblem*.62,emblem*.62],[emblem*.63,0],[-emblem*.62,-emblem*.62],[-emblem*.33,0]],{fill:"#edf2ca92"});
  c.restore();
  const words=["Make","motion","matter."], fs=Math.min(f.w*.22,f.h*.235), x=f.w*.092;
  label(c,"A STUDY IN KINETIC TYPE",x,f.h*.13,{size:Math.min(15,f.w*.037),color:"#375431",family:"monospace"});
  words.forEach((word,i)=>{
    const p=clamp((f.t-.25-i*.39)/.97), y=f.h*(.32+i*.206);
    c.save();
    c.beginPath(); c.rect(0,y-fs*.59,f.w,fs*1.06); c.clip();
    const overshoot=1+2.7*(p-1)**3+1.7*(p-1)**2;
    label(c,word,x,y+(1-overshoot)*fs*1.29,{size:fs,color:i===1?"#527343":"#172b23",weight:900});
    c.restore();
  });
  rect(c,x,f.h*.893,(f.w-2*x)*beat(f.t,1.5,2.7),2,"#47613c");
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
  backdrop(c,f,"#e5eee8","#ccdcd2");
  title(c,f,"Where time goes","FIELD RESEARCH  /  HOURS","#172f31","#456159");
  const samples=[["Prototype",32],["Research",24],["Editing",18],["Review",13],["Sound",8]];
  const reveal=beat(f.t,3.2,5.3);
  const total=samples.reduce((sum,[,n])=>sum+n,0);
  const statX=f.w*.87;
  c.globalAlpha=reveal;
  label(c,String(Math.round(reveal*total))+" h",statX,f.h*.151,{align:"right",size:Math.min(26,f.w*.047),color:"#196c62"});
  label(c,"TOTAL",statX,f.h*.212,{align:"right",size:Math.min(12,f.w*.026),color:"#34564f",family:"monospace"});
  c.globalAlpha=1;
  const x=f.w*.235,max=f.w*.62;
  for(let i=0;i<=4;i++){
    const gx=x+max*i/4;
    path(c,[[gx,f.h*.303],[gx,f.h*.845]],{stroke:"#42655945",width:1});
    label(c,String(i*8),gx,f.h*.889,{align:"center",size:Math.min(15,f.w*.032),color:"#34564f"});
  }
  samples.forEach(([name,value],i)=>{
    const y=f.h*(.36+i*.106), scale=beat(f.t,.26+i*.22,1.8+i*.22);
    rect(c,x,y-f.h*.025,max,f.h*.05,"#779e9228",5);
    const bar=max*value/32*scale;
    rect(c,x,y-f.h*.025,bar,f.h*.05,i===0?"#196c62":"#609186",5);
    for(let n=1;n<=5;n++) if(n*bar/6>7){
      rect(c,x+n*bar/6,y-f.h*.016,1,f.h*.032,"#d6efdf59");
    }
    label(c,name,x-11,y,{align:"right",size:Math.min(19,f.w*.032),color:"#223c3a"});
    if(scale>.5) label(c,String(Math.round(value*scale)),x+max*value/32*scale+9,y,{size:Math.min(18,f.w*.034),color:"#223c3a"});
  });
}
export function spiro(c,f){
  backdrop(c,f,"#271d3f","#120f27");
  title(c,f,"Rose engine","ROLLING-CIRCLE CURVE","#f1dbf3","#bc9fcf");
  const r=Math.min(f.w*.36,f.h*.30);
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
  path(c,points.slice(0,end),{stroke:g,width:2.2});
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
  title(c,f,"Night crossing","METEORS OVER THE OBSERVATORY","#f1f1f9","#9faad8");
  for(let i=0;i<58;i++){
    c.globalAlpha=.25+.5*(.5+.5*Math.sin(f.t*.86+i));
    circle(c,f.w*fract(i*.618),f.h*(.25+.55*fract(i*.231)),i%5===0?1.8:.95,"#d1d3f8");
  }
  c.globalAlpha=1;
  circle(c,f.w*.82,f.h*.20,Math.min(f.w,f.h)*.042,"#dcc9f4");
  circle(c,f.w*.835,f.h*.191,Math.min(f.w,f.h)*.04,"#151a36");
  for(const [phase,alt,velocity] of comets){
    const length=43+velocity*111, x=fract(phase+f.t*(.085+velocity*.085))*(f.w+length*2)-length*.3;
    const y=f.h*(.33+alt*.45);
    const g=c.createLinearGradient(x-length,y+length*.25,x,y);
    g.addColorStop(0,"#a9baff00"); g.addColorStop(1,alt>.69?"#edb8d8":"#a6d9ff");
    path(c,[[x-length,y+length*.25],[x,y]],{stroke:g,width:1+velocity*1.7});
    circle(c,x,y,1.1+velocity*1.4,"#d5e7ff");
  }
  ridge(c,f,[[-.12,.92],[.12,.79],[.26,.86],[.4,.71],[.52,.84],[.69,.76],[.89,.82],[1.12,.70]],"#232640");
  ridge(c,f,[[-.12,.98],[.17,.93],[.32,.946],[.53,.879],[.67,.924],[.92,.876],[1.12,.90]],"#101125");
  const x=f.w*.73,y=f.h*.896,d=Math.min(f.w,f.h)*.052;
  rect(c,x-d,y-d*.16,d*2,d*.91,"#0d0f20");
  ellipse(c,x,y-d*.15,d,d*.66,"#0d0f20");
  path(c,[[x,y-d*.43],[x+d*.18,y-d*.2],[x+d*.18,y+d*.11]],{stroke:"#e2ac9f",width:2});
  rect(c,x-d*.19,y+d*.25,d*.37,d*.28,"#b381a9",1);
}
export function hub(c,f){
  backdrop(c,f,"#1a4144","#102b31");
  title(c,f,"One to many","SIGNAL DISTRIBUTION");
  const {w,h,t}=f,cx=w*.5,cy=h*.588,rx=Math.min(w*.33,h*.48),ry=h*.242;
  const halo=25+fract(t*.57)*Math.min(w*.18,h*.19);
  concentric(c,cx,cy,halo,2,"#89dcb34a");
  grid(c,w,h,32,"#b6e8d50a");
  ["Capture","Tag","Index","Deliver","Review","Archive"].forEach((node,i)=>{
    const a=i*TAU/6-.10,dx=Math.cos(a)*rx,dy=Math.sin(a)*ry,k=beat(t,.37+i*.20,1.22+i*.21);
    path(c,[[cx,cy],[cx+dx*k,cy+dy*k]],{stroke:"#80d3b784",width:2});
    if(k>.94){
      circle(c,cx+dx,cy+dy,14,"#3f766e");
      circle(c,cx+dx,cy+dy,8,"#c2e5bc");
      rect(c,cx+dx-3,cy+dy-3,6,6,"#2d675e",1);
      label(c,node,cx+dx,cy+dy+(dy>0?24:-23),{align:"center",size:Math.min(17,w*.042),color:"#daebe1"});
      const p=fract(t*.61-i*.16);
      circle(c,cx+dx*p,cy+dy*p,3.8,"#eaf7bc");
    }
  });
  circle(c,cx,cy,30,"#a7dcae"); circle(c,cx,cy,23,"#1a494a");
  label(c,"HUB",cx,cy,{align:"center",color:"#e2f1d7",size:13,family:"monospace"});
}
export function blueprint(c,f){
  backdrop(c,f,"#193e66","#0d2848"); grid(c,f.w,f.h,19,"#91ccf21e"); grid(c,f.w,f.h,95,"#91ccf236");
  title(c,f,"Field station","FLOOR PLAN  /  SCHEMATIC","#e4effe","#9bc7eb");
  subject(c,f,Math.min(f.w/780,f.h/460)); c.translate(0,41);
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
  if(scan>0){
    const y=mix(-103,129,scan);
    path(c,[[-267,y],[245,y]],{stroke:"#9dfef287",width:2});
    circle(c,245,y,3,"#c5ffee");
  }
  [[-4,-178,"12.40 m"],[-76,-22,"WORKSHOP"],[153,-63,"OBSERVATION"],[192,54,"STORE"]]
    .forEach(([x,y,name])=>label(c,name,x,y,{align:"center",size:15,color:"#c5e3f5",family:"monospace"}));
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
  butterflyFlight(c,f,{start:1.2,end:9.9,from:[-.12,.71],to:[1.12,.35],palette:["#f5d283","#de876b","#924c60"]});
  butterflyFlight(c,f,{start:4.2,end:10,from:[1.03,.77],to:[.27,.43],phase:2,palette:["#dbeab9","#91ae89","#344f49"],size:.78});
  c.restore();
}
