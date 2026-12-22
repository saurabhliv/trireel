import {TAU, beat, circle, ellipse, path, random} from "./draw.mjs";

const goldenAngle = Math.PI * (3 - Math.sqrt(5));

function petal(c, length, width, color, highlight) {
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(-width, -length*.48, -width*.52, -length*.85, 3, -length);
  c.bezierCurveTo(width*.72, -length*.66, width, -length*.42, 0, 0);
  c.fillStyle = color;
  c.fill();
  path(c, [[0,0],[-width*.24,-length*.48],[3,-length*.92]], {fill:highlight});
}

function bee(c, t) {
  const approach = beat(t, 5.8, 8.5);
  const flight = 1 - approach;
  c.save();
  c.translate(56 + flight*(640 + 90*Math.sin(5*t)), -52 + flight*(160*Math.cos(4*t)-68));
  c.rotate(-.55 + flight*Math.sin(t*5));
  ellipse(c, 3, 9, 22, 12, "#2a100e66");
  ellipse(c, 4, 0, 20, 13, "#281627");
  for (const x of [-3,7,16]) ellipse(c,x,0,3.5,x===16?9:13,"#ffb429");
  circle(c,-13,-1,10,"#211729");
  circle(c,-17,-4,2,"#fffbe3");
  for (const side of [-1,1]) {
    path(c,[[-17,0],[-26,side*8],[-29,side*7]],{stroke:"#281627"});
    c.save();
    c.rotate(side*(.45 + (.12 + flight*.48)*Math.sin(42*t)));
    ellipse(c, 12, side*11, 18, 8, "#fffad9ce");
    path(c,[[0,side*9],[24,side*12]],{stroke:"#966c474d",width:1});
    c.restore();
  }
  c.restore();
}

export function sunflower(c,{w,h,t}) {
  const pick = random(734);
  const sky = c.createLinearGradient(0,0,w,h);
  sky.addColorStop(0,"#092e38");
  sky.addColorStop(1,"#287764");
  c.fillStyle = sky;
  c.fillRect(0,0,w,h);
  for(let i=0;i<96;i++){
    circle(c,pick()*w,(pick()*h+18*t)%(h+60)-30,1+pick()**6*24,"#fff59d19");
  }
  c.translate(w/2,h*.47);
  const zoom = 1 + 1.1*(1-beat(t,2,6.8));
  c.scale(zoom,zoom);
  path(c,[[0,0],[8,142],[-13,304],[-5,560]],{stroke:"#749335",width:20});
  for (const side of [-1,1]){
    c.save();
    c.translate(0,side===1?261:210);
    c.rotate(side*(1.27+.04*Math.sin(t*2)));
    petal(c,233,90,"#57923f","#a6bd54");
    c.restore();
  }
  c.rotate(.025*Math.sin(t*1.6));
  for(let i=0;i<55;i++){
    const open = beat(t,2.8+i*.045,4.6+i*.045);
    c.save();
    c.rotate(i*goldenAngle);
    c.translate(0,-88);
    petal(c,22+(104+pick()*20)*open,33+pick()*13,i<29?"#ed731a":"#ffb515",i<29?"#ffa619":"#ffe661");
    c.restore();
  }
  circle(c,0,0,118,"#8f3514");
  circle(c,0,0,110,"#3e1a26");
  for(let i=0;i<377;i++){
    const a = i*goldenAngle;
    const r = 5.52*Math.sqrt(i);
    const size = beat(t,-.8+i*.013,.06+i*.013);
    if (!size) break;
    c.save();
    c.rotate(a);
    c.translate(0,-r);
    c.rotate(.5);
    ellipse(c,0,0,4.3*size,5.1*size,i<190?"#a64b20":"#f2901e");
    ellipse(c,0,1,3.4*size,4*size,"#542325");
    circle(c,-1,-2,1.45*size,"#ffd56a");
    c.restore();
  }
  bee(c,t);
}
