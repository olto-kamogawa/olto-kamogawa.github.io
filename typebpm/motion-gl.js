// TYPE BPM 追加の動き（WebGL2）。拍の位置だけで絵が決まるので、プレビューも書き出しも同じ絵になる。
// 作り方: bpm-text/build/motionfx/make_gl.py（判定ボード anim2d から採用分だけを組み立てる）
window.TBFX=(()=>{
const LIST=[],MAP={};const add=(id,en,ja,x)=>{const e={id,en,ja,...x};LIST.push(e);MAP[id]=e};
const DOT=`in vec4 vc;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float d=1.-smoothstep(.55,1.,length(q));o=vec4(vc.rgb*vc.a*d,vc.a*d);}`;
const FO='in vec2 v;out vec4 o;';
add(201,'Rise Dust','のぼる粒子',{loop:8,bloom:.75,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);float n=h2(floor(v*uR.y*.5));float x=(v.x-uBox.x)/(uBox.z-uBox.x),y=(v.y-uBox.y)/(uBox.w-uBox.y);
  float a=smoothstep(0.,.5,uB-1.55-x*.3-n*.6),z=smoothstep(0.,.35,uB-4.9-y*.7-n*.6);float k=t.r*a*(1.-z);vec3 c=lc(lt(v).x);c=mix(c,vec3(1),.35*exp(-fr(uB)*5.)*step(3.,uB));o=vec4(c*k,k);}`},
 {kind:'pts',buf:'pts',vs:`out vec4 vc;void main(){vec2 h=a0.xy;float x=(h.x-uBox.x)/(uBox.z-uBox.x),y=(h.y-uBox.y)/(uBox.w-uBox.y);
  float t1=(uB+.45-a1.x*.8-x*.3-.6*vn(vec2(h.x*7.,a1.y*2.)))/1.8,e=eio(t1),t2=max(0.,(uB-4.8-y*.7-a1.y*.8)/2.0),z=t2*t2;
  vec2 s=vec2(mix(A*.5,h.x,.55)+(a1.z-.5)*.45,mix(.64,.90,a1.w*.55+a1.z*.45));vec2 p=mix(s,h,e);
  float w=sin(PI*cl(t1));p.x+=w*(.13*sin(p.y*8.+h.x*5.+a1.z*1.6)+.06*sin(p.y*19.+a1.w*6.));
  p.y-=z*(.20+a1.x*.26);p.x+=t2*.7*(.10*sin(p.y*8.+a1.z*4.)+.06*sin(p.y*19.+a1.w*6.)*t2);
  float al=cl(t1*5.)*cl(uB*4.)*(1.-smoothstep(.55,1.15,t2));al*=.55+.45*a1.z;float still=step(1.,t1)*(1.-step(.0001,t2));al*=1.-.75*still;
  gl_Position=clip(p);gl_PointSize=max(1.3,uR.y*uW*(.0035+.0045*a1.w*a1.w)*(1.+.8*(1.-e)+.6*cl(t2)));vc=vec4(mix(lc(a0.z),vec3(1),.35*a1.y),al);}`,fs:DOT}]});

add(231,'Rise Solo','のぼる粒子・1文字ずつ',{len:n=>Math.ceil((2*n+4)/4)*4,bloom:.6,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);float n=h2(floor(v*uR.y*.5)),y=(v.y-BY(l.x).x)/uH;float u=uB-l.x,w=uB-(uN+2.+l.x);float a=smoothstep(0.,.35,u-.62-(1.-y)*.0-n*.4),z=smoothstep(0.,.28,w-y*.45-n*.4);float k=t.r*a*(1.-z);vec3 c=mix(lc(l.x),vec3(1),.5*exp(-max(0.,u-1.)*4.)*step(1.,u));o=vec4(c*k,k);}`},
 {kind:'pts',buf:'pts',vs:`out vec4 vc;void main(){vec2 h=a0.xy;float gs=uW;float y=(h.y-BY(a0.z).x)/uH;vec4 b=LB(a0.z);float cx=(b.x+b.z)*.5;float t1=(uB-a0.z-a1.x*.30)/.95,e=eio(t1);float t2=max(0.,(uB-(uN+2.+a0.z)-y*.45-a1.y*.45)/1.35),z=t2*t2;
  vec2 s=vec2(cx+(a1.z-.5)*.10+(h.x-cx)*.6,BY(a0.z).y+mix(.09,.26,a1.w*a1.w*.6+a1.x*.4));vec2 p=mix(s,h,e);float w=sin(PI*cl(t1));p.x+=w*(.035*sin(p.y*16.+a0.z*2.+a1.z*2.)+.018*sin(p.y*37.+a1.w*6.));p.y-=z*(.16+a1.x*.20);p.x+=t2*(.045*sin(p.y*15.+a0.z+a1.z*2.)+.025*sin(p.y*33.+a1.w*6.)*t2);
  float al=smoothstep(0.,.35,t1)*(1.-smoothstep(.45,1.1,t2))*(.55+.45*a1.z);if(t1>=1.&&t2<=0.)al*=.2;gl_Position=clip(p);gl_PointSize=max(1.3,uR.y*gs*(.0030+.0040*a1.w*a1.w)*(1.+.6*(1.-e)));vc=vec4(mix(lc(a0.z),vec3(1),.35*a1.y),al);}`,fs:DOT}]});

add(204,'Dot Wave','粒の波',{loop:8,bloom:.5,pass:[
 {kind:'pts',buf:'grid',vs:`out vec4 vc;void main(){vec2 h=a0.xy,c=h-vec2(A*.5,.5);float r=length(c*vec2(.8,1.3));float s=0.;
  for(int i=0;i<3;i++){float a=fr(uB)+float(i);float d=r-a*.55;s+=exp(-d*d*180.)*exp(-a*.75);}
  float y=s*.11;vec2 p=h;p+=c*s*.10*uW;p.y-=y*uW;gl_Position=clip(p);gl_PointSize=max(1.5,uR.y*uW*(.0082+.0095*s));
  vec3 k=lc(a0.z);vc=vec4(mix(k*.95,mix(k,vec3(1),.75),cl(s*1.2)),1.);}`,fs:DOT}]});

add(248,'Dot Orbit','ほどける点描',{seq:1,len:n=>Math.ceil(n/4)*4,bloom:.10,pass:[
 {kind:'pts',buf:'grd',vs:`out vec4 vc;void main(){vec2 h=a0.xy;float u=uB-a0.z,f=cl(u);float am=smoothstep(.0,.62,f)*(1.-eio((f-.70)/.30));float an=TAU*(a1.x+f*(a1.y>.5?1.:-1.)*(.5+a1.z*.5));vec2 p=h+vec2(cos(an),sin(an))*am*uW*(.006+.024*a1.w);float u1=mod(u-1.+uL,uL);float s=exp(-u1*5.);gl_Position=clip(p);gl_PointSize=max(1.6,uR.y*uW*(.0112*(1.-.45*am*a1.z)+.0022*s));vc=vec4(mix(lc(a0.z),vec3(1),.55*s+.25*a1.y*am),1.-.35*am*a1.w);}`,fs:`in vec4 vc;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),w=fwidth(q.x);float k=smoothstep(1.,1.-min(1.6*w,.6),r)*vc.a;o=vec4(vc.rgb*k,k);}`}]});

add(208,'Ink Bloom','インクのにじみ',{loop:12,bloom:.3,pass:[
 {fs:FO+`void main(){float e=eio((uB+1.8)/6.8),z=eio((uB-9.)/2.9);float m=max(1.-e,z);float dir=z>0.?1.:0.;
  float a=TAU*uB/12.;vec2 q=v*3.2+vec2(cos(a),sin(a))*.35;vec2 w=vec2(fbm(q),fbm(q+31.7))-.47;w+=.55*(vec2(fbm(q*2.6+w*3.),fbm(q*2.6+w*3.+9.))-.47);
  vec2 p=v+w*m*.62;p.y+=m*.05*(dir*2.-1.);vec4 t=tl(p);float s=t.g+m*(.03-m*.075);float soft=.0012+m*.05;float d=smoothstep(-soft,soft,s);
  float fil=.55+.75*fbm(p*14.+w*5.);d*=mix(1.,fil,cl(m*2.2))*(1.-smoothstep(.72,1.,m))*cl(uB*1.5);vec3 c=lc(lt(p).x);c=mix(c,c*.55+vec3(.0,.05,.2),cl(m*1.4)*(1.-d));c+=.25*smoothstep(.5,1.,d)*m;d=cl(d);o=vec4(c*d,d);}`}]});

