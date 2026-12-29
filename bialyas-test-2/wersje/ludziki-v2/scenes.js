if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
const {Stage,OBR,obrot,stand,mix,cl,sm}=LUD,{sin,cos,abs,min,max,PI}=Math,znowu=[],ob=obrot(()=>znowu.forEach(f=>f())),GOLD='#b08a57',NAVY='#00154e';
const size=()=>innerWidth<700?52:64;
/* scena rusza, gdy sekcja wjedzie na 2/3 wysokości ekranu (jej góra minie górną 1/3; na końcu strony: gdy wyżej już nie wjedzie) i widać jej nagłówek; gra tylko raz */
const scene=(box,top,prep,run,sec)=>{box.style.position='relative';const mk=document.createElement('i');mk.style.cssText='position:absolute;left:0;width:1px;height:1px;pointer-events:none;top:'+top()+'px';mk.setAttribute('aria-hidden','true');box.append(mk);
 let done=false,busy=false,vis=false,q=0;prep&&prep();
 const shown=()=>{if(!sec)return true;const r=sec.getBoundingClientRect(),v=innerHeight;return r.top<=max(v/3,r.top+scrollY-(document.documentElement.scrollHeight-v))+2};
 const check=async()=>{if(!vis||done||busy||ob.trwa||!shown())return;done=busy=true;try{await run()}catch(e){if(e!==OBR)console.error(e)}busy=false};
 const f=()=>{if(!q&&vis)q=requestAnimationFrame(()=>{q=0;check()})};
 const io=new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis)check();else if(!done&&!ob.trwa&&prep)prep()},{rootMargin:'-9% 0px -14% 0px'});io.observe(mk);
 if(sec){addEventListener('scroll',f,{passive:true});addEventListener('resize',f)}
 /* po obrocie ekranu scena gra jeszcze raz, już w nowym układzie */znowu.push(()=>{done=false;mk.style.top=top()+'px';prep&&prep();check()})};
const head=id=>{const sec=document.getElementById(id);return sec&&sec.querySelector('h2')};
const geo=h=>{const w=h.parentElement,r=document.createRange();r.selectNodeContents(h);const tw=r.getBoundingClientRect().width;return {w,tw,x:h.offsetLeft,xr:h.offsetLeft+tw,fl:h.offsetTop+h.offsetHeight-1,H:size(),W:w.clientWidth}};
const atHead=(id,prep,run)=>{const h=head(id);if(h)h.parentElement.style.position='relative';if(h)scene(h.parentElement,()=>h.offsetTop+h.offsetHeight,prep&&(()=>prep(h)),()=>run(h),document.getElementById(id))};
/* szeroki ekran = w górnym pasku widać całe menu: część scen zaczyna się wtedy z lewej */
const wide=()=>{const m=document.querySelector('#bar .bn a');return !!m&&m.offsetWidth>0};
/* lustrzane odbicie pozy: zamiana prawej i lewej strony ciała */
const MIR=o=>{const q={};for(const k in o){const n=/^[abceg][RL]$/.test(k)?k[0]+(k[1]=='R'?'L':'R'):/^[rl][xylp]$/.test(k)?(k[0]=='r'?'l':'r')+k[1]:k;q[n]=k=='ls'||k=='ht'||k=='hw'?-o[k]:o[k]}return q};
/* pozy */
const P={
 waveR:t=>({...stand(t),bR:104+5*sin(t*10),cR:62+30*sin(t*10),eR:0,aR:0,ls:-2.5,ht:-5}),
 waveL:t=>({...stand(t),bL:104+5*sin(t*10),cL:62+30*sin(t*10),eL:0,aL:0,ls:2.5,ht:5}),
 bow:()=>({le:46,hd:22,hx:-.07,hy:.485,aR:20,aL:20,eR:8,eL:8,bR:5,bL:5}),
 pant:t=>({le:40+5*sin(t*7),hd:-12+4*sin(t*7),hx:-.07,hy:.445,rx:.07,lx:-.06,aR:26,eR:2,aL:26,eL:2,bR:14,bL:14,cR:-8,cL:-8,sh:.012*sin(t*7)}),
 wipe:t=>({...stand(t),le:-3,hd:-4,ht:6+4*sin(t*6),aR:16,eR:10,bR:120+4*sin(t*6),cR:122+19*sin(t*6),sh:.006}),
 up1:()=>({aR:20,bR:92,cR:70,eR:0,ls:-3}),
 flick:()=>({aR:14,bR:52,cR:-12,eR:0,ls:3,le:6,hy:.485,ht:4}),
 thumb:t=>({...stand(t),aL:12,bL:44,cL:80,eL:14,ht:7,hy:.49+.006*sin(t*6)}),
 joy:t=>({...stand(t),bR:140,cR:20+12*sin(t*14),bL:140,cL:20+12*sin(t*14+1),aR:0,aL:0,eR:0,eL:0})};
/* podskok: przykucnięcie, wybicie, lot z podkurczonymi nogami, miękkie lądowanie */
const hop=(hgt=.22,T=.62,ex={})=>t=>{const u=(t%T)/T,o={...ex};if(u<.22){const q=sin(u/.22*PI/2);o.hy=.497-.11*q;o.le=9*q}else if(u<.8){const q=(u-.22)/.58;o.j=hgt*4*q*(1-q);o.hy=.5;o.rp=o.lp=-38*sin(PI*min(1,q*1.3));o.ry=.05*sin(PI*q);o.ly=.07*sin(PI*q)}else{const q=sin((u-.8)/.2*PI);o.hy=.497-.1*q;o.le=6*q}return o};
const drops=(S,p,fl)=>{for(let i=0;i<5;i++){const c=S.el('ellipse',{rx:1.5,ry:2,fill:GOLD}),vx=(-10-14*i)*(.8+.4*Math.random()),vy=-60+13*i;let t=0,X=p[0],Y=p[1],v=vy;const f=dt=>{t+=dt;v+=520*dt;X+=vx*dt;Y=min(fl,Y+v*dt);if(Y>=fl){c.setAttribute('rx',2.8);c.setAttribute('ry',.8);c.style.opacity=max(0,1.4-t*1.1)}c.setAttribute('cx',X);c.setAttribute('cy',Y);if(t>1.4){c.remove();S.fx.delete(f)}};S.fx.add(f)}};

