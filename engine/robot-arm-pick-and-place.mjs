import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function robotarmpickandplace(c,f){
 const {t}=f,r=random(2612);
 const ink="#10263b",cream="#f8e2ad",gold="#ffb54c",mint="#65fcd4";
 backdrop(c,f,"#102438","#385969");subject(c,f);
 for(let j=-8;j<=8;j++){
  rect(c,-500,j*60,1000,2,"#6095a133");rect(c,j*60,-500,2,1000,"#6095a133");
 }
 // Two cells complete the circuit on the destination pallet.
 const stage=Math.min(1,Math.floor(t/3.85)),s=t-stage*3.85;
 const across=beat(s,1,2.9),release=beat(s,3.36,4.34);
 let x=-155+310*across,y=-82+stage*98-69*Math.sin(Math.PI*across);
 if(t>=3.36 && t<4.34){
  const back=beat(t,3.36,4.34);
  x=155-310*back;y=-82+98*back+55*Math.sin(Math.PI*back);
 }
 if(stage===1){x-=125*release;y+=50*release}
 const lit=t>=7;
 for(const side of [-1,1]){
  rect(c,155*side-69,-155,138,243,ink,19);
  for(let j=0;j<2;j++){
   const u=155*side,v=-82+98*j;
   rect(c,u-48,v-37,96,74,"#427487",12);
   rect(c,u-42,v-31,84,62,"#0c182a",9);
   for(const k of [-1,1])circle(c,u+46*k,v,4,cream);
  }
 }
 for(let j=0;j<5;j++)rect(c,99+j*24,-195,15,30,t>7+j*.17?mint:ink,4);
 for(let i=0;i<2;i++){
  const a=t-i*3.85,p=beat(a,1,2.9),u=-155+310*p,v=-82+i*98-69*Math.sin(Math.PI*p);
  rect(c,u-39,v-28,78,56,i?gold:mint,10);
  rect(c,u-30,v-18,60,36,ink,6);
  for(let k=-1;k<=1;k++)rect(c,u+16*k-4,v-11,8,22,i?gold:mint,2);
 }
 // Equal link lengths give a perpendicular offset at the midpoint.
 const dy=y-151,d=Math.hypot(x,dy),offset=Math.sqrt(155**2-d*d/4);
 const elbow=[x/2-dy*offset/d,151+dy/2+x*offset/d];
 const arm=[[0,151],elbow,[x,y]];
 for(const [width,stroke] of [[46,ink],[36,cream],[14,"#ca7046"]])path(c,arm,{stroke,width});
 for(const [u,v] of arm){circle(c,u,v,28,ink);circle(c,u,v,19,gold);circle(c,u,v,9,ink)}
 const close=beat(s,.53,.94)-beat(s,2.95,3.32);
 for(const k of [-1,1]){
  const z=y+k*(46-14*close);
  path(c,[[x,y],[x,z]],{stroke:ink,width:12});
  rect(c,x-29,z-5,58,10,lit?mint:cream,4);
 }
}
