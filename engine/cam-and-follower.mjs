import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function camandfollower(c,f){
 const {t}=f,r=random(2612);
 const brass="#ffbe64",ink="#142235",mint="#9af6d5",red="#f05344";
 backdrop(c,f,"#102433","#20616a");subject(c,f,1.03-.03*beat(t,0,3));
 for(let i=0;i<130;i++)circle(c,r()*1020-510,r()*1040-520,r()*2,"#b4e9bf55");
 // A flat shoe touches the highest rotated sample, even when the contact walks sideways.
 const turn=TAU*2.5*beat(t,-2.6,8.25),rim=[];
 for(let i=0;i<360;i++){
  const a=i*TAU/360,d=59+76*Math.pow((1+Math.sin(a))/2,6);
  rim.push([d*Math.cos(a+turn),101+d*Math.sin(a+turn)]);
 }
 const [x,y]=rim.reduce((a,b)=>a[1]<b[1]?a:b),lift=clamp((42-y)/76);
 rect(c,-159,-108,318,90,ink,12);
 for(let k=-3;k<=3;k++)rect(c,39*k-10,-95,20,56,"#26465a",10);
 rect(c,-12,y-113,24,110,brass);rect(c,-6,y-111,6,103,"#ffe9a3");
 rect(c,-84,y-14,168,14,mint,5);
 path(c,rim,{fill:brass,stroke:"#fff3b0",width:4});
 path(c,rim.map(([u,v])=>[u*.83,101+(v-101)*.83]),{fill:"#af5034"});
 circle(c,x,y,8,"#fff");circle(c,0,101,37,ink);circle(c,0,101,22,brass);
 for(let i=0;i<3;i++)circle(c,13*Math.cos(turn+i*TAU/3),101+13*Math.sin(turn+i*TAU/3),5,ink);
 // Cuckoo on the follower. The sill masks the returning body.
 c.save();c.beginPath();c.rect(-240,-270,480,166);c.clip();
 c.translate(0,y-122);
 for(const s of [-1,1]){
  c.save();c.scale(s,1);c.translate(43,-5);c.rotate(-1.25*lift+.45);
  for(let j=0;j<3;j++)ellipse(c,36,j*14,52-j*7,11,[brass,red,"#be3739"][j]);
  c.restore();
 }
 rect(c,-54,-47,108,143,red,52);ellipse(c,0,35,41,52,"#ffcf79");
 for(const s of [-1,1]){
  circle(c,24*s,-10,22,"#fff5cb");ellipse(c,24*s,-10,9,2+10*lift,ink);
 }
 path(c,[[-12,6],[0,23],[12,6]],{fill:ink});c.restore();
 rect(c,-171,-110,342,14,brass,6);
 for(const s of [-1,1])for(let j=0;j<3;j++){
  const a=(j-1)*.6;
  if(lift>.55)path(c,[[s*(118+22*Math.cos(a)),-175+40*Math.sin(a)],[s*(118+65*lift*Math.cos(a)),-175+87*lift*Math.sin(a)]],{stroke:brass,width:7});
 }
}
