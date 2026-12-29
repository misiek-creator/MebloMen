from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    P=[]
    for w,h in [(1180,820)]:
        c=b.new_context(viewport={'width':w,'height':h}); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e,er=er:er.append(str(e))); pg.on('console',lambda m,er=er:er.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300)
        go=lambda s:pg.evaluate("s=>{const e=document.getElementById(s);scrollTo({top:e.getBoundingClientRect().top+scrollY-(s=='sb'?400:80),behavior:'instant'})}",s)
        n=lambda s:pg.evaluate("s=>{const r=document.getElementById(s);return (s=='sb'?r.parentElement:r).querySelectorAll('.lud').length}",s)
        ids=['oferta','galeria','jak','o-nas','kontakt','sb']; first=[]
        for s in ids: go(s); pg.wait_for_timeout(1300); first.append(n(s))
        pg.wait_for_timeout(24000); left=pg.evaluate("document.querySelectorAll('.lud').length"); again=[]
        for s in ids: go(s); pg.wait_for_timeout(1000); again.append(n(s))
        print(w,er,'pierwszy raz',first,'po końcu',left,'drugi raz',again,'nagłówek',repr(pg.evaluate("[...document.querySelectorAll('#jak h2')].map(e=>e.style.transform).join('')")),'przycisk głośnika',pg.locator('.dzw').count(),'szer',pg.evaluate("document.documentElement.scrollWidth"),flush=True); c.close()
    c=b.new_context(viewport={'width':820,'height':1180}); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('file:///home/claude/BialyAS3/kalkulator.html'); pg.wait_for_timeout(400); pg.click('text=+ Nowy projekt'); i=pg.query_selector('#pvForm input'); i.fill('T'); i.press('Enter')
    t=0; mx=[1e9,-1e9]
    pg.wait_for_timeout(1500)
    while pg.locator('.lud').count() and t<40:
        r=pg.evaluate("(()=>{const g=[...document.querySelectorAll('.lud>g')].filter(g=>g.querySelector('ellipse')).map(g=>g.getBoundingClientRect());return g.length?[Math.min(...g.map(r=>r.left)),Math.max(...g.map(r=>r.right)),g.length]:null})()")
        if r: mx=[min(mx[0],r[0]),max(mx[1],r[1])]; last=r
        pg.wait_for_timeout(200); t+=.2
    print('skos',er,'trwa ok.',round(t+1.5),'s; koniec: lewy',round(last[0]),'prawy',round(last[1])); pg.click('#projBtn'); pg.wait_for_timeout(300); pg.click('#pvBack'); pg.wait_for_timeout(2500); print('drugie wejście',pg.locator('.lud').count())
