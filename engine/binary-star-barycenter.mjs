import {TAU,beat,subject,random,circle,path,backdrop} from "./draw.mjs";
export function binarystarbarycenter(c,f){
 const {t,w,h}=f,r=random(2512),rise=beat(t,.7,4),p=Math.min(1,t/8.4);
 const phase=TAU*(p-Math.sin(TAU*p)*.25/TAU),tilt=.056+.944*rise;
 const masses=[5,2],sep=268,colors=["#ff9e38","#4feaff"];
 backdrop(c,f,"#180c32","#040f23");
 for(let i=0;i<400;i++)circle(c,w*r(),h*r(),r()**6*1.6+.35,"#eeeaff98");
 subject(c,f,2.68-1.68*beat(t,0,2.25));
 const pos=(d,a)=>[d*Math.sin(a),d*Math.cos(a)*tilt];
 const radii=masses.map((_,i)=>(i?-1:1)*sep*masses[1-i]/(masses[0]+masses[1]));
 for(const [i,d] of radii.entries()){
  path(c,Array.from({length:201},(_,k)=>pos(d,phase*k/200)),{stroke:colors[i],width:3});
 }
 c.save();c.globalAlpha=rise;
 path(c,radii.map(d=>pos(d,phase)),{stroke:"#bbc4ee",width:1.5});
 for(let j=0;j<48;j++){const a=j*TAU/48;path(c,[pos(224,a),pos(j%4?229:237,a)],{stroke:"#9289b9",width:j%4?1:3})}
 c.rotate(TAU/8);path(c,[[-7,-7],[7,-7],[7,7],[-7,7]],{fill:"#fffdd5"});c.restore();
 for(const i of Math.cos(phase)>0?[1,0]:[0,1]){
  const [x,y]=pos(radii[i],phase),size=i?24:47,col=colors[i];
  const g=c.createRadialGradient(x,y,0,x,y,size*2.35);
  [ [0,"#ffffeb"],[.36,i?"#d4faff":"#ffed9e"],[.42,col],[.44,col+"80"],[1,col+"00"] ].forEach(([k,v])=>g.addColorStop(k,v));
  circle(c,x,y,size*2.35,g);
  for(let j=0;j<135;j++){
   const a=j*TAU/135,b=size*(1.03+.19*r()*(.5+.5*Math.sin(4*t+j)));
   path(c,[[x+size*Math.sin(a),y+size*Math.cos(a)],[x+b*Math.sin(a),y+b*Math.cos(a)]],{stroke:col+"ac",width:2});
  }
  for(let j=0;j<96;j++){
   const a=r()*TAU+t*.23,d=Math.sqrt(r())*size*.84;
   circle(c,x+d*Math.cos(a),y+d*Math.sin(a),r()*size*.09,col+"55");
  }
 }
}
