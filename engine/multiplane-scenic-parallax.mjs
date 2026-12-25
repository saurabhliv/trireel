import {beat,circle,ellipse,path,random,subject,rect,backdrop} from "./draw.mjs";
export function multiplanescenicparallax(c,f){
 const {t}=f,p=beat(t,0,7.8),r=random(251225),dark="#212038";
 backdrop(c,f,"#654883","#ffc786");subject(c,f);
 circle(c,155-30*p,-131,88,"#ffdc94");
 for(let k=0;k<3;k++)for(let i=-6;i<12;i++){
  const x=138*i-115*(k+1)*p,y=30+k*61;
  ellipse(c,x,y,168,103+r()*65,["#98607e","#754063","#482645"][k]);
 }
 rect(c,-490,80,980,420,"#7e3940");
 path(c,[[-490,115],[490,115],[490,197],[-490,197]],{fill:"#e79c61"});
 c.save();c.translate(706-568*p,92);
 rect(c,-74,-131,148,164,"#ed9061");rect(c,-53,-70,48,103,dark);
 rect(c,14,-80,43,46,t>7.5?"#fff5a3":dark);
 rect(c,33,-80,5,46,"#ab5048");rect(c,14,-60,43,5,"#ab5048");
 path(c,[[-100,-120],[0,-205],[100,-120]],{fill:dark});c.restore();
 const x=-77+145*p,a=Math.sin(p*50)*(1-beat(p,.92,1));
 c.save();c.translate(x,154-Math.abs(a)*6);
 for(const s of [-1,1])path(c,[[0,-51],[s*a*21,0],[s*a*21+9,0]],{stroke:dark,width:13});
 path(c,[[-4,-106],[-43,-29],[28,-29],[15,-104]],{fill:"#eb2837"});
 circle(c,0,-111,30,"#b91c36");ellipse(c,13,-110,18,20,"#ffcc89");circle(c,21,-112,3,dark);
 path(c,[[0,-91],[-48,-88+a*7],[-60,-106]],{stroke:"#ffbc4e",width:10});c.restore();
 for(let i=-2;i<7;i++){
  const u=312*i-204-809*p;
  path(c,[[u,268],[u+26,-96],[u-65,-203]],{stroke:dark,width:47});
  path(c,[[u+12,2],[u+97,-153]],{stroke:dark,width:24});
  for(let j=0;j<23;j++){
   const v=u+292*r()-142,y=-156-r()*130;
   circle(c,v,y,43+r()*24,j%2?"#7f203b":"#aa3039");
   circle(c,v,y+40,12,"#ff9944");
  }
  ellipse(c,u,306,251,88,dark);
 }
 rect(c,-490,300,980,210,dark);
 const glow=beat(t,7.5,8.5);
 if(glow){c.globalAlpha=glow*.3;circle(c,173,35,50,"#ffe877");c.globalAlpha=1}
}
