'use strict';
/* ───────────── balance tables ───────────── */
const BU={wall:{name:'Walls',base:90,desc:'+5 base health each level',max:5},gun:{name:'Gate guns',base:150,desc:'Two autocannons at the gate, stronger each level',max:5},
 eco:{name:'Supply depot',base:130,desc:'+30 credits after every wave, per level',max:5},cmd:{name:'Command uplink',base:110,desc:'Abilities recharge 10% faster per level',max:5},shop:{name:'Workshop',base:170,desc:'Towers and upgrades cost 4% less per level',max:5}},BK=Object.keys(BU);
const bCost=k=>Math.round(BU[k].base*[1,1.6,2.4,3.4,4.6][G.base[k]]/5)*5,maxHp=()=>20+5*G.base.wall+3*RL('ghp'),bTotal=()=>BK.reduce((s,k)=>s+G.base[k],0),fixCost=()=>50+G.wave*6;
function gateGuns(){G.T=G.T.filter(t=>!t.base);const l=G.base.gun;if(l)for(const g of W.guns){const lv=[0,1,2,4,6,8][l],p={x:g[0],z:g[2],base:1},t={kind:'gun',d:TW.gun,s:calc('gun',lv,lv>=LP?0:null),perk:null,bD:0,bR:0,heat:0,heatE:null,beams:[],x:g[0],z:g[2],pad:p,lvl:lv,yaw:W.base.yaw,yaw0:0,pit:0,rec:0,spin:0,cd:.6,mode:0,spent:0,kills:0,dealt:0,grow:.6,flash:.2,stun:0,jam:0,base:1};t.s.dmg*=1.6;p.tower=t;G.T.push(t)}}
function baseUp(k){if(G.base[k]>=BU[k].max||G.cash<bCost(k))return false;G.cash-=bCost(k);G.base[k]++;if(k==='wall')G.hp+=5;if(k==='gun')gateGuns();dustRing({x:W.base.x,z:W.base.z});AU.play('up');UI.dirty=1;return true}
function baseFix(){if(G.hp>=maxHp()||G.cash<fixCost())return false;G.cash-=fixCost();G.hp=Math.min(maxHp(),G.hp+5);AU.play('build');UI.dirty=1;return true}
/* permanent research, bought in the menu shop with tech points. Off in demo games. */
const TECH={pts:0,spent:0,lv:{},ach:{},kills:0,won:{}},RC=[6,12,20,32,50],RG=[8,16,26,40,60];
const RL=k=>G&&G.demo?0:TECH.lv[k]||0;
const LVMAX=8,LP=6,GR=1.42,UPC=[.65,.9,1.25,1.75,2.6,3.7,5.2];
const TW={
 gun:{name:'Autocannon',base:70,rng:5.4,dr:.28,dmg:5,rate:.16,type:'bullet',air:1,ground:1,desc:'Rapid fire at ground and air. Weak against armour.',
  perk:[['Tungsten rounds','Ignores armour',s=>{s.type='pierce'}],['Overclock','Fires 50% faster',s=>{s.rate/=1.5}]]},
 flm:{name:'Flame turret',base:90,rng:4.3,dr:.2,dmg:5,rate:.12,burn:15,type:'energy',ground:1,desc:'Sets every ground unit in front of it on fire. Short range.',
  perk:[['Napalm','Burning does triple damage',s=>{s.burn*=3}],['Long nozzle','Range +40%, damage +25%',s=>{s.rng*=1.4;s.dmg*=1.25}]]},
 arc:{name:'Arc emitter',base:100,rng:4.6,dr:.24,dmg:21,rate:1.25,chain:[3,3,4,5,6,7,8,10],slow:[.35,.38,.42,.45,.48,.52,.55,.58],type:'energy',air:1,ground:1,desc:'Lightning jumps between targets and slows them.',
  perk:[['Storm','Jumps to 6 more targets',s=>{s.chain+=6}],['Overload','Each hit has a 25% chance to stun',s=>{s.stun=.25}]]},
 sam:{name:'SAM battery',base:110,rng:8,dr:.35,dmg:26,rate:2.5,splash:.9,n:[2,2,3,3,4,4,5,6],type:'blast',air:1,ground:1,desc:'Homing missiles. Double damage to aircraft, which it targets first.',
  perk:[['Swarm','4 more missiles per salvo',s=>{s.n+=4}],['Heavy warhead','Damage +70%, wider blast',s=>{s.dmg*=1.7;s.splash*=1.7}]]},
 art:{name:'Howitzer',base:120,rng:8.4,dr:.35,min:2.4,dmg:44,rate:2.6,splash:1.7,type:'blast',ground:1,desc:'Long-range shells that burst. Ground only, and can’t hit close targets.',
  perk:[['Wide burst','Blast radius +60%',s=>{s.splash*=1.6}],['Concussion','Damage +40% and stuns for 0.7 s',s=>{s.dmg*=1.4;s.conc=.7}]]},
 dro:{name:'Drone hub',base:130,rng:8,dr:.35,dmg:8.5,rate:.34,n:[2,2,3,3,4,5,6,7],type:'bullet',air:1,ground:1,desc:'Launches drones that chase targets anywhere in range.',
  perk:[['Bigger swarm','4 more drones',s=>{s.n+=4}],['Strike drones','Ignore armour, damage +35%',s=>{s.dmg*=1.35;s.type='pierce'}]]},
 min:{name:'Mine layer',base:110,rng:5,dr:.3,dmg:150,rate:2.4,splash:1.25,n:[4,5,6,7,8,10,12,14],type:'blast',ground:1,desc:'Keeps the road in range covered with mines. Ground only.',
  perk:[['Shock mines','Explosions stun for 1.2 s',s=>{s.conc=1.2}],['Double load','Lays 2 mines at a time, 6 more in total',s=>{s.n+=6;s.two=1}]]},
 rad:{name:'Radar post',base:140,rng:4.6,dr:.25,buff:[.12,.16,.2,.25,.3,.36,.42,.5],rate:1,support:1,desc:'Does not shoot. Boosts damage and range of nearby towers and blocks jamming.',
  perk:[['Overwatch','Damage boost +60%',s=>{s.buff+=.24}],['Logistics','+60 credits after every wave',s=>{s.pay=60}]]},
 rail:{name:'Railgun',base:170,rng:10,dr:.45,dmg:120,rate:3.3,type:'pierce',air:1,ground:1,desc:'Ignores armour and pierces everything in the line of fire.',
  perk:[['Twin capacitor','Fires 50% faster',s=>{s.rate/=1.5}],['Tank hunter','Double damage to tanks and bosses',s=>{s.hunt=2}]]},
 las:{name:'Laser',base:180,rng:6.2,dr:.3,dmg:3.2,rate:.1,ramp:3,type:'energy',air:1,ground:1,desc:'Constant beam that heats up to triple damage on the same target.',
  perk:[['Split beam','Hits 3 targets at once',s=>{s.split=3}],['Overheat','Heats up to 6 times damage',s=>{s.ramp=6}]]},
 mrl:{name:'Rocket pod',base:200,rng:10.5,dr:.4,min:3.4,dmg:85,rate:4.8,splash:1.6,n:[4,5,6,7,8,9,10,12],type:'blast',ground:1,desc:'Rocket barrage over a wide area. Ground only.',
  perk:[['Saturation','7 more rockets per barrage',s=>{s.n+=7}],['Incendiary','Rockets set targets on fire',s=>{s.burn=(s.burn||0)+90}]]},
 cry:{name:'Cryo tower',base:120,rng:4.1,dr:.2,dmg:15,rate:1.7,slow:[.38,.41,.44,.47,.5,.53,.56,.6],type:'energy',air:1,ground:1,desc:'Freezing pulse that hits and slows everything around it, ground and air.',
  perk:[['Deep freeze','Every third pulse freezes units solid for 1 s',s=>{s.fz=1}],['Brittle','Chilled units take 25% more damage from every tower',s=>{s.brit=1}]]},
 sil:{name:'Missile silo',base:320,rng:90,dr:0,dmg:320,rate:14,splash:3,type:'blast',air:0,ground:1,global:1,desc:'Slow, huge missiles that reach the whole map. Aims at the biggest group.',
  perk:[['MIRV','Four warheads at 45% damage each',s=>{s.mirv=1}],['Thermal warhead','Damage +30% and sets the whole area on fire',s=>{s.dmg*=1.3;s.burn=160}]]}};
