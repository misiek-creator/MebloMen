if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
const {Stage,stand,mix,cl,sm}=LUD,{sin,cos,abs,min,max,PI}=Math,GOLD='#b08a57',NAVY='#00154e';
const size=()=>innerWidth<700?52:64;
/* scena rusza, gdy sekcja wjedzie na 2/3 wysokości ekranu (jej góra minie górną 1/3; na końcu strony: gdy wyżej już nie wjedzie) i widać jej nagłówek; od nowa po każdym powrocie */
const scene=(box,top,prep,run,sec)=>{box.style.position='relative';const mk=document.createElement('i');mk.style.cssText='position:absolute;left:0;width:1px;height:1px;pointer-events:none;top:'+top+'px';mk.setAttribute('aria-hidden','true');box.append(mk);
 let busy=false,vis=false,armed=true;prep&&prep();
 const shown=()=>{if(!sec)return true;const r=sec.getBoundingClientRect(),v=innerHeight;return r.top<=max(v/3,r.top+scrollY-(document.documentElement.scrollHeight-v))+2};
 const check=async()=>{if(!vis||!armed||busy||!shown())return;busy=true;armed=false;try{await run()}catch(e){console.error(e)}busy=false;armed=!vis;if(!vis&&prep)prep()};
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(!vis){armed=true;if(!busy&&prep)prep()}else check()},{rootMargin:'-9% 0px -14% 0px'}).observe(mk);
 if(sec){let q=0;const f=()=>{if(!q&&vis&&armed)q=requestAnimationFrame(()=>{q=0;check()})};addEventListener('scroll',f,{passive:true});addEventListener('resize',f)}};
const head=id=>{const sec=document.getElementById(id);return sec&&sec.querySelector('h2')};
const geo=h=>{const w=h.parentElement,r=document.createRange();r.selectNodeContents(h);const tw=r.getBoundingClientRect().width;return {w,tw,x:h.offsetLeft,xr:h.offsetLeft+tw,fl:h.offsetTop+h.offsetHeight-1,H:size(),W:w.clientWidth}};
const atHead=(id,prep,run)=>{const h=head(id);if(h)h.parentElement.style.position='relative';if(h)scene(h.parentElement,h.offsetTop+h.offsetHeight,prep&&(()=>prep(h)),()=>run(h),document.getElementById(id))};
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
if(h)h.parentElement.style.position='relative';if(h)scene(h.parentElement,h.offsetTop+h.offsetHeight,()=>{D=innerWidth-h.parentElement.getBoundingClientRect().left-h.offsetLeft+75;h.style.transform='translateX('+D+'px)'},async()=>{
 const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const ty=h.offsetTop+(h.offsetHeight-19)/2,off=.43*H;let edge=g.xr+D;const m=S.man({x:edge+off,y:g.fl,h:H,phi:180});
 m.tgR=()=>[edge+1,ty-2];m.tgL=()=>[edge+1,ty+4];m.push=1;m.set(()=>({...m.gait(m.v/H)(),gR:1,gL:1}),.01);
 /* drugi ciągnie z przodu, idąc tyłem */
 const wl=g.w.getBoundingClientRect().left,le0=()=>edge-g.xr+g.x,pxx=()=>max(le0()-.47*H,-wl+.2*H),W2=S.man({x:pxx(),y:g.fl,h:H,phi:0});W2.back=true;W2.tgR=()=>[le0()+4,ty-1];W2.tgL=()=>[le0()+4,ty+5];
 W2.set(()=>{const o=W2.gait(W2.v/H)();return {...o,hy:o.hy-.03,le:-17+3*sin(W2.ph*4*PI),hd:12,hx:-.03,gR:1,gL:1}},.01);
 await S.anim(innerWidth<700?4.2:5,u=>{const q=u+.017*sin(u*PI*8),p=1-Math.pow(1-cl(q),1.55),ne=g.xr+D*(1-p),dx=max(0,edge-ne);edge=ne;h.style.transform='translateX('+(edge-g.xr)+'px)';m.x=edge+off;m.v=mix(m.v,dx*60,.15);m.gait(m.v/H);m.ph+=dx/(m.C*H);const nx=pxx(),d2=max(0,W2.x-nx);W2.x=nx;W2.v=mix(W2.v,d2*60,.15);W2.gait(W2.v/H);W2.ph+=d2/(W2.C*H)});
 h.style.transform='';m.push=0;m.v=0;W2.v=0;W2.back=false;
 const pd=(async()=>{await W2.to(()=>({hy:.455,le:-12,rx:.13,lx:-.1,gR:1,gL:1}),.2,.15);await W2.to(t=>({...stand(t),aR:30,aL:24,eR:20,eL:20}),.3,.25);await W2.to(t=>({...stand(t),hd:15*max(0,sin(t*8))}),.25,.8);await W2.walk(-wl-50,{v:1.7});W2.remove()})();
 await m.to(()=>({hy:.47,le:24,rx:.12,lx:-.16,lp:-14,aR:62,aL:58,eR:14,eL:18}),.25,.12);
 /* prostuje się i pręży bicepsy jak na siłowni: oba naraz, potem jeden – i spogląda na niego */
 m.turn(92);await m.to(t=>({...stand(t),sh:.012,rl:.085,ll:.085}),.35,.25);
 let fR=0,fL=0;const bc=[0,1].map(()=>S.el('ellipse',{fill:'#18306a'})),fs=[0,1].map(()=>S.el('circle',{fill:'#18306a'}));
 m.hold=()=>['aR','aL'].forEach((k,i)=>{const [a,b,w]=m.aQ[k],f=i?fL:fR,x=mix(a[0],b[0],.56),y=mix(a[1],b[1],.56),an=Math.atan2(b[1]-a[1],b[0]-a[0]);bc[i].setAttribute('rx',.062*H*sm(f*2));bc[i].setAttribute('ry',.02*H+.042*H*f);bc[i].setAttribute('transform',`translate(${x} ${y-.028*H*f}) rotate(${an*180/PI})`);bc[i].style.opacity=f>.02?1:0;fs[i].setAttribute('cx',w[0]);fs[i].setAttribute('cy',w[1]);fs[i].setAttribute('r',.05*H*sm(f*3))});
 const T=.95,fx=t=>{const u=(t%T)/T;return u<.35?sm(u/.35):u<.75?1:1-sm((u-.75)/.25)},wide={rl:.1,ll:.1,hy:.485,aR:0,aL:0,eR:0,eL:0};
 m.set(t=>{fR=fL=.25+.75*fx(t);return {...wide,bR:mix(80,92,fR),bL:mix(80,92,fL),cR:mix(52,102,fR),cL:mix(52,102,fL),sh:.012*fR,hy:mix(.48,.492,fR),hd:mix(4,-6,fR)}},.35);for(let i=0;i<2;i++){await S.wait(.3);await S.wait(T-.275)}
 m.set(t=>{const q=.25+.75*fx(t);fL=q;fR=max(0,fR-.05);return {...wide,bL:mix(78,90,q),cL:mix(50,105,q),bR:44,cR:-88,ls:mix(-2,-9,q),ht:mix(4,13,q),hw:-42,hd:6,rl:.12,ll:.08,sh:.008*q}},.35);for(let i=0;i<2;i++){await S.wait(.3);await S.wait(T-.35)}
 S.anim(.25,u=>{fL=min(fL,1-u);fR=min(fR,1-u)});m.set(t=>({...stand(t),hd:9*max(0,sin(t*9))}),.35);await S.wait(.5);m.hold=null;bc.concat(fs).forEach(n=>n.remove());
 await m.to(stand,.3,.25);await Promise.all([m.leave(),pd])}finally{h.style.transform='';S.end()}},document.getElementById('jak'))}

