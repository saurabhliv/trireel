import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function oscilloscopexydrawing(c,f){
 const {t}=f,r=random(2612);
 const shell="#242538",mint="#5affc7",orange="#ff8558",dim="#325459";
 backdrop(c,f,"#412635","#c86b4a");subject(c,f,1.13-.13*beat(t,1,5));
 for(let i=-5;i<=5;i++)rect(c,108*i,-510,4,1020,"#23193244");
 rect(c,-231,-212,462,440,shell,42);
 rect(c,-230,-220,460,438,"#f4b576",42);rect(c,-217,-209,434,415,"#643b42",34);
 rect(c,-205,-198,410,343,shell,30);rect(c,-194,-187,388,320,"#061d27",26);
 const ratio=1+beat(t,1.1,2.7)+beat(t,4.9,6.9),phase=.74+.83*beat(t,2.9,4.7);
 c.save();c.translate(0,-27);
 for(let i=-4;i<=4;i++){
  path(c,[[i*36,-144],[i*36,144]],{stroke:dim});
  path(c,[[-174,i*32],[174,i*32]],{stroke:dim});
 }
 for(let i=-15;i<=15;i++)for(const s of [0,1])rect(c,s?0:i*11,s?i*9:0,3,3,"#83ac99");
 const u=TAU*(.32*t+.14),trace=[];
 for(let i=0;i<=480;i++){
  const a=u-TAU*(1-i/480);
  trace.push([163*Math.sin(2*a),128*Math.sin(ratio*a+phase)]);
 }
 for(const [width,stroke] of [[21,"#23ffbf18"],[11,"#23ffbf39"],[4,mint]])path(c,trace,{stroke,width});
 path(c,trace.slice(-43),{stroke:"#e8fff3",width:6});
 circle(c,...trace.at(-1),8,"white");c.restore();
 for(let j=0;j<2;j++){
  c.save();c.translate(-157+82*j,174);
  for(let k=0;k<11;k++){
   const a=k*.48-2.4;circle(c,30*Math.sin(a),-30*Math.cos(a),2,"#fff1c4");
  }
  circle(c,0,0,24,shell);circle(c,0,0,19,"#414057");
  c.rotate(j?phase*3-4:(ratio-2)*1.8);rect(c,-3,-21,6,19,j?mint:orange);c.restore();
 }
 for(let j=0;j<3;j++)rect(c,-9+38*j,165,27,18,j<ratio-.5?orange:shell,4);
 circle(c,161,174,19,shell);circle(c,161,174,11,ratio===3?mint:orange);
}
