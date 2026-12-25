import {TAU,beat,random,circle,rect,path,subject,backdrop} from "./draw.mjs";
export function moirgrating(c,f){
 const {t}=f,r=random(2512),brass="#f0b666",dark="#101c35";
 backdrop(c,f,"#093349","#14122a");
 subject(c,f,1.06-.07*beat(t,0,2.8));
 const pitch=14,angle=.115+.23*beat(t,0,3.5)-.306*beat(t,3.5,8.4);
 for(const [radius,col] of [[245,brass],[241,dark],[218,brass],[211,"#fff3be"]])circle(c,0,0,radius,col);
 c.save();c.clip();
 const sky=c.createLinearGradient(0,-215,0,211);
 ["#f53145","#ff8c44","#ffe186","#40acb2","#107999"].forEach((v,i)=>sky.addColorStop(i/4,v));
 circle(c,0,0,211,sky);
 circle(c,0,-35,87,"#fff8c1");
 for(let i=0;i<40;i++){
  const y=36+i*4.8;
  path(c,[[-211,y],[211,y]],{stroke:"#082e51",width:2});
  const d=(70-r()*40)*(1-i/50);
  path(c,[[-d,y],[d,y]],{stroke:"#ffe38a",width:3});
 }
 for(const a of [0,angle]){
  c.save();c.rotate(a);
  for(let i=-16;i<=16;i++)rect(c,i*pitch+pitch*.25,-212,pitch*.50,424,"#10132b");
  c.restore();
 }
 c.restore();
 for(let i=0;i<96;i++){
  c.rotate(TAU/96);rect(c,-1.5,222,3,i%4?7:14,brass);
 }
 c.rotate(angle);
 for(let j=0;j<2;j++){
  c.rotate(Math.PI);
  path(c,[[-15,-234],[0,-201],[15,-234]],{fill:"#ffefbc",stroke:dark});
  circle(c,0,-230,6,"#ef4535");
 }
}
