'use strict';
/* ───────────── models (all original, built from primitives; units face +Z) ───────────── */
const C={st:hex(0x5d6a70),sd:hex(0x353f45),dk:hex(0x1b2125),ol:hex(0x667052),od:hex(0x454d39),cn:hex(0x8b8f8c),cd:hex(0x63686a),wh:hex(0xc9d0cf),ye:hex(0xe0b13a),
 lm:hex(0xc9ee4e),en:hex(0x7a6c66),ed:hex(0x453d3c),er:hex(0xa03c2c),rd:hex(0xff4a30),gl:hex(0x18262e),cy:hex(0x7fd4ff),tan:hex(0xa58a62),or:hex(0xff9a3c),pu:hex(0xb48cff),gr:hex(0x5dff9a),sk:hex(0xb98a6a),bk:hex(0x0e1113)};
function buildModels(){let b;const add=(n,f)=>{b=new MB();f(b);addMesh(n,b)};
 add('pad',b=>{b.cyl(0,-.1,0,1.3,1.22,.2,8,C.cd,{ct:C.cn}).cyl(0,.1,0,.95,.95,.03,8,C.cd);for(let i=0;i<8;i++){const a=i/8*TAU;b.box(Math.cos(a)*1.07,.1,Math.sin(a)*1.07,.12,.015,.34,i&1?C.ye:C.dk,{ry:-a})}});
 add('padon',b=>{for(let i=0;i<24;i++){const a=i/24*TAU;b.box(Math.cos(a)*1.4,.04,Math.sin(a)*1.4,.05,.05,.24,C.lm,{ry:-a,e:2.4})}});
 for(let l=1;l<4;l++){
  // autocannon
  add('gun_b'+l,b=>{b.cyl(0,.1,0,.72,.55,.32,8,C.sd).cyl(0,.42,0,.4,.36,.2+.12*l,8,C.st);if(l>1)for(let i=0;i<4;i++){const a=i*PI/2+PI/4;b.box(Math.cos(a)*.66,.1,Math.sin(a)*.66,.3,.45,.16,C.ol,{ry:-a+PI/2,tz:.6})}});
  add('gun_t'+l,b=>{const w=.5+.08*l;b.box(0,0,-.08,w,.4,.7,C.ol,{tx:.8,tz:.85}).box(0,.4,-.2,.2,.16,.24,C.sd).box(0,.45,-.07,.12,.06,.03,C.lm,{e:3}).box(-w/2-.08,.04,-.1,.16,.28,.36,C.sd).box(w/2+.08,.04,-.1,.16,.28,.36,C.od);if(l>2)b.cyl(0,.4,-.36,.02,.01,.5,4,C.dk)});
  add('gun_g'+l,b=>{const xs=l<2?[0]:l<3?[-.13,.13]:[-.17,.17];for(const x of xs){b.box(x,-.07,.1,.13,.14,.3,C.sd);if(l<3)b.cyl(x,0,.3,.045,.035,.75,6,C.dk,{rx:PI/2}).cyl(x,0,.98,.06,.06,.12,6,C.sd,{rx:PI/2});else for(let i=0;i<4;i++){const a=i*PI/2;b.cyl(x+Math.cos(a)*.05,Math.sin(a)*.05,.3,.025,.025,.8,5,C.dk,{rx:PI/2})}}});
  // howitzer
  add('art_b'+l,b=>{b.cyl(0,.1,0,.88,.78,.22,8,C.sd).cyl(0,.32,0,.55,.5,.16,10,C.st);for(let i=0;i<3+l;i++){const a=PI+(-.5+i/(2+l))*2.4;b.box(Math.sin(a)*1,.1,Math.cos(a)*1,.42,.26,.2,C.tan,{ry:a,tx:.85,tz:.7})}});
  add('art_t'+l,b=>{b.box(0,0,-.15,.75+.05*l,.42,.9,C.ol,{tx:.82,tz:.8}).box(-.3,.1,.2,.12,.42,.35,C.od).box(.3,.1,.2,.12,.42,.35,C.od).box(0,.42,-.35,.3,.08,.2,C.sd);if(l>1)b.box(.32,.42,-.3,.16,.2,.3,C.sd);if(l>2)b.box(-.3,.42,-.35,.2,.05,.05,C.lm,{e:3})});
  add('art_g'+l,b=>{const r=.08+.018*l,L=1.1+.18*l;b.box(0,-.13,-.2,.28,.28,.5,C.sd).cyl(0,0,.2,r*1.25,r,L,8,C.st,{rx:PI/2}).cyl(0,0,.2+L,r*1.7,r*1.7,.18,8,C.dk,{rx:PI/2}).cyl(0,.14,.1,.04,.04,.55,6,C.dk,{rx:PI/2})});
  // SAM
  add('sam_b'+l,b=>{b.cyl(0,.1,0,.8,.66,.28,6,C.sd).cyl(0,.38,0,.3,.24,.42,8,C.st).box(.62,.1,-.42,.34,.42,.34,C.od).box(.62,.4,-.245,.2,.05,.02,C.lm,{e:3})});
  add('sam_t'+l,b=>{b.box(0,-.1,0,.3,.3,.3,C.sd);const n=l<3?2:3,h=l<2?1:2;for(const s of[-1,1]){b.box(s*.38,-.2,-.05,.4,.24+.2*h,1,C.ol);for(let j=0;j<h;j++)for(let i=0;i<2;i++)b.cyl(s*.38+(i-.5)*.18,-.06+j*.2,.45,.07,.07,.05,8,C.dk,{rx:PI/2}).cyl(s*.38+(i-.5)*.18,-.06+j*.2,.44,.05,.02,.1,6,C.er,{rx:PI/2})}b.cyl(0,.2,0,.05,.05,.2,6,C.dk)});
  add('sam_r'+l,b=>{b.box(0,0,0,.5+.1*l,.2,.06,C.wh,{rx:-.2}).box(0,.02,-.06,.12,.12,.1,C.dk)});
  // arc emitter
  add('arc_b'+l,b=>{b.cyl(0,.1,0,.78,.62,.24,8,C.sd).cyl(0,.34,0,.2,.13,1+.25*l,8,C.st);for(let i=0;i<2+l;i++)b.cyl(0,.48+i*.24,0,.34-i*.03,.34-i*.03,.09,10,C.wh);for(let i=0;i<3;i++){const a=i/3*TAU;b.box(Math.cos(a)*.55,.3,Math.sin(a)*.55,.16,.4+.1*l,.16,C.od,{ry:-a}).box(Math.cos(a)*.55,.7+.1*l,Math.sin(a)*.55,.1,.06,.1,C.cy,{ry:-a,e:2.5})}});
  add('arc_t'+l,b=>{b.ball(0,0,0,.2+.04*l,C.cy,{e:2.2});for(let i=0;i<2+l;i++){const a=i/(2+l)*TAU;b.box(Math.cos(a)*(.34+.04*l),-.12,Math.sin(a)*(.34+.04*l),.05,.3,.16,C.st,{ry:-a})}});
  // railgun
  add('rail_b'+l,b=>{b.cyl(0,.1,0,.85,.7,.26,6,C.sd).cyl(0,.36,0,.36,.3,.5,6,C.st).box(-.6,.1,-.35,.32,.5,.5,C.od).box(-.6,.3,-.09,.2,.08,.02,C.cy,{e:3})});
  add('rail_g'+l,b=>{const L=1.5+.25*l;b.box(0,-.18,-.35,.42+.04*l,.4,.8,C.ol,{tx:.8,tz:.85}).box(0,.22,-.3,.12,.12,.36,C.dk);for(const s of[-1,1])b.box(s*.12,-.1,L/2,.08,.2,L,C.sd).box(s*.075,-.03,L/2,.015,.06,L*.94,C.cy,{e:1.6});for(let i=0;i<1+l;i++)b.box(0,-.15,.35+i*.42,.4,.3,.08,C.st)});
  // flame turret
  add('flm_b'+l,b=>{b.cyl(0,.1,0,.74,.6,.26,8,C.sd).cyl(0,.36,0,.34,.3,.2,8,C.st);for(let i=0;i<1+l;i++){const a=2.2+i*.75;b.cyl(Math.sin(a)*.72,.1,Math.cos(a)*.72,.15,.15,.5,8,C.er).cyl(Math.sin(a)*.72,.6,Math.cos(a)*.72,.15,.05,.09,8,C.sd)}});
  add('flm_t'+l,b=>{const w=.36+.06*l;b.box(0,0,-.1,w,.32,.6,C.ol,{tx:.8,tz:.85});for(const x of l<3?[0]:[-.12,.12])b.cyl(x,.17,.2,.06,.06,.6,7,C.dk,{rx:PI/2}).cyl(x,.17,.78,.06,.12,.16,8,C.st,{rx:PI/2}).ball(x,.1,.9,.035,C.or,{e:5,n:5,k:3});b.cyl(-w/2-.08,.02,-.1,.09,.09,.34,7,C.er).cyl(w/2+.08,.02,-.1,.09,.09,.34,7,C.er)});
  // laser
  add('las_b'+l,b=>{b.cyl(0,.1,0,.8,.62,.3,6,C.sd).cyl(0,.4,0,.26,.2,.55,8,C.wh);for(let i=0;i<3;i++){const a=i/3*TAU+.5;b.box(Math.cos(a)*.52,.3,Math.sin(a)*.52,.12,.5+.08*l,.3,C.st,{ry:-a,tz:.6}).box(Math.cos(a)*.59,.42,Math.sin(a)*.59,.02,.22,.1,C.rd,{ry:-a,e:2})}});
  add('las_t'+l,b=>{const r=.2+.035*l;b.box(0,-r,-.18,r*2.1,r*2,.5,C.wh,{tx:.8,tz:.8}).cyl(0,0,.05,r,r*.85,.42,10,C.sd,{rx:PI/2}).cyl(0,0,.46,r*.7,r*.7,.03,10,C.rd,{rx:PI/2,e:3.5});for(let i=0;i<l;i++)b.cyl(0,0,.12+i*.11,r*1.18,r*1.18,.05,10,C.st,{rx:PI/2})});
  // rocket launcher
  add('mrl_b'+l,b=>{b.box(0,.1,0,1.1,.3,1.5,C.od,{tx:.92,tz:.92});for(const x of[-.55,.55])for(const z of[-.45,0,.45])b.wheel(x,.24,z,.17,.14,C.bk);for(const s of[-1,1])b.box(s*.62,.08,-.62,.14,.1,.4,C.st);b.cyl(0,.4,0,.3,.26,.18,8,C.sd)});
  add('mrl_t'+l,b=>{const n=2+l;b.box(0,-.16,0,.2*n+.08,.46,1.15,C.ol);for(let i=0;i<n;i++)for(let j=0;j<2;j++)b.cyl((i-(n-1)/2)*.2,-.04+j*.21,.57,.075,.075,.03,8,C.bk,{rx:PI/2}).cyl((i-(n-1)/2)*.2,-.04+j*.21,.56,.04,.01,.09,6,C.or,{rx:PI/2,e:.6})});
  // command radar
  add('rad_b'+l,b=>{b.box(0,.1,0,1.15,.55,.95,C.ol,{tx:.92,tz:.9}).box(0,.3,.46,.6,.14,.03,C.gr,{e:2}).cyl(.1,.65,-.1,.1,.07,.6+.12*l,8,C.st);for(let i=0;i<l;i++)b.box(-.4,.65,-.3+i*.24,.03,.6+.12*i,.03,C.dk).ball(-.4,1.29+.12*i,-.3+i*.24,.035,C.gr,{e:4,n:5,k:3})});
  add('rad_t'+l,b=>{const w=.9+.18*l;b.box(0,0,0,w,.42,.07,C.wh,{rx:-.22}).box(0,.1,.05,w*.9,.03,.03,C.gr,{rx:-.22,e:2}).box(0,.27,.02,w*.9,.03,.03,C.gr,{rx:-.22,e:2}).box(0,.1,-.12,.16,.16,.2,C.sd)});
  // mine layer
  add('min_b'+l,b=>{b.cyl(0,.1,0,.8,.66,.24,8,C.sd).box(0,.34,-.1,.9,.34,.8,C.ol,{tx:.9,tz:.88});for(let i=0;i<1+l;i++)b.cyl(-.3+(i%3)*.3,.68,-.3+(i/3|0)*.3,.13,.13,.1,8,C.od).cyl(-.3+(i%3)*.3,.78,-.3+(i/3|0)*.3,.04,.04,.03,6,C.rd,{e:3})});
  add('min_t'+l,b=>{b.box(0,-.12,0,.4+.05*l,.26,.4,C.sd);for(const x of l<3?[0]:[-.14,.14])b.cyl(x,.04,.1,.13,.15,.5,8,C.st,{rx:PI/2}).cyl(x,.04,.6,.16,.16,.06,8,C.ye,{rx:PI/2})});
  // cryo tower
  add('cry_b'+l,b=>{b.cyl(0,.1,0,.78,.6,.28,8,C.sd).cyl(0,.38,0,.3,.22,.6+.1*l,8,C.wh);for(let i=0;i<3+l;i++){const a=i/(3+l)*TAU;b.cyl(Math.cos(a)*.56,.3,Math.sin(a)*.56,.11,.11,.42+.08*l,7,C.wh).cyl(Math.cos(a)*.56,.42,Math.sin(a)*.56,.115,.115,.08,7,C.cy,{e:1.6})}});
  add('cry_t'+l,b=>{for(let i=0;i<3+l;i++){const a=i/(3+l)*TAU;b.box(Math.cos(a)*.24,-.05,Math.sin(a)*.24,.09,.42+.06*l,.2,C.st,{ry:-a,rz:0,tz:.5})}b.cyl(0,-.05,0,.17,.11,.3,6,[.62,.9,1],{e:1.7}).cyl(0,.25,0,.11,.001,.28+.05*l,6,[.62,.9,1],{e:1.7})});
  // missile silo
  add('sil_b'+l,b=>{b.cyl(0,.1,0,.95,.88,.3,10,C.cd).cyl(0,.4,0,.52,.52,.06,10,C.bk);for(let i=0;i<8;i++){const a=i/8*TAU;b.box(Math.cos(a)*.7,.4,Math.sin(a)*.7,.2,.04,.26,i&1?C.ye:C.dk,{ry:-a})}for(const s of[-1,1])b.box(s*.78,.4,0,.34,.1,.9,C.ol).box(s*.86,.5,.0,.06,.1,.5,C.rd,{e:1.4});for(let i=0;i<l;i++)b.box(-.4+i*.4,.4,-.82,.26,.35+.1*i,.2,C.st)});
  add('sil_t'+l,b=>b.cyl(0,0,0,.19,.19,.85,9,C.wh).cyl(0,.85,0,.19,.01,.38,9,C.er).cyl(0,.5,0,.195,.195,.08,9,C.dk));
  // drone hub
  add('dro_b'+l,b=>{b.box(0,.1,0,1.3,.5,1.3,C.ol,{tx:.88,tz:.88}).box(0,.6,0,1.02,.05,1.02,C.dk);for(const[x,z]of[[-.4,0],[.4,0]])b.box(x,.65,z,.05,.012,.6,C.lm,{e:1.8});b.box(0,.65,0,.8,.012,.05,C.lm,{e:1.8}).box(-.5,.6,-.55,.16,.5+.15*l,.16,C.st).cyl(-.5,1.1+.15*l,-.55,.02,.01,.4,4,C.dk).ball(-.5,1.55+.15*l,-.55,.04,C.rd,{e:4,n:5,k:3}).box(.67,.2,0,.05,.28,.5,C.dk);if(l>1)b.box(0,.1,.75,.8,.3,.25,C.od);if(l>2)b.box(.5,.6,-.5,.3,.3,.3,C.st)});
 }
 add('fdrone',b=>{b.box(0,-.05,0,.16,.09,.3,C.ol).box(0,-.03,.15,.08,.05,.02,C.lm,{e:4});for(const x of[-1,1])for(const z of[-1,1])b.box(x*.12,-.02,z*.12,.24,.025,.03,C.dk,{ry:-x*z*PI/4}).cyl(x*.2,0,z*.2,.13,.13,.008,8,C.st)});
 // hostile units
 add('inf',b=>{b.box(0,.22,0,.17,.22,.12,C.en,{tx:1.1}).box(0,.24,-.09,.13,.17,.08,C.ed).ball(0,.52,0,.075,C.ed,{n:6,k:4}).box(0,.5,.065,.09,.03,.02,C.rd,{e:2.2}).box(.05,.32,.14,.035,.045,.34,C.bk).box(-.1,.28,.06,.05,.15,.06,C.en,{rx:-.8}).box(.1,.28,.06,.05,.15,.06,C.en,{rx:-.8})});
 add('leg',b=>b.box(0,-.22,0,.065,.22,.08,C.ed));
 add('buggy',b=>{b.box(0,.18,0,.5,.16,1.05,C.en).box(0,.34,-.05,.42,.02,.5,C.ed).box(0,.34,.33,.44,.1,.3,C.er,{tz:.4});for(const x of[-.2,.2])for(const z of[-.3,.15])b.box(x,.34,z,.03,.3,.03,C.bk);b.box(0,.64,-.08,.44,.03,.5,C.ed).cyl(0,.7,-.1,.035,.03,.5,5,C.bk,{rx:PI/2-.05});for(const x of[-.29,.29])for(const z of[-.34,.36])b.wheel(x,.16,z,.17,.12,C.bk);for(const x of[-.16,.16])b.box(x,.24,.53,.08,.06,.02,C.wh,{e:3}).box(x,.24,-.53,.08,.04,.02,C.rd,{e:2.4})});
 add('apc',b=>{b.box(0,.22,0,.78,.34,1.55,C.en,{tx:.92,tz:.96}).box(0,.56,-.12,.7,.2,1.2,C.en,{tx:.78,tz:.86}).box(0,.4,.7,.6,.03,.2,C.er,{rx:.4}).cyl(0,.76,.05,.18,.14,.12,8,C.ed).cyl(0,.83,.15,.03,.03,.5,5,C.bk,{rx:PI/2});for(const x of[-.38,.38])for(const z of[-.55,-.18,.2,.56])b.wheel(x,.17,z,.18,.14,C.bk);for(const x of[-.27,.27])b.box(x,.38,.79,.1,.07,.02,C.wh,{e:3}).box(x,.42,-.78,.1,.05,.02,C.rd,{e:2.4})});
 add('tank',b=>{for(const s of[-1,1])b.box(s*.4,.03,0,.24,.3,1.6,C.bk,{tz:1}).box(s*.42,.3,0,.3,.06,1.62,C.ed);b.box(0,.16,0,.6,.3,1.55,C.en,{tx:1.05,tz:.92}).box(0,.4,.5,.55,.07,.4,C.er,{rx:.25}).box(0,.4,-.6,.5,.1,.3,C.ed);for(const x of[-.3,.3])b.box(x,.37,.78,.08,.06,.03,C.wh,{e:3})});
 add('tankT',b=>{b.box(0,0,-.05,.62,.24,.72,C.en,{tx:.75,tz:.8}).cyl(0,.12,.28,.055,.045,1,7,C.ed,{rx:PI/2}).cyl(0,.12,1.2,.075,.075,.16,7,C.bk,{rx:PI/2}).cyl(-.12,.24,-.12,.11,.1,.07,8,C.ed).box(.18,.24,-.05,.08,.08,.12,C.rd,{e:1.6}).box(0,.03,-.48,.5,.16,.2,C.ed)});
 add('truck',b=>{b.box(0,.2,0,.62,.12,1.6,C.ed).box(0,.32,.55,.6,.42,.42,C.en,{tz:.8}).box(0,.5,.755,.5,.16,.03,C.gl,{rx:-.15,m:6});for(const x of[-.3,.3])for(const z of[-.55,-.2,.52])b.wheel(x,.17,z,.17,.13,C.bk);for(const x of[-.22,.22])b.box(x,.34,.77,.08,.06,.02,C.wh,{e:3})});
 add('jamB',b=>b.box(0,.32,-.28,.6,.4,1,C.en).box(0,.72,-.28,.2,.16,.2,C.ed).box(.305,.45,-.28,.01,.08,.8,C.rd,{e:1.8}).box(-.305,.45,-.28,.01,.08,.8,C.rd,{e:1.8}));
 add('jamD',b=>{b.cyl(0,0,0,.03,.03,.25,5,C.dk).cyl(0,.3,0,.08,.36,.16,10,C.wh,{rx:PI/2-.35}).cyl(0,.32,0,.02,.02,.34,4,C.rd,{rx:PI/2-.35,e:2})});
 add('repB',b=>b.box(0,.32,-.28,.6,.46,1,C.en).box(0,.782,-.28,.34,.012,.1,C.lm,{e:2}).box(0,.782,-.28,.1,.012,.34,C.lm,{e:2}).box(.32,.45,-.28,.02,.2,.2,C.lm,{e:1.4}).box(-.32,.45,-.28,.02,.2,.2,C.lm,{e:1.4}));
 add('quad',b=>{b.box(0,-.05,0,.2,.11,.34,C.ed,{tx:.7}).box(0,-.04,.17,.09,.05,.02,C.rd,{e:4}).cyl(0,-.13,.02,.05,.05,.08,6,C.er);for(const x of[-1,1])for(const z of[-1,1])b.box(x*.15,0,z*.15,.36,.03,.04,C.en,{ry:-x*z*PI/4}).cyl(x*.27,0,z*.27,.03,.03,.06,5,C.bk)});
 add('disc',b=>b.cyl(0,0,0,1,1,.01,10,C.st));
 add('blade',b=>{b.box(0,0,0,2,.02,.09,C.dk).box(0,0,0,.09,.02,2,C.dk)});
 add('heli',b=>{b.box(0,-.22,.05,.42,.36,1.1,C.en,{tx:.7,tz:.8}).box(0,-.12,.58,.32,.26,.34,C.gl,{tx:.7,tz:.4,m:6,sh:-.08}).box(0,.14,-.05,.3,.14,.5,C.ed,{tz:.7}).box(0,-.06,-.95,.13,.14,1.1,C.en).box(0,0,-1.45,.05,.4,.22,C.er,{sh:-.1}).box(0,-.12,.05,1.1,.05,.24,C.ed);for(const x of[-.48,.48])b.cyl(x,-.2,-.1,.09,.09,.36,8,C.bk,{rx:PI/2});b.cyl(0,-.26,.55,.03,.03,.3,5,C.bk,{rx:PI/2}).box(0,-.24,.3,.06,.04,.06,C.rd,{e:4}).cyl(0,.26,0,.04,.04,.14,5,C.bk)});
 add('jug',b=>{for(const s of[-1,1])for(const z of[-1,1])b.box(s*.95,.02,z*.95,.5,.6,1.5,C.bk,{tz:.75}).box(s*.95,.62,z*.95,.6,.08,1.2,C.er);b.box(0,.4,0,1.7,.6,3.2,C.en,{tz:.9}).box(0,1,-.2,1.4,.45,2,C.ed,{tx:.85,tz:.85}).box(0,1.45,-.7,.8,.5,.7,C.en,{tx:.8,tz:.8}).box(0,1.68,-.36,.6,.12,.04,C.rd,{e:3}).cyl(-.25,1.95,-.8,.03,.01,.8,4,C.bk);for(const x of[-.6,-.2,.2,.6])b.box(x,.75,1.55,.16,.1,.05,C.wh,{e:3});for(const s of[-1,1])b.box(s*.86,.75,0,.02,.1,2.4,C.rd,{e:2}).cyl(s*.45,1.45,-1.15,.13,.1,.5,7,C.bk)});
 add('jugT',b=>{b.cyl(0,0,0,.5,.4,.32,8,C.en);for(const s of[-1,1])b.cyl(s*.16,.17,.3,.08,.065,1.25,7,C.ed,{rx:PI/2}).cyl(s*.16,.17,1.45,.11,.11,.16,7,C.bk,{rx:PI/2});b.box(0,.32,-.1,.2,.08,.2,C.rd,{e:2})});
 add('gship',b=>{b.box(0,-.4,.1,.85,.7,2.6,C.en,{tx:.75,tz:.88}).box(0,-.2,1.42,.62,.45,.5,C.gl,{tx:.7,tz:.4,m:6,sh:-.12}).box(0,.3,-.1,.5,.2,1.6,C.ed,{tz:.7}).box(0,.05,-1.7,.4,.35,1.2,C.en,{tz:.9}).box(0,.35,-2.2,1.5,.06,.4,C.er);for(const s of[-1,1])b.box(s*.7,.6,-2.2,.06,.5,.4,C.er).box(s*1.1,-.02,.1,1.5,.12,.55,C.ed).box(s*1.85,-.14,.1,.4,.36,.8,C.en,{tz:.7}).cyl(s*1.85,.2,.1,.06,.06,.16,6,C.bk).box(s*.95,-.28,.15,.3,.26,.8,C.bk).box(s*.95,-.2,.56,.2,.1,.02,C.rd,{e:3});b.cyl(0,-.42,1.1,.06,.05,.7,6,C.bk,{rx:PI/2}).box(0,-.44,.5,.14,.05,.14,C.rd,{e:4})});
 add('crown',b=>{for(let i=0;i<8;i++){const a=i/8*TAU+.39;b.box(Math.cos(a)*1.02,.1,Math.sin(a)*1.02,.05,.3,.1,[1,1,1],{ry:-a,tz:.2,e:1.5})}});
 add('led',b=>b.box(0,.1,1.13,.4,.045,.09,[1,1,1],{e:2.6}));
 add('shdB',b=>{b.box(0,.32,-.28,.6,.26,1,C.en).cyl(0,.58,-.28,.3,.24,.12,10,C.ed).ball(0,.78,-.28,.2,C.cy,{e:2.2});for(let i=0;i<4;i++){const a=i*PI/2+.78;b.box(Math.cos(a)*.27,.6,-.28+Math.sin(a)*.27,.05,.34,.05,C.er,{ry:-a})}});
 add('sjet',b=>{b.box(0,-.1,.1,.3,.22,1.6,C.en,{tx:.6,tz:.8}).cyl(0,0,.85,.13,.01,.55,6,C.ed,{rx:PI/2}).box(0,.08,.45,.16,.1,.4,C.gl,{tz:.5,m:6});for(const s of[-1,1])b.box(s*.55,-.04,-.25,.95,.04,.5,C.er,{ry:s*.35}).box(s*.2,.05,-.68,.04,.36,.3,C.en,{rz:-s*.35}).cyl(s*.09,0,-.72,.08,.08,.05,8,C.or,{rx:PI/2,e:5}).box(s*.95,-.03,-.42,.05,.05,.1,C.rd,{e:4})});
 add('carr',b=>{for(const s of[-1,1])for(let i=0;i<5;i++)b.wheel(s*.92,.3,-1.5+i*.75,.3,.3,C.bk);b.box(0,.32,0,1.7,.55,4,C.en,{tz:.96}).box(0,.87,1.45,1.4,.55,.8,C.ed,{tz:.7}).box(0,1.1,1.86,1.1,.16,.04,C.rd,{e:2.4,rx:-.2}).box(0,.87,-.45,1.6,.1,2.7,C.ed);for(const z of[-1.35,-.45,.45])b.box(0,.97,z,1.1,.02,.06,C.rd,{e:2.2}).box(-.52,.97,z,.06,.02,.6,C.rd,{e:2.2}).box(.52,.97,z,.06,.02,.6,C.rd,{e:2.2});for(const s of[-1,1])b.box(s*.88,.62,0,.02,.1,3.4,C.rd,{e:2});b.box(.45,1.4,1.3,.05,.9,.05,C.bk).ball(.45,2.3,1.3,.06,C.rd,{e:4,n:5,k:3})});
 add('mine',b=>b.cyl(0,0,0,.2,.16,.08,8,C.od).cyl(0,.08,0,.05,.05,.03,6,C.rd,{e:4}));
 add('door',b=>{b.box(0,0,.9,2.3,2.5,.12,C.sd);for(let i=0;i<4;i++)b.box(0,.25+i*.6,.97,2.2,.2,.02,i&1?C.dk:C.ye)});
 add('bwall',b=>{for(let k=0;k<9;k++){const q=-3+k*.75;b.box(q,0,-3.1,.72,1,.3,C.cn).box(-3.1,0,q,.3,1,.72,C.cn).box(3.1,0,q,.3,1,.72,C.cn);if(Math.abs(q)>1.4)b.box(q,0,3.1,.72,1,.3,C.cn)}});
 add('crate',b=>b.box(0,0,0,.42,.32,.42,C.tan).box(0,.12,0,.44,.06,.44,C.od));
 add('ant',b=>b.cyl(0,0,0,.025,.015,.8,4,C.wh).cyl(0,.62,0,.02,.16,.08,8,C.wh,{rx:.8}).ball(0,.82,0,.035,C.cy,{e:4,n:5,k:3}));
 add('shop',b=>b.box(0,0,0,1.05,.5,.7,C.st).box(0,.5,0,1.15,.08,.8,C.er).box(0,.08,.36,.5,.32,.02,C.or,{e:1.3}).box(.35,.58,0,.1,.25,.1,C.dk));
 add('bomb',b=>{b.box(0,-.12,.1,.6,.26,1.3,C.en,{tx:.6,tz:.6});for(const s of[-1,1])b.box(s*.85,-.06,-.2,1.4,.09,.7,C.en,{ry:s*.42,tz:.8}).box(s*1.42,-.04,-.52,.4,.05,.3,C.er,{ry:s*.42}).cyl(s*.4,0,-.62,.12,.12,.06,8,C.or,{rx:PI/2,e:4.5}).box(s*1.55,0,-.5,.07,.05,.1,C.rd,{e:4});b.box(0,.1,.42,.26,.1,.34,C.gl,{tz:.5,m:6})});
 add('titB',b=>{b.box(0,0,0,1.5,1.1,1.15,C.en,{tx:1.12,tz:.86}).box(0,.35,.56,.7,.4,.1,C.er).box(0,.5,.62,.42,.14,.04,[1,.3,.2],{e:3.4}).box(0,1.1,-.05,.7,.4,.6,C.ed,{tx:.8,tz:.7}).box(0,1.24,.24,.46,.1,.04,C.rd,{e:4});for(const s of[-1,1])b.box(s*1.02,.3,0,.5,.62,.72,C.er,{tx:.85}).cyl(s*1.05,.36,.2,.17,.14,1.15,8,C.ed,{rx:PI/2}).cyl(s*1.05,.36,1.35,.2,.2,.12,8,C.bk,{rx:PI/2}).box(s*.42,.95,-.6,.3,.6,.22,C.ed).box(s*.42,1.5,-.6,.2,.06,.12,C.or,{e:3});b.box(0,-.2,0,.8,.24,.7,C.ed)});
 add('titL',b=>b.box(0,-.78,.05,.36,.82,.42,C.en,{tz:.9}).box(0,-1.5,-.04,.3,.78,.36,C.ed,{tx:1.1}).box(0,-1.68,.12,.52,.2,.86,C.bk,{tz:.85}).box(0,-.86,.26,.24,.2,.06,C.rd,{e:2}));
 // friendly aircraft & ammunition
 add('jet',b=>{b.box(0,-.12,0,.34,.26,2,C.st,{tx:.7}).cyl(0,0,1,.15,.01,.7,6,C.st,{rx:PI/2}).box(0,.1,.55,.18,.13,.5,C.gl,{tz:.5,m:6}).box(0,-.02,-.2,2.2,.05,.75,C.sd,{tx:1}).box(0,0,-.95,1.1,.04,.4,C.sd);for(const s of[-1,1])b.box(s*.22,.08,-.9,.04,.45,.4,C.st,{rz:-s*.3}).cyl(s*.1,0,-1.02,.09,.09,.06,8,C.or,{rx:PI/2,e:5})});
 add('msl',b=>b.cyl(0,0,-.2,.05,.05,.38,6,C.wh,{rx:PI/2}).cyl(0,0,.18,.05,0.001,.12,6,C.er,{rx:PI/2}).box(0,-.01,-.18,.2,.02,.1,C.dk).box(0,-.1,-.18,.02,.2,.1,C.dk));
 add('shell',b=>b.cyl(0,0,-.12,.07,.07,.18,6,C.dk,{rx:PI/2}).cyl(0,0,.06,.07,.01,.14,6,C.ye,{rx:PI/2}));
 add('chunk',b=>b.box(-.05,-.05,0,.12,.07,.16,C.ed));
 add('dish',b=>{b.cyl(0,0,0,.09,.07,.5,6,C.sd).box(0,.4,0,.24,.24,.24,C.sd).cyl(0,.62,.02,.14,.95,.34,14,C.wh,{rx:PI/2-.45}).cyl(0,.62,.02,.02,.02,.95,4,C.dk,{rx:PI/2-.45}).ball(0,1.05,.85,.07,C.rd,{e:3,n:6,k:4})});
}
/* draw helpers shared by the game and the menu thumbnails */
const tier=t=>Math.min(3,Math.ceil(t.lvl/2));
function drawTower(t){if(t.lvl>6)put('crown',trs(t.x,0,t.z,0,0,0,1.14,t.lvl>7?1.5:1,1.14),...(t.lvl>7?[1,.82,.25]:[.37,.94,.88]));const l=tier(t),z=1.14+.03*(t.lvl-1),k=t.kind,g=t.grow??1,off=t.stun>0,f=t.flash>0?1.6:off?.15:1,q=off?.55:1,P=trs(t.x,0,t.z,t.yaw0||0,0,0,z,g*z,z);
 const p=(n,m)=>put(n,m,q,q,q,f);
 p(k+'_b'+l,P);const at=(X,y,Z,ry,rx=0,rz=0)=>mul(trs(t.x,0,t.z,0,0,0,z,g*z,z),trs(X,y,Z,ry,rx,rz));let m;
 if(k==='gun'){m=at(0,.62+.12*l,0,t.yaw);p('gun_t'+l,m);p('gun_g'+l,mul(m,trs(0,.2,.15-(t.rec||0)*.12,0,-t.pit,l>2?(t.spin||0):0)))}
 else if(k==='art'){m=at(0,.48,0,t.yaw);p('art_t'+l,m);p('art_g'+l,mul(m,trs(0,.36,.05-(t.rec||0)*.35,0,-.75)))}
 else if(k==='sam'){m=at(0,1.05,0,t.yaw,-.35-t.pit*.4);p('sam_t'+l,m);p('sam_r'+l,at(0,1.42,0,(t.spin||0)*.2))}
 else if(k==='arc')p('arc_t'+l,at(0,1.5+.25*l,0,(t.spin||0)*.12));
 else if(k==='rail'){m=at(0,1.05,0,t.yaw);p('rail_g'+l,mul(m,trs(0,0,-(t.rec||0)*.3,0,-t.pit)))}
 else if(k==='cry')p('cry_t'+l,at(0,1.12+.1*l,0,(t.spin||0)*.05));
 else if(k==='sil'){if((t.cd||0)<t.s0-1.2||!t.s0)p('sil_t'+l,at(0,.2+.5*clamp(1-((t.cd||0)-0)/(t.s0||1),0,1),0,0))}
 else if(k==='min')p('min_t'+l,at(0,.92,.05,t.yaw,-.5));
 else if(k==='flm')p('flm_t'+l,at(0,.56,0,t.yaw));
 else if(k==='las')p('las_t'+l,at(0,1.18,0,t.yaw,-t.pit));
 else if(k==='mrl')p('mrl_t'+l,at(0,.84,-.05,t.yaw,-.55));
 else if(k==='rad')p('rad_t'+l,at(.1,1.25+.12*l,-.1,(t.spin||0)*.14))}
