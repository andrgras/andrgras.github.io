'use strict';
/* ───────────── math ───────────── */
const PI=Math.PI,TAU=PI*2,$=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const turn=(a,b,m)=>{const d=angd(a,b);return Math.abs(d)<=m?b:a+Math.sign(d)*m};
const hash2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vnoise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
 return lerp(lerp(hash2(i,j),hash2(i+1,j),u),lerp(hash2(i,j+1),hash2(i+1,j+1),u),v)};
/* per-frame matrices come from a pool so the garbage collector has nothing to do */
let pool=null,poolN=0;const POOL=Array.from({length:6000},()=>new Float32Array(16));const m16=()=>pool&&poolN<6000?POOL[poolN++]:new Float32Array(16);
const mul=(a,b)=>{const o=m16();for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const ID=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
/* translate * Ry * Rx * Rz * scale */
const trs=(x,y,z,ry=0,rx=0,rz=0,sx=1,sy=sx,sz=sx)=>{const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rx),d=Math.sin(rx),e=Math.cos(rz),f=Math.sin(rz);
 const o=m16();o[0]=(a*e+b*d*f)*sx;o[1]=c*f*sx;o[2]=(-b*e+a*d*f)*sx;o[3]=0;o[4]=(-a*f+b*d*e)*sy;o[5]=c*e*sy;o[6]=(b*f+a*d*e)*sy;o[7]=0;o[8]=b*c*sz;o[9]=-d*sz;o[10]=a*c*sz;o[11]=0;o[12]=x;o[13]=y;o[14]=z;o[15]=1;return o};
const xf=(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
const persp=(fov,as,n,f)=>{const t=1/Math.tan(fov/2),o=new Float32Array(16);o[0]=t/as;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o};
const ortho=(w,h,n,f)=>{const o=new Float32Array(16);o[0]=1/w;o[5]=1/h;o[10]=-2/(f-n);o[14]=-(f+n)/(f-n);o[15]=1;return o};
const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const look=(e,t)=>{const z=norm([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=norm(cross([0,1,0],z)),y=cross(z,x);
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1])};
const inv=m=>{const a=Array.from(m),n=4,o=Array.from(ID);// gauss-jordan, column-major treated as transposed rows
 for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(a[r*4+i])>Math.abs(a[p*4+i]))p=r;
  if(p!==i)for(let c=0;c<n;c++){[a[i*4+c],a[p*4+c]]=[a[p*4+c],a[i*4+c]];[o[i*4+c],o[p*4+c]]=[o[p*4+c],o[i*4+c]]}
  const d=a[i*4+i];for(let c=0;c<n;c++){a[i*4+c]/=d;o[i*4+c]/=d}
  for(let r=0;r<n;r++)if(r!==i){const k=a[r*4+i];for(let c=0;c<n;c++){a[r*4+c]-=k*a[i*4+c];o[r*4+c]-=k*o[i*4+c]}}}
 return new Float32Array(o)};
const hex=h=>{const f=v=>Math.pow(v/255,2.2);return[f(h>>16&255),f(h>>8&255),f(h&255)]};

