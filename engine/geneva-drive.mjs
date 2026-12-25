import {TAU,backdrop,subject,path,circle,rect,random} from "./draw.mjs";
export function genevadrive(c,f){
 const {t}=f,r=random(251225),dark="#111329",gold="#fcb95e",pale="#ffe6ab";
 backdrop(c,f,"#0d122a","#324561");subject(c,f);
 const d=158,radius=d*Math.sin(TAU/8),angle=TAU*(t/3-.5);
 const turn=Math.floor(t/3),local=angle-turn*TAU;
 const engage=Math.max(-TAU/8,Math.min(TAU/8,local));
 const rotation=-turn*TAU/4-Math.atan2(radius*Math.sin(engage),d-radius*Math.cos(engage))-TAU/8;
 const slide=Math.min(3,turn+Number(local>0));
 c.save();c.translate(0,-145);
 rect(c,-162,-89,324,178,gold,18);rect(c,-155,-82,310,164,dark,13);
 for(let j=0;j<54;j++)circle(c,r()*282-141,r()*139-69,1.7,pale);
 circle(c,0,0,62,pale);
 if(slide<3)circle(c,20+slide*35,0,62,dark);
 for(const [x,y,a] of [[-30,-11,10],[-26,16,6],[-9,30,12],[19,-23,15],[38,10,7]])
  if(Math.hypot(x-20-slide*35,y)>62+a||slide===3)circle(c,x,y,a,"#e3b66c");
 const shutter=Math.max(0,1-Math.abs(local)/.78);
 for(const s of [-1,1])rect(c,-129,s===1?67*(1-shutter):-67,258,67*shutter,"#283953");
 c.restore();
 c.translate(0,85);
 circle(c,-79,0,123,dark);circle(c,-79,0,115,"#87423c");
 c.save();c.translate(79,0);c.rotate(rotation);
 circle(c,0,0,115,gold);circle(c,0,0,109,"#30738a");
 for(let i=0;i<4;i++){
  c.rotate(TAU/4);
  path(c,[[44,0],[114,0]],{stroke:dark,width:25});
  circle(c,48,48,21,dark);circle(c,48,48,13,i===1?"#ff7352":pale);
 }
 c.restore();
 path(c,[[-79,0],[-79+radius*Math.cos(angle),radius*Math.sin(angle)]],{stroke:gold,width:12});
 for(const x of [-79,79]){circle(c,x,0,27,dark);circle(c,x,0,16,pale);circle(c,x,0,7,dark)}
 const x=-79+radius*Math.cos(angle),y=radius*Math.sin(angle);
 circle(c,x,y,12,"#ff513a");circle(c,x,y,6,"#fff");
}
