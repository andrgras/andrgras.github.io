'use strict';
/* ───────────── sectors ───────────── */
const v3=(h,k=1)=>hex(h).map(v=>v*k);
const MAPS=[
{name:'Harbor Road',path2:[[29,22],[23.5,22],[20.6,15],[24,8.4],[21.4,1.6],[18,-5.4],[19,-11],[19.4,-14.7]],seed:11,style:'city',path:[[-29,10.58],[-21.32,9.56],[-15.36,1.7],[-17.06,-9.56],[-9.22,-16.38],[1.02,-14.32],[4.1,-2.72],[-3.76,7.84],[-3.08,18.08],[6.82,21.5],[15.36,15.36],[13.64,4.1],[18.08,-6.14],[19.44,-14.68]],
 river:[[-5.12,-32.42],[-4.78,-15.36],[-8.52,-1.7],[-11.26,10.24],[-11.94,20.48],[-15.36,32.42]],
 env:{sun:[-.35,.8,.55],sunC:v3(0x6f9be0,.85),sky:v3(0x46607c,1.35),gnd:v3(0x2a2420,1),gA:v3(0x4d5a45),gB:v3(0x6a6650),rock:v3(0x59626b),bgA:v3(0x22384a),bgB:v3(0x070c12),soil:hex(0x4a4038),water:hex(0x24393f),dust:.12,wet:1,night:1.5,lamp:3,exp:1.15,tint:[1,1,1.02],smoke:.5,wx:'rain'}},
{name:'Red Mesa',path2:[[-4,29],[-4,24],[-9.6,19.4],[-7,12],[-11,4.6],[-17,3],[-20.6,8],[-20.6,10.6],[-20.5,13]],seed:29,style:'desert',path:[[29,14.68],[21.16,13.64],[16.38,21.16],[5.8,21.84],[0.34,13.98],[6.82,5.12],[18.08,2.38],[20.48,-9.22],[11.94,-17.74],[2.38,-15.36],[-3.42,-5.46],[-13.3,-6.82],[-20.48,0.68],[-20.48,12.96]],
 env:{sun:[.75,.42,-.35],sunC:v3(0xffbe86,2.7),sky:v3(0x74789c,1),gnd:v3(0x5e4a40,.9),gA:v3(0xa58e70),gB:v3(0x8a7258),rock:v3(0x8c6450),bgA:v3(0x7a6468),bgB:v3(0x1b1825),soil:hex(0x74503f),water:hex(0x1c3947),dust:.75,wet:0,night:.5,lamp:1.3,exp:.95,tint:[1.03,1,.96],smoke:.85,wx:'dust'}},
{name:'Frostline',path2:[[-2,-29],[-2,-22.6],[-7.4,-17.4],[-7,-11.8],[-12.8,-9.4],[-15.4,-3],[-18.8,-1.6],[-21.2,-6.5],[-20.4,-11],[-20.1,-13.3]],seed:53,style:'snow',path:[[29,-19.1],[20.48,-18.42],[12.28,-12.96],[15.36,-3.08],[21.5,5.12],[16.72,15.36],[6.48,19.78],[-1.7,13.3],[1.36,3.42],[-1.02,-6.82],[-9.22,-3.42],[-11.94,8.18],[-20.48,10.24],[-22.18,-1.7],[-20.12,-13.3]],
 river:[[5.12,-32.42],[5.12,-17.06],[7.84,-3.42],[8.52,6.82],[10.92,17.06],[14.68,32.42]],
 env:{sun:[.5,.5,.7],sunC:v3(0xc8d8ff,1.35),sky:v3(0x7d9cc4,.85),gnd:v3(0x46505c,1),gA:v3(0xc3d0da),gB:v3(0xa2b3c2),rock:v3(0x6c7682),bgA:v3(0x5d7890),bgB:v3(0x111a26),soil:hex(0x5a6470),water:hex(0x8fa9b5),dust:.4,wet:.35,night:1,lamp:2.2,exp:.9,tint:[.98,1,1.04],smoke:.8,wx:'snow'}},
{name:'Monsoon Delta',path2:[[17,29],[17,24],[20,18.6],[16.4,12.6],[14,5.6],[13.6,-3],[14.6,-9.6],[18.4,-11.6],[20.7,-8],[21,-3.5],[21.2,.5]],seed:71,style:'jungle',path:[[-29,-11.35],[-21.43,-11.35],[-15.13,-17.65],[-6.3,-18.91],[-1.26,-12.1],[-7.57,-3.53],[-17.65,-0.5],[-20.68,8.83],[-15.13,17.15],[-5.04,19.42],[5.04,21.43],[12.61,16.9],[7.57,10.59],[-2.52,9.33],[-4.54,4.03],[1.26,0.5],[7.57,-0.76],[7.57,-10.72],[12.61,-18.41],[19.42,-16.39],[20.93,-7.57],[21.18,0.5]],
 river:[[-32.78,-6.3],[-21.43,-6.05],[-12.61,-8.83],[-5.04,-8.32],[1.26,-5.55],[7.57,-4.79],[13.87,-3.78],[21.43,-4.29],[32.78,-6.3]],
 env:{sun:[.55,.75,.2],sunC:v3(0xfff0d0,2.1),sky:v3(0x86a6b4,1),gnd:v3(0x4c5a3c,.9),gA:v3(0x566b42),gB:v3(0x737850),rock:v3(0x6b6a55),bgA:v3(0x6f8f90),bgB:v3(0x16241f),soil:hex(0x6b4f38),water:hex(0x4f7a72),dust:.45,wet:.8,night:.4,lamp:1,exp:.86,tint:[1,1.01,.97],smoke:.8,wx:'rain'}},
{name:'Exclusion Zone',both:1,hp:.7,cash:110,seed:97,style:'zone',path:[[29,-17.65],[21.43,-17.65],[13.87,-21.43],[5.04,-18.91],[1.26,-11.35],[-6.3,-7.57],[-15.13,-12.61],[-21.43,-8.83],[-21.43,0],[-15.63,5.04],[-10.47,10.84],[-10.09,13.87],[-10.09,15.89],[-10.09,17.65]],
 path2:[[29,15.13],[21.43,15.13],[15.13,20.17],[7.57,18.41],[7.57,10.09],[15.13,5.04],[13.87,-3.78],[6.3,-5.04],[-0.76,-0.5],[-5.04,6.3],[-9.58,11.35],[-10.09,13.87],[-10.09,15.89],[-10.09,17.65]],
 env:{sun:[-.6,.45,.5],sunC:v3(0xe8e2b0,1.5),sky:v3(0x72826c,.95),gnd:v3(0x40402f,1),gA:v3(0x6e6a48),gB:v3(0x827048),rock:v3(0x66655c),bgA:v3(0x6d7a62),bgB:v3(0x151a14),soil:hex(0x54493a),water:hex(0x1c3947),dust:.55,wet:.3,night:.8,lamp:1.8,exp:.98,tint:[1,1.02,.93],smoke:.75,wx:'ash'}},
{name:'Caldera',seed:131,style:'volcano',path:[[-29,-12.5],[-27.4,-8.6],[-22.02,10.61],[-14.52,18.21],[-4.92,21.57],[4.67,20.45],[12.35,15.49],[16.81,8.1],[17.5,0],[14.72,-7.09],[9.47,-11.87],[3.12,-13.68],[-2.86,-12.55],[-7.3,-9.16],[-9.51,-4.58],[-9.4,-0],[-7.49,3.34],[-5.21,3.72],[-3.87,3],[-2.61,2.02]],
 path2:[[29,12.5],[27.4,8.6],[22.02,-10.61],[14.52,-18.21],[4.92,-21.57],[-4.67,-20.45],[-12.35,-15.49],[-16.81,-8.1],[-17.5,-0],[-14.72,7.09],[-9.47,11.87],[-3.12,13.68],[2.86,12.55],[7.3,9.16],[9.51,4.58],[9.4,0],[7.97,-4.6],[4.6,-7.97],[0,-9.2],[-4.6,-7.97],[-7.97,-4.6],[-7.49,3.34],[-5.21,3.72],[-3.87,3],[-2.61,2.02]],
 river:[[-34,-34],[-25,-26],[-20.4,-20.6],[-17,-14.6],[-12.6,-13.4]],
 env:{lava:1,sun:[.35,.6,.6],sunC:v3(0xffb890,1.25),sky:v3(0x5c5a78,1.05),gnd:v3(0x5a2f22,1),gA:v3(0x4a4446),gB:v3(0x38343a),rock:v3(0x4c4044),bgA:v3(0x43292c),bgB:v3(0x120c12),soil:hex(0x3a2c2c),water:hex(0x2a1208),dust:.45,wet:0,night:1,lamp:1.9,exp:1.12,tint:[1.03,1,.98],smoke:.55,wx:'ember'}}];
