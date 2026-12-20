import entries from "./catalog.mjs";
import {duration,paint} from "../engine/scenes.mjs";

const q=id=>document.getElementById(id);
const url=id=>"styles/"+id+"/scene/";
const count=entries.filter(entry=>entry.demo).length;
q("inventory").textContent=count+" runnable demos · "+entries.length+" catalog entries";
paint(q("feature"),"exploded-product",5.1);
const make=(tag,text,parent,cls)=>{
  const element=document.createElement(tag);
  if(text) element.textContent=text;
  if(cls) element.className=cls;
  parent.append(element);
  return element;
};
function mini(parent,width,height){
  const canvas=make("canvas","",parent);
  canvas.width=width; canvas.height=height;
  canvas.setAttribute("aria-hidden","true");
  return canvas;
}
const proofOrder=["paper-cut-out-puppets","chalkboard-drawing","warli-inspired-storytelling","clay-stop-motion","cinematic-3d-narrative"];
const comparison=proofOrder.map(id=>{
  const entry=entries.find(item=>item.id===id);
  const link=make("a","",q("comparison-grid"));
  link.href=url(id);
  const canvas=mini(link,320,180);
  make("span",entry.title,link);
  return {canvas,id};
});
let compareTime=8.4, origin=0, compareHandle=0;
function compareSeek(t){
  compareTime=t;
  comparison.forEach(({id,canvas})=>paint(canvas,id,t));
  q("compare-time").value=t;
  q("compare-output").value=t.toFixed(2)+" s";
}
function comparePause(){
  cancelAnimationFrame(compareHandle);
  compareHandle=0;
  q("compare-play").textContent="Play together ▶";
}
function compareFrame(now){
  const t=Math.min(duration,(now-origin)/1000);
  compareSeek(t);
  if(t>=duration) comparePause();
  else compareHandle=requestAnimationFrame(compareFrame);
}
q("compare-play").addEventListener("click",()=>{
  if(compareHandle){ comparePause(); return; }
  origin=performance.now();
  q("compare-play").textContent="Pause comparison";
  compareHandle=requestAnimationFrame(compareFrame);
});
q("compare-time").addEventListener("input",event=>{
  comparePause();
  compareSeek(Number(event.target.value));
});
compareSeek(compareTime);
for(const [id,key] of [["medium","dimension"],["family","family"]]){
  for(const value of [...new Set(entries.map(entry=>entry[key]))].sort()){
    make("option",value,q(id)).value=value;
  }
}
const form=q("filters");
const results=q("results");
const batch=24;
let shown=0, matches=[];
const lazy=new IntersectionObserver(items=>{
  for(const item of items){
    if(!item.isIntersecting) continue;
    const canvas=item.target;
    paint(canvas,canvas.dataset.id,Number(canvas.dataset.second));
    lazy.unobserve(canvas);
  }
},{rootMargin:"150px"});
function card(entry){
  const el=make("article","",results,"card");
  if(entry.demo){
    const link=make("a","",el);
    link.href=url(entry.id);
    link.setAttribute("aria-label","Play "+entry.title);
    const canvas=mini(link,480,270);
    canvas.dataset.id=entry.id;
    canvas.dataset.second=entry.demo.posterTime;
    lazy.observe(canvas);
  }
  const details=make("div","",el,"card-copy");
  make("p",entry.family+" · "+(entry.demo?"Demo":"Planned"),details,"meta");
  make("h3",entry.title,details);
  make("p",entry.demo?.showcase||entry.motion,details);
  if(entry.reference) make("p","Screenshot reference: "+entry.reference,details);
  if(entry.demo){
    const actions=make("div","",details,"card-links");
    make("a","Play demo ↗",actions).href=url(entry.id);
    make("a","Style instructions",actions).href="styles/"+entry.id+"/SKILL.md";
  }else make("p",entry.dimension+" · "+entry.edition,details,"card-links");
}
function next(){
  matches.slice(shown,shown+batch).forEach(card);
  shown=Math.min(matches.length,shown+batch);
  q("more").hidden=shown>=matches.length;
  q("matches").textContent=matches.length ? "Showing "+shown+" of "+matches.length+" styles" : "No matching styles";
}
function filter(){
  const words=q("query").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const status=q("status").value;
  const medium=q("medium").value, family=q("family").value, edition=q("edition").value;
  matches=entries.filter(e=>{
    const searchable=[e.title,e.family,e.dimension,e.motion,e.use,e.reference].join(" ").toLowerCase();
    return (!status||((status==="demo")===Boolean(e.demo)))&&(!medium||e.dimension===medium)
      &&(!family||e.family===family)&&(!edition||e.edition===edition)&&words.every(word=>searchable.includes(word));
  }).sort((a,b)=>Number(Boolean(b.demo))-Number(Boolean(a.demo))||a.title.localeCompare(b.title));
  lazy.disconnect(); results.replaceChildren(); shown=0; next();
}
form.addEventListener("submit",event=>event.preventDefault());
form.addEventListener("input",event=>{
  if(event.target.id==="query"&&q("query").value.trim()&&q("status").value==="demo") q("status").value="";
  filter();
});
q("more").addEventListener("click",next);
filter();

if(new URLSearchParams(location.search).get("qa")==="1") await import("./qa.mjs");
