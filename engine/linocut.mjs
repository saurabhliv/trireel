import {beat,mix,random,circle,ellipse,path,rect,texture} from "./draw.mjs";

const linen="#eee0b6";
const ink="#142b30";
const red="#ad533b";
const rng=random(17411);
const nicks=Array.from({length:280},()=>[rng(),rng(),rng()]);
const wings=[
  [[211,215],[137,182],[75,111],[190,148],[272,163],[293,136],[311,133],[333,148],[363,161],[330,167],[308,190],[273,216],[238,228],[155,272],[171,230]],
  [[215,177],[169,93],[195,113],[236,128],[272,163],[249,186]]
];

function impression(c,paper,blue,warm){
  c.fillStyle=paper;c.fillRect(0,0,570,410);
  circle(c,415,112,66,warm);
  path(c,[[0,257],[43,246],[93,281],[134,278],[177,304],[205,290],[253,320],[296,305],[357,320],[420,266],[486,272],[535,215],[570,229],[570,410],[0,410]],{fill:blue});
  path(c,[[0,339],[56,323],[136,342],[208,332],[254,348],[306,337],[402,349],[479,333],[570,352],[570,410],[0,410]],{fill:warm});
  for(const wing of wings) path(c,wing,{fill:blue});
  circle(c,316,151,4,paper);
  c.save();
  c.beginPath();c.rect(0,0,570,410);c.clip();
  for(let i=0;i<12;i++){
    const x=93+i*10,y=126+i*4.2;
    path(c,[[x,y],[x+40,y+38],[x+58,y+50-i*.12],[x+44,y+45],[x+13,y+17]],{fill:paper});
  }
  for(let i=0;i<9;i++){
    const x=199+i*9,y=181+i*3.4;
    path(c,[[x,y],[x+19,y-5],[x+43,y-14],[x+29,y-7]],{fill:paper});
  }
  for(let i=0;i<12;i++){
    const y=291+i*10.8,x=4+(i%4)*29;
    path(c,[[x,y],[x+63,y-9],[x+107,y-4],[x+192,y-8],[x+156,y-3],[x+96,y+2],[x+53,y-4]],{fill:paper});
  }
  for(let i=0;i<14;i++){
    const x=343+i*19,y=320+(i%3)*21;
    path(c,[[x,y],[x+21,y-23],[x+30,y-34],[x+20,y-16],[x+3,y+4]],{fill:paper});
  }
  for(const [x,y,a] of nicks){
    c.fillStyle=paper;c.globalAlpha=.29+a*.28;
    c.fillRect(x*570,y*410,.6+a*2,.9+a*.8);
  }
  c.restore();
}

export function linocut(c,{w,h,t}){
  c.fillStyle="#6e6957";c.fillRect(0,0,w,h);
  texture(c,{w,h},"#251e18",.47,3);
  const scale=Math.min(w/648,h/505)*(1+.36*(1-beat(t,.45,2.2))),x=(w-570*scale)/2,y=(h-410*scale)/2;
  c.translate(x,y);c.scale(scale,scale);
  ellipse(c,288,404,306,32,"#33312762");
  const press=beat(t,2.2,3.25), lift=beat(t,6.85,8.83);
  if(t<6.75){
    rect(c,-16,-15,602,441,"#574b37",8);
    rect(c,-8,-7,587,430,"#9b8061",3);
    c.save();c.translate(570,0);c.scale(-1,1);
    impression(c,"#aa8c66","#392f2b","#66503b");c.restore();
  }
  const incoming=mix(-h/scale-440,0,press);
  const offsetY=incoming+Math.sin(lift*Math.PI)*-31;
  c.save();c.translate(0,offsetY);
  rect(c,-11,-10,592,435,"#302b255d",4);
  rect(c,-9,-10,588,430,linen,2);
  // The first pass deposits the dark relief. Register the warm plate afterwards.
  const pass=beat(t,3.15,6.45);
  if(pass){
    c.save();
    c.beginPath();c.rect(0,0,570,410*pass);c.clip();
    impression(c,linen,ink,linen);
    c.restore();
  }
  if(lift){
    c.save();
    c.beginPath();c.rect(0,0,570,410*lift);c.clip();
    impression(c,linen,ink,red);
    c.restore();
  }
  if(lift>0&&lift<1){
    rect(c,-5,410*lift,580,6,red);
    rect(c,-12,410*lift+6,594,11,"#7c432b",4);
  }
  if(t>=2.08&&t<6.92){
    const rollerY=mix(-28,446,beat(t,3.15,6.45));
    rect(c,-17,rollerY,607,34,"#30281e",12);
    rect(c,-18,rollerY-3,601,25,"#776747",7);
    rect(c,-35,rollerY+7,26,13,"#bd9755",4);
    rect(c,573,rollerY+7,26,13,"#bd9755",4);
  }
  c.restore();
}
