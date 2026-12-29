import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':1200,'height':760})
    pg.on('pageerror',lambda e:print('ERR',e)); pg.goto('file:///home/claude/lud/sheet.html'); pg.wait_for_timeout(300); pg.screenshot(path='sheet.png')