['Riverside city at night.','Open desert with long straights.','Frozen valley with tight switchbacks.','Jungle road that keeps crossing a river.','Two full roads, both active from the first wave.','Volcanic island. Two roads spiral in on a base in the middle.'].forEach((n,i)=>MAPS[i].note=n);
const FN=800;let W=null;
const spline=(pts,ds=.1)=>{const raw=[];for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];
  for(let k=0;k<60;k++){const t=k/60,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);raw.push([f(0),f(1)])}}raw.push(pts[pts.length-1]);
 const X=[raw[0][0]],Z=[raw[0][1]];let acc=0;for(let i=1;i<raw.length;i++){let[ax,az]=raw[i-1];const[bx,bz]=raw[i];let L=Math.hypot(bx-ax,bz-az);while(acc+L>=ds){const t=(ds-acc)/L;ax+=(bx-ax)*t;az+=(bz-az)*t;X.push(ax);Z.push(az);L=Math.hypot(bx-ax,bz-az);acc=0}acc+=L}
 return{X,Z,n:X.length,ds,len:(X.length-1)*ds}};
const at=(P,s,off=0)=>{const q=clamp(s/P.ds,0,P.n-1.001),i=q|0,f=q-i,a=Math.max(0,i-3),b=Math.min(P.n-1,i+4);let dx=P.X[b]-P.X[a],dz=P.Z[b]-P.Z[a];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
 return{x:lerp(P.X[i],P.X[i+1],f)+dz*off,z:lerp(P.Z[i],P.Z[i+1],f)-dx*off,dx,dz,yaw:Math.atan2(dx,dz)}};