const TC=['#a9b7ba','#6fdc7c','#4db8ff','#b48cff','#ff9a3c','#ff6f91','#5ff0e0','#ffd84a'],TCL=TC.map(c=>hex(parseInt(c.slice(1),16)));
function calc(kind,l,perk){const d=TW[kind],i=l-1,k=Math.pow(GR,i),ar=v=>Array.isArray(v)?v[i]:v,s={type:d.type,air:d.air,ground:d.ground,min:d.min||0,rng:d.rng+d.dr*i,rate:d.rate*(d.rate<.13?1:Math.pow(.96,i))};
 if(d.dmg)s.dmg=d.dmg*k*(d.n||d.chain?Math.pow(.93,i):1);if(d.burn)s.burn=d.burn*k;if(d.splash)s.splash=d.splash*(1+.05*i);for(const q of['n','chain','slow','buff','ramp'])if(d[q])s[q]=ar(d[q]);const r=RL(kind);if(s.dmg)s.dmg*=1+.06*r;if(s.buff)s.buff+=.015*r;if(perk!=null){d.perk[perk][2](s);if(l>=LVMAX)d.perk[1-perk][2](s)}return s}
const rngOf=t=>t.s.rng*(1+(t.bR||0));
const KINDS=Object.keys(TW).filter(k=>!['min','cry','sil'].includes(k)).concat('min','cry','sil');
const EN={
 inf:{name:'Infantry',hp:27,sp:1.2,ar:0,pay:3,leak:1,th:1,r:.2,h:.35,tip:'Slow squads with no armour.'},
 buggy:{name:'Buggy',hp:60,sp:2.5,ar:.1,pay:6,leak:1,th:2,r:.4,h:.4,tip:'Very fast. Slow it with an Arc emitter.'},
 quad:{name:'Attack drone',hp:38,sp:2,ar:0,pay:5,leak:1,th:2,r:.3,h:0,air:1.7,tip:'Flies. Howitzers can’t hit it.'},
 apc:{name:'APC',hp:230,sp:1.1,ar:.45,pay:14,leak:2,th:6,r:.7,h:.5,tip:'Armoured. Drops four infantry when destroyed.'},
 tank:{name:'Tank',hp:470,sp:.82,ar:.6,pay:24,leak:3,th:10,r:.8,h:.5,tip:'Heavy armour. Its shells knock out towers for a moment.'},
 jam:{name:'Jammer truck',hp:210,sp:1.05,ar:.25,pay:18,leak:1,th:7,r:.7,h:.6,tip:'Nearby towers fire at half speed.'},
 rep:{name:'Repair truck',hp:200,sp:1.05,ar:.2,pay:16,leak:1,th:6,r:.7,h:.6,tip:'Heals vehicles around it. Kill it first.'},
 heli:{name:'Attack helicopter',hp:370,sp:1.35,ar:.3,pay:26,leak:3,th:11,r:.8,h:0,air:2.4,tip:'Armoured flyer. SAM batteries do double damage.'},
 htk:{name:'Heavy tank',hp:1250,sp:.72,ar:.7,pay:52,leak:4,th:24,r:1,h:.65,tip:'Twin guns and very thick armour. Use railguns, lasers and mines.'},
 bomb:{name:'Bomber',hp:1050,sp:1.15,ar:.35,pay:54,leak:4,th:24,r:1.3,h:0,air:2.9,tip:'Big armoured flyer that drops bombs on towers.'},
 shd:{name:'Shield truck',hp:260,sp:1.05,ar:.25,pay:22,leak:1,th:9,r:.7,h:.7,tip:'Gives nearby units a shield. Kill it first.'},
 sjet:{name:'Strike jet',hp:260,sp:3.3,ar:.2,pay:24,leak:2,th:10,r:.7,h:0,air:2.8,tip:'The fastest flyer. Slow it or hit it hard.'},
 carr:{name:'Drone carrier',hp:3300,sp:.6,ar:.45,pay:180,leak:8,th:40,r:1.7,h:1.1,boss:1,tip:'Launches attack drones for as long as it lives.'},
 titan:{name:'Titan walker',hp:3900,sp:.52,ar:.6,pay:200,leak:10,th:40,r:1.5,h:2.6,boss:1,tip:'Armoured walker. Its shockwave knocks out every tower around it.'},
 jug:{name:'Juggernaut',hp:3000,sp:.55,ar:.55,pay:160,leak:8,th:40,r:1.5,h:1,boss:1,tip:'Rolling fortress that shells your towers.'},
 gship:{name:'Heavy gunship',hp:2300,sp:.75,ar:.35,pay:160,leak:8,th:40,r:1.6,h:0,air:3,boss:1,tip:'Flying boss. Its missiles knock out towers.'}};
const DIF=[{name:'Recruit',tp:1,hp:.75,cash:340},{name:'Regular',tp:1.5,hp:.9,cash:290},{name:"Veteran",hp:1.18,cash:270,tp:2},{name:'Elite',hp:2.1,cash:270,tp:3}];
const WIN=50,FRONT=15,
MOD={rush:{name:'Rush',tip:'Units move 25% faster.'},arm:{name:'Reinforced',tip:'Units carry extra armour.'},swarm:{name:'Swarm',tip:'More units, each one weaker.'},rich:{name:'Bounty',tip:'Kills pay double.'}},
MODES=['First','Strongest','Closest'];
let G=null,uid=0;const time={t:0};

/* ───────────── effects ───────────── */
const PT=[],LT=[],RT2=[],CH=[],TX=[];
const part=o=>{if(PT.length<1500*GFX.fx&&(GFX.fx===1||o.type===3||Math.random()<GFX.fx+.15))PT.push(Object.assign({vx:0,vy:0,vz:0,s0:.2,s1:.5,r:1,g:1,b:1,a:1,life:1,t:0,type:0,rot:rnd(TAU),vr:0,add:0,seed:rnd(),gr:0,dr:0},o))};
const flash=(x,y,z,r,c,k,life)=>LT.push({x,y,z,r,c,k,life,t:0});
const line=(a,b,w,c,life)=>{if(RT2.length<500)RT2.push({a,b,w,c,life,t:0})};
const smoke=(x,y,z,s,a=.5,l=1.4,d=.2)=>{const k=ENV.smoke*d;part({x,y,z,vx:rnd(-.25,.25)+.15,vy:rnd(.4,1),vz:rnd(-.25,.25),s0:s*.5,s1:s*1.8,r:k,g:k,b:k*1.05,a,life:l*rnd(.8,1.3),vr:rnd(-.5,.5),dr:.6})};
const sparks=(x,y,z,n,c,v=4)=>{for(let i=0;i<n;i++)part({x,y,z,vx:rnd(-v,v),vy:rnd(.5,v*1.2),vz:rnd(-v,v),r:c[0],g:c[1],b:c[2],a:1,life:rnd(.25,.7),type:9,gr:9,s0:.022})};
function boom(x,y,z,s,snd=1){for(let i=0;i<5+s*4;i++){const a=rnd(TAU),d=rnd(.45)*s;part({x:x+Math.cos(a)*d,y:y+rnd(.1,.5)*s,z:z+Math.sin(a)*d,vx:Math.cos(a)*rnd(.8)*s,vy:rnd(.4,1.8)*s,vz:Math.sin(a)*rnd(.8)*s,s0:.3*s,s1:rnd(.6,.95)*s,r:3.4,g:1.25,b:.32,a:.95,life:rnd(.28,.6),type:4,add:.75,dr:2})}
 for(let i=0;i<3+s*3;i++)smoke(x+rnd(-.4,.4)*s,y+rnd(.6)*s,z+rnd(-.4,.4)*s,.6*s,.55,1.7,.13);sparks(x,y+.2,z,6+s*7,[5,2.4,.7],3+s*1.6);
 part({x,y:y+.3*s,z,s0:1.6*s,s1:2.4*s,r:3,g:1.6,b:.7,a:.75,life:.14,type:1,add:1});if(y<.8){part({x,y:.07,z,s0:.3*s,s1:1.9*s,r:1,g:.75,b:.5,a:.5,life:.35,type:2,add:.8});part({x,y:.045+rnd(.02),z,s0:.85*s,s1:.85*s,r:.008,g:.008,b:.008,a:.75,life:14,type:3})}
 flash(x,y+.6,z,4+s*2.4,[1,.55,.22],5*s,.35);if(snd)AU.play(s>1.9?'big':s>.75?'boom':'pop')}
const chunks=(x,y,z,n,v)=>{for(let i=0;i<n&&CH.length<90;i++)CH.push({x,y:y+.2,z,vx:rnd(-v,v),vy:rnd(1.5,v*1.6),vz:rnd(-v,v),a:rnd(TAU),b:rnd(TAU),va:rnd(-9,9),s:rnd(.6,1.6),t:0,life:rnd(1.4,2.4)})};
function zap(a,b,c,w=.045){let p=a;const n=5;for(let i=1;i<=n;i++){const t=i/n,q=i===n?b:[lerp(a[0],b[0],t)+rnd(-.16,.16),lerp(a[1],b[1],t)+rnd(-.16,.16),lerp(a[2],b[2],t)+rnd(-.16,.16)];line(p,q,w,c,.16);p=q}}
const say=(x,y,z,s,c)=>{if(TX.length<40)TX.push({x,y,z,s,c,t:0})};
function stepFx(dt){let n=0;for(const p of PT){p.t+=dt;if(p.t>=p.life)continue;p.vy-=p.gr*dt;const d=1-Math.min(1,p.dr*dt);p.vx*=d;p.vy*=d;p.vz*=d;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;if(p.type===9&&p.y<.05){p.y=.05;p.vy*=-.4}PT[n++]=p}PT.length=n;
 for(const L of[LT,RT2]){n=0;for(const l of L){l.t+=dt;if(l.t<l.life)L[n++]=l}L.length=n}
 n=0;for(const c of CH){c.t+=dt;if(c.t>c.life)continue;c.vy-=11*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.a+=c.va*dt;c.b+=c.va*dt;if(c.y<.08){c.y=.08;c.vy*=-.35;c.vx*=.6;c.vz*=.6;c.va*=.5}CH[n++]=c}CH.length=n;
 n=0;for(const t of TX){t.t+=dt;t.y+=dt*.8;if(t.t<1)TX[n++]=t}TX.length=n}

