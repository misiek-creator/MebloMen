/* LUDZIKI 2 – szkielet z kolanami i łokciami; wersja 1: bialyas-test-2/wersje/index-ludziki-v1.html */
const LUD=(()=>{
const NS='http://www.w3.org/2000/svg',rad=Math.PI/180,{sin,cos,sqrt,abs,min,max,PI}=Math;
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const cl=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=cl(t);return t*t*(3-2*t)};
/* wymiary w ułamkach wzrostu */
const TH=.235,SH=.235,AK=.035,TO=.275,NK=.135,HR=.086,UA=.15,FA=.155,PIT=.15;
/* pozycja spoczynkowa: hy biodra, hx przesunięcie, le pochylenie, ls przechył, hd kiwnięcie, ht przechył głowy, hw skręt głowy,
   r. l. stopy (x przód, y góra, l rozstaw, p palce), a/b/e/c ramię: przód, bok, łokieć przód, łokieć bok, g chwyt */
const Z={hy:.498,hx:0,le:2,ls:0,hd:0,ht:0,hw:0,sh:0,j:0,rx:.01,ry:0,rl:.06,rp:0,lx:-.02,ly:0,ll:.06,lp:0,
 aR:2,bR:9,eR:14,cR:-4,gR:0,aL:-2,bL:9,eL:16,cL:-4,gL:0,tw:0};
const KEYS=Object.keys(Z);
/* stoi, ale żyje: oddycha, lekko przenosi ciężar, rozgląda się */
const stand=t=>({hy:.497+.0025*sin(t*2.2),le:2+.8*sin(t*2.2),ls:.9*sin(t*.83),hw:5*sin(t*.53),ht:1.3*sin(t*.61+1),sh:.004*sin(t*2.2),eR:14+2*sin(t*1.7),eL:16+2*sin(t*1.7+1)});
/* 3D: dwie kości, kolano/łokieć w kierunku podpowiedzi */
const ik=(A,B,l1,l2,hint)=>{let v=B.map((b,i)=>b-A[i]),d=Math.hypot(...v)||1e-6;const L=(l1+l2)*.999;
 if(d>L){v=v.map(x=>x*L/d);B=A.map((a,i)=>a+v[i]);d=L}const n=v.map(x=>x/d),a=(l1*l1-l2*l2+d*d)/(2*d),h=sqrt(max(0,l1*l1-a*a));
 const k=hint[0]*n[0]+hint[1]*n[1]+hint[2]*n[2];let p=hint.map((x,i)=>x-k*n[i]);const pl=Math.hypot(...p)||1;
 return [A.map((x,i)=>x+n[i]*a+p[i]/pl*h),B]};
const CIALO='#f2eee7',CIALO2='#d9d3c8',TSH='#24407f',TSH2='#1b3065',OGR='#b08a57',OGR2='#8f6f45',GR='#00154e';/* ciało: beż górnego paska, granat T-shirtu, ogrodniczki w kolorze czapki; 2 = strona dalsza od patrzącego */
/* atrybut zapisywany tylko wtedy, gdy się zmienił */
const sa=(e,k,v)=>{const c=e._a||(e._a={});v=''+v;if(c[k]!==v){c[k]=v;e.setAttribute(k,v)}};
/* części ciała nie ruszają się naraz: głowa i tułów pierwsze, potem ramię, na końcu przedramię; [opóźnienie, dobieg za cel] */
const LAG={hd:[0,.06],ht:[0,.06],hw:[0,.05],le:[0,.05],ls:[0,.05],aR:[.05,.07],aL:[.05,.07],bR:[.05,.07],bL:[.05,.07],eR:[.17,.1],eL:[.17,.1],cR:[.17,.1],cL:[.17,.1]};
const dob=(t,o)=>t<.7?(1+o)*sm(t/.7):1+o*(1-sm((t-.7)/.3));
class Man{
 constructor(S,{x=0,y=0,h=50,phi=180,broda=false}={}){Object.assign(this,{S,x,y,h,phi,phT:phi,ph:Math.random()*.2,pose:stand,pt:0,cur:{...Z},from:null,bl:1,bd:.25,v:0,tgR:null,tgL:null,hold:null,op:1,pv:0,vs:0,bk:1+Math.random()*3,cien:1});
  const g=this.g=el('g',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},S.svg),p=(w,c,G,o={})=>el('path',{stroke:c,'stroke-width':+(w*h).toFixed(2),...o},G),bt={'stroke-linecap':'butt'};
  this.sh=el('ellipse',{fill:`url(#${S.cien()})`,ry:+(h*.05).toFixed(2)},g);
  const P=this.P={};
  for(const k of['lR','lL']){const q=P[k]=el('g',{},g);q.o=p(.092,GR,q);q.i=p(.066,OGR,q);q.h=p(.017,'#e6cc9b',q,{opacity:.6});q.c=p(.074,'#c7a16b',q,bt);q.bo=p(.092,GR,q);q.b=p(.058,'#1d3873',q);q.bs=p(.018,'#cdb48a',q);q.bl=p(.013,'#fff',q,{opacity:.45})}
  for(const k of['aR','aL']){const q=P[k]=el('g',{},g);q.o=p(.08,GR,q);q.i=p(.05,CIALO,q);q.d=p(.013,'#b9ad99',q,{opacity:.55});q.so=p(.092,GR,q,bt);q.sc=el('circle',{r:+(h*.044).toFixed(2),fill:GR},q);q.si=p(.066,TSH,q,bt);q.sd=el('circle',{r:+(h*.033).toFixed(2),fill:TSH},q);q.h=p(.014,'#7f9ad2',q,{opacity:.6});q.e=el('circle',{r:+(h*.034).toFixed(2),stroke:GR,'stroke-width':+(h*.015).toFixed(2)},q);q.t2=p(.038,GR,q);q.t1=p(.02,CIALO,q)}
  /* tułów: T-shirt, ogrodniczki z karczkiem, szelkami, guzikami i kieszonką, światło z lewej, cień z prawej */
  const t=P.to=el('g',{},g);t.o=p(.126,GR,t,{fill:GR});t.i=p(.094,TSH,t,{fill:TSH});t.hl=p(.022,'#7f9ad2',t,{opacity:.45});t.wa=p(.1,OGR,t,{fill:OGR});t.s2=p(.034,'#7c5c30',t);t.st=p(.022,OGR,t);t.b2=p(.032,'#7c5c30',t,{fill:'#7c5c30'});t.bi=p(.018,OGR,t,{fill:OGR});t.bh=p(.012,'#e6cc9b',t,{opacity:.7});t.kp=p(.011,'#7c5c30',t);t.gu=[0,1].map(()=>el('circle',{r:+(h*.0125).toFixed(2),fill:'#f3dca6',stroke:'#7c5c30','stroke-width':+(h*.006).toFixed(2)},t));t.cn=p(.04,'#000a28',t,{opacity:.17});
  P.hd=el('g',{},g);const b=P.be=el('g',{},g);b.p=p(.04,GR,b,bt);b.k=p(.03,'#e8cf9e',b,bt);
  this.nk=p(.058,CIALO2,P.hd,bt);const G=this.hg=el('g',{},P.hd),R=this.R=HR*h*.95,r=HR*h*1.06,f=v=>+(v*R).toFixed(2),Pt=a=>a.map(v=>typeof v=='number'?f(v):v).join(' '),W=broda?['#6c4a33','#4f3524']:['#5b4636','#43332a'];
  /* włosy z tyłu spod czapki, głowa ze światłem i ciemniejszym brzegiem, ucho */
  this.hb=el('ellipse',{rx:f(1.04),ry:f(.93),cy:f(.02),fill:W[0],stroke:W[1],'stroke-width':f(.1)},G);
  el('circle',{r:R,fill:CIALO,stroke:GR,'stroke-width':+(h*.018).toFixed(2)},G);el('path',{d:Pt(['M',-.62,.66,'Q',0,1.14,.84,.36,'Q',.66,1,0,.93,'Q',-.42,.9,-.62,.66,'Z']),fill:'#c9b795',opacity:.5},G);el('ellipse',{cx:f(-.3),cy:f(-.05),rx:f(.42),ry:f(.4),fill:'#fff',opacity:.55},G);
  this.ea=el('ellipse',{rx:f(.14),ry:f(.21),cy:f(.2),fill:'#e6dccb',stroke:'#a79a83','stroke-width':f(.08)},G);
  if(broda)this.jw=el('path',{d:Pt(['M',-1.02,.08,'Q',-1.0,.98,0,1.1,'Q',1.0,.98,1.02,.08,'L',.84,.12,'Q',.8,.56,.42,.66,'Q',0,.76,-.42,.66,'Q',-.8,.56,-.84,.12,'Z']),fill:W[0],stroke:W[1],'stroke-width':f(.08)},G);
  this.eR=el('ellipse',{fill:GR},G);this.eL=el('ellipse',{fill:GR},G);this.wR=el('circle',{r:f(.05),fill:'#fff'},G);this.wL=el('circle',{r:f(.05),fill:'#fff'},G);
  this.ch=el('g',{fill:'#e0a58c',opacity:.45},G);for(const d of[-1,1])el('circle',{cx:f(d*.56),cy:f(.6),r:f(.15)},this.ch);
  if(broda){const m=this.wa=el('g',{},G);el('path',{d:Pt(['M',-.47,.6,'Q',-.42,.33,-.12,.33,'Q',0,.39,.12,.33,'Q',.42,.33,.47,.6,'Q',.5,.86,.34,1,'L',-.34,1,'Q',-.5,.86,-.47,.6,'Z']),fill:W[0]},m);el('path',{d:Pt(['M',-.25,.57,'Q',0,.62,.25,.57,'Q',0,.88,-.25,.57,'Z']),fill:'#fff'},m)}
  else this.mo=el('path',{stroke:GR,'stroke-width':f(.13)},G);
  this.ns=el('path',{fill:'#e3d6c1',stroke:'#7d7467','stroke-width':f(.07)},G);
  /* włosy widać całe dopiero po zdjęciu czapki: brodaty ma pełne, drugi zakola */
  this.fu=broda;this.ha=el('path',{fill:W[0],stroke:W[1],'stroke-width':h*.008},G);this.ha.style.display='none';
  /* czapka: daszek i jego cień na czole, kopuła ze szwem, światłem i guzikiem */
  const q=v=>+(v*r).toFixed(2);this.bs=el('ellipse',{fill:'#000a28',opacity:.16},G);this.br=el('ellipse',{fill:'#8c6a3a',stroke:'#6d5028','stroke-width':q(.07)},G);
  const c=this.cap=el('g',{},G),dome=`M${-r} ${q(-.12)}A${r} ${r} 0 0 1 ${r} ${q(-.12)}Q0 ${q(-.42)} ${-r} ${q(-.12)}Z`;el('path',{d:dome,fill:OGR,stroke:'#7c5c30','stroke-width':q(.12)},c);el('path',{d:`M${q(.3)} ${q(-1.02)}Q${q(.98)} ${q(-.75)} ${q(.98)} ${q(-.16)}Q${q(.8)} ${q(-.24)} ${q(.62)} ${q(-.27)}Q${q(.68)} ${q(-.75)} ${q(.3)} ${q(-1.02)}Z`,fill:'#7c5c30',opacity:.4},c);el('path',{d:`M${q(-.78)} ${q(-.45)}Q${q(-.62)} ${q(-.82)} ${q(-.28)} ${q(-.93)}`,stroke:'#f0dcb0','stroke-width':q(.13),opacity:.75},c);this.sz=el('path',{stroke:'#7c5c30','stroke-width':q(.06),opacity:.7},c);el('ellipse',{cy:q(-1.1),rx:q(.15),ry:q(.09),fill:'#c7a16b',stroke:'#7c5c30','stroke-width':q(.06)},c);
  S.men.add(this);this.draw()}
 set(pose,bd=.28){this.from={...this.cur};this.bl=0;this.bd=bd;this.pose=pose;this.pt=0;return this}
 to(pose,bd=.28,hold=0){this.set(pose,bd);return this.S.wait(bd+hold)}
 turn(p){this.phT=p;return this}
 gait(v){/* v: wzrosty/s; chód -> bieg; stopa podporowa stoi w miejscu */
  const run=sm((v-2.1)/1.5),m=sm(v/.9),C=mix(.34,mix(.84,1.42,run),m),d=mix(.6,.37,run),S=C*d;this.C=C;
  const back=this.back?-1:1,psh=this.push||0;
  return ()=>{const o={},f=(p,k)=>{p=((p%1)+1)%1;let x,y,t;
    if(p<d){const u=p/d;x=S/2-u*S;const q=cl((u-.68)/.32);y=.045*q*q;t=mix(-34*q*q,0,0)+(u<.12?12*(1-u/.12)*(1-run)*m:0)}
    else{const u=(p-d)/(1-d);x=-S/2+S*sm(u);y=mix(.055,.21,run)*m*sin(PI*min(1,u*.9+.1))*(1-.25*u)+.045*(1-u)*(1-u);t=mix(-48,14,sm(u*1.15))}
    o[k+'x']=x*back;o[k+'y']=max(0,y);o[k+'p']=t};
   const p=this.ph;f(p,'r');f(p+.5,'l');const c=cos(2*PI*(p-.02)),s2=cos(4*PI*(p-d*.45));
   const A=mix(20,42,run)*m;o.aR=-A*c-mix(0,8,run);o.aL=A*c-mix(0,8,run);
   /* przedramiona wleką się chwilę za ramionami */const cq=cos(2*PI*(p-.1));o.eR=mix(14,82,run)+mix(18,16,run)*(1-cq)/2;o.eL=mix(14,82,run)+mix(18,16,run)*(1+cq)/2;
   o.bR=o.bL=mix(6,10,run);o.rl=o.ll=mix(.05,.03,run);
   o.tw=c*mix(.8,1.2,run)*m;o.hy=mix(.482,.452,run)+mix(.010,.022,run)*s2*m-psh*.05;o.le=mix(5,15,run)*m+psh*30;o.hd=-mix(2,8,run)*m-psh*18;o.hx=-psh*.02;return o}}
 walk(X,{v,back=false,push=0,arms=null,acc=.35}={}){/* idzie do X */
  const D=abs(X-this.x),dir=X<this.x?-1:1;this.back=back;this.push=push;
  const V=(v||cl(D/3.1/this.h,1.75,4.4))*this.h;if(!back)this.turn(dir<0?180:0);
  this.set(()=>({...this.gait(this.v/this.h)(),...(arms?arms():{})}),.22);
  return this.S.p(r=>{this.mv=dt=>{const left=abs(X-this.x),br=sqrt(2*left*this.h*6)+4;this.v=min(V,this.v+V/acc*dt,br);
   const dx=min(left,this.v*dt);this.x+=dir*dx;this.gait(this.v/this.h);this.ph+=dx/(this.C*this.h);
   if(left-dx<.4){this.x=X;this.v=0;this.mv=null;this.back=false;this.push=0;this.set(stand,.26);r()}}})}
 leave(){return this.walk(this.S.out(),{acc:.5}).then(()=>this.remove())}
 remove(){this.g.remove();this.S.men.delete(this)}
 tick(dt){this.pt+=dt;this.mv&&this.mv(dt);
  /* obrót z rozpędem i miękkim wyhamowaniem; przy większym obrocie drobne przestąpienie z nogi na nogę */
  for(let n=dt>.03?2:1,h=dt/n,i=0;i<n;i++){this.pv+=(289*(this.phT-this.phi)-34*this.pv)*h;this.phi+=this.pv*h}if(abs(this.phT-this.phi)<.3&&abs(this.pv)<4){this.phi=this.phT;this.pv=0}
  const T={...Z,...this.pose(this.pt)};if(this.bl<1){this.bl=min(1,this.bl+dt/this.bd);const u=sm(this.bl);for(const k of KEYS){const l=LAG[k];this.cur[k]=mix(this.from[k],T[k],this.bl>=1?1:l?dob(cl((this.bl-l[0])/(1-l[0])),l[1]):u)}}else this.cur=T;
  const c=this.cur,H=this.h;
  /* przyspiesza: pochyla się w przód, hamuje: odchyla się w tył */
  this.vs+=(this.v-this.vs)*min(1,dt/.16);if(!this.back&&!this.push){const a=cl((this.v-this.vs)/H*7,-8,8);c.le+=a;c.hd-=a*.5}
  if(!this.mv&&c.hy>.44&&this.cien){const q=cl(abs(this.pv)/420)*.05,w=this.pt*21;c.ry+=q*max(0,sin(w));c.ly+=q*max(0,-sin(w))}
  /* mruganie co kilka sekund */this.bk-=dt;if(this.bk<-.13)this.bk=1.6+Math.random()*3.6;
  this.draw()}
 draw(){const c=this.cur,H=this.h,ph=this.phi*rad,Fx=cos(ph),Fz=sin(ph);
  const pr=([f,r,u])=>[this.x+H*(f*Fx-r*Fz),this.y-H*u+H*(f*Fz+r*Fx)*PIT,f*Fz+r*Fx];
  const hip=[c.hx,0,c.hy+c.j],le=c.le*rad,ls=c.ls*rad;
  const up=[sin(le)*cos(ls),sin(ls),cos(le)*cos(ls)],at=(o,k)=>o.map((x,i)=>x+up[i]*k);
  const neck=at(hip,TO+c.sh),n2=(c.le*.75+c.hd)*rad,hl=(c.ht*.6)*rad+ls,head=[neck[0]+NK*sin(n2),neck[1]+NK*sin(hl),neck[2]+NK*cos(n2)*cos(hl)];
  const leg=(s,k)=>{const h=[hip[0]+s*.026*c.tw,s*.04,hip[2]],a=[c[k+'x'],s*c[k+'l'],c[k+'y']+AK+c.j],[kn,an]=ik(h,a,TH,SH,[1,s*.22,.12]),p=c[k+'p']*rad;
   return [h,kn,an,[an[0]+.07*cos(p),an[1]+s*.012,an[2]-.018+.07*sin(p)]]};
  const arm=(s,K)=>{const sho=[neck[0]-s*.03*c.tw,s*.078,neck[2]-.012],a=c['a'+K]*rad,b=c['b'+K]*rad,a2=a+c['e'+K]*rad,b2=b+c['c'+K]*rad;
   let e=[sho[0]+UA*sin(a)*cos(b),sho[1]+s*UA*sin(b),sho[2]-UA*cos(a)*cos(b)],w=[e[0]+FA*sin(a2)*cos(b2),e[1]+s*FA*sin(b2),e[2]-FA*cos(a2)*cos(b2)];
   const g=c['g'+K],tg=this['tg'+K];if(g>0&&tg){const [tx,ty]=tg(),fx=abs(Fx)<.3?.3*(Fx<0?-1:1):Fx,t=[(tx-this.x)/H/fx,s*.05,(this.y-ty)/H],[e2,w2]=ik(sho,t,UA,FA,[-.35,s*.35,-1]);
    e=e.map((x,i)=>mix(x,e2[i],g));w=w.map((x,i)=>mix(x,w2[i],g))}return [sho,e,w]};
  const J={lR:leg(1,'r'),lL:leg(-1,'l'),aR:arm(1,'R'),aL:arm(-1,'L')},n=x=>x.toFixed(2),Q={},P=this.P,ord=[];
  const pt=(a,b,t)=>n(mix(a[0],b[0],t))+' '+n(mix(a[1],b[1],t)),far=k=>abs(Fx)>.35&&(k[1]=='R'?Fx:-Fx)<0;
  for(const k in J){const p=Q[k]=J[k].map(pr),lg=k[0]=='l',z=lg?(p[0][2]+p[1][2])/2:p[2][2]*.6+p[1][2]*.4,q=P[k],d='M'+n(p[0][0])+' '+n(p[0][1])+'L'+n(p[1][0])+' '+n(p[1][1])+'L',fr=far(k);
   if(lg){const A=p[2],B=p[3],y=.026*H;sa(q.o,'d',d+pt(p[1],A,1));sa(q.i,'d',d+pt(p[1],A,.86));sa(q.i,'stroke',fr?OGR2:OGR);sa(q.h,'d',d+pt(p[1],A,.72));sa(q.h,'transform',`translate(${n(-.017*H)} 0)`);sa(q.h,'opacity',fr?.18:.6);sa(q.c,'d',`M${pt(p[1],A,.8)}L${pt(p[1],A,.92)}`);sa(q.c,'stroke',fr?'#a28151':'#c7a16b');
    const bd=`M${n(A[0])} ${n(A[1])}L${n(B[0])} ${n(B[1])}`;sa(q.bo,'d',bd);sa(q.b,'d',bd);sa(q.b,'stroke',fr?'#132a5c':'#1d3873');const bk=abs(Fx)>.35?1:0;sa(q.bs,'d',`M${n(A[0]-Fx*.02*H)} ${n(A[1]+y)}L${n(B[0]+Fx*.012*H)} ${n(B[1]+y)}`);sa(q.bs,'opacity',bk*(fr?.55:1));sa(q.bl,'d',`M${n(A[0])} ${n(A[1]-.012*H)}L${pt([A[0],A[1]-.012*H],[B[0],B[1]-.012*H],.75)}`)}
   else{sa(q.o,'d',d+pt(p[1],p[2],1));sa(q.i,'d',d+pt(p[1],p[2],1));sa(q.i,'stroke',fr?CIALO2:CIALO);sa(q.d,'d',`M${pt(p[1],p[2],0)}L${pt(p[1],p[2],.85)}`);sa(q.d,'transform',`translate(${n(.013*H)} ${n(.006*H)})`);
    sa(q.so,'d',`M${pt(p[0],p[1],-.02)}L${pt(p[0],p[1],.76)}`);sa(q.si,'d',`M${pt(p[0],p[1],-.04)}L${pt(p[0],p[1],.69)}`);const sc=fr?TSH2:TSH;sa(q.si,'stroke',sc);sa(q.sd,'fill',sc);for(const e of[q.sc,q.sd]){sa(e,'cx',n(p[0][0]));sa(e,'cy',n(p[0][1]))}sa(q.h,'d',`M${pt(p[0],p[1],.02)}L${pt(p[0],p[1],.56)}`);sa(q.h,'transform',`translate(${n(-.016*H)} ${n(-.004*H)})`);sa(q.h,'opacity',fr?.2:.6);
    /* dłoń z kciukiem */
    const ux=p[2][0]-p[1][0],uy=p[2][1]-p[1][1],l=Math.hypot(ux,uy)||1,a=ux/l,e=uy/l,sd=(k=='aR'?1:-1)*(abs(Fx)>.5?(Fx>0?-1:1)*(k=='aR'?1:-1):1-2*sm((e-.45)/.4)),hx=p[2][0]+a*.008*H,hy=p[2][1]+e*.008*H,td=`M${n(hx-e*sd*.016*H)} ${n(hy+a*sd*.016*H)}L${n(hx-e*sd*.038*H+a*.022*H)} ${n(hy+a*sd*.038*H+e*.022*H)}`;
    sa(q.e,'cx',n(hx));sa(q.e,'cy',n(hy));sa(q.e,'fill',fr?CIALO2:CIALO);sa(q.t1,'stroke',fr?CIALO2:CIALO);sa(q.t1,'d',td);sa(q.t2,'d',td)}
   ord.push([z,k])}
  const T=[[neck,.05,-.012],[neck,-.05,-.012],[hip,-.022,.01],[hip,.022,.01]].map(([o,r,u])=>pr([o[0],o[1]+r,o[2]+u])),t=P.to,L=p=>'M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L'),B=(k,f,r)=>pr([mix(hip[0],neck[0],k)+f,mix(hip[1],neck[1],k)+r,mix(hip[2],neck[2],k)]);
  const td=L(T)+'Z';sa(t.o,'d',td);sa(t.i,'d',td);
  {const xs=T.slice(0,2).map(q=>q[0]),xh=T.slice(2).map(q=>q[0]),ys=(T[0][1]+T[1][1])/2,yh=(T[2][1]+T[3][1])/2,e=.032*H;sa(t.hl,'d',`M${n(min(...xs)-e)} ${n(ys+.01*H)}L${n(mix(min(...xs),min(...xh),.55)-e)} ${n(mix(ys,yh,.55))}`);sa(t.cn,'d',`M${n(max(...xs)+e*.95)} ${n(ys+.02*H)}L${n(max(...xh)+e*.95)} ${n(yh)}`)}
  sa(t.wa,'d',L([B(-.02,0,.012),B(.3,0,.012),B(.3,0,-.012),B(-.02,0,-.012)])+'Z');
  const fr=Fz>-.2,f=fr?.052:-.052,bb=L([B(.34,f,.04),B(.68,f,.034),B(.68,f,-.034),B(.34,f,-.04)])+'Z',ss=fr?L([B(.66,f,.034),B(1.03,.012,.05)])+L([B(.66,f,-.034),B(1.03,.012,-.05)]):L([B(.34,f,.04),B(1.03,-.012,-.05)])+L([B(.34,f,-.04),B(1.03,-.012,.05)]);
  for(const e of[t.bi,t.b2]){sa(e,'d',bb);sa(e,'opacity',fr?1:0)}sa(t.st,'d',ss);sa(t.s2,'d',ss);
  const ft=fr&&Fz>.5;sa(t.kp,'d',ft?L([B(.57,f,.018),B(.43,f,.018),B(.43,f,-.018),B(.57,f,-.018)])+'Z'+L([B(.535,f,.018),B(.535,f,-.018)]):'M0 0');sa(t.kp,'opacity',ft?1:0);sa(t.bh,'d',L([B(.655,f,.03),B(.655,f,-.03)]));sa(t.bh,'opacity',ft?.7:0);[.034,-.034].forEach((r,i)=>{const q=B(.68,f+.004,r);sa(t.gu[i],'cx',n(q[0]));sa(t.gu[i],'cy',n(q[1]));sa(t.gu[i],'opacity',fr&&(Fz>.3||r*Fx>0)?1:0)});
  const hp=pr(head),np=pr(neck);sa(this.nk,'d',`M${n(np[0])} ${n(np[1]+.02*H)}L${n(hp[0])} ${n(hp[1])}`);
  const hr=(c.le*.4+c.hd)*Fx+c.ht;sa(this.hg,'transform',`translate(${n(hp[0])} ${n(hp[1])}) rotate(${n(hr)})`);
  const R=this.R,r=HR*H*1.06,y=ph+c.hw*rad,bx=cos(y),bz=sin(y),az=abs(bz),bald=this.ha.style.display!='none';
  sa(this.br,'cx',n(bx*r*.85));sa(this.br,'cy',n(-r*.13+bz*r*.1));sa(this.br,'rx',n(r*(.62+.3*az)));sa(this.br,'ry',n(r*(.13+.1*az)));sa(this.sz,'d',`M0 ${n(-r*1.04)}Q${n(bx*r*.75)} ${n(-r*.8)} ${n(bx*r*.72)} ${n(-r*.3)}`);sa(this.sz,'opacity',bz>-.3?.7:0);
  sa(this.hb,'cx',n(-bx*R*.3));sa(this.ea,'cx',n(-bx*R*.2));sa(this.ea,'opacity',abs(bx)>.5?1:0);
  /* twarz: po stronie, w którą patrzy; z boku jedno oko i nos, z tyłu nic; w ukłonie chowa się */
  {const pt=bald?cl(((c.le*.75+c.hd)-8)/50)*max(0,bz):0,v=cl((bz+.35)/.2)*(1-cl(pt*1.6)),p=cl((abs(bx)-.45)*2.2),dir=bx<0?-1:1,BL=this.bk<0?sin(-this.bk/.13*PI):0;
   [[this.eR,this.wR,-1],[this.eL,this.wL,1]].forEach(([e,w,q])=>{const x=bx*R*.5+q*R*.34*max(.15,az),o=n(p<.8||q*dir>0?v:0);sa(e,'cx',n(x));sa(e,'cy',n(R*.33));sa(e,'rx',n(R*mix(.135,.11,p)));sa(e,'ry',n(R*.17*(1-.88*BL)));sa(e,'opacity',o);sa(w,'cx',n(x+R*.045));sa(w,'cy',n(R*.27));sa(w,'opacity',BL<.4?o:0)});
   const M=`translate(${n(bx*R*.52)} 0) scale(${n(max(.4,az))} 1)`;sa(this.ch,'transform',M);sa(this.ch,'opacity',n(v*.4));
   if(this.mo){const w=R*(.2+.13*az),mx=bx*R*.5,my=R*.64;sa(this.mo,'d',`M${n(mx-w)} ${n(my)}Q${n(mx)} ${n(my+R*.27)} ${n(mx+w)} ${n(my)}`);sa(this.mo,'opacity',n(v))}
   {const x=bx*R*mix(.55,.94,p),y=R*.44,k=mix(.1,.17,p);sa(this.ns,'d',p>.5?`M${n(x-dir*R*.03)} ${n(y-R*.17)}Q${n(x+dir*R*(k+.1))} ${n(y+R*.03)} ${n(x+dir*R*.01)} ${n(y+R*.12)}Z`:`M${n(x-R*.09)} ${n(y+R*.05)}Q${n(x)} ${n(y-R*.18)} ${n(x+R*.09)} ${n(y+R*.05)}Q${n(x)} ${n(y+R*.13)} ${n(x-R*.09)} ${n(y+R*.05)}Z`);sa(this.ns,'opacity',n(v))}
   sa(this.bs,'cx',n(bx*r*.55));sa(this.bs,'cy',n(-r*.04+bz*r*.13));sa(this.bs,'rx',n(r*(.45+.36*az)));sa(this.bs,'ry',n(r*.19));sa(this.bs,'opacity',bald||bz<-.2?0:.16);
   if(bald){const r=R*1.05,L=this.fu?[[-.8,-.08],[-.5,-.36],[0,-.44],[.5,-.36],[.8,-.08]]:[[-.86,.02],[-.74,-.3],[-.5,-.84],[-.24,-.66],[0,-.52],[.24,-.66],[.5,-.84],[.74,-.3],[.86,.02]],q=L.map(([a,b])=>{let X=a+bx*.3,Y=b+pt*(this.fu?1.05:.6);const l=Math.hypot(X,Y);if(l>.97){X*=.97/l;Y*=.97/l}return n(X*R)+' '+n(Y*R)}),yy=(.2+pt*.35)*R,xx=sqrt(r*r-yy*yy);sa(this.ha,'d',`M${n(-xx)} ${n(yy)}L${q.join('L')}L${n(xx)} ${n(yy)}A${n(r)} ${n(r)} 0 1 0 ${n(-xx)} ${n(yy)}Z`)}
   if(this.wa){sa(this.jw,'opacity',n(v));sa(this.wa,'opacity',n(v));sa(this.wa,'transform',`translate(${n(bx*R*.5)} ${n(R*.15)}) scale(${n(max(.5,az))} .85)`)}}
  ord.sort((a,b)=>a[0]-b[0]);let seq=[...ord.filter(o=>o[0]<=.006).map(o=>o[1]),'to','hd',...ord.filter(o=>o[0]>.006).map(o=>o[1])];
  /* pasek w talii: odcina tułów od nóg, leży na nogach, a pod przednimi rękami */
  {const i=seq.indexOf('hd'),f=seq.slice(i+1);seq=[...seq.slice(0,i+1),...f.filter(k=>k[0]=='l'),'be',...f.filter(k=>k[0]!='l')];
   const m=T[2].map((v,i)=>mix((v+T[3][i])/2,(T[0][i]+T[1][i])/2,.2)),a=[np[0]-m[0],np[1]-m[1]],l=Math.hypot(a[0],a[1])||1,q=(.063+.026*abs(Fz))*H,u=[-a[1]/l,a[0]/l],L=(e,x=0)=>`M${n(m[0]-u[0]*e+x)} ${n(m[1]-u[1]*e)}L${n(m[0]+u[0]*e+x)} ${n(m[1]+u[1]*e)}`;
   sa(P.be.p,'d',L(q));sa(P.be.k,'d',L(.017*H,Fx*.03*H));sa(P.be.k,'opacity',Fz>.3?1:0)}
  /* cień na podłodze: rozciąga się pod stopami, przy skoku blednie */
  {const fx=(Q.lR[2][0]+Q.lL[2][0])/2+Fx*.03*H,w=abs(Q.lR[2][0]-Q.lL[2][0]),lo=min(c.ry,c.ly)+c.j;sa(this.sh,'cx',n(fx));sa(this.sh,'cy',n(this.y+H*.008));sa(this.sh,'rx',n(H*.2+w*.5));sa(this.sh,'opacity',n(this.cien*(lo<-.08?0:1-cl(lo/.22)*.75)))}
  const key=seq.join();if(key!==this.key){this.key=key;seq.forEach(k=>this.g.append(P[k]))}
  this.hR=Q.aR[2];this.hL=Q.aL[2];this.aQ=Q;this.hp=hp;this.fR=Q.lR[2];this.fL=Q.lL[2];if(this._op!==this.op)this.g.style.opacity=this._op=this.op;this.hold&&this.hold(this)}
}
const live=new Set,OBR={obrot:1};addEventListener('unhandledrejection',e=>{if(e.reason===OBR)e.preventDefault()});
/* obrót ekranu: przerywa grające sceny, a gdy układ strony się uspokoi, woła start; samo pojawienie się klawiatury się nie liczy */
const obrot=start=>{const D=document.documentElement,q=matchMedia('(orientation:portrait)'),dot=navigator.maxTouchPoints>0;let p=q.matches,W=D.clientWidth,tm=0;const o={trwa:false};
 /* iPad zgłasza obrót, zanim zmieni szerokość strony, dlatego liczy się prawdziwa szerokość układu, sprawdzana też chwilę po zdarzeniu */
 const spr=()=>{const w=D.clientWidth;if(abs(w-W)<=40)return;if(!dot&&!o.trwa&&q.matches===p)return;p=q.matches;W=w;o.trwa=true;[...live].forEach(s=>s.kill());clearTimeout(tm);tm=setTimeout(()=>{o.trwa=false;start()},500)};
 const kilka=()=>{spr();for(const t of[60,200,450,900,1500])setTimeout(spr,t)};
 addEventListener('resize',kilka);addEventListener('orientationchange',kilka);q.addEventListener&&q.addEventListener('change',kilka);if('ResizeObserver' in window)new ResizeObserver(spr).observe(D);return o};
