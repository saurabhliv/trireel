import {readFile,writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {resolve} from "node:path";

export function validateCues(input){
  if(!Array.isArray(input)||!input.length) throw new Error("Expected a non-empty cue array.");
  return input.map(({start,end,text},i)=>{
    if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start||
       (i>0&&start<input[i-1].end)||typeof text!=="string"||!text.trim()){
      throw new Error("Invalid or overlapping cue "+(i+1));
    }
    return {start,end,text:text.trim()};
  });
}
export function parseSrt(raw){
  const s=raw.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").trim();
  const stamp=(h,m,s,ms)=>Number(h)*3600+Number(m)*60+Number(s)+Number(ms)/1000;
  const re=/^(\d{2,}):(\d{2}):(\d{2})[,.](\d{3})\s+-->\s+(\d{2,}):(\d{2}):(\d{2})[,.](\d{3})(?:\s.*)?$/;
  return validateCues(s.split(/\n[ \t]*\n/).map((block,i)=>{
    const rows=block.split("\n");
    if(/^\d+$/.test(rows[0].trim())) rows.shift();
    const match=re.exec(rows.shift().trim());
    if(!match) throw new Error("Invalid timecode in cue "+(i+1));
    return {start:stamp(...match.slice(1,5)),end:stamp(...match.slice(5,9)),text:rows.join(" ")};
  }));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [, ,input,output]=process.argv;
  if(!input||!output) throw new Error("Usage: node tools/transcript.mjs narration.srt cues.json");
  await writeFile(output,JSON.stringify(parseSrt(await readFile(input,"utf8")),null,2)+"\n");
}
