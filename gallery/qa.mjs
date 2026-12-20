import {paint} from "../engine/scenes.mjs";
import entries from "./catalog.mjs";

export async function checkCanvases(){
  const runnable=entries.filter(entry=>entry.demo);
  let snapshots=0;
  const canvas=document.createElement("canvas");
  const ctx=canvas.getContext("2d",{alpha:false,willReadFrequently:true});
  for(const {id,demo} of runnable){
    for(const [width,height] of [[480,270],[270,480]]){
      canvas.width=width;
      canvas.height=height;
      const snapshot=t=>{
        paint(canvas,id,t);
        return ctx.getImageData(0,0,width,height).data;
      };
      const opening=snapshot(0), poster=snapshot(demo.posterTime), ending=snapshot(10);
      const equal=(a,b)=>a.every((value,i)=>value===b[i]);
      if(equal(opening,poster)) throw new Error(id+" static at "+width+"×"+height);
      if(!equal(snapshot(demo.posterTime),poster)||!equal(snapshot(10),ending)){
        throw new Error(id+" non-deterministic at "+width+"×"+height);
      }
      snapshots+=5;
    }
    await new Promise(resolve=>requestAnimationFrame(resolve));
  }
  return {styles:runnable.length,formats:2,snapshots};
}

if(location.search.includes("qa=1")){
  const result=document.createElement("p");
  result.style="position:fixed;bottom:12px;left:12px;padding:12px;background:#284b3b;color:#fff;z-index:50";
  result.setAttribute("role","status");
  result.textContent="Checking Canvas frames…";
  document.body.append(result);
  try{
    const data=await checkCanvases();
    result.textContent="Passed: "+data.styles+" styles, "+data.formats+" formats, "+data.snapshots+" Canvas snapshots.";
  }catch(error){
    result.textContent="Failed: "+error.message;
    throw error;
  }
}