/* ───────────── mesh builder: every solid is flat-shaded; o={rx,ry,rz,e(missive),m(aterial),tx,tz(taper)} ───────────── */
class MB{
 constructor(){this.v=[];this.M=null}
 face(p,cen,col,e=0,m=0){const n=norm(cross([p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]]));
  let c=[0,0,0];for(const q of p){c[0]+=q[0]/p.length;c[1]+=q[1]/p.length;c[2]+=q[2]/p.length}
  if(cen&&n[0]*(c[0]-cen[0])+n[1]*(c[1]-cen[1])+n[2]*(c[2]-cen[2])<0){n[0]*=-1;n[1]*=-1;n[2]*=-1}
  for(let i=1;i<p.length-1;i++)for(const q of[p[0],p[i],p[i+1]])this.v.push(q[0],q[1],q[2],n[0],n[1],n[2],col[0],col[1],col[2],e,m)}
 loc(x,y,z,o){const t=trs(x,y,z,o.ry||0,o.rx||0,o.rz||0);return this.M?mul(this.M,t):t}
 box(x,y,z,w,h,d,c,o={}){const T=this.loc(x,y,z,o),a=w/2,b=d/2,ta=a*(o.tx??1),tb=b*(o.tz??1),s=o.sh||0;
  const P=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-ta,h,-tb+s],[ta,h,-tb+s],[ta,h,tb+s],[-ta,h,tb+s]].map(p=>xf(T,...p)),cn=xf(T,0,h/2,s/2);
  for(const f of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.face(f.map(i=>P[i]),cn,c,o.e,o.m);return this}
 cyl(x,y,z,r0,r1,h,n,c,o={}){const T=this.loc(x,y,z,o),A=[],B=[],cn=xf(T,0,h/2,0),k=o.a0??PI/n;
  for(let i=0;i<n;i++){const a=i/n*TAU+k;A.push(xf(T,Math.cos(a)*r0,0,Math.sin(a)*r0));B.push(xf(T,Math.cos(a)*r1,h,Math.sin(a)*r1))}
  for(let i=0;i<n;i++){const j=(i+1)%n;this.face(r1<1e-3?[A[i],A[j],B[i]]:r0<1e-3?[B[i],B[j],A[i]]:[A[i],A[j],B[j],B[i]],cn,c,o.e,o.m)}
  if(r0>1e-3)this.face(A,cn,c,o.eb??o.e,o.m);if(r1>1e-3)this.face(B,cn,o.ct||c,o.et??o.e,o.m);return this}
 ball(x,y,z,r,c,o={}){const T=this.loc(x,y,z,o),n=o.n||8,k=o.k||5,sy=o.sy||1,sz=o.sz||1,j=o.j||0,R=o.r;
  const g=[];for(let a=0;a<=k;a++){g.push([]);for(let b=0;b<n;b++){const t=a/k*PI,u=b/n*TAU,q=r*(1+(j&&a&&a<k?(R()-.5)*j:0));g[a].push(xf(T,Math.sin(t)*Math.cos(u)*q,Math.cos(t)*q*sy,Math.sin(t)*Math.sin(u)*q*sz))}}
  const cn=xf(T,0,0,0);for(let a=0;a<k;a++)for(let b=0;b<n;b++){const d=(b+1)%n;this.face(a?a<k-1?[g[a][b],g[a][d],g[a+1][d],g[a+1][b]]:[g[a][b],g[a][d],g[k][0]]:[g[0][0],g[1][b],g[1][d]],cn,c,o.e,o.m)}return this}
 wheel(x,y,z,r,w,c){this.cyl(x-w/2,y,z,r,r,w,10,c,{rz:-PI/2});return this.cyl(x-w/2-.01,y,z,r*.45,r*.45,w+.02,6,[.12,.12,.12],{rz:-PI/2})}
}

/* ───────────── WebGL2 renderer ───────────── */
const cv=$('gl'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){document.body.innerHTML='<div id="err">Iron Perimeter needs a browser with WebGL 2 turned on.</div>';throw new Error('WebGL2 unavailable')}
const HDR=!!gl.getExtension('EXT_color_buffer_float')||!!gl.getExtension('EXT_color_buffer_half_float');
const HALF=29,MAXL=16;
/* graphics presets: s = render scale, px = pixel budget in megapixels, aa = MSAA samples (0 = FXAA), sm = shadow map size, l = moving lights, fx = effect density */
const GFX_LEVELS=[{name:'Low',s:.6,px:.8,aa:0,sm:1024,l:5,fx:.45,bl:4},{name:'Medium',s:.85,px:1.4,aa:0,sm:2048,l:9,fx:.8,bl:5},{name:'High',s:1,px:4.5,aa:4,sm:3072,l:16,fx:1,bl:5}];
const GPU=(()=>{try{const e=gl.getExtension('WEBGL_debug_renderer_info');return e?''+gl.getParameter(e.UNMASKED_RENDERER_WEBGL):''}catch(e){return''}})();
const autoLevel=()=>/swiftshader|llvmpipe|basic render|mali-4|adreno \(tm\) [3-5]/i.test(GPU)?0:/nvidia|geforce|rtx|radeon.*(rx|pro) ?\d|apple m\d/i.test(GPU)?2:1;
let GFX=GFX_LEVELS[1];
const prog=(vs,fs)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);
  gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n'+s);gl.compileShader(o);
  if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}return{p,u}};
