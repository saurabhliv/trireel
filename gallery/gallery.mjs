import entries from "./catalog.mjs";
import {duration,paint} from "../engine/scenes.mjs";

const q=id=>document.getElementById(id);
const url=id=>"styles/"+id+"/scene/";
const heroTabs=document.querySelector(".hero-tabs");
const benefits=[...heroTabs.querySelectorAll('[role="tab"]')].map(tab=>{
  const panel=q(tab.getAttribute("aria-controls"));
  return {tab,panel,video:panel.querySelector("video")};
});
let activeBenefit=0;
function showBenefit(index){
  if(activeBenefit===index)return;
  const previous=benefits[activeBenefit];
  previous.video.pause();
  previous.panel.hidden=true;
  previous.tab.tabIndex=-1;
  previous.tab.setAttribute("aria-selected","false");

  const benefit=benefits[index];
  const {tab,panel,video}=benefit;
  const source=video.querySelector("source[data-src]");
  if(source){
    video.poster=video.dataset.poster;
    source.src=source.dataset.src;
    source.removeAttribute("data-src");
    video.load();
  }
  panel.hidden=false;
  tab.tabIndex=0;
  tab.setAttribute("aria-selected","true");
  activeBenefit=index;
}
heroTabs.addEventListener("click",event=>{
  const index=benefits.findIndex(({tab})=>tab===event.target);
  if(index>=0)showBenefit(index);
});
heroTabs.addEventListener("keydown",event=>{
  const n=benefits.length;
  const selected={ArrowLeft:(activeBenefit+n-1)%n,ArrowRight:(activeBenefit+1)%n,Home:0,End:n-1}[event.key];
  if(selected===undefined)return;
  event.preventDefault();
  showBenefit(selected);
  benefits[selected].tab.focus();
});
heroTabs.hidden=false;

const count=entries.filter(entry=>entry.demo).length;
const showcaseCount=entries.filter(entry=>entry.preview).length;
q("inventory").textContent=count+" runnable demos · "+showcaseCount+" video previews · "+entries.length+" catalog entries";
const offline=location.protocol==="file:";
const publicGallery="https://saurabhliv.github.io/trireel/";
const showcaseHref=id=>(offline?publicGallery:"")+"?showcase="+id+"#library";
const player=q("showcase-player"), video=q("showcase-video"), format=q("showcase-format");
let activeShowcase;
function setShowcaseFormat(){
  const media=activeShowcase.preview.formats[format.value];
  const resumeAt=video.currentTime;
  video.pause();
  video.dataset.frame=format.value;
  video.poster=media.poster;
  video.src=media.src;
  video.onloadedmetadata=()=>{
    if(resumeAt) video.currentTime=Math.min(resumeAt,video.duration);
  };
}
function displayShowcase(entry){
  activeShowcase=entry;
  q("showcase-title").textContent=entry.preview.title;
  q("showcase-style").textContent=entry.title+" · Collection preview";
  q("showcase-sound").textContent=entry.preview.audio?"Original soundtrack":"Silent film";
  const ref=q("showcase-reference");
  ref.href=entry.research.url;
  ref.textContent="Technique reference";
  format.value="16:9";
  setShowcaseFormat();
  if(!player.open) player.showModal();
}
format.addEventListener("change",setShowcaseFormat);
player.addEventListener("close",()=>{
  video.onloadedmetadata=null;
  video.pause();
  video.removeAttribute("src");
  video.load();
  const url=new URL(location.href);
  url.searchParams.delete("showcase");
  history.replaceState(null,"",url);
});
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
  comparison.forEach(({id,canvas})=>paint(canvas,id,t,{inputs:{comparison:true}}));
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
  }else if(entry.preview&&!offline){
    const link=make("a","",el,"poster-link");
    link.href=showcaseHref(entry.id);
    link.setAttribute("aria-label","Watch "+entry.preview.title);
    const image=make("img","",link);
    image.src=entry.preview.formats["16:9"].poster;
    image.loading="lazy";
    image.alt="";
    make("span","▶",link,"play-dot").setAttribute("aria-hidden","true");
    link.addEventListener("click",event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      history.replaceState(null,"",link.href);
      displayShowcase(entry);
    });
  }
  const details=make("div","",el,"card-copy");
  make("p",entry.family+" · "+(entry.demo?"Starter demo":entry.preview?"Collection preview":"Planned"),details,"meta");
  make("h3",entry.title,details);
  make("p",entry.demo?.showcase||entry.preview?.description||entry.motion,details);
  if(entry.reference) make("p","Screenshot reference: "+entry.reference,details);
  if(entry.demo){
    const actions=make("div","",details,"card-links");
    make("a","Play demo ↗",actions).href=url(entry.id);
    make("a","Style instructions",actions).href="styles/"+entry.id+"/SKILL.md";
  }else if(entry.preview){
    const actions=make("div","",details,"card-links");
    make("a",(offline?"Watch online: ":"Watch ")+entry.preview.title,actions).href=showcaseHref(entry.id);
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
    const searchable=[e.title,e.family,e.dimension,e.motion,e.use,e.reference,e.preview?.title,e.preview?.description].join(" ").toLowerCase();
    const type=e.demo?"demo":e.preview?"preview":"planned";
    return (!status||status===type||(status==="watch"&&type!=="planned"))&&(!medium||e.dimension===medium)
      &&(!family||e.family===family)&&(!edition||e.edition===edition)&&words.every(word=>searchable.includes(word));
  }).sort((a,b)=>Number(Boolean(b.preview||b.demo))-Number(Boolean(a.preview||a.demo))||a.title.localeCompare(b.title));
  lazy.disconnect(); results.replaceChildren(); shown=0; next();
}
form.addEventListener("submit",event=>event.preventDefault());
form.addEventListener("input",event=>{
  if(event.target.id==="query"&&q("query").value.trim()&&q("status").value==="watch") q("status").value="";
  filter();
});
q("more").addEventListener("click",next);
filter();
const direct=new URLSearchParams(location.search).get("showcase");
const requested=entries.find(entry=>entry.id===direct&&entry.preview);
if(requested&&!offline) displayShowcase(requested);

if(new URLSearchParams(location.search).get("qa")==="1") await import("./qa.mjs");
