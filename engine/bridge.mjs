import {TAU,backdrop,beat,circle,ellipse,mix,path,random,texture} from "./draw.mjs";

function seeded(count, seed, size=4){
  const pick=random(seed);
  return Array.from({length:count},()=>Array.from({length:size},pick));
}

function glow(c,x,y,r,color,strength=1,ry=r){
  const g=c.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,color);
  g.addColorStop(.28,color);
  g.addColorStop(1,"#00000000");
  c.save();
  c.translate(x,y); c.scale(1,ry/r); c.globalAlpha*=strength;
  c.fillStyle=g; c.fillRect(-r,-r,2*r,2*r);
  c.restore();
}

function stage(c,f,x,y,s,draw){
  c.save();
  c.translate(f.w*x,f.h*y);
  c.scale(s,s);
  draw();
  c.restore();
}

function bezier(c,points,config={}){
  c.beginPath(); c.moveTo(...points[0]);
  for(const p of points.slice(1)){
    if(p.length===6) c.bezierCurveTo(...p);
    else if(p.length===4) c.quadraticCurveTo(...p);
    else c.lineTo(...p);
  }
  if(config.close!==false) c.closePath();
  if(config.fill){ c.fillStyle=config.fill; c.fill(); }
  if(config.stroke){ c.strokeStyle=config.stroke; c.lineWidth=config.width||1; c.stroke(); }
}

function paper(c,points,fill,elevation=4){
  c.save();
  c.shadowColor="#17171862"; c.shadowOffsetX=elevation*.55; c.shadowOffsetY=elevation; c.shadowBlur=1+elevation*.33;
  path(c,points,{fill});
  c.shadowColor="transparent";
  path(c,points,{stroke:"#fff8df20",width:1,close:true});
  c.restore();
}

function hills(c,w,h,ridges){
  for(const [height,color,seed] of ridges){
    const r=random(seed);
    const points=[[-10,h],[-10,h*height]];
    for(let i=0;i<=33;i++){
      const p=i/33;
      const y=height+(Math.sin(p*9+seed)+Math.sin(p*29+seed)*.25)*.055-r()*.022;
      points.push([w*p,h*y]);
    }
    points.push([w+10,h*height],[w+10,h]);
    path(c,points,{fill:color});
  }
}

function petal(c,x,y,r,tone){
  for(let i=0;i<5;i++){
    const a=i*TAU/5;
    ellipse(c,x+Math.cos(a)*r*.67,y+Math.sin(a)*r*.67,r*.41,r*.33,tone);
  }
  circle(c,x,y,r*.27,"#e4af60");
}

const fibres=seeded(155,5357);
const rust="#bb634d",honey="#dfb47c",river="#79a8aa",dark="#503f41";
function worker(c,x,y,scale,t){
  const set=beat(t,2.1,5.85), release=beat(t,5.85,7.2);
  const shoulder=[17,-66], end=[mix(40,44,set),mix(-73,12,set)];
  const grip=[end[0]-release*25,end[1]-release*14];
  stage(c,{w:1,h:1},x,y,scale,()=>{
    paper(c,[[-25,-49],[-2,-49],[-6,11],[-27,9]],"#584e59",3);
    paper(c,[[3,-50],[24,-48],[30,9],[8,11]],"#63565c",3);
    paper(c,[[-28,4],[-13,4],[-4,16],[-32,15]],dark,2);
    paper(c,[[8,6],[29,5],[41,16],[8,17]],dark,2);
    paper(c,[[-24,-82],[3,-95],[25,-74],[27,-44],[-25,-41]],rust,6);
    paper(c,[[-6,-91],[-4,-71],[18,-72],[20,-84]],"#edc194",2);
    ellipse(c,5,-104,18,19,"#dfa77c");
    paper(c,[[-22,-108],[-14,-126],[14,-129],[25,-112],[36,-111],[35,-103],[-20,-102]],"#cf9a5d",3);
    path(c,[[2,-98],[13,-95],[22,-97]],{stroke:"#754d46",width:2});
    bezier(c,[shoulder,[38,-60,grip[0]-17,grip[1]-4,grip[0],grip[1]]],{stroke:"#8c5146",width:11,close:false});
    path(c,[[grip[0]-4,grip[1]+4],[grip[0]+5,grip[1]+2]],{stroke:"#edbd8e",width:7});
    circle(c,16,-66,3.6,"#e1a775");
  });
}
function pup(c,x,y,s,t){
  const walk=beat(t,7.5,8.35)*(1-beat(t,10.8,11.4)), stride=Math.sin(t*11)*walk;
  stage(c,{w:1,h:1},x,y,s,()=>{
    for(const [i,a] of [-28,-13,15,26].entries()){
      paper(c,[[a,-28],[a+8,-26],[a+stride*(i%2?15:-15),-3],[a-7+stride*(i%2?15:-15),-2]],i%2?"#cf9b65":"#e4b47b",2);
    }
    ellipse(c,-4,-29,36,17,"#d19a65");ellipse(c,29,-38,13,14,"#e4b477");
    paper(c,[[17,-48],[21,-59],[30,-51],[27,-32],[18,-37]],"#754b46",2);
    ellipse(c,40,-35,8,6,"#edc592");circle(c,45,-37,3,dark);circle(c,34,-44,1.8,dark);
    bezier(c,[[-34,-34],[-53,-49,-56,-57+Math.sin(t*9)*7,-45,-59+Math.sin(t*9)*5]],{stroke:"#c88b5d",width:8,close:false});
    path(c,[[19,-35],[19,-26]],{stroke:"#944f4a",width:3});
  });
}