const fld=(x,z,c)=>{const F=W.F,u=clamp((x/(HALF*2)+.5)*FN-.5,0,FN-1.01),v=clamp((z/(HALF*2)+.5)*FN-.5,0,FN-1.01),i=u|0,j=v|0,f=u-i,g=v-j,o=(j*FN+i)*4+c,r=FN*4;
 return lerp(lerp(F[o],F[o+4],f),lerp(F[o+r],F[o+r+4],f),g)};
const heightAt=(x,z)=>{const rd=fld(x,z,0),rv=fld(x,z,2),b=Math.max(-x,-z),bd=Math.hypot(x-W.base.x,z-W.base.z),st=W.map.style;
 let h=(vnoise(x*.8+5,z*.8)-.5)*.12;const n=vnoise(x*.33+40,z*.33+9),n2=vnoise(x*1.1+3,z*1.1);
 const A=st==='volcano'?4.4:st==='city'?1.1:st==='desert'?4.6:4.2;let k=sst(HALF-5.5,HALF-.5,b);if(st==='desert')h+=A*(Math.floor((k*(.55+n*.9))*4+n2*.35)/4);else h+=A*k*(.35+n*.95)+k*n2*(st==='snow'?.9:.3);
 h*=sst(1.5,4.4,rd)*sst(4.4,6.4,bd);if(W.pads)for(const p of W.pads){const d=Math.hypot(p.x-x,p.z-z);if(d<3)h*=sst(1.5,3,d)}if(rv<2.2)h=Math.min(h,lerp(-.85,Math.max(0,h),sst(1.05,2.1,rv)));return h};
