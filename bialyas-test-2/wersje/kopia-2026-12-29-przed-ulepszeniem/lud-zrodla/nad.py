from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); rows=[]
    for w,h in [(390,780),(820,1180)]:
        im=[]
        for s,t in [('oferta',2600),('galeria',3300),('jak',2600),('o-nas',9000),('kontakt',4500)]:
            pg=b.new_page(viewport={'width':w,'height':h}); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300)
            pg.evaluate("s=>{const e=document.getElementById(s);scrollTo({top:e.getBoundingClientRect().top+scrollY-110,behavior:'instant'})}",s); pg.wait_for_timeout(t)
            pg.evaluate("s=>{const l=document.querySelector('#'+s+' h2').getBoundingClientRect();scrollBy({top:l.bottom-58,behavior:'instant'})}",s); pg.wait_for_timeout(350)
            pg.screenshot(path='/tmp/n.png',clip={'x':0,'y':0,'width':w,'height':130}); im.append(Image.open('/tmp/n.png').convert('RGB'))
            if er: print(s,er)
            if s=='oferta' and w==390:
                pg.locator('header button').first.click(); pg.wait_for_timeout(600); print('menu nad animacją:',pg.evaluate("getComputedStyle(document.getElementById('drawer')).zIndex"))
            pg.close()
        o=Image.new('RGB',(w,135*len(im)),'red')
        for i,x in enumerate(im):o.paste(x,(0,i*135))
        rows.append(o)
    o=Image.new('RGB',(sum(r.width for r in rows)+10,rows[0].height),'red');x=0
    for r in rows:o.paste(r,(x,0));x+=r.width+10
    o.save('nad.png')
