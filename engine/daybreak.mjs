// Wind Up the Dawn. Axes are normal to the face of the clock.
// Pitch radius = module * teeth / 2. Even tooth counts keep opposite tips aligned.
const PI=Math.PI, tau=2*PI, {sin,cos}=Math;
const teeth=[16,24,40], moduleSize=8;
const radii=teeth.map(n=>n*moduleSize/2);
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const polar=(a,r)=>[cos(a)*r,sin(a)*r];

export function daybreak(c,{w,h,t}){
  const tall=h>w, axis=tall?PI/2:PI, [a,b,d]=radii;
  const offsets=[a+2*b+d,b+d,0];
  const progress=.22*ease((t+.22)/2.2)+.78*ease((t-1.7)/6.2);
  const drive=-PI*teeth[2]/teeth[0]*progress;
  const angles=teeth.map((n,i)=>axis+(i===1?PI/n:0)+(i===1?-1:1)*drive*teeth[0]/n);
  const sky=angles[2]-axis;
  const wide=ease((t-.6)/3.6), close=ease((t-4.1)/2.4)-ease((t-6.6)/1.5);
  const focus=(offsets[0]-48)*(1-wide)+(offsets[0]+a-d)/2*wide-112*close;
  const zoom=2.46-1.22*wide+.26*close;
  const tilt=.48-.28*wide, depth=z=>z*Math.tan(tilt);
  const gold=['#995122','#ffdf88','#fff6bd','#d18a35','#83401d','#fcc869'];
  const copper=['#632436','#fa8254','#ffca8e','#b04226','#74232b','#f99860'];
  const ink='#091624';
  const gradient=(x,y,X,Y,colors)=>{
    const g=c.createLinearGradient(x,y,X,Y);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  };
  function finish(fill,edge,width=1){
    if(fill){c.fillStyle=fill;c.fill()}
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}
  }
  function disc(x,y,r,...style){c.beginPath();c.arc(x,y,r,0,tau);finish(...style)}
  function stroke(points,color,width){
    c.beginPath();for(const p of points)c.lineTo(...p);finish(null,color,width);
  }
  function poly(points,...style){
    c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();finish(...style);
  }
  function gem(x,y,r){
    disc(x,y,r+3,ink,'#ffe9a5',1.4);
    disc(x,y,r,gradient(x-r,y-r,x+r,y+r,['#fff0be','#ff4e38','#a30020','#35001d']));
    disc(x-r*.28,y-r*.38,r*.22,'#ffeed4');
  }
  c.fillStyle=gradient(0,0,w,h,['#194353','#091724','#070f1c']);c.fillRect(0,0,w,h);
  c.translate(w/2,h/2);c.scale(zoom,zoom*cos(tilt));
  c.translate(-focus*cos(axis),-focus*sin(axis));
  let seed=2412;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Engraved bedplate and fixed bearing seats.
  for(let i=0;i<520;i++)disc(rand()*1120-700,rand()*1120-400,rand()*1.2,'#fed78f42');
  for(let j=0;j<3;j++){
    c.save();c.translate(...polar(axis,offsets[j]));
    const r=radii[j];
    for(const k of [20,25,49,54,82])disc(0,0,r+k,null,'#84ccd032',1);
    for(let i=0;i<72;i++)stroke([polar(i*tau/72,r+27),polar(i*tau/72,r+(i%6?30:39))],'#eec2826e',1.3);
    disc(0,depth(26),r+6,'#020910cd');c.restore();
  }
  // Project each extruded rim in back-to-front slices, leaving spoke openings.
  function wheel(j){
    const n=teeth[j],r=radii[j],theta=angles[j],palette=j===1?copper:gold;
    const metal=gradient(-r,-r*.7,r,r*.8,palette);
    const shape=[];
    for(let i=0;i<n;i++)for(const [phase,height] of [[-.32,-9],[-.15,7],[.15,7],[.32,-9]])
      shape.push(polar(theta+tau*(i+phase)/n,r+height));
    for(let z=15;z>=0;z-=3){
      c.save();c.translate(0,depth(z));
      c.beginPath();for(const p of shape)c.lineTo(...p);c.closePath();
      c.moveTo(r-25,0);c.arc(0,0,r-25,0,tau,true);c.closePath();
      finish(z?'#683121':metal,z?null:'#ffe8a2',1.4);
      c.restore();
    }
    disc(0,0,r-14,null,'#532a1e',2);
    disc(0,0,r-17,null,'#ffe5a0',1);
    for(let i=0;i<n;i+=2)disc(...polar(theta+i*tau/n,r-20),2,ink);
    if(j===2)return;
    for(let i=0;i<(j?6:4);i++){
      const ang=theta+tau*i/(j?6:4),end=polar(ang,r-24);
      stroke([[0,4],[end[0],end[1]+4]],'#55231e',14);
      stroke([[0,0],end],metal,13);
      stroke([polar(ang,21),polar(ang,r-30)],'#562a24',2);
    }
    disc(0,0,22,metal,ink,2);disc(0,0,15,ink,'#ffc873',2);
    if(j)gem(0,0,9);
    else{
      const end=polar(theta,43);
      stroke([[0,0],end],ink,22);stroke([[0,0],end],metal,17);
      disc(0,0,7,'#fff2bb');gem(...end,15);
    }
  }
  for(const j of [0,1,2]){
    c.save();c.translate(...polar(axis,offsets[j]));wheel(j);c.restore();
  }
  // Turning enamel sky behind a stationary landscape mask.
  disc(0,0,d-25,ink,'#673a21',3);
  c.save();c.beginPath();c.arc(0,0,130,0,tau);c.clip();
  c.save();c.rotate(sky);
  c.fillStyle=gradient(0,-130,0,130,['#08133b','#16487a','#985376','#ff8551','#ffdf6f']);
  c.fillRect(-132,-132,264,264);
  for(let i=0;i<65;i++){
    const x=rand()*260-130,y=-rand()*134;
    if(Math.hypot(x,y+73)<38)continue;
    const s=1+rand()*4;
    poly([[x-s,y],[x-1,y-1],[x,y-s*1.4],[x+1,y-1],[x+s,y],[x,y+s]],'#fff1b6');
  }
  c.beginPath();c.arc(0,-73,30,1.1,tau-1.1);
  c.bezierCurveTo(-12,-94,-12,-52,13,-46);c.closePath();finish('#fff5bc');
  for(let i=0;i<24;i++){
    const angle=i*tau/24;
    const ray=(r,off=0)=>[r*cos(angle+off),73+r*sin(angle+off)];
    poly([ray(39,-.04),ray(i%2?49:75),ray(39,.04)],'#fff7b5');
  }
  disc(0,73,34,'#fffbc5','#fff18a',4);c.restore();
  const dawn=ease((progress-.46)/.47);
  poly([[-140,8],[-98,-36],[-55,-5],[-28,-22],[32,13],[78,-37],[140,1],[140,140],[-140,140]],'#494467');
  poly([[-140,21],[-68,-52],[6,14],[64,-30],[139,14],[139,140],[-140,140]],'#18384e');
  for(const [x,y] of [[-68,-52],[64,-30]]){
    poly([[x-29,y+30],[x,y],[x+30,y+27],[x+6,y+15],[x+10,y+24],[x-6,y+14]],'#ffddb4');
    c.save();c.globalAlpha=dawn;poly([[x,y],[x+57,y+51],[x+20,y+56]],'#ee7853');c.restore();
  }
  c.fillStyle=gradient(0,18,0,134,['#38979e','#103556','#08192f']);c.fillRect(-134,18,268,120);
  for(let i=0;i<46;i++){
    const x=rand()*250-125,y=22+rand()*110;
    stroke([[x,y],[x+rand()*23,y]],'#bbffff55',1.3);
  }
  const light=progress>.5?1:-1;
  c.save();c.globalAlpha=Math.abs(progress*2-1);
  for(let i=0;i<17;i++){
    const x=light*73*sin(-sky)+sin(i*7+t*2)*5,y=24+i*5.4,r=(18-i*.7)*(1+rand());
    stroke([[x-r,y],[x+r,y]],light>0?'#ffdb78':'#a3ecff',2.8);
  }
  c.restore();
  for(const side of [-1,1]){
    poly([[side*140,9],[side*33,115],[side*20,140],[side*140,140]],ink);
    for(let i=0;i<12;i++){
      const x=side*(49+i*7),y=108-i*7,s=15+rand()*45;
      for(let k=0;k<3;k++){
        const v=y-k*s*.24,r=s*(.25-k*.045);
        poly([[x-r,v],[x,v-s*.6],[x+r,v]],ink);
      }
    }
  }
  c.restore();
  disc(0,0,131,null,'#ffe49b',3);
  poly([[-10,-134],[0,-118],[10,-134]],'#fff1ad',ink,1.5);
}
