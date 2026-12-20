import * as THREE from "../node_modules/three/build/three.module.js";

export function createThreeRenderer(){
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
  const scene=new THREE.Scene();
  const box=new THREE.BoxGeometry();
  const sphere=new THREE.SphereGeometry(.5,24,16);
  const models=[];
  const ambient=new THREE.HemisphereLight(0xffeedf,0x938399,2.15);
  const key=new THREE.DirectionalLight(0xffefd9,2.65);
  key.position.set(-4,7,5);
  scene.add(ambient,key);
  renderer.setPixelRatio(1);
  return (c,f,objects,{eye,target=[0,1,0],zoom=1,center=.54,ortho=false})=>{
    const focal=Math.min(f.w,f.h*1.27)*zoom;
    const distance=new THREE.Vector3(...eye).distanceTo(new THREE.Vector3(...target));
    const h=f.h*distance/focal,w=f.w*distance/focal;
    const camera=ortho
      ? new THREE.OrthographicCamera(-w/2,w/2,h/2,-h/2,.1,100)
      : new THREE.PerspectiveCamera(2*Math.atan(f.h/(2*focal))*180/Math.PI,f.w/f.h,.1,100);
    camera.position.set(...eye); camera.lookAt(...target);
    camera.updateMatrixWorld();
    if(renderer.domElement.width!==f.w||renderer.domElement.height!==f.h){
      renderer.setSize(f.w,f.h,false);
    }
    for(let i=0;i<Math.max(objects.length,models.length);i++){
      const item=objects[i];
      if(!item){ models[i].visible=false; continue; }
      if(!models[i]){
        models[i]=new THREE.Mesh(box,new THREE.MeshStandardMaterial({roughness:.78}));
        scene.add(models[i]);
      }
      const mesh=models[i];
      mesh.visible=true;
      mesh.geometry=item.round?sphere:box;
      mesh.position.set(...item.position);
      mesh.scale.set(...item.size);
      mesh.rotation.y=item.yaw;
      mesh.material.color.set(item.color);
    }
    renderer.render(scene,camera);
    c.drawImage(renderer.domElement,0,f.h*(center-.5),f.w,f.h);
    return point=>{
      const p=new THREE.Vector3(...point).project(camera);
      return [f.w*(.5+p.x/2),f.h*(center-p.y/2)];
    };
  };
}