/* JAK PRACUJEMY – wpycha napis, pręży bicepsy, wychodzi */
{let D=0;const h=[...document.querySelectorAll('#jak h2')].find(e=>/Jak pracujemy/.test(e.textContent));
if(h)h.parentElement.style.position='relative';if(h)scene(h.parentElement,()=>h.offsetTop+h.offsetHeight,()=>{D=innerWidth-h.parentElement.getBoundingClientRect().left-h.offsetLeft+75;h.style.transform='translateX('+D+'px)'},async()=>{
 const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const ty=h.offsetTop+(h.offsetHeight-19)/2,off=.43*H;let edge=g.xr+D;const m=S.man({x:edge+off,y:g.fl,h:H,phi:180});
 m.tgR=()=>[edge+1,ty-2];m.tgL=()=>[edge+1,ty+4];m.push=1;m.set(()=>({...m.gait(m.v/H)(),gR:1,gL:1}),.01);
 /* drugi ciągnie z przodu, idąc tyłem */
 const wl=g.w.getBoundingClientRect().left,le0=()=>edge-g.xr+g.x,pxx=()=>max(le0()-.47*H,-wl+.2*H),W2=S.man({x:pxx(),y:g.fl,h:H*.9,phi:0,broda:true});W2.back=true;W2.tgR=()=>[le0()+4,ty-1];W2.tgL=()=>[le0()+4,ty+5];
 /* na wąskim ekranie napis staje trochę wcześniej, żeby brodaty zmieścił się przy lewej krawędzi; po zniknięciu ludzików dojeżdża na miejsce */
 const E0=max(0,min(.9*H-wl-g.x,innerWidth-wl-g.xr-.85*H));
 W2.set(()=>{const o=W2.gait(W2.v/H)();return {...o,hy:o.hy-.03,le:-17+3*sin(W2.ph*4*PI),hd:12,hx:-.03,gR:1,gL:1}},.01);
 /* wpychany napis też nad górnym paskiem (pasek ma z-index 30) */h.style.position='relative';h.style.zIndex=40;const br=document.getElementById('bar');br.classList.add('pcha');await S.anim(innerWidth<700?4.2:5,u=>{const q=u+.017*sin(u*PI*8),p=1-Math.pow(1-cl(q),1.55),ne=g.xr+E0+(D-E0)*(1-p),dx=max(0,edge-ne);edge=ne;h.style.transform='translateX('+(edge-g.xr)+'px)';m.x=edge+off;m.v=mix(m.v,dx*60,.15);m.gait(m.v/H);m.ph+=dx/(m.C*H);const nx=pxx(),d2=max(0,W2.x-nx);W2.x=nx;W2.v=mix(W2.v,d2*60,.15);W2.gait(W2.v/H);W2.ph+=d2/(W2.C*H)});
 h.style.transform=E0?'translateX('+E0+'px)':'';h.style.zIndex='';h.style.position='';br.classList.remove('pcha');m.push=0;m.v=0;W2.v=0;W2.back=false;
 const pd=(async()=>{await W2.to(()=>({hy:.455,le:-12,rx:.13,lx:-.1,gR:1,gL:1}),.2,.15);await W2.to(t=>({...stand(t),aR:30,aL:24,eR:20,eL:20}),.3,.25);await W2.to(t=>({...stand(t),hd:15*max(0,sin(t*8))}),.25,.8);await S.fade([W2],.5);W2.remove()})();
 await m.to(()=>({hy:.47,le:24,rx:.12,lx:-.16,lp:-14,aR:62,aL:58,eR:14,eL:18}),.25,.12);
 /* prostuje się i pręży bicepsy jak na siłowni: oba naraz, dwa razy, i znika */
 m.turn(92);await m.to(t=>({...stand(t),sh:.012,rl:.085,ll:.085}),.35,.25);
 let fR=0,fL=0;const bc=[0,1].map(()=>S.el('ellipse',{fill:'#24407f',stroke:NAVY,'stroke-width':1})),fs=[0,1].map(()=>S.el('circle',{fill:'#f2eee7',stroke:NAVY,'stroke-width':1}));
 m.hold=()=>['aR','aL'].forEach((k,i)=>{const [a,b,w]=m.aQ[k],f=i?fL:fR,x=mix(a[0],b[0],.56),y=mix(a[1],b[1],.56),an=Math.atan2(b[1]-a[1],b[0]-a[0]);bc[i].setAttribute('rx',.062*H*sm(f*2));bc[i].setAttribute('ry',.02*H+.042*H*f);bc[i].setAttribute('transform',`translate(${x} ${y-.028*H*f}) rotate(${an*180/PI})`);bc[i].style.opacity=f>.02?1:0;fs[i].setAttribute('cx',w[0]);fs[i].setAttribute('cy',w[1]);fs[i].setAttribute('r',.05*H*sm(f*3))});
 const T=.95,fx=t=>{const u=(t%T)/T;return u<.35?sm(u/.35):u<.75?1:1-sm((u-.75)/.25)},wide={rl:.1,ll:.1,hy:.485,aR:0,aL:0,eR:0,eL:0};
 m.set(t=>{fR=fL=.25+.75*fx(t);return {...wide,bR:mix(80,92,fR),bL:mix(80,92,fL),cR:mix(52,102,fR),cL:mix(52,102,fL),sh:.012*fR,hy:mix(.48,.492,fR),hd:mix(4,-6,fR)}},.35);await S.wait(T*2+.05);
 S.anim(.25,u=>{fL=min(fL,1-u);fR=min(fR,1-u)});await m.to(stand,.35,.05);m.hold=null;bc.concat(fs).forEach(n=>n.remove());
 await S.wait(.1);await Promise.all([S.fade([m],.5),pd]);if(E0)await S.anim(.6,u=>h.style.transform='translateX('+E0*(1-sm(u))+'px)')}finally{h.style.transform=h.style.zIndex=h.style.position='';document.getElementById('bar').classList.remove('pcha');S.end()}},document.getElementById('jak'))}

