import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function anamorphicviewpointreveal(c,f){
 const {t}=f,r=random(2612);
 const navy="#151531",rust="#be392e",fire="#f57429",honey="#ffbd59",cream="#ffe7bb";
 backdrop(c,f,"#12132d","#76537a");subject(c,f,1-(f.w<f.h?.29:.08)*(1-beat(t,1,6)));
 const slide=1-beat(t,.05,7.55),dx=345*slide-48*Math.sin(TAU*slide),dy=77*Math.sin(4*slide);
 for(let i=0;i<150;i++)circle(c,r()*1160-580+dx*.25,r()*1040-520,r()*2+.5,"#ffedbc8a");
 const panels=[];
 // Choose a separate depth for each shard. Back-project its vertices from the marked view.
 function shard(color,...pts){
  const z=.53+1.53*r();
  panels.push({color,z,world:pts.map(([x,y])=>[x*z,y*z])});
 }
 for(const s of [-1,1]){
  const piece=(col,...p)=>shard(col,...p.map(([x,y])=>[s*x,y]));
  piece(rust,[72,-86],[195,-195],[175,28]);
  piece(honey,[103,-81],[173,-155],[158,-9]);
  piece(fire,[0,-116],[93,-88],[187,41],[0,157]);
  piece(cream,[0,157],[56,16],[187,41],[109,113]);
  piece("#ea4624",[0,-116],[56,16],[0,157]);
  piece(honey,[0,-116],[93,-88],[56,16]);
  piece(navy,[43,8],[117,-9],[71,36]);
  piece(cream,[71,6],[86,3],[77,17]);
 }
 shard(navy,[-34,119],[34,119],[0,164]);
 for(const {color,z,world} of panels){
  const projected=world.map(([x,y])=>[(x-dx)/z+dx,(y-dy)/z+dy]);
  path(c,projected.map(([x,y])=>[x+5*slide,y+10*slide]),{fill:"#0e102e50"});
  path(c,projected,{fill:color,stroke:"#281630",width:2,close:true});
 }
 // Sight marks converge on the only view that closes the picture.
 for(const s of [-1,1])for(const k of [-1,1]){
  const x=s*(214+25*slide),y=k*213;
  path(c,[[x-25*s,y],[x,y],[x,y-k*25]],{stroke:slide?cream:honey,width:5});
 }
}
