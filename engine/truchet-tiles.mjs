import {beat,random,TAU,rect,circle,backdrop,subject} from "./draw.mjs";
export function truchettiles(c,f){
 const {t,w,h}=f,r=random(2512),s=104;
 backdrop(c,f,"#381421","#1d0d24");
 subject(c,f,1.51-.54*beat(t,0,3.6)+.7*beat(t,5.2,7.9));
 const cols=w>h?8:4,rows=w>h?4:8;
 for(let j=-rows/2;j<rows/2;j++)for(let i=-cols/2;i<cols/2;i++){
  const x=i+.5,y=j+.5,centre=Math.abs(x)+Math.abs(y)===1;
  const flip=centre?x*y<0:r()>.5;
  const start=centre?3.2+(x+y+1)*.42:(4-Math.max(Math.abs(x),Math.abs(y)))*.7+r()*.45;
  const p=beat(t,start,start+1.09),k=1-.328*Math.sin(p*Math.PI);
  c.save();if(!centre)c.globalAlpha=1-.64*beat(t,4,5.8);c.translate(x*s,y*s);c.scale(k,k);c.rotate((Number(flip)+p-1)*TAU/4);
  rect(c,-51,-51,102,102,centre?"#076e76":"#144254",8);
  rect(c,-48,-48,96,96,centre?"#11878a":"#205565",6);
  for(let b=0;b<2;b++){
   c.rotate(Math.PI);
   for(const [radius,color,width] of [[52,"#092b3e",31],[52,"#f4b971",25],[52,"#fff1c0",15],[22,"#e56c4d",10]]){
    c.beginPath();c.arc(-52,-52,radius,0,TAU/4);c.lineWidth=width;c.lineCap="butt";c.strokeStyle=color;c.stroke();
   }
  }
  circle(c,0,0,6,"#f49359");c.restore();
 }
 const p=beat(t,5.15,8.25);
 if(p){
  c.beginPath();c.arc(0,0,52,0,TAU*p);c.strokeStyle="#f2442a";c.lineWidth=19;c.stroke();
  c.lineWidth=6;c.strokeStyle="#ffe568";c.stroke();
  const x=52*Math.cos(TAU*p),y=52*Math.sin(TAU*p);
  circle(c,x,y,14,"#ff5736");circle(c,x,y,9,"#fff7c7");
  for(let i=0;i<8;i++){
   const a=TAU*i/8;
   circle(c,25*Math.sin(a),25*Math.cos(a),7*beat(p,.8,1),"#ffbd5f");
  }
 }
}
