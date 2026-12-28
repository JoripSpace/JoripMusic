import type {SiteData} from './data.ts'

export const esc=(value:string)=>String(value||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const lines=(value='')=>value.split('\n').map(line=>line.trim()).filter(Boolean)
const DAYS=['월','화','수','목','금','토','일']
const minutes=(value='')=>{const m=value.match(/(\d{1,2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):NaN}
// 첫 달 네 주 동안 쓰는 건반이 하나에서 두 손 전체로 늘어난다.
const HANDS=[[7],[7,8,9,10,11],[3,7,8,9,10,11],[0,2,4,7,8,9,10,11,12]]
const mini=(on:number[])=>`<span class="mini" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i${on.includes(i)?' class="on"':''}></i>`).join('')}</span>`

export function view({boards,form}:SiteData){
 const info=boards.info?.[0],f=info?.fields??{},name=info?.title||'음악학원',phone=f.phone||''
 const courses=boards.courses??[],tone=(title:string)=>Math.max(0,courses.findIndex(c=>c.title===title))%6
 const lessons=(boards.lessons??[]).map(l=>({l,day:DAYS.indexOf(l.fields.day),from:minutes(l.fields.start),to:minutes(l.fields.end)})).filter(x=>x.day>=0&&x.to>x.from)
 const open=Math.floor(Math.min(600,...lessons.map(x=>x.from))/60),close=Math.ceil(Math.max(1200,...lessons.map(x=>x.to))/60)
 const days=lessons.some(x=>x.day===6)?7:6
 const axis=`<style>#roll{--hours:${close-open};--days:${days}}</style>`+DAYS.slice(0,days).map((d,i)=>`<b class="day" style="--d:${i}">${d}</b>`).join('')+Array.from({length:close-open},(_,i)=>`<b class="hour" style="--s:${i*60}">${open+i}시</b>`).join('')
 const slots:Record<string,string>={
  name:esc(name),phone:esc(phone),tel:esc(phone.replace(/[^\d+]/g,'')),address:esc(f.address),hours:esc(f.hours),business:esc(f.business),
  notice:esc(form?.description||''),tips:lines(f.notice).map(l=>`<li>${esc(l)}</li>`).join(''),axis,
  courses:courses.map((c,i)=>`<li style="--n:${i%6};--c:var(--c${i%6})"><button type="button" class="head" data-course="${esc(c.title)}" aria-label="${esc(c.title)} 소리 듣기"><span>${esc(c.title)}</span></button><h3>${esc(c.title)}</h3><p>${esc(c.excerpt)}</p><dl><div><dt>나이</dt><dd>${esc(c.fields.age)}</dd></div><div><dt>수업</dt><dd>${esc(c.fields.time)}</dd></div><div><dt>한 달</dt><dd>${esc(c.fields.price)}</dd></div></dl></li>`).join(''),
  lessons:lessons.map(({l,day,from,to})=>`<button type="button" class="note" data-course="${esc(l.title)}" data-day="${esc(l.fields.day)}" data-at="${from-open*60}" style="--d:${day};--s:${from-open*60};--l:${to-from};--c:var(--c${tone(l.title)})" aria-label="${esc(l.fields.day)}요일 ${esc(l.fields.start)}부터 ${esc(l.fields.end)}까지 ${esc(l.title)} ${esc(l.fields.level)}"><b>${esc(l.title)}</b><span>${esc(l.fields.start)}</span><span>${esc(l.fields.level)}</span></button>`).join(''),
  weeks:(boards.weeks??[]).slice(0,4).map((w,i)=>`<li>${mini(HANDS[i])}<b>${i+1}주</b><h3>${esc(w.title)}</h3><p>${esc(w.excerpt)}</p></li>`).join(''),
  teachers:(boards.teachers??[]).map((t,i)=>`<li style="--c:var(--c${tone((t.fields.instrument||'').split(",")[0].trim())})"><h3>${esc(t.title)}</h3><b>${esc(t.fields.instrument)}</b><p>${esc(t.excerpt)}</p><span>${esc(t.fields.major)}</span></li>`).join(''),
  concerts:(boards.concerts??[]).map((c,i)=>{const [,m,d]=(c.fields.date||'').match(/\d{4}\D(\d{1,2})\D(\d{1,2})/)||[];return `<li class="p${i%3}"><b>${m?`${Number(m)}.${Number(d)}`:esc(c.fields.date)}</b><h3>${esc(c.title)}</h3><p>${esc(c.excerpt)}</p></li>`}).join(''),
 }
 const schema={'@type':'MusicSchool',name,telephone:phone,address:f.address||'',makesOffer:courses.map(c=>({'@type':'Offer',itemOffered:{'@type':'Course',name:c.title,description:c.excerpt}}))}
 return {slots,schema}
}
