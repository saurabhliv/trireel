import {random} from "./draw.mjs";
export function pixelartcharacteracting(c,{w,h,t}){
 const r=random(251225),n=Math.floor(t*8),on=n>=48,tap=[16,17,18,32,33,34].includes(n),cheer=n>=52;
 c.translate(w/2,h/2);c.scale(6,6);
 const blue="#15112e",skin="#ffb074",red="#f75359",mint="#5effbd",violet="#513869";
 function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),a,b)}
 box(-80,-80,160,160,blue);box(-80,-80,160,79,on?"#104959":"#302551");
 for(let i=0;i<95;i++)box(r()*160-80,-80*r(),1,1,"#ffde9e");
 for(let i=-80;i<80;i+=7){
  const y=-Math.floor(25*r());
  box(i,y,7,32,blue);for(let j=y+2;j<0;j+=4)box(i+2,j,2,1,r()>.4?violet:"#feb262");
 }
 box(-80,15,160,8,"#b05a52");box(-80,17,160,6,violet);
 // The radio keeps its silhouette across the power change.
 box(31,-24,2,32,"#ced2df");box(30,-25,4,4,blue);
 box(9,-5,30,20,blue);box(10,-4,28,17,"#e87c40");box(12,-2,24,13,"#63284b");
 box(15,0,18,4,on?mint:(n%8<4?red:"#b02e58"));
 for(let j=0;j<5;j++)box(15+4*j,6,2,4,blue);
 if(on)for(let i=0;i<3;i++){
  const d=5+i*5;if(n<67&&i>Math.floor((n-48)%9/3))continue;
  box(32-d,-24-d,d,2,mint);box(32-d,-24-d,2,d,mint);
 }
 const up=cheer?(n<55?10:n<58?3:6):tap?-4:0;
 c.translate(-14,-up);
 box(-10,-1,21,23,red);box(-9,2,5,19,"#9e294d");
 box(-14,-19,26,18,blue);box(-11,-24,19,6,blue);
 box(-8,-16,22,14,skin);box(-4,-4,14,5,skin);
 box(-11,-19,14,6,blue);box(2,-18,7,3,blue);
 box(-15,-14,6,12,violet);box(-14,-11,4,7,on?mint:(n%8<4?red:"#b02e58"));
 for(const x of [2,10])box(x,cheer?-13:-11,2,n%21===9?1:4,blue);
 box(5,-5,5,cheer?3:1,blue);
 for(const s of [-1,1]){
  const reach=tap&&s===1;
  for(let j=0;j<15;j++){
   const y=cheer?2-1.44*j:reach?3-.89*j:s<0?4+.65*j:4+(.48-.85*(n%16>11))*j;
   box(s*(10+j*(reach?1.46:.95))-3,y,7,6,j>=11?skin:red);
  }
 }
 c.translate(14,up);box(-80,16,160,2,"#f58e5c");box(-80,18,160,64,blue);
 if(on)for(let i=0;i<12;i++)box(-36+i*6,33-Math.floor(6+5*Math.sin(i*2+n*.9)),4,2+Math.floor(6+5*Math.sin(i*2+n*.9)),mint);
}
