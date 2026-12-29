from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(390,780),(820,1180),(1366,768)]:
        pg=b.new_page(viewport={'width':w,'height':h}); pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300)
        print(w,pg.evaluate("""()=>{const st=e=>{const o=[];for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);if(c.zIndex!='auto'&&c.position!='static'||c.transform!='none'||c.opacity!='1'||c.filter!='none'||c.isolation!='auto'||c.willChange!='auto'||c.contain!='none')o.push(n.tagName+'.'+n.className+'#'+n.id+' z'+c.zIndex+' '+c.position+' t:'+(c.transform!='none')+' o'+c.opacity+' wc:'+c.willChange)}return o};
         const hd=[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).position=='fixed').map(e=>e.tagName+'.'+e.className+'#'+e.id+' z'+getComputedStyle(e).zIndex);
         return JSON.stringify({fixed:hd,oferta:st(document.querySelector('#oferta h2')),gal:st(document.querySelector('#galeria h2')),jak:st(document.querySelector('#jak h2')),onas:st(document.querySelector('#o-nas h2')),kont:st(document.querySelector('#kontakt h2')),sb:st(document.querySelector('#sb'))},null,1)}""")); pg.close()
