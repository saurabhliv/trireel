import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function flockingsilhouettes(c,f){
 const {t}=f,r=random(2612);
 const ink="#231d3d",sand="#ffebac";
 backdrop(c,f,"#82548a","#ffb872");subject(c,f,1.15-.18*beat(t,0,5));
 circle(c,93,-61,121,sand);
 for(let i=0;i<21;i++)rect(c,r()*1000-520,r()*300-299,25+80*r(),3,"#fff1bb77",2);
 for(let j=0;j<3;j++)for(let i=-6;i<=6;i++)ellipse(c,95*i,183+j*32,112,65+90*r(),["#d67363","#873856",ink][j]);
 rect(c,-510,196,1020,340,ink);
 // Each guide bends around the updraught, then its lateral error damps out to a V.
 for(let i=14;i>=0;i--){
  const side=i%2?-1:1,row=Math.ceil(i/2),phase=r()*TAU;
  const ox=side*(16+row*20)+14*r(),oy=8+56*r();
  function at(u){
   const p=beat(u,-.6,8.9),g=beat(u,3.7,8.5),bend=Math.sin(Math.PI*p);
   return [mix(ox+side*45*bend+18*Math.sin(phase+u*1.4),side*row*31,g),
    mix(oy-215*p+31*Math.sin(phase+2*u)+side*60*bend,-194+row*23,g)];
  }
  const [x,y]=at(t),[a,b]=at(t+.04),flap=Math.sin(10*t+phase);
  const angle=Math.atan2(a-x,Math.max(1.2,y-b));
  c.save();c.translate(x,y);c.rotate(angle);c.scale(i?1:1.42,i?1:1.42);
  for(const k of [-1,1])path(c,[[0,0],[k*8,-6],[k*16,flap*10-2],[k*10,flap*6+2],[k*3,4]],{fill:ink});
  ellipse(c,0,0,3,8,ink);path(c,[[-4,11],[0,4],[4,11]],{fill:ink});c.restore();
 }
}
