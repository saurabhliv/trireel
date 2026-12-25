import {beat,backdrop,path,rect,circle,subject} from "./draw.mjs";
export function heathazerefraction(c,f){
 const {t}=f;
 backdrop(c,f,"#f37948","#fff3a6");subject(c,f);
 circle(c,120,-132,76,"#fff6bf");
 path(c,[[-500,0],[-500,-82],[-280,-46],[-231,-113],[-157,-115],[-98,-45],[89,-18],[280,-86],[315,-69],[490,-98],[490,10]],{fill:"#b84d39"});
 rect(c,-490,0,980,500,"#fa974a");
 const shade=beat(t,4.9,7.9);
 // Sample the distant scene in two-pixel strips. Displace only the hot layer.
 for(let y=-166;y<490;y+=2){
  const power=(1-shade)*beat(y,-170,-28)*(1-beat(y,29,198));
  const u=y+power*(8+6*Math.cos(y*.16-t*6)),x=power*(13*Math.sin(y*.094+t*5)+7*Math.sin(y*.26-t*7));
  const strip=(l,d,col)=>{c.fillStyle=col;c.fillRect(l+x,y,d,2.3)};
  if(u>=0){
   const d=28+u*.92;
   strip(-d,2*d,"#483748");strip(-d,4+u*.07,"#ffe0a1");strip(d-4-u*.07,4+u*.07,"#ffe0a1");
   if(u%70<38)strip(-3-u*.04,6+u*.08,"#ffb349");
   if(u<36)for(let j=-3;j<3;j++)strip(j*d/3,d/3+.6,(j+Math.floor(u/12))%2?"#fff9e4":"#271e32");
  }
  if(u>=-158&&u<15)strip(-41,8,"#211f32");
  if(u>=-151&&u<-53){
   const w=145-Math.abs(u+102)*1.02;
   strip(-33,w,"#f51a2f");strip(-33,12,"#8e1734");
   if(Math.abs(u+103)<18)strip(-1,44,"#fff5c5");
  }
 }
 if(shade)rect(c,-500,490-990*shade,1000,1000,"#362b6838");
 rect(c,-202,19,49,470,"#28243a",6);
 for(let i=0;i<3;i++)path(c,[[-199,45+49*i],[-155,65+49*i],[-155,91+49*i],[-199,71+49*i]],{fill:"#ffedac"});
}
