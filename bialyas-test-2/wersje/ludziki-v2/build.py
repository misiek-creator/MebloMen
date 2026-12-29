import re
src=open('/home/claude/mb2/bialyas-test-2/wersje/index-ludziki-v1.html').read()
i=src.find("window.__rp=("); j=src.rfind('</script>')
s=src[:i]+'</script>\n<!--LUDZIKI--><script>'+open('/home/claude/lud/engine.js').read()+open('/home/claude/lud/scenes.js').read()+'</script><!--/LUDZIKI-->'+src[j+9:]
L=s.split('\n'); out=[]
drop=('#jak{overflow-x:clip}','.pullman .wvh{','#o-nas{overflow-x:clip}#o-nas .w','#galeria{overflow-x:clip}','.duomen .shk{','#kontakt{overflow-x:clip}',':is(.pullman,','.szafka .ico2{','.stol svg{','.duomen .wvh{','#bar{overflow:visible}','.barman .lk{','.pullman .wp{','.climb{')
n=0
for l in L:
    if l.startswith(drop): n+=1; continue
    out.append(l)
s='\n'.join(out); print('usunięte style',n)
css='#jak,#o-nas,#galeria,#kontakt,#oferta{overflow-x:clip}#bar{overflow:visible}.lud{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:40;transition:opacity .4s}.lud.hid{opacity:0}#bar.pcha #bsec{opacity:0!important;transition:none}'
css+='.ico .wv{transform-box:view-box;transform-origin:46px 28.2px!important}'
k=s.rfind('</style>'); s=s[:k]+css+'\n'+s[k:]
o='<g class="wv"><path d="M43 26.5L46.5 21.5"/></g>'; assert s.count(o)==1
s=s.replace(o,'<path d="M43 26.5L46 28.2"/><g class="wv"><path d="M46 28.2L47 22.5"/></g>')

# baner: zegar do końca ostatniego zdjęcia – z niego korzysta scena na górnym pasku
for a,c in [("const run=()=>{clearInterval(tm);if(!reduce)tm=setInterval(()=>go(k+1),5000)};","let t0=performance.now(),wrap=false;const run=()=>{clearInterval(tm);t0=performance.now();if(!reduce)tm=setInterval(()=>{if(k===sl.length-1)wrap=true;t0=performance.now();go(k+1)},5000)};window.__banEnd=()=>wrap?0:((sl.length-k)*5000-(performance.now()-t0))/1000;")]:
    assert s.count(a)==1; s=s.replace(a,c)

open('/home/claude/BialyAS3/index.html','w').write(s)
