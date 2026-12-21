import {TAU,beat,mix,random,circle,ellipse,path,texture} from "./draw.mjs";

const pigments = [
  {color:"98,130,155", start:.1, spread:2.7, x:224, y:105, r:280, squash:.52, opacity:.27},
  {color:"194,124,76", start:.35, spread:3.2, x:374, y:126, r:183, squash:.78, opacity:.25},
  {color:"89,147,146", start:3.2, spread:3.7, x:296, y:288, r:282, squash:.44, opacity:.32},
  {color:"56,108,139", start:4.35, spread:3.25, x:212, y:339, r:241, squash:.32, opacity:.33},
  {color:"120,132,143", start:5.1, spread:2.8, x:513, y:366, r:117, squash:.23, opacity:.33}
];

const rng=random(5603);
const fernDetails=Array.from({length:21},()=>[rng(),rng(),rng()]);
const fibres=Array.from({length:44},()=>[rng(),rng(),rng()]);
const mountains=[
  {color:"106,141,155",points:[[0,249],[72,183],[99,194],[179,106],[202,119],[239,168],[271,176],[326,228],[375,211],[442,255]]},
  {color:"74,108,132",points:[[70,260],[178,217],[226,232],[302,182],[389,94],[427,145],[449,152],[479,197],[532,218],[576,258]]},
  {color:"64,101,119",points:[[0,271],[61,240],[118,226],[159,239],[222,250],[281,276],[349,272],[440,266],[513,254],[576,269]]}
];

function bloom(c, t, {color,start,spread,x,y,r,squash,opacity}){
  const wet=beat(t,start,start+spread);
  if(!wet) return;
  const radius=r*mix(.13,1,wet);
  const edge=beat(t,start+spread*.56,start+spread+.8);
  c.save();
  c.translate(x,y); c.scale(1,squash);
  const ink=c.createRadialGradient(0,0,0,0,0,radius);
  const alpha=(strength)=>"rgba("+color+","+strength*opacity*wet+")";
  ink.addColorStop(0,alpha(.71));
  ink.addColorStop(.68,alpha(.65));
  ink.addColorStop(.88,alpha(.37+edge*.3));
  ink.addColorStop(.95,alpha(.13+edge*.39));
  ink.addColorStop(1,alpha(0));
  c.fillStyle=ink; c.fillRect(-radius,-radius,radius*2,radius*2);
  c.restore();
}

function boat(c,x,y,t){
  c.save();c.translate(x,y);c.rotate(Math.sin(t*2.3)*.023);
  path(c,[[-21,4],[21,3],[11,10],[-12,11]],{fill:"#2a3f47"});
  path(c,[[0,-34],[0,2],[18,-2]],{fill:"#e4b173"});
  path(c,[[-2,-26],[-2,1],[-15,0]],{fill:"#f7dfaa"});
  path(c,[[0,-34],[0,2]],{stroke:"#3d564e",width:1});
  c.restore();
}

export function watercolor(c,{w,h,t}){
  c.fillStyle="#c4b8a2";c.fillRect(0,0,w,h);
  const scale=Math.min(w/621,h/461), left=(w-576*scale)/2, top=(h-416*scale)/2;
  c.translate(left,top);c.scale(scale,scale);
  c.fillStyle="#f3ebd7";c.fillRect(0,0,576,416);
  c.save();c.beginPath();c.rect(15,15,546,386);c.clip();
  for(const pigment of pigments) bloom(c,t,pigment);
  c.globalAlpha=beat(t,.62,2.45)*.82;
  circle(c,383,81,33,"#edbf8a");
  c.globalAlpha=1;
  for(const [i,mountain] of mountains.entries()){
    const time=1.0+i*.83;
    const wash=c.createLinearGradient(0,92,0,281);
    wash.addColorStop(0,"rgba("+mountain.color+",.29)");
    wash.addColorStop(.62,"rgba("+mountain.color+",.68)");
    wash.addColorStop(.96,"rgba("+mountain.color+",.17)");
    wash.addColorStop(1,"rgba("+mountain.color+",0)");
    c.globalAlpha=beat(t,time,time+2.5);
    path(c,[...mountain.points,[576,282],[0,282]],{fill:wash});
  }
  c.globalAlpha=beat(t,3.75,6.2)*.6;
  for(const [i,[x,y,a]] of fibres.entries()){
    const length=11+a*52, reflection=340+(x-.5)*268;
    c.fillStyle=i%3===0?"#f9e6b278":"#4d8b9082";
    c.fillRect(reflection,275+y*104,length,1.2+a);
  }
  c.globalAlpha=beat(t,5.45,7.22);
  const boatX=mix(181,335,beat(t,5.5,10));
  ellipse(c,boatX-14,323,41,2.8,"#f9efce85");
  boat(c,boatX,309,t);
  c.globalAlpha=beat(t,6.45,8.7)*.89;
  for(const [i,[u,v,a]] of fernDetails.entries()){
    const x=i%2?24+u*66:555-u*82, y=390-v*57;
    path(c,[[x-5,407],[x,y+20],[x+5,y]],{stroke:"#375b4c",width:1+a*1.7});
    ellipse(c,x+5,y,2+a,6+a*9,"#507255");
  }
  c.globalAlpha=1;
  for(let i=0;i<3;i++){
    const x=441+i*13+(t-7)*8, y=134+i*8+Math.sin(i+t*TAU*.3)*3;
    c.globalAlpha=beat(t,7+i*.18,8+i*.18)*.73;
    path(c,[[x-7,y-2],[x,y+1],[x+7,y-3]],{stroke:"#394957",width:1.35});
  }
  texture(c,{w:576,h:416},"#685d46",.20,3);
  c.restore();
}