/* O NAS – pierwszy wychyla się zza prawej krawędzi, rozgląda się, wychodzi, przywołuje drugiego; razem na środek, ukłon, wychodzą */
atHead('o-nas',null,async h=>{const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const E=S.out()-40,gap=.9*H,c=min(max(g.xr+.45*H+gap/2,E/2+g.w.getBoundingClientRect().left*-.5),E-gap/2-.35*H);
 const a=S.man({x:E+.62*H,y:g.fl,h:H,phi:125});let hx=E+3;a.tgR=()=>[hx,g.fl-.6*H];
 /* wychylenie: tułów w bok zza krawędzi, dłoń na krawędzi, głowa w lewo i w prawo */
 const peek=(k,look)=>t=>({hy:.485,le:mix(4,16,k),ls:mix(0,36,k),ht:mix(0,-26,k)+3*sin(t*2),hw:look(t),gR:k,rl:.09,ll:.07,bL:14,sh:.004*sin(t*3)});
 const x0=a.x,x1=E+.01*H,sl=(f,t,T)=>S.anim(T,u=>a.x=mix(f,t,sm(u)));
 a.set(peek(.75,()=>30),.35);await sl(x0,x1+.13*H,.55);await S.wait(.3);
 a.set(peek(1,()=>55),.35);await sl(a.x,x1,.3);await S.wait(.6);
 a.set(peek(1,()=>-95),.4);await S.wait(1.05);
 /* patrzy na nas i puka w szybę ekranu: pięść „podchodzi” do szkła, od uderzenia rozchodzą się kółka */
 let kn=0,op=0;const fist=S.el('circle',{fill:'#18306a',stroke:'#f2eee7','stroke-width':.8,opacity:0}),rg=[0,1].map(()=>S.el('circle',{fill:'none',stroke:GOLD,'stroke-width':1.6,opacity:0}));let hit=-9,hp=[0,0];
 a.hold=()=>{const [x,y]=a.hR,k=(S.t-hit)/.42;fist.setAttribute('cx',x);fist.setAttribute('cy',y);fist.setAttribute('r',H*(.05+.075*kn));fist.setAttribute('opacity',op);fist.setAttribute('stroke-width',.8*kn);rg.forEach((r,i)=>{const u=k-i*.22;r.setAttribute('cx',hp[0]);r.setAttribute('cy',hp[1]);r.setAttribute('r',H*(.13+.2*cl(u)));r.setAttribute('opacity',u>0&&u<1?.9*(1-u):0)})};
 a.turn(100);a.set(t=>({...peek(1,()=>4)(t),gR:0,aR:mix(34,52,kn),bR:mix(62,56,kn),eR:mix(62,44,kn),cR:mix(38,22,kn),hd:3+4*kn}),.35);await S.anim(.4,u=>op=u);await S.wait(.15);
 for(let i=0;i<3;i++){await S.anim(.1,u=>kn=u*u);S.snd('glass');hit=S.t;hp=[...a.hR];await S.anim(.17,u=>kn=1-sm(u))}
 await S.wait(.55);await S.anim(.15,u=>op=1-u);a.turn(125);
 /* chowa się i wychodzi cały */
 a.set(peek(0,()=>0),.3);await sl(a.x,x0,.35);a.hold=null;fist.remove();rg.forEach(r=>r.remove());await S.wait(.3);
 await a.walk(E-1.5*H,{v:1.6});a.turn(60);await a.to(t=>({...stand(t),hw:-45}),.3,.3);
 /* przywołuje: „chodź!” */
 const come=t=>{const q=.5-.5*cos(t*8.5);return {...stand(t),aR:mix(82,70,q),bR:10,eR:mix(2,98,q),cR:-4,aL:-4,le:mix(4,-3,q),hd:mix(2,-9,q),hw:-40,ls:-2}};
 a.turn(8);a.set(come,.3);await S.wait(.2);await S.wait(.85);await S.wait(.7);
 const b=S.man({x:S.out(),y:g.fl,h:H}),bw=b.walk(E-.62*H,{v:2});await S.wait(.45);a.set(t=>({...stand(t),hd:14*max(0,sin(t*8))}),.3);await bw;await S.wait(.25);
 const v=cl((a.x-c)/2.4/H,1.6,3.6),aw=a.walk(c-gap/2,{v});await S.wait(.18);await Promise.all([aw,b.walk(c+gap/2,{v})]);
 a.turn(100);b.turn(80);await S.wait(.4);
 /* jak w teatrze: jeden wskazuje drugiego – ten się kłania; potem na odwrót */
 const show=K=>t=>{const O=K=='L'?'R':'L',q=sm(t*2.2),d=K=='L'?1:-1;return {...stand(t),['a'+K]:12,['e'+K]:6,['b'+K]:mix(40,80,q)+2*sin(t*4),['c'+K]:mix(40,4,q),['a'+O]:-6,['b'+O]:12,ls:-3*d,ht:7*d,hw:-58*d,hd:4,rl:.075,ll:.075}};
 const bow2=K=>()=>{const O=K=='L'?'R':'L';return {le:52,hd:24,hx:-.08,hy:.482,rx:.05,lx:-.05,['a'+K]:34,['e'+K]:88,['b'+K]:4,['c'+K]:-30,['a'+O]:-34,['e'+O]:12,['b'+O]:22}};
 const act=async(p,k,K)=>{/* p wskazuje, k się kłania */p.set(show(K),.35);await S.wait(.65);k.turn(K=='L'?128:52);await S.wait(.15);await k.to(bow2(K),.5,.6);await k.to(stand,.45);k.turn(K=='L'?80:100);p.set(stand,.35);await S.wait(.4)};
 await act(a,b,'L');await act(b,a,'R');await S.wait(.15);
 /* na koniec odwracają się: na plecach białe litery A i S */
 [[a,'A'],[b,'S']].forEach(([m,l])=>{const x=S.el('text',{fill:'#fff','font-family':'Jost,sans-serif','font-weight':600,'font-size':.245*H,'text-anchor':'middle'});x.textContent=l;m.hold=()=>{const k=-sin(m.phi*PI/180);x.style.display=k>.4?'':'none';const n=m.aQ.aR[0],o=m.aQ.aL[0];x.setAttribute('transform',`translate(${(n[0]+o[0])/2} ${(n[1]+o[1])/2+.182*H}) scale(${max(.01,k)} 1)`)}});
 const back=t=>({...stand(t),bR:17,bL:17,eR:6,eL:6,le:0,rl:.075,ll:.075});a.set(back,.4);b.set(back,.4);a.turn(270);b.turn(-90);S.snd('whoosh');await S.wait(.4);S.snd('tada');await S.wait(.55);
 /* ręce do góry, zgięte w łokciach, kciukami za siebie na plecy: „tu, zobaczcie!” */
 const here=d=>t=>{const q=.5+.5*sin(t*9+d),b1=mix(138,112,q),b2=mix(4,-36,q);return {...back(t),aR:-12,aL:-12,eR:0,eL:0,bR:b1,bL:b1,cR:b2-b1,cL:b2-b1,ht:7*sin(t*4.5+d)}};
 const hup=t=>({...back(t),aR:-6,aL:-6,eR:0,eL:0,bR:150,bL:150,cR:8,cL:8,sh:.012,hd:-4});a.set(hup,.35);b.set(hup,.35);await S.wait(.45);
 a.set(here(-1.5),.28);b.set(here(-1.5),.28);for(let i=0;i<4;i++){i%2||S.snd('pop');await S.wait(.65)}a.set(back,.3);b.set(back,.3);await S.wait(.45);a.phi-=360;
 const q=b.leave();await S.wait(.25);await Promise.all([q,a.leave()])}finally{S.end()}});