const NOISE=`float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
uniform sampler2D uN;
float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(uN,(i+f+.5)/256.).r;}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.2;}`;
const VMESH=`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;layout(location=3)in float aM;
layout(location=4)in vec4 i0;layout(location=5)in vec4 i1;layout(location=6)in vec4 i2;layout(location=7)in vec4 i3;layout(location=8)in vec4 iT;`;
const pMesh=prog(VMESH+`uniform mat4 uVP;out vec3 vW;out vec3 vN;out vec4 vC;flat out float vM;out vec4 vT;
void main(){mat4 m=mat4(i0,i1,i2,i3);vec4 w=m*vec4(aP,1);vW=w.xyz;vN=mat3(m)*aN;vC=aC;vM=aM;vT=iT;gl_Position=uVP*w;}`,
`in vec3 vW;in vec3 vN;in vec4 vC;flat in float vM;in vec4 vT;layout(location=0)out vec4 O;
uniform vec3 uCam,uSunD,uSunC,uSky,uGnd,uGA,uGB,uRock,uFog;uniform float uT,uDust,uWet,uNight,uPads;uniform mat4 uSVP;uniform vec4 uRing;uniform vec3 uRingC;
uniform sampler2DShadow uSh;uniform sampler2D uField,uLM;uniform float uTx,uLava;uniform int uNL;uniform vec4 uLP[${MAXL}];uniform vec3 uLC[${MAXL}];
${NOISE}
float shadow(vec3 w,vec3 n){vec4 p=uSVP*vec4(w+n*.05,1);vec3 q=p.xyz*.5+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;if(uTx>.0009)return texture(uSh,vec3(q.xy,q.z-.0016));float s=0.;
 for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*1.5*uTx;s+=texture(uSh,vec3(q.xy+o,q.z-.0011));}return s*.25;}
void main(){vec3 N=normalize(vN),A=vC.rgb*vT.rgb,E=vec3(0);float sp=.12,gl=24.,ao=1.;int m=int(vM+.5);
 E=vC.rgb*vT.rgb*vC.a;
 if(m==1||m==2){vec4 f=texture(uField,vW.xz/${HALF*2}.+.5);float n=fbm(vW.xz*.55),k=ns(vW.xz*6.),g=ns(vW.xz*23.);float rd=f.x;ao=f.w;
  if(m==1){A=mix(uGA,uGB,smoothstep(.3,.7,n))*(.72+.36*k+.2*g);A=mix(A,uRock*(.7+.5*k),smoothstep(.93,.74,N.y));
   A*=mix(.5,1.,smoothstep(1.1,2.4,f.z));sp=.03;}
  float aw=fwidth(rd)+.01;
  float road=m==2?1.:smoothstep(aw,-aw,rd-1.32)*step(-.12,vW.y);
  if(road>0.){vec3 curb=vec3(.16,.165,.17)*(.8+.4*k);
   float d2=smoothstep(aw,-aw,rd-1.16);vec3 as=vec3(.036,.039,.044)*(.75+.35*k+.35*g);as*=1.-.35*smoothstep(.16,.0,abs(abs(rd)-.55))*.6;
   as=mix(as,vec3(.55,.5,.36),smoothstep(.055+aw*.5,.05-aw*.2,rd)*smoothstep(-.1,.1,f.y)*(.45+.4*k));
   as=mix(as,vec3(.42),smoothstep(.03+aw*.5,.02-aw*.2,abs(rd-1.03))*(.35+.4*k));
   float du=uDust*smoothstep(.55,1.2,rd+(n-.5)*.5);as=mix(as,mix(uGA,uGB,n),du);
   float pud=smoothstep(.56,.66,ns(vW.xz*.8+9.))*uWet*(1.-du);as*=1.-.4*pud;sp=mix(.25*uWet+.04,1.3,pud);gl=mix(18.,70.,pud);
   vec3 rc=mix(curb,as,d2);sp*=d2;A=mix(A,rc,road);}
  float R=length(vW.xz-uRing.xy)-uRing.z;if(uRing.w>0.){E+=uRingC*uRing.w*(smoothstep(.06+fwidth(R),.0,abs(R))*1.1+step(R,0.)*.055);}
 }else if(m==3&&uLava>.5){float w=ns(vW.xz*1.1+vec2(uT*.08,uT*.12))*.7+ns(vW.xz*3.3-vec2(uT*.05,uT*.1))*.3,k=smoothstep(.62,.36,w);A=vec3(.035,.022,.02);E+=mix(vec3(.10,.012,.002),vec3(3.4,.85,.10),k*k);
 }else if(m==3){float w=ns(vW.xz*2.2+vec2(uT*.35,uT*.5))+ns(vW.xz*5.1-vec2(uT*.6,uT*.2))*.5;N=normalize(vec3((w-.75)*.35,1,(ns(vW.zx*2.7+uT*.4)-.5)*.35));A*=.7+.5*w;sp=1.6;gl=60.;
 }else if(m==4&&abs(N.y)<.5){vec2 t=normalize(vec2(-N.z,N.x));vec2 q=vec2(dot(vW.xz,t)*2.3,vW.y*2.1);vec2 c=floor(q),r=fract(q);
  float w=step(.2,r.x)*step(r.x,.8)*step(.25,r.y)*step(r.y,.8);float h=h2(c+floor(vC.rg*91.)+N.xz*7.);
  A=mix(A,vec3(.02,.03,.04),w);sp=.5*w+.05;float on=step(.7,h)*w;E+=on*mix(vec3(1.,.55,.2),vec3(.55,.75,1.),step(.93,h))*(.5+.8*fract(h*17.))*uNight;
 }else if(m==5){float y=vW.y+ns(vW.xz*vec2(.7))*.7;float b=fract(y*.85);A=mix(vC.rgb,vC.rgb*.6,smoothstep(.45,.5,b))*(.8+.4*ns(vec2(vW.x+vW.z,vW.y)*4.));A*=smoothstep(-6.5,-.5,vW.y);
 }else if(m==6){sp=.9;gl=40.;}
 vec3 V=normalize(uCam-vW);float sh=shadow(vW,N);
 float nl=max(dot(N,uSunD),0.);vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao;vec3 L=amb+uSunC*nl*sh,S=uSunC*sh*pow(max(dot(N,normalize(uSunD+V)),0.),gl)*sp;
 {vec3 lm=texture(uLM,vW.xz/${HALF*2}.+.5).rgb*smoothstep(5.2,1.6,vW.y)*(.45+.55*max(N.y,.25))*mix(1.,ao,.6);L+=lm;S+=lm*sp*.22*pow(1.-max(dot(N,V),0.),2.);}
 for(int i=0;i<uNL;i++){vec3 d=uLP[i].xyz-vW;float r=uLP[i].w,q=dot(d,d),a=max(0.,1.-q/(r*r));if(a<=0.)continue;a=a*a/(1.+q*.35);d*=inversesqrt(q+1e-4);
  L+=uLC[i]*a*(max(dot(N,d),0.)*.85+.15)*mix(1.,ao,.6);S+=uLC[i]*a*pow(max(dot(N,normalize(d+V)),0.),gl)*sp;}
 vec3 c=A*L+S*.5+E*(1.+0.*uPads)*vT.a+vec3(1.,.8,.6)*max(vT.a-1.,0.)*.35;
 float rim=pow(1.-max(dot(N,V),0.),3.);c+=A*uSky*rim*1.2;
 float fd=max(abs(vW.x),abs(vW.z));c=mix(c,uFog,smoothstep(53.,100.,length(vW.xz))*.8);
 O=vec4(c,1);}`);
