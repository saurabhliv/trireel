import {beat,random,TAU,path,circle,backdrop,subject} from "./draw.mjs";
export function radarsweep(c,f){
 const {t}=f,r=random(2512),gold="#ffc05e",mint="#61ffba";
 backdrop(c,f,"#122733","#040f1c");subject(c,f,1.38-.38*beat(t,.25,2));
 const polar=(a,d)=>[d*Math.cos(a),d*Math.sin(a)];
 for(const [d,col] of [[244,"#47717c"],[239,"#101b28"],[217,"#4db8a6"],[214,"#07262d"]])circle(c,0,0,d,col);
 for(let j=0;j<120;j++)path(c,[polar(TAU*j/120,j%5?228:220),polar(TAU*j/120,234)],{stroke:j%30?"#8cb4ad":gold,width:j%30?2:5});
 for(let i=1;i<5;i++){
  c.beginPath();c.arc(0,0,i*42,0,TAU);c.strokeStyle="#295356";c.lineWidth=2;c.stroke();
 }
 for(let j=0;j<12;j++)path(c,[[0,0],polar(TAU*j/12,214)],{stroke:"#295356"});
 for(const [x,y,d] of [[-112,-74,45],[77,127,35],[-63,119,18]]){
  const land=Array.from({length:68},(_,i)=>polar(i*TAU/68,d*(.8+r()*.4)));
  for(const k of [1.3,1])path(c,land.map(([u,v])=>[x+u*k,y+v*k*.73]),{fill:k===1?"#37766b":"#194e50",stroke:"#51947a",close:true});
 }
 const a=4.2+TAU*Math.min(t/2.8,3);
 for(let i=0;i<72;i++){
  c.globalAlpha=.34*(1-i/72);
  path(c,[[0,0],polar(a-i*.017,213),polar(a-(i+1)*.017,213)],{fill:mint});
 }
 c.globalAlpha=1;path(c,[[0,0],polar(a,214)],{stroke:mint,width:4});circle(c,0,0,6,mint);
 const contacts=[[5.1,176],[5.46,133],[5.95,97]];
 for(const [i,[bearing,d]] of contacts.entries()){
  const age=a-(TAU*i+bearing);
  if(age<0)continue;
  const [x,y]=polar(bearing,d);
  if(i)path(c,[polar(...contacts[i-1]),[x,y]],{stroke:gold,width:5});
  circle(c,x,y,i===2?13:9,gold);circle(c,x,y,4,"#fffad4");
  if(age<2){c.globalAlpha=1-age/2;c.beginPath();c.arc(x,y,12+age*18,0,TAU);c.strokeStyle=gold;c.lineWidth=3;c.stroke();c.globalAlpha=1}
  if(i===2)for(const u of [-1,1])for(const v of [-1,1]){
   const k=42-18*beat(t,6.39,6.94);
   path(c,[[x+u*(k-13),y+v*k],[x+u*k,y+v*k],[x+u*k,y+v*(k-13)]],{stroke:gold,width:4});
  }
 }
}