/* REALIZACJE – fotograf: dwa zdjęcia w lewo, dwa w prawo */
atHead('galeria',null,async h=>{const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const m=S.man({x:S.out(),y:g.fl,h:H}),k=H/52;let lift=0;
 m.tgR=m.tgL=()=>{const f=cos(m.phi*PI/180);return [m.x+f*H*mix(.19,.185,lift)+(m.hp?(m.hp[0]-m.x)*lift*.8:0),mix(m.y-.58*H,m.hp?m.hp[1]+.012*H:0,lift)]};
 const c=S.el('g');S.el('rect',{x:-4.2*k,y:-3*k,width:8.4*k,height:6*k,rx:1.2*k,fill:GOLD},c);S.el('rect',{x:-1.6*k,y:-4.4*k,width:3.2*k,height:2*k,fill:GOLD},c);const lens=S.el('rect',{y:-1.9*k,height:3.8*k,width:2.8*k,rx:.6*k,fill:'#8c6a3a'},c);
 const fl=S.el('g',{opacity:0});for(let i=0;i<8;i++)S.el('path',{d:'M0 -5V-13',transform:'rotate('+i*45+')',stroke:'#e2bd80','stroke-width':1.8,'stroke-linecap':'round'},fl);S.el('circle',{r:5,fill:'#f3dcae'},fl);
 m.hold=()=>{const f=cos(m.phi*PI/180),p=[(m.hR[0]+m.hL[0])/2,(m.hR[1]+m.hL[1])/2];c.setAttribute('transform',`translate(${p[0]} ${p[1]})`);lens.setAttribute('x',f>0?(2.6+1.6*f)*k-1:(-5.2+1.6*f)*k+.6);c.p=p;c.f=f};
 const G={gR:1,gL:1},carry=()=>G,aim=t=>({...G,hy:.47,le:7,rx:.1,lx:-.12}),kneel=t=>({...G,hy:.285,le:8,rx:.2,lx:-.17,ly:.03,lp:-72});
 const shot=async()=>{S.snd('shutter');const x=c.p[0]+c.f*9*k,y=c.p[1]-4*k;await S.anim(.34,u=>{fl.setAttribute('opacity',u<.15?u/.15:1-(u-.15)/.85);fl.setAttribute('transform',`translate(${x} ${y}) scale(${(.5+.8*sm(u*2))*k})`)})};
 const raise=v=>S.anim(.4,u=>lift=mix(1-v,v,sm(u)));
 await m.walk(min(g.xr+.8*H,g.W-.6*H),{arms:carry});m.set(aim,.4);await raise(1);S.snd('beep');await S.wait(.25);await shot();await S.wait(.3);await m.to(kneel,.45,.2);await shot();await S.wait(.25);
 m.set(aim,.45);await raise(0);m.turn(0);await S.wait(.4);await raise(1);S.snd('beep');await S.wait(.2);await shot();await S.wait(.25);await m.to(kneel,.45,.2);await shot();await S.wait(.25);
 m.set(()=>({...stand(0),...G}),.45);await raise(0);await m.walk(S.out(),{arms:carry,acc:.5})}finally{S.end()}});