add(215,'Light Pen','光のペン',{seq:1,bloom:1.1,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);float u=uB-l.x;float a=smoothstep(.85,1.05,u)*(.20+.5*exp(-max(0.,u-1.)*3.)+.18*exp(-fr(uB)*4.)*step(1.,u));a*=1.-smoothstep(uL-1.,uL-.6,uB);float k=t.r*a;o=vec4(lc(l.x)*k,k*.7);}`},
 {buf:'seg',max:1,vs:`out vec2 q;out vec4 vc;flat out vec2 ln;void main(){vec2 c=corner();vec2 d=a0.zw-a0.xy;float L=length(d);vec2 n=d/max(L,1e-5);float w=.017;vec2 p=(c.x<0.?a0.xy:a0.zw)+n*c.x*w+vec2(-n.y,n.x)*c.y*w;
  q=vec2(c.x<0.?-w:L+w,c.y*w);ln=vec2(L,w);float hd=eio((uB-a1.z)/.95),tl0=eio((uB-uL+1.3-a1.x*.0)/1.1);float s=a1.x;float on=step(s,hd)*step(tl0,s+.0001)*step(.001,hd);float g=exp(-(hd-s)*14.)*step(hd,.999)+exp(-(s-tl0)*20.)*step(.001,tl0)*step(tl0,.999);
  gl_Position=on>.5?clip(p):vec4(9.,9.,9.,1.);vc=vec4(mix(lc(a1.z),vec3(1),cl(g)),.75+2.*g);}`,
  fs:`in vec2 q;in vec4 vc;flat in vec2 ln;out vec4 o;void main(){float x=q.x-clamp(q.x,0.,ln.x);float d=length(vec2(x,q.y));float c=smoothstep(.0026,.0012,d);float gl=exp(-d*d*42000.)*.16*vc.a*smoothstep(ln.y,ln.y*.6,d);vec3 k=mix(vc.rgb,vec3(1),.42)*c*1.0+vc.rgb*gl*2.4;o=vec4(k,max(k.r,max(k.g,k.b)));}`}]});

add(232,'Unravel','直線から文字',{seq:1,bloom:.18,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);float u=uB-l.x;float a=smoothstep(1.0,1.45,u)*(1.-smoothstep(uL-1.75,uL-1.45,uB));float k=fil(-t.g)*a;o=vec4(lc(l.x)*k,k);}`},
 {buf:'seg',vs:`out float q;out vec4 vc;vec2 P(vec2 h,float s,float id,float Ln){vec4 b=LB(id);float cy=LX(id).z,x0=id<.5||LX(id-1.).z!=cy?b.x:(LB(id-1.).z+b.x)*.5,x1=id>uN-1.5||LX(id+1.).z!=cy?b.z:(b.z+LB(id+1.).x)*.5;vec2 l=vec2(mix(x0,x1,s),cy);
   float u=uB-id;float e=eio((u*1.55-s*.55)/.95)*(1.-eio((uB-(uL-1.5)-s*.35-id*.05)/.8));return mix(l,h,e);}
  void main(){vec2 a=P(a0.xy,a1.x,a1.z,a1.w),b=P(a0.zw,a1.y,a1.z,a1.w);vec2 c=corner(),d=b-a;float L=max(length(d),1e-5);vec2 n=d/L;float w=.0021+px();vec2 p=(c.x<0.?a:b)+n*c.x*.0008+vec2(-n.y,n.x)*c.y*w;gl_Position=clip(p);q=c.y*w;vc=vec4(lc(a1.z),1.);}`,
  fs:`in float q;in vec4 vc;out vec4 o;void main(){float k=lne(q,.0019);o=vec4(vc.rgb*k,k);}`}]});

add(233,'Contour','等高線',{loop:8,bloom:.12,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);float d=-t.g;float st=.0125*uW;float x=(v.x-uBox.x)/(uBox.z-uBox.x);float T=uB-x*.35+1.;float f=floor(T)+eo(fr(T)*1.15);vec4 c=vec4(0);
  if(d>0.){float q=d/st-f;float k=(q-floor(q+.5))*st;float fall=exp(-d/(.034*uW));float w=mix(.0004,.0013*uW,fall);float i=floor(d/st);float pulse=exp(-pow((d/st-fr(T)*6.)*.8,2.));c=over(c,mix(lc(lt(v).x),vec3(1),.5*pulse),lne(k,w)*cl(fall*(1.0+1.1*pulse))*smoothstep(.0,.004,d));}
  c=over(c,lc(lt(v).x),fil(d));o=c;}`}]});

add(236,'Blueprint','設計図',{seq:1,bloom:.08,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);vec4 c=vec4(0);float out0=1.-smoothstep(uL-1.1,uL-.35,uB);
  for(float j=-1.;j<2.;j++){float id=l.x+j;if(id<0.||id>=uN)continue;vec4 b=LB(id);float u=uB-id;if(u<0.)continue;float e=eo(u/.55),z=eio((uB-uL+1.5-id*.06)/.7);float dim=mix(.95,.30,smoothstep(.9,1.6,u))*(1.-z);vec2 m=(b.xy+b.zw)*.5,h=(b.zw-b.xy)*.5;vec2 d=v-m;float ex=.030*uW;
   float hx=(h.x+ex)*e,hy=(h.y+ex)*eo((u-.12)/.55);float k=0.;k=max(k,lne(abs(d.y)-h.y,.0005)*step(abs(d.x),hx));k=max(k,lne(abs(d.x)-h.x,.0005)*step(abs(d.y),hy)*step(.12,u));
   float ds=step(.5,fr(d.y*70.));k=max(k,lne(d.x,.0004)*step(abs(d.y),hy)*ds*step(.12,u)*.7);k=max(k,lne(d.y,.0004)*step(abs(d.x),hx)*step(.5,fr(d.x*70.))*.7);
   vec2 q=abs(d)-h;float r=length(q);float s=eb((u-.25)/.4);float cr=lne(r-.0068*uW*s,.0006)*step(.25,u);k=max(k,cr);vec3 g=mix(lc(id),vec3(.5,.56,.68),.35);c=over(c,g,k*dim);
   float tk=lne(fr(d.x*50.)/50.-.01,.0004)*step(abs(d.x),hx)*step(abs(d.y-h.y-.011),.004);c=over(c,g,tk*dim*.8);}
  float u=uB-l.x;vec4 b=LB(l.x);float y=(b.w-v.y)/(b.w-b.y);float f=eio((u-.95)/.5);float a=fil(-t.g)*step(y,f*1.02)*step(.001,f)*out0;c=over(c,lc(l.x),a);float edge=lne(y-f,.004)*step(.01,f)*step(f,.99)*fil(-t.g);c=over(c,vec3(1),edge);o=c;}`},
 {buf:'seg',vs:`out float q;out vec4 vc;void main(){vec2 c=corner(),d=a0.zw-a0.xy;float L=max(length(d),1e-5);vec2 n=d/L;float w=.0014+px();vec2 p=(c.x<0.?a0.xy:a0.zw)+n*c.x*.0005+vec2(-n.y,n.x)*c.y*w;float hd=eio((uB-a1.z-.25)/.75),z=eio((uB-uL+1.2)/.8);float on=step(a1.x,hd)*step(z,a1.x+.001)*step(.001,hd);gl_Position=on>.5?clip(p):vec4(9.,9.,9.,1.);q=c.y*w;vc=vec4(mix(lc(a1.z),vec3(1),.5),1.);}`,fs:`in float q;in vec4 vc;out vec4 o;void main(){float k=lne(q,.0012);o=vec4(vc.rgb*k,k);}`}]});

