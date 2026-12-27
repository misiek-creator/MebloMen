/* LUDZIKI 2 – szkielet z kolanami i łokciami; wersja 1: bialyas-test-2/wersje/index-ludziki-v1.html */
const LUD=(()=>{
const NS='http://www.w3.org/2000/svg',rad=Math.PI/180,{sin,cos,sqrt,abs,min,max,PI}=Math;
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const cl=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=cl(t);return t*t*(3-2*t)};
/* wymiary w ułamkach wzrostu */
const TH=.235,SH=.235,AK=.035,TO=.275,NK=.135,HR=.086,UA=.15,FA=.155,PIT=.15;
const NAVY=[0,21,78],FAR=[92,104,146];
const col=t=>'rgb('+NAVY.map((c,i)=>Math.round(mix(c,FAR[i],t))).join()+')';
/* pozycja spoczynkowa: hy biodra, hx przesunięcie, le pochylenie, ls przechył, hd kiwnięcie, ht przechył głowy, hw skręt głowy,
   r. l. stopy (x przód, y góra, l rozstaw, p palce), a/b/e/c ramię: przód, bok, łokieć przód, łokieć bok, g chwyt */
const Z={hy:.498,hx:0,le:2,ls:0,hd:0,ht:0,hw:0,sh:0,j:0,rx:.01,ry:0,rl:.06,rp:0,lx:-.02,ly:0,ll:.06,lp:0,
 aR:2,bR:9,eR:14,cR:-4,gR:0,aL:-2,bL:9,eL:16,cL:-4,gL:0};
const KEYS=Object.keys(Z);
const stand=t=>({hy:.497+.002*sin(t*2.2),le:2+.8*sin(t*2.2),sh:.004*sin(t*2.2),eR:14+2*sin(t*1.7),eL:16+2*sin(t*1.7+1)});
/* 3D: dwie kości, kolano/łokieć w kierunku podpowiedzi */
const ik=(A,B,l1,l2,hint)=>{let v=B.map((b,i)=>b-A[i]),d=Math.hypot(...v)||1e-6;const L=(l1+l2)*.999;
 if(d>L){v=v.map(x=>x*L/d);B=A.map((a,i)=>a+v[i]);d=L}const n=v.map(x=>x/d),a=(l1*l1-l2*l2+d*d)/(2*d),h=sqrt(max(0,l1*l1-a*a));
 const k=hint[0]*n[0]+hint[1]*n[1]+hint[2]*n[2];let p=hint.map((x,i)=>x-k*n[i]);const pl=Math.hypot(...p)||1;
 return [A.map((x,i)=>x+n[i]*a+p[i]/pl*h),B]};
const CIALO='#f2eee7',TSH='#24407f';/* beż górnego paska, granat T-shirtu */
class Man{
 constructor(S,{x=0,y=0,h=50,phi=180,ogr=true,bia=true,broda=false}={}){Object.assign(this,{S,x,y,h,phi,phT:phi,ph:Math.random()*.2,pose:stand,pt:0,cur:{...Z},from:null,bl:1,bd:.25,v:0,tgR:null,tgL:null,hold:null,op:1});
  const g=this.g=el('g',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},S.svg);
  this.P={lR:el('path',{},g),lL:el('path',{},g),aR:el('path',{},g),aL:el('path',{},g),to:el('path',{},g),hd:el('g',{},g)};
  this.nk=el('path',{},this.P.hd);this.hg=el('g',{},this.P.hd);el('circle',{r:HR*h,fill:col(0)},this.hg);
  this.br=el('ellipse',{fill:'#8c6a3a'},this.hg);const r=HR*h*1.06;
  this.cap=el('path',{d:`M${-r} ${-r*.12}A${r} ${r} 0 0 1 ${r} ${-r*.12}Q0 ${-r*.42} ${-r} ${-r*.12}Z`,fill:'#b08a57',stroke:'#b08a57','stroke-width':h*.012},this.hg);
  /* wersja jasna: ciało w kolorze CIALO z cienką granatową obwódką */
  if(bia){const w=this.wh={};for(const k of['lR','lL','aR','aL','to']){const p={stroke:CIALO,'stroke-width':{l:.056,a:.046,t:.086}[k[0]]*h,fill:'none'};if(k[0]=='a'){const g=w[k]=el('g');g.f=el('path',p,g);g.s=el('path',{...p,stroke:TSH,'stroke-width':h*.05,'stroke-linecap':'butt'},g);g.o=el('circle',{r:h*.026,fill:TSH},g)}else w[k]=el('path',k=='to'?{...p,stroke:TSH,fill:TSH}:p)}const c=this.hg.querySelector('circle');c.setAttribute('fill',CIALO);c.setAttribute('stroke',col(0));c.setAttribute('stroke-width',h*.02);c.setAttribute('r',HR*h*.95);
   this.eR=el('circle',{r:h*.013,fill:col(0)},this.hg);this.eL=el('circle',{r:h*.013,fill:col(0)},this.hg);this.mo=el('path',{stroke:col(0),'stroke-width':h*.012},this.hg);
   /* włosy widać dopiero po zdjęciu czapki: brodaty ma pełne, drugi zakola */
   this.fu=broda;this.ha=el('path',{fill:broda?'#6c4a33':'#5b4636',stroke:broda?'#4f3524':'#43332a','stroke-width':h*.008},this.hg);this.ha.style.display='none';
   if(broda){/* broda i wąsy jak u Michała na stronie Kasidomek */
    const R=HR*h*.95,P=a=>a.map(v=>typeof v=='number'?+(v*R).toFixed(2):v).join(' '),br='#6c4a33';this.jw=el('path',{d:P(['M',-1.02,.08,'Q',-1.0,.98,0,1.1,'Q',1.0,.98,1.02,.08,'L',.84,.12,'Q',.8,.56,.42,.66,'Q',0,.76,-.42,.66,'Q',-.8,.56,-.84,.12,'Z']),fill:br,stroke:'#4f3524','stroke-width':R*.08});c.after(this.jw);
    const m=this.wa=el('g',{},this.hg);el('path',{d:P(['M',-.47,.6,'Q',-.42,.33,-.12,.33,'Q',0,.39,.12,.33,'Q',.42,.33,.47,.6,'Q',.5,.86,.34,1,'L',-.34,1,'Q',-.5,.86,-.47,.6,'Z']),fill:br},m);el('path',{d:P(['M',-.25,.57,'Q',0,.62,.25,.57,'Q',0,.88,-.25,.57,'Z']),fill:'#fff'},m);this.mo.remove()}
   const b=this.P.be=el('g');b.p=el('path',{stroke:col(0),'stroke-width':h*.04,'stroke-linecap':'butt'},b);b.k=el('path',{stroke:'#e8cf9e','stroke-width':h*.03,'stroke-linecap':'butt'},b)}
  /* ogrodniczki w kolorze czapki: nogawki, pas, karczek z kieszonką i szelki */
  if(ogr){const o=this.og={},p=(w,c='#b08a57',f='none')=>el('path',{stroke:c,'stroke-width':w*h,fill:f});o.lR=p(.064);o.lL=p(.064);const t=o.to=el('g');[o.wa,o.st,o.bi,o.kp]=[p(.1),p(.024),p(.022,'#b08a57','#b08a57'),p(.012,'#7c5c30')];t.append(o.wa,o.st,o.bi,o.kp)}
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
   o.eR=mix(16,82,run)+mix(10,14,run)*(1-c)/2;o.eL=mix(16,82,run)+mix(10,14,run)*(1+c)/2;
   o.bR=o.bL=mix(6,10,run);o.rl=o.ll=mix(.05,.03,run);
   o.hy=mix(.482,.452,run)+mix(.010,.022,run)*s2*m-psh*.05;o.le=mix(5,15,run)*m+psh*30;o.hd=-mix(2,8,run)*m-psh*18;o.hx=-psh*.02;return o}}
 walk(X,{v,back=false,push=0,arms=null,acc=.35}={}){/* idzie do X */
  const D=abs(X-this.x),dir=X<this.x?-1:1;this.back=back;this.push=push;
  const V=(v||cl(D/3.1/this.h,1.75,4.4))*this.h;if(!back)this.turn(dir<0?180:0);
  this.set(()=>({...this.gait(this.v/this.h)(),...(arms?arms():{})}),.22);
  return new Promise(r=>{this.mv=dt=>{const left=abs(X-this.x),br=sqrt(2*left*this.h*6)+4;this.v=min(V,this.v+V/acc*dt,br);
   const dx=min(left,this.v*dt);this.x+=dir*dx;this.gait(this.v/this.h);this.ph+=dx/(this.C*this.h);
   if(left-dx<.4){this.x=X;this.v=0;this.mv=null;this.back=false;this.push=0;this.set(stand,.26);r()}}})}
 leave(){return this.walk(this.S.out(),{acc:.5}).then(()=>this.remove())}
 remove(){this.g.remove();this.S.men.delete(this)}
 tick(dt){this.pt+=dt;this.mv&&this.mv(dt);const dp=this.phT-this.phi;this.phi+=abs(dp)<.5?dp:Math.sign(dp)*min(abs(dp),dt*620);
  const T={...Z,...this.pose(this.pt)};if(this.bl<1){this.bl=min(1,this.bl+dt/this.bd);const u=sm(this.bl);for(const k of KEYS)this.cur[k]=mix(this.from[k],T[k],u)}else this.cur=T;this.draw()}
 draw(){const c=this.cur,H=this.h,ph=this.phi*rad,Fx=cos(ph),Fz=sin(ph);
  const pr=([f,r,u])=>[this.x+H*(f*Fx-r*Fz),this.y-H*u+H*(f*Fz+r*Fx)*PIT,f*Fz+r*Fx];
  const hip=[c.hx,0,c.hy+c.j],le=c.le*rad,ls=c.ls*rad;
  const up=[sin(le)*cos(ls),sin(ls),cos(le)*cos(ls)],at=(o,k)=>o.map((x,i)=>x+up[i]*k);
  const neck=at(hip,TO+c.sh),n2=(c.le*.75+c.hd)*rad,hl=(c.ht*.6)*rad+ls,head=[neck[0]+NK*sin(n2),neck[1]+NK*sin(hl),neck[2]+NK*cos(n2)*cos(hl)];
  const leg=(s,k)=>{const h=[hip[0],s*.04,hip[2]],a=[c[k+'x'],s*c[k+'l'],c[k+'y']+AK+c.j],[kn,an]=ik(h,a,TH,SH,[1,s*.22,.12]),p=c[k+'p']*rad;
   return [h,kn,an,[an[0]+.07*cos(p),an[1]+s*.012,an[2]-.018+.07*sin(p)]]};
  const arm=(s,K)=>{const sho=[neck[0],s*.078,neck[2]-.012],a=c['a'+K]*rad,b=c['b'+K]*rad,a2=a+c['e'+K]*rad,b2=b+c['c'+K]*rad;
   let e=[sho[0]+UA*sin(a)*cos(b),sho[1]+s*UA*sin(b),sho[2]-UA*cos(a)*cos(b)],w=[e[0]+FA*sin(a2)*cos(b2),e[1]+s*FA*sin(b2),e[2]-FA*cos(a2)*cos(b2)];
   const g=c['g'+K],tg=this['tg'+K];if(g>0&&tg){const [tx,ty]=tg(),fx=abs(Fx)<.3?.3*(Fx<0?-1:1):Fx,t=[(tx-this.x)/H/fx,s*.05,(this.y-ty)/H],[e2,w2]=ik(sho,t,UA,FA,[-.35,s*.35,-1]);
    e=e.map((x,i)=>mix(x,e2[i],g));w=w.map((x,i)=>mix(x,w2[i],g))}return [sho,e,w]};
  const J={lR:leg(1,'r'),lL:leg(-1,'l'),aR:arm(1,'R'),aL:arm(-1,'L')},n=x=>x.toFixed(2),Q={};
  const W={lR:.078,lL:.078,aR:.06,aL:.06},ord=[];
  for(const k in J){const p=Q[k]=J[k].map(pr),z=k[0]=='l'?(p[0][2]+p[1][2])/2:p[2][2]*.6+p[1][2]*.4,t=cl((-z-.012)/.045);
   this.P[k].setAttribute('d','M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L'));this.P[k].setAttribute('stroke',col(max(t*(abs(Fx)>.35?1:0),k[0]=='a'?.26:0)));this.P[k].setAttribute('stroke-width',n(W[k]*H));ord.push([z,k])}
  const T=[[neck,.05,-.012],[neck,-.05,-.012],[hip,-.022,.01],[hip,.022,.01]].map(([o,r,u])=>pr([o[0],o[1]+r,o[2]+u]));
  const P=this.P;P.to.setAttribute('d','M'+T.map(q=>n(q[0])+' '+n(q[1])).join('L')+'Z');P.to.setAttribute('stroke',col(0));P.to.setAttribute('fill',col(0));P.to.setAttribute('stroke-width',n(.112*H));
  const hp=pr(head),np=pr(neck);this.nk.setAttribute('d',`M${n(np[0])} ${n(np[1])}L${n(hp[0])} ${n(hp[1])}`);this.nk.setAttribute('stroke',this.wh?CIALO:col(0));this.nk.setAttribute('stroke-width',n(.058*H));
  const hr=(c.le*.4+c.hd)*Fx+c.ht;this.hg.setAttribute('transform',`translate(${n(hp[0])} ${n(hp[1])}) rotate(${n(hr)})`);
  const r=HR*H*1.06,y=ph+c.hw*rad,bx=cos(y),bz=sin(y);this.br.setAttribute('cx',n(bx*r*.85));this.br.setAttribute('cy',n(-r*.13+bz*r*.1));this.br.setAttribute('rx',n(r*(.62+.3*abs(bz))));this.br.setAttribute('ry',n(r*(.13+.1*abs(bz))));
  /* twarz: oczy i uśmiech po stronie, w którą patrzy; z boku jedno oko, z tyłu nic */
  if(this.mo){const R=HR*H*.95,cy2=cos(y),sy=sin(y),bald=this.ha.style.display!='none',pt=bald?cl(((c.le*.75+c.hd)-8)/50)*max(0,sy):0,v=cl((sy+.35)/.2)*(1-cl(pt*1.6)),fx=cy2*R*.42,d=R*.36*cl(abs(sy)*1.3),two=abs(sy)>.3?1:0,E=(q,x,o)=>{q.setAttribute('cx',n(x));q.setAttribute('cy',n(R*.36));q.setAttribute('opacity',n(o))};
   E(this.eR,fx-(two?d:0),v);E(this.eL,fx+d,v*two);const w=R*(.22+.12*abs(sy)),mx=fx*1.05,my=R*.62;this.mo.setAttribute('d',`M${n(mx-w)} ${n(my)}Q${n(mx)} ${n(my+R*.26)} ${n(mx+w)} ${n(my)}`);this.mo.setAttribute('opacity',n(v));
   if(bald){const r=R*1.05,L=this.fu?[[-.8,-.08],[-.5,-.36],[0,-.44],[.5,-.36],[.8,-.08]]:[[-.86,.02],[-.74,-.3],[-.5,-.84],[-.24,-.66],[0,-.52],[.24,-.66],[.5,-.84],[.74,-.3],[.86,.02]],q=L.map(([a,b])=>{let X=a+cy2*.3,Y=b+pt*(this.fu?1.05:.6);const l=Math.hypot(X,Y);if(l>.97){X*=.97/l;Y*=.97/l}return n(X*R)+' '+n(Y*R)}),yy=(.2+pt*.35)*R,xx=sqrt(r*r-yy*yy);this.ha.setAttribute('d',`M${n(-xx)} ${n(yy)}L${q.join('L')}L${n(xx)} ${n(yy)}A${n(r)} ${n(r)} 0 1 0 ${n(-xx)} ${n(yy)}Z`)}
   if(this.wa){this.jw.setAttribute('opacity',n(v));this.wa.setAttribute('opacity',n(v));this.wa.setAttribute('transform',`translate(${n(cy2*R*.44)} ${n(R*.15)}) scale(${n(max(.5,abs(sy)))} .85)`)}}
  ord.sort((a,b)=>a[0]-b[0]);let seq=[...ord.filter(o=>o[0]<=.006).map(o=>o[1]),'to','hd',...ord.filter(o=>o[0]>.006).map(o=>o[1])];
  /* pasek w talii: odcina tułów od nóg, leży na nogach, a pod przednimi rękami */
  if(P.be){const i=seq.indexOf('hd'),f=seq.slice(i+1);seq=[...seq.slice(0,i+1),...f.filter(k=>k[0]=='l'),'be',...f.filter(k=>k[0]!='l')];
   const m=T[2].map((v,i)=>mix((v+T[3][i])/2,(T[0][i]+T[1][i])/2,.2)),a=[np[0]-m[0],np[1]-m[1]],l=Math.hypot(a[0],a[1])||1,q=(.063+.026*abs(Fz))*H,u=[-a[1]/l,a[0]/l],L=(e,x=0)=>`M${n(m[0]-u[0]*e+x)} ${n(m[1]-u[1]*e)}L${n(m[0]+u[0]*e+x)} ${n(m[1]+u[1]*e)}`;
   P.be.p.setAttribute('d',L(q));P.be.k.setAttribute('d',Fz>.3?L(.017*H,Fx*.03*H):'')}
  const key=seq.join();
  const wh=this.wh;if(wh){const far=k=>abs(Fx)>.35&&(k[1]=='R'?Fx:-Fx)<0;
   for(const k of['lR','lL','aR','aL','to']){P[k].setAttribute('stroke',col(0));if(k[0]=='a'){const g=wh[k],q=Q[k],m=q[0].map((v,i)=>mix(v,q[1][i],.68)),t=q[0].map((v,i)=>mix(v,q[1][i],-.02));g.f.setAttribute('d',P[k].getAttribute('d'));g.f.setAttribute('stroke',far(k)?'#d9d3c8':CIALO);g.s.setAttribute('d',`M${n(t[0])} ${n(t[1])}L${n(m[0])} ${n(m[1])}`);g.s.setAttribute('stroke',far(k)?'#1b3065':TSH);g.o.setAttribute('fill',far(k)?'#1b3065':TSH);g.o.setAttribute('cx',n(q[0][0]));g.o.setAttribute('cy',n(q[0][1]));P[k].setAttribute('stroke-width',n(.08*H));continue}wh[k].setAttribute('d',P[k].getAttribute('d'));if(k!='to'){P[k].setAttribute('stroke-width',n((k[0]=='l'?.09:.08)*H));wh[k].setAttribute('stroke',k[0]=='l'?col(0):far(k)?'#d9d3c8':CIALO)/* buty granatowe */}}P.to.setAttribute('stroke-width',n(.12*H))}
  const og=this.og;if(og){const L=p=>'M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L'),B=(k,f,r)=>pr([mix(hip[0],neck[0],k)+f,mix(hip[1],neck[1],k)+r,mix(hip[2],neck[2],k)]),K=(i,v)=>og[i].setAttribute('d',v);
   for(const k of['lR','lL']){const q=Q[k];K(k,L([q[0],q[1],q[2].map((v,i)=>mix(v,q[1][i],.12))]));og[k].setAttribute('stroke',k==ord.filter(o=>o[1][0]=='l').sort((a,b)=>a[0]-b[0])[0][1]&&abs(Fx)>.35?'#8f6f45':'#b08a57')}
   K('wa',L([B(-.02,0,.012),B(.3,0,.012),B(.3,0,-.012),B(-.02,0,-.012)])+'Z');
   const fr=Fz>-.2,f=fr?.052:-.052;K('bi',L([B(.34,f,.04),B(.68,f,.034),B(.68,f,-.034),B(.34,f,-.04)])+'Z');og.bi.setAttribute('opacity',fr?1:0);
   K('st',fr?L([B(.66,f,.034),B(1.03,.012,.05)])+L([B(.66,f,-.034),B(1.03,.012,-.05)]):L([B(.34,f,.04),B(1.03,-.012,-.05)])+L([B(.34,f,-.04),B(1.03,-.012,.05)]));
   K('kp',fr&&Fz>.5?L([B(.58,f,.017),B(.44,f,.017),B(.44,f,-.017),B(.58,f,-.017)])+'Z':'')}
  if(key!==this.key){this.key=key;seq.forEach(k=>{this.g.append(P[k]);if(wh&&wh[k])this.g.append(wh[k]);if(og&&og[k])this.g.append(og[k])})}
  this.hR=Q.aR[2];this.hL=Q.aL[2];this.aQ=Q;this.hp=hp;this.fR=Q.lR[2];this.fL=Q.lL[2];this.g.style.opacity=this.op;this.hold&&this.hold(this)}
}
class Stage{
 constructor(box,cls=''){this.box=box;this.men=new Set;this.w8=[];this.t=0;this.fx=new Set;this.svg=el('svg',{class:'lud '+cls,width:1,height:1,'aria-hidden':'true'});box.append(this.svg);this.on=true;
  let last=performance.now();const f=now=>{if(!this.on)return;const dt=min(.05,max(0,(now-last)/1000));last=now;this.step(dt);requestAnimationFrame(f)};requestAnimationFrame(f)}
 step(dt){this.t+=dt;for(const f of [...this.fx])f(dt);for(const m of [...this.men])m.tick(dt);const d=this.w8.filter(w=>w[0]<=this.t);if(d.length){this.w8=this.w8.filter(w=>w[0]>this.t);d.forEach(w=>w[1]())}}
 wait(s){return new Promise(r=>this.w8.push([this.t+s,r]))}
 anim(s,f){return new Promise(r=>{let u=0;const g=dt=>{u=min(1,u+dt/s);f(u);if(u>=1){this.fx.delete(g);r()}};this.fx.add(g)})}
 out(){const b=this.box.getBoundingClientRect();return max(this.box.clientWidth,innerWidth-b.left)+40}
 man(o){return new Man(this,o)}
 el(n,a,p){return el(n,a,p||this.svg)}
 fade(nodes,s=.5){return this.anim(s,u=>nodes.forEach(n=>{n.op!==undefined&&n.g?n.op=1-u:n.style.opacity=1-u}))}
 end(){this.on=false;this.svg.remove()}
}
return {Stage,Man,stand,el,mix,cl,sm,rad,Z}})();