/* O NAS – pierwszy wychyla się zza prawej krawędzi (na szerokim ekranie w poziomie: zza lewej, przy napisie), rozgląda się, puka w szybę; obaj wychodzą na środek, jeden wskazuje drugiego i ten się kłania, potem na odwrót, znikają */
atHead('o-nas',null,async h=>{const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const E=S.out()-40,gap=.9*H,c=min(wide()?g.xr+.6*H+gap/2:max(g.xr+.45*H+gap/2,E/2+g.w.getBoundingClientRect().left*-.5),E-gap/2-.35*H);
 /* lustro: lw – zagląda z lewej; F(φ) odbija kierunek, M(poza) zamienia strony ciała, X(d) – odległość za krawędzią */
 const lw=wide(),ed=lw?-g.w.getBoundingClientRect().left:E,sd=lw?-1:1,X=d=>ed+sd*d,F=p=>lw?180-p:p,K1=lw?'L':'R',M=o=>lw?MIR(o):o;
 const a=S.man({x:X(.62*H),y:g.fl,h:H*.9,phi:F(125),broda:true});a['tg'+K1]=()=>[X(3),g.fl-.6*H];
 /* wychylenie: tułów w bok zza krawędzi, dłoń na krawędzi, głowa w lewo i w prawo */
 const peek0=(k,look)=>t=>({hy:.485,le:mix(4,16,k),ls:mix(0,36,k),ht:mix(0,-26,k)+3*sin(t*2),hw:look(t),gR:k,rl:.09,ll:.07,bL:14,sh:.004*sin(t*3)}),peek=(k,look)=>t=>M(peek0(k,look)(t));
 const x0=a.x,x1=X(.01*H),sl=(f,t,T)=>S.anim(T,u=>a.x=mix(f,t,sm(u)));
 a.set(peek(.75,()=>30),.35);await sl(x0,x1+sd*.13*H,.55);await S.wait(.3);
 a.set(peek(1,()=>55),.35);await sl(a.x,x1,.3);await S.wait(.6);
 a.set(peek(1,()=>-95),.4);await S.wait(1.05);
 /* patrzy na nas i puka w szybę ekranu: pięść „podchodzi” do szkła, od uderzenia rozchodzą się kółka */
 let kn=0,op=0;const fist=S.el('circle',{fill:'#18306a',stroke:'#f2eee7','stroke-width':.8,opacity:0}),rg=[0,1].map(()=>S.el('circle',{fill:'none',stroke:GOLD,'stroke-width':1.6,opacity:0}));let hit=-9,hp=[0,0];
 a.hold=()=>{const [x,y]=a['h'+K1],k=(S.t-hit)/.42;fist.setAttribute('cx',x);fist.setAttribute('cy',y);fist.setAttribute('r',H*(.05+.075*kn));fist.setAttribute('opacity',op);fist.setAttribute('stroke-width',.8*kn);rg.forEach((r,i)=>{const u=k-i*.22;r.setAttribute('cx',hp[0]);r.setAttribute('cy',hp[1]);r.setAttribute('r',H*(.13+.2*cl(u)));r.setAttribute('opacity',u>0&&u<1?.9*(1-u):0)})};
 a.turn(F(100));a.set(t=>M({...peek0(1,()=>4)(t),gR:0,aR:mix(34,52,kn),bR:mix(62,56,kn),eR:mix(62,44,kn),cR:mix(38,22,kn),hd:3+4*kn}),.35);await S.anim(.4,u=>op=u);await S.wait(.15);
 for(let i=0;i<3;i++){await S.anim(.1,u=>kn=u*u);hit=S.t;hp=[...a['h'+K1]];await S.anim(.17,u=>kn=1-sm(u))}
 await S.wait(.55);await S.anim(.15,u=>op=1-u);a.turn(F(125));
 /* chowa się i wychodzi cały */
 a.set(peek(0,()=>0),.3);await sl(a.x,x0,.35);a.hold=null;fist.remove();rg.forEach(r=>r.remove());await S.wait(.3);
 /* wychodzą obaj na środek */
 const b=S.man({x:a.x+sd*.95*H,y:g.fl,h:H,phi:F(180)}),v=cl(abs(a.x-c)/2.8/H,1.6,3.6),[p1,p2]=lw?[b,a]:[a,b];await Promise.all([a.walk(c-sd*gap/2,{v}),b.walk(c+sd*gap/2,{v})]);
 p1.turn(100);p2.turn(80);await S.wait(.45);
 /* zdejmuje czapkę, kłania się do przodu z czapką przy piersi, zakłada z powrotem; K – ręka z czapką (zewnętrzna) */
 const up=K=>t=>({...stand(t),['a'+K]:4,['e'+K]:4,['b'+K]:116,['c'+K]:104,hd:4,rl:.075,ll:.075}),chest=K=>t=>({...stand(t),['a'+K]:22,['e'+K]:26,['b'+K]:30,['c'+K]:-88,rl:.075,ll:.075});
 const low=K=>()=>{const O=K=='L'?'R':'L';return {le:66,hd:20,hx:-.1,hy:.475,rl:.075,ll:.075,['a'+K]:40,['e'+K]:30,['b'+K]:32,['c'+K]:-92,['a'+O]:-14,['e'+O]:6,['b'+O]:20}};
 const bow=async(k,K)=>{
  k.turn(90);await k.to(up(K),.4,.1);
  let w=0,r=0;const d=K=='L'?-1:1,cp=S.el('g');[k.br,k.cap].forEach(n=>{cp.append(n.cloneNode(true));n.style.display='none'});k.ha.style.display='';
  k.hold=()=>{const q=k['h'+K];cp.setAttribute('transform',`translate(${mix(k.hp[0],q[0]+d*.045*H,w)} ${mix(k.hp[1],q[1]+.03*H,w)}) rotate(${r*w})`)};k.hold();r=d*-16;
  S.anim(.35,u=>w=sm(u));await k.to(chest(K),.45,.1);await k.to(low(K),.5,.65);await k.to(chest(K),.45,.05);
  S.wait(.12).then(()=>S.anim(.3,u=>w=1-sm(u)));await k.to(up(K),.42,.08);k.hold=null;cp.remove();[k.br,k.cap,k.ha].forEach(n=>n.style.display=n===k.ha?'none':'');
  k.turn(K=='L'?80:100);k.set(stand,.35);await S.wait(.4)};
 /* obaj kłaniają się jednocześnie */
 await Promise.all([bow(p2,'L'),bow(p1,'R')]);await S.wait(.2);await S.fade([a,b],.55)}finally{S.end()}});

/* REALIZACJE – fotograf: jedno zdjęcie na stojąco, drugie na klęcząco i znika */
atHead('galeria',null,async h=>{const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const m=S.man({x:S.out(),y:g.fl,h:H,broda:true}),k=H/52;let lift=0;
 m.tgR=m.tgL=()=>{const f=cos(m.phi*PI/180);return [m.x+f*H*mix(.19,.185,lift)+(m.hp?(m.hp[0]-m.x)*lift*.8:0),mix(m.y-.58*H,m.hp?m.hp[1]+.012*H:0,lift)]};
 const c=S.el('g');S.el('rect',{x:-1.7*k,y:-4.8*k,width:3.4*k,height:2.4*k,rx:.5*k,fill:'#2f3a58',stroke:NAVY,'stroke-width':.8},c);S.el('rect',{x:-4.4*k,y:-3.2*k,width:8.8*k,height:6.4*k,rx:1.3*k,fill:'#2f3a58',stroke:NAVY,'stroke-width':1},c);S.el('rect',{x:-4*k,y:-.5*k,width:8*k,height:2.6*k,fill:GOLD},c);S.el('path',{d:`M${-3.4*k} ${-2.1*k}H${.6*k}`,stroke:'#aebbdc','stroke-width':.8*k,'stroke-linecap':'round'},c);const lens=S.el('g',{},c);S.el('rect',{y:-2*k,height:4*k,width:3*k,rx:.7*k,fill:'#1a2340',stroke:NAVY,'stroke-width':.8},lens);S.el('path',{d:`M${1.5*k} ${-1.2*k}V${1.2*k}`,stroke:'#7f9ad2','stroke-width':.8*k,'stroke-linecap':'round'},lens);
 const fl=S.el('g',{opacity:0});for(let i=0;i<8;i++)S.el('path',{d:'M0 -5V-13',transform:'rotate('+i*45+')',stroke:'#e2bd80','stroke-width':1.8,'stroke-linecap':'round'},fl);S.el('circle',{r:5,fill:'#f3dcae'},fl);
 m.hold=()=>{const f=cos(m.phi*PI/180),p=[(m.hR[0]+m.hL[0])/2,(m.hR[1]+m.hL[1])/2];c.setAttribute('transform',`translate(${p[0]} ${p[1]})`);lens.setAttribute('transform',`translate(${f>0?(2.6+1.6*f)*k-1:(-5.2+1.6*f)*k+.6} 0)`);c.p=p;c.f=f};
 const G={gR:1,gL:1},carry=()=>G,aim=t=>({...G,hy:.47,le:7,rx:.1,lx:-.12}),kneel=t=>({...G,hy:.285,le:8,rx:.2,lx:-.17,ly:.03,lp:-72});
 const shot=async()=>{const x=c.p[0]+c.f*9*k,y=c.p[1]-4*k;await S.anim(.34,u=>{fl.setAttribute('opacity',u<.15?u/.15:1-(u-.15)/.85);fl.setAttribute('transform',`translate(${x} ${y}) scale(${(.5+.8*sm(u*2))*k})`)})};
 const raise=v=>S.anim(.4,u=>lift=mix(1-v,v,sm(u)));
 await m.walk(min(g.xr+.8*H,g.W-.6*H),{arms:carry});m.set(aim,.4);await raise(1);await S.wait(.25);await shot();await S.wait(.3);await m.to(kneel,.45,.2);await shot();await S.wait(.25);
 await S.fade([m,c],.55)}finally{S.end()}});

