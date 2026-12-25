import {beat,circle,subject,rect,ellipse,path,random} from "./draw.mjs";
export function halftonefield(c,f){
 const {w,h,t}=f,r=random(2512),ink="#301939",red="#dc1537";
 rect(c,0,0,w,h,"#ffe5af");
 for(let i=0;i<680;i++)rect(c,r()*w,r()*h,3,2,"#a1512120");
 const zoom=1-beat(t,0,3),bite=beat(t,5.95,6.19);
 subject(c,f,(1+zoom*2.9)*(1-.084*Math.sin(Math.PI*bite)));
 c.translate(76*zoom,16*zoom);
 for(let x=-216;x<=216;x+=12)for(let y=-228;y<=228;y+=12){
  const lobe=((Math.abs(x)-55)/120)**2+((y-18)/160)**2;
  const leaf=((x-66)*.014)**2+((y+178+x*.31)/29)**2<1;
  const stem=Math.abs(x-(y+111)*.29)<10&&y<-89&&y>-210;
  const eaten=[-55,17,76].some(k=>Math.hypot(x-(k===17?134:165),y-k)<bite*(k===17?61:52));
  const shade=Math.min(1,.64+(x+y)/530);
  const light=Math.hypot((x+86)*1.45,y+54)<39;
  const wave=beat(t,.012*(x+225+y*.31)-1.2,.012*(x+225+y*.31)+.04);
  const radius=leaf||stem?6.6:lobe<=1&&!eaten?(light?1.7:3.1+shade*4.8):0;
  if(radius)circle(c,x,y,radius*(.18+.82*wave+.43*zoom),stem?ink:leaf?"#006755":shade>.88?ink:red);
 }
 for(let j=0;j<3;j++){
  const p=beat(t,6.12+j*.11,7.75+j*.21);
  if(!p)continue;
  c.save();c.translate(112+(21+j*40)*p,8+181*p*p-(100+j*30)*p*(1-p)-18*Math.abs(Math.sin(2*Math.PI*p)));
  c.rotate(j+6*p);ellipse(c,0,0,10*p,17*p,ink);c.restore();
 }
 for(let j=0;j<7;j++){
  const k=Math.sin(Math.PI*beat(t,5.94,6.59)),a=(j-3)*.44;
  if(k)path(c,[[178+30*Math.cos(a),60*Math.sin(a)],[178+(30+41*k)*Math.cos(a),(60+44*k)*Math.sin(a)]],{stroke:ink,width:7*k});
 }
}
