/* DŹWIĘKI LUDZIKÓW – wszystko liczone na żywo (Web Audio), bez plików i bez słów; gra tylko ostatnio otwarta scena */
const SND=(()=>{
const R=Math.random,{sin,min,max,PI}=Math;let nb=null;
const noise=C=>{if(!nb||nb.sampleRate!==C.sampleRate){nb=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}const s=C.createBufferSource();s.buffer=nb;s.loop=true;return s};
const env=(C,o,t,d,g,a=.004)=>{const e=C.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(g*.001,t+d);e.connect(o);return e};
const tone=(C,o,t,type,f0,f1,d,g,a)=>{const s=C.createOscillator();s.type=type;s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+d);s.connect(env(C,o,t,d,g,a));s.start(t);s.stop(t+d+.02);return d};
const ns=(C,o,t,d,g,type,f0,f1,q=1,a)=>{const s=noise(C),b=C.createBiquadFilter();b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);s.connect(b);b.connect(env(C,o,t,d,g,a));s.start(t,R()*1.5);s.stop(t+d+.02);return d};
const rn=(a,b)=>a+(b-a)*R();
const F={
 step:(C,o,t,x={})=>{const r=x.run||0;tone(C,o,t,'sine',rn(125,150),62,.07,.16+.1*r);return ns(C,o,t,.055,.11+.07*r,'bandpass',rn(800,1100),420,.8)},
 wood:(C,o,t,x={})=>{const f=(x.f||1)*rn(.95,1.05);tone(C,o,t,'triangle',330*f,240*f,.09,.3);tone(C,o,t,'sine',820*f,700*f,.04,.12);return ns(C,o,t,.03,.12,'bandpass',1500*f,900,1.5)},
 thud:(C,o,t)=>{tone(C,o,t,'sine',120,42,.28,.75);tone(C,o,t,'triangle',210,120,.09,.25);return ns(C,o,t,.16,.35,'lowpass',900,160,.7)},
 creak:(C,o,t,x={})=>{const d=x.d||.7,s=C.createOscillator(),b=C.createBiquadFilter(),e=C.createGain(),b2=C.createBiquadFilter();s.type='sawtooth';let f=x.f||48;for(let k=0;k<d;k+=.045)s.frequency.linearRampToValueAtTime(f*(1+.9*sin(k/d*PI)+rn(-.12,.12)),t+k);b.type='bandpass';b.Q.value=9;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1350,t+d*.6);b.frequency.linearRampToValueAtTime(900,t+d);b2.type='highpass';b2.frequency.value=350;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.5,t+.06);e.gain.linearRampToValueAtTime(.35,t+d*.8);e.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(b2);b2.connect(e);e.connect(o);s.start(t);s.stop(t+d+.02);return d},
 shutter:(C,o,t)=>{ns(C,o,t,.035,.5,'bandpass',3200,1800,1.2);tone(C,o,t,'square',1500,500,.02,.07);ns(C,o,t+.075,.05,.4,'bandpass',2200,1200,1.2);return .4+tone(C,o,t+.1,'sine',2600,5200,.35,.025)},
 beep:(C,o,t)=>{tone(C,o,t,'sine',1980,1980,.06,.13);return .12+tone(C,o,t+.12,'sine',1980,1980,.07,.13)},
 ring:(C,o,t)=>{const e=C.createGain();e.gain.value=0;for(let k=0;k<.66;k+=.042){e.gain.setValueAtTime(.17,t+k);e.gain.exponentialRampToValueAtTime(.05,t+k+.04)}e.gain.linearRampToValueAtTime(0,t+.78);e.connect(o);for(const [f,g] of [[1180,1],[1475,.8],[2950,.28]]){const s=C.createOscillator(),x=C.createGain();s.frequency.value=f;x.gain.value=g;s.connect(x);x.connect(e);s.start(t);s.stop(t+.8)}return .8},
 click:(C,o,t)=>{tone(C,o,t,'triangle',900,420,.03,.3);return ns(C,o,t,.025,.3,'bandpass',2400,1500,1)},
 ding:(C,o,t,x={})=>{const f=x.f||1318;tone(C,o,t,'sine',f,f,.7,.2);tone(C,o,t,'sine',f*2.76,f*2.76,.25,.05);return .7},
 tada:(C,o,t)=>{[[523,0,.16],[659,.0,.16],[784,.17,.75],[1047,.17,.75],[659,.17,.75]].forEach(([f,a,d])=>{tone(C,o,t+a,'triangle',f,f,d,.16,.012);tone(C,o,t+a,'sine',f*2,f*2,d*.6,.03,.012)});return .95},
 boing:(C,o,t)=>{const s=C.createOscillator(),e=env(C,o,t,.42,.3,.01);s.type='triangle';for(let k=0;k<=.4;k+=.02)s.frequency.linearRampToValueAtTime(170+420*k+60*sin(k*75)*(1-k*2),t+k+.001);s.connect(e);s.start(t);s.stop(t+.44);return .42},
 press:(C,o,t)=>{tone(C,o,t,'sine',180,70,.13,.5);return ns(C,o,t,.05,.2,'bandpass',900,500,1)},
 whoosh:(C,o,t)=>ns(C,o,t,.26,.4,'bandpass',500,2200,1.3,.1),
 pop:(C,o,t)=>tone(C,o,t,'sine',420,980,.07,.3),
 zip:(C,o,t)=>{ns(C,o,t,.34,.4,'bandpass',1200,5200,2,.03);tone(C,o,t,'sawtooth',300,1500,.33,.05,.05);ns(C,o,t+.34,.04,.6,'bandpass',2600,1400,1);return .4},
 glass:(C,o,t)=>{const f=rn(.97,1.03);tone(C,o,t,'triangle',560*f,330*f,.07,.45,.001);tone(C,o,t,'sine',2350*f,2280*f,.16,.16,.001);tone(C,o,t,'sine',3720*f,3650*f,.1,.07,.001);ns(C,o,t,.02,.35,'bandpass',2600,1600,1,.001);return .2}};
