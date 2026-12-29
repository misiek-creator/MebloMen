from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in [360,390,820,1366]:
        c=b.new_context(viewport={'width':w,'height':800},has_touch=w<1000,is_mobile=w<1000); pg=c.new_page(); er=[]
        pg.on('pageerror',lambda e:er.append(str(e))); pg.on('console',lambda m:er.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300); out=[]
        for sid in ['oferta','galeria','jak','o-nas','kontakt','sb','jak']:
            pg.evaluate("s=>{const e=document.getElementById(s);scrollTo({top:e.getBoundingClientRect().top+scrollY-(s=='sb'?400:80),behavior:'instant'})}",sid); pg.wait_for_timeout(1500)
            out.append(sid+':'+str(pg.evaluate("s=>{const r=document.getElementById(s);const b=(s=='sb'?r.parentElement:r);return b.querySelectorAll('.lud').length}",sid)))
        pg.wait_for_timeout(13000)
        print(w,er,out,'jak:',repr(pg.evaluate("document.querySelector('#jak h2').style.transform")),'szer',pg.evaluate('document.documentElement.scrollWidth'),'zostało',pg.evaluate("document.querySelectorAll('.lud').length")); c.close()
