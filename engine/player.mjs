import {duration,paint,threeIDs} from "./scenes.mjs";
import {clamp} from "./draw.mjs";

const query=new URLSearchParams(location.search);
const id=document.body.dataset.scene;
const canvas=document.querySelector("canvas"), slider=document.querySelector("input");
const toggle=document.querySelector("#toggle"), timecode=document.querySelector("output");
const aspect=document.querySelector("#aspect"), status=document.querySelector("#renderer");
const format=(document.body.dataset.portableAspect||query.get("aspect"))==="9:16"?"9:16":"16:9";
const capture=query.has("capture");
document.body.dataset.aspect=format;
const [width,height]=format==="9:16"?[540,960]:[960,540];
const multiplier=query.get("size")==="full"?2:1;
canvas.width=width*multiplier; canvas.height=height*multiplier;
if(capture) document.body.classList.add("capture");
aspect.value=format;
const changeAspect=()=>{
  if(location.href==="about:srcdoc"){
    parent.postMessage({triAspect:{format:aspect.value,time}},"*");
    return;
  }
  const url=new URL(location.href);
  url.searchParams.set("aspect",aspect.value);
  url.searchParams.set("t",String(time));
  location.href=url;
};
aspect.addEventListener("change",changeAspect);

let meshRenderer, renderer="Canvas 2D";
if(threeIDs.has(id)){
  renderer="Canvas software 3D";
  if(query.get("renderer")!=="software"){
    try{
      const module=await import("./three.mjs");
      meshRenderer=module.createThreeRenderer();
      renderer="Three.js";
    }catch(error){
      if(query.get("renderer")==="three") {
        status.textContent="Three.js unavailable: "+error.message;
        throw error;
      }
    }
  }
}
status.textContent=renderer;
let time=0, playing=false, previous=0, handle=0;
function seek(value){
  time=clamp(Number.isFinite(Number(value))?Number(value):0,0,duration);
  paint(canvas,id,time,{meshRenderer,inputs:window.trireel.inputs});
  slider.value=time;
  timecode.value=time.toFixed(2)+" / "+duration.toFixed(2)+" s";
}
function frame(now){
  if(!playing) return;
  if(previous) seek((time+(now-previous)/1000)%duration);
  previous=now;
  handle=requestAnimationFrame(frame);
}
function play(){
  if(playing) return;
  playing=true; previous=0;
  toggle.textContent="Pause";
  handle=requestAnimationFrame(frame);
}
function pause(){
  playing=false;
  cancelAnimationFrame(handle);
  toggle.textContent="Play";
}
toggle.addEventListener("click",()=>playing?pause():play());
slider.addEventListener("input",()=>{ pause(); seek(Number(slider.value)); });
window.trireel={id,format,duration,renderer,inputs:{credit:query.get("credit")==="1"},seek(value){pause(); seek(value);},ready:true};
seek(document.body.dataset.portableTime||query.get("t"));
if(!capture&&!document.body.dataset.portableTime&&!query.has("t")&&!matchMedia("(prefers-reduced-motion: reduce)").matches) play();
