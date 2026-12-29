from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(390,800),(820,1100),(1366,800)]:
        c=b.new_context(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=w<1000); pg=c.new_page()
        pg.goto('file:///home/claude/BialyAS3/kalkulator.html'); pg.wait_for_timeout(800)
        pg.click('text=+ Nowy projekt'); pg.wait_for_timeout(300)
        i=pg.query_selector('#pvForm input')
        if i: i.fill('Test'); i.press('Enter')
        pg.wait_for_timeout(1000); pg.screenshot(path=f'k0-{w}.png')
        print(w,pg.evaluate("""()=>['.babar','.bab-l','.hdr','.figwrap','.figwrap h2','#projView'].map(s=>{const e=document.querySelector(s);if(!e)return s+':-';const r=e.getBoundingClientRect(),c=getComputedStyle(e);return s+': '+[r.left,r.top+scrollY,r.width,r.height].map(Math.round)+' '+c.position+' '+c.overflow+' z'+c.zIndex+' '+c.display}).join('\\n')+'\\n'+[...document.querySelectorAll('.babar>*,.bab-l>*')].map(e=>e.tagName+'.'+(e.className.baseVal??e.className)+Math.round(e.getBoundingClientRect().left)+'-'+Math.round(e.getBoundingClientRect().right)).join(' ')"""))
        c.close()