const pShadow=prog(VMESH+`uniform mat4 uVP;void main(){gl_Position=uVP*mat4(i0,i1,i2,i3)*vec4(aP,1);}`,`void main(){}`);
const pPart=prog(`layout(location=0)in vec2 aQ;layout(location=1)in vec4 iP;layout(location=2)in vec4 iC;layout(location=3)in vec4 iK;
uniform mat4 uVP;uniform vec3 uR,uU;out vec2 vQ;out vec4 vC;flat out vec4 vK;
void main(){vQ=aQ;vC=iC;vK=iK;float c=cos(iK.y),s=sin(iK.y);vec2 q=mat2(c,s,-s,c)*aQ*iP.w;vec3 w=iK.x>1.5&&iK.x<3.5?iP.xyz+vec3(q.x,0,q.y):iP.xyz+uR*q.x+uU*q.y;gl_Position=uVP*vec4(w,1);if(iK.x<1.5||iK.x>3.5)gl_Position.z-=.0004*gl_Position.w;}`,
`in vec2 vQ;in vec4 vC;flat in vec4 vK;layout(location=0)out vec4 O;${NOISE}
void main(){float r=length(vQ),a=0.;vec3 c=vC.rgb;
 if(vK.x<.5){a=smoothstep(1.,.25,r+(fbm(vQ*2.+vK.w*31.)-.5)*1.1);c*=.75+.5*clamp(vQ.y+.5,0.,1.);}
 else if(vK.x<1.5){a=max(0.,1.-r);a=a*a*a+.35*smoothstep(.3,.0,r);}
 else if(vK.x<2.5){a=smoothstep(.75,.95,r)*smoothstep(1.,.95,r);}
 else if(vK.x<3.5){a=smoothstep(1.,.2,r+(fbm(vQ*3.+vK.w*17.)-.5)*.9);}
 else{a=smoothstep(.95,.1,r+(fbm(vQ*2.6+vK.w*23.)-.5)*1.2);c*=.35+2.2*a*a;}
 a*=vC.a;if(a<.003)discard;O=vec4(c*a,a*(1.-vK.z));}`);
