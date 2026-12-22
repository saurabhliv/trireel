import {backdrop, beat, circle, ellipse, grid, label, mix, path, random, rect, story, texture} from "./draw.mjs";
import {ball, box, paintMeshes} from "./mesh.mjs";
import {butterflyFlight, ridge} from "./illustration.mjs";
const world=(c,f,objects,view)=>(f.meshRenderer||paintMeshes)(c,f,objects,view);

export function exploded(c,f){
  const {w,h,t}=f, portrait=w<h;
  backdrop(c,f,"#243f4a","#0f1b27");
  const glow=c.createRadialGradient(w*.5,h*.54,0,w*.5,h*.54,w*.54);
  glow.addColorStop(0,"#6b9a9b45"); glow.addColorStop(1,"#6b9a9b00");
  c.fillStyle=glow; c.fillRect(0,0,w,h);
  grid(c,w,h,42,"#a5d4db0d");
  const beam=c.createLinearGradient(w*.28,0,w*.69,h);
  beam.addColorStop(0,"#99dabb00"); beam.addColorStop(.56,"#99dabb1a"); beam.addColorStop(1,"#99dabb00");
  path(c,[[w*.11,0],[w*.24,0],[w*.72,h*.75],[w*.63,h*.78]],{fill:beam});
  for(let i=0;i<4;i++) ellipse(c,w*.5,h*.72,w*(portrait?.32:.23)+i*12,h*.038+i*4,"#0d192125");
  const spread=beat(t,1.1,3.75)*(1-beat(t,6.6,9.1));
  const yaw=.34+.8*beat(t,0,1.5)-.79*beat(t,2,3.8)+.86*beat(t,7.1,9.9);
  const names=["01 SHELL","02 POWER CELL","03 LOGIC BOARD","04 TOP PLATE"];
  const levels=[0,.25,.47,.7].map((y,i)=>y+spread*i*.65);
  const objects=[];
  function part(x,y,z,a,b,d,color){
    objects.push(box(x*Math.cos(yaw)+z*Math.sin(yaw),y,z*Math.cos(yaw)-x*Math.sin(yaw),a,b,d,color,yaw));
  }
  levels.forEach((y,i)=>{
    part(0,y,0,2.78-i*.07,[.25,.18,.12,.18][i],1.74-i*.05,["#264858","#e68152","#54bb91","#bfdae0"][i]);
    if(i===0){
      for(const x of [-1.05,1.05]) for(const z of [-.53,.53]) part(x,y-.15,z,.38,.09,.29,"#152c37");
      part(0,y-.045,.891,.49,.074,.045,"#162734");
      part(0,y-.046,.916,.28,.026,.018,"#71b9a8");
    }
    if(i===1){
      for(const x of [-.65,0,.65]){
        part(x,y+.115,.04,.44,.12,1.03,"#ac583a");
        part(x,y+.123,.55,.33,.096,.13,"#eab794");
      }
    }
    if(i===2){
      part(0,y+.09,0,.56,.08,.57,"#273b4a");
      for(let n=0;n<6;n++) part(-.68+n*.27,y+.08,-.54,.14,.06,.11,"#ebd59a");
    }
    if(i===3){
      part(.35,y+.105,0,1.25,.06,.65,"#3d636f");
      part(-.74,y+.11,0,.28,.075,.27,"#ea8354");
      for(let n=0;n<5;n++) part(-1.02+n*.14,y+.094,.50,.035,.019,.25,"#466977");
      const armed=beat(t,8.9,9.65);
      part(.53,y+.145,.058,.61,.014,.028,armed>.5?"#a8f5d2":"#689a9a");
      part(.20,y+.144,.06,.026,.014,.26,"#83cbb8");
    }
  });
  ellipse(c,w*.5,h*.725,w*(portrait?.31:.21),h*.036,"#060d175c");
  const project=world(c,f,objects,{eye:[4.6,3.2,6.7],target:[0,.38+spread*.87,0],zoom:portrait?1.45:1.37-spread*.18,center:portrait?.55:.58+spread*.04});
  const x=w*.076;
  label(c,"S T U D I O   /   P R O D U C T",x,h*.103,{size:Math.min(15,w*.03),color:"#98d6c2"});
  label(c,"Inside the Relay",x,h*.18,{size:Math.min(w*.088,48),color:"#ecf8f1",weight:800});
  label(c,spread>.84?"Four layers. One signal.":"A modular field recorder",x,h*.241,{size:Math.min(18,w*.034),color:"#adbec9"});
  c.globalAlpha=beat(spread,.42,.84);
  levels.forEach((y,i)=>{
    const [px,py]=project([1.31*Math.cos(yaw),y,-1.31*Math.sin(yaw)]);
    const lx=w*(portrait?.73:.76),ly=portrait?h*.67-i*27:h*.682-i*h*.083;
    path(c,[[px,py],[lx-12,ly],[lx-4,ly]],{stroke:"#a6d5dba0",width:1});
    circle(c,px,py,2,"#dcf4ed");
    label(c,names[i],lx,ly,{size:Math.min(13,w*.023),color:"#d6ebe7",family:"monospace"});
  });
  c.globalAlpha=1;
  rect(c,x,h*.892,w-2*x,2,"#b8d3d842");
  rect(c,x,h*.892,(w-2*x)*t/10,2,"#8eeabc");
}

