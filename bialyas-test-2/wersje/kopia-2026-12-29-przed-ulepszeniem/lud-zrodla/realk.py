from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in [360,820]:
        c=b.new_context(viewport={'width':w,'height':800},has_touch=True,is_mobile=True); pg=c.new_page(); er=[]
        pg.on('pageerror',lambda e:er.append(str(e))); pg.on('console',lambda m:er.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        pg.goto('file:///home/claude/BialyAS3/kalkulator.html'); pg.wait_for_timeout(1500); n0=pg.locator('.lud').count()
        pg.click('text=+ Nowy projekt'); i=pg.query_selector('#pvForm input'); i.fill('T'); i.press('Enter'); pg.wait_for_timeout(5000)
        n1=pg.locator('.lud').count(); sw=pg.evaluate('document.documentElement.scrollWidth')
        pg.click('#projBtn'); pg.wait_for_timeout(300); vis=pg.evaluate("!document.getElementById('projView').hidden"); pg.wait_for_timeout(24000); n2=pg.locator('.lud').count()
        pg.click('#pvBack') ; pg.wait_for_timeout(2500); n3=pg.locator('.lud').count()
        print(w,er,'lista',n0,'projekt',n1,'szer',sw,'przycisk działa',vis,'po',n2,'ponownie',n3); c.close()