add(238,'Runner','輪郭を走る光',{loop:8,bloom:.7,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);float e=exp(-fr(uB-l.x*.05)*3.2);float k=fil(-t.g)*(.20+.30*e);o=vec4(lc(l.x)*k,k);}`},
 {buf:'seg',vs:`out float q;out vec4 vc;void main(){vec2 c=corner(),d=a0.zw-a0.xy;float L=max(length(d),1e-5);vec2 n=d/L;float ph=(floor(uB)+eio(fr(uB)*.9+.05))/4.+a1.z*.13;float a=fr(ph-a1.x);a=min(a,fr(ph-a1.x+.5));float br=exp(-a*11.);float w=uW*(.0011+.0021*br)+px();vec2 p=(c.x<0.?a0.xy:a0.zw)+n*c.x*.0006+vec2(-n.y,n.x)*c.y*w;gl_Position=clip(p);q=c.y*w;vc=vec4(mix(lc(a1.z),vec3(1),br*br*.9),.26+1.1*br);}`,
  fs:`in float q;in vec4 vc;out vec4 o;void main(){float w=uW*.0008+uW*.0021*cl((vc.a-.26)/1.1);float k=lne(q,w)*vc.a;o=vec4(vc.rgb*k,min(k,1.));}`}]});

add(217,'Constella','星座',{loop:8,bloom:.8,pass:[
 {buf:'edge',add:1,vs:`out vec2 q;out vec4 vc;vec2 w(vec2 h,float r){float e=eio((uB-.3-r*1.6)/1.7)*(1.-eio((uB-5.3-r*1.)/1.7));vec2 s=vec2(fract(r*91.7)*A*1.1-.09,fract(r*37.3)*1.1-.05);s=mix(s,h,.35);float a=TAU*uB/8.+r*30.;return mix(s+vec2(cos(a),sin(a))*.03,h,e);}
  void main(){vec2 c=corner();vec2 a=w(a0.xy,a1.x),b=w(a0.zw,a1.y),d=b-a;float L=length(d);vec2 n=d/max(L,1e-5);vec2 p=(c.x<0.?a:b)+vec2(-n.y,n.x)*c.y*.0032;q=c;float x=(a0.x/A);float pu=exp(-pow((x-fr(uB)*1.3+.15)*7.,2.));
  float al=smoothstep(.17,.05,L)*(.42+.9*pu);gl_Position=clip(p);vc=vec4(lc(a1.z),al);}`,fs:`in vec2 q;in vec4 vc;out vec4 o;void main(){float d=smoothstep(1.,.25,abs(q.y));o=vec4(vc.rgb*vc.a*d,vc.a*d);}`},
 {kind:'pts',buf:'node',vs:`out vec4 vc;vec2 w(vec2 h,float r){float e=eio((uB-.3-r*1.6)/1.7)*(1.-eio((uB-5.3-r*1.)/1.7));vec2 s=vec2(fract(r*91.7)*A*1.1-.09,fract(r*37.3)*1.1-.05);s=mix(s,h,.35);float a=TAU*uB/8.+r*30.;return mix(s+vec2(cos(a),sin(a))*.03,h,e);}
  void main(){vec2 p=w(a0.xy,a0.w);float pu=exp(-pow((a0.x/A-fr(uB)*1.3+.15)*7.,2.));gl_Position=clip(p);gl_PointSize=uR.y*mix(.5,1.,uW)*(.009+.011*fract(a0.w*17.)*fract(a0.w*17.)+.007*pu);vc=vec4(mix(lc(a0.z),vec3(1),.5),1.);}`,
  fs:`in vec4 vc;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);float d=smoothstep(.42,.25,r)+.45*exp(-r*r*5.)*smoothstep(1.,.7,r);d=cl(d);o=vec4(vc.rgb*d,d);}`}]});

add(237,'Focus Ring','ピントの輪',{seq:1,bloom:.12,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);vec4 c=vec4(0);vec4 b0=LB(l.x);float u=uB-l.x;vec2 m0=(b0.xy+b0.zw)*.5;float R0=length(b0.zw-b0.xy)*.5;float r=length(v-m0);float z=eio((uB-uL+1.1-l.x*.03)/.7);float rv=eo(u/.75)*(1.-z)*(R0+.01);float a=fil(-t.g)*fil(r-rv)*step(0.,u);c=over(c,lc(l.x),a);
  for(float j=0.;j<2.;j++){float id=floor(uB)-j;if(id<0.||id>=uN)continue;vec4 b=LB(id);float w=uB-id;vec2 d=v-(b.xy+b.zw)*.5;float R=length(b.zw-b.xy)*.5+.012;float q=length(d),an=atan(d.y,d.x);float e=eo(w/.75);float fo=1.-smoothstep(.95,1.55,w);
   float r1=mix(R*.15,R,e);float g1=lne(q-r1,.0009)*smoothstep(.0,.25,w);float a2=an+w*2.4+e*2.;float r2=mix(R*1.45,R*1.10,eo(w/.9));float arc=step(fr(a2/TAU*3.),.62*eo(w/.5));float g2=lne(q-r2,.0006)*arc;
   float a3=fr((an-w*1.3)/TAU*48.);float g3=step(abs(q-R*1.20),.0045*eo(w/.6))*lne((a3-.5)/48.*TAU*q,.00055);vec2 dt=vec2(cos(-w*5.),sin(-w*5.))*r2;float g4=fil(length(d-dt)-.0042);vec3 k=mix(vec3(1),acc(id),.6);c=over(c,k,max(max(g1,g2),max(g3*.6,g4))*fo);}
  o=c;}`}]});

add(242,'Shape Shift','図形から文字',{seq:1,bloom:.03,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);vec4 b=LB(l.x);vec2 m=(b.xy+b.zw)*.5;float u=uB-l.x;float z=eio((uB-uL+1.3-l.x*.05)/.75);float R=min(l.z,uH)*.40;float g0=eb(u/.42)*step(0.,u),e=eio((u-.40)/.55)*(1.-z);float idle=.0055+.0025*sin(TAU*uB+l.x)*step(u,0.);float gr=mix(g0,.0,eio((z-.55)/.45));float r=max(idle*(1.-0.),R*gr);
  vec2 d=v-m;d.y+=.018*sin(PI*cl(u/.42))*step(0.,u);float ty=mod(l.x,3.);d=rot((1.-e)*1.2*cl(u)+e*.0)*d;float s;if(ty<.5)s=length(d)-r;else if(ty<1.5){vec2 q=abs(d)-r*.80;s=length(max(q,0.))+min(max(q.x,q.y),0.)-r*.06;}else{vec2 q=d;q.y=-q.y+r*.18;q.x=abs(q.x)-r;q.y=q.y+r*.577;if(q.x+1.732*q.y>0.)q=vec2(q.x-1.732*q.y,-1.732*q.x-q.y)*.5;q.x-=clamp(q.x,-2.*r,0.);s=-length(q)*sign(q.y)-r*.05;}
  float D=mix(s,-t.g,e);if(e>.995)D=-t.g;float a=fil(D);if(abs(v.x-l.y)>l.z*.5)a=0.;o=vec4(lc(l.x)*a,a);}`}]});

add(246,'Hop Dot','はねる玉',{seq:1,tail:1,bloom:.03,pass:[
 {fs:FO+`vec3 BC(float b){float k=floor(b),a=min(k,uN-1.),n=k>=uL-1.?0.:min(k+1.,uN-1.);return mix(mix(lc(a),lc(n),smoothstep(.2,.8,b-k)),vec3(1),.42);}
  vec2 B(float b){float k=floor(b),f=b-k;float a=min(k,uN-1.),n=k>=uL-1.?0.:min(k+1.,uN-1.);vec4 p=LB(a),q=LB(n);vec2 s=vec2((p.x+p.z)*.5,p.y),e=vec2((q.x+q.z)*.5,q.y);float H=n==0.&&a>0.?.20:(a==n?.05:.095);return mix(s,e,f)-vec2(0.,.0175*mix(.6,1.,uW)+4.*f*(1.-f)*H);}
  void main(){vec3 l=lt(v);vec4 b=LB(l.x);float u=uB-l.x;if(l.x<.5&&u>uL-.5)u-=uL;float sq=u>=0.?exp(-u*4.2)*cos(u*13.):0.;vec2 p=v;float sy=1.-.20*sq,sx=1.+.07*sq;p.y=b.w+(p.y-b.w)/sy;p.x=l.y+(p.x-l.y)/sx;vec4 t=tl(p);vec3 hi=mix(lc(l.x),vec3(1),.62),bc=BC(uB);float on=u>=0.?exp(-max(0.,u-.25)*.95):0.;vec4 c=over(vec4(0),mix(lc(l.x),hi,on),lt(p).x==l.x?fil(-t.g):0.);
  for(int i=5;i>=1;i--){float bb=uB-float(i)*.055;vec2 q=B(mod(bb+uL,uL));c=over(c,bc,fil(length(v-q)-.0145*mix(.6,1.,uW)*(1.-float(i)*.15))*.16);}
  float bs=mix(.6,1.,uW);vec2 q=B(uB);float f=fr(uB);vec2 d=v-q;float st=exp(-f*9.)*.30;d/=vec2(1.+st,1.-st);c=over(c,bc,fil(length(d)-.0165*bs));float rg=exp(-f*3.);float k0=min(floor(uB),uN-1.);vec4 kb=LB(k0);vec2 g=vec2((kb.x+kb.z)*.5,kb.y-.004);vec2 dd=v-g;float R=.022+.035*eo(f*1.4);float arc=lne(length(dd*vec2(1.,2.6))-R,.0012)*step(dd.y,.0)*(1.-cl(f*2.));c=over(c,bc,arc);o=c;}`}]});

add(247,'Stack Shift','重なりのひらき',{loop:8,bloom:.05,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);float x=(l.y-uBox.x)/(uBox.z-uBox.x);float T=uB-x*.30+8.;float q=mod(floor(T),2.),f=fr(T);float e=q<.5?eb(f*1.25):1.-eio(f*1.45);float st=min(uH*.36,.078)/uLY.z;vec4 c=vec4(0);for(int i=4;i>=1;i--){float k=float(i);float lag=q<.5?eb((f-k*.035)*1.25):1.-eio((f-(4.-k)*.035)*1.45);float dy=k*st*lag;float al=(1.-k/4.8)*smoothstep(.0,.12,lag);for(int s=0;s<2;s++){float g=tl(v+vec2(0.,s==0?dy:-dy)).g;c*=1.-.0*fil(-g);c=over(c,mix(lc(l.x),acc(l.x),k/4.5),lne(-g,.0008)*al);}}
  c*=1.-fil(-t.g-.004);c=over(c,lc(l.x),fil(-t.g));o=c;}`}]});

