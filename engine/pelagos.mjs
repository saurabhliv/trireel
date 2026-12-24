// Orthographic globe. Longitude is measured east from the settlement.
const {sin,cos,asin,atan2,sqrt,exp,PI}=Math;
const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x);
let atlas;
function geography(){
  const map=new Uint8Array(2048*1024);
  for(let j=0;j<1024;j++)for(let i=0;i<2048;i++){
    const u=(i-1024)*PI/1024,v=(j-512)*PI/1024;
    const r=Math.hypot(u,v),a=atan2(v,u);
    const noise=.05*sin(23*u+4*sin(9*v))+.023*cos(59*v+8*sin(12*u))+.012*sin(127*u+87*v);
    const outer=.39+.07*sin(3*a)+.04*cos(7*a)+noise;
    const h=r<.6?Math.min(outer-r,r-.21+noise*.5,.08-u*.8+Math.abs(v)*.9):
      .18*(cos(6*u+2*sin(4*v))+sin(8*v+sin(6*u))-.62)+noise;
    map[j*2048+i]=Math.max(0,Math.min(255,110+h*680));
  }
  return map;
}
export function pelagos(c,{w,h,t}){
  const wide=w>h,p=smooth((t+.45)/9),pull=smooth((t-.65)/3.8);
  const spin=-.64+1.04*p, sun=.20-.53*p;
  const R=207+265*(1-pull),X=w/2-R*sin(spin)*(1-pull),Y=h*.49;
  let seed=241224;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()};
  function glow(x,y,r,col){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,'#08122b00');dot(x,y,r,g);
  }
  c.fillStyle='#030719';c.fillRect(0,0,w,h);
  glow(w*.86,h*.26,480,'#244674');
  for(let i=0;i<300;i++)dot(random()*w,random()*h,random()*1.2,'#e0f7ff99');
  glow(X,Y,R*1.25,'#399dfb');
  dot(X,Y,R+2,'#7feaff');
  // Rasterise only the visible part of the sphere at the output resolution.
  const canvas=c.canvas;
  if(!canvas?.width)return;
  atlas??=geography();
  const scale=canvas.width/w;
  const layer=canvas.ownerDocument?canvas.ownerDocument.createElement('canvas'):new canvas.constructor(canvas.width,canvas.height);
  layer.width=canvas.width;layer.height=canvas.height;
  const g=layer.getContext('2d'),img=g.createImageData(layer.width,layer.height),data=img.data;
  const sx=sqrt(1-sun*sun);
  for(let j=Math.max(0,Math.floor((Y-R)*scale));j<Math.min(layer.height,(Y+R)*scale);j++){
    const y=(j/scale-Y)/R;if(Math.abs(y)>=1)continue;
    const lat=asin(y),row=Math.floor(512+lat*1024/PI)*2048;
    const edge=sqrt(1-y*y);
    for(let i=Math.max(0,Math.ceil((X-edge*R)*scale));i<Math.min(layer.width,(X+edge*R)*scale);i++){
      const x=(i/scale-X)/R,z=sqrt(Math.max(0,1-y*y-x*x));
      const lon=atan2(x,z)-spin,level=atlas[row+Math.floor(1024+lon*1024/PI)];
      const light=x*sx-z*sun,day=smooth((light+.13)/.32),rim=(1-z)**3;
      const dusk=exp(-light*light*110),lit=day*(.62+.38*light);
      const reef=smooth(level/110),land=level>110;
      const cloud=smooth((sin(14*lat+3*sin(4*lon)+sin(11*lon+lat*9))+.3*sin(lon*32+lat*54)-.82)*2)*.42;
      const red=land?36+level*.44:8+reef*39,green=land?182-level*.25:58+reef*172,blue=land?95-level*.25:149+reef*78;
      const k=4*(j*layer.width+i),fog=cloud*(15+day*208);
      data[k]=6+lit*red+fog+172*dusk+rim*48;
      data[k+1]=14+reef*11+lit*green+fog+66*dusk+rim*140;
      data[k+2]=42+reef*21+lit*blue+fog+27*dusk+rim*190;
      data[k+3]=255;
    }
  }
  g.putImageData(img,0,0);c.drawImage(layer,0,0,w,h);
  // Port lights sit just inland around the broken ring of the bay.
  for(let i=0;i<460;i++){
    const a=random()*5.16+.56,r=.216+random()*.062;
    const u=cos(a)*r+spin,v=sin(a)*r;
    const x=sin(u)*cos(v),y=sin(v),z=cos(u)*cos(v);
    const strength=1-smooth((x*sx-z*sun+.09)/.21);
    const size=.5+random()**4*2.1;
    if(z<=0||!strength)continue;
    c.globalAlpha=strength;
    const px=X+x*R,py=Y+y*R;
    if(size>1.6)glow(px,py,size*5,'#ff7915ce');
    dot(px,py,size*(wide?1:1.1),'#ffdc72');
    if(size>1.7)dot(px,py,size*.54,'#fff7d2');
  }
  c.globalAlpha=1;
}
