import {beat,random,TAU,path,circle,backdrop,subject} from "./draw.mjs";
export function icecrystalgrowth(c,f){
 const {t,w,h}=f,r=random(2512);
 backdrop(c,f,"#100e38","#075883");
 for(let i=0;i<160;i++)circle(c,r()*w,(r()*h+t*(3+r()*8))%h,1+r()**6*19,"#bdeaff25");
 subject(c,f,2.7-1.72*beat(t,.35,5.7)-.18*Math.sin(Math.PI*beat(t,1,5.7)));c.rotate(.22*(1-beat(t,0,7)));
 const ice="#e8ffff",blue="#579de6",front=27+180*beat(t,0,5.6);
 function spear(y,len,thick,angle,split){
  if(len<=0)return;
  c.save();c.translate(0,-y);c.rotate(angle);
  const d=Math.min(thick,len*.4);
  for(const sign of [-1,1])path(c,[[0,0],[sign*d,-d],[sign*d,-len+d],[0,-len]],{fill:sign===1?blue:ice,stroke:"#88e8ff",width:1});
  if(split)for(const s of [-1,1])for(let j=16;j<len-4;j+=13)
   spear(j,Math.min(17,(len-j)*.72),2,s*TAU/6,false);
  c.restore();
 }
 for(let i=0;i<6;i++){
  c.rotate(TAU/6);
  spear(0,front,9,0,false);
  for(const s of [-1,1])for(const [j,len] of [[31,35],[60,19],[84,78],[107,52],[132,41],[162,23]]){
   const birth=[31,60,84,107,132,162].indexOf(j);
   spear(j,len*beat(front,j,j+47)*beat(t,.55+birth*.7,3.15+birth*.87),5,s*TAU/6,len>40);
  }
  const d=front+12*beat(t,5.6,7.3);
  path(c,[[0,-d-11],[12,-d+6],[0,-d+27],[-12,-d+6]],{stroke:ice,fill:"#7bdafa",width:3});
  path(c,[[0,-d-9],[0,-d+22],[10,-d+6]],{fill:ice});
  const a=Math.sin(Math.PI*beat(t,7+i*.15,7.9+i*.15));
  if(a)path(c,[[0,-d-36*a],[4*a,-d-3*a],[26*a,-d],[3*a,-d+3*a],[0,-d+36*a],[-3*a,-d+3*a],[-26*a,-d],[-3*a,-d-3*a]],{fill:"#fffed6"});
 }
 for(const [d,col] of [[33,"#56bde2"],[23,"#12408b"],[12,ice]])
  path(c,Array.from({length:6},(_,j)=>[d*Math.cos(TAU*j/6),d*Math.sin(TAU*j/6)]),{fill:col,close:true,stroke:ice,width:3});
}