/* ───────────── waves ───────────── */
function makeWave(w){const R=rng(G.seed+w*131),out=[],boss=w%5?null:['carr','jug','gship','titan'][w/5%4];let B=6+5*w+.42*w*w;out.mod=!boss&&w>7&&R()<.42?['rush','arm','swarm','rich'][R()*4|0]:null;if(out.mod==='swarm')B*=1.6;if(out.mod==='rich')B*=.8;
 if(w===WIN){['carr','jug','gship','titan'].forEach((k,i)=>out.push({k,n:1,gap:1,t:2+i*9}));B*=.5}else if(boss){out.push({k:boss,n:w>25?2:1,gap:11,t:2.5});B*=.55}
 const un=[['inf',1],['buggy',2],['quad',3],['apc',4],['tank',6],['jam',7],['rep',8],['heli',9],['shd',11],['sjet',13],['htk',17],['bomb',21]].filter(u=>u[1]<=w).map(u=>u[0]);
 const fresh=un[un.length-1],isNew=[1,2,3,4,6,7,8,9,11,13,17,21].includes(w),picks=[];if(isNew)picks.push(fresh);while(picks.length<Math.min(un.length,w<3?1:w<8?3:w<16?4:5)){const k=un[Math.floor(Math.pow(R(),.8)*un.length)];if(!picks.includes(k))picks.push(k);else if(R()<.2)break}
 let t=0;picks.forEach((k,i)=>{const sp=EN[k].sp,cap=k==='jam'||k==='rep'||k==='shd'?2+(w>14):k==='inf'?50:28,n=clamp(Math.round(B/picks.length/EN[k].th),1,cap);out.push({k,n,gap:k==='inf'?.34:clamp((.55+EN[k].r)/sp*.95,.42,1.9),t});t+=2.2+n*.22});return out}
const hpMul=w=>(.84+.082*(w-1)+.0056*(w-1)**2+.00012*(w-1)**3+.0021*Math.max(0,w-24)**3)*DIF[G.dif].hp*(MAPS[G.map].hp||1);
function newGame(map,dif,ai,demo,sv){UI.bsel=false;if(!W||W.i!==map)buildWorld(map);for(const p of W.pads)p.tower=null;PT.length=LT.length=RT2.length=CH.length=TX.length=0;
 G={map,dif,ai,demo,hp:20,cash:DIF[dif].cash+(MAPS[map].cash||0),kills:0,wave:0,phase:'prep',cd:demo?5:30,cdMax:30,E:[],T:[],M:[],D:[],X:[],J:[],q:[],seed:sv?sv.seed:map*77+dif*7+(demo?Date.now()&65535:5),od:0,mod:null,base:{wall:0,gun:0,eco:0,cmd:0,shop:0},N:[],sc:0,aiT:.6,pick:null,ab:{air:{cd:0,max:45},emp:{cd:0,max:60},od:{cd:0,max:75}},shake:0,hurt:0,seen:{},endless:false,over:0,heat:0,t:0};
 if(sv){Object.assign(G,{hp:sv.hp,cash:sv.cash,kills:sv.kills,wave:sv.wave,endless:sv.endless,seen:sv.seen,aiEver:sv.aiEver,base:sv.base});gateGuns();for(const q of sv.T){const t=build(W.pads[q.i],q.kind,true);t.lvl=q.lvl;t.perk=q.perk;t.mode=q.mode;t.spent=q.spent;t.kills=q.kills;t.dealt=q.dealt;t.s=calc(t.kind,t.lvl,t.perk);t.grow=1;hub(t)}}
 if(!sv){G.hp=maxHp();G.cash+=40*RL('gcash')}else{G.kc=sv.kills;G.hit=sv.hit;G.bk=sv.bk;G.tp=sv.tp}
 G.next=makeWave(G.wave+1);UI.sel=null;UI.arm=null;UI.dirty=1}
function callWave(){if(G.phase!=='prep'||G.over)return false;if(G.cd>1&&G.wave){const b=Math.round(G.cd*1.5);G.cash+=b;UI.toast('Early call: +'+b+' credits')}
 G.wave++;G.phase='fight';G.mod=G.next.mod;G.wt=0;G.q=G.next.map(g=>({...g,left:g.n,at:g.t}));const b=G.next.find(g=>EN[g.k].boss);UI.banner(b?EN[b.k].name:'Wave '+G.wave,b?'Boss wave '+G.wave:W.P2&&!MAPS[G.map].both&&G.wave===FRONT?'A second road is now open':G.mod?MOD[G.mod].name+': '+MOD[G.mod].tip:'',!!b);AU.play(b?'boss':'wave');
 for(const g of G.next)if(!G.seen[g.k]){G.seen[g.k]=1;if(!G.demo)UI.toast((EN[g.k].boss?'Boss: ':'New: ')+EN[g.k].name+'. '+EN[g.k].tip,6)}
 G.next=makeWave(G.wave+1);UI.dirty=1;return true}
function spawn(k,s=0,off,rd){rd=rd??(!W.P2||EN[k].boss?0:MAPS[G.map].both?G.alt=(G.alt||0)^1:G.wave>=FRONT&&++G.sc%(G.wave<22?5:3)===0?1:0);let d=EN[k];const el=!d.boss&&G.wave>9&&off===undefined&&rnd()<.02+Math.min(.05,G.wave*.0012);if(el)d={...d,pay:d.pay*4};if(G.mod==='arm')d={...d,ar:Math.min(.8,d.ar+.18)};if(G.mod==='rush')d={...d,sp:d.sp*1.25};if(G.mod==='rich')d={...d,pay:d.pay*2};const hp=d.hp*hpMul(G.wave)*(d.boss?.66:1)*(G.mod==='swarm'?.65:1)*(el?3:1),e={id:uid++,kind:k,d,s,off:off??(d.boss?0:rnd(-.62,.62)*(k==='inf'?1:.75)),hp,max:hp,x:0,y:d.air||0,z:0,yaw:0,slowT:0,slow:0,stun:0,flash:0,cool:rnd(2,5),P:d.air?rd?W.A2:W.A:rd?W.P2:W.P,rd,sh:0,shm:1,burn:0,burnT:0,el};
 if(d.air)e.off*=2.2;place(e,0);G.E.push(e);return e}
const place=(e,dt)=>{const p=at(e.P,e.s,e.off);e.x=p.x;e.z=p.z;e.yaw=dt?turn(e.yaw,p.yaw,dt*4):p.yaw;const a=e.d.air;if(a){e.y=lerp(1.2,a,sst(0,4,e.s))+Math.sin(G.t*2+e.id)*.09;e.pt=e.stun>0?0:.12;e.rl=angd(e.yaw,p.yaw)*-.8;const rem=e.P.len-e.s;if(rem<2.5)e.y=lerp(1,e.y,rem/2.5)}
 e.scale=(e.kind==='inf'?1.65:e.d.boss?1.12:e.kind==='htk'?1.6:1.32)*(e.el?1.22:1)*Math.min(1,.2+e.s*1.2)};

