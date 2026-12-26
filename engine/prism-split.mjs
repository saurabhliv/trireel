import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function prismsplit(c,f){
 const {t}=f,r=random(2612);
 const colors=["#ff534f","#ff942e","#ffe342","#64f99c","#53ddff","#6384ff","#c58aff"];
 backdrop(c,f,"#0c0e22","#322853");subject(c,f,1.04-.08*beat(t,2,6));
 for(let i=0;i<145;i++)circle(c,r()*1100-550,r()*1100-550,1+r()*1.4,"#b7baff70");
 const glass=[[-60,-160],[-161,102],[41,102],[-60,-160]];
 path(c,glass,{fill:"#73cdff38",stroke:"#b4f9ff",width:5});
 path(c,[[-60,-151],[-82,78],[-155,98]],{fill:"#bdefff25"});
 path(c,[[-81,79],[36,97],[-156,97]],{fill:"#dbfcff3d"});
 rect(c,-171,109,219,15,"#968cc9",6);
 // All rays meet the same entry. Solve exit on the right slope for each internal height.
 function beam(a,b,p,col,size){
  if(!p)return;
  const line=[a,b.map((v,j)=>mix(a[j],v,p))];
  path(c,line,{stroke:col+"30",width:size*3});
  path(c,line,{stroke:col,width:size});
 }
 const entry=[-60-101*110/262,-50],start=[-223,-13];
 rect(c,-250,-39,30,56,"#ffb778",8);
 circle(c,-222,-13,17,"#fff5bb");
 beam(start,entry,beat(t,-.9,1.25),"#ffffff",9);
 for(let j=0;j<7;j++){
  const y=-56+j*2,exit=[-60+101*(y+160)/262,y],target=[190,-40+29*j],col=colors[j];
  const p=beat(t,2.45+.55*j,4.05+.55*j),lit=p===1;
  beam(entry,exit,beat(t,1.25,2.6),col,2.8);
  beam(exit,target,p,col,6);
  rect(c,181,target[1]-11,43,22,lit?col:"#5e547b",7);
  circle(c,192,target[1],5,lit?"#fffceb":"#181935");
  if(lit){
   const flash=beat(t,4.05+.55*j,4.8+.55*j);
   circle(c,192,target[1],(1-flash)*23,col+"66");
  }
 }
 const crown=beat(t,7,8.25);
 for(let i=0;i<7;i++){
  const a=i*TAU/7-TAU/4;
  c.save();c.translate(178,-136);c.rotate(a);
  ellipse(c,27*crown,0,crown*22,crown*10,colors[i]);c.restore();
 }
 circle(c,178,-136,14*crown,"#fff");
}
