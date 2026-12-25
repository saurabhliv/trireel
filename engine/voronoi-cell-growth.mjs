import {random,beat,TAU,backdrop,subject,path,circle,ellipse} from "./draw.mjs";
// Clip a convex polygon to the side of the bisector containing site a.
function nearer(poly,a,b){
 if(a===b)return poly;
 const delta=([x,y])=>(x-a[0])**2+(y-a[1])**2-(x-b[0])**2-(y-b[1])**2;
 const out=[];
 poly.forEach((u,i)=>{
  const v=poly[(i+1)%poly.length],du=delta(u),dv=delta(v);
  if(du<=0)out.push(u);
  if((du<=0)!==(dv<=0))out.push(u.map((x,j)=>x+(v[j]-x)*du/(du-dv)));
 });
 return out;
}
function vault(){
 const r=random(2512),sites=[];
 while(sites.length<48){
  const x=(r()-.5)*360,y=(r()-.5)*360;
  if(Math.hypot(x,y)<173&&sites.every(([u,v])=>Math.hypot(x-u,y-v)>34))sites.push([x,y]);
 }
 const rind=Array.from({length:84},(_,j)=>[187*Math.cos(TAU*j/84),187*Math.sin(TAU*j/84)]);
 return sites.map(a=>({a,poly:sites.reduce((poly,b)=>nearer(poly,a,b),rind),col:["#bc183f","#ec304a","#8b1036","#e71a36"][Math.floor(r()*4)]}));
}
const cells=vault();
if(cells.some(({poly})=>poly.length<3))throw Error("Degenerate fruit cell");
export function voronoicellgrowth(c,f){
 const {t}=f;
 backdrop(c,f,"#0d4140","#082330");subject(c,f,1.07-.12*beat(t,.3,3.8));c.translate(0,15);
 path(c,[[-34,-181],[-51,-235],[-16,-212],[0,-245],[18,-211],[48,-232],[34,-180]],{fill:"#e74239"});
 for(const [d,col] of [[211,"#731533"],[206,"#ee3b38"],[195,"#ffb663"],[190,"#ffdea5"]])circle(c,0,0,d,col);
 for(const {a:[x,y],poly,col} of cells){
  const start=Math.hypot(x,y)*.018-.24;
  const rad=8+88*beat(t,start,start+4.25);
  c.save();path(c,poly,{close:true});c.clip();
  circle(c,x,y,rad,col);c.clip();
  for(let i=0;i<poly.length;i++){
   const [u,v]=poly[i];
   path(c,[[x,y],[u,v],poly[(i+1)%poly.length]],{fill:v<y?"#ffab6b52":"#48002b4a"});
  }
  path(c,poly,{stroke:"#ffe3ae",width:4,close:true});
  const glint=Math.exp(-(((x+y*.38+272-544*beat(t,6.1,8.6))/46)**2));
  ellipse(c,x-4,y-5,4+glint*13,2+glint*7,"#fff2cb");
  c.restore();
 }
}
