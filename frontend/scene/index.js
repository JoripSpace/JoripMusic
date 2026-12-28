import {createStaff,COLORS} from './staff.js'
import {ready,sound,unlock,voiceOf} from './sound.js'

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
const hero=$('#hero'),box=$('#keys'),guide=$('#guide'),canvas=$('#staff'),staff=createStaff(canvas,calm)
const SCALE=[0,2,4,5,7,9,11],NAMES=['도','레','미','파','솔','라','시'],SHARP=[1,1,0,1,1,1,0],PC='asdfghjkl;\'',PCB='wetyuop'
const midiOf=step=>60+12*Math.floor(step/7)+SCALE[step%7]

// ── 건반 ──
let keys=new Map(),count=0
function build(){
 const n=innerWidth<620?8:innerWidth<1100?12:17
 if(n===count)return
 count=n;keys=new Map();box.style.setProperty('--n',n)
 const make=(step,sharp)=>{
  const key=document.createElement('button');key.type='button';key.className=sharp?'black':'white';key.style.setProperty('--i',step);key.style.setProperty('--c',COLORS[step%7])
  key.setAttribute('aria-label',(step>=7?step>=14?'두 옥타브 위 ':'한 옥타브 위 ':'')+NAMES[step%7]+(sharp?' 샵':''));key.dataset.k=step+(sharp?'#':'')
  if(!sharp){const b=document.createElement('b');b.textContent=NAMES[step%7];key.append(b)}
  keys.set(key.dataset.k,key);return key
 }
 box.replaceChildren(...Array.from({length:n},(_,i)=>make(i,false)),...Array.from({length:n-1},(_,i)=>SHARP[i%7]?make(i,true):null).filter(Boolean))
 light()
}

// ── 따라 치기 ──  숫자는 도에서부터의 자리, 점은 두 박
const SONGS={'작은 별':'0 0 4 4 5 5 4. 3 3 2 2 1 1 0. 4 4 3 3 2 2 1. 4 4 3 3 2 2 1. 0 0 4 4 5 5 4. 3 3 2 2 1 1 0.','환희의 송가':'2 2 3 4 4 3 2 1 0 0 1 2 2 1 1. 2 2 3 4 4 3 2 1 0 0 1 2 1 0 0.'}
const parse=text=>{let beat=0;return text.split(' ').map(t=>{const beats=t.endsWith('.')?2:1,bar=beat>0&&beat%4===0;beat+=beats;return {step:parseInt(t,10),beats,bar}})}
let song=null,at=0,touched=false,replay=[]
const say=text=>{guide.textContent=text}
const light=()=>{keys.forEach(k=>k.classList.remove('next'));if(song&&at<song.length)keys.get(String(song[at].step))?.classList.add('next')}
function pickSong(name){
 stop();song=SONGS[name]?parse(SONGS[name]):null;at=0;staff.clear();light();wake()
 $$('#songs button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===name)))
 say(song?'통통 튀는 건반을 따라 누르세요.':'치는 대로 악보에 적힙니다.')
}
$('#songs').append(...[...Object.keys(SONGS),'마음대로'].map(name=>Object.assign(document.createElement('button'),{type:'button',textContent:name,onclick:()=>{touched=true;unlock();pickSong(name)}})))

const stop=()=>{replay.forEach(clearTimeout);replay=[]}
function strike(id,{loud=true,follow=true}={}){
 const key=keys.get(id);if(!key)return
 const sharp=id.endsWith('#'),step=parseInt(id,10)
 const a=key.getBoundingClientRect(),b=canvas.getBoundingClientRect()
 let beats=1,bar=false
 if(follow&&song&&at<song.length&&!sharp&&song[at].step===step){({beats,bar}=song[at]);at++;light();if(at===song.length)finish()}
 staff.add({step,sharp,beats,bar,color:COLORS[step%7],from:{x:a.left+a.width/2-b.left,y:a.top-b.top+20}})
 if(loud)sound(midiOf(step)+(sharp?1:0))
 key.classList.add('down');setTimeout(()=>{if(!held.has(id))key.classList.remove('down')},170)
 wake()
}
// 한 곡을 마치면 왼손 화음을 붙여 다시 들려준다.
function finish(){
 say('한 곡 완성! 왼손을 붙여 들려드릴게요.');hero.classList.add('won')
 const tune=song,beat=calm?0:430;let t=1100
 const play=tune.map(n=>{const o={...n,t};t+=n.beats*beat;return o})
 replay.push(setTimeout(()=>staff.clear(),950))
 let sum=0
 play.forEach(n=>{replay.push(setTimeout(()=>{staff.add({...n,color:COLORS[n.step%7]});sound(midiOf(n.step));keys.get(String(n.step))?.classList.add('down');setTimeout(()=>keys.get(String(n.step))?.classList.remove('down'),240);wake()},n.t));if(sum%2===0){const root=[0,2,4].includes(n.step)?[48,52,55]:n.step===5||n.step===3?[53,57,60]:[43,47,53];root.forEach((m,i)=>replay.push(setTimeout(()=>sound(m,'piano',i*.02,.5),n.t)))}sum+=n.beats})
 replay.push(setTimeout(()=>{say('방금 치신 곡입니다. 두 손으로도 쳐 볼까요?');hero.classList.remove('won');at=0;light()},t+300))
}

// 누르고 미끄러지면 이어서 울린다. 여러 손가락도 함께 누를 수 있다.
const held=new Map(),holding=new Map()
const keyAt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#keys button')?.dataset.k
const wakeUp=()=>{if(!touched){touched=true;stop();staff.clear();at=0;light()}unlock()}
box.addEventListener('pointerdown',e=>{const id=keyAt(e);if(!id)return;wakeUp();if(e.pointerType!=='touch')e.preventDefault();if(e.target.hasPointerCapture?.(e.pointerId))e.target.releasePointerCapture(e.pointerId);if(replay.length){stop();staff.clear();at=0;light();hero.classList.remove('won')}holding.set(e.pointerId,id);strike(id)})
addEventListener('pointermove',e=>{if(!holding.has(e.pointerId))return;const id=keyAt(e);if(id&&id!==holding.get(e.pointerId)){holding.set(e.pointerId,id);strike(id)}})
for(const type of ['pointerup','pointercancel'])addEventListener(type,e=>holding.delete(e.pointerId))
box.addEventListener('click',e=>{if(e.detail===0){const id=e.target.closest('button')?.dataset.k;if(id){wakeUp();strike(id)}}})
const typed=e=>{const k=e.key.toLowerCase(),w=PC.indexOf(k);if(w>=0)return String(w);const b=PCB.indexOf(k);return b>=0?['0','1','3','4','5','7','8'][b]+'#':null}
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.target.closest('input,textarea')||hero.getBoundingClientRect().bottom<innerHeight*.4)return;const id=typed(e);if(!id||!keys.has(id))return;wakeUp();held.set(id,1);strike(id)})
addEventListener('keyup',e=>{const id=typed(e);if(id){held.delete(id);keys.get(id)?.classList.remove('down')}})