/* ───────────── combat ───────────── */
const MUL={bullet:a=>1-a,blast:a=>1-a*.4,energy:a=>1-a*.2,pierce:()=>1};
function hit(e,dmg,type,t,quiet){if(e.dead)return;let d=dmg*MUL[type](e.d.ar);if(t){if(t.bD)d*=1+t.bD;if(t.s.hunt&&(e.d.boss||e.kind==='tank'||e.kind==='htk'))d*=t.s.hunt}if(e.brT>0)d*=1.25;if(t&&t.kind==='sam'&&e.d.air)d*=2;if(e.sh>0){const q=Math.min(e.sh,d);e.sh-=q;if(t)t.dealt+=q;d-=q}e.hp-=d;if(!quiet)e.flash=.07;if(t)t.dealt+=d;if(e.hp<=0)kill(e,t)}
function kill(e,t){e.dead=true;G.kills++;G.frac=(G.frac||0)+e.d.pay*(1+.03*RL('gpay'));{const c=G.frac|0;G.cash+=c;G.frac-=c}if(e.d.boss)G.bk=(G.bk||0)+1;if(t)t.kills++;if(!G.demo)say(e.x,e.y+.9,e.z,'+'+e.d.pay,'#c9ee4e');UI.dirty=UI.dirty||2;const d=e.d;
 if(e.kind==='inf'){for(let i=0;i<3;i++)smoke(e.x,.25,e.z,.25,.4,.6,.3);G.X.push({...e,ct:0,life:1.2,fall:1});return}
 const s=d.boss?2.6:clamp(d.r*1.5,.5,1.25);
 if(d.air&&e.kind!=='quad'){boom(e.x,e.y,e.z,s*.7);G.X.push({...e,ct:0,life:9,air:1,vy:0,sp:d.sp});return}
 boom(e.x,e.y,e.z,s);chunks(e.x,e.y,e.z,d.boss?22:6,d.boss?5:3);if(d.boss)G.shake=1;if(e.kind!=='quad')G.X.push({...e,ct:0,life:d.boss?6:3.4});
 if(e.kind==='apc')for(let i=0;i<4;i++){const q=spawn('inf',Math.max(.1,e.s-.4+i*.22),rnd(-.6,.6),e.rd);q.scale=1}}
const splash=(x,y,z,r,dmg,type,t,air=1)=>{for(const e of G.E){if(e.dead||(!air&&e.d.air))continue;const d=Math.hypot(e.x-x,(e.y-y)*.6,e.z-z)-e.d.r*.5;if(d<r)hit(e,dmg*(1-.55*clamp(d/r,0,1)),type,t)}};
function target(t,x=t.x,z=t.z,r=rngOf(t)){let b=null,bs=-1e9;const mn=t.s.min;for(const e of G.E){if(e.dead||e.s<.8||(e.d.air?!t.s.air:!t.s.ground))continue;const q=Math.hypot(e.x-x,e.z-z);if(q>r+e.d.r*.3||q<mn)continue;
  let s=t.mode===0?e.s-e.P.len:t.mode===1?e.hp:-q;if(t.kind==='sam'&&e.d.air)s+=1e6;if(t.kind==='arc'&&e.slowT>0)s-=8;if(t.kind==='las'&&e===t.heatE)s+=t.mode===0?6:0;if(s>bs){bs=s;b=e}}return b}
/* tech points: only in games the AI never touched */
const saveTech=()=>store.set('tech',TECH);
const ACH=[['w10','Hold out','Clear wave 10',10,()=>G.wave>=10],['boss','Giant killer','Destroy 5 bosses in one game',15,()=>G.bk>=5],['lv8','Fully loaded','Upgrade a tower to level 8',15,()=>G.T.some(t=>!t.base&&t.lvl>=LVMAX)],['all','Combined arms','Have every tower type built at once',20,()=>KINDS.every(k=>G.T.some(t=>t.kind===k&&!t.base))],
 ['safe','Not a scratch','Clear wave 15 with full base health',20,()=>G.wave>=15&&!G.hit],['base','Fortress','Buy all 25 base upgrades in one game',20,()=>bTotal()>=25],['w30','Deep defence','Clear wave 30',25,()=>G.wave>=30],['kill','Attrition','Destroy 5,000 units in total',30,()=>TECH.kills>=5000],
 ['win','Sector secured','Clear wave '+WIN,40,()=>G.wave>=WIN],['vet','Veteran','Clear wave '+WIN+' on Veteran or Elite',60,()=>G.wave>=WIN&&G.dif>=2],['six','Full control','Secure all six sectors',80,()=>Object.keys(TECH.won).length>=MAPS.length]];
function earn(){if(G.demo||G.aiEver)return 0;TECH.kills+=G.kills-(G.kc||0);G.kc=G.kills;let p=Math.round((1+(G.wave/10|0)+(G.wave%5?0:3))*DIF[G.dif].tp);if(G.wave>=WIN)TECH.won[G.map]=1;for(const a of ACH)if(!TECH.ach[a[0]]&&a[4]()){TECH.ach[a[0]]=1;p+=a[3];UI.medal(a)}TECH.pts+=p;G.tp=(G.tp||0)+p;saveTech();return p}
const cost=(k,l)=>Math.round((l?Math.round(TW[k].base*UPC[l-1]/5)*5:TW[k].base)*(1-.04*(G?G.base.shop:0))*(l||RL(k)<3?1:.9));
function build(pad,k,free){const c=cost(k,0);if(pad.tower||(!free&&G.cash<c))return null;G.cash-=free?0:c;const t={kind:k,d:TW[k],s:calc(k,1),perk:null,bD:0,bR:0,heat:0,heatE:null,beams:[],x:pad.x,z:pad.z,pad,lvl:1,yaw:Math.atan2(W.gates[0].x-pad.x,W.gates[0].z-pad.z),yaw0:0,pit:0,rec:0,spin:0,cd:.6,mode:k==='rail'?1:0,spent:c,bw:G.wave,kills:0,dealt:0,grow:.05,flash:0,stun:0,jam:0};
 pad.tower=t;G.T.push(t);hub(t);if(!free&&RL(k)>=5){t.lvl=2;t.s=calc(k,2,null);hub(t)}dustRing(t);AU.play('build');UI.dirty=1;return t}
