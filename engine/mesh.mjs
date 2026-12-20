const dot = (a,b) => a.reduce((sum,v,i)=>sum+v*b[i],0);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const cross = ([a,b,c],[d,e,f]) => [b*f-c*e,c*d-a*f,a*e-b*d];
const unit = v => v.map(x=>x/(Math.hypot(...v)||1));
const light = unit([-.45,.8,.55]);
const verts=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const cube={verts,faces:[[3,2,1,0],[4,5,6,7],[0,4,7,3],[5,1,2,6],[3,7,6,2],[0,1,5,4]]};
const sphere=(()=>{
  const verts=[],faces=[], bands=10,sides=16;
  for(let row=0;row<=bands;row++){
    const p=Math.PI*row/bands;
    for(let i=0;i<sides;i++){
      const a=2*Math.PI*i/sides;
      verts.push([Math.sin(p)*Math.cos(a),Math.cos(p),Math.sin(p)*Math.sin(a)]);
    }
  }
  for(let j=0;j<bands;j++) for(let i=0;i<sides;i++){
    const a=j*sides+i,b=j*sides+(i+1)%sides;
    faces.push([a,b,b+sides,a+sides]);
  }
  return {verts,faces};
})();
export function box(x,y,z,w,h,d,color,yaw=0){
  return {position:[x,y,z],size:[w,h,d],color,yaw};
}
export function ball(...args){ return {...box(...args),round:true}; }
function shade(color,gain){
  const n=parseInt(color.slice(1),16), rgb=[n>>16,(n>>8)&255,n&255];
  return "rgb("+rgb.map(v=>Math.min(255,Math.round(v*gain))).join(",")+")";
}
export function paintMeshes(c,f,objects,view){
  const {eye,target=[0,1,0],zoom=1,center=.54,ortho=false}=view;
  const forward=unit(sub(target,eye)),right=unit(cross(forward,[0,1,0])),up=cross(right,forward);
  const focal=Math.min(f.w,f.h*1.27)*zoom, distance=Math.hypot(...sub(target,eye));
  function camera(point){
    const rel=sub(point,eye);
    return [dot(rel,right),dot(rel,up),dot(rel,forward)];
  }
  function project([x,y,z]){
    const s=focal/(ortho?distance:z);
    return [f.w*.5+x*s,f.h*center-y*s];
  }
  const polygons=[];
  for(const {round,position,size,yaw,color} of objects){
    const mesh=round?sphere:cube,a=Math.cos(yaw),b=Math.sin(yaw);
    const world=mesh.verts.map(v=>{
      const [x,y,z]=v.map((n,i)=>n*size[i]/2);
      return [position[0]+x*a+z*b,position[1]+y,position[2]+z*a-x*b];
    });
    const points=world.map(camera);
    for(const face of mesh.faces){
      const [p,q,,s]=face.map(i=>world[i]);
      const normal=unit(cross(sub(q,p),sub(s,p)));
      if(dot(normal,sub(eye,p))<=0) continue;
      const vertices=face.map(i=>points[i]);
      if(vertices.some(v=>v[2]<.2)) continue;
      polygons.push({
        vertices:vertices.map(project),
        depth:vertices.reduce((sum,v)=>sum+v[2],0)/vertices.length,
        color:shade(color,.54+Math.max(0,dot(normal,light))*.77)
      });
    }
  }
  c.lineWidth=.65;
  for(const p of polygons.sort((a,b)=>b.depth-a.depth)){
    c.beginPath();
    p.vertices.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.closePath(); c.fillStyle=c.strokeStyle=p.color; c.fill(); c.stroke();
  }
  return point=>project(camera(point));
}
