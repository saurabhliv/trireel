// Original kingfisher composition. Pane shapes stay fixed as the backlight travels.
const tau=Math.PI*2, lerp=(a,b,t)=>a+(b-a)*t, clip=n=>Math.max(0,Math.min(1,n));
const smooth=(t,a,b)=>{const n=clip((t-a)/(b-a));return n*n*(3-2*n);};
function noise(n){return ((Math.imul(161939,n+989)^Math.imul(19181,n+17))>>>0)%1009/1009;}
const palette={
 sky:[36,109,134],sky2:[37,143,162],sky3:[64,91,131],sand:[237,158,77],gold:[253,207,142],
 blue:[42,148,198],dark:[25,75,118],wing:[30,110,157],ice:[181,228,214],orange:[224,100,54],
 yellow:[243,186,75],brass:[160,128,75],reed:[95,124,123],leaf:[73,133,106],mint:[137,178,136],
 pink:[213,132,107],water:[45,110,129],blue2:[76,159,173],violet:[90,71,126]
};
const subject=[
 {c:"wing",p:[[-.34,.54],[-.84,.15],[-.55,.24],[-.13,.49]]},
 {c:"dark",p:[[-.84,.15],[-.67,.37],[-.34,.54],[-.43,.42]]},
 {c:"blue",p:[[-.55,.24],[-.32,.21],[-.13,.49],[-.40,.35]]},
 {c:"sky2",p:[[-.32,.21],[-.23,.39],[.08,.48],[-.13,.49]]},
 {c:"blue",p:[[-.34,.54],[-.13,.49],[.09,.46],[.23,.58],[-.06,.69]]},
 {c:"orange",p:[[-.34,.54],[-.06,.69],[.23,.58],[.37,.67],[.13,.80],[-.16,.74]]},
 {c:"yellow",p:[[-.06,.69],[.11,.676],[.37,.67],[.13,.80]]},
 {c:"ice",p:[[.09,.46],[.27,.43],[.39,.53],[.37,.67],[.23,.58]]},
 {c:"blue",p:[[.27,.43],[.39,.43],[.48,.49],[.39,.53]]},
 {c:"dark",p:[[.39,.53],[.48,.49],[.67,.535],[.48,.56]]},
 {c:"dark",p:[[-.34,.54],[-.17,.735],[-.40,.88],[-.59,.95],[-.47,.72]]},
 {c:"wing",p:[[-.40,.88],[-.17,.735],[-.15,.79],[-.54,1.04],[-.59,.95]]}
];
function windowShape(c){c.beginPath();c.moveTo(-1,2);c.lineTo(-1,.12);c.arc(0,.12,1,Math.PI,0);c.lineTo(1,2);c.closePath();}
function platePath(ctx,points){
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
}
function pane(ctx,points,name,level,id,detail=true){
 const color=palette[name], range=detail?20:8;
 const tint=(factor,light)=>"rgb("+color.map(x=>Math.round(Math.min(255,x*factor+light))).join(",")+")";
 const [x,y]=points[0], [a,b]=points.at(-1);
 const g=ctx.createLinearGradient(x,y,a+.015,b+.02);
 g.addColorStop(0,tint(.245+.76*level,range*.25*level));
 g.addColorStop(.52,tint(.2+.61*level,range*level));
 g.addColorStop(1,tint(.26+.9*level,range*.4*level));
 platePath(ctx,points);ctx.fillStyle=g;ctx.fill();
 if(detail){
  ctx.save();ctx.clip();
  ctx.strokeStyle=tint(.65+level*.48,range*level);ctx.lineWidth=.0025;
  for(let i=0;i<10;i++){
   const d=noise(id*29+i), z=noise(id*43+i+21),u=x+(d-.5)*.73,v=y+(z-.5)*.71;
   ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+.07+d*.13,v+.045);ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle="#211c22";ctx.lineWidth=.014;ctx.stroke();
 }
}
const sky=[];
for(let row=0;row<10;row++){
 const y=-.9+row*.3;
 for(let col=0;col<8;col++){
   const x=-1+col*.25, n=row*8+col;
   const c=y<.8?["sky","sky2","sky3"][Math.floor(noise(n+8)*3)]:["water","blue2","violet"][Math.floor(noise(n+55)*3)];
   const skew=(noise(n+43)-.5)*.075;
   sky.push({c,p:[[x,y],[x+.25,y],[x+.25,y+.3],[x+skew,y+.29]]});
 }
}
const rays=Array.from({length:14},(_,i)=>{
 const a=i*tau/14, b=(i+.82)*tau/14, xy=(r,u)=>[-.39+Math.cos(u)*r,-.255+Math.sin(u)*r];
 return {c:i%2?"gold":"sand",p:[xy(.168,a),xy(.36,a),xy(.27,b),xy(.168,b)]};
});
const reeds=Array.from({length:13},(_,i)=>{
 const x=-.93+i*.151, y=1.02+noise(i+70)*.57;
 return [{c:i%2?"leaf":"mint",p:[[x,2],[x-.045,y+.14],[x+.035,y],[x+.05,2]]},
 {c:"brass",p:[[x-.05,y+.20],[x-.09,y+.01],[x-.025,y-.06],[x+.023,y+.13]]}];
}).flat();
const panes=[...sky,...reeds,...rays,...subject];
const sun=Array.from({length:19},(_,i)=>[-.39+Math.cos(i*tau/19)*.173,-.255+Math.sin(i*tau/19)*.173]);