const pRib=prog(`layout(location=0)in vec2 aQ;layout(location=1)in vec3 iA;layout(location=2)in vec3 iB;layout(location=3)in vec4 iC;layout(location=4)in float iW;uniform mat4 uVP;uniform vec3 uCam;out vec2 vQ;out vec4 vC;
void main(){vec3 p=mix(iA,iB,aQ.y*.5+.5);vec3 s=normalize(cross(iB-iA,uCam-p)+1e-6);vQ=aQ;vC=iC;gl_Position=uVP*vec4(p+s*aQ.x*iW,1);}`,
`in vec2 vQ;in vec4 vC;layout(location=0)out vec4 O;void main(){float a=1.-abs(vQ.x);a*=a;O=vec4(vC.rgb*a*vC.a*mix(.35,1.,vQ.y*.5+.5),0);}`);
const VQ=`layout(location=0)in vec2 aQ;out vec2 u;void main(){u=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`;
const pBg=prog(VQ,`in vec2 u;layout(location=0)out vec4 O;uniform vec3 uA,uB;${NOISE}void main(){float d=length((u-vec2(.5,.62))*vec2(1.2,1.));O=vec4(mix(uA,uB,smoothstep(0.,.85,d))*(1.+.06*fbm(u*3.)),1);}`);
const pDn=prog(VQ,`in vec2 u;layout(location=0)out vec4 O;uniform sampler2D uS;uniform vec2 uP;uniform float uK;
void main(){vec3 c=vec3(0);for(int i=0;i<4;i++)c+=min(texture(uS,u+uP*(vec2(i&1,i>>1)*2.-1.)).rgb,vec3(24));c*.25;c*=.25;float l=max(c.r,max(c.g,c.b));if(uK>0.)c*=smoothstep(uK,uK*2.4,l);O=vec4(c,1);}`);
const pUp=prog(VQ,`in vec2 u;layout(location=0)out vec4 O;uniform sampler2D uS;uniform vec2 uP;
void main(){vec3 c=texture(uS,u).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture(uS,u+uP*o).rgb*2.;c+=texture(uS,u+uP*(i<2?vec2(o.x*1.6,0):vec2(0,o.x*1.6))).rgb;}O=vec4(c/16.,1);}`);
const pFin=prog(VQ,`in vec2 u;layout(location=0)out vec4 O;uniform sampler2D uS,uB;uniform float uT,uExp,uBl,uFx;uniform vec2 uP;uniform vec3 uTint;
float lu(vec2 p){vec3 c=texture(uS,p).rgb;float l=dot(c,vec3(.3,.6,.1));return l/(1.+l);}
vec3 aa(){float a=lu(u+uP*vec2(-1,-1)),b=lu(u+uP*vec2(1,-1)),c=lu(u+uP*vec2(-1,1)),d=lu(u+uP*vec2(1,1)),m=lu(u),lo=min(m,min(min(a,b),min(c,d))),hi=max(m,max(max(a,b),max(c,d)));
 if(hi-lo<max(.02,hi*.08))return texture(uS,u).rgb;vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-6.,6.)*uP;
 vec3 A=.5*(min(texture(uS,u-g*.166).rgb,vec3(6))+min(texture(uS,u+g*.166).rgb,vec3(6))),B=A*.5+.25*(min(texture(uS,u-g*.5).rgb,vec3(6))+min(texture(uS,u+g*.5).rgb,vec3(6)));float l=dot(B,vec3(.3,.6,.1));l=l/(1.+l);return l<lo||l>hi?A:B;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){vec3 c=(uFx>.5?aa():texture(uS,u).rgb)+texture(uB,u).rgb*uBl;c*=uExp*uTint;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.05);float v=length((u-.5)*vec2(1.05,1.));c*=1.-.55*smoothstep(.35,.85,v);c+=(h(u*917.+fract(uT))-.5)*.016;O=vec4(c,1);}`);