/* wyrównanie głośności */
const VOL=.95,G={wood:1.7,click:1.6,pop:1.3,ding:1.2,step:2.6,creak:3,glass:1.3,whoosh:2.2,tada:.8,ring:.8,beep:1.2,shutter:1.7,zip:1.7,thud:.9};
/* dźwięki ciągłe: poziom 0–1 podawany w każdej klatce */
const L={
 ratchet:(C,o)=>{const s=noise(C),b=C.createBiquadFilter(),g=C.createGain(),l=C.createOscillator(),lg=C.createGain();lg.gain.value=0;b.type='bandpass';b.frequency.value=3000;b.Q.value=1.6;s.connect(b);b.connect(g);l.type='sawtooth';l.connect(lg);lg.connect(g.gain);g.connect(o);g.gain.value=0;[s,l].forEach(n=>n.start());return {set(v,t){g.gain.setTargetAtTime(.1*min(1,v*2),t,.03);lg.gain.setTargetAtTime(.12*min(1,v*2),t,.03);l.frequency.setTargetAtTime(12+26*v,t,.04)},n:[s,l]}}};
let C=null,out=null,on=true;try{on=localStorage.getItem('bialyas-dzwiek')!=='0'}catch(e){}
const ch=[],nop={stop(){}},ok=()=>C&&C.state==='running';let bt=null,un=0;
const ui=()=>{if(!bt)return;const a=on&&ok();bt.setAttribute('aria-pressed',a);bt.setAttribute('aria-label',a?'Wyłącz dźwięk':'Włącz dźwięk');bt.classList.toggle('off',!a)};
const make=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}C=new A();const k=C.createDynamicsCompressor();k.threshold.value=-16;k.ratio.value=5;out=C.createGain();out.gain.value=on?VOL:0;out.connect(k);k.connect(C.destination);C.onstatechange=ui};
/* przeglądarki pozwalają na dźwięk dopiero po pierwszym dotknięciu strony */
/* tryb cichy w iPhonie/iPadzie wycisza „ambient”; gdy ktoś sam włączy głośnik, gramy jak film („playback”) */
let sil=null;const loud=()=>{try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch(e){}
 if(!/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)||!navigator.maxTouchPoints)return;if(!sil){const n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);sil=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));sil.loop=true}sil.play().catch(()=>{})};
