import re,sys
from playwright.sync_api import sync_playwright
from PIL import Image
K='/home/claude/kasidomek/'
s=open(K+'templates/page.php').read()
s=re.sub(r"<\?php echo esc_url\(KASI_URL \. '([^']*)'.*?\?>",lambda m:'file://'+K+m[1].split('?')[0],s); s=re.sub(r'<\?php.*?\?>','',s,flags=re.S)
if 'style.css' not in s: s=s.replace('</head>',f'<link rel="stylesheet" href="file://{K}assets/style.css"></head>')
open('/tmp/kas.html','w').write(s)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(390,780),(820,1180),(1366,768)]:
        cx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=3,has_touch=w<1000); pg=cx.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///tmp/kas.html')
        def box(): return pg.evaluate("(()=>{const d=[...document.querySelectorAll('.bar-in>div')].find(d=>d.style.cursor=='pointer');if(!d||d.style.display=='none')return null;const r=d.getBoundingClientRect(),m=document.querySelector('#mb').getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,mb:m.x,top:document.elementFromPoint(r.x+22,r.y+20)===d}})()")
        for _ in range(80):
            pg.wait_for_timeout(250); r=box()
            if r: break
        print(w,r); pg.wait_for_timeout(2600)
        c={'x':max(0,r['x']-45),'y':0,'width':min(140,w-max(0,r['x']-45)),'height':r['y']+r['h']+6}; fr=[]
        def shot(): pg.screenshot(path='/tmp/t.png',clip=c); fr.append(Image.open('/tmp/t.png').convert('RGB'))
        shot(); (pg.touchscreen.tap if w<1000 else pg.mouse.click)(r['x']+22,r['y']+20)
        for i in range(1): pg.wait_for_timeout(230); shot()
        print(w,'błędy',er)
        W,H=fr[0].size; o=Image.new('RGB',(14*(W//2+4),3*(H//2+4)),'red')
        for i,f in enumerate(fr): o.paste(f.resize((W//2,H//2)),((i%14)*(W//2+4),(i//14)*(H//2+4)))
        o.save(f'/home/claude/lud/tur-{w}.png'); m=pg.locator('.mpb');m.scroll_into_view_if_needed();pg.wait_for_timeout(700);m.screenshot(path=f'/home/claude/lud/mapa-{w}.png');cx.close()
