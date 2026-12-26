import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function voxelassembly(c,f){
 const {t}=f,r=random(2612);
 const brick=["#ff915a","#e23e42","#9f2549"],chalk=["#fff3d1","#ffc598","#da8283"],slate=["#63839a","#405876","#263657"],light=["#fffcd3","#ffdf62","#ffa32e"];
 backdrop(c,f,"#121734","#755178");subject(c,f,1.08-.10*beat(t,.2,5));
 for(let i=0;i<120;i++)circle(c,r()*1030-515,r()*640-530,r()+.8,"#fff5d9bb");
 circle(c,-158,-141,54,"#ffce91");
 rect(c,-540,68,1080,500,"#144667");
 for(let i=0;i<94;i++)rect(c,r()*1080-540+12*Math.sin(t+i),74+r()*392,13+r()*49,3,"#4584a5",2);
 // Sort within each layer from the far corner. Slide each block into its grid cell.
 const cells=[];
 for(let z=0;z<=12;z++){
  const h=[4,3,2,2,2,1,1,1,1,2,1,1,0][z];
  for(let i=-h;i<=h;i++)for(let j=-h;j<=h;j++){
   if(i*i+j*j>(h+.3)**2)continue;
   const tone=z<2||z===9?slate:z>9&&z<12?(t>=6.42?light:slate):z%4<2||z===12?brick:chalk;
   cells.push({i,j,z,tone});
  }
 }
 cells.sort((a,b)=>a.z-b.z||a.i+a.j-b.i-b.j);
 const lit=beat(t,6.42,8.28);
 if(lit){
  const y=-118;
  path(c,[[0,y],[495*lit,y-66*lit],[495*lit,y+44*lit]],{fill:"#ffe79199"});
 }
 for(const {i,j,z,tone} of cells){
  const start=z*.58+(i+j)*.061-1.49;
  const q=beat(t,start,start+.73);
  if(!q)continue;
  const x=(i-j)*20+(1-q)*Math.sign(i-j||1)*92,y=122+(i+j)*11.547-z*23.094-(1-q)*81;
  c.save();c.translate(x,y);c.scale(q,q);
  path(c,[[-20,0],[0,-11.55],[20,0],[0,11.55]],{fill:tone[0]});
  path(c,[[-20,0],[0,11.55],[0,34.65],[-20,23.1]],{fill:tone[1]});
  path(c,[[20,0],[0,11.55],[0,34.65],[20,23.1]],{fill:tone[2]});
  c.restore();
 }
}
