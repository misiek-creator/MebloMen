import sys
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(390,800),(820,1180),(1024,768),(1180,820),(1366,1024),(1920,1080)]:
        pg=b.new_page(viewport={'width':w,'height':h}); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(900)
        print(w,er,pg.evaluate("""[...document.querySelectorAll('#proc .tx')].map(x=>{const r=e=>{const b=e.getBoundingClientRect();return [Math.round(b.left+b.width/2),Math.round(b.top),Math.round(b.bottom)]},li=x.closest('li');return {li:r(li)[0],b:r(li.querySelector('b'))[0],tag:r(x.querySelector('.tag')),ex:r(x.querySelector('.ex'))}}).map(o=>JSON.stringify(o)).join(' ')"""),'szer',pg.evaluate('document.documentElement.scrollWidth'))
        if w in(1180,1366): pg.evaluate("document.getElementById('proc').scrollIntoView({block:'center',behavior:'instant'})"); pg.wait_for_timeout(3500); pg.locator('#proc').screenshot(path=f'jak-{w}.png')
        pg.close()
