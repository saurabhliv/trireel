import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function embroiderystitches(c,f){
 const {t}=f,r=random(2612);
 const wood="#9e5738",cream="#fff2c4",red="#ff6057",cloth="#155355";
 backdrop(c,f,"#522f39","#bb7442");subject(c,f,1.04-.04*beat(t,0,3.2));
 rect(c,-29,-251,58,28,"#edbb64",4);
 for(const [rad,col] of [[238,wood],[231,"#fdce83"],[221,wood],[216,cloth]])circle(c,0,0,rad,col);
 for(let i=-26;i<=26;i++){
  const len=Math.sqrt(216**2-(i*8)**2);
  rect(c,i*8,-len,2,len*2,"#3a7472");rect(c,-len,i*8,len*2,2,"#093c474a");
 }
 function heart(u){
  return [156*Math.sin(u)**3,5-10*(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))];
 }
 // Even stitch lengths along a sampled cord.
 const points=[heart(0)];
 for(let i=1;i<=720;i++){
  const a=heart(i*TAU/720),b=points.at(-1);
  if(Math.hypot(a[0]-b[0],a[1]-b[1])>23)points.push(a);
 }
 points.pop();points.push(heart(0));
 const n=points.length-1,progress=n*beat(t,-1.9,8.65);
 for(let i=0;i<Math.min(n,progress);i++){
  const [x,y]=points[i],[u,v]=points[i+1],p=clamp(progress-i);
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  const d=Math.hypot(u-x,v-y),span=d*p;
  const loop=Array.from({length:33},(_,j)=>{
   const a=j*TAU/32;
   return [(1-Math.cos(a))*(span+4)/2,(7+13*(1-p))*Math.sin(a)];
  });
  for(const [off,stroke,width] of [[4,"#082633",8],[0,i%5?red:"#ffb63f",6],[-1,cream,1.6]])
   path(c,loop.map(([x,y])=>[x,y+off]),{stroke,width});
  if(p<1){
   c.translate(span,0);c.rotate(-Math.atan2(v-y,u-x));
   path(c,[[0,0],[34,-12],[76,-25],[65,-61]],{stroke:red,width:5});
   path(c,[[0,0],[65,-61]],{stroke:"#293a40",width:8});
   path(c,[[0,0],[65,-61]],{stroke:"#e6ffff",width:5});
   circle(c,65,-61,5,cream);
  }
  c.restore();
 }
 const knot=beat(t,8.32,8.84);
 for(const s of [-1,1])ellipse(c,18*s*knot,-45,18*knot,12*knot,"#ffb63f");
 circle(c,0,-45,knot*10,red);
}
