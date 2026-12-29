from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':390,'height':760},device_scale_factor=3);er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('file:///home/claude/BialyAS3/index.html');pg.wait_for_timeout(500);pg.evaluate("document.querySelector('#sb').scrollIntoView({block:'end',behavior:'instant'})");fr=[]
    for i in range(16):
        pg.wait_for_timeout(700);r=pg.evaluate("(()=>{const r=document.querySelector('[name=n]').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
        pg.screenshot(path='/tmp/p.png',clip={'x':r[0],'y':max(0,r[1]-25),'width':r[2],'height':r[3]+30});fr.append(Image.open('/tmp/p.png').convert('RGB').resize((400,int(400*(r[3]+30)/r[2]))))
    h=fr[0].height;o=Image.new('RGB',(1600,4*h))
    for i,f in enumerate(fr):o.paste(f,((i%4)*400,(i//4)*h))
    o.save('pisz.png');print(er)
