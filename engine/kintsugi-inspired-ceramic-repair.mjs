import {beat,random,TAU,path,circle,backdrop,subject} from "./draw.mjs";
export function kintsugiinspiredceramicrepair(c,f){
 const {t}=f,r=random(2512),navy="#12305b",cream="#fff1ce";
 backdrop(c,f,"#442026","#190e20");subject(c,f,.83+.21*beat(t,.6,5));
 for(let i=0;i<230;i++){
  const y=r()*1300-650;
  path(c,[[-700,y],[80,y+4*r()],[700,y]],{stroke:"#ffba7920",width:r()*2});
 }
 const cracks=Array.from({length:4},(_,i)=>Array.from({length:14},(_,j)=>{
  const a=i*TAU/4-.38,d=j*20,u=j?30*r()-15:0;
  return [d*Math.cos(a)-u*Math.sin(a)-21,d*Math.sin(a)+u*Math.cos(a)+13];
 }));
 for(let i=0;i<4;i++){
  c.save();
  const a=i*TAU/4-.38+.785,p=1-beat(t,.15+i*.55,2.12+i*.62);
  c.translate(64*p*Math.cos(a),64*p*Math.sin(a));c.rotate((i%2?1:-1)*p*.14);
  const mask=[...cracks[i],[520*Math.cos(a),520*Math.sin(a)],...cracks[(i+1)%4].slice().reverse()];
  path(c,mask,{close:true});c.clip();
  circle(c,0,7,202,"#744830");circle(c,0,0,202,cream);c.clip();
  for(const [d,col] of [[198,navy],[194,cream],[188,navy],[169,cream],[163,navy],[161,cream]])circle(c,0,0,d,col);
  for(let j=0;j<80;j++)circle(c,179*Math.cos(TAU*j/80),179*Math.sin(TAU*j/80),j%2?3:6,cream);
  circle(c,44,-59,61,"#da4925");
  for(let j=0;j<6;j++)path(c,[[-169,3*j-72],[-9-j*4,3*j-72]],{stroke:cream,width:2});
  for(let y=-15;y<216;y+=38)for(let x=-200;x<=200;x+=80){
   const u=x+((y+15)/38%2)*40;
   for(let j=0;j<8;j++)circle(c,u,y+60,47-6*j,j%2?"#c4e4da":navy);
  }
  for(let j=0;j<3;j++)for(let k=0;k<6;k++){
   const x=-92+j*32,y=-62-24*j;
   path(c,[[x-17,y-k*.5],[x,y+6-k],[x+13,y-5-k*.5]],{stroke:navy,width:2});
  }
  for(const pts of cracks){
   path(c,pts,{stroke:"#311925",width:5});
   const s=beat(t,4,7)*12,k=Math.floor(s),b=pts[k].map((x,j)=>x+(pts[k+1][j]-x)*(s-k));
   const gold=[...pts.slice(0,k+1),b];
   path(c,gold,{stroke:"#b56a12",width:9});path(c,gold,{stroke:"#ffcf46",width:6});
   path(c,gold,{stroke:"#fff8af",width:2});if(t>4&&t<7)circle(c,...b,7,"#fffce0");
  }
  const x=660*beat(t,6.9,8.6)-330,g=c.createLinearGradient(x-80,-30,x+80,30);
  ["#ffffff00","#ffffff77","#ffffff00"].forEach((v,j)=>g.addColorStop(j/2,v));
  circle(c,0,0,202,g);c.restore();
 }
}