export function stainedGlass(ctx,{w,h,t:seconds}){
 const t=seconds*1.2;
 const tall=w<h;
 const pull=smooth(t,1.2,6.2);
 const scale=lerp(Math.min(w*.46,h*.63),Math.min(w*.394,h*.231),pull);
 const cx=w*.5, cy=lerp(h*.5-scale*.48,h*(tall?.37:.296),pull);
 const awake=smooth(t,0,9.6), sx=lerp(-.82,.69,smooth(t,1.05,10.9));
 const illumination=(x,y)=>clip(.34+.37*awake+.59*Math.exp(-((x-sx)**2*3+(y-.54)**2*.55)));
 const room=ctx.createLinearGradient(0,0,w,h);
 room.addColorStop(0,"#241d22");room.addColorStop(.54,"#201924");room.addColorStop(1,"#120e16");
 ctx.fillStyle=room;ctx.fillRect(0,0,w,h);
 const aura=ctx.createRadialGradient(cx+sx*scale,cy,scale*.12,cx+sx*scale,cy,scale*2.18);
 aura.addColorStop(0,"rgba(224,156,94,"+(.12+.18*awake)+")");aura.addColorStop(1,"#22203900");
 ctx.fillStyle=aura;ctx.fillRect(0,0,w,h);
 // The kingfisher reappears in the pool of colour below the lead frame.
 const spill=smooth(t,6.3,10.7);
 for(const pane of subject){
  const projected=pane.p.map(([x,y])=>[cx+(x+sx*.36)*scale*1.24,h*.82+(y-.35)*scale*.49]);
  platePath(ctx,projected);
  ctx.fillStyle="rgba("+palette[pane.c].join(",")+","+spill*.75+")";
  ctx.fill();
 }
 for(let i=0;i<16;i++){
  const x=w*(.18+i*.043), y=h*(.81+noise(i+124)*.19);
  const g=ctx.createLinearGradient(cx+sx*scale,h*.74,x,y);
  g.addColorStop(0,"#fff3c400");g.addColorStop(.64,["#9087bf63","#e0af7057","#38b5e452","#de826451"][i%4]);g.addColorStop(1,"#d7ade009");
  platePath(ctx,[[cx+sx*scale+scale*(i%3-1)*.15,h*.72],[x-22,y],[x+61,y],[cx+sx*scale+scale*(i%3)*.17,h*.75]]);
  ctx.fillStyle=g;ctx.globalAlpha=.28+.69*awake;ctx.fill();ctx.globalAlpha=1;
 }
 for(let j=0;j<55;j++){
   const u=noise(j*12);
   const v=(noise(j*37)+1-t*.024)%1;
   ctx.fillStyle="rgba(255,220,159,"+(.15+awake*.6)+")";
   ctx.beginPath();ctx.arc(w*u,h*v,1+noise(j)*1.3,0,tau);ctx.fill();
 }
 ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
 windowShape(ctx);ctx.shadowColor="#050408";ctx.shadowBlur=22;ctx.fillStyle="#0c0a10";ctx.fill();ctx.shadowBlur=0;
 ctx.lineWidth=.18;ctx.strokeStyle="#4c3e4a";ctx.stroke();
 ctx.lineWidth=.102;ctx.strokeStyle="#776173";ctx.stroke();
 windowShape(ctx);ctx.clip();
 for(const [i,glass] of panes.entries()){
  const [x,y]=glass.p[0];pane(ctx,glass.p,glass.c,illumination(x,y),i);
 }
 pane(ctx,sun,"gold",illumination(-.39,-.255),411);
 ctx.fillStyle="#100f17";ctx.beginPath();ctx.arc(.389,.482,.022,0,tau);ctx.fill();
 ctx.fillStyle="#fff0ab";ctx.beginPath();ctx.arc(.395,.479,.006,0,tau);ctx.fill();
 ctx.strokeStyle="#251b24";ctx.lineWidth=.024;
 for(const x of [-.32,.36]){ctx.beginPath();ctx.moveTo(x,-.88);ctx.lineTo(x,2);ctx.stroke();}
 for(const y of [.10,1.00,1.50]){ctx.beginPath();ctx.moveTo(-1,y);ctx.lineTo(1,y);ctx.stroke();}
 windowShape(ctx);ctx.lineWidth=.055;ctx.strokeStyle="#332833";ctx.stroke();
 ctx.restore();
}
