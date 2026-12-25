import {TAU,beat,random,path,circle,rect,ellipse,backdrop,subject} from "./draw.mjs";
export function pistonandcrankshaft(c,f){
 const {t,w,h}=f,r=random(2512),ink="#202044",rim="#fbd083",coral="#e53c35";
 backdrop(c,f,"#5287b1","#ffdbac");subject(c,f);
 circle(c,w>h?310:-171,w>h?-104:-263,66,"#fff0bd");
 for(let i=0;i<19;i++)ellipse(c,(r()-.5)*960+3*t,r()*250-250,45,7,"#fff2d55a");
 for(const y of [53,106,153])for(let x=-520;x<520;x+=40){
  const a=y+95*r();rect(c,x,a,42,540,["#857b98","#594869",ink][[53,106,153].indexOf(y)]);
  for(let j=0;j<3;j++)rect(c,x+9+j*10,a+12,5,11,r()>.55?rim:ink);
 }
 const cycles=Math.min(t/1.6,4),theta=TAU*cycles,throwR=58,rod=153;
 const pin=[-108+throwR*Math.sin(theta),130+throwR*Math.cos(theta)];
 const wrist=pin[1]-Math.sqrt(rod**2-(pin[0]+108)**2);
 const boost=(Math.floor(cycles)+(.5-.5*Math.cos(Math.min(.5,cycles%1)*TAU)))/4;
 const lift=beat(t,6.4,8.85);
 c.save();c.translate(-14*(1-lift),12*(1-lift));c.scale(1-.08*lift,1-.08*lift);
 const pipe=[[-108,-119],[-108,-148],[-17,-148],[-17,146],[99,146],[99,115]];
 for(const [width,stroke] of [[20,ink],[11,rim]])path(c,pipe,{stroke,width});
 if(cycles%1<.5&&t<6.4){
  const k=cycles%1*10,i=Math.floor(k);
  circle(c,...pipe[i].map((v,j)=>v+(pipe[i+1][j]-v)*(k-i)),8,"#fff");
 }
 rect(c,-157,-124,98,190,ink,13);
 rect(c,-144,-111,72,wrist+111,"#75f2e6",4);
 for(let i=0;i<6;i++)rect(c,-167,-113+26*i,17,9,rim,2);
 circle(c,-108,130,85,ink);circle(c,-108,130,75,rim);circle(c,-108,130,65,"#a64136");
 for(let j=0;j<6;j++)circle(c,-108+46*Math.sin(theta+j*TAU/6),130+46*Math.cos(theta+j*TAU/6),15,ink);
 for(const [width,stroke] of [[28,ink],[18,"#f19e57"]])path(c,[pin,[-108,wrist]],{stroke,width});
 rect(c,-146,wrist-19,76,38,rim,6);
 for(const [x,y] of [pin,[-108,wrist],[-108,130]]){circle(c,x,y,14,ink);circle(c,x,y,7,"#fff1ac")}
 rect(c,52,115,94,15,ink,6);
 c.translate(99+25*lift,115-(w>h?98:205)*lift);
 const d=41+60*boost;
 for(const s of [-1,1])path(c,[[s*17,-15],[s*d*.48,-85]],{stroke:ink,width:4});
 rect(c,-24,-33,48,33,ink,6);rect(c,-26,-33,52,8,rim,3);
 c.translate(0,-62-d);
 for(const [k,col] of [[1,ink],[.95,coral],[.66,"#ffe5a3"],[.32,coral]]){
  c.fillStyle=col;c.beginPath();c.moveTo(0,-d);
  
   c.bezierCurveTo(k*d*1.15,-d,k*d*1.37,d*.21,k*d*.16,d*1.1);
   c.lineTo(-k*d*.16,d*1.1);
  c.bezierCurveTo(-k*d*1.37,d*.21,-k*d*1.15,-d,0,-d);c.fill();
 }
 rect(c,-17,d*1.04,34,12,ink,3);c.restore();
}
