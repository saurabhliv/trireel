import {beat, circle, mix, path, random, rect} from "./draw.mjs";

// One column per warp end. True leaves the golden pick visible.
// The two eyes share a contour but catch light on the same side.
function card(x,y){
  const a=Math.abs(x), b=Math.min(25-a,y,54-y);
  if(b<4) return b===0||b===3||(b===1&&(a+y)%2===0);
  const eye=Math.hypot(a-8,y-18);
  if(eye<8) return eye>6||eye<4.9&&eye>2.6||Math.hypot(x-Math.sign(x)*8+1,y-17)<1.2;
  if(y<14 && a<17 && y>=6+(16-a)*.46) return y<9+(16-a)*.46 || (a+y)%4===0;
  if(y<15) return a===0&&y<10||Math.abs(a-7)+Math.abs(y-8)<2;
  if(a<=2&&y>=21&&y<=27) return a<=(27-y)*.48;
  if(y<27) return eye<9 && a>=3||a===16&&y<23;
  if(y===46||y===47) return a<=19;
  if(y>=48) return a<9&&y===49-a%3;
  if(y>=42) return (a===4||a===6||a===8)&&y>=43||a<=9&&a>=3&&y===42
    ||a===16&&y<45;
  if(a>16) return Math.abs(a-19)+Math.abs(y-32)*.6<=1.5;
  if(a>10) return a===16||a===12||((a+y)%5===0&&a>12);
  if(y<29) return a>=4&&a<=10;
  if(y===41) return a<10;
  return a===10||(y+Math.min(a%6,6-a%6)*.75)%4<1.65;
}
const grid=Array.from({length:55},(_,y)=>Array.from({length:51},(_,i)=>card(i-25,y)));

function shuttle(c,x,y,direction){
  c.save();
  c.translate(x,y); c.scale(direction,1);
  const hull=[[-7,0],[-4,-1.55],[3.7,-1.55],[7,0],[4,1.6],[-4,1.6]];
  path(c,hull.map(([u,v])=>[u,v+.48]),{fill:"#110e1caa"});
  path(c,hull,{fill:"#ad4221",stroke:"#52201c",width:.15});
  path(c,hull.slice(0,4),{stroke:"#ffbb69",width:.23});
  rect(c,-4,-.98,7.8,2,"#451b18",1);
  rect(c,-3.5,-.14,6.9,.28,"#ffd980");
  for(let i=-9;i<=9;i++) rect(c,i*.26,-.81,.24,1.62,i%2?"#ffa621":"#ffe787",.11);
  for(const u of [-5,5]) circle(c,u,0,.33,"#ffe3a0");
  c.restore();
}

export function jacquard(c,{w,h,t}){
  const portrait=h>w, rand=random(2312);
  // Two slow picks, time-lapse with groups of picks, then the foot rail.
  const picks=t<1.5?18.38+t*1.08:t<6.5?20+(t-1.5)*5:Math.min(55,45+(t-6.5)*7);
  const row=Math.floor(picks), phase=picks-row, dir=row%2?-1:1;
  const head=dir*mix(-33,33,beat(phase,.04,.91));
  const open=beat(t,.65,3.9), finish=beat(t,5.4,8.3);
  const unit=mix(portrait?21:25,portrait?9:8.3,open)*(1+.11*(open-finish));
  const focus=mix(17,27,open)+3*(open-finish);
  const bg=c.createRadialGradient(w*.5,h*.44,0,w*.5,h*.5,h*.95);
  bg.addColorStop(0,"#79422e"); bg.addColorStop(1,"#130f20");
  rect(c,0,0,w,h,bg);
  c.save();
  c.translate(w/2+8*(1-open)*unit,h/2-focus*unit); c.scale(unit,unit);
  // Walnut side rails with brass inlay and pegs.
  for(const side of [-1,1]){
    c.save(); c.scale(side,1);
    rect(c,28,-70,8,190,"#351d20");
    rect(c,28,-70,6,190,"#82412b");
    rect(c,28,-70,.42,190,"#ffbc77");
    rect(c,33,-70,.25,190,"#d98649");
    for(let i=-5;i<12;i++){
      const y=i*9;
      circle(c,31,y,1.15,"#421c1a"); circle(c,31,y-.18,.83,"#e6a252");
      circle(c,30.8,y-.43,.32,"#fff2af");
    }
    for(let i=0;i<42;i++) rect(c,28.6+rand()*4,-45+rand()*130,.08,rand()*32,"#44182355");
    c.restore();
  }
  rect(c,-25.5,-.5,51,55,"#100f22");
  for(let x=-25;x<=25;x++){
    const high=grid[row]?.[x+25]===false;
    const tone=rand()>.5?"#1c3652":"#182845";
    rect(c,x-.47,-42,.94,139,tone);
    rect(c,x-.31,-42,.15,139,"#57708a70");
    if(high) rect(c,x-.35,row,.68,56,"#426380");
  }
  for(let y=0;y<=Math.min(row,54);y++){
    const active=y===row;
    const weft=y<4||y>50?"#e87239":y<27?"#ffcf60":"#e89737";
    for(let i=0;i<51;i++){
      const x=i-25;
      if(active&&dir*(x-head)>0) continue;
      if(grid[y][i]){
        rect(c,x-.52,y-.45,1.04,.9,weft,.12);
        rect(c,x-.44,y-.34,.88,.21,"#fff2ae",.09);
        rect(c,x-.4,y+.26,.8,.15,"#a5421b88");
      }else{
        rect(c,x-.43,y-.49,.86,.98,"#111d3a",.15);
        rect(c,x-.32,y-.38,.16,.8,"#355477",.08);
      }
    }
  }
  // The selected ends cross in front of the loose pick before it packs.
  if(row<55){
    const lift=1.8*(1-beat(phase,.88,1));
    const edge=dir*-25.5;
    rect(c,Math.min(edge,head),row+lift-.21,Math.abs(head-edge),.42,"#ffe293");
    for(let i=0;i<51;i++) if(!grid[row][i]) rect(c,i-25.35,row-.4,.7,lift+1,"#3d5673");
    shuttle(c,head,row+lift,dir);
  }
  for(const y of [-2.5,57.2]){
    rect(c,-34,y-1.6,68,3.2,"#462125",1);
    rect(c,-34,y-1.55,68,2.3,"#9d5030",1);
    rect(c,-33,y-1.3,66,.43,"#f0a762");
    for(const x of [-28,26]) rect(c,x,y-1.7,2,3.4,"#e7a445",.3);
  }
  const sheen=mix(-50,80,beat(t,7.94,9.06));
  const light=c.createLinearGradient(sheen-9,0,sheen+9,6);
  light.addColorStop(0,"#ffe69f00"); light.addColorStop(.5,"#ffeda94d"); light.addColorStop(1,"#ffe69f00");
  rect(c,-25.5,-.5,51,55,light);
  c.restore();
}
