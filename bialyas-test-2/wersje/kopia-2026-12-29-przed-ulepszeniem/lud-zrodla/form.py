from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(360,740),(390,780),(820,1180),(1366,768)]:
        pg=b.new_page(viewport={'width':w,'height':h}); pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300)
        print(w,pg.evaluate("""()=>{const f=document.getElementById('sb').parentElement,F=f.getBoundingClientRect();return f.tagName+' '+Math.round(F.width)+'x'+Math.round(F.height)+' '+[...f.querySelectorAll('input,textarea,label,button,p')].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return e.tagName+(e.name?'['+e.name+' '+e.type+' ph='+e.placeholder+']':'')+'('+(e.id||'')+' '+(e.parentElement.tagName)+') '+[r.left-F.left,r.top-F.top,r.width,r.height].map(Math.round)+' bg'+c.backgroundColor+' pad'+c.paddingLeft+' fs'+c.fontSize}).join('\\n   ')}"""))
        if w in(390,1366):
            pg.evaluate("document.getElementById('sb').parentElement.scrollIntoView({block:'center'})"); pg.wait_for_timeout(300); pg.locator('#sb').locator('xpath=..').screenshot(path=f'form-{w}.png')
