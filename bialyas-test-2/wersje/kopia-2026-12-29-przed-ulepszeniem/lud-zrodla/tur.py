R='/home/claude/kasidomek/'
E=[
("let cur=null;\n const spot=()=>{const L=bar","let cur=null,tap=null;\n /* pole dotyku na siedzącym turyście: po dotknięciu wstaje, chowa lornetkę za plecy, macha i grozi palcem */\n const hit=document.createElement('div');hit.setAttribute('aria-hidden','true');hit.style.cssText='position:absolute;z-index:5;width:44px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;display:none';bar.append(hit);\n hit.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(tap)tap()});\n const spot=()=>{const L=bar"),
("let up=0,yaw=0,sit=false;\n  const bi=S.el('g',{},m.g)","let up=0,yaw=0,sit=false,lap=0,one=0,back=false,fg=0,ver=0;tap=null;hit.style.display='none';\n  const fo=S.el('path',{stroke:'#8f6a4a','stroke-width':.058*H,opacity:0},m.g),fi=S.el('path',{stroke:'#eabe98','stroke-width':.036*H,opacity:0},m.g);\n  const bi=S.el('g',{},m.g)"),
("mix(m.y-(sit?.2:.52)*H,m.hp?m.hp[1]+.03*H:0,up)","mix(m.y-mix(.52,.2,lap)*H,m.hp?m.hp[1]+.03*H:0,up)"),
("hx=(m.hR[0]+m.hL[0])/2,hy=(m.hR[1]+m.hL[1])/2-.01*H,x=mix(hx,ex,up)","hx=mix((m.hR[0]+m.hL[0])/2,m.hR[0],one),hy=mix((m.hR[1]+m.hL[1])/2,m.hR[1],one)-.01*H,x=mix(hx,ex,up)"),
("t.r.setAttribute('opacity',fz>-.2?1:0)});m.g.append(bi)};\n  const G={gR:1,gL:1};await m.walk(spot(),{v:1.75","t.r.setAttribute('opacity',fz>-.2?1:0)});if(back)m.g.prepend(bi);else m.g.append(bi);\n   /* palec wskazujący: przedłużenie przedramienia */\n   [fo,fi].forEach(q=>q.setAttribute('opacity',fg));if(fg){const a=m.aQ.aL[1],b=m.aQ.aL[2],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,d=`M${b[0]} ${b[1]}l${(b[0]-a[0])/l*.1*H*fg} ${(b[1]-a[1])/l*.1*H*fg}`;fo.setAttribute('d',d);fi.setAttribute('d',d);m.g.append(fo,fi)}};\n  const G={gR:1,gL:1};await m.walk(spot(),{v:1.75"),
("  sit=true;m.sh.style.display='none';await m.to(seat(),.7,.3);\n  const R=()=>{if(cur===S&&sit){m.x=spot();m.y=Yb()}};addEventListener('resize',R);\n  const look=(v,s=.7)=>{const a=yaw;return S.anim(s,u=>yaw=mix(a,v,sm(u)))},raise=v=>{const a=up;return S.anim(.45,u=>up=mix(a,v,sm(u)))};\n",
 "  const laps=v=>{const a=lap;return S.anim(.6,u=>lap=mix(a,v,sm(u)))},place=()=>{hit.style.left=m.x-22+'px';hit.style.top=m.y-.72*H+'px';hit.style.height=1.05*H+'px';hit.style.display='block'};\n  sit=true;m.sh.style.display='none';laps(1);await m.to(seat(),.7,.3);place();\n  const R=()=>{if(cur===S&&sit){m.x=spot();m.y=Yb();place()}};addEventListener('resize',R);\n  const look=(v,s=.7)=>{const a=yaw,k=ver;return S.anim(s,u=>{if(k===ver)yaw=mix(a,v,sm(u))})},raise=v=>{const a=up,k=ver;return S.anim(.45,u=>{if(k===ver)up=mix(a,v,sm(u))})};\n"
 "  const hid={gR:0,aR:-32,eR:0,bR:10,cR:-75};\n"
 "  /* przyłapany: wstaje, lornetka za plecy, macha, grozi palcem („tak nie wolno”), siada i ogląda dalej */\n"
 "  const caught=async()=>{m.set(seat({hd:-4}),.2);await Promise.all([raise(0),look(0,.35)]);m.sh.style.display='';laps(0);await m.to(t=>({...stand(t),...G}),.5,.12);\n"
 "   m.set(t=>({...stand(t),...hid}),.45);S.anim(.3,u=>one=sm(u));await S.wait(.3);back=true;await S.wait(.35);\n"
 "   await m.to(t=>({...stand(t),...hid,aL:0,eL:0,bL:100,cL:52+24*sin(t*11),ht:5}),.35,1.5);\n"
 "   m.set(t=>({...stand(t),...hid,aL:4,eL:0,bL:38,cL:124+15*sin(t*10),hw:20*sin(t*5),hd:3}),.35);await S.anim(.35,u=>fg=u);await S.wait(2.2);await S.anim(.2,u=>fg=1-u);\n"
 "   m.set(t=>({...stand(t),...hid}),.3);await S.wait(.35);m.set(t=>({...stand(t),...G}),.45);await S.wait(.15);back=false;await S.anim(.3,u=>one=1-sm(u));await S.wait(.15);m.sh.style.display='none';laps(1);await m.to(seat(),.7,.4)};\n"),
("  for(;;){m.set(seat({hd:10,le:9}),.4);await raise(1);await S.wait(1.1);await look(48,1);await S.wait(1);await look(-48,1.8);await S.wait(1.1);await look(0,.9);await S.wait(.7);\n   m.set(seat(),.4);await raise(0);await S.wait(.5);await look(-62,.5);await S.wait(1);await look(62,.8);await S.wait(1);await look(0,.5);await S.wait(1.6)}};\n",
 "  const W=s=>()=>S.wait(s),plan=[()=>{m.set(seat({hd:10,le:9}),.4);return raise(1)},W(1.1),()=>look(48,1),W(1),()=>look(-48,1.8),W(1.1),()=>look(0,.9),W(.7),()=>{m.set(seat(),.4);return raise(0)},W(.5),()=>look(-62,.5),W(1),()=>look(62,.8),W(1),()=>look(0,.5),W(1.6)];\n"
 "  for(;;){const q=new Promise(r=>tap=()=>{tap=null;ver++;r(1)});let hitd=0;while(!hitd)for(const f of plan)if(hitd=await Promise.race([f().then(()=>0),q]))break;await caught()}};\n"),
]
for f in ['podglad/nowa-strona/ludziki-sceny.js','podglad/nowa-strona/page.php','templates/page.php']:
    s=open(R+f).read();i=s.index('/* PASEK – turysta');h,t=s[:i],s[i:]
    for a,b in E:
        assert t.count(a)==1,(f,t.count(a),a[:70]);t=t.replace(a,b)
    open(R+f,'w').write(h+t)
