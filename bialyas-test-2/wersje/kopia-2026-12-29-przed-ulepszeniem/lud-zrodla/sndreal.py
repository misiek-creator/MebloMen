# prawdziwa strona: co i kiedy gra, czy gra tylko jedna scena, przycisk, odblokowanie dotknięciem
from playwright.sync_api import sync_playwright
HOOK="""window.__log=[];const _p=SND.play;let _l={};SND.play=function(S,n,x){const h=_p.call(SND,S,n,x);const real=!!h.stop&&h.stop.toString().includes('setTarget');const id=(S.box.id||S.box.className||S.box.tagName)+(S.svg.className.baseVal);__log.push([id.trim(),n,real?1:0]);return h};0"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.on('console',lambda m:er.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
    pg.goto('file:///home/claude/BialyAS3/index.html'); pg.evaluate(HOOK); st=lambda:pg.evaluate("document.querySelector('.dzw').className+' '+document.querySelector('.dzw').getAttribute('aria-label')")
    print('start',st()); pg.wait_for_timeout(3000); n0=pg.evaluate("__log.filter(l=>l[2]).length"); pg.touchscreen.tap(195,640); pg.wait_for_timeout(500); print('przed dotknięciem grało',n0,'po dotknięciu',st())
    pg.wait_for_timeout(6000); print('pasek',pg.evaluate("__log.map(l=>l[1]+l[2]).join(' ')"))
    for sid,t in [('oferta',9),('galeria',13),('jak',12),('o-nas',25),('kontakt',11),('sb',18)]:
        pg.evaluate("__log.length=0"); pg.evaluate("s=>{const e=document.getElementById(s);scrollTo({top:e.getBoundingClientRect().top+scrollY-(s=='sb'?400:80),behavior:'instant'})}",sid); pg.wait_for_timeout(t*1000)
        print(sid,pg.evaluate("(()=>{const o={};__log.forEach(l=>{const k=l[1]+(l[2]?'':'(cicho)');o[k]=(o[k]||0)+1});return JSON.stringify(o)})()"),flush=True)
    pg.tap('.dzw'); pg.wait_for_timeout(200); print('po wyłączeniu',st()); pg.tap('.dzw'); pg.wait_for_timeout(200); print('po włączeniu',st(),er); c.close()
    c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('file:///home/claude/BialyAS3/kalkulator.html'); pg.evaluate(HOOK); pg.wait_for_timeout(500); pg.tap('text=+ Nowy projekt'); i=pg.query_selector('#pvForm input'); i.fill('T'); i.press('Enter'); pg.wait_for_timeout(25000)
    print('kalkulator',pg.evaluate("__log.map(l=>l[1]+l[2]).filter(x=>!x.startsWith('step')).join(' ')"),er,st()); c.close()
