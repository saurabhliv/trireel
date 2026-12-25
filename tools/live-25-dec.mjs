import {chromium} from "playwright";
import assert from "node:assert/strict";
import entries from "../gallery/catalog.mjs";
const browser=await chromium.launch();
const root='https://saurabhliv.github.io/trireel/';
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(root+'?qa=1');
 await page.getByText("Passed: 38 styles, 2 formats, 380 Canvas snapshots.").waitFor({timeout:90000});
 for(const id of ['ink-wash-painting','multiplane-scenic-parallax','pixel-art-character-acting','heat-haze-refraction','geneva-drive']){
 const {title}=entries.find(e=>e.id===id);
 await page.locator('#query').fill(title);
 const link=page.getByRole('link',{name:'Play '+title,exact:true}).first();
 const url=new URL(await link.getAttribute('href'),root);
 assert.equal(url.href,root+'styles/'+id+'/scene/');
 for(const aspect of ['16:9','9:16']){
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});
 await p.goto(url.href+'?aspect='+encodeURIComponent(aspect));
 await p.waitForFunction(a=>window.trireel?.ready&&window.trireel.format===a&&Number(document.querySelector("input").value)>.3,aspect);
 assert.ok(await p.evaluate(()=>{
 const ts=[0,1,2,3,4,5,6,7,8,9],draw=t=>{window.trireel.seek(t);return document.querySelector('canvas').toDataURL()};
 const samples=ts.map(draw);
 return new Set(samples).size>=5&&ts.reverse().every((t,i)=>draw(t)===samples[9-i]);
 }));
 console.log('Verified live playback and repeat seeks',id,aspect);await p.close()
 }
 }
}finally{await browser.close()}
