import {voxelassembly} from "./voxel-assembly.mjs";
import {wireframeglobe} from "./wireframe-globe.mjs";
import {lsystemborder} from "./l-system-border.mjs";
import {flockingsilhouettes} from "./flocking-silhouettes.mjs";
import {anamorphicviewpointreveal} from "./anamorphic-viewpoint-reveal.mjs";
import {embroiderystitches} from "./embroidery-stitches.mjs";
import {robotarmpickandplace} from "./robot-arm-pick-and-place.mjs";
import {fallingdominoes} from "./falling-dominoes.mjs";
import {prismsplit} from "./prism-split.mjs";
import {oscilloscopexydrawing} from "./oscilloscope-xy-drawing.mjs";
import {paperquilling} from "./paper-quilling.mjs";
import {camandfollower} from "./cam-and-follower.mjs";
import {genevadrive} from "./geneva-drive.mjs";
import {heathazerefraction} from "./heat-haze-refraction.mjs";
import {pixelartcharacteracting} from "./pixel-art-character-acting.mjs";
import {multiplanescenicparallax} from "./multiplane-scenic-parallax.mjs";
import {inkwashpainting} from "./ink-wash-painting.mjs";
import {fountainspray} from "./fountain-spray.mjs";
import {moirgrating} from "./moir-grating.mjs";
import {voronoicellgrowth} from "./voronoi-cell-growth.mjs";
import {halftonefield} from "./halftone-field.mjs";
import {pistonandcrankshaft} from "./piston-and-crankshaft.mjs";
import {truchettiles} from "./truchet-tiles.mjs";
import {radarsweep} from "./radar-sweep.mjs";
import {binarystarbarycenter} from "./binary-star-barycenter.mjs";
import {icecrystalgrowth} from "./ice-crystal-growth.mjs";
import {kintsugiinspiredceramicrepair} from "./kintsugi-inspired-ceramic-repair.mjs";
import {pelagos} from "./pelagos.mjs";
import {daybreak} from "./daybreak.mjs";
import {jacquard} from "./jacquard.mjs";
import {sunflower} from "./sunflower.mjs";
import {paperBridge} from "./bridge.mjs";
import {paper,chalk,warli} from "./story-2d.mjs";
import {exploded,garden,city} from "./scenes-3d.mjs";
import {watercolor} from "./watercolor.mjs";
import {linocut} from "./linocut.mjs";
import {zoetrope} from "./zoetrope.mjs";
import {stainedGlass} from "./glass.mjs";
import * as motion from "./motion.mjs";
import {beat,clamp,label,rect} from "./draw.mjs";

export const scenes = {
  "voxel-assembly":voxelassembly,
  "wireframe-globe":wireframeglobe,
  "l-system-border":lsystemborder,
  "flocking-silhouettes":flockingsilhouettes,
  "anamorphic-viewpoint-reveal":anamorphicviewpointreveal,
  "embroidery-stitches":embroiderystitches,
  "robot-arm-pick-and-place":robotarmpickandplace,
  "falling-dominoes":fallingdominoes,
  "prism-split":prismsplit,
  "oscilloscope-xy-drawing":oscilloscopexydrawing,
  "paper-quilling":paperquilling,
  "cam-and-follower":camandfollower,
  "geneva-drive":genevadrive,
  "heat-haze-refraction":heathazerefraction,
  "pixel-art-character-acting":pixelartcharacteracting,
  "multiplane-scenic-parallax":multiplanescenicparallax,
  "ink-wash-painting":inkwashpainting,
  "fountain-spray":fountainspray,
  "moir-grating":moirgrating,
  "voronoi-cell-growth":voronoicellgrowth,
  "halftone-field":halftonefield,
  "piston-and-crankshaft":pistonandcrankshaft,
  "truchet-tiles":truchettiles,
  "radar-sweep":radarsweep,
  "binary-star-barycenter":binarystarbarycenter,
  "ice-crystal-growth":icecrystalgrowth,
  "kintsugi-inspired-ceramic-repair":kintsugiinspiredceramicrepair,
  "planetary-terminator":pelagos,
  "gear-train":daybreak,
  "jacquard-weaving":jacquard,
  "botanical-phyllotaxis":sunflower,
  "paper-cut-out-puppets":(c,f)=>(f.inputs.comparison?paper:paperBridge)(c,f),
  "chalkboard-drawing":chalk,
  "warli-inspired-storytelling":warli,
  "clay-stop-motion":(c,f)=>garden(c,f,true),
  "cinematic-3d-narrative":garden,
  "exploded-product":exploded,
  "isometric-city":city,
  "staggered-headline":motion.headline,
  "caption-highlight":motion.captions,
  "ranked-bars":motion.bars,
  spirograph:motion.spiro,
  "comet-trails":motion.comet,
  "hub-and-spokes":motion.hub,
  "blueprint-plan":motion.blueprint,
  "iris-aperture":motion.iris,
  "stained-glass":stainedGlass,
  "watercolor-wash":watercolor,
  "linocut-print":linocut,
  "optical-toy-zoetrope":zoetrope
};
export const duration=10;
export const threeIDs=new Set(["clay-stop-motion","cinematic-3d-narrative","exploded-product","isometric-city"]);
export function paint(canvas,id,time,{meshRenderer,inputs={}}={}){
  const ctx=canvas.getContext("2d",{alpha:false});
  const scale=canvas.height/(canvas.width<canvas.height?960:540);
  const frame={w:canvas.width/scale,h:canvas.height/scale,t:clamp(time,0,duration),scale,meshRenderer,inputs};
  ctx.save();
  try{
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.lineCap="round"; ctx.lineJoin="round"; ctx.globalAlpha=1; ctx.shadowColor="transparent";
    scenes[id](ctx,frame);
    if(inputs.credit&&frame.t>=duration-2.2){
      ctx.setTransform(scale,0,0,scale,0,0);
      ctx.shadowColor="transparent";
      ctx.globalAlpha=beat(frame.t,duration-2.2,duration-1.95);
      const size=Math.min(16,frame.w*.033), padding=size*.62;
      const text="Made with TriReel";
      ctx.font="650 "+size+"px system-ui";
      const width=ctx.measureText(text).width+padding*2;
      const right=frame.w*.955, y=frame.h*.942;
      rect(ctx,right-width,y-padding*1.4,width,padding*2.8,"#121916e8",4);
      label(ctx,text,right-padding,y,{align:"right",size,color:"#f2f5e8",weight:650});
    }
  }finally{ ctx.restore(); }
}
