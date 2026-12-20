import {createServer} from "node:http";
import {createReadStream} from "node:fs";
import {stat} from "node:fs/promises";
import {extname,resolve,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";

const root=fileURLToPath(new URL("../",import.meta.url));
const types={".html":"text/html; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".js":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8",".md":"text/plain; charset=utf-8",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".mp4":"video/mp4",".webm":"video/webm"};
export async function browserSession(callback){
  const server=createServer(async (req,res)=>{
    try{
      const requested=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
      let file=resolve(root,"."+requested);
      if(file!==resolve(root)&&!file.startsWith(root.endsWith(sep)?root:root+sep)){
        res.writeHead(403).end(); return;
      }
      if((await stat(file)).isDirectory()) file=resolve(file,"index.html");
      const stream=createReadStream(file);
      stream.on("error",()=>res.destroy());
      res.setHeader("Content-Type",types[extname(file)]||"application/octet-stream");
      stream.pipe(res);
    }catch{ res.writeHead(404).end(); }
  });
  await new Promise((resolve,reject)=>{
    server.once("error",reject);
    server.listen(0,"127.0.0.1",resolve);
  });
  let browser;
  try{
    browser=await chromium.launch({
      ...(process.env.TRIREEL_CHROME?{executablePath:process.env.TRIREEL_CHROME}:{}),
      args:["--enable-webgl","--use-angle=swiftshader","--enable-unsafe-swiftshader"]
    });
    return await callback(browser,"http://127.0.0.1:"+server.address().port);
  }finally{
    try{ await browser?.close(); }finally{ server.close(); }
  }
}
export async function loadDemo(browser,base,id,aspect,full,renderer){
  const [w,h]=aspect==="9:16"?[540,960]:[960,540];
  const multiplier=full?2:1;
  const page=await browser.newPage({viewport:{width:w*multiplier,height:h*multiplier},deviceScaleFactor:1});
  const params=new URLSearchParams({aspect,capture:"1",t:"0"});
  if(full) params.set("size","full");
  if(renderer) params.set("renderer",renderer);
  await page.goto(base+"/styles/"+id+"/scene/?"+params);
  await page.waitForFunction(()=>window.trireel?.ready===true);
  return page;
}