const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const vaoQ=gl.createVertexArray();gl.bindVertexArray(vaoQ);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const inst=(size,list)=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,b);let o=0;list.forEach((n,i)=>{gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,n,gl.FLOAT,false,size*4,o*4);gl.vertexAttribDivisor(i+1,1);o+=n});return{v,b,size,d:new Float32Array(size*6000),n:0,max:6000}};
const PB=inst(12,[4,4,4]),RB=inst(11,[3,3,4,1]);
/* meshes with an instance buffer each */
const MESH={};
function addMesh(name,mb){const old=MESH[name];if(old){gl.deleteBuffer(old.vb);gl.deleteBuffer(old.ib);gl.deleteVertexArray(old.v)}
 const v=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer(),d=new Float32Array(mb.v);gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);
 [[0,3,0],[1,3,3],[2,4,6],[3,1,10]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,o*4)});
 gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(let i=0;i<5;i++){gl.enableVertexAttribArray(4+i);gl.vertexAttribPointer(4+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(4+i,1)}
 return MESH[name]={v,vb,ib,cnt:d.length/11,d:new Float32Array(20*8),n:0}}
function put(name,m,r=1,g=1,b=1,f=1){const M=MESH[name];if(!M)return;if((M.n+1)*20>M.d.length){const d=new Float32Array(M.d.length*2);d.set(M.d);M.d=d}
 const o=M.n*20;M.d.set(m,o);M.d[o+16]=r;M.d[o+17]=g;M.d[o+18]=b;M.d[o+19]=f;M.n++}
function spr(x,y,z,s,r,g,b,a,type,rot=0,add=0,seed=0){if(PB.n>=PB.max)return;const d=PB.d;let o=PB.n++*12;d[o]=x;d[o+1]=y;d[o+2]=z;d[o+3]=s;d[o+4]=r;d[o+5]=g;d[o+6]=b;d[o+7]=a;d[o+8]=type;d[o+9]=rot;d[o+10]=add;d[o+11]=seed}
function rib(a,b,w,c,al=1){if(RB.n>=RB.max)return;const d=RB.d;let o=RB.n++*11;d[o]=a[0];d[o+1]=a[1];d[o+2]=a[2];d[o+3]=b[0];d[o+4]=b[1];d[o+5]=b[2];d[o+6]=c[0];d[o+7]=c[1];d[o+8]=c[2];d[o+9]=al;d[o+10]=w}
const frameLights=[];
const light=(x,y,z,r,c,k)=>frameLights.push([x,y,z,r,c[0]*k,c[1]*k,c[2]*k,k*r]);

const tex=(w,h,i,f,t,fl)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,fl);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,fl);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x};
const fbo=t=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(t)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return f};
const HDR11=HDR&&!!gl.getExtension('EXT_color_buffer_float');
/* two shadow maps: the scenery is rendered once into the first and copied; only moving things are drawn each frame */
let shT=null,shF=null,shS=null,shSF=null,shSize=0,shDirty=true,shTick=0;
function shadowMaps(){if(shSize===GFX.sm)return;for(const t of[shT,shS])if(t)gl.deleteTexture(t);for(const f of[shF,shSF])if(f)gl.deleteFramebuffer(f);shSize=GFX.sm;const mk=()=>{const t=tex(shSize,shSize,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
  const f=fbo();gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);return[t,f]};[shT,shF]=mk();[shS,shSF]=mk();shDirty=true}
const noiseT=(()=>{const t=gl.createTexture(),d=new Uint8Array(65536);let r=1234567;for(let i=0;i<65536;i++){r=Math.imul(r^r>>>15,2246822519)+0x9E3779B9|0;d[i]=(r>>>16)&255}gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,d);
 for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);return t})();
