import {spawn} from "node:child_process";
import {mkdir, mkdtemp, readFile, rename, rm, stat, writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {dirname,extname,join,resolve} from "node:path";
import {parseArgs} from "node:util";
import {browserSession,loadDemo} from "./browser.mjs";
import entries from "../gallery/catalog.mjs";
import {validateCues} from "./transcript.mjs";

const {values,positionals}=parseArgs({
  allowPositionals:true,
  options:{
    aspect:{type:"string",default:"16:9"}, fps:{type:"string",default:"30"}, output:{type:"string"},
    renderer:{type:"string"}, audio:{type:"string"}, cues:{type:"string"}, full:{type:"boolean"},
    still:{type:"string"}, help:{type:"boolean"}
  }
});
const [id]=positionals;
if(values.help || !id){
  console.log("Usage: ./render.sh STYLE [--aspect 9:16] [--fps 30] [--full] [--output renders/film.mp4] [--audio voice.wav] [--cues cues.json] [--still SECONDS] [--renderer three|software]");
  process.exit(values.help?0:1);
}
const demo=entries.find(entry=>entry.id===id)?.demo;
if(!demo||positionals.length!==1) throw new Error("Choose one runnable style from the catalog.");
if(!demo.formats.includes(values.aspect)) throw new Error("Choose 16:9 or 9:16.");
const fps=Number(values.fps);
if(!Number.isInteger(fps)||fps<1||fps>60) throw new Error("FPS must be an integer from 1 to 60.");
if(values.renderer&&!["three","software"].includes(values.renderer)) throw new Error("Choose three or software.");
const still=values.still===undefined?undefined:Number(values.still);
if(still!==undefined&&(!Number.isFinite(still)||still<0||still>demo.duration)) throw new Error("Still time falls outside the demo.");
const output=resolve(values.output||("renders/"+id+"-"+values.aspect.replace(":","x")+(still===undefined?".mp4":".png")));
const extension=extname(output).toLowerCase();
if(!(still===undefined?[".mp4",".gif"].includes(extension):extension===".png")){
  throw new Error("Use PNG for a still, or MP4/GIF for a film.");
}
if(values.audio&&extension!==".mp4") throw new Error("Audio requires MP4.");
if(values.audio&&!((await stat(resolve(values.audio))).isFile())) throw new Error("Audio must be a file.");
if(values.cues&&id!=="caption-highlight") throw new Error("Cue overrides currently apply to caption-highlight.");
const cues=values.cues?validateCues(JSON.parse(await readFile(values.cues,"utf8"))):undefined;
if(cues?.at(-1).end>demo.duration) throw new Error("Cue timings exceed the 10-second demo. Extend the scene for longer narration.");

async function encode(args){
  await new Promise((resolve,reject)=>{
    const process=spawn("ffmpeg",args,{stdio:"inherit"});
    process.once("error",reject);
    process.once("close",code=>code===0?resolve():reject(new Error("ffmpeg exited with code "+code)));
  });
}
if(still===undefined) await encode(["-version"]);
await mkdir(dirname(output),{recursive:true});
const temporary=await mkdtemp(join(tmpdir(),"trireel-"));
const staged=await mkdtemp(join(dirname(output),".trireel-"));
try{
  const result=await browserSession(async (browser,base)=>{
    const page=await loadDemo(browser,base,id,values.aspect,values.full,values.renderer);
    await page.evaluate(({cues,credit})=>{
      Object.assign(window.trireel.inputs,{cues,credit});
    },{cues,credit:still===undefined});
    await page.evaluate(()=>document.fonts.ready.then(()=>true));
    const actual=await page.evaluate(()=>window.trireel.renderer);
    const frameCount=still===undefined?Math.ceil(demo.duration*fps):1;
    const start=performance.now();
    for(let i=0;i<frameCount;i++){
      await page.evaluate(t=>window.trireel.seek(t),still??i/fps);
      await page.locator("canvas").screenshot({path:join(temporary,"frame-"+String(i).padStart(6,"0")+".png")});
    }
    const seconds=(performance.now()-start)/1000;
    return {style:id,format:values.aspect,renderer:actual,outputFPS:still===undefined?fps:null,
      frames:frameCount,starterCredit:still===undefined,captureSeconds:Number(seconds.toFixed(3)),captureFPS:Number((frameCount/seconds).toFixed(2)),
      browser:browser.version(),platform:process.platform,architecture:process.arch};
  });
  const artifact=join(staged,"film"+extension);
  if(still!==undefined){
    await writeFile(artifact,await readFile(join(temporary,"frame-000000.png")));
  }else{
    const args=["-v","error","-framerate",String(fps),"-i",join(temporary,"frame-%06d.png")];
    if(extension===".gif"){
      args.push("-filter_complex","[0:v]fps=15,scale=480:-2:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse","-loop","0");
    }else{
      if(values.audio) args.push("-i",resolve(values.audio),"-map","0:v","-map","1:a:0","-af","apad","-c:a","aac");
      args.push("-t",String(demo.duration),"-c:v","libx264","-pix_fmt","yuv420p","-movflags","+faststart");
    }
    await encode([...args,artifact]);
  }
  await writeFile(join(staged,"perf.json"),JSON.stringify(result,null,2)+"\n");
  await rename(artifact,output);
  await rename(join(staged,"perf.json"),output+".perf.json");
  console.log(output);
}finally{
  await Promise.all([temporary,staged].map(path=>rm(path,{recursive:true,force:true})));
}
