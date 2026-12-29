import sys
from playwright.sync_api import sync_playwright
from PIL import Image
sid,w,dur,step=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':w,'height':760 if w<700 else 800},device_scale_factor=2)
    er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.on('console',lambda m:er.append(m.text) if m.type=='error' and 'net::' not in m.text else None)
    # sterowany zegar: klatki dokładnie co step
    pg.add_init_script("""(()=>{let T=0,q=[],id=1;const real=performance.now.bind(performance);window.__man=false;const R=window.requestAnimationFrame.bind(window);
     window.requestAnimationFrame=f=>window.__man?(q.push(f),id++):R(f);performance.now=()=>window.__man?T:real();window.__go=()=>{T=real();window.__man=true};window.__adv=s=>{const n=Math.round(s*60);for(let i=0;i<n;i++){T+=1000/60;const z=q;q=[];z.forEach(f=>f(T))}}})()""")
    pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(400)
    if sid=='bar': pg.evaluate('__go()'); pg.wait_for_timeout(1700)
    else:
        pg.evaluate('__go()')
        pg.evaluate("s=>{const e=document.getElementById(s);window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(s=='sb'?400:90),behavior:'instant'})}",sid); pg.wait_for_timeout(500)
    r=pg.evaluate("s=>{if(s=='bar')return {x:0,y:0,h:130};const e=s=='sb'?document.getElementById('sb'):document.querySelector('#'+s+' h2');const b=e.getBoundingClientRect(),o=e.style.transform;return {x:0,y:b.top-(s=='sb'?62:34),h:b.height+(s=='sb'?74:46)}}",sid)
    cw=min(w,int(sys.argv[5]) if len(sys.argv)>5 else 390); fr=[]
    n=int(dur/step)
    for k in range(int(8.6*60)): pg.evaluate('__adv(1/60)')
    for i in range(n):
        for k in range(int(round(step*60))): pg.evaluate('__adv(1/60)')
        pg.wait_for_timeout(5)
        pg.screenshot(path='/tmp/f.png',clip={'x':r['x']+140,'y':max(0,r['y']),'width':cw,'height':r['h']}); fr.append(Image.open('/tmp/f.png').convert('RGB').copy())
    c=6 if cw<=400 else 3; W,H=fr[0].size; sc=1.3; W2,H2=int(W*sc),int(H*sc); rows=(n+c-1)//c
    im=Image.new('RGB',(c*W2,rows*(H2+4)),'#c33')
    for i,f in enumerate(fr): im.paste(f.resize((W2,H2),Image.LANCZOS),((i%c)*W2,(i//c)*(H2+4)))
    im.save(f'zoom-{sid}-{w}.png'); print(sid,w,er,im.size,'svg zostało:',pg.evaluate("document.querySelectorAll('.lud').length"))