export function paperBridge(c,{w,h,t}){
  t*=1.24;
  const portrait=w<h, s=Math.min(w/412,h/292);
  backdrop(c,{w,h},"#edc78b","#e5aa78");
  glow(c,w*.72,h*.31,Math.min(w,h)*.29,"#ffe3a995",.83);
  circle(c,w*.747,h*.28,Math.min(w,h)*.071,"#f7cd7f");
  hills(c,w,h,[[.38,"#d9927a",7],[.43,"#bc8d82",17],[.49,"#a8a28b",63]]);
  const y=h*.62;
  for(let i=0;i<4;i++){
    const x=w*(.12+i*.061+t*.018),v=h*(.21+.026*Math.sin(t+i*4));
    const wing=7*Math.sin(5*t+i);
    path(c,[[x-12,v+wing],[x,v+3],[x+12,v+wing]],{stroke:"#7a4650",width:2.6});
  }
  paper(c,[[0,y-52],[w*.18,y-61],[w*.35,y-38],[w*.44,y-12],[w*.41,h],[0,h]],"#8b9d86",9);
  paper(c,[[w*.70,y-14],[w*.82,y-56],[w,y-66],[w,h],[w*.72,h]],"#8b9d86",9);
  paper(c,[[0,y+27],[w*.21,y+26],[w*.43,y+33],[w*.60,y+21],[w*.72,y+14],[w,h*.68],[w,h],[0,h]],river,8);
  for(const [a,b,q,r] of fibres){
    const x=a*w,y2=y+30+b*(h-y-30);
    path(c,[[x,y2],[x+12+q*42,y2+Math.sin(t*.8+r*11)*1.6]],{stroke:q>.61?"#e8dbb96e":"#51757960",width:.75+r});
  }
  const x1=w*.31, x2=w*.77;
  for(const [x,v] of [[x1-18*s,-1],[x1+22*s,1],[x2-17*s,-1],[x2+16*s,1]]){
    paper(c,[[x-7*s,y-14],[x+7*s,y-16],[x+13*s,y+66*s],[x-10*s,y+68*s]],"#85624e",5);
    circle(c,x,y+3*s,2.5*s,v<0?"#604a42":"#c28866");
  }
  for(let i=0;i<9;i++){
    if(i===4)continue;
    const x=mix(x1,x2,i/8), width=(x2-x1)/7.6;
    const sag=Math.sin(i/8*Math.PI)*6*s;
    paper(c,[[x-width*.5,y+sag-6*s],[x+width*.43,y+sag-8*s],[x+width*.62,y+sag+11*s],[x-width*.42,y+sag+13*s]],i%2?"#c08e65":"#d7a87b",3);
  }
  const gap=(x1+x2)/2, settle=beat(t,2.1,6.2);
  const workerX=mix(x1,gap-36*s,beat(t,1.2,4.9));
  const reach=beat(t,2.1,5.85);
  const gripX=workerX+mix(40,44,reach)*s*.82;
  const gripY=y-11*s+mix(-73,12,reach)*s*.82;
  stage(c,{w:1,h:1},gripX,gripY+7*s,s,()=>{
    c.rotate(mix(-1.03,0,settle));
    c.scale((x2-x1)/(8*38*s),1);
    paper(c,[[-19,-14],[17,-16],[22,4],[-16,6]],"#eac093",5);
    path(c,[[-14,-6],[13,-8]],{stroke:"#955b4b95",width:1});
  });
  worker(c,workerX,y-11*s,s*.82,t);
  paper(c,[[x1-89*s,y+2*s],[x1-20*s,y-3*s],[x1-23*s,y+10*s],[x1-94*s,y+17*s]],"#b79268",4);
  paper(c,[[x2+12*s,y-3*s],[x2+72*s,y-19*s],[x2+79*s,y-7*s],[x2+10*s,y+12*s]],"#b79268",4);
  const crossing=beat(t,7.5,11.55), dogX=mix(x1-52*s,x2+39*s,crossing);
  const dogY=y+3*s+(Math.sin(crossing*Math.PI)*5-beat(t,10.7,11.55)*7)*s;
  pup(c,dogX,dogY,s*.81,t);
  for(let i=0;i<18;i++){
    const [a,b,q]=fibres[i];
    const x=i%2?w*(.79+a*.19):w*a*.19, yy=h*(.70+b*.30);
    path(c,[[x,yy+16*s],[x+3*s,yy]],{stroke:"#667d6e",width:2});
    petal(c,x+3*s,yy,(3+q*4)*s,i%3?"#e7c890":"#b77066");
  }
  texture(c,{w,h},"#744e3d",portrait?.27:.22,3);
}