/* light map: fixed lamps are baked once, so pixels don't have to loop over them */
const lmT=gl.createTexture(),LMN=232;
function bakeLights(list){const d=new Float32Array(LMN*LMN*4),w=HALF*2/LMN;for(const[x,y,z,r,c,k]of list){const n=Math.ceil(r/w),cx=(x+HALF)/w,cz=(z+HALF)/w;for(let j=Math.max(0,cz-n|0);j<Math.min(LMN,cz+n);j++)for(let i=Math.max(0,cx-n|0);i<Math.min(LMN,cx+n);i++){const dx=(i+.5-cx)*w,dz=(j+.5-cz)*w,h=Math.max(.2,y),q=dx*dx+dz*dz+h*h;let a=1-q/(r*r);if(a<=0)continue;a=a*a/(1+q*.35)*(h/Math.sqrt(q)*.85+.15)*k;const o=(j*LMN+i)*4;d[o]+=c[0]*a;d[o+1]+=c[1]*a;d[o+2]+=c[2]*a}}
 gl.bindTexture(gl.TEXTURE_2D,lmT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,LMN,LMN,0,gl.RGBA,gl.FLOAT,d);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)}
const fieldT=gl.createTexture();
let RT=null;
function targets(w,h){if(RT&&RT.w===w&&RT.h===h&&RT.g===GFX)return RT;if(RT){for(const t of RT.tx)gl.deleteTexture(t);for(const f of RT.fb)gl.deleteFramebuffer(f);for(const r of RT.rb)gl.deleteRenderbuffer(r)}
 const IF=HDR11?gl.R11F_G11F_B10F:HDR?gl.RGBA16F:gl.RGBA8,FM=HDR11?gl.RGB:gl.RGBA,TY=HDR?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,sm=Math.min(GFX.aa,(gl.getInternalformatParameter(gl.RENDERBUFFER,IF,gl.SAMPLES)||[0])[0]||0);
 const c=gl.createRenderbuffer(),d=gl.createRenderbuffer(),mf=gl.createFramebuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,sm,IF,w,h);
 gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,sm,gl.DEPTH_COMPONENT24,w,h);
 gl.bindFramebuffer(gl.FRAMEBUFFER,mf);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);
 const st=tex(w,h,IF,FM,TY,gl.LINEAR),sf=fbo(st),lv=[];let a=w,b=h;for(let i=0;i<GFX.bl;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);const t=tex(a,b,IF,FM,TY,gl.LINEAR);lv.push({w:a,h:b,t,f:fbo(t)})}
 return RT={g:GFX,w,h,mf,st,sf,lv,tx:[st,...lv.map(l=>l.t)],fb:[mf,sf,...lv.map(l=>l.f)],rb:[c,d]}}