/* OFERTA – przywozi szafę na wózku, stawia, odjeżdża; szafa otwiera drzwi i znika */
atHead('oferta',null,async h=>{const g=geo(h),H=g.H,S=new Stage(g.w);try{
 const Ww=.7*H,Wh=.9*H,r=.075*H,deg=PI/180,wx1=min(g.xr+16+Ww,g.W-1.3*H),y=g.fl;let wx=S.out()+Ww,tl=15,on=true,roll=0;
 const wr=S.el('g'),st={fill:'none',stroke:NAVY,'stroke-width':1.7,'stroke-linejoin':'round','stroke-linecap':'round'};
 S.el('rect',{x:-Ww,y:-Wh,width:Ww,height:Wh-3,fill:'#fff',...{stroke:NAVY,'stroke-width':1.7,'stroke-linejoin':'round'}},wr);
 S.el('path',{...st,stroke:GOLD,d:`M${-Ww+3} ${-Wh*.8}H-3 M${-Ww+3} ${-Wh*.3}H-3`},wr);
 S.el('path',{...st,'stroke-width':1.3,d:[.22,.36,.5,.64,.78].map((k,i)=>`M${-Ww*k} ${-Wh*.8}v3l${-3} 3v${10+i%2*4}h6v${-10-i%2*4}l-3 -3`).join('')},wr);
 S.el('path',{...st,d:`M${-Ww+4} -3V0 M-4 -3V0`},wr);
 const dr=[-1,1].map(s=>{const d=S.el('g',{},wr);S.el('rect',{x:s<0?0:-Ww/2,y:-Wh,width:Ww/2,height:Wh-3,fill:'#fff',stroke:NAVY,'stroke-width':1.7,'stroke-linejoin':'round'},d);S.el('path',{...st,stroke:GOLD,'stroke-width':2.2,d:`M${s*-1*(Ww/2-4)} ${-Wh*.6}v${Wh*.14}`},d);d.s=s;return d});
 const door=u=>dr.forEach(d=>d.setAttribute('transform',`translate(${d.s<0?-Ww:0} 0) scale(${mix(1,-.42,u)} 1)`));door(0);
 const tr=S.el('g'),wh=S.el('g',{},tr);S.el('path',{...st,'stroke-width':2.6,d:`M${-Ww*.8} -2H${r*.6}M${r*.6} -2V${-.72*H}Q${r*.6} ${-.78*H} ${.12*H} ${-.78*H}`},tr);
 S.el('circle',{r,fill:'#fff',stroke:NAVY,'stroke-width':2},wh);S.el('path',{...st,stroke:GOLD,'stroke-width':1.4,d:`M${-r} 0H${r}M0 ${-r}V${r}`},wh);tr.append(wh);
 const hnd=()=>{const a=tl*deg,X=.12*H,Y=-.78*H+r;return [wx+X*cos(a)-Y*sin(a),y-r+X*sin(a)+Y*cos(a)]};
 let bx=wx;const place=()=>{tr.setAttribute('transform',`translate(${wx} ${y}) rotate(${tl} 0 ${-r})`);wh.setAttribute('transform',`translate(${r*.6} ${-r}) rotate(${roll-tl})`);if(on){bx=wx;wr.setAttribute('transform',`translate(${wx} ${y}) rotate(${tl} 0 ${-r})`)}else wr.setAttribute('transform',`translate(${bx} ${y})`)};
 const m=S.man({x:0,y,h:H,phi:180}),grip=()=>({gR:1,gL:1,le:15}),dist=.27*H;m.x=hnd()[0]+dist;m.tgR=m.tgL=hnd;
 let mode='push';m.hold=()=>{const o=wx;if(mode=='push')wx=m.x-dist-(hnd()[0]-wx);else if(mode=='pull')wx=m.x-.2*H-(hnd()[0]-wx);roll+=(wx-o)/r/deg;place()};
 const goal=wx1+(hnd()[0]-wx)+dist;await m.walk(goal,{arms:grip,v:cl((m.x-goal)/3.6/H,1.6,4)});
 mode='';const hx1=wx1+.12*H;await Promise.all([S.anim(.75,u=>{tl=15*(1-sm(u))-(u>.8?sin((u-.8)*5*PI)*1.5:0);place()}),m.walk(hx1+dist,{v:.8,arms:grip})]);
 S.snd('thud');m.set(t=>({...stand(t),...grip(),le:8}),.2);await S.wait(.3);on=false;mode='push';await m.walk(hx1+dist+.72*H,{v:1.5,back:true,arms:grip});
 mode='';m.set(stand,.3);m.turn(0);await S.wait(.3);m.tgL=hnd;m.tgR=null;
 const to=m.x-.2*H,x0=wx;await S.anim(.55,u=>{tl=36*sm(u);const o=wx;wx=mix(x0,to-(hnd()[0]-wx),sm(u));roll+=(wx-o)/r/deg;place();m.cur.gL=1;m.pose=t=>({...stand(t),gL:sm(u),le:6})});
 mode='pull';const away=m.walk(S.out()+H,{arms:()=>({gL:1,le:11}),acc:.6});await S.wait(.9);S.snd('creak',{d:.85,f:58});await S.anim(.8,u=>door(sm(u)));S.snd('ding');await S.wait(1.5);await S.fade([wr],.7);await away}finally{S.end()}});