const dustRing=t=>{for(let i=0;i<10;i++){const a=i/10*TAU;part({x:t.x+Math.cos(a)*.9,y:.2,z:t.z+Math.sin(a)*.9,vx:Math.cos(a)*1.3,vy:.4,vz:Math.sin(a)*1.3,s0:.25,s1:.8,r:.22*ENV.smoke*2,g:.2*ENV.smoke*2,b:.18*ENV.smoke*2,a:.4,life:.8,dr:2})}};
function hub(t){if(t.kind!=='dro')return;let have=G.D.filter(d=>d.t===t).length;for(;have<t.s.n;have++)G.D.push({t,x:t.x,y:.8,z:t.z,yaw:0,ph:have*1.9,cd:rnd(.4),tg:null,vx:0,vz:0})}
function upgrade(t,perk){if(t.lvl>=LVMAX||(t.lvl===LP-1&&perk==null))return false;const c=cost(t.kind,t.lvl);if(G.cash<c)return false;G.cash-=c;t.spent+=c;t.lvl++;if(t.lvl===LP)t.perk=perk;t.s=calc(t.kind,t.lvl,t.perk);t.grow=.6;t.flash=.25;hub(t);dustRing(t);AU.play('up');UI.dirty=1;return true}
const fresh=t=>G.phase==='prep'&&t.bw===G.wave&&t.lvl===(RL(t.kind)>=5?2:1),refund=t=>Math.round(t.spent*(fresh(t)?1:.7));
function sell(t){G.cash+=refund(t);t.pad.tower=null;G.T.splice(G.T.indexOf(t),1);G.D=G.D.filter(d=>d.t!==t);G.N=G.N.filter(m=>m.own!==t);dustRing(t);AU.play('sell');UI.dirty=1}
function fire(t,e){const L6=tier(t),d=t.s,dmg=d.dmg,sx=Math.sin(t.yaw),cz=Math.cos(t.yaw);
 if(t.kind==='gun'){const h=.82+.12*L6,off=L6<2?0:(t.alt=-(t.alt||1))*.15,mx=t.x+sx*1.15+cz*off,mz=t.z+cz*1.15-sx*off,my=h+Math.sin(t.pit)*1;t.rec=1;const b=[e.x+rnd(-.12,.12),e.y+e.d.h*.6,e.z+rnd(-.12,.12)];
  line([mx,my,mz],b,.028,[3.2,2.1,.9],.06);part({x:mx,y:my,z:mz,s0:.3,s1:.16,r:4,g:2.3,b:.8,a:1,life:.05,type:1,add:1});if((t.fc=(t.fc||0)+1)%3===0){flash(mx,my,mz,3.2,[1,.65,.3],1.6,.06);sparks(...b,2,[4,2.4,.8],2)}hit(e,dmg,d.type,t);AU.play('gun')}
 else if(t.kind==='art'){t.rec=1;const mx=t.x+sx*1.1,mz=t.z+cz*1.1,my=1.75,T=.75+Math.hypot(e.x-t.x,e.z-t.z)*.07,v=e.stun>0?0:speed(e),p=at(e.P,Math.min(e.P.len,e.s+v*T),e.off);G.M.push({k:'shell',x0:mx,y0:my,z0:mz,x:mx,y:my,z:mz,tx:p.x,tz:p.z,T,t:0,dmg,sp:d.splash,conc:d.conc,own:t});
  for(let i=0;i<5;i++)smoke(mx+sx*i*.12,my+i*.1,mz+cz*i*.12,.35,.5,.9,.4);part({x:mx,y:my,z:mz,s0:.9,s1:.4,r:4,g:2,b:.7,a:1,life:.08,type:1,add:1});flash(mx,my,mz,5,[1,.6,.3],4,.12);AU.play('art')}
 else if(t.kind==='sam'){t.burst=d.n;t.bt=0;t.be=e}
 else if(t.kind==='arc'){const y=1.5+.25*L6;let from=[t.x,y,t.z],cur=e,q=dmg;const done=[];for(let i=0;i<d.chain&&cur;i++){const to=[cur.x,cur.y+cur.d.h*.5,cur.z];zap(from,to,[1.6,3,5]);sparks(...to,3,[1.4,2.6,5],2);cur.slow=Math.max(cur.slowT>0?cur.slow:0,d.slow);cur.slowT=1.6;if(d.stun&&rnd()<d.stun)cur.stun=Math.max(cur.stun,cur.d.boss?.3:1);done.push(cur);const c=cur;hit(c,q,d.type,t);q*=.85;from=to;cur=null;let bd=2.6;for(const o of G.E){if(o.dead||done.includes(o)||o.s<.8)continue;const w=Math.hypot(o.x-to[0],o.z-to[2],(o.y-to[1])*.5);if(w<bd){bd=w;cur=o}}}flash(t.x,y,t.z,5,[.35,.7,1],3,.16);AU.play('arc')}
 else if(t.kind==='rail'){t.rec=1;let L=rngOf(t)+1;const h=1.05,ey=e.y+e.d.h*.5,q=Math.hypot(e.x-t.x,e.z-t.z),sl=(ey-h)/q,dx=(e.x-t.x)/q,dz=(e.z-t.z)/q;while(L>q+.3&&Math.max(Math.abs(t.x+dx*L),Math.abs(t.z+dz*L))>HALF)L-=.25;const a=[t.x+dx*1.6,h+sl*1.6,t.z+dz*1.6],b=[t.x+dx*L,Math.max(.1,h+sl*L),t.z+dz*L];line(a,b,.11,[1.4,3,5],.3);line(a,b,.03,[8,9,10],.2);
  for(let i=0;i<12;i++){const u=rnd(1.6,L);part({x:t.x+dx*u,y:Math.max(.1,h+sl*u),z:t.z+dz*u,vx:rnd(-.3,.3),vy:rnd(-.1,.4),vz:rnd(-.3,.3),s0:.08,s1:.2,r:.6,g:1.4,b:2.4,a:.7,life:rnd(.3,.7),type:1,add:1})}
  for(const o of[...G.E]){if(o.dead)continue;const u=(o.x-t.x)*dx+(o.z-t.z)*dz,w=Math.abs((o.x-t.x)*dz-(o.z-t.z)*dx);if(u>0&&u<L&&(o===e||(w<.3+o.d.r*.5&&Math.abs(h+sl*u-o.y-o.d.h*.5)<1))){sparks(o.x,o.y+.4,o.z,7,[2,4,6],4);hit(o,dmg,d.type,t)}}flash(a[0],a[1],a[2],6,[.4,.75,1],5,.18);AU.play('rail')}
 else if(t.kind==='cry'){const R=rngOf(t);t.pc=(t.pc||0)+1;for(const o of[...G.E]){if(o.dead||o.s<.8||Math.hypot(o.x-t.x,o.z-t.z)>R+o.d.r*.3)continue;o.slow=Math.max(o.slowT>0?o.slow:0,d.slow);o.slowT=2.1;if(d.brit)o.brT=2.1;if(d.fz&&t.pc%3===0)o.stun=Math.max(o.stun,o.d.boss?.25:1);part({x:o.x,y:o.y+.4,z:o.z,vy:.5,s0:.12,s1:.34,r:.7,g:1.5,b:2.2,a:.6,life:.6,type:1,add:1});hit(o,dmg,d.type,t)}
  part({x:t.x,y:.35,z:t.z,s0:.5,s1:R*1.05,r:.5,g:1.2,b:1.9,a:.55,life:.55,type:2,add:1});flash(t.x,1.4,t.z,R+1,[.4,.8,1],2,.3);AU.play('cry')}
 else if(t.kind==='sil'){let b=e,bs=-1;for(const o of G.E){if(o.dead||o.d.air||o.s<3)continue;let w=0;for(const q of G.E)if(!q.dead&&!q.d.air&&Math.abs(q.x-o.x)<3&&Math.abs(q.z-o.z)<3)w+=Math.min(q.hp+q.sh,dmg);if(w>bs){bs=w;b=o}}
  const T=2.7,p=at(b.P,Math.min(b.P.len,b.s+(b.stun>0?0:speed(b))*T),0),n=d.mirv?4:1;for(let i=0;i<n;i++){const a=i*TAU/4+.7,q=n>1?1.7:0;G.M.push({k:'icb',x0:t.x,y0:.8,z0:t.z,x:t.x,y:.8,z:t.z,tx:p.x+Math.cos(a)*q,tz:p.z+Math.sin(a)*q,T:T+i*.12,t:0,arc:13,dmg:dmg*(n>1?.45:1),sp:d.splash,burn:d.burn,own:t})}
  for(let i=0;i<8;i++)smoke(t.x+rnd(-.7,.7),.4,t.z+rnd(-.7,.7),.7,.6,1.6,.4);flash(t.x,1,t.z,6,[1,.6,.3],4,.4);AU.play('silo')}
 else if(t.kind==='mrl'){t.burst=d.n;t.bt=0;t.be=e}
 else if(t.kind==='flm'){const R=rngOf(t);for(const o of[...G.E]){if(o.dead||o.d.air)continue;const q=Math.hypot(o.x-t.x,o.z-t.z);if(q<R+o.d.r*.3&&Math.abs(angd(t.yaw,Math.atan2(o.x-t.x,o.z-t.z)))<.48){o.burn=Math.max(o.burnT>0?o.burn:0,d.burn*(1+t.bD));o.burnT=2.4;o.burnBy=t;hit(o,dmg,d.type,t,1)}}
  for(let i=0;i<3;i++){const a=t.yaw+rnd(-.2,.2),v=R*rnd(1.7,2.3);part({x:t.x+sx*.95,y:.76,z:t.z+cz*.95,vx:Math.sin(a)*v,vy:rnd(-.5,.35),vz:Math.cos(a)*v,s0:.09,s1:rnd(.4,.62),r:3.2,g:1.15,b:.25,a:.85,life:rnd(.36,.5),type:4,add:.85,dr:.7})}if((t.fc=(t.fc||0)+1)%2)flash(t.x+sx*R*.55,.7,t.z+cz*R*.55,4,[1,.5,.18],2.2,.16);AU.play('flm')}
 else if(t.kind==='las'){if(t.heatE!==e){t.heatE=e;t.heat=0}t.heat=Math.min(1,t.heat+.1/2.6);const k=1+(d.ramp-1)*t.heat;t.beams=[];const T=[e];if(d.split)for(const o of G.E)if(T.length<d.split&&!o.dead&&o!==e&&o.s>.8&&Math.hypot(o.x-t.x,o.z-t.z)<rngOf(t))T.push(o);
  for(const o of T){t.beams.push(o);if(rnd()<.6)sparks(o.x,o.y+o.d.h*.5,o.z,1,[5,1.6,.9],2);hit(o,dmg*k,d.type,t,1)}t.beamT=.16;AU.play('las')}}
const speed=e=>1.32*e.d.sp*(e.slowT>0?1-e.slow*(e.d.boss?.5:1):1);
function stunTower(t,s){if(t.stun<=0)sparks(t.x,1.1,t.z,14,[5,2.5,.8],4);t.stun=Math.max(t.stun,s)}
function shootTower(e,r,s,missile){let b=null,bd=r;for(const t of G.T){const d=Math.hypot(t.x-e.x,t.z-e.z);if(d<bd&&t.stun<=0){bd=d;b=t}}if(!b)return false;e.aim=b;const a=Math.atan2(b.x-e.x,b.z-e.z),l=e.d.boss?1.9:1.3,y=e.y+(e.kind==='tank'?.6:e.kind==='jug'?1.6:0);
 G.M.push({k:missile?'emsl':'eshell',x0:e.x+Math.sin(a)*l,y0:y,z0:e.z+Math.cos(a)*l,x:e.x,y,z:e.z,tx:b.x,tz:b.z,T:.35+bd*.09,t:0,tw:b,stun:s,arc:.4});part({x:e.x+Math.sin(a)*l,y,z:e.z+Math.cos(a)*l,s0:.8,s1:.3,r:4,g:2,b:.7,a:1,life:.09,type:1,add:1});flash(e.x,y,e.z,4,[1,.6,.3],3,.1);AU.play('art');return true}
