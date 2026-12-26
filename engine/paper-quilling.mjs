import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function paperquilling(c,f){
 const {t}=f,r=random(2612);
 const teal="#008787",blue="#17508c",gold="#ffaa32",cream="#ffedc6";
 backdrop(c,f,"#fff0ce","#e3b67e");subject(c,f,1.28-(f.w<f.h?.44:.31)*beat(t,0,3.35));
 for(let i=0;i<430;i++)rect(c,r()*1020-510,r()*1000-500,1+r()*7,1,"#8b522f39");
 function curl(x,y,w,h,p,col){
  if(!p)return;
  const pts=[];
  for(let i=0;i<=130;i++){
   const u=i/130,a=u*TAU*3.65;
   const radius=u*(.26+.74*p),pinch=1+.42*Math.sin(-a)*p;
   pts.push([x+radius*w*Math.cos(a)*pinch,y+radius*h*Math.sin(a)]);
  }
  for(const [off,stroke,width] of [[7,"#7c382b45",8],[4,"#82412f",6],[0,col,5],[-2,"#fff9ddbd",1.5]])
   path(c,pts.map(([x,y])=>[x+off*.48,y+off]),{stroke,width});
 }
 c.translate(0,81);
 for(let j=-4;j<=4;j++){
  const n=Math.abs(j),p=beat(t,n*1.02-1.45,n*1.02+1.6);
  c.save();c.rotate(j*.355*p);
  const y=-214*p;
  path(c,[[0,28],[0,y]],{stroke:teal,width:6});
  curl(0,y,36,73,p,n%2?teal:"#15ac90");
  curl(0,y-9,21,37,p,gold);
  curl(0,y-14,12,20,p,blue);
  c.restore();
 }
 for(let j=-3;j<=3;j++){
  c.save();c.rotate(.454*j);
  curl(0,-105,23,40,beat(t,4.7+.36*Math.abs(j),6.6+.36*Math.abs(j)),j%2?"#ea6850":gold);
  c.restore();
 }
 const tilt=.36*(1-beat(t,6.2,8.4));
 c.save();c.rotate(tilt);
 rect(c,-18,-79,37,112,blue,17);
 for(let j=-1;j<=1;j++){
  path(c,[[0,-80],[j*15,-120+5*Math.abs(j)]],{stroke:blue,width:4});
  circle(c,j*15,-120+5*Math.abs(j),6,gold);
 }
 path(c,[[12,-89],[50,-72],[14,-69]],{fill:"#d46724"});
 circle(c,0,-80,26,blue);circle(c,7,-83,11,cream);circle(c,10,-84,6,"#121d49");
 c.restore();
 ellipse(c,0,28,52,66,blue);
 curl(0,25,43,56,1,"#55dedd");curl(0,27,23,34,1,gold);
}
