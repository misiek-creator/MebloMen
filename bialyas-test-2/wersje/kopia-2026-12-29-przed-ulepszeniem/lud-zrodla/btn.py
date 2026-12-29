from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for ses in (True,False):
        c=b.new_context(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True,user_agent='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
        pg.add_init_script("""(()=>{const A=AudioContext;window.__pk=0;window.AudioContext=class extends A{constructor(){super();const s=this;const an=this.createAnalyser();an.fftSize=2048;const cn=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...r){if(d===s.destination)cn.call(this,an);return cn.call(this,d,...r)};const f=new Float32Array(2048);setInterval(()=>{an.getFloatTimeDomainData(f);for(const v of f)if(Math.abs(v)>window.__pk)window.__pk=Math.abs(v)},30)}};"""+("Object.defineProperty(navigator,'audioSession',{value:{type:'auto'}});" if ses else "")+"})()")
        pg.goto('file:///home/claude/BialyAS3/index.html'); pg.wait_for_timeout(300)
        g=lambda t:print(ses,t,pg.evaluate("(()=>{const p=__pk.toFixed(3);__pk=0;return document.querySelector('.dzw').className+' szczyt '+p+' sesja '+(navigator.audioSession||{}).type})()"))
        pg.tap('.dzw'); pg.wait_for_timeout(700); g('pierwsze: głośnik'); pg.tap('.dzw'); pg.wait_for_timeout(900); g('wyłącz'); pg.wait_for_timeout(800); g('cisza'); pg.tap('.dzw'); pg.wait_for_timeout(700); g('włącz')
        pg.evaluate("{const e=document.getElementById('jak');scrollTo({top:e.getBoundingClientRect().top+scrollY-80,behavior:'instant'})}"); pg.wait_for_timeout(3500); g('kroki przy napisie'); print(er); c.close()
