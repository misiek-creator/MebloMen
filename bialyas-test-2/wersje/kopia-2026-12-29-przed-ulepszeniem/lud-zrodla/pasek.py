from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); L=[]
    for w in (390,820,1366):
        c=b.new_context(viewport={'width':w,'height':800}); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
        pg.goto('file:///home/claude/BialyAS3/index.html')
        pg.evaluate("""()=>{window.__l=[];const n=performance.now();let c=0,o=0;const f=()=>{const e=window.__banEnd(),q=document.querySelectorAll('.barlud>g').length;if(q!=c){if(o)__l.push('po końcu o '+((performance.now()-o)/1000).toFixed(2)+'s');__l.push('ludzi '+q+' przy '+e.toFixed(2)+'s do końca');c=q}if(e<=0&&!o){o=performance.now();__l.push('BANER KONIEC')}requestAnimationFrame(f)};f()}""")
        L.append((w,pg,er))
        n=pg.evaluate("document.querySelectorAll('.fs').length*5")
        pg.wait_for_timeout(n*1000+2500); print(w,n,'s',er,pg.evaluate('__l'),flush=True); c.close()
