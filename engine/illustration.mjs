import {TAU,circle,ellipse,mix,path} from "./draw.mjs";

export function ridge(c,{w,h},points,fill,drift=0){
  path(c,[[-w*.12,h],...points.map(([x,y])=>[w*x+drift,h*y]),[w*1.12,h]],{fill});
}

export function wings(c,x,y,size,t,palette,heading=0){
  c.save();
  c.translate(x,y);
  c.rotate(heading);
  const flap=.23+.77*Math.abs(Math.cos(t*13));
  for(const side of [-1,1]){
    c.save();
    c.scale(size*side*flap,size);
    c.beginPath();
    c.moveTo(0,1);
    c.bezierCurveTo(4,-13,19,-18,18,-5);
    c.bezierCurveTo(17,2,8,6,0,3);
    c.fillStyle=palette[0]; c.fill();
    c.beginPath();
    c.moveTo(0,3);
    c.bezierCurveTo(10,0,16,11,8,13);
    c.bezierCurveTo(4,13,1,7,0,3);
    c.fillStyle=palette[1]; c.fill();
    const spot=palette[2];
    circle(c,12,-7,2.4,spot);
    circle(c,7,8,1.45,spot);
    c.restore();
  }
  ellipse(c,0,2,size*1.35,size*6,palette[2]);
  c.restore();
}

export function butterflyFlight(c,f,{start,end,from,to,phase=0,palette,size=1}){
  if(f.t<start||f.t>end) return;
  const p=(f.t-start)/(end-start);
  const x=f.w*mix(from[0],to[0],p);
  const y=f.h*mix(from[1],to[1],p)+Math.sin(p*TAU*1.45+phase)*f.h*.042;
  wings(c,x,y,size,f.t+phase,palette,(from[0]>to[0]?-1:1)*.31);
}

export function concentric(c,x,y,r,count,color){
  c.strokeStyle=color;
  for(let i=1;i<=count;i++){
    c.beginPath(); c.arc(x,y,r*i/count,0,TAU); c.stroke();
  }
}
