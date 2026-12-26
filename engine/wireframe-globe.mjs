import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function wireframeglobe(c,f){
 const {t}=f,r=random(2612);
 const ice="#76f9df",amber="#ffab54",night="#091932";
 backdrop(c,f,"#040e22","#143962");subject(c,f,1.13-.13*beat(t,0,3));
 for(let j=0;j<230;j++)circle(c,r()*1030-515,r()*1030-515,r()*1.8+.3,"#cdfafcaf");
 const spin=4.6*(1-beat(t,-1,7.95)),tilt=.53*Math.sin(spin)-.21,R=191;
 circle(c,0,0,R+9,"#327c8c");circle(c,0,0,R+6,night);
 function project(a,b){
  const x=R*Math.cos(b)*Math.sin(a+spin),y=-R*Math.sin(b),z=R*Math.cos(b)*Math.cos(a+spin);
  return [x,y*Math.cos(tilt)-z*Math.sin(tilt),z*Math.cos(tilt)+y*Math.sin(tilt)];
 }
 function wire(fn,col,width){
  let prev=fn(0);
  for(let i=1;i<=72;i++){
   const p=fn(i/72);
   path(c,[prev,p],{stroke:p[2]>0?col:"#183557",width:p[2]>0?width:1.4});
   prev=p;
  }
 }
 for(let j=0;j<18;j++)wire(u=>project(j*TAU/18,(u-.5)*Math.PI),j?ice:amber,j?2:5);
 for(let j=-5;j<=5;j++)wire(u=>project(u*TAU,j*TAU/24),j===1?amber:ice,j===1?5:2);
 const [x,y,z]=project(0,TAU/24);
 if(z>0){circle(c,x,y,15,amber);circle(c,x,y,8,"white")}
 // Fixed sight and projected beacon meet as rotation brakes.
 const v=-10;
 for(const k of [-1,1])for(const s of [-1,1]){
  const u=k*39,w=v+s*39;
  path(c,[[u-k*18,w],[u,w],[u,w-s*18]],{stroke:t>=7.5?ice:"#ff7352",width:6});
 }
 for(let j=0;j<2;j++){
  const p=beat(t,7.05+.5*j,8.5+.5*j);
  if(p>0&&p<1){
   c.save();c.globalAlpha=1-p;circle(c,x,y,18+145*p,"#ffd67f77");c.restore();
  }
 }
}