/* OFERTA – przywozi szafę na wózku, stawia, wyjeżdża z wózkiem w lewo; szafa otwiera drzwi i znika */
atHead('oferta',null,async h=>{const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const Ww=.7*H,Wh=.9*H,r=.075*H,deg=PI/180,wx1=min(g.xr+16+Ww,g.W-1.3*H),y=g.fl;let wx=S.out()+Ww,tl=15,on=true,roll=0;
 const csz=S.cp(null,0,y+1,Ww*.62,3.2),cw=S.cp(null,0,y+1,Ww*.5,2.8),wr=S.el('g'),st={fill:'none',stroke:NAVY,'stroke-width':1.5,'stroke-linejoin':'round','stroke-linecap':'round'},ob={stroke:NAVY,'stroke-width':1.5,'stroke-linejoin':'round'};
 /* szafa: jasne wnętrze z cieniem u góry, półki, drążek i ubrania, wieniec i cokół w kolorze drewna */
 S.el('rect',{x:-Ww,y:-Wh,width:Ww,height:Wh-3,fill:'#efe5d2',...ob},wr);S.el('rect',{x:-Ww+1,y:-Wh+1,width:Ww-2,height:Wh*.14,fill:'#00154e',opacity:.13},wr);
 S.el('path',{...st,stroke:GOLD,d:`M${-Ww+3} ${-Wh*.8}H-3 M${-Ww+3} ${-Wh*.3}H-3`},wr);
 [.22,.36,.5,.64,.78].forEach((k,i)=>S.el('path',{fill:['#24407f','#e8cf9e','#b08a57','#dfe3ee','#24407f'][i],...ob,'stroke-width':1,d:`M${-Ww*k} ${-Wh*.79}l-3.4 3v${10+i%2*4}h6.8v${-10-i%2*4}Z`},wr));
 S.el('path',{d:`M${-Ww+5} ${-Wh*.3-1}h${Ww*.32}v-3.4h${-Ww*.32}ZM${-Ww+5} ${-Wh*.3-4.4}h${Ww*.27}v-3h${-Ww*.27}Z`,fill:'#c7a16b',stroke:NAVY,'stroke-width':.8},wr);
 S.el('path',{...st,'stroke-width':2.2,d:`M${-Ww+4} -2.6V-.4 M-4 -2.6V-.4`},wr);
 /* drzwi z ramką, światłem i uchwytem */
 const dr=[-1,1].map(s=>{const d=S.el('g',{},wr),x=s<0?0:-Ww/2,w=Ww/2,h=Wh-3;S.el('rect',{x,y:-Wh,width:w,height:h,fill:'#fff',...ob},d);S.el('rect',{x:x+w*.72,y:-Wh+1,width:w*.26,height:h-2,fill:'#00154e',opacity:.07},d);S.el('rect',{x:x+w*.16,y:-Wh+h*.07,width:w*.68,height:h*.86,fill:'none',stroke:'#cbbd9f','stroke-width':.9},d);S.el('path',{d:`M${x+w*.27} ${-Wh+h*.3}V${-Wh+h*.13}H${x+w*.55}`,fill:'none',stroke:'#fff','stroke-width':1.4},d);S.el('path',{...st,stroke:GOLD,'stroke-width':2.2,d:`M${s*-1*(Ww/2-4)} ${-Wh*.6}v${Wh*.14}`},d);d.s=s;return d});
 S.el('rect',{x:-Ww-2,y:-Wh-3.4,width:Ww+4,height:4,rx:1,fill:'#c7a16b',...ob,'stroke-width':1.2},wr);
 const door=u=>dr.forEach(d=>d.setAttribute('transform',`translate(${d.s<0?-Ww:0} 0) scale(${mix(1,-.42,u)} 1)`));door(0);
 const tr=S.el('g'),wh=S.el('g',{},tr);S.el('path',{...st,'stroke-width':3.2,d:`M${-Ww*.8} -2H${r*.6}M${r*.6} -2V${-.72*H}Q${r*.6} ${-.78*H} ${.12*H} ${-.78*H}`},tr);S.el('path',{...st,stroke:'#6f86c4','stroke-width':.9,d:`M${-Ww*.78} -2.5H${r*.4}M${r*.6-.5} -6V${-.7*H}`},tr);S.el('path',{...st,stroke:GOLD,'stroke-width':3.4,d:`M${.05*H} ${-.78*H}H${.13*H}`},tr);
 S.el('circle',{r,fill:'#e8cf9e',stroke:NAVY,'stroke-width':2.4},wh);S.el('circle',{r:r*.3,fill:NAVY},wh);S.el('path',{...st,stroke:GOLD,'stroke-width':1.4,d:`M${-r} 0H${r}M0 ${-r}V${r}`},wh);tr.append(wh);
 const hnd=()=>{const a=tl*deg,X=.12*H,Y=-.78*H+r;return [wx+X*cos(a)-Y*sin(a),y-r+X*sin(a)+Y*cos(a)]};
 let bx=wx;const place=()=>{const q=tl*deg;csz.setAttribute('cx',on?wx-Ww*.45*cos(q)+Wh*.3*sin(q):bx-Ww*.5);csz.setAttribute('opacity',on?1-tl/40:1);cw.setAttribute('cx',wx-Ww*.2);tr.setAttribute('transform',`translate(${wx} ${y}) rotate(${tl} 0 ${-r})`);wh.setAttribute('transform',`translate(${r*.6} ${-r}) rotate(${roll-tl})`);if(on){bx=wx;wr.setAttribute('transform',`translate(${wx} ${y}) rotate(${tl} 0 ${-r})`)}else wr.setAttribute('transform',`translate(${bx} ${y})`)};
 const m=S.man({x:0,y,h:H,phi:180}),grip=()=>({gR:1,gL:1,le:15}),dist=.27*H;m.x=hnd()[0]+dist;m.tgR=m.tgL=hnd;
 let mode='push';m.hold=()=>{const o=wx;if(mode=='push')wx=m.x-dist-(hnd()[0]-wx);else if(mode=='pull')wx=m.x-.2*H-(hnd()[0]-wx);roll+=(wx-o)/r/deg;place()};
 const goal=wx1+(hnd()[0]-wx)+dist;await m.walk(goal,{arms:grip,v:cl((m.x-goal)/3.6/H,1.6,4)});
 mode='';const hx1=wx1+.12*H;await Promise.all([S.anim(.75,u=>{tl=15*(1-sm(u))-(u>.8?sin((u-.8)*5*PI)*1.5:0);place()}),m.walk(hx1+dist,{v:.8,arms:grip})]);
 m.set(t=>({...stand(t),...grip(),le:8}),.2);await S.wait(.3);on=false;mode='push';await m.walk(hx1+dist+.72*H,{v:1.5,back:true,arms:grip});
 /* przechyla pusty wózek i wyjeżdża z nim w lewo, przed szafą i napisem */
 mode='';await S.wait(.25);await S.anim(.5,u=>{tl=15*sm(u);m.x=hnd()[0]+dist;place()});mode='push';
 const end=-g.w.getBoundingClientRect().left-1.3*H,away=m.walk(end,{arms:grip,v:cl((m.x-end)/3.4/H,1.6,3.8),acc:.6});while(m.x>bx-Ww-.35*H&&m.mv)await S.wait(.05);await S.anim(.8,u=>door(sm(u)));await S.wait(1.5);await S.fade([wr,csz],.7);await away}finally{S.end()}});