/* KONTAKT – telefon dzwoni, podchodzi, odbiera, rozmawia, odkłada, kciuk w górę */
{const h=head('kontakt');if(h){let S,T;const w=h.parentElement;w.style.position='relative';
 const table=()=>{T&&S.end();S=new Stage(w);const g=geo(h),H=g.H,tw=.74*H,th=.47*H,x=min(g.xr+16,g.W-tw-.75*H),y=g.fl,px=x+tw*.5,py=y-th;const t=S.el('g'),st={fill:'none',stroke:NAVY,'stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'};
  S.el('path',{...st,d:`M${x} ${py}H${x+tw}M${x+5} ${py}V${y}M${x+tw-5} ${py}V${y}M${x+5} ${py+7}H${x+tw-5}`},t);
  const ph=S.el('g',{},t);S.el('path',{d:`M${px-8} ${py-1.5}L${px-5} ${py-9}H${px+5}L${px+8} ${py-1.5}Z`,fill:NAVY,stroke:NAVY,'stroke-width':1.5,'stroke-linejoin':'round'},ph);S.el('circle',{cx:px,cy:py-5,r:1.8,fill:'#fff'},ph);
  const cord=S.el('path',{...st,stroke:GOLD,'stroke-width':1.1}),hs=S.el('path',{d:'M-8 2.6Q-8 -1.6 -4 -1.6H4Q8 -1.6 8 2.6',fill:'none',stroke:GOLD,'stroke-width':3.4,'stroke-linecap':'round'});
  const rn=S.el('path',{...st,stroke:GOLD,'stroke-width':1.8,opacity:0,d:`M${px-13} ${py-14}l-4 -4M${px} ${py-18}v-6M${px+13} ${py-14}l4 -4`});
  T={g,H,x,tw,px,py,rest:[px,py-12.5],hs,cord,rn,ph,t,k:0};T.put=(a,b,r)=>{hs.setAttribute('transform',`translate(${a} ${b}) rotate(${r}) scale(${1-.22*abs(r)/68})`);T.pos=[a,b];cord.setAttribute('d',T.k?`M${px+7} ${py-3}Q${(px+a)/2+4} ${max(py-1,b+16)} ${a} ${b+5}`:'')};T.put(...T.rest,0)};
 scene(w,h.offsetTop+h.offsetHeight,()=>{table();S.on=false},async()=>{table();let rs=null;const {H,g,x,tw,px,py,rest,rn,ph}=T;try{
  let ring=true,wr=false;const rf=()=>{const on=ring&&S.t<.7;if(on&&!wr)rs=S.snd('ring');wr=on;const a=on?sin(S.t*75)*5:0;ph.setAttribute('transform',`rotate(${a*.5} ${px} ${py})`);if(ring)T.put(rest[0],rest[1]-(on?abs(sin(S.t*37))*2:0),a);rn.setAttribute('opacity',on?.5+.5*sin(S.t*30):0)};S.fx.add(rf);
  await S.wait(.8);const m=S.man({x:S.out(),y:g.fl,h:H});await m.walk(x+tw+.2*H);
  S.svg.append(T.cord,T.hs);let tg=rest;m.tgL=()=>tg;const reach=t=>({...stand(t),gL:1,le:15,hy:.485,rx:.1,lx:-.07,hd:10});await m.to(reach,.35,.05);
  ring=false;rs&&rs.stop();S.snd('click');rn.setAttribute('opacity',0);ph.removeAttribute('transform');T.k=1;const ear=()=>[m.hp[0]-.015*H,m.hp[1]+.07*H];
  let u0=0;m.hold=()=>{const p=m.hL;T.put(p[0]-1*(1-u0),p[1]-3*(1-u0),mix(0,-68,u0))};m.tgL=()=>{const e=ear();return [mix(rest[0],e[0],sm(u0)),mix(rest[1],e[1],sm(u0))]};
  m.turn(150);m.set(t=>({...stand(t),gL:1,le:3}),.45);await S.anim(.5,u=>u0=u);
  await m.to(t=>({...stand(t),gL:1,hd:9*max(0,sin(t*5)),ht:4,hx:.012*sin(t*1.6),aR:24+18*sin(t*2.6),eR:62+26*sin(t*2.6+.6),bR:14}),.35,3.1);
  m.turn(180);m.set(reach,.45);await S.anim(.5,u=>u0=1-u);m.hold=null;T.k=0;T.put(...rest,0);S.snd('click');await S.wait(.1);await m.to(stand,.3);
  m.turn(80);const tb=S.el('path',{stroke:'#18306a','stroke-width':.055*H,'stroke-linecap':'round'});m.hold=()=>tb.setAttribute('d',m.cur.bL>38?`M${m.hL[0]} ${m.hL[1]}v${-.085*H}`:'');
  S.wait(.3).then(()=>S.snd('ding'));await m.to(P.thumb,.35,1.25);m.set(stand,.3);await S.wait(.3);tb.remove();m.hold=null;await m.leave();await S.fade([T.t,T.hs,T.cord],.6)}finally{S.end();T=null}},document.getElementById('kontakt'))}}