const acd=a=>a.max*(1-.1*G.base.cmd)*(1-.04*RL('gab'));
function overdrive(){const a=G.ab.od;if(a.cd>0||!G.T.length)return false;a.cd=acd(a);G.od=8;for(const t of G.T){t.flash=.3;part({x:t.x,y:.3,z:t.z,s0:.4,s1:2.2,r:1.6,g:2.4,b:.5,a:.8,life:.6,type:2,add:1})}AU.play('up');UI.dirty=1;return true}
function strike(x,z){const a=G.ab.air;if(a.cd>0)return false;a.cd=acd(a);let bi=0,bd=1e9,bp=W.P;for(const P of W.P2?[W.P,W.P2]:[W.P])for(let i=0;i<P.n;i+=3){const d=(P.X[i]-x)**2+(P.Z[i]-z)**2;if(d<bd){bd=d;bi=i;bp=P}}const p=at(bp,bi*bp.ds);G.J.push({x,z,dx:p.dx,dz:p.dz,u:-48,n:0});AU.play('jet');UI.dirty=1;return true}
function emp(){const a=G.ab.emp;if(a.cd>0)return false;a.cd=acd(a);for(const e of G.E)if(!e.dead){e.stun=e.d.boss?2:3.6;hit(e,18*hpMul(G.wave),'energy',null);sparks(e.x,e.y+.4,e.z,6,[1.4,2.6,5],3)}
 const b=W.base;part({x:b.x,y:.3,z:b.z,s0:1,s1:80,r:.7,g:1.6,b:3,a:1,life:1.1,type:2,add:1});flash(b.x,4,b.z,40,[.4,.7,1],4,.7);G.shake=.4;AU.play('emp');UI.dirty=1;return true}

