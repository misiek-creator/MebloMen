from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in [(390,780),(1366,768)]:
        pg=b.new_page(viewport={'width':w,'height':h}); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(500)
        t=pg.locator('.off>div:has(img.pan)'); t.scroll_into_view_if_needed(); pg.wait_for_timeout(1500)
        st=lambda:pg.evaluate("(()=>{const i=document.querySelector('img.pan');return [i.closest('.off>div').classList.contains('on'),getComputedStyle(i).objectPosition]})()")
        for r in (1,2):
            t.click(); o=[]
            for k in range(9): pg.wait_for_timeout(2000); o.append(st())
            print(w,'raz',r,o,er)
        t.click(); pg.wait_for_timeout(2000); t.click(); pg.wait_for_timeout(500); print('ręczne zamknięcie',st()); pg.close()