/* GÓRNY PASEK – siada na krawędzi, rozgląda się, przychodzi drugi i go zabiera */
{const bar=document.getElementById('bar');if(bar)setTimeout(async()=>{
 const tgt=()=>{const l=bar.querySelector('.bl'),r=[bar.querySelector('.bn'),bar.querySelector('.mb')].find(e=>e&&e.offsetWidth);return ((l?l.getBoundingClientRect().right:0)+(r?r.getBoundingClientRect().left:innerWidth))/2};
 const S=new Stage(bar,'barlud'),H=50,y=()=>bar.offsetHeight-.5,vis=()=>S.svg.classList.toggle('hid',scrollY>80);vis();addEventListener('scroll',vis,{passive:true});
 try{const a=S.man({x:innerWidth+30,y:y(),h:H});const D=(innerWidth+30-tgt())/H,V=cl(D/3.4,1.7,7.5),tr=D/V+.6;await a.walk(tgt(),{v:V});a.turn(112);await a.to(t=>({...stand(t),hd:18}),.35,.25);
 const squat=()=>({hy:.2,le:30,hd:-6,rx:.05,lx:.02,rl:.09,ll:.09,aR:22,aL:22,bR:20,bL:20,eR:4,eL:4});
 const sit=t=>({hy:.045,le:1+1.2*sin(t*1.3),hx:-.02,rx:.15+.075*sin(t*3.1),lx:.15-.075*sin(t*3.1),ry:-.375+.02*abs(sin(t*3.1)),ly:-.375+.02*abs(cos(t*3.1)),rl:.095,ll:.095,rp:-12,lp:-12,aR:-4,aL:-4,bR:24,bL:24,eR:3,eL:3,cR:-6,cL:-6,
  hw:58*sin(t*.95),ht:15*sin(t*.95+.25),hd:7+5*sin(t*.6)});
 await a.to(squat,.45,.05); /* siedzi tak długo, żeby całość skończyła się razem z ostatnim banerem */
 const left=()=>window.__banEnd?window.__banEnd():0;await a.to(sit,.55,window.__banEnd?1:9.5);while(left()>2*tr+5)await S.wait(.1);
 const b=S.man({x:innerWidth+30,y:y(),h:H}),bx=a.x+.95*H;await b.walk(min(bx,innerWidth-.3*H),{v:V});
 a.set(t=>({...sit(t),hw:-95,ht:4,hd:0}),.35);
 /* stanowczo: ręka pod bok, druga wyprostowana w prawo – „tędy, idziemy” */
 const hipR={aR:-8,bR:48,cR:-104,eR:6},jab=t=>{const q=cl((t%.85)/.16)*(1-cl(((t%.85)-.5)/.35));return {...stand(t),...hipR,aL:4,eL:0,bL:mix(58,92,sm(q)),cL:mix(58,0,sm(q)),ls:mix(-1,4,sm(q)),hw:mix(62,-62,sm((t%1.7-.75)*5)),ht:mix(-5,3,sm(q)),rl:.085,ll:.085,hy:.49}};
 b.turn(98);b.set(jab,.3);{const t0=S.t;while(S.t-t0<1.7||left()>tr+1.95){if((S.t-t0)%1.7>.84&&(S.t-t0)%1.7<.9)S.snd('whoosh');await S.wait(.06)}}
 a.set(t=>({...sit(t),hw:-95,hd:16*max(0,sin(t*9))}),.2);await S.wait(.6);b.set(t=>({...stand(t),...hipR,aL:4,eL:0,bL:90,cL:0,ls:3,hw:60,rl:.085,ll:.085}),.25);
 await a.to(squat,.5,.05);a.turn(0);await a.to(stand,.4);b.turn(0);
 const ex=S.out(),T=cl(left()+.1,1.9,6),out=(m,d)=>m.walk(ex,{acc:.5,v:cl((ex-m.x)/max(1.1,T-d-.55)/H,1.2,8)});const q=out(b,0);await S.wait(.15);await Promise.all([q,out(a,.15)])}finally{removeEventListener('scroll',vis);S.end()}},innerWidth>1000?600:1600)}