// 오선은 손으로 튕겨도 울린다.
let py=null
hero.addEventListener('pointermove',e=>{
 const b=canvas.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top
 if(py!==null&&e.target.closest('#hero')&&!e.target.closest('#keys,.say,header')){const line=staff.hit(x,py,y);if(line>=0){staff.pluck(2+line*2,.8);if(ready())sound(midiOf(2+line*2),'guitar',0,.5);wake()}}
 py=y
})
hero.addEventListener('pointerleave',()=>{py=null})

// ── 그리기: 움직일 때만 ──
let last=0,running=false,seen=true
function frame(now){
 const d=Math.max(0,Math.min(.04,(now-last)/1000||.016));last=now
 staff.step(d);staff.draw()
 if(seen&&!document.hidden&&staff.busy())requestAnimationFrame(frame);else running=false
}
function wake(){if(running||!seen)return;running=true;last=performance.now();requestAnimationFrame(frame)}
function fit(){build();const r=hero.getBoundingClientRect();staff.resize(r.width,r.height,box.offsetHeight);staff.draw();wake()}
new ResizeObserver(fit).observe(hero)
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake();else if(replay.length){stop();hero.classList.remove('won')}}).observe(hero)
fit();pickSong('작은 별')
// 아무도 누르지 않으면 소리 없이 첫 소절을 먼저 보여 준다.
if(!calm){let t=1400;song.slice(0,14).forEach(n=>{replay.push(setTimeout(()=>{if(!touched)strike(String(n.step),{loud:false})},t));t+=n.beats*380});replay.push(setTimeout(()=>{if(!touched){at=0;light()}},t+500))}

// ── 과정과 시간표 ──
const TUNES={piano:[60,64,67,72],strings:[67,71,74,79],cello:[60,64,67,72],flute:[67,69,71,74],guitar:[64,67,71,76],voice:[60,62,64,67]}
$$('.head[data-course]').forEach(b=>b.addEventListener('click',()=>{unlock();const v=voiceOf(b.dataset.course),slow=['strings','cello','voice'].includes(v)?.42:.2;TUNES[v].forEach((m,i)=>sound(m,v,i*slow,.8));b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring')}))
const roll=$('#roll'),now=$('#now'),blocks=$$('.note'),button=$('#play')
const ring=b=>{b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring');const v=voiceOf(b.dataset.course),day=Number(b.style.getPropertyValue('--d'));sound([60,62,64,67,69,72,74][day],v,0,.9)}
blocks.forEach(b=>b.addEventListener('click',()=>{unlock();ring(b);dispatchEvent(new CustomEvent('lesson',{detail:{course:b.dataset.course,day:b.dataset.day}}))}))
let sweep=0
function endSweep(){cancelAnimationFrame(sweep);sweep=0;roll.classList.remove('on');button.textContent='시간표를 음악으로 듣기'}
button.addEventListener('click',()=>{
 if(sweep){endSweep();return}
 unlock();const total=parseFloat(getComputedStyle(roll).getPropertyValue('--hours'))*60,start=performance.now(),queue=[...blocks].sort((a,b)=>a.dataset.at-b.dataset.at)
 roll.classList.add('on');button.textContent='멈추기'
 const go=t=>{const m=(t-start)/11000*total;now.style.setProperty('--s',m);while(queue.length&&Number(queue[0].dataset.at)<=m)ring(queue.shift());if(m<total)sweep=requestAnimationFrame(go);else endSweep()}
 sweep=requestAnimationFrame(go)
})
