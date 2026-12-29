from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');R=[]
    for w,h in((390,760),(1180,820)):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2);er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file:///home/claude/kasidomek/bialyas/projekt-przyklad-2.html')
        for i in range(12):
            pg.wait_for_timeout(1700);pg.screenshot(path='/tmp/p.png',clip={'x':0,'y':0,'width':w,'height':90});R.append(Image.open('/tmp/p.png').convert('RGB').resize((400 if w<700 else 800,int(90*(400 if w<700 else 800)/w))))
        print(w,er,pg.evaluate('document.documentElement.scrollWidth'),pg.evaluate("document.querySelectorAll('.lud').length"))
    o=Image.new('RGB',(1600,3*95+6*64),'red')
    for i in range(12):o.paste(R[i],((i%4)*400,(i//4)*95))
    for i in range(12):o.paste(R[12+i],((i%2)*800,285+(i//2)*64))
    o.save('pp.png')