/* KONTAKT – telefon dzwoni, podchodzi, odbiera, rozmawia, odkłada i znika */
{const h=head('kontakt');if(h){let S,T;const w=h.parentElement;w.style.position='relative';
 const table=()=>{T&&S.end();S=new Stage(w);const g=geo(h),H=g.H,tw=.74*H,th=.47*H,x=min(g.xr+16+(wide()?.8*H:0),g.W-tw-(wide()?.1:.75)*H),y=g.fl,px=x+tw*.5,py=y-th;const t=S.el('g'),st={fill:'none',stroke:NAVY,'stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'};
  /* stolik: drewniany blat z grubością, szufladka, nogi jaśniejsze z lewej, cień */
  S.cp(t,x+tw/2,y+1,tw*.62,3.4);S.el('path',{...st,'stroke-width':4.4,d:`M${x+6} ${py+3}V${y-1.6}M${x+tw-6} ${py+3}V${y-1.6}`},t);S.el('path',{...st,stroke:'#c7a16b','stroke-width':2,d:`M${x+6} ${py+4}V${y-2}M${x+tw-6} ${py+4}V${y-2}`},t);
  S.el('rect',{x:x+6,y:py+1,width:tw-12,height:8.5,fill:'#c7a16b',stroke:NAVY,'stroke-width':1.3,'stroke-linejoin':'round'},t);S.el('rect',{x:x+7,y:py+2,width:tw-14,height:2.6,fill:'#00154e',opacity:.18},t);S.el('circle',{cx:x+tw/2,cy:py+6.4,r:1.1,fill:NAVY},t);
  S.el('rect',{x:x-1,y:py-1.2,width:tw+2,height:3.6,rx:1.2,fill:GOLD,stroke:NAVY,'stroke-width':1.3},t);S.el('path',{...st,stroke:'#f0dcb0','stroke-width':.9,d:`M${x+2} ${py-.2}H${x+tw*.6}`},t);S.cp(t,px,py-1.4,11,1.6);
  const ph=S.el('g',{},t);S.el('path',{d:`M${px-8} ${py-1.5}L${px-5} ${py-9}H${px+5}L${px+8} ${py-1.5}Z`,fill:NAVY,stroke:NAVY,'stroke-width':1.5,'stroke-linejoin':'round'},ph);S.el('path',{d:`M${px-5.4} ${py-3}L${px-3.6} ${py-7.6}H${px-.5}`,fill:'none',stroke:'#6f86c4','stroke-width':1.1,'stroke-linecap':'round'},ph);S.el('circle',{cx:px+.6,cy:py-4.8,r:2.5,fill:'#f2eee7',stroke:GOLD,'stroke-width':.9},ph);S.el('circle',{cx:px+.6,cy:py-4.8,r:.8,fill:NAVY},ph);
  const cord=S.el('path',{...st,stroke:GOLD,'stroke-width':1.1}),hs=S.el('path',{d:'M-8 2.6Q-8 -1.6 -4 -1.6H4Q8 -1.6 8 2.6',fill:'none',stroke:GOLD,'stroke-width':3.4,'stroke-linecap':'round'});
  const rn=S.el('path',{...st,stroke:GOLD,'stroke-width':1.8,opacity:0,d:`M${px-13} ${py-14}l-4 -4M${px} ${py-18}v-6M${px+13} ${py-14}l4 -4`});
  T={g,H,x,tw,px,py,rest:[px,py-12.5],hs,cord,rn,ph,t,k:0};T.put=(a,b,r)=>{hs.setAttribute('transform',`translate(${a} ${b}) rotate(${r}) scale(${1-.22*abs(r)/68})`);T.pos=[a,b];cord.setAttribute('d',T.k?`M${px+(wide()?-7:7)} ${py-3}Q${(px+a)/2+(wide()?-4:4)} ${max(py-1,b+16)} ${a} ${b+5}`:'')};T.put(...T.rest,0)};
 scene(w,()=>h.offsetTop+h.offsetHeight,()=>{table();S.on=false},async()=>{table();const {H,g,x,tw,px,py,rest,rn,ph}=T;try{
  let ring=true;const rf=()=>{const on=ring&&S.t<.7;const a=on?sin(S.t*75)*5:0;ph.setAttribute('transform',`rotate(${a*.5} ${px} ${py})`);if(ring)T.put(rest[0],rest[1]-(on?abs(sin(S.t*37))*2:0),a);rn.setAttribute('opacity',on?.5+.5*sin(S.t*30):0)};S.fx.add(rf);
  await S.wait(.8);const lw=wide(),sd=lw?-1:1,M=o=>lw?MIR(o):o,F=p=>lw?180-p:p,A=lw?'R':'L',x0=lw?-w.getBoundingClientRect().left-30:S.out(),xs=lw?x-.2*H:x+tw+.2*H,m=S.man({x:x0,y:g.fl,h:H,phi:F(180)});await m.walk(xs,{v:cl(abs(x0-xs)/3/H,1.6,4)});
  S.svg.append(T.cord,T.hs);let tg=rest;m['tg'+A]=()=>tg;const reach=t=>M({...stand(t),gL:1,le:15,hy:.485,rx:.1,lx:-.07,hd:10});await m.to(reach,.35,.05);
  ring=false;rn.setAttribute('opacity',0);ph.removeAttribute('transform');T.k=1;const ear=()=>[m.hp[0]-sd*.015*H,m.hp[1]+.07*H];
  let u0=0;m.hold=()=>{const p=m['h'+A];T.put(p[0]-sd*(1-u0),p[1]-3*(1-u0),mix(0,-68*sd,u0))};m['tg'+A]=()=>{const e=ear();return [mix(rest[0],e[0],sm(u0)),mix(rest[1],e[1],sm(u0))]};
  m.turn(F(150));m.set(t=>M({...stand(t),gL:1,le:3}),.45);await S.anim(.5,u=>u0=u);
  await m.to(t=>M({...stand(t),gL:1,hd:9*max(0,sin(t*5)),ht:4,hx:.012*sin(t*1.6),aR:24+18*sin(t*2.6),eR:62+26*sin(t*2.6+.6),bR:14}),.35,3.1);
  m.turn(F(180));m.set(reach,.45);await S.anim(.5,u=>u0=1-u);m.hold=null;T.k=0;T.put(...rest,0);await S.wait(.1);await m.to(stand,.3);
  await S.wait(.3);await S.fade([m,T.t,T.hs,T.cord],.6)}finally{S.end();T=null}},document.getElementById('kontakt'))}}