/* ───────────── simulation step ───────────── */
function step(dt){G.t+=dt;time.t+=dt;for(const k in G.ab)G.ab[k].cd=Math.max(0,G.ab[k].cd-dt);G.od=Math.max(0,G.od-dt);G.shake=Math.max(0,G.shake-dt*1.6);G.hurt=Math.max(0,G.hurt-dt*1.4);
 if(G.over){G.over+=dt;if(G.demo&&G.over>5)return newGame((G.map+1)%MAPS.length,G.dif,true,true)}
 else if(G.phase==='prep'){G.cd-=dt;if(G.cd<=0)callWave()}
 else{G.wt+=dt;let left=0;for(const q of G.q){while(q.left>0&&G.wt>=q.at){spawn(q.k);q.left--;q.at+=q.gap}left+=q.left}
  G.left=left;if(!left&&(!G.E.length||G.rush||G.wave%WIN&&G.E.length<4&&!G.E.some(e=>e.d.boss||e.P.len-e.s<e.P.len*.35))){const rush=G.rush&&G.E.length;G.rush=0;G.phase='prep';G.cd=G.cdMax=G.demo?6:12;let b=25+G.wave*6;for(const t of G.T)b+=t.s.pay||0;b+=30*G.base.eco;G.cash+=b;G.mod=null;if(rush)b+=15+G.wave*2;if(rush)G.cash+=15+G.wave*2;UI.dirty=1;const tp=earn();UI.save();if(!rush)UI.auto();if(G.wave===WIN&&!G.endless&&!G.demo){UI.win();return}UI.toast('Wave '+G.wave+' cleared: +'+b+' credits'+(tp?', +'+tp+' tech':''));if(rush){G.cd=0;callWave();return}}}
 G.heat=lerp(G.heat,G.phase==='fight'?(G.q.some(q=>EN[q.k].boss)?1:clamp(.3+G.E.length*.03,0,.8)):0,dt*.6);
 // enemies
 for(const t of G.T){t.jam=0;t.bD=0;t.bR=0}for(const r of G.T)if(r.kind==='rad'&&r.stun<=0)for(const t of G.T)if(t!==r&&Math.hypot(t.x-r.x,t.z-r.z)<=r.s.rng+.6){t.bD=Math.max(t.bD,r.s.buff);t.bR=Math.max(t.bR,r.s.buff*.35)}
 for(const k of W.stacks)if(rnd()<dt*5){const q=ENV.smoke*.55;part({x:k[0]+rnd(-.3,.3),y:k[1],z:k[2]+rnd(-.3,.3),vx:.35,vy:.7,vz:rnd(-.1,.1),s0:.7*k[3],s1:1.7*k[3],r:q,g:q,b:q,a:.3,life:4,vr:.1})}
 for(const e of G.E){if(e.dead)continue;e.flash-=dt;e.slowT-=dt;if(e.brT>0)e.brT-=dt;if(e.stun>0){e.stun-=dt;if(rnd()<dt*5)sparks(e.x,e.y+.4,e.z,1,[1.4,2.6,5],2)}else{e.s+=speed(e)*dt;e.cool-=dt}place(e,dt);
  if(e.kind==='jam'&&e.stun<=0)for(const t of G.T)if(!t.bD&&t.kind!=='rad'&&Math.hypot(t.x-e.x,t.z-e.z)<4.4)t.jam=1;
  if(e.burnT>0){e.burnT-=dt;hit(e,e.burn*dt,'energy',e.burnBy&&e.burnBy.pad.tower===e.burnBy?e.burnBy:null,1);if(rnd()<dt*9)part({x:e.x+rnd(-.2,.2),y:e.y+e.d.h*.6,z:e.z+rnd(-.2,.2),vy:1,s0:.2,s1:.34,r:3,g:1.1,b:.25,a:.8,life:.4,type:4,add:.8});if(e.dead)continue}
  if(e.kind==='shd'&&e.cool<0&&e.stun<=0){e.cool=4;for(const o of G.E)if(o!==e&&!o.dead&&o.kind!=='shd'&&Math.hypot(o.x-e.x,o.z-e.z)<3.6){o.shm=o.max*(o.d.boss?.05:.3);o.sh=o.shm;zap([e.x,.9,e.z],[o.x,o.y+.4,o.z],[1,2.4,5],.03)}}
  if(e.kind==='carr'&&e.cool<0&&e.stun<=0&&e.s>2){e.cool=5;if(G.E.length<90)for(const q of[-.8,.8]){const u=spawn('quad',Math.min(e.s+.6,e.P.len-3),q,e.rd);u.hp=u.max*=.7;part({x:e.x,y:1.3,z:e.z,s0:.7,s1:.3,r:3,g:1,b:.6,a:.8,life:.2,type:1,add:1})}}
  if(e.kind==='rep'&&e.cool<0){e.cool=1;for(const o of G.E)if(o!==e&&!o.dead&&o.hp<o.max&&o.kind!=='inf'&&Math.hypot(o.x-e.x,o.z-e.z)<3.4){o.hp=Math.min(o.max,o.hp+o.max*(o.d.boss?.006:.045));zap([e.x,.9,e.z],[o.x,o.y+.4,o.z],[1.6,3,.6],.025)}}
  if(e.s>2&&e.cool<0){if(e.kind==='tank')e.cool=shootTower(e,5,2,0)?8:1;if(e.kind==='htk')e.cool=shootTower(e,6,2.6,0)?6:1;if(e.kind==='bomb')e.cool=shootTower(e,3.2,2.6,1)?6:.5;if(e.kind==='jug')e.cool=shootTower(e,7.5,3.5,0)?5:.5;if(e.kind==='titan'){let n=0;for(const t of G.T)if(Math.hypot(t.x-e.x,t.z-e.z)<5.6){stunTower(t,2.8);n++}e.cool=n?8:.6;if(n){part({x:e.x,y:.2,z:e.z,s0:.6,s1:6,r:2.6,g:.8,b:.4,a:.8,life:.6,type:2,add:1});flash(e.x,1,e.z,8,[1,.4,.2],4,.4);G.shake=Math.max(G.shake,.5);AU.play('boom')}}if(e.kind==='gship')e.cool=shootTower(e,7,3,1)?4.5:.5;if(e.kind==='heli')e.cool=shootTower(e,4.5,1.6,1)?8:1}
  if(e.kind==='tank'||e.kind==='htk'||e.kind==='jug')e.tyaw=turn(e.tyaw??e.yaw,e.aim&&e.cool>3?Math.atan2(e.aim.x-e.x,e.aim.z-e.z):e.yaw,dt*3);
  if((e.d.boss||e.kind==='tank')&&!e.d.air&&rnd()<dt*7)smoke(e.x-Math.sin(e.yaw)*e.d.r,.3+e.d.h,e.z-Math.cos(e.yaw)*e.d.r,.25,.3,.9,.3);
  if(e.hp<e.max*.4&&e.kind!=='inf'&&rnd()<dt*9)smoke(e.x,e.y+e.d.h,e.z,.35,.45,1.1,.12);
  if(e.s>=e.P.len-.05&&!e.dead){e.dead=true;if(!G.over){G.hp=Math.max(0,G.hp-e.d.leak);G.hurt=1;G.hit=1;G.shake=Math.max(G.shake,.5);boom(e.x,Math.max(.4,e.y),e.z,1.1);AU.play('hurt');UI.dirty=1;if(G.hp<=0){G.over=.01;for(let i=0;i<6;i++)boom(W.base.x+rnd(-2,2),rnd(.3,1.4),W.base.z+rnd(-2,2),rnd(1.2,2.4),i<1);G.shake=1.4;UI.save();if(!G.demo)UI.lose()}}}}
 G.E=G.E.filter(e=>!e.dead);
 // towers
 for(const t of G.T){t.grow=Math.min(1,t.grow+dt*2.6);t.flash-=dt;t.rec=Math.max(0,t.rec-dt*(t.kind==='gun'?12:2.2));t.beamT=(t.beamT||0)-dt;if(t.kind==='las'&&t.beamT<-.4)t.heat=0;if(t.stun>0){t.stun-=dt;if(rnd()<dt*6)smoke(t.x+rnd(-.3,.3),1.2,t.z+rnd(-.3,.3),.3,.5,1,.12);continue}
  t.spin+=dt*(t.cd<.3?14:5);t.cd-=dt*(t.jam?.5:1)*(G.od>0?2:1);if(t.kind==='rad')continue;if(t.kind==='min'){if(t.cd<=0){t.cd=t.s.rate;let have=0;for(const m of G.N)if(m.own===t)have++;for(let q=0;q<(t.s.two?2:1)&&have<t.s.n;q++){const P=W.P2&&(MAPS[G.map].both||G.wave>=FRONT-1)&&rnd()<.5?W.P2:W.P;for(let a=0;a<40;a++){const s=rnd(4,P.len-2),p=at(P,s,rnd(-.6,.6));if(Math.hypot(p.x-t.x,p.z-t.z)<rngOf(t)){t.yaw=Math.atan2(p.x-t.x,p.z-t.z);G.N.push({x:p.x,z:p.z,x0:t.x,z0:t.z,own:t,t:0});have++;AU.play('pop0');break}}}}continue}if(t.burst>0&&t.kind==='mrl'){t.bt-=dt;if(t.bt<=0){t.bt=.13;t.burst--;let e=t.be&&!t.be.dead?t.be:t.be=target(t);if(e){const s=((t.burst%4)-1.5)*.18,x=t.x+Math.cos(t.yaw)*s+Math.sin(t.yaw)*.5,z=t.z-Math.sin(t.yaw)*s+Math.cos(t.yaw)*.5,T=.7+Math.hypot(e.x-t.x,e.z-t.z)*.065,p=at(e.P,Math.min(e.P.len,e.s+(e.stun>0?0:speed(e))*T+rnd(-.8,.8)),e.off*.5+rnd(-.5,.5));G.M.push({k:'rkt',x0:x,y0:1.35,z0:z,x,y:1.35,z,tx:p.x,tz:p.z,T,t:0,dmg:t.s.dmg,sp:t.s.splash,burn:t.s.burn,own:t});smoke(x-Math.sin(t.yaw)*1.1,.9,z-Math.cos(t.yaw)*1.1,.35,.45,.8,.45);flash(x,1.4,z,4,[1,.6,.3],2.2,.12);t.rec=1;AU.play('sam')}else t.burst=0}}
  else if(t.burst>0){t.bt-=dt;if(t.bt<=0){t.bt=.16;t.burst--;const e=t.be&&!t.be.dead?t.be:target(t);if(e){const s=(t.burst&1)?1:-1,x=t.x+Math.cos(t.yaw)*s*.38,z=t.z-Math.sin(t.yaw)*s*.38;G.M.push({k:'msl',x,y:1.4,z,vx:Math.sin(t.yaw)*3,vy:4.4,vz:Math.cos(t.yaw)*3,e,t:0,dmg:t.s.dmg,sp:t.s.splash,own:t,tx:e.x,ty:e.y,tz:e.z});for(let i=0;i<3;i++)smoke(x-Math.sin(t.yaw)*.6,1.1,z-Math.cos(t.yaw)*.6,.35,.5,.8,.5);flash(x,1.4,z,4,[1,.6,.3],2.4,.14);AU.play('sam')}}}
  if(t.kind==='dro')continue;if(!t.tg||t.tg.dead||(t.rt=(t.rt||0)-dt)<0){t.tg=target(t);t.rt=.2}
  const e=t.tg;if(e){const d=Math.hypot(e.x-t.x,e.z-t.z);if(d>rngOf(t)+e.d.r){t.tg=null;continue}const y=Math.atan2(e.x-t.x,e.z-t.z);t.yaw=turn(t.yaw,y,dt*(t.kind==='rail'?3.4:t.kind==='las'||t.kind==='flm'?9:6));t.pit=lerp(t.pit,Math.atan2(e.y+e.d.h*.5-.9,d),dt*8);
   if(t.cd<=0&&(t.kind==='arc'||t.kind==='cry'||t.s.global||Math.abs(angd(t.yaw,y))<.14)){t.cd=t.s0=t.s.rate;fire(t,e)}}else if(t.kind!=='arc'&&t.kind!=='cry'&&!t.s.global){t.yaw+=Math.sin(G.t*.5+t.x)*dt*.25;t.pit=lerp(t.pit,0,dt*2)}}
 // drones
 for(const d of G.D){const t=d.t,off=t.stun>0;d.ph+=dt;d.cd-=dt*(t.jam?.5:1)*(G.od>0?2:1);if(!d.tg||d.tg.dead||Math.hypot(d.tg.x-t.x,d.tg.z-t.z)>rngOf(t)+.5||(d.rt=(d.rt||0)-dt)<0){d.tg=off?null:target(t);d.rt=1}
  const e=d.tg,gx=e?e.x+Math.cos(d.ph*1.3)*1.3:t.x+Math.cos(d.ph*.9)*1.05,gz=e?e.z+Math.sin(d.ph*1.3)*1.3:t.z+Math.sin(d.ph*.9)*1.05,gy=e?Math.max(1.5,e.y+.7):1.75+Math.sin(d.ph)*.15;
  d.vx=lerp(d.vx,clamp((gx-d.x)*3,-5,5),dt*5);d.vz=lerp(d.vz,clamp((gz-d.z)*3,-5,5),dt*5);d.x+=d.vx*dt;d.z+=d.vz*dt;d.y+=(gy-d.y)*dt*3;d.yaw=turn(d.yaw,e?Math.atan2(e.x-d.x,e.z-d.z):Math.atan2(d.vx,d.vz),dt*8);
  if(e&&d.cd<=0&&Math.hypot(e.x-d.x,e.z-d.z)<2.6){d.cd=t.s.rate;line([d.x,d.y-.05,d.z],[e.x,e.y+e.d.h*.5,e.z],.022,[1.6,3.2,.8],.07);part({x:d.x,y:d.y,z:d.z,s0:.2,s1:.1,r:2,g:3,b:1,a:1,life:.05,type:1,add:1});hit(e,t.s.dmg,t.s.type,t);AU.play('dro')}}
 // mines
 {let n=0;for(const m of G.N){m.t+=dt;let go=false;if(m.t>.7)for(const e of G.E)if(!e.dead&&!e.d.air&&(e.x-m.x)**2+(e.z-m.z)**2<(.3+e.d.r*.45)**2){go=true;break}
  if(!go){G.N[n++]=m;continue}const s=m.own.s;boom(m.x,.12,m.z,s.splash*.62);splash(m.x,.2,m.z,s.splash,s.dmg,'blast',m.own,0);if(s.conc)for(const e of G.E)if(!e.dead&&!e.d.air&&Math.hypot(e.x-m.x,e.z-m.z)<s.splash)e.stun=Math.max(e.stun,e.d.boss?.25:s.conc)}G.N.length=n}
 // projectiles
 for(const m of G.M){m.t+=dt;if(m.k==='msl'){if(m.e&&!m.e.dead){m.tx=m.e.x;m.ty=m.e.y+m.e.d.h*.5;m.tz=m.e.z}const dx=m.tx-m.x,dy=m.ty-m.y,dz=m.tz-m.z,l=Math.hypot(dx,dy,dz)||1,v=Math.min(13,5+m.t*12),k=Math.min(1,dt*(2+m.t*14));m.vx=lerp(m.vx,dx/l*v,k);m.vy=lerp(m.vy,dy/l*v,k);m.vz=lerp(m.vz,dz/l*v,k);const px=[m.x,m.y,m.z];m.x+=m.vx*dt;m.y+=m.vy*dt;m.z+=m.vz*dt;
   line(px,[m.x,m.y,m.z],.07,[3,1.5,.5],.12);if((m.sm=(m.sm||0)+dt)>.03){m.sm=0;const k2=ENV.smoke*.6;part({x:m.x,y:m.y,z:m.z,s0:.1,s1:.34,r:k2,g:k2,b:k2,a:.45,life:.7})}if(l<.45||m.t>4||m.y<.05){m.done=1;boom(m.x,Math.max(.1,m.y),m.z,.62);splash(m.x,m.y,m.z,m.sp,m.dmg,'blast',m.own)}}
  else if(m.k==='bomb'){m.vy-=14*dt;m.x+=m.vx*dt;m.z+=m.vz*dt;m.y+=m.vy*dt;if(m.y<.1){m.done=1;boom(m.x,.1,m.z,1.7);G.shake=Math.max(G.shake,.6);splash(m.x,.2,m.z,2.3,70*hpMul(G.wave),'blast',null)}}
  else{const u=m.t/m.T,arc=m.arc??2.2+m.T*1.4;const ox=m.x,oy=m.y,oz=m.z;m.x=lerp(m.x0,m.tx,u);m.z=lerp(m.z0,m.tz,u);m.y=lerp(m.y0,m.tw?.9:.15,u)+4*arc*u*(1-u);m.px=ox;m.py=oy;m.pz=oz;if((m.k==='rkt'||m.k==='icb')&&(m.sm=(m.sm||0)+dt)>.04){m.sm=0;const q=ENV.smoke*.5;part({x:m.x,y:m.y,z:m.z,s0:.1,s1:.3,r:q,g:q,b:q,a:.35,life:.6})}line([ox,oy,oz],[m.x,m.y,m.z],.05,m.tw?[4,1,.4]:[3,1.8,.7],.14);
   if(u>=1){m.done=1;if(m.tw){boom(m.x,.9,m.z,.8);if(m.tw.pad.tower===m.tw)stunTower(m.tw,m.stun)}else{boom(m.x,.15,m.z,m.k==='icb'?m.dmg&&m.sp*.78:m.sp*.66);if(m.k==='icb')G.shake=Math.max(G.shake,.55);splash(m.x,.2,m.z,m.sp,m.dmg,'blast',m.own,0);if(m.conc||m.burn)for(const e of G.E)if(!e.dead&&!e.d.air&&Math.hypot(e.x-m.x,e.z-m.z)<m.sp){if(m.conc)e.stun=Math.max(e.stun,e.d.boss?.2:m.conc);if(m.burn){e.burn=Math.max(e.burnT>0?e.burn:0,m.burn);e.burnT=2.4;e.burnBy=m.own}}}}}}
 G.M=G.M.filter(m=>!m.done);
 for(const j of G.J){const o=j.u;j.u+=dt*20;while(j.n<8&&j.u>-7.5+j.n*1.5){const u=-7.5+j.n*1.5,q=(j.n&1?1:-1)*.35;G.M.push({k:'bomb',x:j.x+j.dx*u+j.dz*q,y:6,z:j.z+j.dz*u-j.dx*q,vx:j.dx*4,vy:-3,vz:j.dz*4,t:0});j.n++}}
 G.J=G.J.filter(j=>j.u<56);
 for(const x of G.X){x.ct+=dt;x.flash=0;if(x.air&&!x.down){x.vy-=5*dt;x.y+=x.vy*dt;x.yaw+=dt*5;x.rl=(x.rl||0)+dt*.7;x.x+=Math.sin(x.yaw)*dt;x.z+=Math.cos(x.yaw)*dt;if(rnd()<dt*40)smoke(x.x,x.y,x.z,.5,.6,1.2,.1);if(x.y<.25){x.down=1;x.ct=x.life-3;boom(x.x,.2,x.z,x.d.boss?2.6:1.3);chunks(x.x,.2,x.z,8,3.5);if(x.d.boss)G.shake=1}}
  else{if(x.fall)x.pt=-Math.min(PI/2,x.ct*6);else if(rnd()<dt*8)smoke(x.x,.4,x.z,.5,.5,1.4,.08);if(x.ct>x.life-1)x.y-=dt*.8}}
 G.X=G.X.filter(x=>x.ct<x.life);
 if(G.hp<11&&rnd()<dt*(G.hp<=0?26:12-G.hp))smoke(W.base.x+rnd(-1.6,1.6),1.2,W.base.z+rnd(-1.6,1.6),.8,.6,2.4,.1);
 if(G.ai&&!G.over){G.aiT-=dt;if(G.aiT<0){G.aiT=.5;think()}}
 stepFx(dt)}

