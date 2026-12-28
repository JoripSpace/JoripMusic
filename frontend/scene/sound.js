// 음원 파일 없이 파형을 합쳐 악기 소리를 만든다. 소리는 방문자가 누른 뒤에만 켜진다.
let audio,out
export const ready=()=>Boolean(audio)
export function unlock(){
 if(!audio){
  const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return false
  audio=new Context()
  const press=audio.createDynamicsCompressor(),room=audio.createConvolver(),wet=audio.createGain()
  const length=audio.sampleRate*1.3,impulse=audio.createBuffer(2,length,audio.sampleRate)
  for(let c=0;c<2;c++){const d=impulse.getChannelData(c);for(let i=0;i<length;i++)d[i]=(Math.random()*2-1)*(1-i/length)**3}
  room.buffer=impulse;wet.gain.value=.16
  out=audio.createGain();out.gain.value=.55
  out.connect(press);out.connect(room).connect(wet).connect(press);press.connect(audio.destination)
 }
 if(audio.state==='suspended')audio.resume()
 return true
}
const hz=midi=>440*2**((midi-69)/12)
const waves={}
const wave=(name,partials)=>waves[name]??=audio.createPeriodicWave(new Float32Array(partials.length+1),Float32Array.from([0,...partials]))
const VOICES={
 piano:{partials:[1,.5,.26,.16,.09,.06,.03,.02],attack:.004,decay:1.9,bright:7,shift:0},
 strings:{partials:[1,.62,.45,.38,.26,.2,.16,.12,.1,.07],attack:.13,hold:.75,bright:5,vibrato:6,shift:0},
 cello:{partials:[1,.7,.5,.3,.24,.16,.1,.07],attack:.12,hold:.95,bright:4.5,vibrato:5,shift:-24},
 flute:{partials:[1,.16,.07,.02],attack:.08,hold:.6,bright:6,vibrato:5,breath:.05,shift:12},
 guitar:{partials:[1,.75,.5,.4,.3,.2,.16,.1,.08],attack:.002,decay:1.1,bright:9,shift:-12},
 voice:{partials:[.6,1,.75,.3,.14,.06],attack:.1,hold:.8,bright:4,vibrato:5.500,shift:0},
}
export function sound(midi,voice='piano',delay=0,volume=1){
 if(!audio)return
 const v=VOICES[voice]||VOICES.piano,f=hz(midi+v.shift),t=audio.currentTime+delay,end=t+(v.decay?v.decay*(1.5-Math.min(.8,(midi-48)/60)):v.hold+.35)
 const gain=audio.createGain(),filter=audio.createBiquadFilter()
 filter.type='lowpass';filter.frequency.setValueAtTime(Math.min(12000,f*v.bright),t);if(v.decay)filter.frequency.exponentialRampToValueAtTime(f*1.6,end)
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.34*volume,t+v.attack)
 if(v.hold)gain.gain.setValueAtTime(.34*volume,t+v.hold)
 gain.gain.exponentialRampToValueAtTime(.0001,end)
 for(const cents of [-3,3]){
  const osc=audio.createOscillator();osc.setPeriodicWave(wave(voice,v.partials));osc.frequency.value=f;osc.detune.value=cents
  if(v.vibrato){const lfo=audio.createOscillator(),depth=audio.createGain();lfo.frequency.value=v.vibrato;depth.gain.setValueAtTime(0,t);depth.gain.linearRampToValueAtTime(14,t+.4);lfo.connect(depth).connect(osc.detune);lfo.start(t);lfo.stop(end)}
  osc.connect(filter);osc.start(t);osc.stop(end)
 }
 const hit=audio.createBufferSource(),noise=audio.createBuffer(1,audio.sampleRate*(v.breath?.6:.03),audio.sampleRate),d=noise.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(v.breath?v.breath*Math.sin(Math.PI*i/d.length):.12*(1-i/d.length))
 hit.buffer=noise;hit.connect(filter);hit.start(t)
 filter.connect(gain).connect(out)
}
export const voiceOf=name=>/첼로|베이스/.test(name)?'cello':/바이올린|비올라/.test(name)?'strings':/플루트|피리|리코더|클라/.test(name)?'flute':/기타|우쿨/.test(name)?'guitar':/노래|보컬|성악|합창/.test(name)?'voice':'piano'
