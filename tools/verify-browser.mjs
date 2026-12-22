import assert from "node:assert/strict";
import {browserSession,loadDemo} from "./browser.mjs";
import entries from "../gallery/catalog.mjs";
import {threeIDs} from "../engine/scenes.mjs";

await browserSession(async (browser,base)=>{
  const gallery=await browser.newPage();
  await gallery.goto(base+"/?qa=1");
  const runnable=entries.filter(entry=>entry.demo).length;
  const previews=entries.filter(entry=>entry.preview).length;
  await gallery.getByText(`Passed: ${runnable} styles, 2 formats, ${runnable*10} Canvas snapshots.`).waitFor();
  async function verifyPages(expected){
    const cards=gallery.locator("#results article");
    const more=gallery.getByRole("button",{name:"Show more styles"});
    let count=await cards.count();
    while(await more.isVisible()){
      await more.click();
      const next=await cards.count();
      assert.ok(next>count && next<=expected,"Each page must add matching styles");
      count=next;
    }
    assert.equal(count,expected);
  }
  await verifyPages(runnable+previews);
  const hero=gallery.getByRole("region",{name:"What you can do with TriReel"});
  const editTab=hero.getByRole("tab",{name:"Edit the scene"});
  const modelTab=hero.getByRole("tab",{name:"Bring your model"});
  const stylesTab=hero.getByRole("tab",{name:"Find your style"});
  assert.equal(await editTab.getAttribute("aria-selected"),"true");
  assert.equal(await hero.locator('source[data-src]').count(),2);
  await modelTab.click();
  assert.equal(await modelTab.getAttribute("aria-selected"),"true");
  assert.match(await hero.getByRole("tabpanel").locator("source").getAttribute("src"),/signal-garden-16x9\.mp4$/);
  await modelTab.press("ArrowRight");
  assert.equal(await stylesTab.getAttribute("aria-selected"),"true");
  assert.match(await hero.getByRole("tabpanel").locator("source").getAttribute("src"),/last-light-16x9\.mp4$/);
  await stylesTab.press("Home");
  assert.equal(await editTab.getAttribute("aria-selected"),"true");
  assert.match(await hero.getByRole("tabpanel").locator("source").getAttribute("src"),/after-the-rain\.mp4$/);

  const signupLink=gallery.getByRole("link",{name:"Get collection updates"});
  const signupUrl=await signupLink.getAttribute("href");
  assert.match(signupUrl,/^https:\/\/docs\.google\.com\/forms\/d\/e\/[^/]+\/viewform$/);
  await gallery.locator("#status").selectOption("preview");
  await verifyPages(previews);
  await gallery.getByRole("link",{name:"Watch Last Light",exact:true}).first().click();
  const player=gallery.getByRole("dialog",{name:"Last Light"});
  await player.waitFor();
  const video=player.locator("video");
  await video.evaluate(media=>{
    if(!media.getAttribute("src")) throw Error("Missing preview source");
  });
  await player.getByLabel("Format").selectOption("9:16");
  assert.match(await video.getAttribute("src"),/last-light-9x16\.(mp4|webm)$/);
  await player.getByRole("button",{name:"Close"}).click();
  await gallery.locator("#status").selectOption("");

  await gallery.locator("#query").fill("watercolor");
  await gallery.getByRole("heading",{name:"Watercolor wash"}).waitFor();
  assert.match(await gallery.locator("#matches").textContent(),/Showing 1 of 1/);
  await gallery.close();
  for(const {id,demo} of entries.filter(entry=>entry.demo)){
    const requiredRenderer=threeIDs.has(id)?"three":undefined;
    for(const format of demo.formats){
      const page=await loadDemo(browser,base,id,format,false,requiredRenderer);
      const result=await page.evaluate(second=>{
        const player=window.trireel;
        const canvas=document.querySelector("canvas");
        player.seek(second); const first=canvas.toDataURL();
        player.seek(0); const opening=canvas.toDataURL();
        player.seek(second); const replay=canvas.toDataURL();
        return {format:player.format,renderer:player.renderer,equal:first===replay,changed:first!==opening};
      },demo.posterTime);
      assert.equal(result.format,format);
      assert.ok(result.equal&&result.changed,id);
      if(requiredRenderer) assert.equal(result.renderer,"Three.js");
      await page.close();
    }
  }
  console.log("Verified served scene playback, browser filtering, and stable framebuffer pixels.");
});
