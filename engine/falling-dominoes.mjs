import {TAU,beat,clamp,mix,random,circle,ellipse,path,rect,backdrop,subject} from "./draw.mjs";
export function fallingdominoes(c,f){
 const {t}=f,r=random(2612);
 const ink="#1b2339",gold="#ffca5e",ivory="#fff0cd",red="#ea503b";
 backdrop(c,f,"#163555","#339f9a");subject(c,f,.98-.035*beat(t,3,7));
 const hit=6.82,finish=beat(t,hit,8.32);
 for(let i=-6;i<=6;i++){
  rect(c,i*84-4,-490,8,570,"#192d4c4a");
  path(c,[[84*i-32,-217],[84*i+32,-217],[84*i,-143]],{fill:i%2?red:gold});
 }
 rect(c,-525,96,1050,460,ink);rect(c,-525,96,1050,12,gold);
 for(let i=0;i<18;i++)rect(c,i*62-530,134,43,6,"#65bbb0",3);
 rect(c,179,72+finish*12,70,26,red,7);
 const bx=-244+32*beat(t,0,1.05)-31*beat(t,1.05,2);
 circle(c,bx,71,25,gold);circle(c,bx-5,61,8,ivory);
 // Each tile tips about its bottom right edge. Delay equals the time to first contact.
 const pitch=44,width=24,height=110,contact=Math.asin((pitch-width)/height);
 for(let i=7;i>=0;i--){
  const age=t-1.05-.69*i;
  const angle=contact*clamp(age/.69)**2+((i===7?1.46:Math.acos(width/pitch))-contact)*beat(age,.69,i===7?.98:2.05);
  c.save();c.translate(-163+i*pitch,96);c.rotate(angle);
  rect(c,-width,-height,width,height,ink,4);rect(c,-width+1,-height+1,width-3,height-4,[ivory,gold,red,"#6ce1c7"][i%4],3);
  rect(c,-22,-57,19,3,ink);
  for(let j=0;j<2;j++)for(let k=0;k<1+(i+j)%3;k++)circle(c,-13,-95+j*53+13*k,4,ink);
  c.restore();
 }
 if(t>hit){
  for(let j=0;j<95;j++){
   const x=198-r()*460*finish,y=74-(205+420*r())*finish+350*finish*finish;
   if(y<84)rect(c,x,y,5+r()*7,7,[red,gold,ivory][j%3]);
  }
  c.save();c.translate(195*(1-finish),68-124*finish-92*Math.sin(finish*TAU/2));c.rotate(TAU*finish);c.scale(finish,finish);
  const star=Array.from({length:10},(_,j)=>{const a=j*TAU/10;return [Math.sin(a)*(j%2?38:84),-Math.cos(a)*(j%2?38:84)]});
  path(c,star,{fill:gold,stroke:ivory,width:6,close:true});
  for(const x of [-14,14])ellipse(c,x,-4,5,10,ink);
  path(c,[[-10,13],[0,19],[10,13]],{stroke:ink,width:4});c.restore();
 }
}
