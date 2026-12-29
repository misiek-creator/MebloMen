import sys
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); im=[]
    for w,h in [(390,780),(820,1180),(1180,820),(1366,768),(1920,1080)]:
        pg=b.new_page(viewport={'width':w,'height':h}); pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300); pg.click('#fnext',force=True) if pg.locator('#fnext').is_visible() else pg.locator('#fd button').nth(1).dispatch_event('click'); pg.wait_for_timeout(1900)
        r=pg.evaluate("(()=>{const r=document.getElementById('start').getBoundingClientRect(),i=document.querySelectorAll('.fs')[1].querySelector('img');return [r.width,r.height,i.currentSrc.split('/').pop(),i.naturalWidth]})()"); print(w,h,r); pg.screenshot(path='/tmp/b.png'); x=Image.open('/tmp/b.png').convert('RGB'); x.thumbnail((700,560)); im.append(x)
    o=Image.new('RGB',(sum(i.width for i in im)+40,560),'red');x=0
    for i in im:o.paste(i,(x,0));x+=i.width+10
    o.save('/home/claude/lud/ban.png')
