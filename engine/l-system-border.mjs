import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function lsystemborder(c,f){
 const {t}=f,r=random(2612);
 const gold="#ffba4c",ink="#141e36",mint="#7dddb0",rose="#ff695c";
 backdrop(c,f,"#071835","#234853");subject(c,f);
 for(let i=0;i<95;i++)circle(c,1020*r()-510,1010*r()-505,1+r(),gold+"7d");
 circle(c,0,-21,93,"#ffc870");circle(c,0,-21,84,ink);
 const open=beat(t,6.2,8.5);
 for(let j=0;j<12;j++){
  c.save();c.translate(0,-21);c.rotate(j*TAU/12+open*TAU/6);
  ellipse(c,0,-29*open,10*open,43*open,j%2?rose:gold);c.restore();
 }
 circle(c,0,-21,26,gold);circle(c,0,-21,16,"#a93942");
 // Parallel rewrite, with each bracket restoring location, heading, size and growth time.
 let word="X";
 for(let n=0;n<3;n++)word=word.replaceAll("X","F[+X][-X]FX");
 for(const s of [-1,1]){
  c.save();c.scale(s,1);
  path(c,[[0,188],[164,188],[164,-181],[0,-181]],{stroke:"#ac935b",width:3});
  for(let j=0;j<5;j++){
   let x=164,y=186-j*74,a=0,d=24,start=j*1.14-1;
   const stack=[];
   const p=beat(t,start,start+1.16);
   path(c,[[x,y],[x,y-74*p]],{stroke:gold,width:6});
   for(const sym of word){
    if(sym==="[")stack.push([x,y,a,d,start]);
    if(sym==="]")[x,y,a,d,start]=stack.pop();
    if(sym==="+"||sym==="-"){a+=sym==="+"?.92:-.92;d*=.71}
    if(sym==="F"){
     const u=x+d*Math.sin(a),v=y-d*Math.cos(a),q=beat(t,start,start+.49);
     if(q)path(c,[[x,y],[mix(x,u,q),mix(y,v,q)]],{stroke:mint,width:d*.17});
     x=u;y=v;start+=.32;
    }
    if(sym==="X"){
     const q=beat(t,start,start+.65);
     c.save();c.translate(x,y);c.rotate(a);
     ellipse(c,0,-7*q,4*q,10*q,Math.abs(a)<.2?gold:rose);c.restore();
    }
   }
  }
  for(const k of [-1,1]){
   const p=beat(t,k===1?-.5:5.2,k===1?1.5:7.6);
   path(c,[[164,k===1?188:-181],[164-164*p,k===1?188:-181]],{stroke:mint,width:7});
   for(let j=1;j<=8*p;j++){
    c.save();c.translate(164-19*j,k===1?188:-181);c.rotate(j%2?.64:-.64);
    ellipse(c,0,11*k,7,15,j%2?rose:gold);c.restore();
   }
  }
  c.restore();
 }

 // A visitor lands on the seed and leaves as the centre opens.
 if(t<7.4){
  const a=beat(t,-.5,5.85),b=beat(t,6.22,7.4);
  c.save();c.translate(98*Math.sin(a*TAU)*(1-a)-330*b,131-152*a-290*b);
  c.rotate(.3*Math.sin(t*4)-.5*b);
  for(const k of [-1,1]){
   c.save();c.rotate(k*(1+.37*Math.sin(28*t)));
   ellipse(c,0,-29,13,25,"#e1fff4dc");c.restore();
  }
  ellipse(c,0,0,18,26,ink);ellipse(c,0,0,15,23,gold);
  for(const y of [-7,6])rect(c,-15,y,30,6,ink);
  circle(c,0,-20,13,ink);
  for(const k of [-1,1])circle(c,5*k,-23,2.7,"#fff");
  c.restore();
 }
}