/* GÓRNY PASEK – siada na krawędzi, rozgląda się, przychodzi drugi i go zabiera */
{const bar=document.getElementById('bar');if(bar){let tm=0;const pas=async()=>{
 const of=bar.querySelector('.bn a'),lw=wide()&&!!of&&of.offsetWidth>0; /* szeroki ekran: wchodzi z lewej, siada przed „Oferta”, drugi też przychodzi z lewej i zabiera go w lewo */
 const tgt=()=>{if(lw)return of.getBoundingClientRect().left-.42*50;const l=bar.querySelector('.bl'),r=[bar.querySelector('.bn'),bar.querySelector('.mb')].find(e=>e&&e.offsetWidth);return ((l?l.getBoundingClientRect().right:0)+(r?r.getBoundingClientRect().left:innerWidth))/2};
 const S=new Stage(bar,'barlud'),H=50,y=()=>bar.offsetHeight-.5,vis=()=>S.svg.classList.toggle('hid',scrollY>80);vis();addEventListener('scroll',vis,{passive:true});
 try{const a=S.man({x:lw?-30:innerWidth+30,y:y(),h:H,phi:lw?0:180});const D=(lw?tgt()+30:innerWidth+30-tgt())/H,V=cl(D/3.4,1.7,7.5),DL=(tgt()+30)/H,V2=lw?cl(DL/3,1.7,7.5):V,tr=(lw?DL:D)/V2+.6,M=o=>lw?MIR(o):o,look=lw?95:-95;await a.walk(tgt(),{v:V});a.turn(lw?68:112);await a.to(t=>({...stand(t),hd:18}),.35,.25);
 const squat=()=>({hy:.2,le:30,hd:-6,rx:.05,lx:.02,rl:.09,ll:.09,aR:22,aL:22,bR:20,bL:20,eR:4,eL:4});
 const sit=t=>({hy:.045,le:1+1.2*sin(t*1.3),hx:-.02,rx:.15+.075*sin(t*3.1),lx:.15-.075*sin(t*3.1),ry:-.375+.02*abs(sin(t*3.1)),ly:-.375+.02*abs(cos(t*3.1)),rl:.095,ll:.095,rp:-12,lp:-12,aR:-4,aL:-4,bR:24,bL:24,eR:3,eL:3,cR:-6,cL:-6,
  hw:58*sin(t*.95),ht:15*sin(t*.95+.25),hd:7+5*sin(t*.6)});
 await a.to(squat,.45,.05); /* siedzi do chwili, aż przyjdzie drugi (podczas trzeciego banera) */
 const left=()=>window.__banEnd?window.__banEnd():0;await a.to(sit,.55,window.__banEnd?1:9.5);while(left()>2*tr+5)await S.wait(.1);
 const b=S.man({x:lw?-30:innerWidth+30,y:y(),h:H*.9,phi:lw?0:180,broda:true}),bx=a.x+.95*H;await b.walk(lw?a.x-.9*H:min(bx,innerWidth-.3*H),{v:V2});
 a.set(t=>({...sit(t),hw:look,ht:4,hd:0}),.35);
 /* stanowczo: ręka pod bok, druga wyprostowana w prawo – „tędy, idziemy” */
 const hipR={aR:-8,bR:48,cR:-104,eR:6},jab=t=>{const q=cl((t%.85)/.16)*(1-cl(((t%.85)-.5)/.35));return M({...stand(t),...hipR,aL:4,eL:0,bL:mix(58,92,sm(q)),cL:mix(58,0,sm(q)),ls:mix(-1,4,sm(q)),hw:mix(62,-62,sm((t%1.7-.75)*5)),ht:mix(-5,3,sm(q)),rl:.085,ll:.085,hy:.49})};
 /* wskazuje dokładnie dwa razy, siedzący przytakuje, wstaje i wychodzą */
 b.turn(lw?82:98);b.set(jab,.3);await S.wait(.95);a.set(t=>({...sit(t),hw:look,hd:16*max(0,sin(t*9))}),.2);await S.wait(.72);
 b.set(t=>M({...stand(t),...hipR,hw:50,rl:.085,ll:.085}),.25);await a.to(squat,.45,.05);a.turn(lw?180:0);await a.to(stand,.35);b.turn(lw?180:0);
 const ex=lw?-40:S.out(),q=b.walk(ex,{acc:.5,v:V2});await S.wait(.15);await Promise.all([q,a.walk(ex,{acc:.5,v:V2})])}finally{removeEventListener('scroll',vis);S.end()}};tm=setTimeout(pas,innerWidth>1000?600:1600);znowu.push(()=>{clearTimeout(tm);pas()})}}