function drawUnit(e,time){const T=e.kind,s=e.scale||1,f=e.flash>0?1.55:e.dead?.05:1,c=e.dead?.28:e.slowT>0||e.stun>0?.8:1,cb=e.slowT>0||e.stun>0?1.35:c;
 const M=trs(e.x,e.y,e.z,e.yaw,e.pt||0,e.rl||0,s),p=(n,m)=>put(n,m,c,c,cb,f),sub=(...a)=>mul(M,trs(...a)),ro=time*38+e.id,tk=h=>{const y=(e.tyaw??e.yaw)-e.yaw;p('tank',M);if(!h)p('tankT',sub(0,.47,-.05,y));else{p('tankT',sub(-.13*Math.cos(y),.47,-.05+.13*Math.sin(y),y));p('tankT',sub(.13*Math.cos(y),.5,-.05-.13*Math.sin(y),y));for(const q of[-1,1])put('crate',sub(q*.42,.34,-.35,0,0,0,.6),.6*c,.45*c,.4*c,f)}};
 if(T==='inf'){const w=e.dead?0:Math.sin(e.s*9+e.id)*.6;p('inf',M);p('leg',sub(-.05,.22,0,0,w));p('leg',sub(.05,.22,0,0,-w))}
 else if(T==='buggy'||T==='apc')p(T,M);
 else if(T==='tank')tk(0);
 else if(T==='htk')tk(1);
 else if(T==='bomb')p('bomb',M);
 else if(T==='titan'){const w=e.dead||e.stun>0?0:Math.sin(e.s*2.6)*.42,y=1.72+Math.abs(Math.cos(e.s*2.6))*.06;p('titB',sub(0,y,0,0,0,w*.05));p('titL',sub(-.42,y-.05,0,0,w));p('titL',sub(.42,y-.05,0,0,-w))}
 else if(T==='jam'){p('truck',M);p('jamB',M);p('jamD',sub(0,.86,-.28,time*2.4))}
 else if(T==='rep'){p('truck',M);p('repB',M)}
 else if(T==='shd'){p('truck',M);p('shdB',M)}
 else if(T==='sjet'||T==='carr')p(T,M);
 else if(T==='quad'){p('quad',M);for(const x of[-1,1])for(const z of[-1,1])p('blade',sub(x*.27,.06,z*.27,ro*x,0,0,.17))}
 else if(T==='heli'){p('heli',M);p('blade',sub(0,.38,0,ro,0,0,1.05));p('blade',sub(.09,.2,-1.5,0,ro,PI/2,.22))}
 else if(T==='jug'){p('jug',M);p('jugT',sub(0,1.45,.45,(e.tyaw??e.yaw)-e.yaw))}
 else if(T==='gship'){p('gship',M);for(const x of[-1,1])p('blade',sub(x*1.85,.4,.1,ro*x,0,0,1.15))}}