const unlock=()=>{if(ok())return;if(!C)make();try{if(on&&localStorage.getItem('bialyas-dzwiek')==='1')loud()}catch(e){}if(C&&C.state!=='running'&&!document.hidden){un=performance.now();{const q=C.createBufferSource();q.buffer=C.createBuffer(1,1,22050);q.connect(C.destination);q.start(0)}C.resume().then(ui,()=>{})}};
['pointerup','touchend','click','keydown'].forEach(e=>addEventListener(e,unlock,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(!C)return;if(document.hidden){C.suspend();sil&&sil.pause()}else C.resume().catch(()=>{})});
const seen=S=>{if(!S.on||!S.svg.isConnected||S.svg.classList.contains('hid'))return false;const r=S.box.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0};
const mix=()=>{let f=false;for(let i=ch.length-1;i>=0;i--){const c=ch[i],top=!f&&seen(c.S);if(top)f=true;if(c.top!==top||c.fresh){c.top=top;if(c.g){c.fresh=false;c.g.gain.setTargetAtTime(top?1:0,C.currentTime,.05)}}}};
const chan=S=>{let c=ch.find(c=>c.S===S);if(!c){c={S,g:null,top:false,fresh:true,lp:[]};ch.push(c)}if(!c.g&&ok()){c.g=C.createGain();c.g.gain.value=0;c.g.connect(out);c.fresh=true}return c};
const api={F,L,
 play(S,n,x){const c=chan(S);mix();if(!c.g||!on||!c.top)return nop;const g=C.createGain();g.gain.value=G[n]||1;g.connect(c.g);const d=F[n](C,g,C.currentTime+.01,x);setTimeout(()=>{try{g.disconnect()}catch(e){}},d*1000+900);return {stop(){g.gain.setTargetAtTime(0,C.currentTime,.05)}}},
 loop(S,n){const c=chan(S);let l=null;return {set(v){if(!l){if(!v||!ok())return;chan(S);l=L[n](C,c.g);c.lp.push(l)}l.set(max(0,min(1,v)),C.currentTime)}}},
 tick(S){const c=ch.find(c=>c.S===S);if(!c)return;if(c.g||ok())mix()},
 close(S){const i=ch.findIndex(c=>c.S===S);if(i<0)return;const c=ch.splice(i,1)[0];if(c.g){c.g.gain.setTargetAtTime(0,C.currentTime,.08);setTimeout(()=>{c.lp.forEach(l=>l.n.forEach(n=>{try{n.stop()}catch(e){}}));c.g.disconnect()},700)}},
 button(){const st=document.createElement('style');st.textContent='.dzw{position:fixed;left:16px;bottom:16px;z-index:16;width:42px;height:42px;min-height:0;padding:0;border-radius:50%!important;border:1px solid #b08a57;background:rgba(242,238,231,.94);display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.10)}.dzw .w{transition:opacity .2s}.dzw .x{opacity:0}.dzw.off .w{opacity:0}.dzw.off .x{opacity:1}@media print{.dzw{display:none}}';document.head.append(st);
  bt=document.createElement('button');bt.type='button';bt.className='dzw off';bt.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b08a57" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="w" d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';document.body.append(bt);
  const ping=(k=0)=>{if(!on)return;if(!ok()){if(k<15)setTimeout(()=>ping(k+1),100);return}F.ding(C,out,C.currentTime+.03,{f:1046});F.ding(C,out,C.currentTime+.17,{f:1568});ui()};
  bt.addEventListener('click',()=>{const first=on&&performance.now()-un<700;if(!first)on=!on;if(on){loud();if(!C)make();if(C.state!=='running')C.resume().catch(()=>{})}else if(sil)sil.pause();try{localStorage.setItem('bialyas-dzwiek',on?'1':'0')}catch(e){}if(out)out.gain.setTargetAtTime(on?VOL:0,C.currentTime,.04);if(on)ping();ui()});ui()}};
api.G=G;return api})();