/* FORMULARZ – jeden z drabiną wchodzi na „Wyślij” i dwa razy pokazuje w dół; w tym samym czasie drugi pisze w polu „Imię” ręcznie „Paweł” */
{const bt=document.getElementById('sb');if(bt){const f=bt.parentElement;f.style.position='relative';scene(f,()=>bt.offsetTop+bt.offsetHeight*.7,null,async()=>{
 const S=new Stage(f),H=44,bx=bt.offsetLeft,by=bt.offsetTop,bw=bt.offsetWidth,bh=bt.offsetHeight,fl=by+bh,R=bx+bw,L=bh*1.32,ft=[R+.5*bh,fl],tp=[R-1,0];tp[1]=fl-Math.sqrt(L*L-(ft[0]-tp[0])**2);
 /* PISARZ: stoi w polu „Imię”, idzie tyłem w prawo i pisze ołówkiem „Paweł”; znika, gdy ktoś zacznie wypełniać */
 const nm=f.querySelector('[name=imie]');let stop=()=>{},bye=async()=>{};const writer=async()=>{if(!nm||nm.value||f.contains(document.activeElement))return;
  const x0=nm.offsetLeft,ih=nm.offsetHeight,yf=nm.offsetTop+ih-1.5,sc=ih/42*1.22,xs=x0+16,yb=yf-ih*.25,pts=[];
  /* pociągnięcia: laska P, brzuszek P, „aweł” jednym ciągiem, kreska przy ł; między nimi ołówek w powietrzu */
  const tmp=S.el('path',{fill:'none',stroke:'none'});['M8 -20C7 -13 5 -6 2 0','M1 -14.5C2 -22 12 -25.5 17.5 -21.5C22.5 -17.5 17 -8.6 6 -9.3','M29.4 -8.4C25.5 -11.6 19 -8 19 -3.6C19 1.2 25.6 1.2 29.6 -9.6C28.2 -4.6 28 0 31 0C34 0 35.7 -5 36.6 -9.6C35 -4 35 0 38.5 0C42 0 43.6 -5 44.4 -9.6C43 -4 43 0 46.5 0C50.6 0 52.6 -5 51.6 -9.6C52 -6.4 55 -4.2 58 -5C62.2 -6 64 -10 60.7 -10C56 -10 55.2 0 61 0C68 0 76.6 -12 76.6 -18.5C76.6 -23 72.6 -22.6 72 -16C71.3 -8 71.5 0 75.5 0C78 0 80 -2 82 -4.6','M69.6 -10.4L79.2 -15.4'].forEach((q,n)=>{tmp.setAttribute('d',q);const l=tmp.getTotalLength();if(n){const a=pts[pts.length-1],b=tmp.getPointAtLength(0),B=[xs+(b.x-b.y*.16)*sc,yb+b.y*sc];for(let i=1;i<14;i++){const u=i/14;pts.push([mix(a[0],B[0],u),mix(a[1],B[1],u)-5*sin(u*PI),1])}}for(let t=0;t<=l;t+=.5){const p=tmp.getPointAtLength(t);pts.push([xs+(p.x-p.y*.16)*sc,yb+p.y*sc,0,t==0])}});tmp.remove();const N=pts.length-1;
  const sq=S.el('path',{fill:'none',stroke:NAVY,'stroke-width':1.7,'stroke-linecap':'round','stroke-linejoin':'round'}),n=S.man({x:S.out(),y:yf,h:H*.9,broda:true}),pn=S.el('g',{'stroke-linecap':'round'}),p1=S.el('path',{stroke:GOLD,'stroke-width':2.4},pn),p2=S.el('path',{stroke:NAVY,'stroke-width':1.6},pn);
  let k=0,wr=0;const off=.34*H,tip=()=>pts[Math.round(k*N)],hd=()=>{const t=tip();return [t[0]+.16*H,t[1]-.2*H]};n.tgL=hd;
  n.hold=()=>{if(wr==1)sq.setAttribute('d',pts.slice(0,Math.round(k*N)+1).filter(p=>!p[2]).map(p=>(p[3]?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(''));
   const h=n.hL,g=n.cur.gL,t=tip();let dx=-.16*H*g-.1*H*(1-g),dy=.2*H*g-.2*H*(1-g);if(wr==1){dx=t[0]-h[0];dy=t[1]-h[1]}const q=(a)=>`${h[0]+dx*a} ${h[1]+dy*a}`;p1.setAttribute('d',`M${q(-.55)}L${q(.82)}`);p2.setAttribute('d',`M${q(.86)}L${q(1)}`)};
  let gone=false;stop=()=>{if(gone)return;gone=true;[sq,pn,n.g].forEach(e=>e.style.display='none')};
  const X0=pts[0][0]+off;await n.walk(X0,{v:cl((n.x-X0)/3.4/H,1.6,4.2),arms:()=>({aL:30,eL:50})});
  await n.to(t=>({...stand(t),gL:1,le:11,hd:12,hx:-.02}),.4,.15);wr=1;
  n.back=true;n.set(()=>({...n.gait(n.v/H)(),gL:1,le:11,hd:12}),.2);
  await S.anim(4.4,u=>{k=u;const nx=mix(n.x,max(n.x,tip()[0]+off),.12),dx=nx-n.x;n.x=nx;n.v=mix(n.v,dx*60,.15);n.gait(n.v/H);n.ph+=dx/(n.C*H)});n.v=0;n.back=false;n.walk(n.x+.28*H,{v:1,back:true});await S.wait(.45);wr=2;
  n.set(t=>({...stand(t),aL:16,eL:70,bL:12,hd:10,ht:6*sin(t*3)}),.35);await S.wait(.9);n.set(t=>({...stand(t),aL:16,eL:70,bL:12,hd:12*max(0,sin(t*8))}),.2);await S.wait(.8);await S.fade([n,pn],.5);bye=()=>S.fade([sq],.6)};
 const fo=()=>stop();f.addEventListener('focusin',fo);f.addEventListener('input',fo);
 try{const wt=writer();const a=S.man({x:0,y:fl,h:H}),sp=L*.36,ld=S.el('g',{fill:'none',stroke:GOLD,'stroke-linecap':'round'});const lo=S.el('path',{'stroke-width':3.6,stroke:'#7c5c30'},ld),lq=S.el('path',{'stroke-width':3,stroke:'#7c5c30'},ld),lr=S.el('path',{'stroke-width':1.7,stroke:'#c7a16b'},ld),lp=S.el('path',{'stroke-width':2.1},ld),lh=S.el('path',{'stroke-width':.7,stroke:'#f0dcb0'},ld),lc=S.cp(null,0,fl+1,12,2.6);S.svg.insertBefore(lc,S.svg.firstChild);
 let A=[0,0],B=[0,0],wide=3.2;const at=k=>[mix(A[0],B[0],k),mix(A[1],B[1],k)];
 const draw=()=>{const d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/d*wide,ny=(B[0]-A[0])/d*wide;const sz=`M${A[0]+nx} ${A[1]+ny}L${B[0]+nx} ${B[1]+ny}M${A[0]-nx} ${A[1]-ny}L${B[0]-nx} ${B[1]-ny}`;lo.setAttribute('d',sz);lp.setAttribute('d',sz);lh.setAttribute('d',`M${A[0]+nx-.4} ${A[1]+ny-.4}L${B[0]+nx-.4} ${B[1]+ny-.4}M${A[0]-nx-.4} ${A[1]-ny-.4}L${B[0]-nx-.4} ${B[1]-ny-.4}`);lc.setAttribute('cx',B[1]>fl-4?B[0]:(A[0]+B[0])/2);lc.setAttribute('rx',B[1]>fl-4?9:L*.5);lc.setAttribute('opacity',B[1]>fl-4?1:.45);let s='';for(let i=1;i<8;i++){const p=at(i/8);s+=`M${p[0]+nx} ${p[1]+ny}L${p[0]-nx} ${p[1]-ny}`}lq.setAttribute('d',s);lr.setAttribute('d',s)};
 /* sam niesie drabinę w ręce, lekko się kołysze */
 const xa=ft[0]+.62*H+sp,hy=()=>fl-.5*H;a.x=S.out()+L/2;a.tgL=()=>[a.x,hy()+1];let carry=true;a.hold=()=>{if(carry){const h=a.hL,q=1.6*sin(a.ph*2*PI);A=[h[0]-L/2,h[1]+q];B=[h[0]+L/2,h[1]-q];draw()}};
 await a.walk(xa,{v:cl((a.x-xa)/3.4/H,1.6,4.2),arms:()=>({gL:1})});await a.to(t=>({...stand(t),gL:1}),.2,.15);carry=false;
 /* stawianie: przód do góry, tył do ziemi */
 const A0=A,B0=B;a.tgL=a.tgR=()=>at(.62);a.set(t=>({...stand(t),gL:1,gR:1,le:14,rx:.12,lx:-.12,hy:.47}),.3);
 a.walk(ft[0]+.33*H,{v:1.1,arms:()=>({gL:1,gR:1,le:12})}).then(()=>a.set(t=>({...stand(t),gL:1,gR:1,le:12,rx:.1,lx:-.12,hy:.48}),.12));
 const an0=Math.atan2(A0[1]-B0[1],A0[0]-B0[0]),an1=Math.atan2(tp[1]-fl,tp[0]-ft[0]),n1=an1<0?an1+2*PI:an1,n0=an0<=0?an0+2*PI:an0;
 await S.anim(1.25,u=>{const e=sm(u),k=sm(u*1.5);B=[mix(B0[0],ft[0],k),mix(B0[1],fl,k)];let an=mix(n0,n1,e);if(u>.86)an-=.03*sin((u-.86)/.14*PI);A=[B[0]+L*cos(an),B[1]+L*sin(an)];draw()});
 a.set(t=>({...stand(t),gL:1,gR:1,le:10,hx:.02*sin(t*14)}),.2);await S.wait(.45);
 /* wchodzenie po szczeblach */
 const N=6,lx=yy=>mix(ft[0],tp[0],cl((fl-yy)/(fl-tp[1])));
 const climb=async(m,xe,hold)=>{await m.walk(ft[0]+.24*H,{v:1.2});m.turn(180);const x0=m.x;let u=0;const fh=(q)=>{const k=Math.floor(q/2),r=q/2-k;return cl(2*k+2*sm((r-.45)/.55),0,N)};
  const hand=(m2,o)=>()=>{const q=cl(u+o,0,N+9),yy=m2.y-.66*H-(((q%2)<1?1:-1))*.03*H;if(yy>tp[1])return [lx(yy),yy];return [tp[0]+1,max(yy,by-9)]};
  m.tgL=hand(m,0);m.tgR=hand(m,1);const c=bh/N/H;
  m.cien=0;m.set(()=>({hy:.33,le:9,hd:-10,rx:.13,lx:.13,ry:(fh(u)-u)*c,ly:(fh(u+1)-1-u<-1?-1:cl(fh(u+1)-1,0,N)-u)*c,rl:.03,ll:.03,rp:4,lp:4,gL:1,gR:1,bR:10,bL:10}),.3);await S.wait(.15);
  await S.anim(1.9,q=>{u=q*N;m.y=fl-q*bh;m.x=mix(x0,lx(m.y)+.17*H,cl(q*5))});
  /* wejście na przycisk: noga przez krawędź */
  const x1=m.x;m.set(()=>({hy:.34,le:32,hd:-14,rx:.24,ry:.09,lx:-.04,aR:50,aL:55,eR:20,eL:20}),.25);await S.wait(.15);await S.anim(.45,q=>{m.x=mix(x1,R-.16*H,sm(q));m.y=by-sin(q*PI)*3});m.y=by;m.cien=.8;await m.to(stand,.22);await m.walk(xe,{v:1.5})};
 await climb(a,bx+bw*.5);
 /* dwa razy, stanowczo, w dół: tu, naciśnij! */
 a.turn(82);await S.wait(.3);const J=.95,jab=t=>{const u=(t%J)/J,q=u<.28?1-sm(u/.28):u<.46?sm((u-.28)/.18):1;return {...stand(t),hy:mix(.49,.45,q),le:mix(3,16,q),hd:mix(2,18,q),ls:4,rl:.085,ll:.085,aL:mix(8,14,q),bL:mix(78,40,q),cL:mix(84,-16,q),eL:0,aR:0,bR:42,cR:-78,eR:0}};
 a.set(jab,.25);await S.wait(J*2-.03);a.set(t=>({...jab(J*.9),hy:.45}),.1);await S.wait(.5);await a.to(stand,.35,.25);
 await wt;await Promise.all([S.fade([a,ld,lc],.55),bye()])}finally{f.removeEventListener('focusin',fo);f.removeEventListener('input',fo);S.end()}})}}

/* POLITYKA PRYWATNOŚCI – pracownik w ogrodniczkach przychodzi z prawej z dokumentami w twardej okładce, staje przy tytule, otwiera je, czyta i drapie się po głowie, jakby nic nie rozumiał */
{const pp=document.getElementById('pp'),top=pp&&pp.querySelector('.rg-top');let cur=null;if(top){const tt=top.querySelector('h2'),xb=top.querySelector('.rg-x');top.style.position='relative';
 const spot=H=>{const L=top.getBoundingClientRect().left,r=document.createRange();r.selectNodeContents(tt);const a=max(...[...r.getClientRects()].map(q=>q.right))-L,b=xb.getBoundingClientRect().left-L;return min(a+.62*H,(a+b)/2)};
 const start=async()=>{if(cur)cur.end();const S=cur=new Stage(top),H=innerWidth<700?50:58,n=v=>(+v).toFixed(1),SK='#f2eee7',lw=max(.8,H*.016);
  /* wychodzi zza prawego brzegu okna */S.svg.style.clipPath=`inset(-999px ${1-top.clientWidth}px -999px -999px)`;
  const m=S.man({x:top.clientWidth+.4*H,y:top.offsetHeight,h:H,phi:180});let op=0,flip=0,scr=0;
  const g=S.el('g',{},m.g),pth=(d,a,p=g)=>S.el('path',{d,...a},p),w=.19*H,h=.27*H;
  /* zamknięta teczka w ręce */
  const zam=S.el('g',{},g);pth(`M${n(-.09*H)} ${n(-.06*H)}H${n(.09*H)}V${n(.2*H)}H${n(-.09*H)}Z`,{fill:NAVY,stroke:'#000a28','stroke-width':lw},zam);pth(`M${n(-.05*H)} ${n(-.06*H)}V${n(.2*H)}`,{stroke:GOLD,'stroke-width':.022*H},zam);
  /* otwarta: kartki wystają ponad twarde okładki, widać ich grzbiet i naklejkę */
  const otw=[-1,1].map(d=>{const q=S.el('g',{},g);pth(`M0 ${n(-.035*H)}L${n(d*w*.93)} ${n(-.06*H)}V${n(h*.8)}L0 ${n(h*.8)}Z`,{fill:'#fffdf7',stroke:'#8f887a','stroke-width':lw*.8},q);pth(`M0 0L${n(d*w)} ${n(-.025*H)}V${n(h-.025*H)}L0 ${n(h)}Z`,{fill:NAVY,stroke:'#000a28','stroke-width':lw,'stroke-linejoin':'round'},q);if(d>0)pth(`M${n(.05*H)} ${n(.07*H)}L${n(.145*H)} ${n(.06*H)}V${n(.13*H)}L${n(.05*H)} ${n(.14*H)}Z`,{fill:'#f2eee7'},q);return q}),
   gr=pth(`M0 0V${n(h)}`,{stroke:GOLD,'stroke-width':.024*H},S.el('g',{},g)),pg=pth('',{fill:'#fffdf7',stroke:'#8f887a','stroke-width':lw*.8,opacity:0}),dl=S.el('circle',{r:.03*H,fill:SK,stroke:NAVY,'stroke-width':lw*.7},g);
  const c=()=>[m.x+.05*H,m.hp?m.hp[1]+.215*H:m.y-.6*H];
  m.tgL=()=>{const p=c();return [p[0]+.12*H*op,p[1]+h*.8]};
  /* drapanie: palce chodzą z boku głowy, tuż pod czapką */
  m.tgR=()=>[m.hp[0]-(.118-.012*sin(S.t*17))*H,m.hp[1]-(.055+.03*sin(S.t*17))*H];
  m.hold=()=>{m.g.append(g);const p=c();zam.setAttribute('opacity',op<.03?1:0);zam.setAttribute('transform',`translate(${n(m.hL[0])} ${n(m.hL[1])}) rotate(${n(8*sin(m.ph*2*PI))})`);
   otw.forEach(q=>{q.setAttribute('opacity',op<.03?0:1);q.setAttribute('transform',`translate(${n(p[0])} ${n(p[1])}) scale(${max(.1,op).toFixed(3)} 1)`)});gr.setAttribute('transform',`translate(${n(p[0])} ${n(p[1])})`);gr.setAttribute('opacity',op<.03?0:1);
   dl.setAttribute('cx',op<.03?m.hL[0]:p[0]+w*op);dl.setAttribute('cy',op<.03?m.hL[1]:p[1]+h*.5);
   const f=cos(flip*PI),k=sin(flip*PI);pg.setAttribute('opacity',flip>.01&&flip<.99?1:0);pg.setAttribute('d',`M${n(p[0])} ${n(p[1]-.035*H)}L${n(p[0]+w*.93*f)} ${n(p[1]-(.06+.12*k)*H)}V${n(p[1]+.03*H-.08*H*k)}L${n(p[0])} ${n(p[1]+.03*H)}Z`)};
  await S.wait(.35);const X=spot(H);await m.walk(X,{v:cl((m.x-X)/2.4/H,1.5,3),arms:()=>({aL:14,bL:30})});m.turn(96);await S.wait(.3);
  m.set(t=>({...stand(t),gL:1,hd:12}),.4);await S.anim(.55,u=>op=sm(u));
  /* głowa chodzi po wierszach */
  const cz=(o={})=>t=>({...stand(t),gL:1,hd:13,hw:11*sin(t*1.9),...o});
  for(let i=0;;i++){await m.to(cz(),.4,i?1.6:1.2);
   await m.to(cz({gR:1,ht:7,hd:9}),.4,2.6);
   if(i%2)await m.to(t=>({...stand(t),gL:1,gR:1,hd:-3,ht:-8,hw:14*sin(t*3)}),.35,1.5);
   m.set(cz(),.4);await S.wait(.5);await S.anim(.6,u=>flip=sm(u));flip=0}};
 const go=()=>start().catch(e=>{if(e!==OBR)console.error(e)}),chk=()=>{if(pp.hidden){if(cur){cur.end();cur=null}}else if(!cur)go()};
 new MutationObserver(chk).observe(pp,{attributes:true,attributeFilter:['hidden']});znowu.push(()=>{if(cur)go()});chk()}}
}