function gardener(d,clay,t){
  const blink=.093-.079*Math.pow(Math.max(0,Math.cos(t*3.2-2)),45);
  const x=d.x/110,b=d.plant*(1-d.grow),y=-b*.16,coat=clay?"#e88361":"#678597";
  const skin=clay?"#f4bf91":"#f2c095";
  return [
    ball(x-.17,.14,.10+d.stride*.22,.29,.21,.48,"#414151"),
    ball(x+.17,.14,.10-d.stride*.22,.29,.21,.48,"#414151"),
    ball(x,.53+y,0,.87,.94-b*.2,.64,coat),
    ball(x-.45,.50+y,.06,.31,.50,.32,coat),
    ball(x+.51+b*.10,.63-b*.34,.21,.45,.32,.33,coat),
    ball(x+b*.18,1.15+y,.06,.77,.66,.65,skin),
    ball(x+b*.18,1.42+y,.047,.91,.24,.78,"#b75e50"),
    ball(x+b*.18-.14,1.18+y,.364,.071,blink,.045,"#272333"),
    ball(x+b*.18+.14,1.18+y,.364,.071,blink,.045,"#272333"),
    ball(x+b*.18,1.55+y,.047,.22,.17,.22,"#e7a869"),
    ball(x+b*.18,1.075+y,.365,.11,.052,.04,"#954c49"),
    ball(x+.7+.08*b,.66-b*.31,.26,.19,.19,.19,skin),
    ...[.51,.69].map(h=>ball(x,h+y,.32,.066,.066,.045,"#edc785"))
  ];
}
const rand=random(557);
const meadow=Array.from({length:30},()=>[rand()*13-6.5,rand()*6-4,rand()]);
const peaks=[[-6,-3,1.7,2.5],[-3,-4,2.4,3.8],[1,-5,3,4.3],[4,-4,2.4,3],[7,-4,2.8,4.2]];
export function garden(c,f,clay=false){
  const t=clay?Math.floor(f.t*11)/11:f.t,d=story(t),g=d.grow;
  backdrop(c,f,clay?"#71928e":"#2a284a",clay?"#edd4af":"#e49881");
  const size=Math.min(f.w,f.h);
  const sunX=f.w*(.77-t*.004),sunY=f.h*(.23+t*.002);
  circle(c,sunX,sunY,size*.126,clay?"#ffe8bf39":"#ffd69f30");
  circle(c,sunX,sunY,size*.101,clay?"#ffe8bf":"#ffd69f");
  if(clay){
    for(const [x,y,r] of [[.12,.22,.11],[.45,.13,.09],[.92,.38,.10]]){
      const mid=f.w*(x+Math.sin(t*.2+x)*.036),base=f.h*y;
      for(let j=-1;j<=1;j++) ellipse(c,mid+j*size*r*.63,base+(j%2)*size*.01,size*r*.63,size*r*.28,"#faf2d9");
    }
  }else{
    ridge(c,f,[[-.12,.70],[.12,.48],[.27,.53],[.4,.37],[.53,.50],[.69,.34],[.89,.53],[1.12,.42]],"#735e81");
    ridge(c,f,[[-.12,.73],[.12,.61],[.25,.58],[.33,.45],[.49,.56],[.64,.53],[.84,.43],[1.12,.59]],"#514966");
  }
  const objects=peaks.map(([x,z,h,w],i)=>ball(x,h*.14,z,w,h,1.8,clay?"#84a198":i%2?"#575274":"#494669"));
  objects.push(ball(0,-.42,0,19,.88,10,clay?"#8a9980":"#544b62"));
  meadow.filter(([x,z])=>Math.abs(x)>=2.5||Math.abs(z)>=.9).forEach(([x,z,r])=>{
    objects.push(ball(x,-.02,z,.22+r*.53,.14+r*.34,.2+r*.39,clay?"#627b69":r>.6?"#8a657c":"#6f6685"));
  });
  objects.push(ball(.45,.046,.1,.68,.14,.48,clay?"#a37963":"#735467"),...gardener(d,clay,t));
  const release=beat(t,4.76,5.52),light=[];
  const seed=[mix(d.x/110+.8,.45,release),mix(.69-.24*d.plant,.105,release)+.13*Math.sin(Math.PI*release),mix(.32,.1,release)];
  if(t<5.85){
    const r=.155*(1-beat(t,5.52,5.85));
    objects.push(ball(...seed,r,r*1.18,r,"#ffdc74"));
    light.push([seed,r*3]);
  }
  [[.01,1.21,.47],[.64,1.67,.58],[.29,1.46,.45],[.91,1.28,.61],[.41,1.08,.34]].forEach(([x,y,z],i)=>{
    const u=beat(t,7.25+i*.22,7.78+i*.22);
    if(!u)return;
    const fall=clay&&i===3?Math.min(1,Math.max(0,(t-8.6)/.58)):0;
    const bounce=clay&&i===3?.19*Math.sin(Math.PI*beat(t,9.18,9.64)):0;
    const pos=[x-.24*fall,y*g-(y-.15)*fall*fall+bounce,z+.65*fall];
    const r=u*(clay?.21:.13);
    objects.push(ball(...pos,r,r*1.07,r,clay?"#d94032":"#ffe787"));
    if(clay)objects.push(ball(pos[0]+r*.18,pos[1]+r*.54,pos[2],r*.48,r*.2,r*.33,"#486338"));
    else light.push([pos,.44*u]);
  });
  if(g>0){
    objects.push(ball(.43,.77*g,.02,.17*g,1.54*g,.18*g,clay?"#815547":"#513b39"));
    const leaves=clay?["#777840","#9d9a55","#afab62"]:["#675d79","#827286","#ad8992"];
    [[-.43,1.22,.02,.83],[.4,1.43,-.08,.76],[-.22,1.59,-.07,.86],[.16,1.76,.09,.93],[.54,1.37,.31,.51]]
      .forEach(([x,y,z,r],i)=>objects.push(ball(.43+x*g,y*g,z*g,r*g,r*.78*g,r*g,leaves[i%3])));
  }
  if(clay){
    for(const [x,z,stem] of [[-2.9,.6,.24],[-2.48,1.4,.42],[1.35,1.82,.42],[2.28,.94,.31],[2.88,-.8,.44]]){
      const flex=Math.sin(t*3+x)*.023;
      const reach=stem*(.72+.28*beat(t,5.9,8.7));
      objects.push(ball(x,reach*.49,z,.061,reach,.061,"#566936"));
      objects.push(ball(x+flex,reach,z,.22,.09,.17,x<0?"#c67a78":"#d8ad67"));
      objects.push(ball(x+flex,reach+.036,z,.072,.06,.07,"#e6cf88"));
    }
    const snailX=1.75-.08*t+.08*beat(t,9.1,9.5);
    for(const off of [-.06,.06]){
      objects.push(ball(snailX-.125,.15,1.3+off,.024,.15,.024,"#bf9863"),ball(snailX-.125,.225,1.3+off,.047,.047,.047,"#392c32"));
    }
    objects.push(ball(snailX,.06,1.3,.29,.10,.16,"#bf9863"),ball(snailX+.03,.143,1.3,.18,.18,.14,"#b87563"));
  }else{
    for(const [x,z] of [[-3.25,1.4],[-2.9,.8],[2.35,1.77],[2.7,1.31],[2.9,1.64]]){
      objects.push(ball(x,.13,z,.52,.38,.61,"#706980"));
    }
    objects.push(ball(.15,-.019,1.55,3.2,.055,.53,"#8d7186"));
  }
  const eye=clay?[.5,2.75,6.6]:t<4?[mix(-2,-.1,t/4),2.48,6.5]:t<6?[1.35,2.1,4.95]:
    [mix(.75,-.35,beat(t,6,10)),2.32,6.3];
  const project=world(c,f,objects,{eye,target:[(d.x/110+.38)*(1-beat(t,2,4.55)),.85,0],zoom:f.w<f.h?1.76:1.68,center:.55});
  if(clay){
    const [x,y]=project([d.x/110,.53-.16*d.plant*(1-g),.34]);
    c.strokeStyle="#693c3840"; c.lineWidth=1;
    for(let i=0;i<5;i++){
      c.beginPath(); c.ellipse(x,y,5+i*2,3+i*2,-.3,.17,3.9); c.stroke();
    }
    butterflyFlight(c,{...f,t},{start:1,end:10,from:[-.07,.60],to:[1.03,.26],palette:["#eed09a","#c87b66","#6e4d49"],size:.98});
    texture(c,f,"#2b2436",.17,2);
  }else{
    for(const [point,power] of light){
      const [x,y]=project(point),r=size*power*.23;
      const halo=c.createRadialGradient(x,y,0,x,y,r);
      halo.addColorStop(0,"#fff7bcda");halo.addColorStop(.26,"#ffb6438a");halo.addColorStop(1,"#ff964500");
      circle(c,x,y,r,halo);
    }
    for(let i=0;i<27;i++){
      c.globalAlpha=.2+.38*(.5+.5*Math.sin(t*3+i));
      circle(c,f.w*(.08+((i*.618+t*.012)%1)*.84),f.h*(.14+((i*.293+t*.019)%1)*.65),i%3===0?2:1,"#ffd8b1");
    }
    c.globalAlpha=1;
    butterflyFlight(c,f,{start:6.4,end:10,from:[.86,.73],to:[.52,.42],palette:["#ffe2af","#cf938d","#6d476a"],size:.92});
    const shade=c.createRadialGradient(f.w*.5,f.h*.52,size*.23,f.w*.5,f.h*.52,Math.hypot(f.w,f.h)*.54);
    shade.addColorStop(0,"#14142a00"); shade.addColorStop(1,"#14142ae0");
    c.fillStyle=shade; c.fillRect(0,0,f.w,f.h);
  }
}
const lots=Array.from({length:49},(_,i)=>[(i%7-3)*.72,(Math.floor(i/7)-3)*.72,rand(),rand()]);
export function city(c,f){
  backdrop(c,f,"#192f3c","#0d161f");
  const objects=[box(0,-.06,0,6,.15,6,"#354a55")];
  objects.push(box(-1.47,.016,-1.45,1.37,.06,1.34,"#719875"));
  for(const [x,z] of [[-1.82,-1.66],[-.97,-1.5],[-1.33,-1.06]]){
    objects.push(ball(x,.21,z,.32,.41,.34,"#8fc693"));
    objects.push(box(x,.08,z,.08,.16,.08,"#705855"));
  }
  objects.push(box(2.30,.22,-1.42,.46,.45,1.88,"#4f899c"));
  for(let i=0;i<4;i++) objects.push(box(2.33,.451,-2.03+i*.4,.32,.04,.28,"#83b3b5"));
  const palette=["#f3a876","#82cabb","#677e9b","#dab786"];
  lots.forEach(([x,z,height,variant],i)=>{
    if(Math.abs(x)<.4||Math.abs(z)<.4||(x<-.8&&x>-2&&z<-.8&&z>-2)||(x>2&&z<-.65&&z>-2.4)) return;
    const y=(.23+height**1.5*2.25)*beat(f.t,i*.052,2+i*.052);
    if(y<.01) return;
    objects.push(box(x,y/2,z,.52,y,.52,palette[Math.floor(variant*4)]));
    if(y>1.25) objects.push(box(x,y+.05,z,.27,.10,.27,"#dfdfc0"));
    if(y>.45) for(let j=1;j<Math.min(5,y/.22);j++){
      const lit=f.t>4+(i*7+j*3)%31*.14 && (i+j)%3!==0;
      objects.push(box(x,j*.21,z+.265,.30,.052,.012,lit?"#fff0a9":"#46546c"));
    }
  });
  for(let i=0;i<5;i++) objects.push(box(.14,.08,-2.7+((f.t*.8+i*1.2)%5.4),.11,.09,.25,"#d8e5a7"));
  for(let i=-4;i<5;i++) objects.push(box(.006,.025,i*.56,.039,.008,.23,"#bbc9b7"));
  const tramX=-2.8+(f.t*.71)%5.6;
  objects.push(box(tramX,.14,-.13,.61,.23,.21,"#d87070"),box(tramX,.27,-.13,.57,.038,.185,"#f4b483"));
  world(c,f,objects,{eye:[7,6.1,7],target:[0,.48,0],zoom:f.w<f.h?1.54:1.40,ortho:true,center:.606});
  label(c,"The city wakes",f.w*.08,f.h*.14,{size:Math.min(43,f.w*.09),color:"#e8f1ed"});
  label(c,"ISOMETRIC STUDY  /  FIXED FOOTPRINTS",f.w*.08,f.h*.215,{size:Math.min(13,f.w*.035),color:"#9ac9c2",family:"monospace"});
}