/* ───────────── AI commander ───────────── */
const PW={gun:31,flm:46,arc:38,sam:36,art:44,dro:42,rail:52,las:54,mrl:60,min:44,cry:44,sil:80},pw=(k,l)=>PW[k]*Math.pow(1.47,l-1)*(l>=LP?1.35:1)*(l>=LVMAX?1.3:1);
function think(){const TT=G.T.filter(t=>!t.base);const cnt={},air=G.next.concat(G.q||[]).some(g=>EN[g.k].air),arm=G.wave>=3;for(const t of TT)cnt[t.kind]=(cnt[t.kind]||0)+1;
 const val=k=>{let v=1/(1+.4*(cnt[k]||0));if(k==='sam'&&(air||G.wave>6))v*=1.35;if(k==='sam'&&G.wave<2)v*=.3;if(k==='gun')v*=arm?.9:1.7;if('rail,art,mrl,las,sil'.includes(k))v*=arm?1.2:.8;if(k==='arc'&&!cnt.arc&&TT.length>1)v*=1.3;if(k==='dro')v*=.85;if(k==='sil'&&(G.wave<9||cnt.sil>2))v*=.1;return v};
 if(!G.pick||G.t>G.pick.until||(G.pick.pad&&G.pick.pad.tower)||(G.pick.t&&!TT.includes(G.pick.t))){let b=null,bs=0,tp=1,gp=0,al=0;for(const t of TT)if(t.kind!=='rad'){const q=pw(t.kind,t.lvl);tp+=q;if(!t.d.air)gp+=q;al+=t.lvl/TT.length}const heavy=gp/tp>.38?.3:1,o=(s,x)=>{const k=x.k||x.t.kind;if(k!=='rad'&&!TW[k].air)s*=heavy;if(x.t)s/=1+.4*Math.max(0,x.t.lvl-al);s*=rnd(.92,1.08);if(s>bs){bs=s;b=x}};
  for(const p of W.pads)if(!p.tower)for(const k of KINDS){if(k==='rad'){let s=0;if(TT.length>5&&(cnt.rad||0)<3)for(const t of TT)if(!t.bD&&t.kind!=='rad'&&Math.hypot(t.x-p.x,t.z-p.z)<5.2)s+=pw(t.kind,t.lvl)*W.cover(t.x,t.z,t.s.rng)**.8*.4;o(s/cost(k,0),{pad:p,k,c:cost(k,0)});continue}o(pw(k,1)*W.cover(p.x,p.z,Math.min(9.5,TW[k].rng))**.8*val(k)/cost(k,0),{pad:p,k,c:cost(k,0)})}
  for(const t of TT)if(t.lvl<LVMAX){const c=cost(t.kind,t.lvl);if(t.kind==='rad'){let s=0;for(const q of TT)if(q.bD&&Math.hypot(t.x-q.x,t.z-q.z)<5.2)s+=pw(q.kind,q.lvl)*W.cover(q.x,q.z,q.s.rng)**.8*.07;o(s/c,{t,c})}else o((pw(t.kind,t.lvl+1)-pw(t.kind,t.lvl))*W.cover(t.x,t.z,Math.min(9.5,t.s.rng))**.8*.8/c,{t,c})}G.pick=b;
  const B=G.base,left=WIN-G.wave,n=TT.length;let k=null;if(G.wave>2&&n>5&&rnd()<.4){if(B.eco<5&&left*30>bCost('eco')*2.2)k='eco';else if(B.shop<4&&n>9&&bCost('shop')<150+G.wave*28)k='shop';else if(G.hp<maxHp()*.75&&bCost('wall')<100+G.wave*22)k='wall';else if(G.wave>11&&B.gun<5&&bCost('gun')<G.wave*24)k='gun';else if(G.wave>14&&bCost('cmd')<G.wave*18)k='cmd';if(k&&B[k]>=5)k=null}
  if(k)G.pick={b:k,c:bCost(k)};if(G.pick)G.pick.until=G.t+30}
 if(G.hp<maxHp()-6&&G.hp<14&&G.cash>=fixCost()&&rnd()<.3)baseFix();
 const p=G.pick;if(p&&G.cash>=p.c){p.b?baseUp(p.b):p.t?upgrade(p.t,rnd()<.5?0:1):build(p.pad,p.k);G.pick=null}
 if(G.ab.od.cd<=0&&G.E.reduce((s,e)=>s+e.d.th,0)>25+G.wave*3)overdrive();
 if(G.ab.air.cd<=0&&G.E.length){let b=null,bs=0;for(const e of G.E){if(e.d.air||e.s<4)continue;let s=0;for(const o of G.E)if(!o.d.air&&Math.hypot(o.x-e.x,o.z-e.z)<3.5)s+=o.d.th;if(s>bs){bs=s;b=e}}if(bs>12+G.wave*1.4){const q=at(b.P,Math.min(b.P.len,b.s+speed(b)*2.2));strike(q.x,q.z)}}
 if(G.ab.emp.cd<=0&&G.E.some(e=>e.P.len-e.s<7&&e.hp>e.max*.25)&&G.E.reduce((s,e)=>s+e.d.th,0)>6)emp()}