class Stage{
 constructor(box,cls=''){this.box=box;this.rj=new Set;live.add(this);this.men=new Set;this.w8=[];this.t=0;this.fx=new Set;this.svg=el('svg',{class:'lud '+cls,width:1,height:1,'aria-hidden':'true'});box.append(this.svg);this.on=true;
  let last=performance.now();const f=now=>{if(!this.on)return;const dt=min(.05,max(0,(now-last)/1000));last=now;this.step(dt);requestAnimationFrame(f)};requestAnimationFrame(f)}
 step(dt){this.t+=dt;for(const f of [...this.fx])f(dt);for(const m of [...this.men])m.tick(dt);const d=this.w8.filter(w=>w[0]<=this.t);if(d.length){this.w8=this.w8.filter(w=>w[0]>this.t);d.forEach(w=>w[1]())}}
 /* p: obietnica, którą kill() przerywa (obrót tabletu); potem finally w scenie sprząta */
 p(f){return new Promise((r,j)=>{if(this.dead)return j(OBR);this.rj.add(j);f(v=>{this.rj.delete(j);r(v)})})}
 kill(){this.dead=true;this.end();const q=[...this.rj];this.rj.clear();q.forEach(j=>j(OBR))}
 wait(s){return this.p(r=>this.w8.push([this.t+s,r]))}
 anim(s,f){return this.p(r=>{let u=0;const g=dt=>{u=min(1,u+dt/s);f(u);if(u>=1){this.fx.delete(g);r()}};this.fx.add(g)})}
 /* gradient cienia wspólny dla sceny: ciemniejszy przy stopach, zanika na brzegach */
 cien(){if(!this.cid){this.cid='lud-c'+(Stage.nr=(Stage.nr||0)+1);const q=el('radialGradient',{id:this.cid},el('defs',{},this.svg));[[0,.36],[.55,.18],[1,0]].forEach(([o,a])=>el('stop',{offset:o,'stop-color':'#00154e','stop-opacity':a},q))}return this.cid}
 /* cień pod przedmiotem */
 cp(p,x=0,y=0,w=20,h=2.6){const e=el('ellipse',{fill:`url(#${this.cien()})`,cx:x,cy:y,rx:w,ry:h},p||this.svg);return e}
 out(){const b=this.box.getBoundingClientRect();return max(this.box.clientWidth,innerWidth-b.left)+40}
 man(o){return new Man(this,o)}
 el(n,a,p){return el(n,a,p||this.svg)}
 fade(nodes,s=.5){return this.anim(s,u=>nodes.forEach(n=>{n.op!==undefined&&n.g?n.op=1-u:n.style.opacity=1-u}))}
 end(){this.on=false;live.delete(this);this.svg.remove()}
}
return {Stage,OBR,obrot,sa,Man,stand,el,mix,cl,sm,rad,Z}})();