add(249,'Burst','はじける線',{seq:1,bloom:.08,pass:[
 {fs:FO+`void main(){vec3 l=lt(v);float u=uB-l.x;vec4 b=LB(l.x);vec2 m=(b.xy+b.zw)*.5;float z=eio((uB-uL+1.-l.x*.05)/.5);float s=max(eb(u/.42)*step(0.,u)*(1.-z),.0);vec4 c=vec4(0);
  for(float j=0.;j<2.;j++){float id=floor(uB)-j;if(id<0.||id>=uN)continue;vec4 k=LB(id);vec2 h=(k.zw-k.xy)*.5;float w=uB-id;vec2 d=v-(k.xy+k.zw)*.5;float R=length(h);float n=20.;float a=atan(d.y,d.x)/TAU*n+h1(id)*.9;float i=floor(a+.5);float da=(a-i)/n*TAU;float r=length(d);float odd=mod(i+40.,2.);
   float a1_=eo((w-.05)/.55),a2_=eo((w-.22)/.70);float r0=R*(.92+.05*odd)+.006+.052*a2_,r1=R*(.92+.05*odd)+.006+.058*a1_*(odd>.5?1.:.72)+.004;float perp=abs(sin(da))*r;float K=0.;if(odd>.5){K=fil(max(perp-.0013*(1.-a2_*.6),max(r0-r,r-r1)))*step(.05,w);}else{float rd=R*.98+.012+.045*a1_;K=fil(length(vec2(perp,r-rd))-.0036*(1.-a2_))*step(.05,w);}
   c=over(c,mod(i+40.,4.)<2.?acc(id):mix(acc(id),vec3(1),.55),K*(1.-smoothstep(.75,1.05,w)));}
  if(s>.01){vec2 p=m+(v-m)/s;float a=lt(p).x==l.x&&abs(p.x-l.y)<l.z*.5?cl(.5+tl(p).g*s/px()):0.;c=over(c,lc(l.x),a);}o=c;}`}]});

add(250,'Slot Roll','文字送りロール',{seq:1,tail:3,bloom:.05,pass:[
 {fs:FO+`float gly(float i,vec2 d){vec4 b=LB(i);float m=(b.x+b.z)*.5,h=(b.z-b.x)*.5+.002;if(abs(d.x)>h)return -1.;return tl(vec2(m+d.x,LX(i).z+d.y)).g;}
  float pos(float u){if(u<-.5)return 6.*(u+.5)-1.;if(u<0.)return -1.+eo((u+.5)/.5);return .075*sin(u*15.)*exp(-u*6.5);}
  void main(){vec3 l=lt(v);vec4 b=LB(l.x);float cy=LX(l.x).z;vec2 m=vec2((b.x+b.z)*.5,cy);float ph=(uH+.03)*1.12;float u=uB-l.x-1.;float zz=ei((uB-uL+.9-l.x*.05)/.6);float s=pos(u)+zz*1.6;float sp=u<-.5?6.:(u<0.?6.*pow(-u/.5,2.):0.);sp+=zz*4.;float a=0.;for(int i=0;i<7;i++){float ss=s-sp*.018*(float(i)/6.);float y=(v.y-cy)/ph+ss;float k=floor(y+.5);float id=k<.5&&k>-.5?l.x:mod(l.x*3.+abs(k)*2.+1.,uN);if(k>.5)id=-1.;if(id>=0.)a+=cl(.5+gly(id,vec2(v.x-m.x,(y-k)*ph))/px())*(abs(k)<.5?1.:1.-smoothstep(-.35,-.05,u)*(1.-step(.001,zz)));}a/=7.;
  float w=abs(v.y-cy)/ph;float win=1.-smoothstep(.45,uLY.z>1.?.60:.88,w);float st=smoothstep(-.25,.1,u);float in0=smoothstep(0.,.35,uB);vec3 c=mix(lc(l.x)*.62,lc(l.x),st);c=mix(c,acc(l.x),exp(-max(u,0.)*3.)*step(0.,u)*.9);a*=win*in0*(1.-smoothstep(.04,.34,zz));vec4 r=vec4(c*a,a);
  float xw=(b.z-b.x)*.5*eo(uB/.6)*(1.-zz);float hl=lne(w*ph-ph*.56,.0006)*step(abs(v.x-m.x),xw);r=over(r,mix(lc(l.x),vec3(.6),.4),hl*mix(.7,.22,st)*in0);o=r;}`}]});

add(221,'Split Flap','パタパタ表示板',{seq:1,tail:3,bloom:.05,pass:[
 {fs:FO+`
  float gly(float i,vec2 d){if(i<0.)return 0.;vec4 q=LX(i);if(abs(d.x)>q.y*.5)return 0.;return tl(vec2(q.x+d.x,q.z+d.y)).r;}
  void main(){vec3 l=lt(v);float hw=l.z*.5-.004,hh=(uH+.03)*.5+.035*uW;if(uLY.z>1.)hh=min(hh,(LX(uN-1.).z-LX(0.).z)/(uLY.z-1.)*.5-.005);vec2 d=vec2(v.x-l.y,v.y-LX(l.x).z);vec2 q=abs(d)-vec2(hw,hh)+.014;float bx=length(max(q,0.))+min(max(q.x,q.y),0.)-.014;float a=smoothstep(px(),-px(),bx);if(a<=0.){o=vec4(0);return;}
   float u=(uB-l.x*1.)*1.05;float F=8.;float s=clamp(u*F,0.,F);float ou=(uB-(uL-1.))*F;float st=floor(s),f=fr(s);float cur=st,nx=st+1.;float g0,g1;
   #define GID(k) ((k)<=0.?-1.:(k)>=F?l.x:mod(l.x*3.+(k)*2.+1.,uN))
   g0=GID(cur);g1=GID(nx);if(s>=F){g0=l.x;g1=l.x;f=0.;}if(ou>0.){float so=clamp(ou-l.x*.5,0.,1.);g0=l.x;g1=-1.;f=min(so,.9999);if(so>=1.){g0=-1.;f=0.;}}
   bool up=d.y<0.;float ch,shd=1.;if(up){float c=cos(f*PI);float yy=d.y/max(c,.02);if(f<.5&&abs(yy)<hh){ch=gly(g0,vec2(d.x,yy));shd=1.-.55*f*2.;}else{ch=gly(g1,d);shd=.6+.4*cl((f-.0)*2.);}}
   else{float c=-cos(f*PI);float yy=d.y/max(c,.02);if(f>.5&&abs(yy)<hh){ch=gly(g1,vec2(d.x,yy));shd=1.15-.25*(f-.5)*2.;}else{ch=gly(g0,d);shd=1.-.45*cl(f*1.4);}}
   vec3 pn=mix(vec3(.17,.19,.25),vec3(.115,.13,.17),cl(d.y/hh*.5+.5));if(!up)pn*=1.12;vec3 c=mix(pn,lc(l.x),ch)*shd;float gap=smoothstep(.0035,.0015,abs(d.y));c*=1.-.85*gap;float pin=step(abs(abs(d.x)-hw+.004),.006)*step(abs(d.y),.014);c=mix(c,vec3(.35,.38,.46),pin);o=vec4(min(c,1.)*a,a);}`}]});

add(206,'Spark Weld','溶接の火花',{seq:1,bloom:.95,pass:[
 {fs:FO+`void main(){vec4 t=tx(v);vec3 l=lt(v);float u=uB-l.x,y=(v.y-BY(l.x).x)/uH,f=y-u*1.35+.0;float on=smoothstep(.02,-.02,f);float age=max(0.,u-y/1.35);
  float heat=exp(-age*1.3),end=1.-smoothstep(uL-.9,uL-.15,uB);vec3 c=mix(lc(l.x)*.9,mix(vec3(1.,.42,.08),vec3(1.,.95,.8),heat),smoothstep(0.,.5,heat));
  float k=t.r*on*end;float edge=exp(-f*f*900.)*t.r*step(0.,u)*step(u,.95);o=vec4(c*k+vec3(1.,.9,.7)*edge,max(k,edge));}`},
 {buf:'spark',add:1,vs:`out vec2 q;out vec4 vc;void main(){float tb=a1.x*.78,t=(uB-a0.z-tb)/(.35+a1.y*.75);vec2 c=corner();q=c;
  vec2 o0=vec2(a0.x+(a1.z-.5)*a0.y*.85,BY(a0.z).x+uH*min(1.,tb*1.35));float an=-PI*.5+(a0.w-.5)*3.6;float sp=.35+a1.w*a1.w*1.1;vec2 V=vec2(cos(an),sin(an))*sp;
  float T=t*(.35+a1.y*.75)*.55;vec2 p=o0+V*T+vec2(0.,1.5)*T*T;vec2 d=V+vec2(0.,3.)*T;vec2 n=normalize(d);float len=.004+length(d)*.018;
  p+=n*c.x*len+vec2(-n.y,n.x)*c.y*.0017;float on=step(0.,t)*step(t,1.);gl_Position=on>.5?clip(p):vec4(9.,9.,9.,1.);vc=vec4(mix(vec3(1.,.95,.75),vec3(1.,.35,.05),cl(t*1.2)),(1.-t));}`,
  fs:`in vec2 q;in vec4 vc;out vec4 o;void main(){float d=(1.-abs(q.y))*(.35+.65*(q.x*.5+.5))*(1.-smoothstep(.7,1.,abs(q.x)));o=vec4(vc.rgb*vc.a*d,vc.a*d*.6);}`}]});