let ENV=null,sunVP=ID;
function setEnv(e){ENV=e;shDirty=true;const d=norm(e.sun);sunVP=mul(ortho(44,44,1,160),look([d[0]*78,d[1]*78,d[2]*78],[0,0,0]));e.sunN=d}
const full=()=>{gl.bindVertexArray(vaoQ);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const bindT=(i,t,u)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,i)};
/* renders everything queued this frame, then clears the queues */
function render(cam,w,h,time,ring,exp=1){const R=targets(w,h),e=ENV;let u;
 const live=[];for(const k in MESH){const M=MESH[k];if(!M.n)continue;M===MESH.world?live.push(M):live.unshift(M);gl.bindBuffer(gl.ARRAY_BUFFER,M.ib);gl.bufferData(gl.ARRAY_BUFFER,M.d.subarray(0,M.n*20),gl.DYNAMIC_DRAW)}
 const drawAll=()=>{for(const M of live){gl.bindVertexArray(M.v);gl.drawArraysInstanced(gl.TRIANGLES,0,M.cnt,M.n)}};
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
 shadowMaps();const world=MESH.world&&MESH.world.n?MESH.world:null;if(shDirty||GFX.sm>1024||(++shTick&1)){gl.viewport(0,0,shSize,shSize);gl.useProgram(pShadow.p);gl.uniformMatrix4fv(pShadow.u.uVP,false,sunVP);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);
  if(shDirty){gl.bindFramebuffer(gl.FRAMEBUFFER,shSF);gl.clear(gl.DEPTH_BUFFER_BIT);if(world){gl.bindVertexArray(world.v);gl.drawArraysInstanced(gl.TRIANGLES,0,world.cnt,1)}shDirty=false}
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,shSF);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,shF);gl.blitFramebuffer(0,0,shSize,shSize,0,0,shSize,shSize,gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,shF);
  for(const M of live)if(M!==world){gl.bindVertexArray(M.v);gl.drawArraysInstanced(gl.TRIANGLES,0,M.cnt,M.n)}gl.disable(gl.POLYGON_OFFSET_FILL)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,R.mf);gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);gl.useProgram(pBg.p);gl.uniform3fv(pBg.u.uA,e.bgA);gl.uniform3fv(pBg.u.uB,e.bgB);bindT(2,noiseT,pBg.u.uN);full();gl.enable(gl.DEPTH_TEST);
 gl.useProgram(pMesh.p);u=pMesh.u;gl.uniformMatrix4fv(u.uVP,false,cam.vp);gl.uniformMatrix4fv(u.uSVP,false,sunVP);
 gl.uniform3fv(u.uCam,cam.eye);gl.uniform3fv(u.uSunD,e.sunN);gl.uniform3fv(u.uSunC,e.sunC);gl.uniform3fv(u.uSky,e.sky);gl.uniform3fv(u.uGnd,e.gnd);gl.uniform3fv(u.uGA,e.gA);gl.uniform3fv(u.uGB,e.gB);gl.uniform3fv(u.uRock,e.rock);gl.uniform3fv(u.uFog,e.bgB);
 gl.uniform1f(u.uT,time);gl.uniform1f(u.uDust,e.dust);gl.uniform1f(u.uWet,e.wet);gl.uniform1f(u.uNight,e.night);
 gl.uniform4fv(u.uRing,ring?ring.p:[0,0,0,0]);gl.uniform3fv(u.uRingC,ring?ring.c:[0,0,0]);bindT(0,shT,u.uSh);bindT(1,fieldT,u.uField);bindT(2,noiseT,u.uN);bindT(3,lmT,u.uLM);gl.uniform1f(u.uTx,1/shSize);gl.uniform1f(u.uLava,e.lava||0);
 frameLights.sort((a,b)=>b[7]-a[7]);const n=Math.min(GFX.l,frameLights.length),lp=new Float32Array(MAXL*4),lc=new Float32Array(MAXL*3);for(let i=0;i<n;i++){const l=frameLights[i];lp.set(l.slice(0,4),i*4);lc.set(l.slice(4,7),i*3)}
 gl.uniform1i(u.uNL,n);gl.uniform4fv(u.uLP,lp);gl.uniform3fv(u.uLC,lc);drawAll();
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 if(PB.n){gl.useProgram(pPart.p);bindT(2,noiseT,pPart.u.uN);gl.uniformMatrix4fv(pPart.u.uVP,false,cam.vp);gl.uniform3f(pPart.u.uR,cam.v[0],cam.v[4],cam.v[8]);gl.uniform3f(pPart.u.uU,cam.v[1],cam.v[5],cam.v[9]);
  gl.bindVertexArray(PB.v);gl.bindBuffer(gl.ARRAY_BUFFER,PB.b);gl.bufferData(gl.ARRAY_BUFFER,PB.d.subarray(0,PB.n*12),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,PB.n)}
 if(RB.n){gl.useProgram(pRib.p);gl.uniformMatrix4fv(pRib.u.uVP,false,cam.vp);gl.uniform3fv(pRib.u.uCam,cam.eye);gl.bindVertexArray(RB.v);gl.bindBuffer(gl.ARRAY_BUFFER,RB.b);gl.bufferData(gl.ARRAY_BUFFER,RB.d.subarray(0,RB.n*11),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,RB.n)}
 gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,R.mf);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,R.sf);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 gl.useProgram(pDn.p);let src=R.st,sw=w,sh=h;R.lv.forEach((l,i)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,l.f);gl.viewport(0,0,l.w,l.h);bindT(0,src,pDn.u.uS);gl.uniform2f(pDn.u.uP,.5/sw,.5/sh);gl.uniform1f(pDn.u.uK,i?0:HDR?.75:.55);full();src=l.t;sw=l.w;sh=l.h});
 gl.useProgram(pUp.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=R.lv.length-1;i>0;i--){const a=R.lv[i],b=R.lv[i-1];gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,b.w,b.h);bindT(0,a.t,pUp.u.uS);gl.uniform2f(pUp.u.uP,1/a.w,1/a.h);full()}gl.disable(gl.BLEND);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(pFin.p);u=pFin.u;bindT(0,R.st,u.uS);bindT(1,R.lv[0].t,u.uB);gl.uniform1f(u.uFx,GFX.aa?0:1);gl.uniform2f(u.uP,1/w,1/h);gl.uniform1f(u.uT,time);gl.uniform1f(u.uExp,e.exp*exp);gl.uniform1f(u.uBl,.34);gl.uniform3fv(u.uTint,e.tint);full();
 for(const M of live)M.n=0;PB.n=RB.n=0;frameLights.length=0}
