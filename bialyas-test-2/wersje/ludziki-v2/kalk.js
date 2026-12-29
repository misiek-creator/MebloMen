/* PASEK W KALKULATORZE – we dwóch mierzą taśmą: długość po podłodze, potem wysokość; uścisk dłoni, „a je to”, rozchodzą się */
{const bar=window.__bezLud?null:document.querySelector('.babar,.sbar'),pv=document.getElementById('projView')||(bar&&bar.matches('.sbar')?Object.assign(document.createElement('i'),{hidden:true}):null)/* przykładowy projekt 2D: pasek .sbar, bez widoku projektów */;
if(bar&&pv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const {Stage,stand,mix,cl,sm}=LUD,{sin,cos,abs,min,max,PI}=Math,GOLD='#b08a57',NAVY='#00154e',H=48;
if(getComputedStyle(bar).position=='static')bar.style.position='relative';let busy=false;
const run=async()=>{const S=new Stage(bar),br=bar.getBoundingClientRect(),l=bar.querySelector('.pvbl,.sbl').getBoundingClientRect().right-br.left,r=(bar.querySelector('#projBtn')||[...bar.children].filter(e=>!e.matches('.sbl,.lud')&&e.offsetWidth).pop()||{getBoundingClientRect:()=>({left:br.right-14})}).getBoundingClientRect().left-br.left;
 const c=(l+r)/2,fl=bar.offsetHeight-1.5,half=cl((r-l)/2-.2*H,1.05*H,2.7*H);
 try{
 const a=S.man({x:S.out(),y:fl,h:H,phi:180}),b=S.man({x:S.out()+1.1*H,y:fl,h:H*.9,phi:180,broda:true});
 /* taśma: C – kaseta, E – koniec z zaczepem */
 const tp=S.el('g',{fill:'none'}),t1=S.el('path',{stroke:'#d9b36c','stroke-width':3.2},tp),t2=S.el('path',{stroke:NAVY,'stroke-width':3.2,'stroke-dasharray':'.7 3.3',opacity:.75},tp),hk=S.el('path',{stroke:NAVY,'stroke-width':1.6,'stroke-linecap':'round'},tp);
 const cs=S.el('g');S.el('rect',{x:-4.6,y:-4.2,width:9.2,height:8.4,rx:2.4,fill:GOLD,stroke:NAVY,'stroke-width':1.1},cs);S.el('path',{d:'M-3 -2.6H2.4',stroke:'#f0dcb0','stroke-width':1,'stroke-linecap':'round'},cs);S.el('circle',{r:2.1,fill:'#f2eee7',stroke:NAVY,'stroke-width':.9},cs);S.el('circle',{r:.7,fill:NAVY},cs);
 let C=[0,0],E=null,sag=0,wob=0,rot=0;const tape=()=>{cs.setAttribute('transform',`translate(${C[0]} ${C[1]}) rotate(${rot})`);tp.style.display=E?'':'none';if(!E)return;
  const dx=E[0]-C[0],dy=E[1]-C[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=wob*sin(S.t*45),q=`M${C[0]} ${C[1]}Q${(C[0]+E[0])/2+nx*w} ${min(fl-1.8,(C[1]+E[1])/2+sag+ny*w)} ${E[0]} ${E[1]}`;t1.setAttribute('d',q);t2.setAttribute('d',q);hk.setAttribute('d',`M${E[0]-nx*2.6} ${E[1]-ny*2.6}L${E[0]+nx*2.6} ${E[1]+ny*2.6}`)};
 let mode='carry',ex=0;const hip=()=>[b.x-cos(b.phi*PI/180)*.02*H+.085*H*sin(b.phi*PI/180),b.hp?fl-.5*H*(b.cur.hy/.498):0];
 S.fx.add(()=>{const h=b.hL;if(mode=='carry')C=[h[0],h[1]+1];else if(mode=='held'){C=[h[0]-1,h[1]];E=[a.hR[0]+1,a.hR[1]]}else if(mode=='zip'){C=[h[0]-1,h[1]]}else if(mode=='hip')C=hip();tape()});
 /* wchodzą razem, drugi niesie miarkę */
 const xa=c-.36*H,xb=c+.36*H,v=cl((a.x-xa)/3.1/H,1.6,3.8);
 await Promise.all([a.walk(xa,{v}),b.walk(xb,{v,arms:()=>({aL:26,eL:58,bL:6})})]);
 b.set(t=>({...stand(t),aL:34,eL:52,bL:4,hd:6}),.25);a.turn(0);await S.wait(.45);
 /* pierwszy łapie koniec taśmy i cofa się, drugi rozwija w swoją stronę */
 a.tgR=()=>[C[0]-5,C[1]];await a.to(t=>({...stand(t),gR:1,le:8,hd:8}),.35,.12);
 a.tgR=()=>[a.x+.25*H,fl-.5*H];b.tgL=()=>[b.x-.25*H,fl-.5*H];mode='held';sag=2;b.set(t=>({...stand(t),gL:1}),.2);await S.wait(.15);
 const pull=k=>()=>({['g'+k]:1,le:-5});
 S.anim(1.1,u=>sag=2+5*sin(u*PI));
 await Promise.all([a.walk(c-half,{v:1.35,back:true,arms:pull('R')}),b.walk(c+half,{v:1.35,back:true,arms:pull('L')})]);
 /* przykucają i mierzą po podłodze */
 let dn=0;a.tgR=()=>[a.x+.27*H,mix(fl-.5*H,fl-4,dn)];b.tgL=()=>[b.x-.27*H,mix(fl-.5*H,fl-5,dn)];
 const low=(k,o={})=>t=>({hy:.215,le:43,hd:4,hx:-.09,rx:k=='R'?.1:-.12,lx:k=='R'?-.12:.1,rl:.07,ll:.07,[k=='R'?'lp':'rp']:-46,[k=='R'?'ly':'ry']:.03,['g'+k]:1,['a'+(k=='R'?'L':'R')]:52,['e'+(k=='R'?'L':'R')]:14,...o});
 a.set(low('R'),.5);b.set(low('L'),.5);await S.anim(.5,u=>{dn=sm(u);sag=2*(1-u)});
 b.set(t=>({...low('L')(),hd:14+3*sin(t*3),ht:-5*sin(t*2)}),.3);a.set(t=>({...low('R')(),hd:-16}),.3);
 S.anim(.35,u=>wob=2.4*(1-u));await S.wait(1.3);
 /* drugi: „jest!” – kciuk/kiwnięcie, pierwszy odkiwuje */
 b.set(t=>({...low('L')(),hd:-14+13*max(0,sin(t*9))}),.2);await S.wait(.45);a.set(t=>({...low('R')(),hd:-14+13*max(0,sin(t*9))}),.2);await S.wait(.7);
 a.set(t=>({...stand(t),gR:1}),.45);b.set(t=>({...stand(t),gL:1}),.45);await S.anim(.45,u=>{dn=1-sm(u);sag=2*u});
 /* puszcza koniec – taśma zwija się z trzaskiem */
 const zip=async(T=.34)=>{const e0=[...E];mode='zip';b.set(t=>({...stand(t),gL:1,le:-7*max(0,1-t*2.2),hd:-8*max(0,1-t*2.2)}),.1);wob=7;await S.anim(T,u=>{const k=u*u;E=[mix(e0[0],C[0],k),mix(e0[1],C[1],k)];wob=7*(1-u*.7)});wob=0;E=null;mode='carry';S.anim(.3,u=>rot=16*sin(u*PI*4)*(1-u))};
 a.set(t=>({...stand(t),aR:38,eR:30,bR:12}),.12);await zip();await S.wait(.25);
 /* wysokość: pierwszy przykuca i trzyma koniec przy podłodze, drugi ciągnie kasetę do góry */
 b.tgL=()=>[b.x-.25*H,fl-.5*H];await Promise.all([a.walk(c-.3*H,{v:1.7}),b.walk(c+.21*H,{v:1.7,arms:()=>({gL:1})})]);
 let up=0;const cx=c-.01*H;a.tgR=()=>[cx-1,fl-3];b.tgL=()=>[cx,mix(fl-.42*H,fl-1.03*H,up)];
 a.set(low('R',{le:38}),.45);b.set(t=>({hy:.4,le:20,hd:12,gL:1,rx:-.08,lx:.08}),.45);await S.wait(.5);
 mode='zip';const e2=()=>{E=[cx,fl-1.5]};E=[...C];const e0=[...E];await S.anim(.25,u=>E=[mix(e0[0],cx,u),mix(e0[1],fl-1.5,u)]);S.fx.add(e2);
 const tall=t=>({hy:.515,le:1,hd:-20,gL:1,ry:.035,ly:.035,rp:-30,lp:-30,rx:.03,lx:-.03,bR:16});
 b.set(tall,.75);a.set(low('R',{le:36,hd:-34}),.6);await S.anim(.85,u=>up=sm(u));
 S.anim(.35,u=>wob=2*(1-u));b.set(t=>({...tall(t),ht:5*sin(t*4),hy:.515+.004*sin(t*11)}),.2);await S.wait(1.25);
 a.set(t=>({...low('R',{le:36})(),hd:-30+15*max(0,sin(t*9))}),.2);await S.wait(.6);
 b.set(t=>({...stand(t),gL:1}),.4);await S.anim(.4,u=>up=1-sm(u));S.fx.delete(e2);a.set(stand,.4);await zip(.2);
 /* miarka do pasa, uścisk dłoni */
 b.set(t=>({...stand(t),aL:-8,eL:34,bL:16}),.3);{const p=[...C];mode='';await S.anim(.3,u=>{const h=hip();C=[mix(p[0],h[0],sm(u)),mix(p[1],h[1],sm(u))]});mode='hip'}
 a.walk(c-.215*H,{v:1.1});await b.walk(c+.215*H,{v:1.1});a.turn(0);b.turn(180);await S.wait(.2);let sh=0;const gr=()=>[c,fl-.56*H+sh];a.tgR=gr;b.tgL=gr;
 a.set(t=>({...stand(t),gR:1,le:5,hd:5*max(0,sin(t*13))}),.3);b.set(t=>({...stand(t),gL:1,le:5,hd:5*max(0,sin(t*13))}),.3);await S.wait(.3);await S.anim(1.15,u=>sh=3.4*sin(u*PI*6)*(1-u*.3));sh=0;
 /* gest: ręka zgięta w łokciu pod kątem prostym, zaciśnięta pięść, mocno w dół – razem, w tym samym rytmie */
 a.set(stand,.25);b.set(stand,.25);const gp=min(.62*H,half);await Promise.all([a.walk(c-gp,{v:1.5,back:true}),b.walk(c+gp,{v:1.5,back:true})]);a.turn(82);b.turn(98);await S.wait(.2);
 const fs=[a,b].map(()=>S.el('circle',{r:.05*H,fill:'#f2eee7',stroke:NAVY,'stroke-width':1,opacity:0}));a.hold=()=>{fs[0].setAttribute('cx',a.hR[0]);fs[0].setAttribute('cy',a.hR[1])};b.hold=()=>{fs[1].setAttribute('cx',b.hL[0]);fs[1].setAttribute('cy',b.hL[1])};
 const t0=S.t,T=.78,je=(K,s)=>()=>{const u=((S.t-t0)%T)/T,q=u<.3?1-sm(u/.3):u<.48?sm((u-.3)/.18):1,O=K=='R'?'L':'R',z={hy:.497-.035*q,le:3*q,ls:s*mix(-4,3,q),ht:s*mix(-5,6,q),hd:mix(-5,9,q),rl:.08,ll:.08};
  z['a'+K]=0;z['e'+K]=0;z['b'+K]=mix(104,52,q);z['c'+K]=mix(76,113,q);z['a'+O]=0;z['e'+O]=0;z['b'+O]=40;z['c'+O]=-76;return z};
 a.set(je('R',1),.3);b.set(je('L',-1),.3);S.anim(.25,u=>fs.forEach(f=>f.setAttribute('opacity',u)));await S.wait(T*4-.02);
 S.anim(.2,u=>fs.forEach(f=>f.setAttribute('opacity',1-u)));a.set(stand,.3);b.set(stand,.3);await S.wait(.3);a.hold=b.hold=null;
 /* rozchodzą się: jeden w lewo, drugi w prawo */
 await Promise.all([a.walk(-60,{v:cl((a.x+60)/2.6/H,1.8,4),acc:.5}),b.walk(S.out()+20,{v:cl((S.out()-b.x)/2.6/H,1.8,4),acc:.5})])
 }finally{S.end()}};
let done=false;/* cała, z wyjściem na boki, raz na wejście na stronę */const go=()=>{if(!pv.hidden||busy||done)return;busy=true;setTimeout(async()=>{try{if(pv.hidden){done=true;await run()}}catch(e){console.error(e)}busy=false},900)};
new MutationObserver(go).observe(pv,{attributes:true,attributeFilter:['hidden']});setTimeout(go,600)}}
