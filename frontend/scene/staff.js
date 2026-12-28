// 휘어진 오선. 음이 울리면 현처럼 떨리고, 친 음은 오른쪽에 적힌 뒤 왼쪽으로 밀려난다.
const INK='#13235b',TAU=Math.PI*2,LINES=5,SEG=84
export const COLORS=['#ff5436','#ff9a1f','#ffd21f','#3cc46b','#13a6b0','#7b5bea','#ff6fae']
const rise=(s,from)=>{const t=Math.max(0,Math.min(1,(s-from)/(1.02-from)));return t*t*(3-2*t)}
const ease=t=>1-(1-t)**3
const bounce=t=>t>=1?1:1+Math.exp(-6*t)*-Math.cos(t*11)

export function createStaff(canvas,calm){
 const c=canvas.getContext('2d')
 let W=1,H=1,dpr=1,floor=1,small=false,notes=[],shift=0,target=0,time=0
 const strings=Array.from({length:LINES},()=>[])
 const resize=(width,height,keys)=>{W=width;H=height;floor=height-keys;small=W<760;dpr=Math.min(2.5,window.devicePixelRatio||1);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
 // 왼쪽은 좁고 오른쪽으로 갈수록 넓어지며 위로 솟는다.
 const gap=x=>small?15+7*(x/W)**1.6:(12+34*(x/W)**1.9)*Math.min(1.15,H/860)
 const middle=x=>small?floor-84-Math.sin(x/W*3)*14:floor-60-H*.33*rise(x/W,Math.max(.3,Math.min(.62,620/W)))-Math.sin(x/W*7)*7
 const wobble=(line,s)=>{let y=0;for(const v of strings[line])y+=v.a*Math.sin(v.k*Math.PI*s)*Math.cos(v.w*v.t);return y}
 const lineY=(line,x)=>middle(x)+(2-line)*gap(x)+wobble(line,x/W)*(gap(x)/20)
 const spot=(step,x)=>{const p=(step-2)/2,a=Math.max(0,Math.min(3,Math.floor(p))),f=p-a,y0=lineY(a,x),y1=lineY(a+1,x);return y0+(y1-y0)*f}
 const pluck=(step,power=1)=>{if(calm)return;const at=(step-2)/2;strings.forEach((list,i)=>{const near=Math.exp(-Math.abs(at-i)*.75);list.push({a:9*near*power,k:2+((step*3+i)%6),w:17+step*1.6,t:0});if(list.length>7)list.shift()})}
 const pace=()=>small?46:Math.max(58,W*.052)
 const add=({step,sharp=false,beats=1,from,bar=false,color})=>{
  const last=notes.at(-1),x=last?last.x+pace()*(last.beats>1?1.35:1)+(bar?pace()*.4:0):0
  notes.push({step,sharp,beats,from,bar,color,x,t:0});target=x;pluck(step)
  if(notes.length>60)notes=notes.slice(-60)
 }
 const clear=()=>{notes=[];shift=target=0}
 const busy=()=>notes.some(n=>n.t<1.2)||Math.abs(target-shift)>.3||strings.some(l=>l.length)
 function clef(x){
  const g=gap(x),y=lineY(1,x)
  c.save();c.translate(x,y);c.scale(g,g);c.lineWidth=.32;c.lineCap='round';c.lineJoin='round';c.strokeStyle=INK
  c.beginPath();c.moveTo(.05,.5);c.bezierCurveTo(-.55,.4,-.5,-.5,.15,-.55);c.bezierCurveTo(1.05,-.5,1.15,.95,.1,1);c.bezierCurveTo(-1.15,1.05,-1.5,-.3,-.7,-1.25);c.bezierCurveTo(-.1,-1.95,.75,-2.5,.7,-3.5);c.bezierCurveTo(.65,-4.5,.1,-4.4,-.05,-3.5);c.bezierCurveTo(-.15,-2.8,.3,-.2,.5,1.8);c.bezierCurveTo(.6,2.7,-.5,2.9,-.7,2.2);c.stroke()
  c.fillStyle=INK;c.beginPath();c.arc(-.55,2.1,.34,0,TAU);c.fill();c.restore()
 }
 function note(n){
  const head=small?W*.8:W*.84,x=head+n.x-shift,left=small?74:Math.max(110,W*.1)
  if(x<left-60)return
  const g=gap(x),fly=calm?1:Math.min(1,n.t/.26),y1=spot(n.step,x),y=n.from?n.from.y+(y1-n.from.y)*ease(fly):y1,xx=n.from?n.from.x+(x-n.from.x)*ease(fly):x
  const size=calm?1:fly<1?.6+.4*fly:bounce((n.t-.26)*1.5)
  c.globalAlpha=Math.max(0,Math.min(1,(x-left+50)/50))
  if(n.bar&&fly>=1){const bx=x-pace()*.72;c.lineWidth=2.500;c.strokeStyle=INK;c.beginPath();c.moveTo(bx,lineY(0,bx));c.lineTo(bx,lineY(4,bx));c.stroke()}
  if(fly>=1){
   c.strokeStyle=INK;c.lineWidth=Math.max(1.6,g*.09)
   for(let s=0;s>=n.step;s-=2){const ly=spot(s,x);c.beginPath();c.moveTo(x-g*1.05,ly);c.lineTo(x+g*1.05,ly);c.stroke()}
   for(let s=12;s<=n.step;s+=2){const ly=spot(s,x);c.beginPath();c.moveTo(x-g*1.05,ly);c.lineTo(x+g*1.05,ly);c.stroke()}
   if(n.t<.9&&!calm){const r=(n.t-.26)/.64;c.lineWidth=g*.22*(1-r);c.strokeStyle=n.color;c.beginPath();c.arc(x,y,g*(.8+r*2.6),0,TAU);c.stroke()}
  }
  c.save();c.translate(xx,y);c.scale(size,size)
  const up=n.step<6,stem=g*3.3*(fly<1?fly:1)
  c.strokeStyle=INK;c.lineWidth=Math.max(2.2,g*.15);c.beginPath();c.moveTo(up?g*.6:-g*.6,0);c.lineTo(up?g*.6:-g*.6,up?-stem:stem);c.stroke()
  c.rotate(-.36);c.beginPath();c.ellipse(0,0,g*.72,g*.52,0,0,TAU);c.fillStyle=n.color;c.fill();c.lineWidth=Math.max(2,g*.13);c.stroke()
  if(n.beats>1){c.beginPath();c.ellipse(0,0,g*.36,g*.2,-.2,0,TAU);c.fillStyle='#fff';c.fill()}
  c.restore()
  if(n.sharp&&fly>=1){c.save();c.translate(x-g*1.35,y);c.scale(g,g);c.lineWidth=.13;c.beginPath();c.moveTo(-.15,-.8);c.lineTo(-.15,.85);c.moveTo(.18,-.9);c.lineTo(.18,.75);c.moveTo(-.4,-.18);c.lineTo(.42,-.36);c.moveTo(-.4,.36);c.lineTo(.42,.18);c.stroke();c.restore()}
  c.globalAlpha=1
 }
 function step(d){
  time+=d
  shift+=(target-shift)*(calm?1:1-Math.exp(-d*9))
  strings.forEach((list,i)=>{for(const v of list){v.t+=d;v.a*=Math.exp(-d*2.6)}strings[i]=list.filter(v=>v.a>.08)})
  notes.forEach(n=>{n.t+=d})
 }
 function draw(){
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H)
  c.strokeStyle=INK;c.lineJoin='round'
  for(let l=0;l<LINES;l++){c.lineWidth=small?1.8:2.4;c.beginPath();for(let i=0;i<=SEG;i++){const x=W*i/SEG;c.lineTo(x,lineY(l,x))}c.stroke()}
  clef(small?34:Math.max(46,W*.045))
  notes.forEach(note)
 }
 const hit=(x,y0,y1)=>strings.findIndex((_,l)=>{const y=lineY(l,x);return (y0<y)!==(y1<y)})
 return {resize,add,clear,busy,step,draw,pluck,hit}
}