/* FORMULARZ – we dwóch niosą drabinę, opierają o przycisk, wchodzą i pokazują, żeby go nacisnąć */
{const bt=document.getElementById('sb');if(bt){const f=bt.parentElement;f.style.position='relative';scene(f,bt.offsetTop+bt.offsetHeight*.7,null,async()=>{
 const S=new Stage(f),H=44,bx=bt.offsetLeft,by=bt.offsetTop,bw=bt.offsetWidth,bh=bt.offsetHeight,fl=by+bh,R=bx+bw,L=bh*1.32,ft=[R+.5*bh,fl],tp=[R-1,0];tp[1]=fl-Math.sqrt(L*L-(ft[0]-tp[0])**2);
 try{const a=S.man({x:0,y:fl,h:H}),b=S.man({x:0,y:fl,h:H}),sp=L*.36,ld=S.el('g',{fill:'none',stroke:GOLD,'stroke-linecap':'round'});const lp=S.el('path',{'stroke-width':2.4},ld),lr=S.el('path',{'stroke-width':2},ld);
 let A=[0,0],B=[0,0],wide=3.2;const at=k=>[mix(A[0],B[0],k),mix(A[1],B[1],k)];
 const draw=()=>{const d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/d*wide,ny=(B[0]-A[0])/d*wide;lp.setAttribute('d',`M${A[0]+nx} ${A[1]+ny}L${B[0]+nx} ${B[1]+ny}M${A[0]-nx} ${A[1]-ny}L${B[0]-nx} ${B[1]-ny}`);let s='';for(let i=1;i<8;i++){const p=at(i/8);s+=`M${p[0]+nx} ${p[1]+ny}L${p[0]-nx} ${p[1]-ny}`}lr.setAttribute('d',s)};
 const xa=ft[0]+.62*H,hy=()=>fl-.5*H;a.x=S.out();b.x=a.x+2*sp;
 a.tgL=()=>[a.x,hy()+1];b.tgL=()=>[b.x,hy()+1];let carry=true;b.hold=()=>{if(carry){const c=(a.x+b.x)/2,q=(a.hL[1]-b.hL[1])*.5;A=[c-L/2,hy()+q];B=[c+L/2,hy()-q];draw()}};
 const cr=()=>({gL:1}),v=cl((a.x-xa)/3.4/H,1.6,3.6);await Promise.all([a.walk(xa,{v,arms:cr}),b.walk(xa+2*sp,{v,arms:cr})]);
 await Promise.all([a.to(t=>({...stand(t),gL:1}),.2,.15),b.to(t=>({...stand(t),gL:1}),.2,.15)]);carry=false;
 /* stawianie: przód do góry, tył do ziemi */
 const A0=A,B0=B;a.tgL=a.tgR=()=>at(.62);b.tgL=b.tgR=()=>at(.93);a.set(t=>({...stand(t),gL:1,gR:1,le:14,rx:.12,lx:-.12,hy:.47}),.3);b.set(()=>({hy:.36,le:34,gL:1,gR:1,rx:.12,lx:-.14}),.35);
 b.walk(ft[0]+1.15*H,{v:1.3,arms:()=>({gL:1,gR:1,le:26})});a.walk(ft[0]+.33*H,{v:1.1,arms:()=>({gL:1,gR:1,le:12})}).then(()=>a.set(t=>({...stand(t),gL:1,gR:1,le:12,rx:.1,lx:-.12,hy:.48}),.12));
 const an0=Math.atan2(A0[1]-B0[1],A0[0]-B0[0]),an1=Math.atan2(tp[1]-fl,tp[0]-ft[0]),n1=an1<0?an1+2*PI:an1,n0=an0<=0?an0+2*PI:an0;
 await S.anim(1.25,u=>{const e=sm(u),k=sm(u*1.5);B=[mix(B0[0],ft[0],k),mix(B0[1],fl,k)];let an=mix(n0,n1,e);if(u>.86)an-=.03*sin((u-.86)/.14*PI);A=[B[0]+L*cos(an),B[1]+L*sin(an)];draw()});
 S.snd('wood',{f:.8});S.wait(.09).then(()=>S.snd('wood',{f:.95}));b.set(stand,.3);a.set(t=>({...stand(t),gL:1,gR:1,le:10,hx:.02*sin(t*14)}),.2);await S.wait(.45);
 /* wchodzenie po szczeblach */
 const N=6,lx=yy=>mix(ft[0],tp[0],cl((fl-yy)/(fl-tp[1])));
 const climb=async(m,xe,hold)=>{await m.walk(ft[0]+.24*H,{v:1.2});m.turn(180);const x0=m.x;let u=0;const fh=(q)=>{const k=Math.floor(q/2),r=q/2-k;return cl(2*k+2*sm((r-.45)/.55),0,N)};
  const hand=(m2,o)=>()=>{const q=cl(u+o,0,N+9),yy=m2.y-.66*H-(((q%2)<1?1:-1))*.03*H;if(yy>tp[1])return [lx(yy),yy];return [tp[0]+1,max(yy,by-9)]};
  m.tgL=hand(m,0);m.tgR=hand(m,1);const c=bh/N/H;
  m.set(()=>({hy:.33,le:9,hd:-10,rx:.13,lx:.13,ry:(fh(u)-u)*c,ly:(fh(u+1)-1-u<-1?-1:cl(fh(u+1)-1,0,N)-u)*c,rl:.03,ll:.03,rp:4,lp:4,gL:1,gR:1,bR:10,bL:10}),.3);await S.wait(.15);
  let rg=-1;await S.anim(1.9,q=>{u=q*N;if(Math.floor(u)>rg&&u<N){rg=Math.floor(u);S.snd('wood',{f:.85+.09*rg})}m.y=fl-q*bh;m.x=mix(x0,lx(m.y)+.17*H,cl(q*5))});
  /* wejście na przycisk: noga przez krawędź */
  const x1=m.x;m.set(()=>({hy:.34,le:32,hd:-14,rx:.24,ry:.09,lx:-.04,aR:50,aL:55,eR:20,eL:20}),.25);await S.wait(.15);await S.anim(.45,q=>{m.x=mix(x1,R-.16*H,sm(q));m.y=by-sin(q*PI)*3});m.y=by;await m.to(stand,.22);await m.walk(xe,{v:1.5})};
 const xa1=bx+(innerWidth<700?max(9,bw*.13):36),xb1=R-max(9,bw*.13);
 const pa=climb(a,xa1);b.tgL=b.tgR=()=>at(.7);await S.wait(1.1);await b.walk(ft[0]+.36*H,{v:1.1});b.set(t=>({...stand(t),gL:1,gR:1,le:12,rx:.1,lx:-.12,hy:.48,hd:-16}),.3);
 await pa;a.turn(70);a.set(t=>({...stand(t),hd:10,bL:70,cL:40+30*sin(t*8),eL:0,aL:0}),.3);await climb(b,xb1);
 /* pokazują: tu, naciśnij! */
 a.turn(80);b.turn(100);await S.wait(.25);
 const pt=(s,o)=>t=>{const q=.5+.5*sin(t*9+o),z={...stand(t),hy:.455-.02*q,le:14,hd:16,ls:5*s,rl:.085,ll:.085},K=s>0?'L':'R',K2=s>0?'R':'L';z['a'+K]=22;z['b'+K]=mix(20,38,q);z['c'+K]=mix(26,-4,q);z['e'+K]=mix(26,4,q);z['b'+K2]=38;z['c'+K2]=-72;z['a'+K2]=0;z['e'+K2]=0;return z};
 a.set(pt(1,0),.35);b.set(pt(-1,PI),.35);for(let i=0;i<4;i++){await S.wait(.5)}
 /* razem skaczą – przycisk się ugina */
 const T=.62,hp=hop(.26,T,{bR:120,bL:120,cR:30,cL:30,aR:0,aL:0,eR:0,eL:0});a.set(hp,.15);b.set(hp,.15);bt.style.transition='transform .07s';
 for(let i=0;i<3;i++){S.wait(T*.2).then(()=>S.snd('boing'));await S.wait(T*.82);S.snd('press');bt.style.transform='translateY(2.5px) scaleY(.95)';await S.wait(T*.18);bt.style.transform=''}
 a.set(pt(1,0),.3);b.set(pt(-1,PI),.3);await S.wait(1.5);S.snd('pop');await S.fade([a,b,ld],.55)}finally{bt.style.transform='';bt.style.transition='';S.end()}})}}
SND.button();
}