add(216,'Thunder','稲妻',{seq:1,tail:1,bloom:1.,pass:[
 {fs:FO+`float bolt(vec2 p,float cx,float s,float y1){float w=(vn(vec2(p.y*7.,s))-.5)*.20+(vn(vec2(p.y*22.,s+7.))-.5)*.07+(vn(vec2(p.y*70.,s+3.))-.5)*.018;w*=smoothstep(0.,.18,y1-p.y);return abs(p.x-cx-w);}
  void main(){vec4 t=tx(v);vec3 l=lt(v);float k=floor(uB),f=fr(uB);vec3 c=vec3(0);float u=uB-l.x;float al=0.;
   float lit=u<0.?0.:exp(-u*1.6);float flick=u>=0.&&u<.5?step(.35,h1(floor(uB*18.)+l.x)):1.;vec3 b=lc(l.x);float out0=1.-smoothstep(uL-.9,uL-.1,uB);
   float base=(u<0.?.10:.62)*mix(.10/.62,1.,u<0.?1.:out0);vec3 body=mix(b*base,vec3(1),lit*flick);o=vec4(body*t.r,t.r*max(base,lit));
   if(k<uN){float cx=LX(k).x,w=LX(k).y;
    float s=floor(uB*14.)+k*31.;float e=exp(-f*5.)*step(.25,h1(s+.3)+step(f,.12));float y1=BY(k).x+.015;float g=0.;
    if(v.y<y1){float d=bolt(v,cx,s,y1);g=smoothstep(.0045,.0008,d)*1.2+exp(-d*55.)*.42;
     for(int j=0;j<3;j++){float fj=float(j),y0=uV.y+.05+.09*fj+.05*h1(s+fj);float side=h1(s+fj*5.)>.5?1.:-1.;float yy=v.y-y0;if(yy>0.&&yy<.17){float bx=(vn(vec2(y0*7.,s))-.5)*.20;float d2=abs(v.x-cx-bx-side*yy*.9-(vn(vec2(v.y*40.,s+fj))-.5)*.05);g+=(smoothstep(.003,.0006,d2)*.7+exp(-d2*90.)*.18)*(1.-yy/.17);}}}
    float hit=length((v-vec2(cx,y1))*vec2(1.,1.3));g+=exp(-hit*22.)*.8;vec3 lc0=mix(lc(k),vec3(1),.55)*g*e;o.rgb+=lc0;o.a=max(o.a,cl(max(lc0.r,lc0.b)));float rim=smoothstep(.02,.0,abs(t.g))*(1.-t.r)*step(0.,u)*exp(-u*5.);o.rgb+=b*rim;o.a=max(o.a,rim);}
  }`}]});

add(222,'Tunnel','文字トンネル',{loop:8,bloom:.3,pass:[
 {buf:'ring',vs:`out vec2 p0;flat out vec3 k;void main(){vec2 c=corner();float st=floor(uB)+eio(fr(uB)*1.55);float w=a0.x-7.+fr(st);float s=w<=0.?pow(.71,-w):1.+.10*eo(w);
   vec2 m=(uBox.xy+uBox.zw)*.5,h=(uBox.zw-uBox.xy)*.5+.02;float up=min(uBox.y-uV.y-.13,.30);vec2 vp=vec2(m.x+.16*sin(TAU*uB/8.),uBox.y-up);
   p0=m+c*h;vec2 q=m+c*h*s;q+=(vp-m)*(1.-s)*step(w,0.)*1.12;gl_Position=clip(q);k=vec3(w,s,mod(a0.x-floor(st),8.));}`,
  fs:`in vec2 p0;flat in vec3 k;out vec4 o;void main(){if(k.x>=1.){o=vec4(0);return;}vec4 t=tx(p0);float w=k.x,s=k.y;float d=-t.g*s;float a,f;vec3 c=lc(lt(p0).x);
   if(w>0.){a=lne(d,.0012)*(1.-smoothstep(0.,.85,w))*.8;o=vec4(c*a,a);return;}
   f=fil(d)*smoothstep(-.55,-.02,w);float l=lne(d,mix(.0007,.0014,s))*smoothstep(-5.6,-3.4,w)*mix(.45,1.,s);a=max(f,l);o=vec4(mix(c,vec3(1),.35*l*(1.-f))*a,a);}`},
 {fs:FO+`void main(){vec4 t=tx(v);float a=fil(-t.g);vec3 c=lc(lt(v).x);c=mix(c,vec3(1),.45*exp(-max(fr(uB)-.6,0.)*9.)*step(.6,fr(uB)));o=vec4(c*a,a);}`}]});

add(230,'Code Rain','文字の雨',{loop:8,bloom:.5,pass:[
 {fs:FO+`void main(){vec2 cs=vec2(.0185,.0238)*mix(.62,1.,uW);vec2 og=vec2((uBox.x+uBox.z)*.5,(uBox.y+uBox.w)*.5);vec2 g0=(v-og)/cs,c=floor(g0),q=g0-c;vec2 cc=og+(c+.5)*cs;
  float r1=h1(c.x+31.),r2=h1(c.x*1.7+5.),r3=h1(c.x*2.3+11.);float sd=smoothstep(uBox.x-.035,uBox.x+.01,cc.x)*smoothstep(uBox.z+.035,uBox.z-.01,cc.x);
  float top=uBox.y-min(.045+.13*r1,uBox.y-uV.y-.10),bot=uBox.w+min(.035+.13*r2,uV.w-uBox.w-.10);float y=(cc.y-top)/(bot-top);if(sd<=0.||y<0.||y>1.){o=vec4(0);return;}
  float env=smoothstep(0.,.16,y)*smoothstep(1.,.72,y)*sd;float sp=1.+floor(r3*2.);float hd=fr(uB*sp/4.+r2)*1.75;float d=hd-y;float tr=d>0.?exp(-d*3.6):0.;float hg=d>0.&&d<cs.y/(bot-top)*1.05?1.:0.;tr*=1.-smoothstep(1.25,1.7,hd);
  float ch=floor(h2(c+90.+floor(uB*4.+h2(c+90.)*4.)*vec2(3.,7.))*64.);vec2 gu=(vec2(mod(ch,8.),floor(ch/8.))+.12+q*.76)/8.;float gl=texture(uG,gu).a;
  float yy=(cc.y-uBox.y)/(uBox.w-uBox.y);float on=smoothstep(0.,.5,uB-.4-h1(c.x+5.)*1.8-yy*.8)*(1.-smoothstep(0.,.5,uB-5.8-h1(c.x+9.)*1.0-yy*.6));
  vec4 t=tx(v);float k=fil(-t.g);vec3 b=lc(lt(v).x);float pu=.80+.35*exp(-fr(uB)*4.);
  float a=gl*(tr*1.05+hg*.7)*env*(1.-k*on);vec3 rc=mix(b,vec3(1),.65*hg);vec4 R=vec4(rc*a,cl(a));float sa=k*on;vec3 sc=mix(b*.72,mix(b,vec3(1),.5),gl)*pu;o=over(R,min(sc,1.),sa);}`}]});

const A=16/9,PI=Math.PI;
function mk(){
const cv=document.createElement('canvas');
const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl)return null;
cv.addEventListener('webglcontextlost',ev=>{ev.preventDefault();FX=null;setTimeout(()=>{try{FX=mk()}catch(e){}},800)});
gl.getExtension('OES_texture_float_linear');
const HDR=!!gl.getExtension('EXT_color_buffer_float'),FMT=HDR?gl.RGBA16F:gl.RGBA8;

const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
const float A=1.7777778,PI=3.14159265,TAU=6.2831853;
uniform sampler2D uT,uC,uG;uniform float uB,uL,uN,uH;uniform vec2 uR;uniform vec4 uBox,uV;uniform vec3 uLY;uniform vec3 uPal[6];uniform int uPn;uniform float uGr,uW;uniform sampler2D uD,uX;
float fr(float x){return x-floor(x);}
float cl(float x){return clamp(x,0.,1.);}
float eo(float x){x=1.-cl(x);return 1.-x*x*x;}
float ei(float x){x=cl(x);return x*x*x;}
float eio(float x){x=cl(x);return x*x*x*(x*(x*6.-15.)+10.);}
float eb(float x){x=cl(x)-1.;return 1.+2.7*x*x*x+1.7*x*x;}
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vnp(vec2 p,float per){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);float y0=mod(i.y,per),y1=mod(i.y+1.,per);
 return mix(mix(h2(vec2(i.x,y0)),h2(vec2(i.x+1.,y0)),f.x),mix(h2(vec2(i.x,y1)),h2(vec2(i.x+1.,y1)),f.x),f.y);}
