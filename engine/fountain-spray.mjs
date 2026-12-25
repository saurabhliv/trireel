import {TAU,beat,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function fountainspray(c,f){
 const {w,h,t}=f,r=random(2512),night="#101431",gold="#ffc778";
 backdrop(c,f,"#050e2b","#623e71");subject(c,f,1.12-.15*beat(t,.3,5));
 for(let i=0;i<111;i++)circle(c,(r()-.5)*w,(r()-.6)*h,1+r(),gold);
 circle(c,-136,-157,43,"#ffe0b1");
 for(let j=-4;j<=4;j++){
  const x=j*140;
  rect(c,x-74,-89,148,245,night);circle(c,x,-89,74,night);
  rect(c,x-53,-78,106,200,"#372758");circle(c,x,-78,53,"#372758");
  for(let k=-1;k<=1;k++){
   rect(c,x+27*k-6,-81,12,52,"#bb616e",6);
   circle(c,x+27*k,-74,4,gold);
  }
  rect(c,x-69,-83,5,192,"#b98579");
 }
 rect(c,-530,101,1060,480,"#07416a");
 for(let j=0;j<90;j++)rect(c,r()*1060-530+6*Math.sin(j+3*t),107+r()*202,9+r()*30,2,"#57abc390");
 ellipse(c,0,161,241,47,night);ellipse(c,0,155,241,44,gold);ellipse(c,0,153,234,39,"#166193");
 for(let j=0;j<48;j++){
  const x=228*Math.cos(j*TAU/48),y=155+37*Math.sin(j*TAU/48);
  circle(c,x,y,3,"#ec9085");
 }
 rect(c,-36,104,72,55,night,10);rect(c,-46,100,92,14,gold,7);
 // Each launch solves y = 100 - vy * age + gravity * age² / 2.
 for(let i=0;i<6;i++)for(const sign of [-1,1]){
  const start=[-.74,1,2,3.1,4.3,5.55][i],age=t-start;
  if(age<0)continue;
  const vy=335+i*72,g=800,flight=(vy+Math.sqrt(vy*vy+2*g*53))/g;
  const span=211-i*39,colour=i===5?gold:i%2?"#46c6ff":"#82ffed";
  for(let j=0;j<115;j++){
   const u=(age+j*flight/115)%flight,spread=(r()-.5)*25,size=2+r()*2.7;
   if(u>age)continue;
   const x=sign*(span+spread)*u/flight,y=100-vy*u+g*u*u/2;
   circle(c,x,y,size,j%5?colour:"#fffbe1");
  }
  if(age>=flight){
   const k=((age-flight)*2)%1;
   ellipse(c,sign*span,153,9+k*19,3+k*4,colour);
   ellipse(c,sign*span,153,6+k*19,1+k*4,"#166193");
  }
 }
}
