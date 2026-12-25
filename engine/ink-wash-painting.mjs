import {beat,circle,ellipse,path,random,subject,rect} from "./draw.mjs";
export function inkwashpainting(c,f){
 const {t,w,h}=f,r=random(251225),ink="#222722";
 rect(c,0,0,w,h,"#f4ebd6");subject(c,f);
 circle(c,71,-75,110,"#cf5036");
 for(let i=0;i<900;i++)circle(c,960*r()-480,960*r()-480,r()*1.6,"#6d412014");
 function brush(x,y,u,v,d,p,col){
  if(!p)return;
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  const l=Math.hypot(u-x,v-y)*p;
  for(const a of [1.95,1.44,1]){
   c.fillStyle=a===1?col:"#2231211a";c.beginPath();c.moveTo(0,0);
   c.quadraticCurveTo(l*.25,-d*a,l,0);c.quadraticCurveTo(l*.36,d*a,0,0);c.fill();
  }
  c.restore();
 }
 for(let i=0;i<5;i++){
  const x=-386+72*i,dx=i%2?37:-9;
  for(let j=0;j<10;j++){
   const y=520-119*j,u=x+j*dx;
   path(c,[[u,y],[u+dx*.96,y-114]],{stroke:i===4?ink:"#35443a42",width:23-i*2});
   ellipse(c,u,y,15-i,4,i===4?ink:"#576c625a");
  }
 }
 const land=beat(t,4.55,6.6),bend=t<6.6?0:Math.sin((t-6.6)*8)*17*(1-beat(t,6.6,8.6));
 c.save();c.translate(-137,163);c.rotate(bend/195);
 brush(0,0,391,-166,16,beat(t,-.55,1.5),ink);
 for(let j=0;j<4;j++){
  const x=[60,120,280,338][j],y=-x*.42,s=j%2?1:-1;
  brush(x,y,x+s*54,y+37,6,beat(t,1+j*.6,1.6+j*.6),ink);
  for(let i=0;i<6;i++){
   const a=i*.59-.73,start=1.3+j*.62+i*.2;
   brush(x+s*49,y+34,x+s*(51+109*Math.cos(a)),y+36+94*Math.sin(a),14+r()*14,beat(t,start,start+.55),i%2?ink:"#405146cb");
  }
 }
 c.translate(192+560*(1-land),-81-248*(1-land));
 for(const x of [-10,9])path(c,[[x,0],[x+4,-25]],{stroke:ink,width:4});
 path(c,[[20,-49],[97,-24],[81,-16],[20,-26]],{fill:ink});
 ellipse(c,0,-48,47,35,"#fff9e8");circle(c,-30,-78,27,ink);
 path(c,[[-47,-81],[-74,-75],[-48,-70]],{fill:ink});circle(c,-39,-84,5,"#fff");
 c.rotate(-.12+(1-land)*Math.sin(t*24)*.65);
 brush(-17,-62,69,-40-79*(1-land),46,1,"#614434");
 brush(-12,-53,63,-36,22,1,ink);c.restore();
}
