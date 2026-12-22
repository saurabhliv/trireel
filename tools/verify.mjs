import assert from "node:assert/strict";
import {access,readFile} from "node:fs/promises";
import entries from "../gallery/catalog.mjs";
import {duration,paint,scenes,threeIDs} from "../engine/scenes.mjs";
import {parseSrt,validateCues} from "./transcript.mjs";

const runnable=entries.filter(entry=>entry.demo);
assert.equal(new Set(entries.map(entry=>entry.family)).size,38);
assert.equal(entries.filter(entry=>entry.reference).length,28);
assert.equal(new Set(entries.map(entry=>entry.id)).size,entries.length);
assert.equal(runnable.length,entries.filter(entry=>entry.edition==="Free starter").length);
const showcases=entries.filter(entry=>entry.preview);
const publicShowcases=JSON.parse(await readFile(new URL("../gallery/showcases.json",import.meta.url),"utf8"));
assert.deepEqual(showcases.map(entry=>entry.id).sort(),publicShowcases.map(entry=>entry.id).sort());
for(const {id,preview,edition,research} of showcases){
  assert.equal(edition,"Full collection");
  assert.ok(research.url.startsWith("https://"));
  assert.deepEqual(Object.keys(preview.formats),["16:9","9:16"]);
  for(const {src,poster} of Object.values(preview.formats)){
    assert.match(src,/^media\/showcases\/[a-z0-9-]+\.(mp4|webm)$/);
    assert.match(poster,/^media\/showcases\/[a-z0-9-]+\.jpg$/);
    const files=await Promise.all([src,poster].map(name=>readFile(new URL("../"+name,import.meta.url))));
    assert.ok(files.every(file=>file.length>1000),id+" has missing media");
  }
}
assert.deepEqual(runnable.map(entry=>entry.id).sort(),Object.keys(scenes).sort());
assert.equal(runnable.filter(entry=>entry.demo.comparison).length,5);
for(const {id,demo,edition} of runnable){
  const path=new URL("../styles/"+id+"/",import.meta.url);
  assert.equal(edition,"Free starter");
  assert.equal(demo.duration,duration);
  assert.deepEqual(demo.formats,["16:9","9:16"]);
  assert.match(demo.renderer,threeIDs.has(id)?/Three.js/:/Canvas 2D/);
  await Promise.all(["SKILL.md","STYLE.md","scene/index.html","demo.json"].map(name=>access(new URL(name,path))));
  const html=await readFile(new URL("scene/index.html",path),"utf8");
  assert.ok(html.includes('data-scene="'+id+'"'));

  for(const [width,height] of [[960,540],[540,960]]){
    function draw(time, inputs={}){
      const operations=[];
      let saves=0;
      const gradient=()=>({addColorStop:(...args)=>operations.push(["stop",...args])});
      const methods={
        save(){saves++;}, restore(){saves--;assert.ok(saves>=0);},
        createLinearGradient:gradient,createRadialGradient:gradient,measureText:text=>({width:text.length*14})
      };
      const context=new Proxy(methods,{
        get(target,key){
          if(key in target) return target[key];
          return (...args)=>{
            for(const arg of args){
              if(typeof arg==="number") assert.ok(Number.isFinite(arg),id+" "+String(key));
            }
            operations.push([key,...args]);
          };
        },
        set(_target,key,value){operations.push([key,typeof value==="object"?"gradient":value]); return true;}
      });
      paint({width,height,getContext:()=>context},id,time,{inputs});
      assert.equal(saves,0);
      assert.ok(operations.length>10);
      return operations;
    }
    for(const time of [0,.5,1,4,6,8.4,10]) assert.deepEqual(draw(time),draw(time),id+" at "+time);
    assert.notDeepEqual(draw(.5),draw(8.4));
    const hasCredit=operations=>operations.some(([op,value])=>op==="fillText"&&value==="Made with TriReel");
    assert.equal(hasCredit(draw(9.8,{credit:true})),true);
    assert.equal(hasCredit(draw(7,{credit:true})),false);
    assert.equal(hasCredit(draw(9.8)),false);
  }
}
assert.deepEqual(parseSrt("1\r\n00:00:00,000 --> 00:00:01,240\r\nएक छोटी शुरुआत\r\n\r\n2\r\n00:00:01,240 --> 00:00:02,000\r\nkeep growing"),[
  {start:0,end:1.24,text:"एक छोटी शुरुआत"},{start:1.24,end:2,text:"keep growing"}
]);
assert.throws(()=>validateCues([{start:0,end:2,text:"a"},{start:1,end:3,text:"b"}]),/overlapping/);
console.log(`Verified ${entries.length} catalog entries, ${showcases.length} video previews, ${runnable.length} scene packages and deterministic draw commands at 7 times in both formats.`);
