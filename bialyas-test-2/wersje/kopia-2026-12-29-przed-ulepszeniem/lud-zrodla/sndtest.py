from playwright.sync_api import sync_playwright
import numpy as np
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('about:blank'); pg.add_script_tag(content=open('snd.js').read()+';window.SND=SND')
    r=pg.evaluate("""async()=>{const out={};for(const n of Object.keys(SND.F)){const C=new OfflineAudioContext(1,44100*6,44100);const gg=C.createGain();gg.gain.value=SND.G[n]||1;gg.connect(C.destination);const d=SND.F[n](C,gg,.01,{});const b=(await C.startRendering()).getChannelData(0);let pk=0,e=0,last=0;for(let i=0;i<b.length;i++){const a=Math.abs(b[i]);if(a>pk)pk=a;e+=a*a;if(a>.004)last=i}
      const N=4096;let best=[];let mx=0,at=0;for(let i=0;i+N<b.length;i+=N){let s=0;for(let k=0;k<N;k++)s+=b[i+k]**2;if(s>mx){mx=s;at=i}}let bf=0,bm=0,ce=0,sm=0;for(let f=60;f<8000;f*=1.03){let re=0,im=0;for(let k=0;k<N;k++){const w=b[at+k]*(.5-.5*Math.cos(2*Math.PI*k/N));re+=w*Math.cos(2*Math.PI*f*k/44100);im+=w*Math.sin(2*Math.PI*f*k/44100)}const m=Math.hypot(re,im);if(m>bm){bm=m;bf=f}ce+=f*m;sm+=m}
      out[n]=[+d.toFixed(2),+(last/44100).toFixed(2),+pk.toFixed(3),+Math.sqrt(mx/N).toFixed(3),Math.round(bf),Math.round(ce/sm),b.some(Number.isNaN)]}
     for(const n of Object.keys(SND.L)){const C=new OfflineAudioContext(1,44100*2,44100);const l=SND.L[n](C,C.destination);l.set(.6,0);const b=(await C.startRendering()).getChannelData(0);let e=0,pk=0;for(const v of b){e+=v*v;pk=Math.max(pk,Math.abs(v))}out['~'+n]=[2,2,+pk.toFixed(3),+Math.sqrt(e/b.length).toFixed(3),0,0,false]}return out}""")
    print(er); print('nazwa  czas  koniec szczyt rms dominanta środek NaN')
    for k,v in r.items(): print(k.ljust(9),v)