float vn(vec2 p){return vnp(p,4096.);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float fbmp(vec2 p,float per){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vnp(p,per);p.x+=13.7;p*=2.;per*=2.;a*=.5;}return s;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec4 tx(vec2 p){return texture(uT,vec2(p.x/A,p.y));}
vec4 tl(vec2 p){return textureLod(uT,vec2(p.x/A,p.y),0.);}
vec3 lt(vec2 p){ivec2 z=textureSize(uC,0);int r=p.y<uLY.x?0:p.y<uLY.y?1:2;return texelFetch(uC,ivec2(int(clamp(p.x/A,0.,.9995)*float(z.x)),r),0).xyz;}
vec4 LX(float i){return texelFetch(uX,ivec2(clamp(int(i+.5),0,127),1),0);} // 文字iの 中心x, 幅, 行の中心y, 色の番号
vec2 BY(float i){float c=LX(i).z;return vec2(c-uH*.5,c+uH*.5);}            // 文字iがある行の上端と下端
vec3 pc(float i){int k=int(i+.5)%uPn;return uPal[k];}
vec3 lc(float i){return pc(LX(i).w);}
vec3 acc(float i){return uPn>1?pc(LX(i).w+1.):mix(pc(0.),vec3(1),.45);} // そえる色
float px(){return 1./uR.y;}
float fil(float d){return cl(.5-d/px());}               // 塗り（d<0が内側）
float lne(float d,float w){return cl(.5+(max(w,.42*px())-abs(d))/px());} // 線（wは半分の太さ）
vec4 LB(float i){return texelFetch(uX,ivec2(int(i+.5),0),0);} // 文字iの外枠 x0,y0,x1,y1
vec4 over(vec4 a,vec3 c,float k){k=cl(k);return vec4(a.rgb*(1.-k)+c*k,a.a*(1.-k)+k);}
float seg2(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;float h=cl(dot(q,d)/max(dot(d,d),1e-9));return length(q-d*h);}
`;
const VHEAD=HEAD+`layout(location=0) in vec4 a0;layout(location=1) in vec4 a1;
vec4 clip(vec2 p){vec2 q=(p-uV.xy)/(uV.zw-uV.xy);return vec4(q.x*2.-1.,1.-2.*q.y,0.,1.);}
vec2 corner(){int i=gl_VertexID%6;return vec2(i==1||i==2||i==4?1.:-1.,i==2||i==4||i==5?1.:-1.);}
`;
const FSV=`#version 300 es
uniform vec4 uV;out vec2 v;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=mix(uV.xy,uV.zw,vec2(q.x*.5+.5,.5-q.y*.5));gl_Position=vec4(q,0,1);}`;
const PSV=`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=q*.5+.5;gl_Position=vec4(q,0,1);}`;

function sh(t,s,nm){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
const progs={};
function prog(key,vs,fs){
  if(progs[key])return progs[key];
  const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,vs),b=sh(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(key+': '+gl.getShaderInfoLog(a)+gl.getShaderInfoLog(b)+gl.getProgramInfoLog(p));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const s=gl.getActiveUniform(p,i).name;u[s.replace('[0]','')]=gl.getUniformLocation(p,s)}
  return progs[key]={p,u};
}


// ---------- 本体の文字の並び → テクスチャと点・線のデータ（同じ文字なら使い回す） ----------
function mkTex(iw,ih,ifmt,fmt,type,data,filt){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  if(data instanceof HTMLCanvasElement)gl.texImage2D(gl.TEXTURE_2D,0,ifmt,fmt,type,data);else gl.texImage2D(gl.TEXTURE_2D,0,ifmt,iw,ih,0,fmt,type,data);
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,filt);
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);return t}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function edt(f,W,H){ // 二乗距離変換
  const n=Math.max(W,H),d=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1),g=new Float32Array(n);
  const pass=(o,st,len)=>{for(let i=0;i<len;i++)g[i]=f[o+i*st];let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;
    for(let q=1;q<len;q++){let s;do{const r=v[k];s=((g[q]+q*q)-(g[r]+r*r))/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e20}
    k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;const r=v[k];d[q]=(q-r)*(q-r)+g[r]}for(let i=0;i<len;i++)f[o+i*st]=d[i]};
  for(let x=0;x<W;x++)pass(x,W,H);for(let y=0;y<H;y++)pass(y*W,1,W);return f}
function boxBlur(a,W,H,r,times=1){let s=a,t=new Float32Array(a.length);const k=1/(2*r+1);
  for(let n=0;n<times;n++){for(let y=0;y<H;y++){let c=0;const o=y*W;for(let x=-r;x<=r;x++)c+=s[o+Math.min(W-1,Math.max(0,x))];for(let x=0;x<W;x++){t[o+x]=c*k;c+=s[o+Math.min(W-1,x+r+1)]-s[o+Math.max(0,x-r)]}}
    if(s===a)s=new Float32Array(a.length);
    for(let x=0;x<W;x++){let c=0;for(let y=-r;y<=r;y++)c+=t[Math.min(H-1,Math.max(0,y))*W+x];for(let y=0;y<H;y++){s[y*W+x]=c*k;c+=t[Math.min(H-1,y+r+1)*W+x]-t[Math.max(0,y-r)*W+x]}}}return s}


function mkBuf(arr,inst){const b={vao:gl.createVertexArray(),b:gl.createBuffer(),n:arr.length/8};
  gl.bindVertexArray(b.vao);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
  for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(i,inst?1:0)}gl.bindVertexArray(null);return b}
// u: 高さ1にあたるピクセル数。文字のかたまりが 16:9 の枠に入るように決める
function unitOf(T){const nl=T.lines||1,bh=(nl-1)*T.h*1.15+T.h;return Math.max(Math.min(T.H,T.W/A),bh/.66)}
function build(T,font,weight){
  const u=unitOf(T),px=u*(T.dpr||1),TH=px<=330?432:px<=1250?864:1728,TW=TH*A,lo=TH===432,k=TH/u;
  const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d',{willReadFrequently:true});
  x.font=`${weight} ${T.h*k}px ${font}`;x.textAlign='center';x.textBaseline='bottom';x.fillStyle='#fff';
  const bs=T.chars.map((_,i)=>T.bases?T.bases[i]:T.base),rows=[...new Set(bs)];
  const vis=T.chars.map((ch,i)=>({ch,i})).filter(o=>o.ch.trim()).slice(0,120);if(!vis.length)return{n:0,u};
  const m=x.measureText(vis.map(o=>o.ch).join('')),as=m.actualBoundingBoxAscent/k,de=m.actualBoundingBoxDescent/k; // 本体のピクセル
  const top=rows[0]-as,bot=rows[rows.length-1]+de,oy=(top+bot)/2-u/2,ox=T.W/2-A*u/2;
  const L=vis.map(({ch,i})=>({ch,ci:i,cx:(T.cx[i]-ox)*k,w:(T.ws[i]+(T.fxLS||0))*k,row:rows.indexOf(bs[i]),y:(bs[i]-oy)*k}));
  L.forEach(o=>x.fillText(o.ch,o.cx,o.y));
  const id=x.getImageData(0,0,TW,TH).data,N=TW*TH,cov=new Float32Array(N);for(let i=0;i<N;i++)cov[i]=id[i*4+3]/255;
  const fo=new Float32Array(N),fi=new Float32Array(N);for(let i=0;i<N;i++){const on=cov[i]>.5;fo[i]=on?0:1e12;fi[i]=on?1e12:0}edt(fo,TW,TH);edt(fi,TW,TH);
  let sdf=new Float32Array(N);for(let i=0;i<N;i++)sdf[i]=(cov[i]>.5?Math.sqrt(fi[i])-.5:.5-Math.sqrt(fo[i]))/TH;sdf=boxBlur(sdf,TW,TH,lo?1:2,lo?1:2);
  const D=new Float32Array(N*4);for(let i=0;i<N;i++){D[i*4]=cov[i];D[i*4+1]=sdf[i]}
  const tx={T:mkTex(TW,TH,gl.RGBA16F,gl.RGBA,gl.FLOAT,D,gl.LINEAR)};
  const cy=rows.map(b=>(b-oy+(de-as)/2)/u),LY=[rows.length>1?(cy[0]+cy[1])/2:1e9,rows.length>2?(cy[1]+cy[2])/2:1e9];
  const col=new Float32Array(TW*3*4);
  for(let r=0;r<3;r++){let R1=L.map((o,i)=>({o,i})).filter(q=>q.o.row===Math.min(r,rows.length-1));if(!R1.length)R1=[{o:{cx:-1e6,w:1},i:0}];let li=0;
    for(let X=0;X<TW;X++){while(li<R1.length-1&&X>(R1[li].o.cx+R1[li].o.w/2+R1[li+1].o.cx-R1[li+1].o.w/2)/2)li++;col.set([R1[li].i,R1[li].o.cx/TH,R1[li].o.w/TH,1],(r*TW+X)*4)}}
  tx.C=mkTex(TW,3,gl.RGBA32F,gl.RGBA,gl.FLOAT,col,gl.NEAREST);
  const idx=(X,y)=>{const v=y/TH,r=v<LY[0]?0:v<LY[1]?1:2;return col[(r*TW+Math.max(0,Math.min(TW-1,X|0)))*4]};
  const R=rng(7),inp=[];for(let i=0;i<N;i++)if(cov[i]>.5)inp.push(i);
  const bf={},setBuf=(n,a,i)=>{bf[n]=mkBuf(a,i)};
  {const n=lo?12000:36000,a=new Float32Array(n*8);for(let i=0;i<n;i++){const p=inp[(R()*inp.length)|0]||0,X=p%TW,y=(p/TW)|0;a.set([(X+R())/TH,(y+R())/TH,idx(X,y),sdf[p],R(),R(),R(),R()],i*8)}setBuf('pts',a,false)}
  {const q=lo?200:520,a=new Float32Array(L.length*q*8);for(let i=0;i<L.length*q;i++){const l=i%L.length;a.set([L[l].cx/TH,L[l].w/TH,l,R(),R(),R(),R(),R()],i*8)}setBuf('spark',a,true)}
  const fh=(as+de)/u,gs=Math.min(1,Math.max(.45,fh/.17)); // 文字が小さいときは粒も細かく
  const grid=s=>{const o=[],st=s*TH;for(let y=st/2;y<TH;y+=st)for(let X=(TW/2)%st;X<TW;X+=st){const p=(y|0)*TW+(X|0);if(cov[p]>.45)o.push(X/TH,y/TH,idx(X,y),sdf[p],R(),R(),R(),R())}return new Float32Array(o)};
  setBuf('grid',grid(.0088*gs),false);setBuf('grd',grid(.0118*gs),false);
  // 輪郭
  const gw=TW/2,gh=TH/2,cg=(X,y)=>X<0||y<0||X>=gw||y>=gh?0:(cov[y*2*TW+X*2]+cov[y*2*TW+X*2+1]+cov[(y*2+1)*TW+X*2]+cov[(y*2+1)*TW+X*2+1])/4;
  const G=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let X=0;X<gw;X++)G[y*gw+X]=cg(X,y);
  const TB={1:[3,0],2:[0,1],3:[3,1],4:[1,2],5:[3,0,1,2],6:[0,2],7:[3,2],8:[2,3],9:[2,0],10:[0,1,2,3],11:[2,1],12:[1,3],13:[1,0],14:[0,3]};
  const next=new Map(),pos=new Map();
  for(let y=0;y<gh-1;y++)for(let X=0;X<gw-1;X++){const o=y*gw+X,a=G[o],b=G[o+1],c1=G[o+gw+1],d=G[o+gw],s=(a>.5?1:0)|(b>.5?2:0)|(c1>.5?4:0)|(d>.5?8:0),t=TB[s];if(!t)continue;
    const E=e=>{let k,p;if(e===0){k=2*o;p=[X+(.5-a)/(b-a),y]}else if(e===2){k=2*(o+gw);p=[X+(.5-d)/(c1-d),y+1]}else if(e===3){k=2*o+1;p=[X,y+(.5-a)/(d-a)]}else{k=2*(o+1)+1;p=[X+1,y+(.5-b)/(c1-b)]}pos.set(k,p);return k};
    for(let j=0;j<t.length;j+=2)next.set(E(t[j]),E(t[j+1]))}
  const seg=[],nodes=[],seen=new Set();
  for(const k0 of next.keys()){if(seen.has(k0))continue;const P=[];let k=k0;while(k!=null&&!seen.has(k)){seen.add(k);const p=pos.get(k);P.push([(p[0]*2+1)/TH,(p[1]*2+1)/TH]);k=next.get(k)}
    if(P.length<8)continue;P.push(P[0]);const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const Lt=S[S.length-1];
    const at=s=>{let lo=0,hi=S.length-1;while(hi-lo>1){const md=(lo+hi)>>1;if(S[md]<=s)lo=md;else hi=md}const f=(s-S[lo])/((S[hi]-S[lo])||1);return[P[lo][0]+(P[hi][0]-P[lo][0])*f,P[lo][1]+(P[hi][1]-P[lo][1])*f]};
    const n=Math.max(8,Math.round(Lt/.0045)),id0=idx(P[0][0]*TH,P[0][1]*TH);for(let i=0;i<n;i++){const a=at(Lt*i/n),b=at(Lt*(i+1)/n);seg.push(a[0],a[1],b[0],b[1],i/n,(i+1)/n,id0,Lt)}
    const m2=Math.max(4,Math.round(Lt/.03));for(let i=0;i<m2;i++){const a=at(Lt*i/m2);nodes.push([a[0],a[1],id0,R()])}}
  setBuf('seg',new Float32Array(seg),true);
  for(let i=0;i<L.length*10;i++){const p=inp[(R()*inp.length)|0]||0;nodes.push([(p%TW)/TH,((p/TW)|0)/TH,idx(p%TW,(p/TW)|0),R()])}
  const nd=new Float32Array(nodes.length*8);nodes.forEach((n,i)=>nd.set([n[0],n[1],n[2],n[3],n[3],0,0,0],i*8));setBuf('node',nd,false);
  const ed=[];for(let i=0;i<nodes.length;i++){const c1=[];for(let j=0;j<nodes.length;j++)if(j!==i&&nodes[i][2]===nodes[j][2]){const d=Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1]);if(d<.09)c1.push([d,j])}
    c1.sort((a,b)=>a[0]-b[0]).slice(0,5).forEach(([d,j])=>{if(i<j||d>.05)ed.push(nodes[i][0],nodes[i][1],nodes[j][0],nodes[j][1],nodes[i][3],nodes[j][3],nodes[i][2],d)})}
  setBuf('edge',new Float32Array(ed),true);

  const xb=new Float32Array(128*2*4);L.forEach((o,i)=>{const v0=Math.max(0,o.row?LY[o.row-1]*TH|0:0),v1=Math.min(TH,LY[o.row]<9?LY[o.row]*TH|0:TH);let a=1e9,b=1e9,c=-1,d=-1;for(let X=Math.max(0,Math.floor(o.cx-o.w/2));X<Math.min(TW,o.cx+o.w/2);X++)for(let y=v0;y<v1;y++)if(cov[y*TW+X]>.5){a=Math.min(a,X);c=Math.max(c,X);b=Math.min(b,y);d=Math.max(d,y)}if(c<0){a=o.cx-5;c=o.cx+5;b=d=cy[o.row]*TH}
    xb.set([a/TH,b/TH,(c+1)/TH,(d+1)/TH],i*4);xb.set([o.cx/TH,o.w/TH,cy[o.row],o.ci],(128+i)*4)});
  tx.X=mkTex(128,2,gl.RGBA32F,gl.RGBA,gl.FLOAT,xb,gl.NEAREST);
  const x0=Math.min(...L.map(o=>o.cx-o.w/2))/TH-.01,x1=Math.max(...L.map(o=>o.cx+o.w/2))/TH+.01;
  return{n:L.length,u,ox,oy,box:[x0,(top-oy)/u-.015,x1,(bot-oy)/u+.015],h:fh,gs,nl:rows.length,LY,tx,bf};
}
const cache=new Map();let fv=0;
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',ev=>{const f=(ev.fontfaces||[]).some(q=>lastFont&&lastFont.includes(q.family.replace(/["']/g,'')));if(f)fv++});
let lastFont='';
function drop(m){if(!m.tx)return;Object.values(m.tx).forEach(t=>gl.deleteTexture(t));Object.values(m.bf).forEach(b=>{gl.deleteBuffer(b.b);gl.deleteVertexArray(b.vao)})}
function textOf(T,font,weight,ls){lastFont=font;T.fxLS=ls*T.h;
  const key=[T.chars.join('\u0001'),font,weight,fv,T.W.toFixed(1),T.H.toFixed(1),T.dpr||1,T.h.toFixed(2),(T.cx[0]||0).toFixed(1),(T.cx[T.cx.length-1]||0).toFixed(1),(T.bases||[]).join()].join('|');
  let m=cache.get(key);if(m){if(T.fxKey!==key){cache.delete(key);cache.set(key,m)}T.fxKey=key;return m}
  // 画面用は、入力の途中では前の文字のまま少し待つ（書き出しは待たない）
  const now=performance.now(),old=T.fxKey&&cache.get(T.fxKey);
  if(!T.fixed&&old){if(T.fxWant!==key){T.fxWant=key;T.fxAt=now+140}if(now<T.fxAt)return old}
  m=build(T,font,weight);cache.set(key,m);T.fxKey=key;
  while(cache.size>8){const k=cache.keys().next().value;if(k===key)break;drop(cache.get(k));cache.delete(k)}return m}
let gtexG;
{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#fff';x.font='700 50px "Noto Sans JP","Hiragino Sans","Yu Gothic",monospace';x.textAlign='center';x.textBaseline='middle';const s='アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789:.=*+<>|#';for(let i=0;i<64;i++)x.fillText(s[i%s.length],(i%8+.5)*64,((i>>3)+.5)*64);gtexG=mkTex(512,512,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c,gl.LINEAR)}

// ---------- 描画先（なめらかな縁＋光のにじみ） ----------
const fbos={};const SMP=Math.min(4,Math.max(...gl.getInternalformatParameter(gl.RENDERBUFFER,FMT,gl.SAMPLES),1));
function target(w,h,u){const k=w+'x'+h+'x'+Math.round(u);if(fbos[k]){fbos[k].t=++tick;return fbos[k]}
  const ks=Object.keys(fbos);if(ks.length>3){const o=ks.sort((a,b)=>fbos[a].t-fbos[b].t)[0],f=fbos[o];[f.ms,f.rs,f.b1,f.b2].forEach(b=>gl.deleteFramebuffer(b));[f.rc,f.rd].forEach(b=>gl.deleteRenderbuffer(b));[f.tx,f.t1,f.t2].forEach(b=>gl.deleteTexture(b));delete fbos[o]}
  const f={w,h,t:++tick},T=(a,b,mp)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,mp||1,FMT,a,b);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mp?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);const b0=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return[t,b0]};
  [f.tx,f.rs]=T(w,h,Math.floor(Math.log2(Math.max(w,h)))+1);const bu=Math.min(100,u/4);f.sp=bu/90;f.lod=Math.log2(u/bu);f.bw=Math.max(8,Math.round(w*bu/u));f.bh=Math.max(8,Math.round(h*bu/u));[f.t1,f.b1]=T(f.bw,f.bh);[f.t2,f.b2]=T(f.bw,f.bh);
  f.ms=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f.ms);f.rc=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,f.rc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,SMP,FMT,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,f.rc);
  f.rd=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,f.rd);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,SMP,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,f.rd);
  return fbos[k]=f}
let tick=0;const emptyVao=gl.createVertexArray();
const BLUR=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uS;uniform vec2 uD;uniform float uO;out vec4 o;void main(){vec4 s=textureLod(uS,v,uO)*.16;for(int i=1;i<7;i++){float w=exp(-float(i*i)/14.)*.15;s+=(textureLod(uS,v+uD*float(i)*1.6,uO)+textureLod(uS,v-uD*float(i)*1.6,uO))*w;}o=s;}`;
const COMP=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uS,uK;uniform float uA;uniform vec2 uZ;out vec4 o;void main(){vec2 u=v;vec4 a=textureLod(uS,u,0.);vec3 b=texture(uK,u).rgb*uA;vec3 c=a.rgb+b*(1.-min(a.rgb,1.)*.55);
 float m=max(c.r,max(c.g,c.b));if(m>.90){float t=.90+.10*(1.-exp(-(m-.90)/.18));vec3 k=c*(t/m);c=mix(k,vec3(t),clamp((m-1.)*.22,0.,.75));}
 float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;float al=max(min(a.a,1.),min(1.,a.a+max(b.r,max(b.g,b.b))));c+=n/255.*step(.002,al);o=vec4(clamp(c,0.,1.),al);
 vec2 e2=min(v,1.-v)*uZ;float ed=min(e2.x,e2.y);o*=smoothstep(.0,.095,ed);}`;

const hex=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)/255);
const loopN=(F,n)=>F.len?F.len(n):F.seq?Math.ceil((n+(F.tail||3))/4)*4:(F.loop||8);
let need=[0,0],cnt=0;
function draw(id,T,b,X,O){ // X: 描く先の2Dキャンバス, O:{font,weight,ls,cols}
  const F=MAP[id],M=textOf(T,O.font,O.weight,O.ls);if(!M.n)return;
  const dp=T.dpr||1,w=Math.max(2,Math.round(T.W*dp)),h=Math.max(2,Math.round(T.H*dp)),u=M.u*dp;
  need=[Math.max(need[0],w),Math.max(need[1],h)];
  if(++cnt>600){if(cv.width>need[0]*1.5||cv.height>need[1]*1.5){cv.width=need[0];cv.height=need[1]}cnt=0;need=[w,h]}
  if(cv.width<w||cv.height<h){cv.width=Math.max(cv.width,w);cv.height=Math.max(cv.height,h)}
  const f=target(w,h,u),L=loopN(F,M.n);b=((b%L)+L)%L;
  const V=[-M.ox/M.u,-M.oy/M.u,(T.W-M.ox)/M.u,(T.H-M.oy)/M.u];
  gl.bindFramebuffer(gl.FRAMEBUFFER,f.ms);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  const P=O.cols.map(hex),pa=new Float32Array(18);P.slice(0,6).forEach((c,i)=>pa.set(c,i*3));
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);
  F.pass.forEach((p,i)=>{
    const g=prog(F.en+i,p.vs?VHEAD+p.vs:FSV,HEAD+p.fs);gl.useProgram(g.p);
    [['T',M.tx.T],['C',M.tx.C],['G',gtexG],['X',M.tx.X]].forEach(([k,t],j)=>{gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,t);if(g.u['u'+k])gl.uniform1i(g.u['u'+k],j)});
    const U=g.u;U.uB&&gl.uniform1f(U.uB,b);U.uL&&gl.uniform1f(U.uL,L);U.uN&&gl.uniform1f(U.uN,M.n);U.uH&&gl.uniform1f(U.uH,M.h);U.uW&&gl.uniform1f(U.uW,M.gs);U.uR&&gl.uniform2f(U.uR,u*A,u);U.uV&&gl.uniform4fv(U.uV,V);U.uLY&&gl.uniform3f(U.uLY,M.LY[0],M.LY[1],M.nl);U.uBox&&gl.uniform4fv(U.uBox,M.box);U.uPal&&gl.uniform3fv(U.uPal,pa);U.uPn&&gl.uniform1i(U.uPn,Math.min(6,P.length));
    gl.blendEquation(p.max?gl.MAX:gl.FUNC_ADD);if(p.add)gl.blendFunc(gl.ONE,gl.ONE);else gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    if(!p.vs){gl.bindVertexArray(emptyVao);gl.drawArrays(gl.TRIANGLES,0,3)}
    else{const B=p.buf==='ring'?ringBuf:M.bf[p.buf];gl.bindVertexArray(B.vao);if(p.kind==='pts')gl.drawArrays(gl.POINTS,0,B.n);else gl.drawArraysInstanced(gl.TRIANGLES,0,6,B.n)}
  });
  gl.blendEquation(gl.FUNC_ADD);gl.disable(gl.BLEND);gl.bindVertexArray(emptyVao);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,f.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,f.rs);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  const am=F.bloom??.3,B=prog('_blur',PSV,BLUR);gl.useProgram(B.p);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(B.u.uS,0);gl.viewport(0,0,f.bw,f.bh);
  const go=(src,dst,x,y,o)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst);gl.bindTexture(gl.TEXTURE_2D,src);gl.uniform1f(B.u.uO,o||0);gl.uniform2f(B.u.uD,x*f.sp/f.bw,y*f.sp/f.bh);gl.drawArrays(gl.TRIANGLES,0,3)};
  if(am>0){gl.bindTexture(gl.TEXTURE_2D,f.tx);gl.generateMipmap(gl.TEXTURE_2D);go(f.tx,f.b1,1,0,f.lod);go(f.t1,f.b2,0,1);go(f.t2,f.b1,2.2,0);go(f.t1,f.b2,0,2.2)}
  const C=prog('_comp',PSV,COMP);gl.useProgram(C.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.uniform1i(C.u.uS,0);gl.uniform1i(C.u.uK,1);gl.uniform1f(C.u.uA,am);gl.uniform2f(C.u.uZ,w/u,h/u);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,f.t2);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,f.tx);gl.drawArrays(gl.TRIANGLES,0,3);
  X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);X.restore();
}
const ringBuf=(()=>{const r=[];for(let i=0;i<9;i++)r.push(i,0,0,0,0,0,0,0);return mkBuf(new Float32Array(r),true)})();
return{draw,cv,gl,get size(){return cache.size}};
}

let FX=null;try{FX=mk()}catch(e){console.warn('TBFX',e)}
return{LIST:FX?LIST:[],has:id=>!!MAP[id],get ok(){return !!FX},
 loop:(id,text)=>{const F=MAP[id];return F?(n=>F.len?F.len(n):F.seq?Math.ceil((n+(F.tail||3))/4)*4:(F.loop||8))([...String(text).replace(/\s+/g,'')].length||1):0},
 draw(id,T,b,X,O){if(!FX)return false;try{FX.draw(id,T,b,X,O);return true}catch(e){if(!this.err)console.error('TBFX',e);this.err=e;return false}},get dbg(){return FX}};
})();