function buildWorld(i){const map=MAPS[i],R=rng(map.seed),P=spline(map.path);
 const e=at(P,P.len),base={x:e.x+e.dx*3.3,z:e.z+e.dz*3.3,yaw:Math.atan2(-e.dx,-e.dz)};
 W={i,map,P,base,F:new Float32Array(FN*FN*4),lamps:[],stacks:[]};const F=W.F;for(let k=0;k<F.length;k+=4){F[k]=F[k+2]=6;F[k+3]=1}
 const splat=(S,ch)=>{const r=Math.ceil(6/(HALF*2)*FN),w=HALF*2/FN;for(let k=0;k<S.n;k+=ch?2:1){const cx=(S.X[k]/(HALF*2)+.5)*FN-.5,cz=(S.Z[k]/(HALF*2)+.5)*FN-.5,ph=Math.cos(k*S.ds/1.7*TAU);
  for(let j=Math.max(0,Math.ceil(cz-r));j<=Math.min(FN-1,cz+r);j++)for(let x=Math.max(0,Math.ceil(cx-r));x<=Math.min(FN-1,cx+r);x++){const d=Math.hypot(x-cx,j-cz)*w,o=(j*FN+x)*4;if(d<F[o+ch]){F[o+ch]=d;if(!ch)F[o+1]=ph}}}};
 splat(P,0);W.P2=null;W.cv=[];for(let k=0;k<P.n;k+=5)W.cv.push([P.X[k],P.Z[k]]);if(map.path2){const Q=spline(map.path2);W.P2=Q;const S={X:[],Z:[],n:0,ds:Q.ds};for(let k=0;k<Q.n;k++)if(fld(Q.X[k],Q.Z[k],0)>.3){S.X.push(Q.X[k]);S.Z.push(Q.Z[k]);S.n++;if(k%5===0)W.cv.push([Q.X[k],Q.Z[k]])}splat(S,0)}if(map.river)splat(spline(map.river),2);
 // flyers cut the corners: heavily smoothed copy of the road
 const smooth=P=>{const X=[],Z=[],r=150;for(let k=0;k<P.n;k++){let sx=0,sz=0,q=Math.min(r,k,P.n-1-k);for(let j=-q;j<=q;j+=2){sx+=P.X[k+j];sz+=P.Z[k+j]}const c=q+1;X.push(sx/c);Z.push(sz/c)}
  const pts=[];for(let k=0;k<P.n;k+=12)pts.push([X[k],Z[k]]);pts.push([X[P.n-1],Z[P.n-1]]);return spline(pts)};W.A=smooth(P);W.A2=W.P2?smooth(W.P2):null;
 // pads: greedy pick of the best road coverage
 const cover=(x,z,r)=>{let c=0;for(const q of W.cv)if((q[0]-x)**2+(q[1]-z)**2<r*r)c+=.5;return c};W.cover=cover;
 const bg=(x,z)=>xf(trs(base.x,0,base.z,base.yaw),x,0,z);W.guns=[bg(-2.45,4.2),bg(2.45,4.2)];const cand=[];for(let x=2.5-HALF;x<=HALF-2.5;x+=.5)for(let z=2.5-HALF;z<=HALF-2.5;z+=.5){const rd=fld(x,z,0);if(rd<2.75||rd>4||fld(x,z,2)<2.9||heightAt(x,z)>.13)continue;if(W.guns.some(g=>Math.hypot(g[0]-x,g[2]-z)<2.7)||Math.hypot(x-base.x,z-base.z)<5.8||Math.hypot(x-P.X[0],z-P.Z[0])<4.5||W.P2&&Math.hypot(x-W.P2.X[0],z-W.P2.Z[0])<4.5)continue;cand.push([x,z,cover(x,z,6)])}
 const PD=[];while(PD.length<26){let b=null,bs=-1e9;for(const c of cand){let s=c[2];let ok=1;for(const p of PD){const d=Math.hypot(p.x-c[0],p.z-c[1]);if(d<4){ok=0;break}s-=9*Math.exp(-d*d/30)}if(ok&&s>bs){bs=s;b=c}}if(!b)break;PD.push({x:b[0],z:b[1],i:PD.length,tower:null})}W.pads=PD;
 // static geometry
 const mb=new MB(),blk=[];const free=(x,z,r,road=1.55)=>{if(Math.abs(x)+r>HALF-.1||Math.abs(z)+r>HALF-.1||fld(x,z,0)<road+r||fld(x,z,2)<1.7+r||Math.hypot(x-base.x,z-base.z)<4.9+r||Math.hypot(x-P.X[0],z-P.Z[0])<3+r||W.P2&&Math.hypot(x-W.P2.X[0],z-W.P2.Z[0])<3+r)return false;
  for(const p of W.pads)if(Math.hypot(p.x-x,p.z-z)<1.65+r)return false;for(const b of blk)if(Math.hypot(b[0]-x,b[1]-z)<b[2]+r)return false;return true};
 const occl=(x,z,r,k=.45)=>{const w=HALF*2/FN,q=r*1.7,cx=(x/(HALF*2)+.5)*FN,cz=(z/(HALF*2)+.5)*FN,n=q/w;for(let j=Math.max(0,cz-n|0);j<Math.min(FN,cz+n);j++)for(let a=Math.max(0,cx-n|0);a<Math.min(FN,cx+n);a++){const d=Math.hypot(a-cx,j-cz)*w;const o=(j*FN+a)*4+3;F[o]=Math.min(F[o],lerp(k,1,sst(r*.6,q,d)))}};
 for(const g of W.guns)blk.push([g[0],g[2],1.1]);const claim=(x,z,r)=>{blk.push([x,z,r]);occl(x,z,r)};
 for(const p of W.pads)occl(p.x,p.z,1.3);
 const en=map.env,vary=(c,k=.25)=>{const q=1-k/2+R()*k;return c.map(v=>v*q)};
 const props={
  house(x,z,s,h){const y=heightAt(x,z)-.4,ry=(R()<.5?0:PI/2),w=s*1.25,d=s*(.9+R()*.4),c=vary([[.16,.17,.18],[.2,.15,.12],[.12,.15,.18],[.2,.19,.16]][R()*4|0],.4);mb.box(x,y,z,w,h+.4,d,c,{ry,m:4}).box(x,y+h+.4,z,w+.08,.1,d+.08,C.sd,{ry}).box(x+w*.15,y+h+.45,z,.3,.25,.3,C.cd,{ry});if(h>3)mb.box(x-w*.2,y+h+.45,z+.1,.03,.9,.03,C.dk).box(x-w*.2,y+h+1.33,z+.1,.07,.07,.07,C.rd,{e:4});
   if(h>2.4&&R()<.6){const a=R()<.5?C.cy:C.or;mb.box(x+(ry?d/2+.03:0),y+h*.72,z+(ry?0:d/2+.03),ry?.04:w*.6,.28,ry?w*.6:.04,a,{e:1.3})}},
  cont(x,z,s){const ry=R()*PI,y=heightAt(x,z);const cs=[0x9c4a2c,0x2f5f7a,0x6f7a3a,0x8a8f90,0xb0803a];mb.box(x,y,z,.72,.68,1.7,vary(hex(cs[R()*5|0])),{ry});if(R()<.5)mb.box(x,y+.68,z,.72,.68,1.7,vary(hex(cs[R()*5|0])),{ry:ry+.1})},
  car(x,z){const y=heightAt(x,z),ry=R()*TAU,c=vary(hex([0x8c8f92,0x5a2f28,0x2c4456,0x3d4038][R()*4|0]));mb.M=trs(x,y,z,ry);mb.box(0,.1,0,.46,.17,1.05,c).box(0,.27,-.05,.4,.16,.55,C.gl,{tx:.82,tz:.7,m:6});for(const a of[-.23,.23])for(const b of[-.33,.33])mb.wheel(a,.1,b,.1,.08,C.bk);mb.M=null},
  pine(x,z,s){const y=heightAt(x,z)-.05,sn=map.style==='snow',c=vary(hex(sn?0x3f5a50:0x2f4a38),.4);mb.cyl(x,y,z,.08*s,.05*s,.5*s,5,hex(0x4a3527));for(let k=0;k<3;k++)mb.cyl(x,y+(.35+k*.42)*s,z,(.55-k*.13)*s,.02,.72*s,7,k===2&&sn||sn&&R()<.35?hex(0xd5e0e8):c,{a0:R()*3})},
  tree(x,z,s){const y=heightAt(x,z)-.05;mb.cyl(x,y,z,.09*s,.06*s,.8*s,5,hex(0x4a3b2c));for(let k=0;k<3;k++)mb.ball(x+(R()-.5)*.5*s,y+(.9+R()*.4)*s,z+(R()-.5)*.5*s,(.34+R()*.14)*s,vary(hex(0x44583a),.5),{n:6,k:4,j:.3,r:R})},
  rock(x,z,s){const y=heightAt(x,z);mb.ball(x,y+.05*s,z,.55*s,vary(en.rock),{n:6,k:4,j:.5,r:R,sy:.7})},
  mesa(x,z,s){const y=heightAt(x,z)-.3;let r=s,yy=y;for(let k=0;k<3;k++){const h=(.5+R()*.5)*s;mb.cyl(x,yy,z,r,r*.86,h,8,vary(en.rock,.35),{a0:R()*3});yy+=h;r*=.8}},
  cactus(x,z,s){const y=heightAt(x,z),c=hex(0x4d6340);mb.cyl(x,y,z,.09*s,.08*s,.9*s,6,c).box(x+.16*s,y+.4*s,z,.26*s,.09*s,.09*s,c).cyl(x+.27*s,y+.4*s,z,.06*s,.05*s,.32*s,5,c)},
  jack(x,z){const y=heightAt(x,z)+.18,a=R()*3;for(let k=0;k<3;k++)mb.box(x,y-.03,z,.06,.06,.6,C.sd,{ry:a+k*2.1,rx:.7});},
  pump(x,z){const y=heightAt(x,z),ry=R()*TAU;mb.M=trs(x,y,z,ry);mb.box(0,0,0,.7,.12,1.7,C.cd).box(0,.1,-.1,.12,1.1,.5,C.sd,{tz:.25}).box(0,1.15,.1,.12,.12,1.5,C.er,{rx:.2}).box(0,.85,.85,.16,.4,.16,C.er).box(0,.1,-.7,.4,.4,.3,C.sd);mb.M=null},
  tank(x,z,s){const y=heightAt(x,z);mb.cyl(x,y,z,.8*s,.8*s,1.2*s,12,vary(C.cn)).cyl(x,y+1.2*s,z,.8*s,.1,.18*s,12,C.cd).cyl(x,y+.7*s,z,.815*s,.815*s,.12*s,12,C.er)},
  pylon(x,z,s){const y=heightAt(x,z);for(const a of[-1,1])for(const b of[-1,1])mb.box(x+a*.28*s,y,z+b*.28*s,.05,3.4*s,.05,C.st,{rz:a*.075,rx:-b*.075});for(const k of[1.1,2,2.9])mb.box(x,y+k*s,z,1.5*s-(k-1)*.2,.05,.05,C.st);mb.box(x,y+3.35*s,z,.08,.08,.08,C.rd,{e:4})}};
 Object.assign(props,{
  palm(x,z,s){const y=heightAt(x,z)-.05,a=R()*TAU,c=vary(hex(0x5d8a3c),.4);mb.cyl(x,y,z,.08*s,.05*s,1.5*s,5,hex(0x7a6042),{rx:Math.cos(a)*.12,rz:Math.sin(a)*.12});const tx=x-Math.sin(a)*.18*s,tz=z+Math.cos(a)*.18*s;for(let k=0;k<7;k++){const q=a+k*.9;mb.box(tx+Math.sin(q)*.36*s,y+1.34*s,tz+Math.cos(q)*.36*s,.17*s,.03,.85*s,c,{ry:q,rx:.42})}},
  hut(x,z){const y=heightAt(x,z),ry=R()*PI;mb.M=trs(x,y,z,ry);for(const a of[-.55,.55])for(const b of[-.45,.45])mb.box(a,-.1,b,.08,.5,.08,C.dk);mb.box(0,.35,0,1.4,.08,1.2,hex(0x7a5a3c)).box(0,.43,0,1.1,.6,.9,hex(0x8a6a48)).box(0,.6,.46,.25,.22,.02,C.or,{e:.9}).box(0,1.02,0,1.7,.5,1.4,hex(0xa89058),{tx:.1,tz:.6});mb.M=null},
  cool(x,z,s){const y=heightAt(x,z)-.2,r=[1,.8,.68,.66,.72];for(let k=0;k<4;k++)mb.cyl(x,y+k*.62*s,z,r[k]*s,r[k+1]*s,.62*s,16,C.cn,k<3?{}:{ct:C.bk});mb.cyl(x,y+2.1*s,z,.70*s,.71*s,.12*s,16,C.er);W.stacks.push([x,y+2.5*s,z,s])},
  barrels(x,z){const y=heightAt(x,z);for(let k=0;k<4;k++){const a=k*1.7+R(),q=.1+R()*.28;mb.cyl(x+Math.cos(a)*q,y,z+Math.sin(a)*q,.12,.12,.34,8,k&1?C.ye:C.od).cyl(x+Math.cos(a)*q,y+.13,z+Math.sin(a)*q,.123,.123,.07,8,C.gr,{e:k===0?1.6:.2})}},
  dead(x,z,s){const y=heightAt(x,z)-.05,c=vary(hex(0x5a4c3c));mb.cyl(x,y,z,.08*s,.03*s,1.3*s,5,c);for(let k=0;k<5;k++){mb.cyl(x,y+(.5+k*.15)*s,z,.035*s,.01,.55*s,4,c,{ry:R()*TAU,rx:.8})}}});
 const depth=(x,z)=>(x+z)/(2*HALF);// -1 back … 1 front
 const scatter=(n,fn,r0,r1,road,cond)=>{for(let k=0,c=0;k<n*14&&c<n;k++){const r=lerp(r0,r1,R()),x=(R()*2-1)*HALF,z=(R()*2-1)*HALF;if(cond&&!cond(x,z))continue;if(!free(x,z,r,road))continue;claim(x,z,r);fn(x,z,r);c++}};
 // tunnel mouth the convoy comes out of
 W.gates=[];for(const P of W.P2?[W.P,W.P2]:[W.P]){const p=at(P,.9);mb.M=trs(p.x,0,p.z,p.yaw);for(const s of[-1,1])mb.box(s*1.85,-.2,-.1,.7,3.1,2.2,C.cd).box(s*1.45,2.2,1.03,.18,.12,.05,C.rd,{e:3});mb.box(0,2.7,-.1,4.4,.55,2.4,C.cn).box(0,0,-1.15,3,2.8,.1,C.bk);for(let k=0;k<7;k++)mb.box(-1.8+k*.6,2.78,1.105,.3,.32,.02,k&1?C.dk:C.ye);mb.M=null;W.gates.push({x:p.x+p.dx*1.2,z:p.z+p.dz*1.2,m:trs(p.x,0,p.z,p.yaw)});blk.push([p.x,p.z,2.6])}
 // lamps
 const lit=[];for(const P of W.P2?[W.P,W.P2]:[W.P])for(let s=6,k=0;s<P.len-3;s+=8,k++){const sd=k&1?1:-1,p=at(P,s,sd*1.62);let ok=fld(p.x,p.z,2)>2.3&&fld(p.x,p.z,0)>1.5;for(const q of W.pads)if(Math.hypot(q.x-p.x,q.z-p.z)<1.55)ok=false;for(const q of lit)if(Math.hypot(q[0]-p.x,q[1]-p.z)<3.5)ok=false;if(!ok)continue;lit.push([p.x,p.z]);
  mb.M=trs(p.x,0,p.z,p.yaw-sd*PI/2);mb.cyl(0,0,0,.05,.035,2.3,5,C.sd).box(0,2.26,.3,.05,.05,.65,C.sd).box(0,2.2,.6,.14,.06,.3,C.dk).box(0,2.18,.6,.1,.03,.24,[1,.62,.28],{e:7});mb.M=null;blk.push([p.x,p.z,.3]);const c=at(P,s,sd*1.05);W.lamps.push([c.x,2.0,c.z])}
 const near1=(x,z)=>{for(let k=0;k<W.P.n;k+=2)if((W.P.X[k]-x)**2+(W.P.Z[k]-z)**2<.12)return true;return false};
 // bridge decks
 if(map.river)for(const P of W.P2?[W.P,W.P2]:[W.P]){let a=-1;for(let k=0;k<=P.n;k++){const wet=k<P.n&&!(P===W.P2&&near1(P.X[k],P.Z[k]))&&fld(P.X[k],P.Z[k],2)<2.35;if(wet&&a<0)a=k;if(!wet&&a>=0){for(let j=a;j<k;j+=4){const p=at(P,(j+2)*P.ds);mb.M=trs(p.x,0,p.z,p.yaw);mb.box(0,-.34,0,2.75,.36,.5,C.cd,{m:2});for(const s of[-1,1])mb.box(s*1.42,-.4,0,.18,.72,.52,C.cn);mb.M=null}for(const q of[a+7,k-7]){const p=at(P,q*P.ds);mb.box(p.x,-1.1,p.z,2.2,.85,.4,C.cd,{ry:p.yaw})}a=-1}}}
 // base
 {mb.M=trs(base.x,0,base.z,base.yaw);const B=mb;B.box(0,-.1,0,6.5,.16,6.5,C.cd);
  for(let k=0;k<9;k++){const q=-3+k*.75;B.box(q,.05,-3.1,.7,.7,.5,C.tan,{tx:.92,tz:.9});B.box(-3.1,.05,q,.5,.7,.7,C.tan,{tx:.9,tz:.92}).box(3.1,.05,q,.5,.7,.7,C.tan,{tx:.9,tz:.92});if(Math.abs(q)>1.4)B.box(q,.05,3.1,.7,.7,.5,C.tan,{tx:.92,tz:.9})}
  for(const s of[-1,1])B.box(s*1.35,.05,3.1,.32,1.7,.5,C.cn).box(s*1.35,1.75,3.1,.2,.1,.3,C.lm,{e:3});
  B.box(-.5,.05,-1.5,3,1.15,1.9,C.st).box(-.5,.62,-.54,2.5,.24,.03,C.cy,{e:1.6}).box(-.9,1.2,-1.6,1.7,.75,1.3,C.sd,{tx:.92,tz:.9}).box(-.9,1.5,-.94,1.3,.22,.03,C.or,{e:1.8,rx:-.09}).box(.4,1.2,-1.9,.5,.3,.5,C.cd);
  B.cyl(1.7,.06,.9,1.25,1.25,.05,20,C.sd).cyl(1.7,.1,.9,1.05,1.05,.02,20,C.ye).cyl(1.7,.105,.9,.95,.95,.025,20,C.sd).box(1.5,.12,.9,.12,.02,.8,C.wh).box(1.9,.12,.9,.12,.02,.8,C.wh).box(1.7,.12,.9,.4,.02,.12,C.wh);
  for(const[a,b]of[[-2.2,1.5],[-1.4,1.5]])B.cyl(a,.05,b,.33,.33,.85,10,C.cn).cyl(a,.45,b,.34,.34,.1,10,C.lm,{e:.5});
  for(const a of[-1,1])for(const b of[-1,1])B.box(2.3+a*.2,.05,-2.2+b*.2,.05,4.6,.05,C.st,{rz:a*.035,rx:-b*.035});for(let k=0;k<5;k++)B.box(2.3,.8+k*.85,-2.2,.42-k*.06,.04,.42-k*.06,C.st);B.box(2.3,4.6,-2.2,.03,.7,.03,C.wh);
  for(const s of[-1,1])B.cyl(s*2.75,.05,2.75,.06,.05,2.7,5,C.sd).box(s*2.75,2.65,2.75,.5,.26,.12,C.dk).box(s*2.75,2.68,2.83,.42,.2,.03,[.8,.95,1],{e:6});mb.M=null;
  const g=(x,y,z)=>xf(trs(base.x,0,base.z,base.yaw),x,y,z);W.dish=g(-.95,1.93,-1.6);W.bm=trs(base.x,0,base.z,base.yaw);W.mast=g(2.3,5.3,-2.2);W.flood=[g(-2.6,2.4,3.6),g(2.6,2.4,3.6)];W.win=g(-.5,1,.6);W.heliM=mul(trs(base.x,0,base.z,base.yaw),trs(1.7,.45,.9,.6,0,0,.85));occl(base.x,base.z,4,.7)}
 // sector dressing
 if(map.style==='city'){for(const s of[1.35,1.15,1,.85])scatter(22,(x,z,r)=>props.house(x,z,r*1.2,Math.max(1,lerp(1.2,6.4,sst(-.05,-.95,depth(x,z)))*(.65+R()*.6))),s*.85,s,1.8,(x,z)=>depth(x,z)<-.28||(Math.max(x,z)>HALF-3&&depth(x,z)<.35));
  scatter(26,props.cont,1,1,1.7,(x,z)=>depth(x,z)>.1);scatter(14,props.car,.6,.6,1.5);scatter(3,(x,z)=>props.tank(x,z,.9),1,1,1.9,(x,z)=>depth(x,z)>.2);scatter(105,(x,z)=>props.tree(x,z,.8+R()*.5),.45,.6,1.6);scatter(30,(x,z)=>props.rock(x,z,.4),.25,.3,1.6)}
 if(map.style==='desert'){scatter(26,props.mesa,1,2.2,2.4,(x,z)=>depth(x,z)<-.35);scatter(14,props.pump,1.05,1.05,1.8,(x,z)=>depth(x,z)>-.5);scatter(6,(x,z)=>props.tank(x,z,.9),1,1,1.8);scatter(3,(x,z)=>props.pylon(x,z,1),.7,.7,1.8,(x,z)=>depth(x,z)<.4);scatter(10,props.car,.6,.6,1.5);scatter(72,(x,z)=>props.cactus(x,z,.7+R()*.5),.35,.4,1.6);scatter(135,(x,z,r)=>props.rock(x,z,r*1.7),.2,.6,1.6)}
 if(map.style==='snow'){scatter(270,(x,z)=>props.pine(x,z,.75+R()*.6),.5,.62,1.65);scatter(69,(x,z,r)=>props.rock(x,z,r*1.7),.25,.6,1.6);scatter(12,(x,z)=>props.house(x,z,1.1,1.1+R()*.5),1.15,1.15,1.8);scatter(3,(x,z)=>props.pylon(x,z,1),.7,.7,1.8,(x,z)=>depth(x,z)<.3);scatter(9,props.car,.6,.6,1.5)}
 if(map.style==='volcano'){const vent=(x,z,s)=>{const y=heightAt(x,z)-.4,c=vary(en.rock,.2);mb.cyl(x,y,z,2.1*s,1.35*s,1.5*s,10,c).cyl(x,y+1.5*s,z,1.35*s,.7*s,1.5*s,10,vary(en.rock,.2)).cyl(x,y+2.9*s,z,.62*s,.62*s,.12*s,10,[1,.34,.07],{e:3.2});for(let k=0;k<5;k++){const a=R()*TAU;mb.box(x+Math.cos(a)*1.05*s,y+1.2*s,z+Math.sin(a)*1.05*s,.1*s,1.7*s,.05,[1,.3,.05],{ry:-a+PI/2,rx:-.45,e:1.6})}W.stacks.push([x,y+3.2*s,z,s])};
  scatter(2,(x,z)=>vent(x,z,1.5),2.6,2.6,1.8,(x,z)=>depth(x,z)<-.3);scatter(3,(x,z)=>vent(x,z,.8),1.8,1.8,1.8,(x,z)=>Math.hypot(x,z)>25);scatter(130,(x,z,r)=>props.rock(x,z,r*1.8),.2,.75,1.6);scatter(60,(x,z)=>props.dead(x,z,.7+R()*.5),.35,.45,1.6);scatter(8,(x,z)=>props.tank(x,z,.9),1,1,1.8);scatter(8,(x,z)=>props.house(x,z,1,1+R()*.6),1.1,1.1,1.8);scatter(7,props.car,.6,.6,1.5);scatter(5,(x,z)=>props.pylon(x,z,1),.7,.7,1.8,(x,z)=>depth(x,z)<.3)}
 if(map.style==='jungle'){scatter(9,(x,z)=>props.hut(x,z),1.1,1.1,1.8);scatter(180,(x,z)=>props.tree(x,z,.95+R()*.7),.5,.7,1.65);scatter(105,(x,z)=>props.palm(x,z,.9+R()*.6),.4,.5,1.6);scatter(39,(x,z,r)=>props.rock(x,z,r*1.6),.25,.5,1.6);scatter(9,props.car,.6,.6,1.5)}
 if(map.style==='zone'){scatter(3,(x,z)=>props.cool(x,z,1.9),2.3,2.3,2.2,(x,z)=>depth(x,z)<-.3);scatter(3,(x,z)=>props.cool(x,z,1.2),1.5,1.5,2,(x,z)=>depth(x,z)<-.05);scatter(18,(x,z,r)=>props.house(x,z,r*1.15,Math.max(.9,lerp(1.1,3.2,sst(.1,-.8,depth(x,z))))),.9,1.15,1.8);scatter(24,props.barrels,.5,.5,1.6);scatter(9,(x,z)=>props.pylon(x,z,1),.7,.7,1.8,(x,z)=>depth(x,z)<.4);scatter(8,(x,z)=>props.tank(x,z,.9),1,1,1.8);scatter(21,props.car,.6,.6,1.5);scatter(120,(x,z)=>props.dead(x,z,.8+R()*.6),.35,.5,1.6);scatter(60,(x,z,r)=>props.rock(x,z,r*1.5),.2,.45,1.6)}
 scatter(30,props.jack,.35,.35,1.42);
 // terrain
 const NQ=200,st=HALF*2/NQ,H=[];for(let j=0;j<=NQ;j++)for(let k=0;k<=NQ;k++)H.push(heightAt(-HALF+k*st,-HALF+j*st));
 const hv=(k,j)=>H[clamp(j,0,NQ)*(NQ+1)+clamp(k,0,NQ)],vt=(k,j)=>{const n=norm([hv(k-1,j)-hv(k+1,j),st*2,hv(k,j-1)-hv(k,j+1)]);mb.v.push(-HALF+k*st,hv(k,j),-HALF+j*st,n[0],n[1],n[2],1,1,1,0,1)};
 for(let j=0;j<NQ;j++)for(let k=0;k<NQ;k++)for(const[a,b]of[[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]])vt(k+a,j+b);
 const wy=-.42,skirt=(x0,z0,x1,z1,h0,h1,nx,nz)=>{const c=en.soil,q=(p,m,cc)=>{for(const t of[0,1,2,0,2,3])mb.v.push(...p[t],nx,0,nz,...cc,0,m)};q([[x0,h0,z0],[x1,h1,z1],[x1,-5.5,z1],[x0,-5.5,z0]],5,c);
  if(map.river&&(h0<wy||h1<wy))q([[x0,wy,z0],[x1,wy,z1],[x1,Math.min(h1,wy),z1],[x0,Math.min(h0,wy),z0]],0,en.water)};
 for(let k=0;k<NQ;k++){const a=-HALF+k*st,b=a+st;skirt(a,HALF,b,HALF,hv(k,NQ),hv(k+1,NQ),0,1);skirt(HALF,a,HALF,b,hv(NQ,k),hv(NQ,k+1),1,0);skirt(a,-HALF,b,-HALF,hv(k,0),hv(k+1,0),0,-1);skirt(-HALF,a,-HALF,b,hv(0,k),hv(0,k+1),-1,0)}
 if(map.river)for(let j=0;j<NQ;j++)for(let k=0;k<NQ;k++)if(Math.min(hv(k,j),hv(k+1,j),hv(k,j+1),hv(k+1,j+1))<wy)for(const[a,b]of[[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]])mb.v.push(-HALF+(k+a)*st,wy,-HALF+(j+b)*st,0,1,0,...en.water,0,3);
 addMesh('world',mb);setEnv(en);{const L=[...W.lamps.map(l=>[l[0],l[1],l[2],5.6,[1,.58,.24],en.lamp]),...W.flood.map(l=>[l[0],l[1],l[2],6,[.72,.86,1],en.lamp*1.1]),[...W.win,4,[.5,.8,1],1.2]];if(en.lava&&map.river){const S=spline(map.river,.5);for(let k=0;k<S.n;k+=3)if(Math.abs(S.X[k])<HALF&&Math.abs(S.Z[k])<HALF)L.push([S.X[k],.7,S.Z[k],5.2,[1,.34,.08],1.7])}bakeLights(L)}gl.bindTexture(gl.TEXTURE_2D,fieldT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,FN,FN,0,gl.RGBA,gl.FLOAT,F);
 for(const[p,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,p,v)}
