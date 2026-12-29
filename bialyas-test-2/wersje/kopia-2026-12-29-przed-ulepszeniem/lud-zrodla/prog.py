from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(390,780),(360,640),(820,1180),(1180,820),(768,1024),(1024,1366),(1366,768),(1920,1080),(800,360)]:
        c=b.new_context(viewport={'width':w,'height':h}); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
        pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(400); out=[]
        for sid in ['oferta','galeria','jak','o-nas','kontakt']:
            y0=pg.evaluate("s=>{const e=document.getElementById(s);return e.getBoundingClientRect().top+scrollY-innerHeight}",sid); hh=pg.evaluate("s=>document.getElementById(s).offsetHeight",sid)
            pg.evaluate("y=>scrollTo({top:y,behavior:'instant'})",y0-50); pg.wait_for_timeout(80); r='BRAK'
            y=y0
            while y<y0+h+100:
                y+=max(12,h*.03); pg.evaluate("y=>scrollTo({top:y,behavior:'instant'})",y); pg.wait_for_timeout(45)
                # kontakt ma stolik od początku: liczą się ludziki (>10 elementów)
                if pg.evaluate("s=>{const l=[...document.getElementById(s).querySelectorAll('.lud')].filter(x=>!x.closest('form'));return l.some(x=>s=='kontakt'?0:1)}",sid) or (sid=='kontakt' and pg.evaluate("window.__k||0")):
                    r=str(pg.evaluate("s=>((innerHeight-document.getElementById(s).getBoundingClientRect().top)/innerHeight).toFixed(2)",sid))+' naraz:'+str(pg.evaluate("document.querySelectorAll('section .lud').length")); break
            out.append(f"{sid}({hh}):{r}")
        print(w,h,er,out); c.close()
