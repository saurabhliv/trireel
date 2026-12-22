import {TAU,beat,mix,ellipse,rect,circle,path,label,backdrop} from "./draw.mjs";

const phases=12;
const cream="#ffeab7";

function moth(c,x,y,scale,phase){
  const a=phase*TAU/phases;
  c.save();c.translate(x,y+Math.sin(a)*7*scale);c.scale(scale,scale);
  const spread=.19+.81*Math.abs(Math.cos(a*.5));
  for(const side of [-1,1]){
    c.save();c.scale(side*spread,1);
    c.beginPath();c.moveTo(2,-1);c.bezierCurveTo(29,-53,69,-39,48,-8);
    c.bezierCurveTo(51,25,20,31,4,9);c.closePath();
    c.fillStyle="#ca7853";c.fill();
    c.strokeStyle="#5d3737";c.lineWidth=2;c.stroke();
    ellipse(c,35,-15,8,11,"#f6c676");
    ellipse(c,35,-15,3,5,"#623f45");
    path(c,[[8,1],[33,-21],[49,-25]],{stroke:"#f7d699",width:1.8});
    c.restore();
  }
  ellipse(c,0,4,4,17,"#51343c");
  path(c,[[-11,-17],[-5,-11],[0,-10],[5,-11],[11,-17]],{stroke:"#51343c",width:1.8});
  c.restore();
}

function drum(c,angle){
  ellipse(c,0,127,189,23,"#100e21");
  rect(c,-26,86,52,30,"#74614d",6);
  ellipse(c,0,115,89,13,"#b08658");
  ellipse(c,0,0,155,52,"#d79d60");
  ellipse(c,0,0,147,46,"#2d2031");
  for(let i=0;i<phases;i++){
    const a=angle+i*TAU/phases;
    const depth=Math.cos(a);
    if(depth>=0) continue;
    const x=Math.sin(a)*142,y=depth*45,face=Math.abs(depth);
    c.save();c.translate(x,y);
    c.scale(.25+.75*face,.92);
    rect(c,-29,-14,58,36,cream,4);
    moth(c,0,5,.31,i);
    c.restore();
  }
  c.beginPath();c.moveTo(-155,0);
  c.bezierCurveTo(-153,64,153,64,155,0);
  c.lineTo(155,65);
  c.bezierCurveTo(148,118,-148,118,-155,65);
  c.closePath();
  const enamel=c.createLinearGradient(-155,0,155,65);
  enamel.addColorStop(0,"#22253c");enamel.addColorStop(.46,"#655c79");enamel.addColorStop(1,"#252641");
  c.fillStyle=enamel;c.fill();
  for(let i=0;i<phases;i++){
    const a=angle+i*TAU/phases;
    const depth=Math.cos(a);
    if(depth<=0) continue;
    const x=Math.sin(a)*149,y=depth*46;
    rect(c,x-3*depth,y+4,6*depth,24,"#130f20",2);
    circle(c,x,y+40,2.2,"#e9b976");
  }
  path(c,[[-151,58],[-107,77],[-53,89],[0,94],[53,89],[107,77],[151,58]],{stroke:"#b88c60",width:2});
}

export function zoetrope(c,{w,h,t}){
  backdrop(c,{w,h},"#252639","#13162a");
  const portrait=w<h;
  const scale=portrait?w/366:Math.min(w/596,h/438);
  c.translate(w/2,h/2);c.scale(scale,scale);
  const spin=(t+Math.sin(t*.51)*-1.3)*TAU*.78;
  const panel=beat(t,4.05,5.55);
  const x=portrait?0:mix(0,-128,panel);
  const halo=c.createRadialGradient(x,10,25,x,10,198);
  halo.addColorStop(0,"#b5885a55");halo.addColorStop(1,"#b5885a00");
  c.fillStyle=halo;c.fillRect(-298,-215,596,430);
  c.save();c.translate(x,portrait?-135*panel:-4);drum(c,spin);c.restore();
  if(panel){
    if(portrait)c.translate(-158,158);
    c.globalAlpha=panel;
    rect(c,39,-110,237,181,"#8b7056",7);
    rect(c,44,-105,227,171,"#2b2430",5);
    rect(c,59,-75,197,119,cream,4);
    const step=Math.floor(spin/TAU*phases)%phases;
    moth(c,158,-13,1.17,step);
    label(c,"SAMPLED THROUGH A SLIT",157,-90,{align:"center",size:10,color:cream});
    label(c,"POSE "+String(step+1).padStart(2,"0")+" / 12",157,55,{align:"center",size:9,color:cream});
    c.globalAlpha=1;
  }
}
