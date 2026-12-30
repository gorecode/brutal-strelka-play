import{c as Tl,N as Tn,S as hn,C as Ie,R as bl,V as Rt,w as Kr,M as Kt,F as Ws,W as ea,a as zn,b as st,L as xn,H as lr,U as Vn,D as At,B as Dt,d as ti,e as ie,f as It,p as wl,E as Rl,g as ut,P as bn,A as Al,h as gr,i as dn,j as er,k as Eo,l as bi,m as wi,n as To,o as yl,q as vn,r as tr,s as Cl,t as Ll,u as ui,O as Pl,v as Ul,x as Dl,y as Il,z as Nl,G as Ol,I as Fl,J as kl,K as Bl,Q as Gl,T as Hl,X as zl,Y as Vl,Z as Wl,_ as Xl,$ as bo,a0 as Xs,a1 as Rn,a2 as Yi,a3 as Qt,a4 as mi,a5 as Ks,a6 as kn,a7 as Kl,a8 as ql,a9 as Yl,aa as $l,ab as qs,ac as jl,ad as Zl,ae as Ql,af as Jl,ag as Ke,ah as ef,ai as tf,aj as nf,ak as Nt,al as yn,am as pn,an as ct,ao as Ys,ap as Bn,aq as cn,ar as nr,as as $s,at as js,au as Zs,av as tn,aw as rf,ax as of,ay as af,az as sf,aA as Qs,aB as On,aC as cf,aD as lf,aE as ff,aF as Js,aG as uf,aH as ec,aI as tc,aJ as _r,aK as vr,aL as Mr,aM as xr,aN as tt,aO as ta,aP as na,aQ as ia,aR as ra,aS as oa,aT as aa,aU as sa,aV as ca,aW as la,aX as fa,aY as ua,aZ as da,a_ as pa,a$ as ha,b0 as ma,b1 as ga,b2 as _a,b3 as va,b4 as Ma,b5 as xa,b6 as Sa,b7 as Ea,b8 as Ta,b9 as ba,ba as wa,bb as Ra,bc as Aa,bd as ya,be as qr,bf as Yr,bg as $r,bh as jr,bi as Zr,bj as Qr,bk as Jr,bl as df,bm as Ca,bn as pf,bo as $i,bp as hf,bq as La,br as Pa,bs as An,bt as eo,bu as to,bv as mf,bw as nc,bx as ic,by as fr,bz as gf,bA as _f,bB as rc,bC as nn,bD as Ua,bE as oc,bF as Da,bG as ac,bH as Ri,bI as ni,bJ as sc,bK as yt,bL as vf,bM as cc,bN as Mf,bO as Ia,bP as Tt,bQ as xf,bR as Sf,bS as Ef,bT as Tf,bU as bf,bV as wf,bW as Rf,bX as Af,bY as yf,bZ as Cf,b_ as Lf,b$ as no,c0 as Pf,c1 as Uf,c2 as Df,c3 as If,c4 as Nf,c5 as Of,c6 as Ff,c7 as fn,c8 as on,c9 as Ot,ca as Jt,cb as lc,cc as kf,cd as io,ce as fc,cf as mt,cg as uc,ch as dc,ci as vi,cj as Bf,ck as ro,cl as oo,cm as pc,cn as Vt,co as Na,cp as Gn,cq as Gf,cr as wo,cs as hc,ct as mc,cu as gc,cv as _c,cw as Hf,cx as Mi,cy as vc,cz as an,cA as zf,cB as si,cC as Ro,cD as Vf,cE as Wf,cF as Xf,cG as Sr,cH as Mc,cI as xc,cJ as Kf,cK as Sc,cL as Ao,cM as qf,cN as Yf,cO as $f,cP as Ec,cQ as jf,cR as ao,cS as Zf,cT as Tc,cU as Qf,cV as Oa,cW as Fa,cX as ka,cY as Jf,cZ as eu,c_ as tu,c$ as bc,d0 as nu,d1 as iu,d2 as Er}from"./three-ByJWtEgJ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const lt=(e,t,n)=>Math.max(t,Math.min(n,e)),Ye=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function Qn(e,t,n){return((n.x-e.x)*Math.sin(t)-(n.z-e.z)*Math.cos(t))/Math.max(.001,Ye(e,n))}const wt={x:0,z:-2.3,w:1.72,d:.36},ci=[-1,1].map(e=>({x:e*3,z:wt.z,w:1.28,d:.52})),wc=[-1,1].flatMap(e=>[{x:-8.8*e,z:-4.5*e,w:.32,d:2.7},{x:8.9*e,z:-4.8*e,w:.1,d:2.25}]),yo=[...ci,...wc],Co=[{...wt,w:4.28,d:.52},...wc];function ru(e,t,n){return Math.abs(e.x-t.x)<t.w+n&&Math.abs(e.z-t.z)<t.d+n}function ou(e,t,n,i){let r=0,o=1;for(const a of["x","z"]){const s=t[a]-e[a],l=n[a]-e[a],c=(a==="x"?n.w:n.d)+i;if(Math.abs(s)<1e-5){if(Math.abs(l)>=c)return!1}else{const u=l/s,f=c/Math.abs(s);if(r=Math.max(r,u-f),o=Math.min(o,u+f),r>=o)return!1}}return!0}function vt(e,t,n,i=0){return!(n?yo:Co).some(r=>ou(e,t,r,i))}function bt(e,t,n,i,r=.32){let o=!1;for(const a of["x","z"]){const s=a==="x"?t:n;if(s===0)continue;const l=a==="x"?10:11,c=e[a]+s;e[a]=lt(c,-l,l),e[a]!==c&&(o=!0);for(const u of i?yo:Co){if(!ru(e,u,r))continue;const f=a==="x"?u.w:u.d;e[a]=u[a]-Math.sign(s)*(f+r+1e-5),o=!0}}return o}function Ba(e,t,n){return Math.abs(e.x+t)<wt.w-.32&&Math.abs(e.z+n-wt.z)<ci[0].d+.32}function Ga(e){const t=[];for(const i of e?yo:Co)for(const r of[-1,1])for(const o of[-1,1])t.push({x:i.x+r*(i.w+.47),z:i.z+o*(i.d+.47)});const n=t.map(i=>t.map(r=>vt(i,r,e,.31)?Ye(i,r):1/0));for(let i=0;i<t.length;i++)for(const r of n)for(let o=0;o<t.length;o++)r[o]=Math.min(r[o],r[i]+n[i][o]);return{corners:t,costs:n}}const au=[Ga(!1),Ga(!0)];function su(e,t,n){if(vt(e,t,n,.31))return t;const{corners:i,costs:r}=au[Number(n)];let o=1/0,a=t;for(const[s,l]of i.entries()){if(!vt(t,l,n,.31))continue;const c=Ye(t,l);for(const[u,f]of i.entries()){const d=Ye(e,f)+r[u][s]+c;d<o&&Ye(e,f)>.025&&vt(e,f,n,.31)&&(o=d,a=f)}}return a}const wn=1/120,Lo=.19,Ha=.31,za=4.6,Hn=.82,Va=[0,1,2,3,4,5],so=[{hp:3,speed:7.5,reach:1.7,range:2.12,arc:.8,cue:"wind"},{hp:3,speed:8.6,reach:1.46,range:1.85,arc:.8,cue:"jars"},{hp:5,speed:4.7,reach:6.5,range:2.12,arc:-1,cue:"brace"},{hp:5,speed:5.6,reach:1.74,range:2.28,arc:.88,cue:"wrench"},{hp:3,speed:7.5,reach:1.58,range:1.96,arc:.86,cue:"feint"},{hp:4,speed:5.1,reach:2.92,range:3.42,arc:.26,cue:"fish"}];function Sn(e,t,n=0,i=1){const r=Math.min(1.6,(i-1)*.16),o=so[n],a=[Math.max(.39,.78-(i-1)*.037),.43-r*.06,.73,.87-r*.07,.65-r*.05,.76-r*.07];return{x:e,z:t,phase:"approach",timer:0,hp:o.hp+Math.min(3,Math.floor(i/4)),walk:0,moving:!1,dx:0,dz:0,role:n,speed:o.speed+r,warning:a[n],retreat:0,rush:0,rammed:new Set,second:!1,hand:0,readUntil:0,last:-2,force:0,launched:!1,angle:0,flinch:0}}function Po(e){return e.kind==="teeth"||e.teeth===!0}const cu={jab:{contact:.09,end:.31},cross:{contact:.16,end:.5},lid:{contact:.13,end:.53},bat:{contact:.295,end:.94},axe:{contact:.405,end:1.14}},_n={hook:{hand:-1,contact:.145,end:.4,buffer:.16,height:1.46,reach:1.75,arc:.47},upper:{hand:1,contact:.185,end:.46,buffer:.13,height:1.53,reach:1.82,arc:.9},hammer:{hand:1,contact:.24,end:.59,buffer:.09,height:1.72,reach:2.08,arc:.82},execute:{hand:1,contact:.245,end:.6,buffer:.36,height:1.04,reach:1.86,arc:.88}};function Wa(e,t){const n=e.move?_n[e.move].height:e.hand===1&&e.weapon!=="bat"?1.59:1.19;return{x:t.x,y:n,z:t.z}}function Xa(e){return e.role===3&&e.phase==="wind"}function Tr(e){return e.role===4&&e.phase==="contact"&&!e.second}function lu(e){return e.weapon==="lid"?0:e.weapon==="axe"?5:e.weapon==="bat"&&e.move==="hammer"?3:e.move||e.hand===1?2:1}function fu(e,t,n){if(!(e.weapon||n-t.last>.78)){if(t.hand===1&&e.move==="hook")return{power:3,bonus:50,name:"БОКОВОЙ"};if(!(t.hand!==-1||e.hand!==1)){if(e.move==="upper")return{power:4,bonus:t.lastMove==="hook"?65:55,name:"СНИЗУ"};if(e.move==="hammer")return{power:4,bonus:60,name:"МОЛОТ"};if(!e.move)return{power:3,bonus:40,name:"ДВОЙКА"}}}}function uu(e,t){return e.weapon==="axe"?"split":e.weapon==="bat"?"crush":e.move==="execute"?"behead":e.move==="hammer"?t?"crush":"kneel":t?"launch":"fall"}const Ka=1.36,qa=["bat","lid","axe"],du=2.35,Rc=30,En=[[-6.3,-10.7],[6.3,-10.7],[-5.6,10.5],[5.6,10.5],[-9.6,0],[9.6,0]],pu={4:[0,1,2,4],5:[0,3,5,4,2]},Ac=5,xi=14,ji=20;function br(e,t=Ac){const n=(xi-t)/ji,i=(xi+t)*n/2;return e>i?n+(e-i)/xi:(Math.sqrt(t**2+2*ji*Math.max(e,0))-t)/ji}class Ai{player={x:0,z:4,yaw:0,pitch:-.12,hp:100,walk:0};enemies=[{...Sn(...En[0]),flank:{x:0,z:wt.z+.92,until:1.4}}];events=[];state="play";time=0;freeze=0;damage=0;attack=null;queued=0;score=0;wave=1;cleared=0;nextWave=0;nextAttack=0;reserves=0;broken=!1;smashTime=0;drops=[];corpses=[];deaths=0;right=null;shield=!1;guard=!1;parryUntil=0;guardReady=0;slip=0;side=0;footworkReady=0;counter=0;feedback="";until=0;bursts=[];emit(t,n=this.player){this.events.push({cue:t,x:n.x,z:n.z})}notify(t,n=.7){this.feedback=t,this.until=this.time+n}burst(t,n,i,r=this.player.yaw,o){const a={x:t.x,z:t.z,y:n,kind:i,angle:r,age:0,role:t.role??0};return o&&(a.death=o),this.bursts.push(a),a}inGuardArc(t){return Qn(this.player,this.player.yaw,t)>(this.shield?.03:.34)}nextThreat(){let t;for(const n of this.enemies){const i=Tr(n);if(n.phase!=="wind"&&!i)continue;const r=i?n.timer+Ha:n.timer;if(!t||r<t.timer){const o=n.role!==4?0:i||n.second?2:1;t={enemy:n,timer:r,punch:o}}}return t}block(t){if(!t){this.guard=!1;return}this.state!=="play"||this.guard||this.slip>0||this.attack?.weapon||this.attack?.move||(this.attack=null,this.queued=0,this.guard=!0,this.parryUntil=this.time>=this.guardReady?this.time+Lo:0,this.guardReady=this.time+.36)}dodge(t){this.state!=="play"||this.time<this.footworkReady||this.attack?.weapon||this.attack?.move||(this.guard=!1,this.attack=null,this.queued=0,this.side=t,this.slip=.32,this.footworkReady=this.time+.79,this.emit("dodge"))}punch(t){this.startStrike(t)}special(t){this.startStrike(_n[t].hand,t)}accepts(t){if(this.state!=="play"||this.slip>.18||this.queued)return!1;const n=this.attack;return n?t==="execute"&&(n.move===t||n.age<n.contact)?!1:n.end-n.age<=(t?_n[t].buffer:.135):!0}finisherTarget(t){const n=this.targets(this.right,"execute"),i=t??n[0];if(!(!i||t&&!n.includes(t))&&!(this.attack&&this.attack.end-this.attack.age>=i.timer))return i}canFinish(){return this.finisherCue()?.ready??!1}finisherCue(){if(!this.enemies.some(i=>i.finishable)||!this.accepts("execute"))return;const t=this.finisherTarget();if(!t&&(this.attack||this.slip))return;const n=t??this.aimedTargets(this.right,"execute","approach")[0];if(n)return{ready:!!t,fraction:n.timer/(n.finishDuration??n.timer)}}startStrike(t,n,i){if(!this.accepts(n))return;const r=n&&_n[n],o=t===1?this.right:this.shield?"lid":null;if(n==="execute"){if(i=this.finisherTarget(i),!i){this.notify("V  •  Вплотную к оглушённому");return}this.attack||(i.timer=Math.max(i.timer,_n.execute.contact+wn))}if(this.attack){this.queued=n?{move:n,target:i}:t;return}const{contact:a,end:s}=r??cu[o??(t===1?"cross":"jab")];this.guard=!1,this.attack={hand:t,move:n,target:i,age:0,contact:a,end:s,weapon:o,hit:!1},this.emit(n??(o==="bat"?"flurry":"swing"))}nearest(){let t;for(const n of this.drops)n.item==="lid"&&this.shield||n.item===this.right||n.flying||n.y>.35||Ye(n,this.player)>du||!vt(this.player,n,this.broken)||(!t||Ye(this.player,n)<Ye(this.player,t))&&(t=n);return t}drop(t,n,i,r,o=!1){const a={item:t,x:n.x,z:n.z,y:1.04,vx:Math.sin(i)*r,vz:-Math.cos(i)*r,vy:o?1.75:2.85,flying:o,spin:i};if(this.drops.push(a),this.drops.length>Rc){const s=this.drops.findIndex(l=>!l.flying&&l.y===0);this.drops.splice(Math.max(0,s),1)}return a}pickup(){if(this.state!=="play"||this.attack)return;const t=this.nearest();if(!t){this.notify("Подойди ближе");return}this.drops.splice(this.drops.indexOf(t),1),t.item==="lid"?this.shield=!0:(this.right&&this.drop(this.right,this.player,this.player.yaw-.84,1.7),this.right=t.item),this.emit("pick"),this.notify(t.item==="lid"?"ЛКМ  ·  толчок     F  ·  сбросить":t.item==="bat"?"ПКМ  ·  по дуге     Q  ·  бросить":"ПКМ  ·  рубить     Q  ·  бросить",1.45)}discard(t=!1){this.state!=="play"||this.attack||(t&&this.shield?(this.shield=!1,this.drop("lid",this.player,this.player.yaw-1.3,1.84),this.emit("drop")):!t&&this.right?(this.drop(this.right,this.player,this.player.yaw,14,!0),this.right=null,this.emit("throw")):this.notify("Рука пуста"))}hurt(t,n,i,r,o,a=0,s){if(t.hp<=0)return;t.rush=t.retreat=0,t.second=!1,t.finishable&&(this.until=0),t.finishable=!1,t.rammed.clear(),t.flank=null,t.hp-=n;const l=t.hp<=0;this.score+=10*n+(l?100:0),this.freeze=Math.max(this.freeze,i?.096:.045),this.emit(i?"heavy":"hit",t);const c=s?.y??(o?1.599:1.21);l&&(t.death=s?.death??(i?"launch":"fall"));const u=i&&o&&!l?"teeth":"blood",f=this.burst(t,c,u,r,t.death);if(l&&i&&o&&(f.teeth=!0),t.flinch=.2,l){t.phase="down",t.timer=Hn,t.launched=i&&t.death!=="behead",t.force=t.death==="kneel"?0:t.launched?17:4.7,t.angle=r;const d=qa[this.deaths++%qa.length];if(t.role===0){const h=this.drop("bat",t,r+Math.PI*.53,1.1);bt(h,Math.cos(r)*.24,Math.sin(r)*.24,this.broken,.07),h.spin=-1.03}if(d!=="bat"||t.role!==0){const h=d==="bat"?t.role===1?"lid":"axe":d;if(t.death==="kneel"&&h==="lid"){const _=this.drop(h,t,r+Math.PI*.46,1.9);bt(_,Math.cos(r)*.34,Math.sin(r)*.34,this.broken,.07),_.y=.54,_.vy=1.7}else this.drop(h,t,r-Math.PI*.46,1.15)}}else t.phase="stun",t.timer=i?.47:.28,t.force=a||(i?11:0),t.angle=r}targets(t,n=this.attack?.move){return this.aimedTargets(t,n,"strike")}aimedTargets(t,n,i){const r=this.player,o=t==="bat",a=t==="axe",s=t==="lid",l=!t&&this.counter>this.time,c=n&&_n[n],u=o?3.04:a?2.45:l?2.3:1.85,f=n==="hammer"&&(o||a)?u:c?.reach??u,d=n==="execute"?0:o?Ka:a?1.12:0,h=c?.arc??(o?.35:s?.45:.76),_=n==="hook"?r.yaw-.36:r.yaw;return this.enemies.filter(g=>{const m=Ye(g,r);return m>f&&(i==="strike"||Math.ceil((m-f)/(za*wn))*wn>=g.timer)?!1:g.hp>0&&m>=d&&(n!=="execute"||g.phase==="stun"&&g.finishable&&g.timer>0)&&(!this.attack?.target||this.attack.target===g)&&Qn(r,_,g)>h&&Math.abs(r.pitch)<.66&&vt(r,g,this.broken)}).sort((g,m)=>Qn(r,r.yaw,m)-Qn(r,r.yaw,g)||Ye(r,g)-Ye(r,m))}deflect(t){t.last=-2,this.emit("clang",t),this.burst(t,1.45,"spark"),this.notify("КЛЮЧ  •  X снизу")}openFinisher(t,n){t.phase="stun",t.second=!1,t.timer=n,t.finishDuration=n,t.force=0,t.finishable=!0}connect(t){const{hand:n,weapon:i,move:r}=t,o=i==="bat",a=i==="axe",s=i==="lid",l=r==="execute",c=r==="hook"?2:!r&&(o||s)?1/0:1;t.aim=void 0;for(const[u,f]of this.targets(i,r).entries()){if(u>=c)break;const d=!i&&!l&&this.counter>this.time;if((!r||!t.aim)&&(t.aim=Wa(t,f)),t.hit=!0,Xa(f)&&r!=="upper"&&!d){this.deflect(f);continue}if(!l&&(!i||r)&&!d&&n===f.hand&&this.time<f.readUntil){this.emit("block",f),this.notify("Меняй руки"),this.burst(f,1.3,"spark"),f.readUntil=this.time+.72,f.last=-2;continue}const h=!d&&u===0?fu(t,f,this.time):void 0,_=l?f.hp:d?5:h?.power??lu(t),g=l||d||!!h||a||n===1&&_>=f.hp&&r!=="hammer",m=r==="hook"?Math.atan2(f.x-this.player.x,this.player.z-f.z)+.68:this.player.yaw,p=s?7:o?5.8:r==="hook"&&!g?2.6:0,x=!o&&(n===1||r==="hook");if(this.hurt(f,_,g,m,x,p,{death:uu(t,g),y:r?_n[r].height:void 0}),f.hand=i&&!r?0:n,f.readUntil=this.time+.72,f.lastMove=r,f.last=i?-2:this.time,l?(this.counter=0,this.score+=100,this.notify("КАЗНЬ   +100")):d?(this.counter=0,this.notify("КОНТРУДАР   +75"),this.score+=75):h&&(this.notify(`${h.name}   +${h.bonus}`),this.score+=h.bonus),r==="hammer"&&f.hp>0){this.openFinisher(f,1.12);const v=d?"КОНТРУДАР +75":h?`МОЛОТ +${h.bonus}`:"ОГЛУШЁН";this.notify(v,f.timer)}}t.hit||(this.emit("miss"),o&&!l&&this.enemies.some(u=>u.hp>0&&Ye(u,this.player)<Ka)&&this.notify("Слишком близко   •   Q  бросить",1))}updateLoot(t){for(const n of this.drops){if(n.y<=0)continue;const i=Math.atan2(n.vx,-n.vz);if(bt(n,n.vx*t,n.vz*t,this.broken,.07)&&(n.flying=!1,n.vx=0,n.vz=0),n.y+=n.vy*t,n.vy-=14*t,n.spin+=t*11,n.y<=0&&(n.y=0,n.flying=!1,this.emit("drop",n)),!n.flying)continue;const r=this.enemies.find(o=>o.hp>0&&Ye(o,n)<.61&&vt(o,n,this.broken));r&&(Xa(r)?this.deflect(r):this.hurt(r,n.item==="axe"?4:2,!0,i,!1,5,{death:n.item==="axe"?"split":"crush"}),n.flying=!1,n.vx=0,n.vz=0,n.vy=1.15)}}incoming(t,n,i,r){const o=this.player;t.phase="contact",t.timer=.115;const a=this.inGuardArc(t),{arc:s,range:l}=so[t.role],c=t.role!==2&&i*t.dx+r*t.dz<s;if(t.role===3&&this.emit("chop",t),t.role===5&&this.emit("whip",t),c||n>l||t.role===5&&n<1.65||!vt(o,t,this.broken)){this.emit("miss",t);return}const u=Tr(t)?t.timer:void 0;if(this.slip>.025&&this.slip<.306&&a){this.counter=this.time+.59,this.emit("miss",t),this.notify("УКЛОН   •   Ответь сейчас",u);return}t.rush=0,t.rammed.clear();let f=Math.min(40,25+Math.floor((this.wave-1)*1.6));if((t.role===2||t.role===3)&&(f+=10),t.role===4&&(f=Math.round(f*(t.second?.85:.45))),this.guard&&a){if(this.emit(this.shield?"clang":"block",t),this.burst(t,1.44,"spark"),this.parryUntil>this.time){this.counter=this.time+.66,this.parryUntil=0,this.openFinisher(t,.8),this.emit("parry",t),this.freeze=Math.max(this.freeze,.064),this.notify("ПАРИРОВАНИЕ",t.timer);return}f=this.shield?0:5,this.notify(this.shield?"ЩИТ":"БЛОК   −5",u)}else this.attack=null,this.queued=0,t.role===1&&this.emit("smack",t),t.role===2&&this.emit("crash",t),this.emit("hurt",t),this.damage=.38,this.guard&&this.notify(`Мимо блока   −${f}`,u??this.damage);o.hp=Math.max(0,o.hp-f),o.hp||(this.state="lost",this.emit("lose"))}breakBench(t){this.broken=!0,this.smashTime=this.time,this.score+=80,this.burst(wt,.57,"wood",t),this.emit("crack",wt),this.notify("ПРОЛОМ   +80")}scatter(t,n,i){const r=Math.sin(i),o=-Math.cos(i);for(const a of this.enemies)if(!(a===t||a.hp<=0||t.rammed.has(a)||Ye(t,a)>.96||(a.x-t.x)*r+(a.z-t.z)*o<=0||!vt(t,a,this.broken)))if(this.hurt(a,t.rush?3:2,!0,i,!1,n*.85),t.rush)t.rammed.add(a);else{t.force*=.27;break}}push(t,n){const{x:i,z:r}=t,o=Math.sin(t.angle)*t.force*n,a=-Math.cos(t.angle)*t.force*n;if(!this.broken&&t.force>5&&Ba(t,o,a)&&this.breakBench(t.angle),bt(t,o,a,this.broken)){const s=Math.hypot(t.x===i+o?0:o,t.z===r+a?0:a);t.hp>0&&s>8*n&&(this.emit("wall",t),this.hurt(t,2,!0,t.angle,!1,0,{death:"crush"}),t.hp>0&&(this.openFinisher(t,.9),this.notify("У СТЕНЫ",t.timer))),t.force=0}t.force>8&&this.scatter(t,t.force,t.angle),t.force=Math.max(0,t.force-18*n)}charge(t,n){if(t.rush+=n,t.rush<=0){t.timer=br(Ye(t,this.player)-1.04)-t.rush;return}t.rush<=n&&this.emit("rush",t);const i=Math.min(xi,Ac+ji*t.rush),r=i*n,o=t.dx*r,a=t.dz*r,s=Math.atan2(t.dx,-t.dz),l=!this.broken&&Ba(t,o,a);if(bt(t,o,a,this.broken)){l&&this.breakBench(s),this.openFinisher(t,1.65),t.rush=0,t.rammed.clear(),t.flinch=.2,this.emit("crash",t),this.burst(t,1.53,"spark",s),this.notify("Оглушён",1);return}if(this.scatter(t,16,s),t.phase==="contact"){t.timer=.115;return}const c=this.player.x-t.x,u=this.player.z-t.z,f=c*t.dx+u*t.dz,d=Math.hypot(c,u);t.timer=br(d-1.04,i),f<=0?(t.phase="contact",this.emit("miss",t)):Math.abs(c*t.dz-u*t.dx)<.61&&d<=1.04&&this.incoming(t,d,c/d,u/d)}approach(t,n,i,r,o){const a=this.player;if(t.retreat>0){t.retreat=Math.max(0,t.retreat-n),bt(t,-t.dx*n*7,-t.dz*n*7,this.broken);return}t.role===0&&t.flank&&(Math.abs(a.x)>1.7||a.z<t.flank.z||Ye(t,t.flank)<.01||this.time>=t.flank.until)&&(t.flank=null);const s=t.role===0&&t.flank,l=t.role===2,{reach:c,cue:u}=so[t.role];if(!s&&i<=c&&vt(t,a,this.broken,l?.32:0)){if(this.time>=this.nextAttack){const g=t.warning+(l?br(i-1.04):0);this.nextAttack=this.time+Math.max(.31,g-.16)+(t.role===4?.43:0),this.emit(u,t),t.second=!1,Object.assign(t,{phase:"wind",timer:g,dx:r,dz:o}),t.role===3&&this.notify("КЛЮЧ  •  X снизу",g),t.role===5&&this.notify("РЫБА  •  Шагни вплотную",g),l&&(t.rush=-t.warning,this.notify("ТАРАН   •   Уйди с линии",g))}return}if(t.role===1){if(t.flank===void 0&&i<=5.3&&vt(t,a,this.broken,.32)){const g=Math.sign(t.x-a.x||1)*2.45,m={x:a.x-r*1.35+o*g,z:a.z-o*1.35-r*g,until:this.time+.75};t.flank=i>2.4&&Math.abs(m.x)<10&&Math.abs(m.z)<11&&vt(t,m,this.broken,.32)&&vt(m,a,this.broken,.32)?m:null}t.flank&&(this.time>=t.flank.until||Ye(t,t.flank)<.1||Ye(a,t.flank)>4)&&(t.flank=null)}const f=su(t,t.flank??a,this.broken),d=i<3.2&&t.role===0,h=s?xi:d?t.speed*(this.wave===1?.53:.62):t.speed,_=Math.min(1,h*n/Math.max(.001,Ye(t,f)));bt(t,(f.x-t.x)*_,(f.z-t.z)*_,this.broken)}feint(t,n){t.timer<=.3&&t.timer+n>.3&&this.emit("glove",t);const i=t.timer>t.warning-.18?-2.5:t.timer<=.3&&t.timer>.1?2.7:0;i&&bt(t,t.dx*i*n,t.dz*i*n,this.broken)}advance(t,n){if(t.force>0&&this.push(t,n),t.flinch=Math.max(0,t.flinch-n),t.timer-=n,t.rush>0){this.charge(t,n);return}const i=this.player;let r=Ye(i,t);const o=(i.x-t.x)/(r||1),a=r===0?1:(i.z-t.z)/r;switch(t.hp>0&&r<1.04&&vt(t,i,this.broken)&&(bt(i,o*(1.04-r),a*(1.04-r),this.broken),r=Ye(i,t),!t.rush&&r<1.04&&bt(t,-o*(1.04-r),-a*(1.04-r),this.broken)),t.phase){case"approach":this.approach(t,n,r,o,a);break;case"wind":t.role===2?this.charge(t,n):t.timer<=0?this.incoming(t,r,o,a):t.role===4&&!t.second&&this.feint(t,n);break;case"contact":if(t.timer<=0){if(Tr(t)){Object.assign(t,{phase:"wind",second:!0,timer:Ha,dx:o,dz:a}),this.emit("double",t);break}t.phase="follow",t.timer=.61,(t.role===1||t.role===5)&&(t.timer=.08,t.retreat=t.role===5?.44:.36,t.flank=void 0)}break;case"follow":case"stun":t.timer<=0&&(t.force=0,t.finishable=!1,t.phase="approach");break}}reinforce(){for(;this.enemies.length<9&&this.reserves;){const t=this.wave-this.reserves,n=pu[this.wave]?.[t]??Va[t%Va.length],i=n===2?9:5,r=t+Math.max(0,this.wave-3);let o;for(let a=0;a<En.length;a++){const[s,l]=En[(r+a)%En.length],c={x:s,z:l};if(Ye(this.player,c)>=i&&this.enemies.every(u=>Ye(u,c)>=2.4)){o=c;break}}if(!o)return;this.enemies.push(Sn(o.x,o.z,n,this.wave)),this.reserves--}}spawn(){this.wave++,this.reserves=this.wave,this.reinforce(),this.notify(this.wave===2?"«Они со мной»":`ВОЛНА  ${this.wave}`,1.35)}waves(t){for(let n=this.enemies.length-1;n>=0;n--){const i=this.enemies[n];i.phase==="down"&&i.timer<=0&&(this.corpses.push({x:i.x,z:i.z,angle:i.angle,role:i.role,death:i.death}),this.enemies.splice(n,1))}this.reserves&&this.reinforce(),!this.enemies.length&&(this.nextWave?(this.nextWave-=t,this.nextWave<=0&&(this.nextWave=0,this.spawn())):(this.cleared=this.wave,this.nextWave=1.15,this.score+=this.wave*100,this.player.hp=Math.min(100,this.player.hp+15),this.emit("win")))}tick(t,n=0,i=0){if(this.state!=="play")return;for(const c of this.bursts)c.age+=t;for(;this.bursts.length&&this.bursts[0].age>1.3;)this.bursts.shift();if(this.freeze>0){this.freeze-=t;return}const r=this.player;this.time+=t,this.damage=Math.max(0,this.damage-t);const o=Math.sin(r.yaw),a=Math.cos(r.yaw),s=(this.guard?2.25:za)*t/Math.max(1,Math.hypot(n,i));if(this.slip>0){this.slip=Math.max(0,this.slip-t);const c=t*3.1*this.side*Math.sin(this.slip/.32*Math.PI);bt(r,a*c,o*c,this.broken)}else if(n||i){bt(r,(a*n+o*i)*s,(o*n-a*i)*s,this.broken);const c=Math.floor(r.walk/Math.PI);r.walk+=t*11,Math.floor(r.walk/Math.PI)!==c&&this.emit("step")}const l=this.attack;if(l){const c=l.age;if(l.age+=t,l.age<l.contact&&(!l.weapon||l.move)){const[u]=this.targets(l.weapon,l.move);l.aim=u?Wa(l,u):void 0}if(l.age>=l.contact&&c<l.contact&&this.connect(l),l.age>=l.end){this.attack=null;const u=this.queued;this.queued=0,typeof u=="object"?this.startStrike(_n[u.move].hand,u.move,u.target):u&&this.punch(u)}}this.updateLoot(t);for(const c of this.enemies){const{x:u,z:f}=c,d=c.phase==="approach";if(d)for(const m of this.enemies){if(c===m||m.hp<=0||m.rush>0)continue;const p=Ye(c,m);if(p<.89&&vt(c,m,this.broken)){const x=(.89-p)*.48/(p||1);bt(c,(c.x-m.x||(p===0?.1:0))*x,(c.z-m.z)*x,this.broken)}}this.advance(c,t);const h=Math.hypot(c.x-u,c.z-f),_=c.rush>0&&c.phase==="wind"&&c.timer>.13,g=c.role===4&&c.phase==="wind"&&!c.second;if(c.moving=h>t*.5&&(c.phase==="approach"&&d||_||g),c.moving&&(c.walk+=h*(2*Math.PI/3.2)),!r.hp)return}this.waves(t)}}const un=[{title:"Один на один",groups:[[0]]},{title:"Они со мной",groups:[[1,0]]},{title:"Секция бокса",groups:[[4,0]]},{title:"Ночная смена",groups:[[3,5],[0]]},{title:"Наряд вызвали?",groups:[[2,1,4]]},{title:"Весь двор",groups:[[5,3],[4,1,0],[2]]}],yc=un.flatMap(e=>e.groups.flat()).length,hu=En.map(([e,t])=>({x:e,z:t})),Cc=10;function Ya(e){return structuredClone({score:e.score,deaths:e.deaths,wave:e.wave,cleared:e.cleared,player:e.player,drops:e.drops,corpses:e.corpses,right:e.right,shield:e.shield,time:e.time,broken:e.broken,smashTime:e.smashTime,parries:e.parries,finishes:e.finishes})}class qt extends Ai{victory=!1;parries=0;finishes=0;retries=0;group=0;checkpoint=Ya(this);constructor(){super(),this.enemies[0].warning=1.35}get round(){return un[this.wave-1]}get nextRound(){return this.nextWave?un[this.wave]:void 0}get finale(){return this.wave===un.length&&this.group===this.round.groups.length-1}get speed(){return this.finale&&this.enemies[0]?.phase==="down"?.45:1}emit(t,n){t==="parry"&&this.parries++,super.emit(t,n)}connect(t){const n=this.deaths;super.connect(t),t.move==="execute"&&this.deaths>n&&this.finishes++}sendGroup(){const t=this.player;for(const n of this.round.groups[this.group]){const i=hu.filter(a=>Ye(a,t)>=(n===2?9:5)&&this.enemies.every(s=>Ye(s,a)>2.4)),[r]=i.sort((a,s)=>Qn(t,t.yaw,s)-Qn(t,t.yaw,a)),o=Sn(r.x,r.z,n,this.wave);this.finale&&(o.hp=Cc),this.wave<=3&&(o.warning+=.18),this.enemies.push(o)}this.reserves=this.round.groups.slice(this.group+1).flat().length}reinforce(){this.enemies.length||!this.reserves||(this.group++,this.sendGroup(),this.notify(this.finale?"КАБАНОВ  •  Последнее слово":"Подкрепление!",1.25))}spawn(){if(this.wave===un.length){this.victory=!0;return}this.wave++,this.group=0,this.checkpoint=Ya(this),this.sendGroup()}waves(t){const n=this.cleared;super.waves(t),this.cleared>n&&(this.nextWave=this.wave===un.length?1.1:2.6,this.player.hp=Math.min(100,this.player.hp+15))}tick(t,n=0,i=0){this.victory||super.tick(t,n,i)}retry(){const t=new qt;return Object.assign(t,structuredClone(this.checkpoint)),t.checkpoint=this.checkpoint,t.retries=this.retries+1,t.player.hp=100,t.wave>1&&(t.enemies=[],t.sendGroup()),t}}function Lc(e,t){if(!t||e.inGuardArc(t))return"";const n=e.player,i=Math.atan2(t.x-n.x,n.z-t.z)-n.yaw;return Math.cos(i)<-.95?"СЗАДИ  •  Развернись":Math.sin(i)<0?"Повернись влево":"Повернись вправо"}function mu(e,t,n=Lc(e,t)){if(e.nextWave)return e.wave<un.length?"Осмотрись  •  E взять оружие":"";if(n)return n;if(e.guard)return e.shield?"ЩИТ":"БЛОК  •  После удара ответь ПКМ";if(e.counter>e.time)return"Контрудар  •  ПКМ";if(e.right&&!t)return e.right==="bat"?"ПКМ  •  Размахнись издали     Q  •  Бросить":"ПКМ  •  Рубить     Q  •  Бросить";if(t&&t.timer<=Lo)return"Сейчас!  SHIFT  •  Парирование";if(t?.role===2)return"Уйди с линии  •  ПРОБЕЛ";if(t?.role===3)return"Пробей защиту  •  X";if(t?.role===5)return"Подойди вплотную  •  W";if(e.wave===1){const i=e.enemies[0];return!i||i.hp<=0?"":i.hand===-1&&e.time-i.last<=.62?"Заверши двойку  •  ПКМ":t?"ЛКМ → ПКМ  •  Ударь сейчас":"Дождись замаха  •  ЛКМ → ПКМ"}return t?"Удерживай SHIFT  •  Блок":["","Веди цель мышью  •  Двойка ЛКМ → ПКМ","Хук → Апперкот  •  Z → X","Молот → Добивание  •  C → V","Уклон → Контрудар  •  Пробел → ПКМ","Парируй на красном  •  SHIFT → V"][e.wave-1]}const $a="strelka.controls.1";function ja(e,t){const n=e&&typeof e=="object"?e:{},{quality:i,volume:r,sensitivity:o,motion:a,tips:s}=n;return{quality:i==="high"||i==="low"?i:"auto",motion:typeof a=="boolean"?a:!t,tips:typeof s=="boolean"?s:!0,volume:typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<=100?r:85,sensitivity:typeof o=="number"&&Number.isInteger(o)&&o>=25&&o<=200?o:100}}function gu(e,t=()=>localStorage){let n;try{n=JSON.parse(t().getItem($a)??"null")}catch{}const i=ja(n,e);return{value:i,change(r){Object.assign(i,ja({...i,...r},e));try{return t().setItem($a,JSON.stringify(i)),!0}catch{return!1}}}}function Pc(){let e=null,t=!1,n=null,i=null;function r(o,a){n(o,a),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function _u(e){const t=new WeakMap;function n(s,l){const c=s.array,u=s.usage,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,u),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,c){const u=l.array,f=l.updateRanges;if(e.bindBuffer(c,s),f.length===0)e.bufferSubData(c,0,u);else{f.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<f.length;h++){const _=f[d],g=f[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let h=0,_=f.length;h<_;h++){const g=f[h];e.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=t.get(s);(!u||u.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:r,remove:o,update:a}}var vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ru=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Uu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",$u=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,od=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ld=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_d=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ad=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Od=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,np=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Op=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$p=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:vu,alphahash_pars_fragment:Mu,alphamap_fragment:xu,alphamap_pars_fragment:Su,alphatest_fragment:Eu,alphatest_pars_fragment:Tu,aomap_fragment:bu,aomap_pars_fragment:wu,batching_pars_vertex:Ru,batching_vertex:Au,begin_vertex:yu,beginnormal_vertex:Cu,bsdfs:Lu,iridescence_fragment:Pu,bumpmap_pars_fragment:Uu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Ou,color_fragment:Fu,color_pars_fragment:ku,color_pars_vertex:Bu,color_vertex:Gu,common:Hu,cube_uv_reflection_fragment:zu,defaultnormal_vertex:Vu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Xu,emissivemap_fragment:Ku,emissivemap_pars_fragment:qu,colorspace_fragment:Yu,colorspace_pars_fragment:$u,envmap_fragment:ju,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Qu,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:fd,envmap_vertex:ed,fog_vertex:td,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:rd,gradientmap_pars_fragment:od,lightmap_pars_fragment:ad,lights_lambert_fragment:sd,lights_lambert_pars_fragment:cd,lights_pars_begin:ld,lights_toon_fragment:ud,lights_toon_pars_fragment:dd,lights_phong_fragment:pd,lights_phong_pars_fragment:hd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:_d,lights_fragment_maps:vd,lights_fragment_end:Md,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:Sd,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Td,map_fragment:bd,map_pars_fragment:wd,map_particle_fragment:Rd,map_particle_pars_fragment:Ad,metalnessmap_fragment:yd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Ld,morphcolor_vertex:Pd,morphnormal_vertex:Ud,morphtarget_pars_vertex:Dd,morphtarget_vertex:Id,normal_fragment_begin:Nd,normal_fragment_maps:Od,normal_pars_fragment:Fd,normal_pars_vertex:kd,normal_vertex:Bd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:zd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:Kd,premultiplied_alpha_fragment:qd,project_vertex:Yd,dithering_fragment:$d,dithering_pars_fragment:jd,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:ep,shadowmap_vertex:tp,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:rp,skinning_vertex:op,skinnormal_vertex:ap,specularmap_fragment:sp,specularmap_pars_fragment:cp,tonemapping_fragment:lp,tonemapping_pars_fragment:fp,transmission_fragment:up,transmission_pars_fragment:dp,uv_pars_fragment:pp,uv_pars_vertex:hp,uv_vertex:mp,worldpos_vertex:gp,background_vert:_p,background_frag:vp,backgroundCube_vert:Mp,backgroundCube_frag:xp,cube_vert:Sp,cube_frag:Ep,depth_vert:Tp,depth_frag:bp,distanceRGBA_vert:wp,distanceRGBA_frag:Rp,equirect_vert:Ap,equirect_frag:yp,linedashed_vert:Cp,linedashed_frag:Lp,meshbasic_vert:Pp,meshbasic_frag:Up,meshlambert_vert:Dp,meshlambert_frag:Ip,meshmatcap_vert:Np,meshmatcap_frag:Op,meshnormal_vert:Fp,meshnormal_frag:kp,meshphong_vert:Bp,meshphong_frag:Gp,meshphysical_vert:Hp,meshphysical_frag:zp,meshtoon_vert:Vp,meshtoon_frag:Wp,points_vert:Xp,points_frag:Kp,shadow_vert:qp,shadow_frag:Yp,sprite_vert:$p,sprite_frag:jp},oe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},jt={basic:{uniforms:Tt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Tt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Tt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Tt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Tt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Tt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Tt([oe.points,oe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Tt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Tt([oe.common,oe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Tt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Tt([oe.sprite,oe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Tt([oe.common,oe.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Tt([oe.lights,oe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};jt.physical={uniforms:Tt([jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Oi={r:0,b:0,g:0},Pn=new oc,Zp=new Kt;function Qp(e,t,n,i,r,o,a){const s=new Ie(0);let l=o===!0?0:1,c,u,f=null,d=0,h=null;function _(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?n:t).get(M)),M}function g(v){let M=!1;const b=_(v);b===null?p(s,l):b&&b.isColor&&(p(b,1),M=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(v,M){const b=_(M);b&&(b.isCubeTexture||b.mapping===fr)?(u===void 0&&(u=new ct(new nn(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Ua(jt.backgroundCube.uniforms),vertexShader:jt.backgroundCube.vertexShader,fragmentShader:jt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Pn.copy(M.backgroundRotation),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(Pn)),u.material.toneMapped=st.getTransfer(b.colorSpace)!==tt,(f!==b||d!==b.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,f=b,d=b.version,h=e.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ct(new tn(2,2),new Nt({name:"BackgroundMaterial",uniforms:Ua(jt.background.uniforms),vertexShader:jt.background.vertexShader,fragmentShader:jt.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(b.colorSpace)!==tt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,h=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(Oi,rc(e)),i.buffers.color.setClear(Oi.r,Oi.g,Oi.b,M,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(v,M=1){s.set(v),l=M,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(s,l)},render:g,addToRenderList:m,dispose:x}}function Jp(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null);let o=r,a=!1;function s(T,C,N,F,O){let H=!1;const B=f(F,N,C);o!==B&&(o=B,c(o.object)),H=h(T,F,N,O),H&&_(T,F,N,O),O!==null&&t.update(O,e.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(T,C,N,F),O!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function u(T){return e.deleteVertexArray(T)}function f(T,C,N){const F=N.wireframe===!0;let O=i[T.id];O===void 0&&(O={},i[T.id]=O);let H=O[C.id];H===void 0&&(H={},O[C.id]=H);let B=H[F];return B===void 0&&(B=d(l()),H[F]=B),B}function d(T){const C=[],N=[],F=[];for(let O=0;O<n;O++)C[O]=0,N[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:F,object:T,attributes:{},index:null}}function h(T,C,N,F){const O=o.attributes,H=C.attributes;let B=0;const X=N.getAttributes();for(const G in X)if(X[G].location>=0){const fe=O[G];let we=H[G];if(we===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(we=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(we=T.instanceColor)),fe===void 0||fe.attribute!==we||we&&fe.data!==we.data)return!0;B++}return o.attributesNum!==B||o.index!==F}function _(T,C,N,F){const O={},H=C.attributes;let B=0;const X=N.getAttributes();for(const G in X)if(X[G].location>=0){let fe=H[G];fe===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor));const we={};we.attribute=fe,fe&&fe.data&&(we.data=fe.data),O[G]=we,B++}o.attributes=O,o.attributesNum=B,o.index=F}function g(){const T=o.newAttributes;for(let C=0,N=T.length;C<N;C++)T[C]=0}function m(T){p(T,0)}function p(T,C){const N=o.newAttributes,F=o.enabledAttributes,O=o.attributeDivisors;N[T]=1,F[T]===0&&(e.enableVertexAttribArray(T),F[T]=1),O[T]!==C&&(e.vertexAttribDivisor(T,C),O[T]=C)}function x(){const T=o.newAttributes,C=o.enabledAttributes;for(let N=0,F=C.length;N<F;N++)C[N]!==T[N]&&(e.disableVertexAttribArray(N),C[N]=0)}function v(T,C,N,F,O,H,B){B===!0?e.vertexAttribIPointer(T,C,N,O,H):e.vertexAttribPointer(T,C,N,F,O,H)}function M(T,C,N,F){g();const O=F.attributes,H=N.getAttributes(),B=C.defaultAttributeValues;for(const X in H){const G=H[X];if(G.location>=0){let ae=O[X];if(ae===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),ae!==void 0){const fe=ae.normalized,we=ae.itemSize,de=t.get(ae);if(de===void 0)continue;const Ve=de.buffer,qe=de.type,He=de.bytesPerElement,W=qe===e.INT||qe===e.UNSIGNED_INT||ae.gpuType===Qs;if(ae.isInterleavedBufferAttribute){const Y=ae.data,pe=Y.stride,Ue=ae.offset;if(Y.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)p(G.location+Te,Y.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);e.bindBuffer(e.ARRAY_BUFFER,Ve);for(let Te=0;Te<G.locationSize;Te++)v(G.location+Te,we/G.locationSize,qe,fe,pe*He,(Ue+we/G.locationSize*Te)*He,W)}else{if(ae.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)p(G.location+Y,ae.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Y=0;Y<G.locationSize;Y++)m(G.location+Y);e.bindBuffer(e.ARRAY_BUFFER,Ve);for(let Y=0;Y<G.locationSize;Y++)v(G.location+Y,we/G.locationSize,qe,fe,we*He,we/G.locationSize*Y*He,W)}}else if(B!==void 0){const fe=B[X];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(G.location,fe);break;case 3:e.vertexAttrib3fv(G.location,fe);break;case 4:e.vertexAttrib4fv(G.location,fe);break;default:e.vertexAttrib1fv(G.location,fe)}}}}x()}function b(){P();for(const T in i){const C=i[T];for(const N in C){const F=C[N];for(const O in F)u(F[O].object),delete F[O];delete C[N]}delete i[T]}}function R(T){if(i[T.id]===void 0)return;const C=i[T.id];for(const N in C){const F=C[N];for(const O in F)u(F[O].object),delete F[O];delete C[N]}delete i[T.id]}function A(T){for(const C in i){const N=i[C];if(N[T.id]===void 0)continue;const F=N[T.id];for(const O in F)u(F[O].object),delete F[O];delete N[T.id]}}function P(){S(),a=!0,o!==r&&(o=r,c(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:P,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function eh(e,t,n){let i;function r(c){i=c}function o(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,f){f!==0&&(e.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function s(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];n.update(h,i,1)}function l(c,u,f,d){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)a(c[_],u[_],d[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*d[g];n.update(_,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function th(e,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==dn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){const P=A===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Vn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!P)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:b,maxSamples:R}}function nh(e){const t=this;let n=null,i=0,r=!1,o=!1;const a=new Jl,s=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=e.get(f);if(!r||_===null||_.length===0||o&&!m)o?u(null):c();else{const x=o?0:i,v=x*4;let M=p.clippingState||null;l.value=M,M=u(_,d,v,h);for(let b=0;b!==v;++b)M[b]=n[b];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=h+g*4,x=d.matrixWorldInverse;s.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=h;v!==g;++v,M+=4)a.copy(f[v]).applyMatrix4(x,s),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function ih(e){let t=new WeakMap;function n(a,s){return s===eo?a.mapping=Ri:s===to&&(a.mapping=ni),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===eo||s===to)if(t.has(a)){const l=t.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new mf(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Jn=4,Za=[.125,.215,.35,.446,.526,.582],Nn=20,wr=new sc,Qa=new Ie;let Rr=null,Ar=0,yr=0,Cr=!1;const In=(1+Math.sqrt(5))/2,Yn=1/In,Ja=[new ie(-In,Yn,0),new ie(In,Yn,0),new ie(-Yn,0,In),new ie(Yn,0,In),new ie(0,In,-Yn),new ie(0,In,Yn),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)],rh=new ie;class es{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,o={}){const{size:a=256,position:s=rh}=o;Rr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),yr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=is(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ns(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rr,Ar,yr),this._renderer.xr.enabled=Cr,t.scissorTest=!1,Fi(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ri||t.mapping===ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),yr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:lr,format:dn,colorSpace:It,depthBuffer:!1},r=ts(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ts(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oh(o)),this._blurMaterial=ah(o,t,n)}return r}_compileMaterial(t){const n=new ct(this._lodPlanes[0],t);this._renderer.compile(n,wr)}_sceneToCubeUV(t,n,i,r,o){const l=new bn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Qa),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const g=new yt({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),m=new ct(new nn,g);let p=!1;const x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,p=!0):(g.color.copy(Qa),p=!0);for(let v=0;v<6;v++){const M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[v],o.y,o.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[v],o.z)):(l.up.set(0,c[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[v]));const b=this._cubeSize;Fi(r,M*b,v>2?b:0,b,b),f.setRenderTarget(r),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=x}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===Ri||t.mapping===ni;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=is()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ns());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=t;const l=this._cubeSize;Fi(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,wr)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Ja[(r-o-1)%Ja.length];this._blur(t,o-1,o,a,s)}n.autoClear=i}_blur(t,n,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,r,"latitudinal",o),this._halfBlur(a,t,i,i,r,"longitudinal",o)}_halfBlur(t,n,i,r,o,a,s){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ct(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Nn-1),g=o/_,m=isFinite(o)?1+Math.floor(u*g):Nn;m>Nn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Nn}`);const p=[];let x=0;for(let A=0;A<Nn;++A){const P=A/g,S=Math.exp(-P*P/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-i;const M=this._sizeLods[r],b=3*M*(r>v-Jn?r-v+Jn:0),R=4*(this._cubeSize-M);Fi(n,b,R,3*M,2*M),l.setRenderTarget(n),l.render(f,wr)}}function oh(e){const t=[],n=[],i=[];let r=e;const o=e-Jn+1+Za.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);n.push(s);let l=1/s;a>e-Jn?l=Za[a-e+Jn-1]:a===0&&(l=0),i.push(l);const c=1/(s-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*h),v=new Float32Array(m*_*h),M=new Float32Array(p*_*h);for(let R=0;R<h;R++){const A=R%3*2/3-1,P=R>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(S,g*_*R),v.set(d,m*_*R);const T=[R,R,R,R,R,R];M.set(T,p*_*R)}const b=new yn;b.setAttribute("position",new pn(x,g)),b.setAttribute("uv",new pn(v,m)),b.setAttribute("faceIndex",new pn(M,p)),t.push(b),r>Jn&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function ts(e,t,n){const i=new zn(e,t,n);return i.texture.mapping=fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fi(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function ah(e,t,n){const i=new Float32Array(Nn),r=new ie(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ns(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function is(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Uo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sh(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===eo||l===to,u=l===Ri||l===ni;if(c||u){let f=t.get(s);const d=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return n===null&&(n=new es(e)),f=c?n.fromEquirectangular(s,f):n.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),f.texture;if(f!==void 0)return f.texture;{const h=s.image;return c&&h&&h.height>0||u&&h&&r(h)?(n===null&&(n=new es(e)),f=c?n.fromEquirectangular(s):n.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),s.addEventListener("dispose",o),f.texture):null}}}return s}function r(s){let l=0;const c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function ch(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lh(e,t,n,i){const r={},o=new WeakMap;function a(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete r[d.id];const h=o.get(d);h&&(t.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function s(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)t.update(d[h],e.ARRAY_BUFFER)}function c(f){const d=[],h=f.index,_=f.attributes.position;let g=0;if(h!==null){const x=h.array;g=h.version;for(let v=0,M=x.length;v<M;v+=3){const b=x[v+0],R=x[v+1],A=x[v+2];d.push(b,R,R,A,A,b)}}else if(_!==void 0){const x=_.array;g=_.version;for(let v=0,M=x.length/3-1;v<M;v+=3){const b=v+0,R=v+1,A=v+2;d.push(b,R,R,A,A,b)}}else return;const m=new(Mf(d)?vf:cc)(d,1);m.version=g;const p=o.get(f);p&&t.remove(p),o.set(f,m)}function u(f){const d=o.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return o.get(f)}return{get:s,update:l,getWireframeAttribute:u}}function fh(e,t,n){let i;function r(d){i=d}let o,a;function s(d){o=d.type,a=d.bytesPerElement}function l(d,h){e.drawElements(i,h,o,d*a),n.update(h,i,1)}function c(d,h,_){_!==0&&(e.drawElementsInstanced(i,h,o,d*a,_),n.update(h,i,_))}function u(d,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,d,0,_);let m=0;for(let p=0;p<_;p++)m+=h[p];n.update(m,i,1)}function f(d,h,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,o,d,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=h[x]*g[x];n.update(p,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function uh(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=s*(o/3);break;case e.LINES:n.lines+=s*(o/2);break;case e.LINE_STRIP:n.lines+=s*(o-1);break;case e.LINE_LOOP:n.lines+=s*o;break;case e.POINTS:n.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function dh(e,t,n){const i=new WeakMap,r=new Rt;function o(a,s,l){const c=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(s);if(d===void 0||d.count!==f){let S=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const h=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],x=s.morphAttributes.color||[];let v=0;h===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let M=s.attributes.position.count*v,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*b*4*f),A=new nc(R,M,b,f);A.type=On,A.needsUpdate=!0;const P=v*4;for(let T=0;T<f;T++){const C=m[T],N=p[T],F=x[T],O=M*b*4*T;for(let H=0;H<C.count;H++){const B=H*P;h===!0&&(r.fromBufferAttribute(C,H),R[O+B+0]=r.x,R[O+B+1]=r.y,R[O+B+2]=r.z,R[O+B+3]=0),_===!0&&(r.fromBufferAttribute(N,H),R[O+B+4]=r.x,R[O+B+5]=r.y,R[O+B+6]=r.z,R[O+B+7]=0),g===!0&&(r.fromBufferAttribute(F,H),R[O+B+8]=r.x,R[O+B+9]=r.y,R[O+B+10]=r.z,R[O+B+11]=F.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new ut(M,b)},i.set(s,d),s.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:o}}function ph(e,t,n,i){let r=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const Uc=new no,rs=new To(1,1),Dc=new nc,Ic=new Lf,Nc=new Cf,os=[],as=[],ss=new Float32Array(16),cs=new Float32Array(9),ls=new Float32Array(4);function li(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let o=os[r];if(o===void 0&&(o=new Float32Array(r),os[r]=o),t!==0){i.toArray(o,0);for(let a=1,s=0;a!==t;++a)s+=n,e[a].toArray(o,s)}return o}function dt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function pt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ur(e,t){let n=as[t];n===void 0&&(n=new Int32Array(t),as[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function hh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2fv(this.addr,t),pt(n,t)}}function gh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dt(n,t))return;e.uniform3fv(this.addr,t),pt(n,t)}}function _h(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4fv(this.addr,t),pt(n,t)}}function vh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;ls.set(i),e.uniformMatrix2fv(this.addr,!1,ls),pt(n,i)}}function Mh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;cs.set(i),e.uniformMatrix3fv(this.addr,!1,cs),pt(n,i)}}function xh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;ss.set(i),e.uniformMatrix4fv(this.addr,!1,ss),pt(n,i)}}function Sh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2iv(this.addr,t),pt(n,t)}}function Th(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dt(n,t))return;e.uniform3iv(this.addr,t),pt(n,t)}}function bh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4iv(this.addr,t),pt(n,t)}}function wh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2uiv(this.addr,t),pt(n,t)}}function Ah(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dt(n,t))return;e.uniform3uiv(this.addr,t),pt(n,t)}}function yh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4uiv(this.addr,t),pt(n,t)}}function Ch(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?(rs.compareFunction=qs,o=rs):o=Uc,n.setTexture2D(t||o,r)}function Lh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Ic,r)}function Ph(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Nc,r)}function Uh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Dc,r)}function Dh(e){switch(e){case 5126:return hh;case 35664:return mh;case 35665:return gh;case 35666:return _h;case 35674:return vh;case 35675:return Mh;case 35676:return xh;case 5124:case 35670:return Sh;case 35667:case 35671:return Eh;case 35668:case 35672:return Th;case 35669:case 35673:return bh;case 5125:return wh;case 36294:return Rh;case 36295:return Ah;case 36296:return yh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ch;case 35679:case 36299:case 36307:return Lh;case 35680:case 36300:case 36308:case 36293:return Ph;case 36289:case 36303:case 36311:case 36292:return Uh}}function Ih(e,t){e.uniform1fv(this.addr,t)}function Nh(e,t){const n=li(t,this.size,2);e.uniform2fv(this.addr,n)}function Oh(e,t){const n=li(t,this.size,3);e.uniform3fv(this.addr,n)}function Fh(e,t){const n=li(t,this.size,4);e.uniform4fv(this.addr,n)}function kh(e,t){const n=li(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Bh(e,t){const n=li(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gh(e,t){const n=li(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hh(e,t){e.uniform1iv(this.addr,t)}function zh(e,t){e.uniform2iv(this.addr,t)}function Vh(e,t){e.uniform3iv(this.addr,t)}function Wh(e,t){e.uniform4iv(this.addr,t)}function Xh(e,t){e.uniform1uiv(this.addr,t)}function Kh(e,t){e.uniform2uiv(this.addr,t)}function qh(e,t){e.uniform3uiv(this.addr,t)}function Yh(e,t){e.uniform4uiv(this.addr,t)}function $h(e,t,n){const i=this.cache,r=t.length,o=ur(n,r);dt(i,o)||(e.uniform1iv(this.addr,o),pt(i,o));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||Uc,o[a])}function jh(e,t,n){const i=this.cache,r=t.length,o=ur(n,r);dt(i,o)||(e.uniform1iv(this.addr,o),pt(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||Ic,o[a])}function Zh(e,t,n){const i=this.cache,r=t.length,o=ur(n,r);dt(i,o)||(e.uniform1iv(this.addr,o),pt(i,o));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||Nc,o[a])}function Qh(e,t,n){const i=this.cache,r=t.length,o=ur(n,r);dt(i,o)||(e.uniform1iv(this.addr,o),pt(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||Dc,o[a])}function Jh(e){switch(e){case 5126:return Ih;case 35664:return Nh;case 35665:return Oh;case 35666:return Fh;case 35674:return kh;case 35675:return Bh;case 35676:return Gh;case 5124:case 35670:return Hh;case 35667:case 35671:return zh;case 35668:case 35672:return Vh;case 35669:case 35673:return Wh;case 5125:return Xh;case 36294:return Kh;case 36295:return qh;case 36296:return Yh;case 35678:case 36198:case 36298:case 36306:case 35682:return $h;case 35679:case 36299:case 36307:return jh;case 35680:case 36300:case 36308:case 36293:return Zh;case 36289:case 36303:case 36311:case 36292:return Qh}}class e0{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Dh(n.type)}}class t0{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Jh(n.type)}}class n0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(t,n[s.id],i)}}}const Lr=/(\w+)(\])?(\[|\.)?/g;function fs(e,t){e.seq.push(t),e.map[t.id]=t}function i0(e,t,n){const i=e.name,r=i.length;for(Lr.lastIndex=0;;){const o=Lr.exec(i),a=Lr.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===r){fs(n,c===void 0?new e0(s,e,t):new t0(s,e,t));break}else{let f=n.map[s];f===void 0&&(f=new n0(s),fs(n,f)),n=f}}}class Zi{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),a=t.getUniformLocation(n,o.name);i0(o,a,this)}}setValue(t,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){const s=n[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,o=t.length;r!==o;++r){const a=t[r];a.id in n&&i.push(a)}return i}}function us(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const r0=37297;let o0=0;function a0(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===t?">":" "} ${s}: ${n[a]}`)}return i.join(`
`)}const ds=new Ke;function s0(e){st._getMatrix(ds,st.workingColorSpace,e);const t=`mat3( ${ds.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(e)){case ac:return[t,"LinearTransferOETF"];case tt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ps(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=(e.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+a0(e.getShaderSource(t),s)}else return o}function c0(e,t){const n=s0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function l0(e,t){let n;switch(t){case yf:n="Linear";break;case Af:n="Reinhard";break;case Rf:n="Cineon";break;case wf:n="ACESFilmic";break;case bf:n="AgX";break;case Tf:n="Neutral";break;case Ef:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ki=new ie;function f0(){st.getLuminanceCoefficients(ki);const e=ki.x.toFixed(4),t=ki.y.toFixed(4),n=ki.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gi).join(`
`)}function d0(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function p0(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(t,r),a=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),n[a]={type:o.type,location:e.getAttribLocation(t,a),locationSize:s}}return n}function gi(e){return e!==""}function hs(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ms(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(e){return e.replace(h0,g0)}const m0=new Map;function g0(e,t){let n=ke[t];if(n===void 0){const i=m0.get(t);if(i!==void 0)n=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return co(n)}const _0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gs(e){return e.replace(_0,v0)}function v0(e,t,n,i){let r="";for(let o=parseInt(t);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function _s(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M0(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ys?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Sf?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===cn&&(t="SHADOWMAP_TYPE_VSM"),t}function x0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ri:case ni:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S0(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ni&&(t="ENVMAP_MODE_REFRACTION"),t}function E0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case If:t="ENVMAP_BLENDING_MULTIPLY";break;case Df:t="ENVMAP_BLENDING_MIX";break;case Uf:t="ENVMAP_BLENDING_ADD";break}return t}function T0(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function b0(e,t,n,i){const r=e.getContext(),o=n.defines;let a=n.vertexShader,s=n.fragmentShader;const l=M0(n),c=x0(n),u=S0(n),f=E0(n),d=T0(n),h=u0(n),_=d0(o),g=r.createProgram();let m,p,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(gi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(gi).join(`
`),p.length>0&&(p+=`
`)):(m=[_s(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gi).join(`
`),p=[_s(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Tn?"#define TONE_MAPPING":"",n.toneMapping!==Tn?ke.tonemapping_pars_fragment:"",n.toneMapping!==Tn?l0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,c0("linearToOutputTexel",n.outputColorSpace),f0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(gi).join(`
`)),a=co(a),a=hs(a,n),a=ms(a,n),s=co(s),s=hs(s,n),s=ms(s,n),a=gs(a),s=gs(s),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+a,M=x+p+s,b=us(r,r.VERTEX_SHADER,v),R=us(r,r.FRAGMENT_SHADER,M);r.attachShader(g,b),r.attachShader(g,R),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(C){if(e.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",F=r.getShaderInfoLog(b)||"",O=r.getShaderInfoLog(R)||"",H=N.trim(),B=F.trim(),X=O.trim();let G=!0,ae=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,g,b,R);else{const fe=ps(r,b,"vertex"),we=ps(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+fe+`
`+we)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||X==="")&&(ae=!1);ae&&(C.diagnostics={runnable:G,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(b),r.deleteShader(R),P=new Zi(r,g),S=p0(r,g)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(g,r0)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}let w0=0;class R0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new A0(t),n.set(t,i)),i}}class A0{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}}function y0(e,t,n,i,r,o,a){const s=new xf,l=new R0,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,T,C,N,F){const O=N.fog,H=F.geometry,B=S.isMeshStandardMaterial?N.environment:null,X=(S.isMeshStandardMaterial?n:t).get(S.envMap||B),G=X&&X.mapping===fr?X.image.height:null,ae=_[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=fe!==void 0?fe.length:0;let de=0;H.morphAttributes.position!==void 0&&(de=1),H.morphAttributes.normal!==void 0&&(de=2),H.morphAttributes.color!==void 0&&(de=3);let Ve,qe,He,W;if(ae){const $e=jt[ae];Ve=$e.vertexShader,qe=$e.fragmentShader}else Ve=S.vertexShader,qe=S.fragmentShader,l.update(S),He=l.getVertexShaderID(S),W=l.getFragmentShaderID(S);const Y=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,Te=F.isBatchedMesh===!0,We=!!S.map,_t=!!S.matcap,L=!!X,nt=!!S.aoMap,Ne=!!S.lightMap,Le=!!S.bumpMap,_e=!!S.normalMap,it=!!S.displacementMap,ve=!!S.emissiveMap,Fe=!!S.metalnessMap,ht=!!S.roughnessMap,ft=S.anisotropy>0,y=S.clearcoat>0,E=S.dispersion>0,k=S.iridescence>0,q=S.sheen>0,Z=S.transmission>0,K=ft&&!!S.anisotropyMap,Ee=y&&!!S.clearcoatMap,ne=y&&!!S.clearcoatNormalMap,Me=y&&!!S.clearcoatRoughnessMap,xe=k&&!!S.iridescenceMap,ee=k&&!!S.iridescenceThicknessMap,le=q&&!!S.sheenColorMap,Ce=q&&!!S.sheenRoughnessMap,Se=!!S.specularMap,se=!!S.specularColorMap,Oe=!!S.specularIntensityMap,U=Z&&!!S.transmissionMap,te=Z&&!!S.thicknessMap,re=!!S.gradientMap,he=!!S.alphaMap,Q=S.alphaTest>0,$=!!S.alphaHash,ge=!!S.extensions;let De=Tn;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(De=e.toneMapping);const Qe={shaderID:ae,shaderType:S.type,shaderName:S.name,vertexShader:Ve,fragmentShader:qe,defines:S.defines,customVertexShaderID:He,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Te,batchingColor:Te&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?e.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:It,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:_t,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:G,aoMap:nt,lightMap:Ne,bumpMap:Le,normalMap:_e,displacementMap:d&&it,emissiveMap:ve,normalMapObjectSpace:_e&&S.normalMapType===_f,normalMapTangentSpace:_e&&S.normalMapType===gf,metalnessMap:Fe,roughnessMap:ht,anisotropy:ft,anisotropyMap:K,clearcoat:y,clearcoatMap:Ee,clearcoatNormalMap:ne,clearcoatRoughnessMap:Me,dispersion:E,iridescence:k,iridescenceMap:xe,iridescenceThicknessMap:ee,sheen:q,sheenColorMap:le,sheenRoughnessMap:Ce,specularMap:Se,specularColorMap:se,specularIntensityMap:Oe,transmission:Z,transmissionMap:U,thicknessMap:te,gradientMap:re,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:he,alphaTest:Q,alphaHash:$,combine:S.combine,mapUv:We&&g(S.map.channel),aoMapUv:nt&&g(S.aoMap.channel),lightMapUv:Ne&&g(S.lightMap.channel),bumpMapUv:Le&&g(S.bumpMap.channel),normalMapUv:_e&&g(S.normalMap.channel),displacementMapUv:it&&g(S.displacementMap.channel),emissiveMapUv:ve&&g(S.emissiveMap.channel),metalnessMapUv:Fe&&g(S.metalnessMap.channel),roughnessMapUv:ht&&g(S.roughnessMap.channel),anisotropyMapUv:K&&g(S.anisotropyMap.channel),clearcoatMapUv:Ee&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(S.sheenRoughnessMap.channel),specularMapUv:Se&&g(S.specularMap.channel),specularColorMapUv:se&&g(S.specularColorMap.channel),specularIntensityMapUv:Oe&&g(S.specularIntensityMap.channel),transmissionMapUv:U&&g(S.transmissionMap.channel),thicknessMapUv:te&&g(S.thicknessMap.channel),alphaMapUv:he&&g(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_e||ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(We||he),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:de,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===tt,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===At,flipSided:S.side===Dt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(S){const T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)T.push(C),T.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(T,S),v(T,S),T.push(e.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function x(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){s.disableAll(),T.supportsVertexTextures&&s.enable(0),T.instancing&&s.enable(1),T.instancingColor&&s.enable(2),T.instancingMorph&&s.enable(3),T.matcap&&s.enable(4),T.envMap&&s.enable(5),T.normalMapObjectSpace&&s.enable(6),T.normalMapTangentSpace&&s.enable(7),T.clearcoat&&s.enable(8),T.iridescence&&s.enable(9),T.alphaTest&&s.enable(10),T.vertexColors&&s.enable(11),T.vertexAlphas&&s.enable(12),T.vertexUv1s&&s.enable(13),T.vertexUv2s&&s.enable(14),T.vertexUv3s&&s.enable(15),T.vertexTangents&&s.enable(16),T.anisotropy&&s.enable(17),T.alphaHash&&s.enable(18),T.batching&&s.enable(19),T.dispersion&&s.enable(20),T.batchingColor&&s.enable(21),T.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),S.push(s.mask)}function M(S){const T=_[S.type];let C;if(T){const N=jt[T];C=ic.clone(N.uniforms)}else C=S.uniforms;return C}function b(S,T){let C;for(let N=0,F=u.length;N<F;N++){const O=u[N];if(O.cacheKey===T){C=O,++C.usedTimes;break}}return C===void 0&&(C=new b0(e,T,S,o),u.push(C)),C}function R(S){if(--S.usedTimes===0){const T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:R,releaseShaderCache:A,programs:u,dispose:P}}function C0(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function r(a,s,l){e.get(a)[s]=l}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function L0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function vs(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ms(){const e=[];let t=0;const n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(f,d,h,_,g,m){let p=e[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},e[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=g,p.group=m),t++,p}function s(f,d,h,_,g,m){const p=a(f,d,h,_,g,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):n.push(p)}function l(f,d,h,_,g,m){const p=a(f,d,h,_,g,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):n.unshift(p)}function c(f,d){n.length>1&&n.sort(f||L0),i.length>1&&i.sort(d||vs),r.length>1&&r.sort(d||vs)}function u(){for(let f=t,d=e.length;f<d;f++){const h=e[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:s,unshift:l,finish:u,sort:c}}function P0(){let e=new WeakMap;function t(i,r){const o=e.get(i);let a;return o===void 0?(a=new Ms,e.set(i,[a])):r>=o.length?(a=new Ms,o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function U0(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new ie,color:new Ie};break;case"SpotLight":n={position:new ie,direction:new ie,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ie,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ie,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return e[t.id]=n,n}}}function D0(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let I0=0;function N0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function O0(e){const t=new U0,n=D0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ie);const r=new ie,o=new Kt,a=new Kt;function s(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,_=0,g=0,m=0,p=0,x=0,v=0,M=0,b=0,R=0,A=0;c.sort(N0);for(let S=0,T=c.length;S<T;S++){const C=c[S],N=C.color,F=C.intensity,O=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=N.r*F,f+=N.g*F,d+=N.b*F;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],F);A++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,G=n.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[h]=G,i.directionalShadowMap[h]=H,i.directionalShadowMatrix[h]=C.shadow.matrix,x++}i.directional[h]=B,h++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(N).multiplyScalar(F),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[g]=B;const X=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,X.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[g]=X.matrix,C.castShadow){const G=n.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=H,M++}g++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(N).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=B,m++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const X=C.shadow,G=n.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[_]=G,i.pointShadowMap[_]=H,i.pointShadowMatrix[_]=C.shadow.matrix,v++}i.point[_]=B,_++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[p]=B,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==h||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==M||P.numSpotMaps!==b||P.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,P.directionalLength=h,P.pointLength=_,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=M,P.numSpotMaps=b,P.numLightProbes=A,i.version=I0++)}function l(c,u){let f=0,d=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const v=c[p];if(v.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(v.isSpotLight){const M=i.spot[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(v.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:i}}function xs(e){const t=new O0(e),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function s(){t.setup(n)}function l(u){t.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function F0(e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let s;return a===void 0?(s=new xs(e),t.set(r,[s])):o>=a.length?(s=new xs(e),a.push(s)):s=a[o],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function G0(e,t,n){let i=new Ws;const r=new ut,o=new ut,a=new Rt,s=new ef({depthPacking:tf}),l=new nf,c={},u=n.maxTextureSize,f={[ti]:Dt,[Dt]:ti,[At]:At},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:k0,fragmentShader:B0}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new yn;_.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ct(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let p=this.type;this.render=function(R,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=e.getRenderTarget(),T=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),N=e.state;N.setBlending(Bn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==cn&&this.type===cn,O=p===cn&&this.type!==cn;for(let H=0,B=R.length;H<B;H++){const X=R[H],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ae=G.getFrameExtents();if(r.multiply(ae),o.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/ae.x),r.x=o.x*ae.x,G.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/ae.y),r.y=o.y*ae.y,G.mapSize.y=o.y)),G.map===null||F===!0||O===!0){const we=this.type!==cn?{minFilter:kn,magFilter:kn}:{};G.map!==null&&G.map.dispose(),G.map=new zn(r.x,r.y,we),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const fe=G.getViewportCount();for(let we=0;we<fe;we++){const de=G.getViewport(we);a.set(o.x*de.x,o.y*de.y,o.x*de.z,o.y*de.w),N.viewport(a),G.updateMatrices(X,we),i=G.getFrustum(),M(A,P,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===cn&&x(G,P),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(S,T,C)};function x(R,A){const P=t.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zn(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(A,null,P,d,g,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(A,null,P,h,g,null)}function v(R,A,P,S){let T=null;const C=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)T=C;else if(T=P.isPointLight===!0?l:s,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=T.uuid,F=A.uuid;let O=c[N];O===void 0&&(O={},c[N]=O);let H=O[F];H===void 0&&(H=T.clone(),O[F]=H,A.addEventListener("dispose",b)),T=H}if(T.visible=A.visible,T.wireframe=A.wireframe,S===cn?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:f[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=e.properties.get(T);N.light=P}return T}function M(R,A,P,S,T){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===cn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const F=t.update(R),O=R.material;if(Array.isArray(O)){const H=F.groups;for(let B=0,X=H.length;B<X;B++){const G=H[B],ae=O[G.materialIndex];if(ae&&ae.visible){const fe=v(R,ae,S,T);R.onBeforeShadow(e,R,A,P,F,fe,G),e.renderBufferDirect(P,null,F,fe,R,G),R.onAfterShadow(e,R,A,P,F,fe,G)}}}else if(O.visible){const H=v(R,O,S,T);R.onBeforeShadow(e,R,A,P,F,H,null),e.renderBufferDirect(P,null,F,H,R,null),R.onAfterShadow(e,R,A,P,F,H,null)}}const N=R.children;for(let F=0,O=N.length;F<O;F++)M(N[F],A,P,S,T)}function b(R){R.target.removeEventListener("dispose",b);for(const P in c){const S=c[P],T=R.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}const H0={[Jr]:Qr,[Zr]:Yr,[jr]:qr,[tr]:$r,[Qr]:Jr,[Yr]:Zr,[qr]:jr,[$r]:tr};function z0(e,t){function n(){let U=!1;const te=new Rt;let re=null;const he=new Rt(0,0,0,0);return{setMask:function(Q){re!==Q&&!U&&(e.colorMask(Q,Q,Q,Q),re=Q)},setLocked:function(Q){U=Q},setClear:function(Q,$,ge,De,Qe){Qe===!0&&(Q*=De,$*=De,ge*=De),te.set(Q,$,ge,De),he.equals(te)===!1&&(e.clearColor(Q,$,ge,De),he.copy(te))},reset:function(){U=!1,re=null,he.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,re=null,he=null,Q=null;return{setReversed:function($){if(te!==$){const ge=t.get("EXT_clip_control");$?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=$;const De=Q;Q=null,this.setClear(De)}},getReversed:function(){return te},setTest:function($){$?Y(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function($){re!==$&&!U&&(e.depthMask($),re=$)},setFunc:function($){if(te&&($=H0[$]),he!==$){switch($){case Jr:e.depthFunc(e.NEVER);break;case Qr:e.depthFunc(e.ALWAYS);break;case Zr:e.depthFunc(e.LESS);break;case tr:e.depthFunc(e.LEQUAL);break;case jr:e.depthFunc(e.EQUAL);break;case $r:e.depthFunc(e.GEQUAL);break;case Yr:e.depthFunc(e.GREATER);break;case qr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=$}},setLocked:function($){U=$},setClear:function($){Q!==$&&(te&&($=1-$),e.clearDepth($),Q=$)},reset:function(){U=!1,re=null,he=null,Q=null,te=!1}}}function r(){let U=!1,te=null,re=null,he=null,Q=null,$=null,ge=null,De=null,Qe=null;return{setTest:function($e){U||($e?Y(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function($e){te!==$e&&!U&&(e.stencilMask($e),te=$e)},setFunc:function($e,sn,Yt){(re!==$e||he!==sn||Q!==Yt)&&(e.stencilFunc($e,sn,Yt),re=$e,he=sn,Q=Yt)},setOp:function($e,sn,Yt){($!==$e||ge!==sn||De!==Yt)&&(e.stencilOp($e,sn,Yt),$=$e,ge=sn,De=Yt)},setLocked:function($e){U=$e},setClear:function($e){Qe!==$e&&(e.clearStencil($e),Qe=$e)},reset:function(){U=!1,te=null,re=null,he=null,Q=null,$=null,ge=null,De=null,Qe=null}}}const o=new n,a=new i,s=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],_=null,g=!1,m=null,p=null,x=null,v=null,M=null,b=null,R=null,A=new Ie(0,0,0),P=0,S=!1,T=null,C=null,N=null,F=null,O=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=X>=2);let ae=null,fe={};const we=e.getParameter(e.SCISSOR_BOX),de=e.getParameter(e.VIEWPORT),Ve=new Rt().fromArray(we),qe=new Rt().fromArray(de);function He(U,te,re,he){const Q=new Uint8Array(4),$=e.createTexture();e.bindTexture(U,$),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ge=0;ge<re;ge++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(te+ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return $}const W={};W[e.TEXTURE_2D]=He(e.TEXTURE_2D,e.TEXTURE_2D,1),W[e.TEXTURE_CUBE_MAP]=He(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[e.TEXTURE_2D_ARRAY]=He(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),W[e.TEXTURE_3D]=He(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),Y(e.DEPTH_TEST),a.setFunc(tr),Le(!1),_e(Ca),Y(e.CULL_FACE),nt(Bn);function Y(U){u[U]!==!0&&(e.enable(U),u[U]=!0)}function pe(U){u[U]!==!1&&(e.disable(U),u[U]=!1)}function Ue(U,te){return f[U]!==te?(e.bindFramebuffer(U,te),f[U]=te,U===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=te),U===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Te(U,te){let re=h,he=!1;if(U){re=d.get(te),re===void 0&&(re=[],d.set(te,re));const Q=U.textures;if(re.length!==Q.length||re[0]!==e.COLOR_ATTACHMENT0){for(let $=0,ge=Q.length;$<ge;$++)re[$]=e.COLOR_ATTACHMENT0+$;re.length=Q.length,he=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,he=!0);he&&e.drawBuffers(re)}function We(U){return _!==U?(e.useProgram(U),_=U,!0):!1}const _t={[ui]:e.FUNC_ADD,[Ll]:e.FUNC_SUBTRACT,[Cl]:e.FUNC_REVERSE_SUBTRACT};_t[Nf]=e.MIN,_t[Of]=e.MAX;const L={[Xl]:e.ZERO,[Wl]:e.ONE,[Vl]:e.SRC_COLOR,[zl]:e.SRC_ALPHA,[Hl]:e.SRC_ALPHA_SATURATE,[Gl]:e.DST_COLOR,[Bl]:e.DST_ALPHA,[kl]:e.ONE_MINUS_SRC_COLOR,[Fl]:e.ONE_MINUS_SRC_ALPHA,[Ol]:e.ONE_MINUS_DST_COLOR,[Nl]:e.ONE_MINUS_DST_ALPHA,[Il]:e.CONSTANT_COLOR,[Dl]:e.ONE_MINUS_CONSTANT_COLOR,[Ul]:e.CONSTANT_ALPHA,[Pl]:e.ONE_MINUS_CONSTANT_ALPHA};function nt(U,te,re,he,Q,$,ge,De,Qe,$e){if(U===Bn){g===!0&&(pe(e.BLEND),g=!1);return}if(g===!1&&(Y(e.BLEND),g=!0),U!==hf){if(U!==m||$e!==S){if((p!==ui||M!==ui)&&(e.blendEquation(e.FUNC_ADD),p=ui,M=ui),$e)switch(U){case $i:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case An:e.blendFunc(e.ONE,e.ONE);break;case Pa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case La:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $i:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case An:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Pa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case La:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,v=null,b=null,R=null,A.set(0,0,0),P=0,m=U,S=$e}return}Q=Q||te,$=$||re,ge=ge||he,(te!==p||Q!==M)&&(e.blendEquationSeparate(_t[te],_t[Q]),p=te,M=Q),(re!==x||he!==v||$!==b||ge!==R)&&(e.blendFuncSeparate(L[re],L[he],L[$],L[ge]),x=re,v=he,b=$,R=ge),(De.equals(A)===!1||Qe!==P)&&(e.blendColor(De.r,De.g,De.b,Qe),A.copy(De),P=Qe),m=U,S=!1}function Ne(U,te){U.side===At?pe(e.CULL_FACE):Y(e.CULL_FACE);let re=U.side===Dt;te&&(re=!re),Le(re),U.blending===$i&&U.transparent===!1?nt(Bn):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),o.setMask(U.colorWrite);const he=U.stencilWrite;s.setTest(he),he&&(s.setMask(U.stencilWriteMask),s.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),s.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Y(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Le(U){T!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),T=U)}function _e(U){U!==df?(Y(e.CULL_FACE),U!==C&&(U===Ca?e.cullFace(e.BACK):U===pf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pe(e.CULL_FACE),C=U}function it(U){U!==N&&(B&&e.lineWidth(U),N=U)}function ve(U,te,re){U?(Y(e.POLYGON_OFFSET_FILL),(F!==te||O!==re)&&(e.polygonOffset(te,re),F=te,O=re)):pe(e.POLYGON_OFFSET_FILL)}function Fe(U){U?Y(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function ht(U){U===void 0&&(U=e.TEXTURE0+H-1),ae!==U&&(e.activeTexture(U),ae=U)}function ft(U,te,re){re===void 0&&(ae===null?re=e.TEXTURE0+H-1:re=ae);let he=fe[re];he===void 0&&(he={type:void 0,texture:void 0},fe[re]=he),(he.type!==U||he.texture!==te)&&(ae!==re&&(e.activeTexture(re),ae=re),e.bindTexture(U,te||W[U]),he.type=U,he.texture=te)}function y(){const U=fe[ae];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(U){Ve.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Ve.copy(U))}function Ce(U){qe.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),qe.copy(U))}function Se(U,te){let re=c.get(te);re===void 0&&(re=new WeakMap,c.set(te,re));let he=re.get(U);he===void 0&&(he=e.getUniformBlockIndex(te,U.name),re.set(U,he))}function se(U,te){const he=c.get(te).get(U);l.get(te)!==he&&(e.uniformBlockBinding(te,he,U.__bindingPointIndex),l.set(te,he))}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ae=null,fe={},f={},d=new WeakMap,h=[],_=null,g=!1,m=null,p=null,x=null,v=null,M=null,b=null,R=null,A=new Ie(0,0,0),P=0,S=!1,T=null,C=null,N=null,F=null,O=null,Ve.set(0,0,e.canvas.width,e.canvas.height),qe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:Y,disable:pe,bindFramebuffer:Ue,drawBuffers:Te,useProgram:We,setBlending:nt,setMaterial:Ne,setFlipSided:Le,setCullFace:_e,setLineWidth:it,setPolygonOffset:ve,setScissorTest:Fe,activeTexture:ht,bindTexture:ft,unbindTexture:y,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:xe,texImage3D:ee,updateUBOMapping:Se,uniformBlockBinding:se,texStorage2D:ne,texStorage3D:Me,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:Ee,scissor:le,viewport:Ce,reset:Oe}}function V0(e,t,n,i,r,o,a){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,E){return h?new OffscreenCanvas(y,E):Pf("canvas")}function g(y,E,k){let q=1;const Z=ft(y);if((Z.width>k||Z.height>k)&&(q=k/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const K=Math.floor(q*Z.width),Ee=Math.floor(q*Z.height);f===void 0&&(f=_(K,Ee));const ne=E?_(K,Ee):f;return ne.width=K,ne.height=Ee,ne.getContext("2d").drawImage(y,0,0,K,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+Ee+")."),ne}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){e.generateMipmap(y)}function x(y){return y.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?e.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(y,E,k,q,Z=!1){if(y!==null){if(e[y]!==void 0)return e[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let K=E;if(E===e.RED&&(k===e.FLOAT&&(K=e.R32F),k===e.HALF_FLOAT&&(K=e.R16F),k===e.UNSIGNED_BYTE&&(K=e.R8)),E===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(K=e.R8UI),k===e.UNSIGNED_SHORT&&(K=e.R16UI),k===e.UNSIGNED_INT&&(K=e.R32UI),k===e.BYTE&&(K=e.R8I),k===e.SHORT&&(K=e.R16I),k===e.INT&&(K=e.R32I)),E===e.RG&&(k===e.FLOAT&&(K=e.RG32F),k===e.HALF_FLOAT&&(K=e.RG16F),k===e.UNSIGNED_BYTE&&(K=e.RG8)),E===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(K=e.RG8UI),k===e.UNSIGNED_SHORT&&(K=e.RG16UI),k===e.UNSIGNED_INT&&(K=e.RG32UI),k===e.BYTE&&(K=e.RG8I),k===e.SHORT&&(K=e.RG16I),k===e.INT&&(K=e.RG32I)),E===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(K=e.RGB8UI),k===e.UNSIGNED_SHORT&&(K=e.RGB16UI),k===e.UNSIGNED_INT&&(K=e.RGB32UI),k===e.BYTE&&(K=e.RGB8I),k===e.SHORT&&(K=e.RGB16I),k===e.INT&&(K=e.RGB32I)),E===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),k===e.UNSIGNED_INT&&(K=e.RGBA32UI),k===e.BYTE&&(K=e.RGBA8I),k===e.SHORT&&(K=e.RGBA16I),k===e.INT&&(K=e.RGBA32I)),E===e.RGB&&(k===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),E===e.RGBA){const Ee=Z?ac:st.getTransfer(q);k===e.FLOAT&&(K=e.RGBA32F),k===e.HALF_FLOAT&&(K=e.RGBA16F),k===e.UNSIGNED_BYTE&&(K=Ee===tt?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(y,E){let k;return y?E===null||E===wi||E===bi?k=e.DEPTH24_STENCIL8:E===On?k=e.DEPTH32F_STENCIL8:E===nr&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wi||E===bi?k=e.DEPTH_COMPONENT24:E===On?k=e.DEPTH_COMPONENT32F:E===nr&&(k=e.DEPTH_COMPONENT16),k}function b(y,E){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==kn&&y.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?E.mipmaps.length:1}function R(y){const E=y.target;E.removeEventListener("dispose",R),P(E),E.isVideoTexture&&u.delete(E)}function A(y){const E=y.target;E.removeEventListener("dispose",A),T(E)}function P(y){const E=i.get(y);if(E.__webglInit===void 0)return;const k=y.source,q=d.get(k);if(q){const Z=q[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(y),Object.keys(q).length===0&&d.delete(k)}i.remove(y)}function S(y){const E=i.get(y);e.deleteTexture(E.__webglTexture);const k=y.source,q=d.get(k);delete q[E.__cacheKey],a.memory.textures--}function T(y){const E=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let Z=0;Z<E.__webglFramebuffer[q].length;Z++)e.deleteFramebuffer(E.__webglFramebuffer[q][Z]);else e.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)e.deleteFramebuffer(E.__webglFramebuffer[q]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const k=y.textures;for(let q=0,Z=k.length;q<Z;q++){const K=i.get(k[q]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(k[q])}i.remove(y)}let C=0;function N(){C=0}function F(){const y=C;return y>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),C+=1,y}function O(y){const E=[];return E.push(y.wrapS),E.push(y.wrapT),E.push(y.wrapR||0),E.push(y.magFilter),E.push(y.minFilter),E.push(y.anisotropy),E.push(y.internalFormat),E.push(y.format),E.push(y.type),E.push(y.generateMipmaps),E.push(y.premultiplyAlpha),E.push(y.flipY),E.push(y.unpackAlignment),E.push(y.colorSpace),E.join()}function H(y,E){const k=i.get(y);if(y.isVideoTexture&&Fe(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&k.__version!==y.version){const q=y.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,y,E);return}}else y.isExternalTexture&&(k.__webglTexture=y.sourceTexture?y.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+E)}function B(y,E){const k=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&k.__version!==y.version){W(k,y,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+E)}function X(y,E){const k=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&k.__version!==y.version){W(k,y,E);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+E)}function G(y,E){const k=i.get(y);if(y.version>0&&k.__version!==y.version){Y(k,y,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+E)}const ae={[Rn]:e.REPEAT,[Xs]:e.CLAMP_TO_EDGE,[bo]:e.MIRRORED_REPEAT},fe={[kn]:e.NEAREST,[Ks]:e.NEAREST_MIPMAP_NEAREST,[mi]:e.NEAREST_MIPMAP_LINEAR,[Qt]:e.LINEAR,[Yi]:e.LINEAR_MIPMAP_NEAREST,[xn]:e.LINEAR_MIPMAP_LINEAR},we={[Ql]:e.NEVER,[Zl]:e.ALWAYS,[jl]:e.LESS,[qs]:e.LEQUAL,[$l]:e.EQUAL,[Yl]:e.GEQUAL,[ql]:e.GREATER,[Kl]:e.NOTEQUAL};function de(y,E){if(E.type===On&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===Yi||E.magFilter===mi||E.magFilter===xn||E.minFilter===Qt||E.minFilter===Yi||E.minFilter===mi||E.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(y,e.TEXTURE_WRAP_S,ae[E.wrapS]),e.texParameteri(y,e.TEXTURE_WRAP_T,ae[E.wrapT]),(y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY)&&e.texParameteri(y,e.TEXTURE_WRAP_R,ae[E.wrapR]),e.texParameteri(y,e.TEXTURE_MAG_FILTER,fe[E.magFilter]),e.texParameteri(y,e.TEXTURE_MIN_FILTER,fe[E.minFilter]),E.compareFunction&&(e.texParameteri(y,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(y,e.TEXTURE_COMPARE_FUNC,we[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kn||E.minFilter!==mi&&E.minFilter!==xn||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(y,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ve(y,E){let k=!1;y.__webglInit===void 0&&(y.__webglInit=!0,E.addEventListener("dispose",R));const q=E.source;let Z=d.get(q);Z===void 0&&(Z={},d.set(q,Z));const K=O(E);if(K!==y.__cacheKey){Z[K]===void 0&&(Z[K]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[K].usedTimes++;const Ee=Z[y.__cacheKey];Ee!==void 0&&(Z[y.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(E)),y.__cacheKey=K,y.__webglTexture=Z[K].texture}return k}function qe(y,E,k){return Math.floor(Math.floor(y/k)/E)}function He(y,E,k,q){const K=y.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,k,q,E.data);else{K.sort((ee,le)=>ee.start-le.start);let Ee=0;for(let ee=1;ee<K.length;ee++){const le=K[Ee],Ce=K[ee],Se=le.start+le.count,se=qe(Ce.start,E.width,4),Oe=qe(le.start,E.width,4);Ce.start<=Se+1&&se===Oe&&qe(Ce.start+Ce.count-1,E.width,4)===se?le.count=Math.max(le.count,Ce.start+Ce.count-le.start):(++Ee,K[Ee]=Ce)}K.length=Ee+1;const ne=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),xe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let ee=0,le=K.length;ee<le;ee++){const Ce=K[ee],Se=Math.floor(Ce.start/4),se=Math.ceil(Ce.count/4),Oe=Se%E.width,U=Math.floor(Se/E.width),te=se,re=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Oe),e.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,Oe,U,te,re,k,q,E.data)}y.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ne),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function W(y,E,k){let q=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=e.TEXTURE_3D);const Z=Ve(y,E),K=E.source;n.bindTexture(q,y.__webglTexture,e.TEXTURE0+k);const Ee=i.get(K);if(K.version!==Ee.__version||Z===!0){n.activeTexture(e.TEXTURE0+k);const ne=st.getPrimaries(st.workingColorSpace),Me=E.colorSpace===vn?null:st.getPrimaries(E.colorSpace),xe=E.colorSpace===vn||ne===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ee=g(E.image,!1,r.maxTextureSize);ee=ht(E,ee);const le=o.convert(E.format,E.colorSpace),Ce=o.convert(E.type);let Se=v(E.internalFormat,le,Ce,E.colorSpace,E.isVideoTexture);de(q,E);let se;const Oe=E.mipmaps,U=E.isVideoTexture!==!0,te=Ee.__version===void 0||Z===!0,re=K.dataReady,he=b(E,ee);if(E.isDepthTexture)Se=M(E.format===er,E.type),te&&(U?n.texStorage2D(e.TEXTURE_2D,1,Se,ee.width,ee.height):n.texImage2D(e.TEXTURE_2D,0,Se,ee.width,ee.height,0,le,Ce,null));else if(E.isDataTexture)if(Oe.length>0){U&&te&&n.texStorage2D(e.TEXTURE_2D,he,Se,Oe[0].width,Oe[0].height);for(let Q=0,$=Oe.length;Q<$;Q++)se=Oe[Q],U?re&&n.texSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,le,Ce,se.data):n.texImage2D(e.TEXTURE_2D,Q,Se,se.width,se.height,0,le,Ce,se.data);E.generateMipmaps=!1}else U?(te&&n.texStorage2D(e.TEXTURE_2D,he,Se,ee.width,ee.height),re&&He(E,ee,le,Ce)):n.texImage2D(e.TEXTURE_2D,0,Se,ee.width,ee.height,0,le,Ce,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&te&&n.texStorage3D(e.TEXTURE_2D_ARRAY,he,Se,Oe[0].width,Oe[0].height,ee.depth);for(let Q=0,$=Oe.length;Q<$;Q++)if(se=Oe[Q],E.format!==dn)if(le!==null)if(U){if(re)if(E.layerUpdates.size>0){const ge=Da(se.width,se.height,E.format,E.type);for(const De of E.layerUpdates){const Qe=se.data.subarray(De*ge/se.data.BYTES_PER_ELEMENT,(De+1)*ge/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,De,se.width,se.height,1,le,Qe)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,ee.depth,le,se.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,Se,se.width,se.height,ee.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?re&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,ee.depth,le,Ce,se.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Q,Se,se.width,se.height,ee.depth,0,le,Ce,se.data)}else{U&&te&&n.texStorage2D(e.TEXTURE_2D,he,Se,Oe[0].width,Oe[0].height);for(let Q=0,$=Oe.length;Q<$;Q++)se=Oe[Q],E.format!==dn?le!==null?U?re&&n.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,le,se.data):n.compressedTexImage2D(e.TEXTURE_2D,Q,Se,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?re&&n.texSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,le,Ce,se.data):n.texImage2D(e.TEXTURE_2D,Q,Se,se.width,se.height,0,le,Ce,se.data)}else if(E.isDataArrayTexture)if(U){if(te&&n.texStorage3D(e.TEXTURE_2D_ARRAY,he,Se,ee.width,ee.height,ee.depth),re)if(E.layerUpdates.size>0){const Q=Da(ee.width,ee.height,E.format,E.type);for(const $ of E.layerUpdates){const ge=ee.data.subarray($*Q/ee.data.BYTES_PER_ELEMENT,($+1)*Q/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,le,Ce,ge)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,Ce,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Se,ee.width,ee.height,ee.depth,0,le,Ce,ee.data);else if(E.isData3DTexture)U?(te&&n.texStorage3D(e.TEXTURE_3D,he,Se,ee.width,ee.height,ee.depth),re&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,Ce,ee.data)):n.texImage3D(e.TEXTURE_3D,0,Se,ee.width,ee.height,ee.depth,0,le,Ce,ee.data);else if(E.isFramebufferTexture){if(te)if(U)n.texStorage2D(e.TEXTURE_2D,he,Se,ee.width,ee.height);else{let Q=ee.width,$=ee.height;for(let ge=0;ge<he;ge++)n.texImage2D(e.TEXTURE_2D,ge,Se,Q,$,0,le,Ce,null),Q>>=1,$>>=1}}else if(Oe.length>0){if(U&&te){const Q=ft(Oe[0]);n.texStorage2D(e.TEXTURE_2D,he,Se,Q.width,Q.height)}for(let Q=0,$=Oe.length;Q<$;Q++)se=Oe[Q],U?re&&n.texSubImage2D(e.TEXTURE_2D,Q,0,0,le,Ce,se):n.texImage2D(e.TEXTURE_2D,Q,Se,le,Ce,se);E.generateMipmaps=!1}else if(U){if(te){const Q=ft(ee);n.texStorage2D(e.TEXTURE_2D,he,Se,Q.width,Q.height)}re&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,le,Ce,ee)}else n.texImage2D(e.TEXTURE_2D,0,Se,le,Ce,ee);m(E)&&p(q),Ee.__version=K.version,E.onUpdate&&E.onUpdate(E)}y.__version=E.version}function Y(y,E,k){if(E.image.length!==6)return;const q=Ve(y,E),Z=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+k);const K=i.get(Z);if(Z.version!==K.__version||q===!0){n.activeTexture(e.TEXTURE0+k);const Ee=st.getPrimaries(st.workingColorSpace),ne=E.colorSpace===vn?null:st.getPrimaries(E.colorSpace),Me=E.colorSpace===vn||Ee===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const xe=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,le=[];for(let $=0;$<6;$++)!xe&&!ee?le[$]=g(E.image[$],!0,r.maxCubemapSize):le[$]=ee?E.image[$].image:E.image[$],le[$]=ht(E,le[$]);const Ce=le[0],Se=o.convert(E.format,E.colorSpace),se=o.convert(E.type),Oe=v(E.internalFormat,Se,se,E.colorSpace),U=E.isVideoTexture!==!0,te=K.__version===void 0||q===!0,re=Z.dataReady;let he=b(E,Ce);de(e.TEXTURE_CUBE_MAP,E);let Q;if(xe){U&&te&&n.texStorage2D(e.TEXTURE_CUBE_MAP,he,Oe,Ce.width,Ce.height);for(let $=0;$<6;$++){Q=le[$].mipmaps;for(let ge=0;ge<Q.length;ge++){const De=Q[ge];E.format!==dn?Se!==null?U?re&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,De.width,De.height,Se,De.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,Oe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?re&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,De.width,De.height,Se,se,De.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,Oe,De.width,De.height,0,Se,se,De.data)}}}else{if(Q=E.mipmaps,U&&te){Q.length>0&&he++;const $=ft(le[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,he,Oe,$.width,$.height)}for(let $=0;$<6;$++)if(ee){U?re&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,le[$].width,le[$].height,Se,se,le[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Oe,le[$].width,le[$].height,0,Se,se,le[$].data);for(let ge=0;ge<Q.length;ge++){const Qe=Q[ge].image[$].image;U?re&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,Qe.width,Qe.height,Se,se,Qe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,Oe,Qe.width,Qe.height,0,Se,se,Qe.data)}}else{U?re&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se,se,le[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Oe,Se,se,le[$]);for(let ge=0;ge<Q.length;ge++){const De=Q[ge];U?re&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,Se,se,De.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,Oe,Se,se,De.image[$])}}}m(E)&&p(e.TEXTURE_CUBE_MAP),K.__version=Z.version,E.onUpdate&&E.onUpdate(E)}y.__version=E.version}function pe(y,E,k,q,Z,K){const Ee=o.convert(k.format,k.colorSpace),ne=o.convert(k.type),Me=v(k.internalFormat,Ee,ne,k.colorSpace),xe=i.get(E),ee=i.get(k);if(ee.__renderTarget=E,!xe.__hasExternalTextures){const le=Math.max(1,E.width>>K),Ce=Math.max(1,E.height>>K);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,K,Me,le,Ce,E.depth,0,Ee,ne,null):n.texImage2D(Z,K,Me,le,Ce,0,Ee,ne,null)}n.bindFramebuffer(e.FRAMEBUFFER,y),ve(E)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,Z,ee.__webglTexture,0,it(E)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,Z,ee.__webglTexture,K),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(y,E,k){if(e.bindRenderbuffer(e.RENDERBUFFER,y),E.depthBuffer){const q=E.depthTexture,Z=q&&q.isDepthTexture?q.type:null,K=M(E.stencilBuffer,Z),Ee=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=it(E);ve(E)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,K,E.width,E.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,K,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,K,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,y)}else{const q=E.textures;for(let Z=0;Z<q.length;Z++){const K=q[Z],Ee=o.convert(K.format,K.colorSpace),ne=o.convert(K.type),Me=v(K.internalFormat,Ee,ne,K.colorSpace),xe=it(E);k&&ve(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,Me,E.width,E.height):ve(E)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe,Me,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Me,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(y,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,y),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const Z=q.__webglTexture,K=it(E);if(E.depthTexture.format===Eo)ve(E)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(E.depthTexture.format===er)ve(E)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function We(y){const E=i.get(y),k=y.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==y.depthTexture){const q=y.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=q}if(y.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=y.texture.mipmaps;q&&q.length>0?Te(E.__webglFramebuffer[0],y):Te(E.__webglFramebuffer,y)}else if(k){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=e.createRenderbuffer(),Ue(E.__webglDepthbuffer[q],y,!1);else{const Z=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,K)}}else{const q=y.texture.mipmaps;if(q&&q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Ue(E.__webglDepthbuffer,y,!1);else{const Z=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(y,E,k){const q=i.get(y);E!==void 0&&pe(q.__webglFramebuffer,y,y.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&We(y)}function L(y){const E=y.texture,k=i.get(y),q=i.get(E);y.addEventListener("dispose",A);const Z=y.textures,K=y.isWebGLCubeRenderTarget===!0,Ee=Z.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=E.version,a.memory.textures++),K){k.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[ne]=[];for(let Me=0;Me<E.mipmaps.length;Me++)k.__webglFramebuffer[ne][Me]=e.createFramebuffer()}else k.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let ne=0;ne<E.mipmaps.length;ne++)k.__webglFramebuffer[ne]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let ne=0,Me=Z.length;ne<Me;ne++){const xe=i.get(Z[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture(),a.memory.textures++)}if(y.samples>0&&ve(y)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ne=0;ne<Z.length;ne++){const Me=Z[ne];k.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[ne]);const xe=o.convert(Me.format,Me.colorSpace),ee=o.convert(Me.type),le=v(Me.internalFormat,xe,ee,Me.colorSpace,y.isXRRenderTarget===!0),Ce=it(y);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,le,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,k.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),y.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Ue(k.__webglDepthRenderbuffer,y,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),de(e.TEXTURE_CUBE_MAP,E);for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let Me=0;Me<E.mipmaps.length;Me++)pe(k.__webglFramebuffer[ne][Me],y,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me);else pe(k.__webglFramebuffer[ne],y,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(E)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ee){for(let ne=0,Me=Z.length;ne<Me;ne++){const xe=Z[ne],ee=i.get(xe);let le=e.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(le=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(le,ee.__webglTexture),de(le,xe),pe(k.__webglFramebuffer,y,xe,e.COLOR_ATTACHMENT0+ne,le,0),m(xe)&&p(le)}n.unbindTexture()}else{let ne=e.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ne=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ne,q.__webglTexture),de(ne,E),E.mipmaps&&E.mipmaps.length>0)for(let Me=0;Me<E.mipmaps.length;Me++)pe(k.__webglFramebuffer[Me],y,E,e.COLOR_ATTACHMENT0,ne,Me);else pe(k.__webglFramebuffer,y,E,e.COLOR_ATTACHMENT0,ne,0);m(E)&&p(ne),n.unbindTexture()}y.depthBuffer&&We(y)}function nt(y){const E=y.textures;for(let k=0,q=E.length;k<q;k++){const Z=E[k];if(m(Z)){const K=x(y),Ee=i.get(Z).__webglTexture;n.bindTexture(K,Ee),p(K),n.unbindTexture()}}}const Ne=[],Le=[];function _e(y){if(y.samples>0){if(ve(y)===!1){const E=y.textures,k=y.width,q=y.height;let Z=e.COLOR_BUFFER_BIT;const K=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(y),ne=E.length>1;if(ne)for(let xe=0;xe<E.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Me=y.texture.mipmaps;Me&&Me.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);const ee=i.get(E[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,k,q,0,0,k,q,Z,e.NEAREST),l===!0&&(Ne.length=0,Le.length=0,Ne.push(e.COLOR_ATTACHMENT0+xe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Ne.push(K),Le.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<E.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);const ee=i.get(E[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,ee,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const E=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function it(y){return Math.min(r.maxSamples,y.samples)}function ve(y){const E=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(y){const E=a.render.frame;u.get(y)!==E&&(u.set(y,E),y.update())}function ht(y,E){const k=y.colorSpace,q=y.format,Z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||k!==It&&k!==vn&&(st.getTransfer(k)===tt?(q!==dn||Z!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function ft(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=_t,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve}function W0(e,t){function n(i,r=vn){let o;const a=st.getTransfer(r);if(i===Vn)return e.UNSIGNED_BYTE;if(i===$s)return e.UNSIGNED_SHORT_4_4_4_4;if(i===js)return e.UNSIGNED_SHORT_5_5_5_1;if(i===rf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===of)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===af)return e.BYTE;if(i===sf)return e.SHORT;if(i===nr)return e.UNSIGNED_SHORT;if(i===Qs)return e.INT;if(i===wi)return e.UNSIGNED_INT;if(i===On)return e.FLOAT;if(i===lr)return e.HALF_FLOAT;if(i===cf)return e.ALPHA;if(i===lf)return e.RGB;if(i===dn)return e.RGBA;if(i===Eo)return e.DEPTH_COMPONENT;if(i===er)return e.DEPTH_STENCIL;if(i===ff)return e.RED;if(i===Js)return e.RED_INTEGER;if(i===uf)return e.RG;if(i===ec)return e.RG_INTEGER;if(i===tc)return e.RGBA_INTEGER;if(i===_r||i===vr||i===Mr||i===xr)if(a===tt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===_r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===_r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ta||i===na||i===ia||i===ra)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===na)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ia)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ra)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oa||i===aa||i===sa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===oa||i===aa)return a===tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===sa)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ca||i===la||i===fa||i===ua||i===da||i===pa||i===ha||i===ma||i===ga||i===_a||i===va||i===Ma||i===xa||i===Sa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ca)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===la)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fa)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ua)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===da)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pa)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ha)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ma)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ga)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_a)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===va)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ma)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xa)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sa)return a===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===Ta||i===ba)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Ea)return a===tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ta)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ba)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wa||i===Ra||i===Aa||i===ya)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===wa)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ra)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ya)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class q0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Zs(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Nt({vertexShader:X0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ct(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y0 extends Rl{constructor(t,n){super();const i=this;let r=null,o=1,a=null,s="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null;const g=typeof XRWebGLBinding<"u",m=new q0,p={},x=n.getContextAttributes();let v=null,M=null;const b=[],R=[],A=new ut;let P=null;const S=new bn;S.viewport=new Rt;const T=new bn;T.viewport=new Rt;const C=[S,T],N=new Al;let F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=b[W];return Y===void 0&&(Y=new gr,b[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=b[W];return Y===void 0&&(Y=new gr,b[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=b[W];return Y===void 0&&(Y=new gr,b[W]=Y),Y.getHandSpace()};function H(W){const Y=R.indexOf(W.inputSource);if(Y===-1)return;const pe=b[Y];pe!==void 0&&(pe.update(W.inputSource,W.frame,c||a),pe.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",X);for(let W=0;W<b.length;W++){const Y=R[W];Y!==null&&(R[W]=null,b[W].disconnect(Y))}F=null,O=null,m.reset();for(const W in p)delete p[W];t.setRenderTarget(v),h=null,d=null,f=null,r=null,M=null,He.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",B),r.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ue=null,Te=null;x.depth&&(Te=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=x.stencil?er:Eo,Ue=x.stencil?bi:wi);const We={colorFormat:n.RGBA8,depthFormat:Te,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(We),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new zn(d.textureWidth,d.textureHeight,{format:dn,type:Vn,depthTexture:new To(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,n,pe),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new zn(h.framebufferWidth,h.framebufferHeight,{format:dn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(s),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(W){for(let Y=0;Y<W.removed.length;Y++){const pe=W.removed[Y],Ue=R.indexOf(pe);Ue>=0&&(R[Ue]=null,b[Ue].disconnect(pe))}for(let Y=0;Y<W.added.length;Y++){const pe=W.added[Y];let Ue=R.indexOf(pe);if(Ue===-1){for(let We=0;We<b.length;We++)if(We>=R.length){R.push(pe),Ue=We;break}else if(R[We]===null){R[We]=pe,Ue=We;break}if(Ue===-1)break}const Te=b[Ue];Te&&Te.connect(pe)}}const G=new ie,ae=new ie;function fe(W,Y,pe){G.setFromMatrixPosition(Y.matrixWorld),ae.setFromMatrixPosition(pe.matrixWorld);const Ue=G.distanceTo(ae),Te=Y.projectionMatrix.elements,We=pe.projectionMatrix.elements,_t=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),nt=(Te[9]+1)/Te[5],Ne=(Te[9]-1)/Te[5],Le=(Te[8]-1)/Te[0],_e=(We[8]+1)/We[0],it=_t*Le,ve=_t*_e,Fe=Ue/(-Le+_e),ht=Fe*-Le;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ht),W.translateZ(Fe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Te[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ft=_t+Fe,y=L+Fe,E=it-ht,k=ve+(Ue-ht),q=nt*L/y*ft,Z=Ne*L/y*ft;W.projectionMatrix.makePerspective(E,k,q,Z,ft,y),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function we(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Y=W.near,pe=W.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=T.near=S.near=Y,N.far=T.far=S.far=pe,(F!==N.near||O!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,O=N.far),N.layers.mask=W.layers.mask|6,S.layers.mask=N.layers.mask&3,T.layers.mask=N.layers.mask&5;const Ue=W.parent,Te=N.cameras;we(N,Ue);for(let We=0;We<Te.length;We++)we(Te[We],Ue);Te.length===2?fe(N,S,T):N.projectionMatrix.copy(S.projectionMatrix),de(W,N,Ue)};function de(W,Y,pe){pe===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(pe.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=yl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return p[W]};let Ve=null;function qe(W,Y){if(u=Y.getViewerPose(c||a),_=Y,u!==null){const pe=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Ue=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Ue=!0);for(let L=0;L<pe.length;L++){const nt=pe[L];let Ne=null;if(h!==null)Ne=h.getViewport(nt);else{const _e=f.getViewSubImage(d,nt);Ne=_e.viewport,L===0&&(t.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(M))}let Le=C[L];Le===void 0&&(Le=new bn,Le.layers.enable(L),Le.viewport=new Rt,C[L]=Le),Le.matrix.fromArray(nt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(nt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),L===0&&(N.matrix.copy(Le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ue===!0&&N.cameras.push(Le)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=i.getBinding();const L=f.getDepthInformation(pe[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Te&&Te.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let L=0;L<pe.length;L++){const nt=pe[L].camera;if(nt){let Ne=p[nt];Ne||(Ne=new Zs,p[nt]=Ne);const Le=f.getCameraImage(nt);Ne.sourceTexture=Le}}}}for(let pe=0;pe<b.length;pe++){const Ue=R[pe],Te=b[pe];Ue!==null&&Te!==void 0&&Te.update(Ue,Y,c||a)}Ve&&Ve(W,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),_=null}const He=new Pc;He.setAnimationLoop(qe),this.setAnimationLoop=function(W){Ve=W},this.dispose=function(){}}}const Un=new oc,$0=new Kt;function j0(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,rc(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),f(m,p)):p.isMeshPhongMaterial?(o(m,p),u(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,M)):p.isMeshMatcapMaterial?(o(m,p),_(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),g(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&s(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),v=x.envMap,M=x.envMapRotation;v&&(m.envMap.value=v,Un.copy(M),Un.x*=-1,Un.y*=-1,Un.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),m.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(Un)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function s(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Z0(e,t,n,i){let r={},o={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const M=v.program;i.uniformBlockBinding(x,M)}function c(x,v){let M=r[x.id];M===void 0&&(_(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",m));const b=v.program;i.updateUBOMapping(x,b);const R=t.render.frame;o[x.id]!==R&&(d(x),o[x.id]=R)}function u(x){const v=f();x.__bindingPointIndex=v;const M=e.createBuffer(),b=x.__size,R=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,b,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,M),M}function f(){for(let x=0;x<s;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const v=r[x.id],M=x.uniforms,b=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let R=0,A=M.length;R<A;R++){const P=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,T=P.length;S<T;S++){const C=P[S];if(h(C,R,S,b)===!0){const N=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let H=0;H<F.length;H++){const B=F[H],X=g(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,N+O,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(x,v,M,b){const R=x.value,A=v+"_"+M;if(b[A]===void 0)return typeof R=="number"||typeof R=="boolean"?b[A]=R:b[A]=R.clone(),!0;{const P=b[A];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return b[A]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function _(x){const v=x.uniforms;let M=0;const b=16;for(let A=0,P=v.length;A<P;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,C=S.length;T<C;T++){const N=S[T],F=Array.isArray(N.value)?N.value:[N.value];for(let O=0,H=F.length;O<H;O++){const B=F[O],X=g(B),G=M%b,ae=G%X.boundary,fe=G+ae;M+=ae,fe!==0&&b-fe<X.storage&&(M+=b-fe),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=X.storage}}}const R=M%b;return R>0&&(M+=b-R),x.__size=M,x.__cache={},this}function g(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),e.deleteBuffer(r[v.id]),delete r[v.id],delete o[v.id]}function p(){for(const x in r)e.deleteBuffer(r[x]);a=[],r={},o={}}return{bind:l,update:c,dispose:p}}class Q0{constructor(t={}){const{canvas:n=Tl(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=hn;let R=0,A=0,P=null,S=-1,T=null;const C=new Rt,N=new Rt;let F=null;const O=new Ie(0);let H=0,B=n.width,X=n.height,G=1,ae=null,fe=null;const we=new Rt(0,0,B,X),de=new Rt(0,0,B,X);let Ve=!1;const qe=new Ws;let He=!1,W=!1;const Y=new Kt,pe=new ie,Ue=new Rt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function _t(){return P===null?G:1}let L=i;function nt(w,D){return n.getContext(w,D)}try{const w={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${bl}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",he,!1),n.addEventListener("webglcontextcreationerror",Q,!1),L===null){const D="webgl2";if(L=nt(D,w),L===null)throw nt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ne,Le,_e,it,ve,Fe,ht,ft,y,E,k,q,Z,K,Ee,ne,Me,xe,ee,le,Ce,Se,se,Oe;function U(){Ne=new ch(L),Ne.init(),Se=new W0(L,Ne),Le=new th(L,Ne,t,Se),_e=new z0(L,Ne),Le.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),it=new uh(L),ve=new C0,Fe=new V0(L,Ne,_e,ve,Le,Se,it),ht=new ih(M),ft=new sh(M),y=new _u(L),se=new Jp(L,y),E=new lh(L,y,it,se),k=new ph(L,E,y,it),ee=new dh(L,Le,Fe),ne=new nh(ve),q=new y0(M,ht,ft,Ne,Le,se,ne),Z=new j0(M,ve),K=new P0,Ee=new F0(Ne),xe=new Qp(M,ht,ft,_e,k,h,l),Me=new G0(M,k,Le),Oe=new Z0(L,it,Le,_e),le=new eh(L,Ne,it),Ce=new fh(L,Ne,it),it.programs=q.programs,M.capabilities=Le,M.extensions=Ne,M.properties=ve,M.renderLists=K,M.shadowMap=Me,M.state=_e,M.info=it}U();const te=new Y0(M,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=Ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(B,X,!1))},this.getSize=function(w){return w.set(B,X)},this.setSize=function(w,D,z=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,X=D,n.width=Math.floor(w*G),n.height=Math.floor(D*G),z===!0&&(n.style.width=w+"px",n.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(B*G,X*G).floor()},this.setDrawingBufferSize=function(w,D,z){B=w,X=D,G=z,n.width=Math.floor(w*z),n.height=Math.floor(D*z),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(we)},this.setViewport=function(w,D,z,V){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,D,z,V),_e.viewport(C.copy(we).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,D,z,V){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,D,z,V),_e.scissor(N.copy(de).multiplyScalar(G).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){_e.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,z=!0){let V=0;if(w){let I=!1;if(P!==null){const J=P.texture.format;I=J===tc||J===ec||J===Js}if(I){const J=P.texture.type,ce=J===Vn||J===wi||J===nr||J===bi||J===$s||J===js,me=xe.getClearColor(),ue=xe.getClearAlpha(),ye=me.r,Pe=me.g,be=me.b;ce?(_[0]=ye,_[1]=Pe,_[2]=be,_[3]=ue,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=ye,g[1]=Pe,g[2]=be,g[3]=ue,L.clearBufferiv(L.COLOR,0,g))}else V|=L.COLOR_BUFFER_BIT}D&&(V|=L.DEPTH_BUFFER_BIT),z&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Q,!1),xe.dispose(),K.dispose(),Ee.dispose(),ve.dispose(),ht.dispose(),ft.dispose(),k.dispose(),se.dispose(),Oe.dispose(),q.dispose(),te.dispose(),te.removeEventListener("sessionstart",Yt),te.removeEventListener("sessionend",Yo),Cn.stop()};function re(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=it.autoReset,D=Me.enabled,z=Me.autoUpdate,V=Me.needsUpdate,I=Me.type;U(),it.autoReset=w,Me.enabled=D,Me.autoUpdate=z,Me.needsUpdate=V,Me.type=I}function Q(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $(w){const D=w.target;D.removeEventListener("dispose",$),ge(D)}function ge(w){De(w),ve.remove(w)}function De(w){const D=ve.get(w).programs;D!==void 0&&(D.forEach(function(z){q.releaseProgram(z)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,z,V,I,J){D===null&&(D=Te);const ce=I.isMesh&&I.matrixWorld.determinant()<0,me=_l(w,D,z,V,I);_e.setMaterial(V,ce);let ue=z.index,ye=1;if(V.wireframe===!0){if(ue=E.getWireframeAttribute(z),ue===void 0)return;ye=2}const Pe=z.drawRange,be=z.attributes.position;let ze=Pe.start*ye,je=(Pe.start+Pe.count)*ye;J!==null&&(ze=Math.max(ze,J.start*ye),je=Math.min(je,(J.start+J.count)*ye)),ue!==null?(ze=Math.max(ze,0),je=Math.min(je,ue.count)):be!=null&&(ze=Math.max(ze,0),je=Math.min(je,be.count));const at=je-ze;if(at<0||at===1/0)return;se.setup(I,V,me,z,ue);let et,Ze=le;if(ue!==null&&(et=y.get(ue),Ze=Ce,Ze.setIndex(et)),I.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*_t()),Ze.setMode(L.LINES)):Ze.setMode(L.TRIANGLES);else if(I.isLine){let Re=V.linewidth;Re===void 0&&(Re=1),_e.setLineWidth(Re*_t()),I.isLineSegments?Ze.setMode(L.LINES):I.isLineLoop?Ze.setMode(L.LINE_LOOP):Ze.setMode(L.LINE_STRIP)}else I.isPoints?Ze.setMode(L.POINTS):I.isSprite&&Ze.setMode(L.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ze.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))Ze.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Re=I._multiDrawStarts,rt=I._multiDrawCounts,Xe=I._multiDrawCount,Lt=ue?y.get(ue).bytesPerElement:1,qn=ve.get(V).currentProgram.getUniforms();for(let Pt=0;Pt<Xe;Pt++)qn.setValue(L,"_gl_DrawID",Pt),Ze.render(Re[Pt]/Lt,rt[Pt])}else if(I.isInstancedMesh)Ze.renderInstances(ze,at,I.count);else if(z.isInstancedBufferGeometry){const Re=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,rt=Math.min(z.instanceCount,Re);Ze.renderInstances(ze,at,rt)}else Ze.render(ze,at)};function Qe(w,D,z){w.transparent===!0&&w.side===At&&w.forceSinglePass===!1?(w.side=Dt,w.needsUpdate=!0,Ni(w,D,z),w.side=ti,w.needsUpdate=!0,Ni(w,D,z),w.side=At):Ni(w,D,z)}this.compile=function(w,D,z=null){z===null&&(z=w),p=Ee.get(z),p.init(D),v.push(p),z.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),w!==z&&w.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();const V=new Set;return w.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const J=I.material;if(J)if(Array.isArray(J))for(let ce=0;ce<J.length;ce++){const me=J[ce];Qe(me,z,I),V.add(me)}else Qe(J,z,I),V.add(J)}),p=v.pop(),V},this.compileAsync=function(w,D,z=null){const V=this.compile(w,D,z);return new Promise(I=>{function J(){if(V.forEach(function(ce){ve.get(ce).currentProgram.isReady()&&V.delete(ce)}),V.size===0){I(w);return}setTimeout(J,10)}Ne.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let $e=null;function sn(w){$e&&$e(w)}function Yt(){Cn.stop()}function Yo(){Cn.start()}const Cn=new Pc;Cn.setAnimationLoop(sn),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(w){$e=w,te.setAnimationLoop(w),w===null?Cn.stop():Cn.start()},te.addEventListener("sessionstart",Yt),te.addEventListener("sessionend",Yo),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,D,P),p=Ee.get(w,v.length),p.init(D),v.push(p),Y.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),qe.setFromProjectionMatrix(Y,ea,D.reversedDepth),W=this.localClippingEnabled,He=ne.init(this.clippingPlanes,W),m=K.get(w,x.length),m.init(),x.push(m),te.enabled===!0&&te.isPresenting===!0){const J=M.xr.getDepthSensingMesh();J!==null&&hr(J,D,-1/0,M.sortObjects)}hr(w,D,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ae,fe),We=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,We&&xe.addToRenderList(m,w),this.info.render.frame++,He===!0&&ne.beginShadows();const z=p.state.shadowsArray;Me.render(z,w,D),He===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,I=m.transmissive;if(p.setupLights(),D.isArrayCamera){const J=D.cameras;if(I.length>0)for(let ce=0,me=J.length;ce<me;ce++){const ue=J[ce];jo(V,I,w,ue)}We&&xe.render(w);for(let ce=0,me=J.length;ce<me;ce++){const ue=J[ce];$o(m,w,ue,ue.viewport)}}else I.length>0&&jo(V,I,w,D),We&&xe.render(w),$o(m,w,D);P!==null&&A===0&&(Fe.updateMultisampleRenderTarget(P),Fe.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(M,w,D),se.resetDefaultState(),S=-1,T=null,v.pop(),v.length>0?(p=v[v.length-1],He===!0&&ne.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function hr(w,D,z,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||qe.intersectsSprite(w)){V&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);const ce=k.update(w),me=w.material;me.visible&&m.push(w,ce,me,z,Ue.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||qe.intersectsObject(w))){const ce=k.update(w),me=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ue.copy(ce.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(me)){const ue=ce.groups;for(let ye=0,Pe=ue.length;ye<Pe;ye++){const be=ue[ye],ze=me[be.materialIndex];ze&&ze.visible&&m.push(w,ce,ze,z,Ue.z,be)}}else me.visible&&m.push(w,ce,me,z,Ue.z,null)}}const J=w.children;for(let ce=0,me=J.length;ce<me;ce++)hr(J[ce],D,z,V)}function $o(w,D,z,V){const I=w.opaque,J=w.transmissive,ce=w.transparent;p.setupLightsView(z),He===!0&&ne.setGlobalState(M.clippingPlanes,z),V&&_e.viewport(C.copy(V)),I.length>0&&Ii(I,D,z),J.length>0&&Ii(J,D,z),ce.length>0&&Ii(ce,D,z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function jo(w,D,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new zn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?lr:Vn,minFilter:xn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const J=p.state.transmissionRenderTarget[V.id],ce=V.viewport||C;J.setSize(ce.z*M.transmissionResolutionScale,ce.w*M.transmissionResolutionScale);const me=M.getRenderTarget(),ue=M.getActiveCubeFace(),ye=M.getActiveMipmapLevel();M.setRenderTarget(J),M.getClearColor(O),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),We&&xe.render(z);const Pe=M.toneMapping;M.toneMapping=Tn;const be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),He===!0&&ne.setGlobalState(M.clippingPlanes,V),Ii(w,z,V),Fe.updateMultisampleRenderTarget(J),Fe.updateRenderTargetMipmap(J),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let je=0,at=D.length;je<at;je++){const et=D[je],Ze=et.object,Re=et.geometry,rt=et.material,Xe=et.group;if(rt.side===At&&Ze.layers.test(V.layers)){const Lt=rt.side;rt.side=Dt,rt.needsUpdate=!0,Zo(Ze,z,V,Re,rt,Xe),rt.side=Lt,rt.needsUpdate=!0,ze=!0}}ze===!0&&(Fe.updateMultisampleRenderTarget(J),Fe.updateRenderTargetMipmap(J))}M.setRenderTarget(me,ue,ye),M.setClearColor(O,H),be!==void 0&&(V.viewport=be),M.toneMapping=Pe}function Ii(w,D,z){const V=D.isScene===!0?D.overrideMaterial:null;for(let I=0,J=w.length;I<J;I++){const ce=w[I],me=ce.object,ue=ce.geometry,ye=ce.group;let Pe=ce.material;Pe.allowOverride===!0&&V!==null&&(Pe=V),me.layers.test(z.layers)&&Zo(me,D,z,ue,Pe,ye)}}function Zo(w,D,z,V,I,J){w.onBeforeRender(M,D,z,V,I,J),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),I.onBeforeRender(M,D,z,V,w,J),I.transparent===!0&&I.side===At&&I.forceSinglePass===!1?(I.side=Dt,I.needsUpdate=!0,M.renderBufferDirect(z,D,V,I,w,J),I.side=ti,I.needsUpdate=!0,M.renderBufferDirect(z,D,V,I,w,J),I.side=At):M.renderBufferDirect(z,D,V,I,w,J),w.onAfterRender(M,D,z,V,I,J)}function Ni(w,D,z){D.isScene!==!0&&(D=Te);const V=ve.get(w),I=p.state.lights,J=p.state.shadowsArray,ce=I.state.version,me=q.getParameters(w,I.state,J,D,z),ue=q.getProgramCacheKey(me);let ye=V.programs;V.environment=w.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(w.isMeshStandardMaterial?ft:ht).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,ye===void 0&&(w.addEventListener("dispose",$),ye=new Map,V.programs=ye);let Pe=ye.get(ue);if(Pe!==void 0){if(V.currentProgram===Pe&&V.lightsStateVersion===ce)return Jo(w,me),Pe}else me.uniforms=q.getUniforms(w),w.onBeforeCompile(me,M),Pe=q.acquireProgram(me,ue),ye.set(ue,Pe),V.uniforms=me.uniforms;const be=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(be.clippingPlanes=ne.uniform),Jo(w,me),V.needsLights=Ml(w),V.lightsStateVersion=ce,V.needsLights&&(be.ambientLightColor.value=I.state.ambient,be.lightProbe.value=I.state.probe,be.directionalLights.value=I.state.directional,be.directionalLightShadows.value=I.state.directionalShadow,be.spotLights.value=I.state.spot,be.spotLightShadows.value=I.state.spotShadow,be.rectAreaLights.value=I.state.rectArea,be.ltc_1.value=I.state.rectAreaLTC1,be.ltc_2.value=I.state.rectAreaLTC2,be.pointLights.value=I.state.point,be.pointLightShadows.value=I.state.pointShadow,be.hemisphereLights.value=I.state.hemi,be.directionalShadowMap.value=I.state.directionalShadowMap,be.directionalShadowMatrix.value=I.state.directionalShadowMatrix,be.spotShadowMap.value=I.state.spotShadowMap,be.spotLightMatrix.value=I.state.spotLightMatrix,be.spotLightMap.value=I.state.spotLightMap,be.pointShadowMap.value=I.state.pointShadowMap,be.pointShadowMatrix.value=I.state.pointShadowMatrix),V.currentProgram=Pe,V.uniformsList=null,Pe}function Qo(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=Zi.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Jo(w,D){const z=ve.get(w);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function _l(w,D,z,V,I){D.isScene!==!0&&(D=Te),Fe.resetTextureUnits();const J=D.fog,ce=V.isMeshStandardMaterial?D.environment:null,me=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:It,ue=(V.isMeshStandardMaterial?ft:ht).get(V.envMap||ce),ye=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Pe=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),be=!!z.morphAttributes.position,ze=!!z.morphAttributes.normal,je=!!z.morphAttributes.color;let at=Tn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(at=M.toneMapping);const et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ze=et!==void 0?et.length:0,Re=ve.get(V),rt=p.state.lights;if(He===!0&&(W===!0||w!==T)){const St=w===T&&V.id===S;ne.setState(V,w,St)}let Xe=!1;V.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==rt.state.version||Re.outputColorSpace!==me||I.isBatchedMesh&&Re.batching===!1||!I.isBatchedMesh&&Re.batching===!0||I.isBatchedMesh&&Re.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Re.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Re.instancing===!1||!I.isInstancedMesh&&Re.instancing===!0||I.isSkinnedMesh&&Re.skinning===!1||!I.isSkinnedMesh&&Re.skinning===!0||I.isInstancedMesh&&Re.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Re.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Re.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Re.instancingMorph===!1&&I.morphTexture!==null||Re.envMap!==ue||V.fog===!0&&Re.fog!==J||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==ye||Re.vertexTangents!==Pe||Re.morphTargets!==be||Re.morphNormals!==ze||Re.morphColors!==je||Re.toneMapping!==at||Re.morphTargetsCount!==Ze)&&(Xe=!0):(Xe=!0,Re.__version=V.version);let Lt=Re.currentProgram;Xe===!0&&(Lt=Ni(V,D,I));let qn=!1,Pt=!1,fi=!1;const ot=Lt.getUniforms(),Ft=Re.uniforms;if(_e.useProgram(Lt.program)&&(qn=!0,Pt=!0,fi=!0),V.id!==S&&(S=V.id,Pt=!0),qn||T!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ot.setValue(L,"projectionMatrix",w.projectionMatrix),ot.setValue(L,"viewMatrix",w.matrixWorldInverse);const Et=ot.map.cameraPosition;Et!==void 0&&Et.setValue(L,pe.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&ot.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,Pt=!0,fi=!0)}if(I.isSkinnedMesh){ot.setOptional(L,I,"bindMatrix"),ot.setOptional(L,I,"bindMatrixInverse");const St=I.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(L,"boneTexture",St.boneTexture,Fe))}I.isBatchedMesh&&(ot.setOptional(L,I,"batchingTexture"),ot.setValue(L,"batchingTexture",I._matricesTexture,Fe),ot.setOptional(L,I,"batchingIdTexture"),ot.setValue(L,"batchingIdTexture",I._indirectTexture,Fe),ot.setOptional(L,I,"batchingColorTexture"),I._colorsTexture!==null&&ot.setValue(L,"batchingColorTexture",I._colorsTexture,Fe));const kt=z.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&ee.update(I,z,Lt),(Pt||Re.receiveShadow!==I.receiveShadow)&&(Re.receiveShadow=I.receiveShadow,ot.setValue(L,"receiveShadow",I.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ft.envMap.value=ue,Ft.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Ft.envMapIntensity.value=D.environmentIntensity),Pt&&(ot.setValue(L,"toneMappingExposure",M.toneMappingExposure),Re.needsLights&&vl(Ft,fi),J&&V.fog===!0&&Z.refreshFogUniforms(Ft,J),Z.refreshMaterialUniforms(Ft,V,G,X,p.state.transmissionRenderTarget[w.id]),Zi.upload(L,Qo(Re),Ft,Fe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Zi.upload(L,Qo(Re),Ft,Fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(L,"center",I.center),ot.setValue(L,"modelViewMatrix",I.modelViewMatrix),ot.setValue(L,"normalMatrix",I.normalMatrix),ot.setValue(L,"modelMatrix",I.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const St=V.uniformsGroups;for(let Et=0,mr=St.length;Et<mr;Et++){const Ln=St[Et];Oe.update(Ln,Lt),Oe.bind(Ln,Lt)}}return Lt}function vl(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Ml(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,D,z){const V=ve.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ve.get(w.texture).__webglTexture=D,ve.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){const z=ve.get(w);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0};const xl=L.createFramebuffer();this.setRenderTarget=function(w,D=0,z=0){P=w,R=D,A=z;let V=!0,I=null,J=!1,ce=!1;if(w){const ue=ve.get(w);if(ue.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(ue.__webglFramebuffer===void 0)Fe.setupRenderTarget(w);else if(ue.__hasExternalTextures)Fe.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const be=w.depthTexture;if(ue.__boundDepthTexture!==be){if(be!==null&&ve.has(be)&&(w.width!==be.image.width||w.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(w)}}const ye=w.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ce=!0);const Pe=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[D])?I=Pe[D][z]:I=Pe[D],J=!0):w.samples>0&&Fe.useMultisampledRTT(w)===!1?I=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?I=Pe[z]:I=Pe,C.copy(w.viewport),N.copy(w.scissor),F=w.scissorTest}else C.copy(we).multiplyScalar(G).floor(),N.copy(de).multiplyScalar(G).floor(),F=Ve;if(z!==0&&(I=xl),_e.bindFramebuffer(L.FRAMEBUFFER,I)&&V&&_e.drawBuffers(w,I),_e.viewport(C),_e.scissor(N),_e.setScissorTest(F),J){const ue=ve.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,z)}else if(ce){const ue=D;for(let ye=0;ye<w.textures.length;ye++){const Pe=ve.get(w.textures[ye]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,z,ue)}}else if(w!==null&&z!==0){const ue=ve.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ue.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,D,z,V,I,J,ce,me=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue){_e.bindFramebuffer(L.FRAMEBUFFER,ue);try{const ye=w.textures[me],Pe=ye.format,be=ye.type;if(!Le.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&z>=0&&z<=w.height-I&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+me),L.readPixels(D,z,V,I,Se.convert(Pe),Se.convert(be),J))}finally{const ye=P!==null?ve.get(P).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(w,D,z,V,I,J,ce,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue)if(D>=0&&D<=w.width-V&&z>=0&&z<=w.height-I){_e.bindFramebuffer(L.FRAMEBUFFER,ue);const ye=w.textures[me],Pe=ye.format,be=ye.type;if(!Le.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,J.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+me),L.readPixels(D,z,V,I,Se.convert(Pe),Se.convert(be),0);const je=P!==null?ve.get(P).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,je);const at=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wl(L,at,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,J),L.deleteBuffer(ze),L.deleteSync(at),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,z=0){const V=Math.pow(2,-z),I=Math.floor(w.image.width*V),J=Math.floor(w.image.height*V),ce=D!==null?D.x:0,me=D!==null?D.y:0;Fe.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,ce,me,I,J),_e.unbindTexture()};const Sl=L.createFramebuffer(),El=L.createFramebuffer();this.copyTextureToTexture=function(w,D,z=null,V=null,I=0,J=null){J===null&&(I!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=I,I=0):J=0);let ce,me,ue,ye,Pe,be,ze,je,at;const et=w.isCompressedTexture?w.mipmaps[J]:w.image;if(z!==null)ce=z.max.x-z.min.x,me=z.max.y-z.min.y,ue=z.isBox3?z.max.z-z.min.z:1,ye=z.min.x,Pe=z.min.y,be=z.isBox3?z.min.z:0;else{const kt=Math.pow(2,-I);ce=Math.floor(et.width*kt),me=Math.floor(et.height*kt),w.isDataArrayTexture?ue=et.depth:w.isData3DTexture?ue=Math.floor(et.depth*kt):ue=1,ye=0,Pe=0,be=0}V!==null?(ze=V.x,je=V.y,at=V.z):(ze=0,je=0,at=0);const Ze=Se.convert(D.format),Re=Se.convert(D.type);let rt;D.isData3DTexture?(Fe.setTexture3D(D,0),rt=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Fe.setTexture2DArray(D,0),rt=L.TEXTURE_2D_ARRAY):(Fe.setTexture2D(D,0),rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);const Xe=L.getParameter(L.UNPACK_ROW_LENGTH),Lt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qn=L.getParameter(L.UNPACK_SKIP_PIXELS),Pt=L.getParameter(L.UNPACK_SKIP_ROWS),fi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,et.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,et.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ye),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,be);const ot=w.isDataArrayTexture||w.isData3DTexture,Ft=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){const kt=ve.get(w),St=ve.get(D),Et=ve.get(kt.__renderTarget),mr=ve.get(St.__renderTarget);_e.bindFramebuffer(L.READ_FRAMEBUFFER,Et.__webglFramebuffer),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let Ln=0;Ln<ue;Ln++)ot&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(w).__webglTexture,I,be+Ln),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(D).__webglTexture,J,at+Ln)),L.blitFramebuffer(ye,Pe,ce,me,ze,je,ce,me,L.DEPTH_BUFFER_BIT,L.NEAREST);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(I!==0||w.isRenderTargetTexture||ve.has(w)){const kt=ve.get(w),St=ve.get(D);_e.bindFramebuffer(L.READ_FRAMEBUFFER,Sl),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,El);for(let Et=0;Et<ue;Et++)ot?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,I,be+Et):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,I),Ft?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.__webglTexture,J,at+Et):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,J),I!==0?L.blitFramebuffer(ye,Pe,ce,me,ze,je,ce,me,L.COLOR_BUFFER_BIT,L.NEAREST):Ft?L.copyTexSubImage3D(rt,J,ze,je,at+Et,ye,Pe,ce,me):L.copyTexSubImage2D(rt,J,ze,je,ye,Pe,ce,me);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ft?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(rt,J,ze,je,at,ce,me,ue,Ze,Re,et.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(rt,J,ze,je,at,ce,me,ue,Ze,et.data):L.texSubImage3D(rt,J,ze,je,at,ce,me,ue,Ze,Re,et):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,J,ze,je,ce,me,Ze,Re,et.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,J,ze,je,et.width,et.height,Ze,et.data):L.texSubImage2D(L.TEXTURE_2D,J,ze,je,ce,me,Ze,Re,et);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fi),J===0&&D.generateMipmaps&&L.generateMipmap(rt),_e.unbindTexture()},this.initRenderTarget=function(w){ve.get(w).__webglFramebuffer===void 0&&Fe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Fe.setTextureCube(w,0):w.isData3DTexture?Fe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Fe.setTexture2DArray(w,0):Fe.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,_e.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=st._getDrawingBufferColorSpace(t),n.unpackColorSpace=st._getUnpackColorSpace()}}const J0=new Map([["KeyZ","hook"],["KeyX","upper"],["KeyC","hammer"],["KeyV","execute"]]),Oc=[["БАНДИТ","Сбей замах"],["ЗИНА","Следи за флангом"],["КАБАНОВ","Уйди от тарана"],["СЕМЁНЫЧ","X • Пробей блок"],["БОРИСЫЧ","Жди двойку"],["ТАМАРА","Подойди вплотную"]],Bi=[3,4,5,0,1,2];class Ut extends Ai{slot;constructor(t=0,n=null){if(super(),Bi[t]===void 0)throw RangeError("Нет такого соперника");this.slot=t,this.right=n,this.duel();const[i]=this.enemies;this.player.yaw=Math.atan2(i.x-this.player.x,this.player.z-i.z)}get name(){return Oc[Bi[this.slot]][0]}duel(){const[t,n]=En[5],i=Ye(this.player,{x:t,z:n})<9?En[4]:En[5];this.enemies=[Sn(i[0],i[1],Bi[this.slot])],this.notify(`${this.name}  •  Раунд ${this.wave}`,1.1)}spawn(){this.wave++,this.slot=(this.slot+1)%Bi.length,this.duel()}gear(){this.attack||this.state!=="play"||(this.right=this.right==="bat"?"axe":this.right==="axe"?null:"bat",this.emit("pick"),this.notify(this.right==="bat"?"БИТА":this.right==="axe"?"ТОПОР":"КУЛАКИ",.48))}}function Je(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ct(e,t,n){const i=document.createElement("canvas");i.width=e,i.height=t;const r=i.getContext("2d");if(!r)throw Error("Не удалось создать текстуры");n(r);const o=new Ff(i);return o.colorSpace=hn,o.anisotropy=1,o}function dr(e,t){const n=Je(427),i=e.getImageData(0,0,e.canvas.width,e.canvas.height),r=i.data;for(let o=0;o<r.length;o+=4){const a=(n()-.5)*t;r[o]+=a,r[o+1]+=a,r[o+2]+=a}e.putImageData(i,0,0)}function Do(){return Ct(256,256,e=>{const t=e.createRadialGradient(128,128,0,128,128,128);for(const[n,i]of[[0,1],[.06,.81],[.18,.41],[.36,.2],[.6,.083],[1,0]])t.addColorStop(n,`rgba(255,255,255,${i})`);e.fillStyle=t,e.fillRect(0,0,256,256)})}function em(e){const t=e.findLast(i=>Po(i)&&i.age>=.048&&i.age<.84);if(!t)return;const n=t.age-.048;return{b:t,alpha:Math.min(1,n/.028,(.84-t.age)/.46),slide:n**2*.083}}function tm(e){const t=document.createElement("canvas");t.width=1280,t.height=720;const{width:n,height:i}=t;t.hidden=!0,e.append(t);const r=t.getContext("2d");let o;return a=>{if(!r)return;const s=em(a);if(t.hidden=!s,!s)return;const{b:l,alpha:c,slide:u}=s;if(t.style.opacity=String(c),t.style.transform=`translateY(${u*100}%)`,l===o)return;o=l,r.clearRect(0,0,n,i);const f=Je(l.x*323+l.z*567+l.angle*300|0);for(let d=0;d<8;d++){const h=d%4===0?1:-1,_=n/2+h*(365+f()*290),g=f()*i,m=Math.atan2(g-i/2,_-n/2);r.save(),r.translate(_,g),r.rotate(m);for(let p=0;p<47;p++){const x=f()**2,v=(f()-.47)*x*310,M=(f()-.5)*x*172,b=.69+(1-x)*f()**5*12;r.fillStyle=p%3===0?"#9c0614c7":"#4a0005df",r.beginPath(),r.ellipse(v,M,b*(1+x*4),b,0,0,2*Math.PI),r.fill(),b>4&&(r.fillStyle="#ffae9666",r.beginPath(),r.ellipse(v,M-b*.62,b*.42,1,-.2,0,2*Math.PI),r.fill())}r.restore()}}}const Gi=e=>Number.isSafeInteger(e)&&e>=0;function Fc(e=()=>localStorage,t="strelka.record.1"){let n={waves:0,score:0},i=!0,r=!1;try{const o=e().getItem(t);if(o){const a=JSON.parse(o);a&&Gi(a.waves)&&Gi(a.score)&&(n={waves:a.waves,score:a.score},r=!0)}}catch{i=!1}return{get value(){return n},get saved(){return i},get exists(){return r},update(o,a){if(!Gi(o)||!Gi(a)||r&&(o<n.waves||o===n.waves&&a<=n.score))return!1;n={waves:o,score:a},r=!0;try{e().setItem(t,JSON.stringify(n)),i=!0}catch{i=!1}return!0}}}function nm(){let e,t=!1;return{button(n){t=!!n,e=n&&{clientX:n.clientX,clientY:n.clientY}},edge(){t=!!e},move(n,i,r,o=100){const{movementX:a,movementY:s}=i;if(!a&&!s)return;const l=t&&e;if(t=!1,(r||i.clientX===0&&i.clientY===0)&&l&&a===-l.clientX&&s===-l.clientY)return;const u=o/100;n.yaw+=a*.00235*u,n.pitch=lt(n.pitch-s*.00195*u,-1.13,.77)}}}function im(e){const t=Je(3214),n=e.sampleRate,i=n/1e3;function r(h,_){const g=e.createBuffer(1,Math.ceil(h*i),n),m=g.getChannelData(0);_((M,b,R,A,P=1,S=.9)=>{const T=2*Math.PI*Math.min(b/n,.44),C=Math.sin(T)/(2*S),N=2*Math.cos(T)/(1+C),F=(1-C)/(1+C),O=Math.sqrt(3*C/(1+C)),H=Math.round(M*i),B=Math.min(m.length,H+(P+7*A)*i),X=Math.exp(-1/(i*A));let G=0,ae=0,fe=0,we=0,de=0;for(let Ve=H;Ve<B;Ve++){const qe=(Ve-H)/i,He=t()*2-1,W=O*(He-fe)+N*we-F*de;G=qe<P?qe/P:G*X,m[Ve]+=R*W*G,fe=ae,ae=He,de=we,we=W}},(M,b,R)=>{if(M>=n/2)return;const A=2*Math.PI*M/n,P=Math.exp(-1/(i*R)),S=2*Math.cos(A)*P;let T=0,C=b*Math.sin(A)*P;for(let N=1;N<m.length;N++){m[N]+=C;const F=S*C-P*P*T;T=C,C=F}});let v=0;for(const M of m)v=Math.max(v,Math.abs(M));for(let M=0;M<m.length;M++)m[M]*=Math.min(1,(m.length-1-M)/(5*i))/v;return g}const o=r(235,(h,_)=>{_(107,1,33),_(168,.56,23),h(0,157,.59,39,3,1.4),h(4,315,.36,27,2),h(21,94,.28,46,7)}),a=r(126,h=>{h(0,1230,.9,8,.45),h(1,440,1,23,2,1.3),h(5,2720,.51,10),h(13,760,.59,16),h(35,510,.17,18)}),s=r(185,h=>{for(const _ of[0,4,13,18,30,48,71,108]){const g=Math.exp(-_/48);h(_,970+t()*2e3,g,4,.35,2),h(_,340+t()*360,g*.8,10)}}),l=r(182,(h,_)=>{_(353,.7,27),_(726,.55,16),h(0,980,.7,19,.5,2.5),h(7,290,.73,33,2),h(14,3280,.26,12)}),c=r(480,(h,_)=>{h(0,3140,.8,9,.4),h(1,710,.95,29),_(412,.49,58),_(951,.52,107),_(1537,.32,89),_(2441,.28,53),_(3862,.16,26)}),u=r(147,(h,_)=>{h(0,1710,.6,12),_(1043,.42,22),_(2487,.53,26),_(3196,.24,21)}),f=r(307,h=>{h(0,980,.25,30,16),h(2,280,1,57,78),h(29,613,.6,37,39),h(49,1760,.2,17,30)}),d=r(239,h=>{h(0,430,.85,32,5),h(7,2700,.38,18,9),h(21,810,.55,45,28),h(58,1600,.19,34,3)});return{body:o,glove:a,crunch:s,wood:l,steel:c,glass:u,sweep:f,scuff:d}}function rm(e,t){const n=Je(907);for(const i of[!0,!1]){const r=i?24e3:12e3,o=e.createBuffer(2,r*(i?4:7),r);for(let s=0;s<2;s++){const l=o.getChannelData(s);let c=0,u=0,f=0;for(let d=0;d<l.length;d++){const h=n()*2-1;c+=(h-c)*(i?.67:.16),u+=(c-u)*(i?.23:.061),i&&(f=n()<9e-4?n()*.035:f*.995);const _=1-Math.abs(2*d/l.length-1);l[d]=(c-u)*(i?.012+f:.02+.03*_)}for(let d=0;d<64;d++)l[d]*=d/64,l[l.length-1-d]*=d/64}const a=e.createBufferSource();a.buffer=o,a.loop=!0,a.connect(t),a.start()}}function om(e,t=e.destination){const n=im(e),i=Je(724),r=e.createGain(),o=e.createWaveShaper();return r.gain.value=.25,o.curve=Float32Array.from({length:4097},(a,s)=>{const l=(s/2048-1)/r.gain.value,c=Math.abs(l)-.36;return c<=0?l:Math.sign(l)*(.36+.24*Math.tanh(c/.24))}),r.connect(o).connect(t),rm(e,r),(a,s)=>{const l=e.currentTime;function c(u,f,d=1,h=0,_=s){const g=e.createBufferSource(),m=e.createGain(),p=e.createStereoPanner();g.buffer=n[u],g.playbackRate.value=d*(.94+i()*.12),m.gain.value=f,p.pan.value=Math.min(1,Math.max(-1,_)),g.connect(m).connect(p).connect(r),g.start(l+h)}switch(a){case"swing":c("sweep",.26,1.53);break;case"miss":c("scuff",.19,1.27);break;case"hook":c("sweep",.41,.86,0,s-.28),c("scuff",.25,.81,.07);break;case"upper":c("sweep",.4,.77,0,s+.22),c("scuff",.23,1.42,.1);break;case"hammer":c("scuff",.27,.87,0,s+.22),c("sweep",.46,1,.14);break;case"execute":c("scuff",.38,.63),c("sweep",.52,.78,.13);break;case"hit":c("glove",.61,1.08),c("body",.53,1.12,.002),c("scuff",.13,1.13,.026);break;case"heavy":c("glove",.71,.87),c("body",.81,.79,.002),c("crunch",.55,.95,.026),c("scuff",.22,.72,.078);break;case"hurt":c("body",.68,.9),c("glove",.43,.68),c("sweep",.23,.58,.026);break;case"parry":c("steel",.49,1.31),c("glass",.31,.84,.009);break;case"clang":c("steel",.55,.85),c("wood",.32,.83,.009);break;case"block":c("body",.39,1.32),c("glove",.32,.59);break;case"pick":case"drop":c("scuff",.2),c("wood",.26,a==="pick"?1.45:.8,.054);break;case"throw":case"flurry":case"dodge":c("scuff",.23),c("sweep",.35,a==="flurry"?.61:.91,.06);break;case"crack":c("wood",.52,.69),c("crunch",.47,.74);for(let u=0;u<6;u++)c("wood",.26-u*.03,.91+i(),.04+i()**2*.33,s+i()*.6-.3);break;case"wind":c("wood",.24,.82),c("sweep",.39,.69,.09);break;case"wrench":for(const u of[0,.051,.102])c("steel",.26,1.74,u);c("scuff",.3,.68,.16);break;case"chop":c("sweep",.34,1.83),c("steel",.23,1.08,.025);break;case"feint":c("scuff",.31,1.82),c("glove",.21,1.48,.015),c("sweep",.23,1.54,.11);break;case"glove":c("scuff",.25,1.43),c("glove",.26,1.21,.035);break;case"double":for(const u of[0,.085])c("glove",.38,.96,u);break;case"fish":c("scuff",.3,.74);for(let u=0;u<7;u++)c("crunch",.16,1.5+i(),u*.039);break;case"whip":c("crunch",.31,1.69),c("glove",.34,1.4,.017),c("sweep",.28,1.26,.043);break;case"wall":c("body",.57,.74),c("wood",.34,.58,.083);break;case"jars":case"smack":{const u=a==="smack";u&&c("glove",.46,.74);for(let f=0;f<5;f++)c("glass",.31,.7+i()*.42,f*(u?.017:.052));break}case"brace":for(const u of[0,.23])c("body",.36,.92,u),c("scuff",.28,.88,u);break;case"rush":c("body",.29,1.19),c("sweep",.41,.43);break;case"crash":c("body",.72,.66),c("crunch",.39,.72),c("wood",.37,.54,.09);break;case"step":c("scuff",.13,.96),c("body",.09,1.34,.034);break;case"lose":c("body",.49,.55),c("sweep",.27,.24);break;case"win":c("sweep",.23,.38),c("scuff",.24,.64,.22);break}}}const Ss="strelka.music",Pr=.32,am=12.76;function sm(e,t=()=>localStorage){let n=!0;try{n=t().getItem(Ss)!=="off"}catch{}let i=!1,r="waiting",o,a;e(n,r);function s(){if(!o)return;const c=o.context.currentTime;o.gain.cancelScheduledValues(c),o.gain.setTargetAtTime(n&&i?Pr:0,c,i?.018:.09)}async function l(c,u,f){try{const d=await fetch(u);if(!d.ok)throw Error("Нет записи");const h=await c.decodeAudioData(await d.arrayBuffer()),_=c.createBufferSource();_.buffer=h,_.loop=!0,o=c.createGain(),o.gain.value=0,_.connect(o).connect(f),_.start(c.currentTime,am),r="ready",s()}catch{r="unavailable",o=void 0}e(n,r)}return{play(c,u,f=c.destination){return i=!0,s(),a??=l(c,u,f),a},end(){i=!1,s()},toggle(){n=!n,s(),e(n,r);try{t().setItem(Ss,n?"on":"off")}catch{}},duck(c){if(!n||!i||!o||!["wind","brace","rush","jars","heavy","parry","crash","wrench","feint","double","fish"].includes(c))return;const u=o.context.currentTime;o.gain.cancelScheduledValues(u),o.gain.setTargetAtTime(Pr*.44,u,.009),o.gain.setTargetAtTime(Pr,u+.16,.12)}}}const cm=""+new URL("yard-Cb_djsNP.ogg",import.meta.url).href,lm=new URL("kaban-actions-CgkUA-o9.webp",import.meta.url).href,fm=new URL("kaban-down-DwI6p2EC.webp",import.meta.url).href,um=new URL("kaban-run-Dr_3RtqM.webp",import.meta.url).href,dm=new URL("red-contact-DPFcgo8n.webp",import.meta.url).href,pm=new URL("red-down-D9NmyKSE.webp",import.meta.url).href,hm=new URL("red-hit-CcP2MNy5.webp",import.meta.url).href,mm=new URL("red-run-D38W7HdB.webp",import.meta.url).href,gm=new URL("red-wind-Bz7IJB24.webp",import.meta.url).href,_m=new URL("zina-actions-Dq1wZLX6.webp",import.meta.url).href,vm=new URL("zina-run-B7kEQnnY.webp",import.meta.url).href,Mm=new URL("kaban-mid-actions-BL7gUI_Z.webp",import.meta.url).href,xm=new URL("kaban-mid-run-CpPdJTir.webp",import.meta.url).href,Sm=new URL("red-mid-actions-CLgLY7bf.webp",import.meta.url).href,Em=new URL("red-mid-run-BShp8Jp-.webp",import.meta.url).href,Tm=new URL("zina-mid-actions-BnElc53n.webp",import.meta.url).href,bm=new URL("zina-mid-run-DmXBEZTw.webp",import.meta.url).href,wm=new URL("coach-counter-C-XwPrMS.webp",import.meta.url).href,Rm=new URL("coach-finish--a6Tzhjj.webp",import.meta.url).href,Am=new URL("coach-keys-By1jmdU0.webp",import.meta.url).href,ym=new URL("coach-mid-BV3ChZm3.webp",import.meta.url).href,Cm=new URL("coach-run-e0VgjwNE.webp",import.meta.url).href,Lm=new URL("fish-finish-B25XCeRs.webp",import.meta.url).href,Pm=new URL("fish-keys-DVxmlbYw.webp",import.meta.url).href,Um=new URL("fish-run-wkVh01HR.webp",import.meta.url).href,Dm=new URL("welder-finish-DJwj8_59.webp",import.meta.url).href,Im=new URL("welder-keys-0kWd5MWS.webp",import.meta.url).href,Nm=new URL("welder-mid-DF7AvkT0.webp",import.meta.url).href,Om=new URL("welder-run-kJV_kgnn.webp",import.meta.url).href;function Fm(e){const t=new ie,n=new ie;return e.onBeforeCompile=i=>{i.uniforms.leftLight={value:t},i.uniforms.rightLight={value:n},i.fragmentShader=`uniform vec3 leftLight, rightLight;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 edgeStep=vec2(4.,2.)/vec2(textureSize(map,0));
      vec2 otherStep=vec2(-edgeStep.x,edgeStep.y);
      float rimLeft=1.-texture2D(map,vMapUv+otherStep).a;
      float rimRight=1.-texture2D(map,vMapUv+edgeStep).a;
      diffuseColor.rgb += rimLeft*leftLight + rimRight*rightLight;`)},(i,r,o,a)=>{const s=-3.89-i.x,l=-16.35-i.z,c=s*Math.cos(r)-l*Math.sin(r),u=(1-a)*lt(16/Math.max(1,Math.hypot(s,l)),.45,1.35),f=.5+.5*Math.sin(8*o),d=lt(c/5,-1,1),h=(.18+.36*f)*u,_=(.08+.22*(1-f))*u;t.set(.12,.46,1).multiplyScalar(h*(1-.45*d)),n.set(1,.17,.055).multiplyScalar(_*(1+.45*d))}}class xt{positions=[];uv=[];colors=[];indices=[];quad(t,n,i,r,o=0,a=0,s=1,l=1,c=[1,1,1],u=o,f=s){const d=this.positions.length/3;this.positions.push(...t,...n,...i,...r),this.uv.push(o,1-a,s,1-a,f,1-l,u,1-l);for(let h=0;h<4;h++)this.colors.push(...c);this.indices.push(d,d+1,d+2,d,d+2,d+3)}add(t,n,i={}){const r=new yn;r.setIndex(this.indices),r.setAttribute("position",new Jt(this.positions,3)),r.setAttribute("uv",new Jt(this.uv,2)),r.setAttribute("color",new Jt(this.colors,3));const o=new yt({map:n,vertexColors:!0,side:At,forceSinglePass:!0,...i}),a=new ct(r,o);return t.add(a),a}lit(t,n,i){const{material:r}=this.add(t,n);r.customProgramCacheKey=()=>i,r.onBeforeCompile=o=>{const a=`#include <common>
varying vec3 place;`;o.vertexShader=o.vertexShader.replace("#include <common>",a).replace("#include <begin_vertex>",`#include <begin_vertex>
place = position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",a).replace("#include <color_fragment>",`#include <color_fragment>
${i}`)}}}function km(e,t){const n=new nn,i=new fn(.5,.5,1,8),r=new fn(.5,.5,1,5,1,!0),o=new Map,a=new on,s=new ie(0,1,0);function l(h,_){a.updateMatrix(),o.has(h)||o.set(h,[]),o.get(h)?.push({matrix:a.matrix.clone(),color:new Ie(_)})}function c(h,_,g,m,p,x,v,M=0){a.position.set(h,_,g),a.scale.set(m,p,x),a.rotation.set(0,M,0),l(n,v)}function u(h,_,g,m){const p=new ie(..._).sub(new ie(...h));a.position.set(...h).addScaledVector(p,.5),a.scale.set(g,p.length(),g),a.quaternion.setFromUnitVectors(s,p.normalize()),l(g<.075&&a.scale.y>.1?r:i,m)}function f(h,_,g,m,p,x){u([h,g,_],[h,m,_],p,x)}function d(){const h=new Nt({uniforms:{grain:{value:t},...ic.clone(oe.fog)},fog:!0,vertexShader:`
        #include <fog_pars_vertex>
        varying float sheen;
        varying vec3 pos, n, tint;
        void main(){
          pos=(instanceMatrix*vec4(position,1.)).xyz;
          n=normalize(mat3(instanceMatrix)*normal);
          tint=instanceColor;
          sheen=1.-smoothstep(.15,.55,min(length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)));
          vec4 mvPosition=viewMatrix*vec4(pos,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        varying float sheen;
        varying vec3 pos, n, tint;
        uniform sampler2D grain;
        void main(){
          vec3 N=normalize(n);
          vec3 eye=normalize(cameraPosition-pos);
          vec2 uv=vec2(pos.x+pos.z*.78,pos.y+.41*pos.z);
          float grit=texture2D(grain,uv*.37).r;
          float rust=texture2D(grain,uv*.061).r;
          vec3 metal=mix(tint,vec3(.14,.043,.018),sheen*(1.-smoothstep(.146,.238,.47*grit+.53*rust)));
          vec3 L=normalize(vec3(-10.,9.,-14.)-pos);
          float exposure=.19+.69*max(dot(N,L),0.)+.17*N.y;
          float rim=pow(1.-abs(dot(N,eye)),4.);
          float spec=pow(max(dot(N,normalize(L+eye)),0.),36.);
          vec3 result=metal*exposure*(.13+3.12*grit)+vec3(.55,.73,1.)*(spec*(.014+.64*sheen)+rim*.085)*grit*3.;
          float porch=exp(-length((pos-vec3(13.18,3.,-9.32))*vec3(1.,.51,.73)));
          result+=vec3(.51,.21,.057)*porch*(.19+grit*3.);
          float warm=exp(-length((pos-vec3(16.32,3.32,0.))*vec3(.69,1.,.57)));
          result+=vec3(.41,.19,.076)*warm*(.42+grit*3.);
          result*=.78+rust*.85;
          result*=.36+.64*smoothstep(0.,.71,pos.y);
          gl_FragColor=vec4(result,1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});for(const[_,g]of o){const m=new Ot(_,h,g.length);g.forEach(({matrix:p,color:x},v)=>{m.setMatrixAt(v,p),m.setColorAt(v,x)}),e.add(m)}}return{box:c,tube:u,post:f,finish:d}}const Wn=[[-9.4,8.66,-15.65],[9.6,9.2,12.27],[-12.6,7.8,11.8]],Zt=.54,Bm=-3.89,Gm=-16.35;function gt(e,t,n){return[Bm+e*Math.cos(Zt)+n*Math.sin(Zt),t,Gm+n*Math.cos(Zt)-e*Math.sin(Zt)]}const kc=[gt(-.47,1.68,.209),gt(.47,1.68,.209)],Bc=[gt(-.675,.673,2.25),gt(.675,.673,2.25)],Gc=[13.98,3.69,-9.32],Hc=[[9.08,4.17,-19.34],[-14.45,3.91,-3.76]];function Hm(){const e=[],t=[],n=[],i=[];function r(a,s,l,c,u=0,f=s){const d=new Ie(l),h=e.length/3;for(const[_,g]of[[-1,1],[1,1],[1,-1],[-1,-1]])e.push(...a),t.push(_*s/2,g*f/2,u),n.push(d.r,d.g,d.b,c);i.push(h,h+2,h+1,h,h+3,h+2)}function o(a,s){const l=new yn;l.setIndex(i),l.setAttribute("position",new Jt(e,3)),l.setAttribute("offset",new Jt(t,3)),l.setAttribute("power",new Jt(n,4));const c={value:.5},u=new ct(l,new Nt({uniforms:{halo:{value:s},pulse:c},transparent:!0,blending:An,depthWrite:!1,vertexShader:`
        uniform float pulse;
        attribute vec3 offset;
        attribute vec4 power;
        varying vec4 light;
        varying vec2 coord;
        void main(){
          vec4 center=modelViewMatrix*vec4(position,1.);
          center.xy+=offset.xy;
          coord=sign(offset.xy)*.5+.5;
          light=vec4(power.rgb,power.a+pulse*offset.z);
          gl_Position=projectionMatrix*center;
        }`,fragmentShader:`
        uniform sampler2D halo;
        varying vec4 light;
        varying vec2 coord;
        void main(){
          gl_FragColor=vec4(light.rgb,light.a*texture2D(halo,coord).a);
          #include <colorspace_fragment>
        }`}));return u.frustumCulled=!1,u.renderOrder=-6,a.add(u),f=>(c.value=.5+.5*Math.sin(f*8),c.value)}return{glow:r,add:o}}function zm(e,{box:t,post:n,tube:i},r){const o=new xt,a=[[.24,.836,2.065,635,1143,1193],[.38,.91,2.21,564,1102,1232],[.81,.875,2.14,371,978,1213],[.94,.794,1.16,274,935,914],[1.435,.63,.625,54,803,776],[1.478,.555,.38,26,786,707]];for(let s=1;s<a.length;s++){const[l,c,u,f,d,h]=a[s-1],[_,g,m,p,x,v]=a[s],M=A=>gt(A*g,_,m),b=A=>gt(A*c,l,u),R=[43,25,38,235,332,396];o.quad(M(-1),M(1),b(1),b(-1),(627-g*464)/1254,p/1254,(627+g*464)/1254,f/1254,[1,1,1],(627-c*464)/1254,(627+c*464)/1254);for(const A of[-1,1]){const P=S=>gt(A*a[S][1],a[S][0],[-2.08,-2.16,-2.1,-1.34,-.99,-.75][S]);o.quad(P(s),M(A),b(A),P(s-1),R[s]/1254,x/1254,v/1254,d/1254,[.6,.68,.92],R[s-1]/1254,h/1254)}}t(...gt(0,.35,0),1.63,.32,4.07,1382179,Zt),t(...gt(0,1.465,-.19),1.14,.043,1.16,8753061,Zt);for(const s of[-1,1]){for(const u of[-1.17,1.45]){const f=s*.81;i(gt(f-.117,.32,u),gt(f+.117,.32,u),.642,1184794);const d=u>0?1052:305;for(let h=0;h<12;h++){const _=h*Math.PI/12,g=(h+1)*Math.PI/12,m=(v,M)=>gt(s*.932,.32+.294*Math.cos(v),u+M*.294*Math.sin(v)),p=(v,M)=>(d+M*94*Math.sin(v))/1254,x=v=>(1152-94*Math.cos(v))/1254;o.quad(m(_,-1),m(_,1),m(g,1),m(g,-1),p(_,-1),x(_),p(_,1),x(g),[.48,.55,.72],p(g,-1),p(g,1))}}const[l,,c]=gt(s*.83,0,1.07);n(l,c,.87,1.02,.049,10067889),t(...gt(s*.943,1.03,1.07),.18,.109,.13,5002340,Zt),t(...gt(s*.44,1.528,.04),.11,.12,.17,1975088,Zt),t(...gt(s*.388,1.641,.04),.679,.144,.21,s===-1?2320621:16394551,Zt)}o.add(e,r),t(...gt(0,1.56,.04),1.47,.05,.22,1514278,Zt)}function Vm(e,t,n,i,r=Do()){const{box:o,post:a,tube:s}=t,{glow:l,add:c}=Hm(),u=new xt;for(const[d,h,_]of Hc){const g=Math.sign(d);a(d+g*1.35,_,0,h,.121,4080190),s([d+g*1.35,h-.64,_],[d,h+.12,_],.081,6771272),o(d,h+.11,_,.61,.19,.34,4146252),u.quad([d-.21,h+.04,_-g*.16],[d+.21,h+.04,_-g*.16],[d+.21,h-.1,_+g*.16],[d-.21,h-.1,_+g*.16]),l([d,h-.12,_],2.08,16763768,1.37),l([d,h-.41,_],9.2,16744755,.49)}const f=new lc(8830463,4120,29,.24,.69);f.position.set(...Wn[1]),f.target.position.set(-1.3,.71,-2.7),f.map=i,e.add(f,f.target);for(const[d,h,_]of Wn){const g=Math.atan2(-d,-_),m=(p,x,v)=>[d+Math.cos(g)*p+Math.sin(g)*v,x,_-Math.sin(g)*p+Math.cos(g)*v];for(const p of[-1,1]){const[x,,v]=m(.21*p,0,0);a(x,v,0,h,.099,4475991);for(let M=0;M<10;M++)s(m(p*.203,M*.77,0),m(-p*.203,(M+1)*.77,0),.032,6512483)}o(d,.34,_,.87,.68,.85,5590864,g),o(d,h-.63,_,1.97,.087,.6,2633274,g);for(const p of[-.61,0,.61])for(const x of[h-.28,h+.28])o(...m(p,x,.07),.55,.47,.316,2238772,g),u.quad(m(p-.238,x+.201,.298),m(p+.238,x+.201,.298),m(p+.238,x-.2,.24),m(p-.238,x-.2,.24));l(m(0,h,.75),17.5,10009343,.64),l(m(0,h,.64),4.25,12836607,.88),l(m(0,h+.24,.6),9,11915263,.34,0,.43)}for(const d of[16.32,22])u.quad([d-.1,3.32,-.5],[d+.1,3.32,-.5],[d+.1,3.32,.58],[d-.1,3.32,.58]),l([d,3.21,.04],4.9,d===22?7780558:16756057,.64);u.add(e,r,{color:16121087}),l(Gc,4.65,16750135,.81);for(const[d,h]of[[5.3,-17],[8.6,-11],[5.3,-4.55],[5,4.6]])l([14.51,d,h],5.32,16746809,.205);zm(e,t,n),l([-7.8,6.6,-14],12.2,9878783,.31),l([-6.1,1.24,-13.6],13.6,8560638,.27,0,5),l([12.7,2.51,-9.32],8.3,16747842,.21);for(const d of Bc)l(d,2.25,16756817,.94);for(const[d,h]of kc.entries())l(h,6.35,d?16717612:1473279,d?1.26:.32,d?-.94:.94),l(h,1.92,d?16743526:6606591,d?1.97:.62,d?-1.35:1.35);return c(e,r)}const Es=.015,_i=.018;function Wm([e,t,n]){if(![e,t,n].every(Number.isFinite)||t<=_i)throw Error("Прожектор ниже опоры");const i=1/(t-_i);return new Kt().set(1,-e*i,0,e*i*_i,0,-Es*i,0,Es*t*i,0,-n*i,1,n*i*_i,0,-i,0,t*i)}function Xm(e,t){const n=Wm(Wn[0]),i=new Nt({uniforms:{mask:{value:t.material.map},strength:{value:0}},transparent:!0,depthWrite:!1,side:At,vertexShader:`
      varying vec2 coord;
      varying vec3 groundPos;
      void main(){
        coord=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        groundPos=p.xzw;
        gl_Position=cameraPosition.y>0.?projectionMatrix*viewMatrix*p:vec4(0.,0.,2.,1.);
      }
    `,fragmentShader:`
      uniform sampler2D mask;
      uniform float strength;
      varying vec2 coord;
      varying vec3 groundPos;
      void main(){
        float height=max(0.,1.-groundPos.z);
        vec2 p=abs(groundPos.xy/groundPos.z);
        float edge=1.-smoothstep(10.,11.3,max(p.x+.85,p.y));
        float a=texture2D(mask,coord,1.+height*12.).a;
        gl_FragColor=vec4(.0004,.0008,.003,a*strength*edge*exp(-4.5*height));
        #include <colorspace_fragment>
      }
    `});i.forceSinglePass=!0;const r=new ct(t.geometry,i);return r.renderOrder=-2,r.frustumCulled=r.matrixAutoUpdate=!1,e.add(r),(o=0)=>{r.visible=t.visible&&o<.92,r.visible&&(t.updateMatrix(),r.matrix.multiplyMatrices(n,t.matrix),r.matrixWorldNeedsUpdate=!0,r.geometry=t.geometry,i.uniforms.mask.value=t.material.map,i.uniforms.strength.value=.68*(1-o))}}function zc(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},a={},s=e[0].morphTargetsRelative,l=new yn;let c=0;for(let u=0;u<e.length;++u){const f=e[u];let d=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(f.morphAttributes[h])}if(t){let h;if(n)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(n){let u=0;const f=[];for(let d=0;d<e.length;++d){const h=e[d].index;for(let _=0;_<h.count;++_)f.push(h.getX(_)+u);u+=e[d].attributes.position.count}l.setIndex(f)}for(const u in o){const f=Ts(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let g=0;g<a[u].length;++g)h.push(a[u][g][d]);const _=Ts(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Ts(e){let t,n,i,r=-1,o=0;for(let c=0;c<e.length;++c){const u=e[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}const a=new t(o),s=new pn(a,n,i);let l=0;for(let c=0;c<e.length;++c){const u=e[c];if(u.isInterleavedBufferAttribute){const f=l/n;for(let d=0,h=u.count;d<h;d++)for(let _=0;_<n;_++){const g=u.getComponent(d,_);s.setComponent(d+f,_,g)}}else a.set(u.array,l);l+=u.count*n}return r!==void 0&&(s.gpuType=r),s}function bs(e,t){if(t===kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===io||t===fc){let n=e.getIndex();if(n===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=n.count-2,r=[];if(t===io)for(let a=1;a<=i;a++)r.push(n.getX(0)),r.push(n.getX(a)),r.push(n.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(n.getX(a)),r.push(n.getX(a+1)),r.push(n.getX(a+2))):(r.push(n.getX(a+2)),r.push(n.getX(a+1)),r.push(n.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}const Km=1.99/1180,qm={stance:[1254,1254,574,1232],wind:[1254,1254,532,1239],contact:[1254,1254,616,1202],follow:[1254,1254,634,1195],hit:[1254,1254,620,725],down:[1536,1024,805,540]};function Vc({rect:e,anchor:t,height:n},i,r){const[o,a,s,l]=e,[c,u]=t;if(e.length!==4||t.length!==2||![...e,i,r].every(Number.isInteger)||![c,u,n].every(Number.isFinite)||n<=0||o<0||a<0||s<=0||l<=0||o+s>i||a+l>r||c<0||u<0||c>s||u>l)throw Error("Кадр или его опора за границами листа");const f=n/l,d=new tn(s*f,n).translate((s/2-c)*f,(u-l/2)*f,0),h=d.attributes.uv;for(let _=0;_<h.count;_++)h.setXY(_,(o+h.getX(_)*s)/i,1-(a+(1-h.getY(_))*l)/r);return d}function ws(e){const[t,n,i,r]=qm[e],o=Vc({rect:[0,0,t,n],anchor:[i,r],height:n*Km},t,n);return e==="down"?o.scale(1,1/Math.sin(65*Math.PI/180),1):o}const Io=13351101,No=.024;function ii({death:e}){return e==="behead"||e==="split"||e==="crush"?e:void 0}function Ym(e){return!!e&&!(e.phase==="down"&&ii(e))}const $m={fall:{duration:.46,rise:.67},launch:{duration:.72,rise:4.35},kneel:{duration:.2,rise:0}};function jm(e){const t=Hn-e.timer,{death:n}=e,i=n==="kneel",{duration:r,rise:o}=n==="launch"||n==="fall"||i?$m[n]:e.launched?{duration:.64,rise:1.83}:{duration:.43,rise:.15},a=lt((t-(i?.36:0))/r,0,1),s=a>=(i?1:.84),l=No+(i?0:(1-a)*(.85+(o+.85)*a)),c=a*a*(3-2*a),u=i?0:.15*Math.max(0,1-a*4);return{grounded:s,planted:i&&!s,turn:c,y:l,x:e.x+u*Math.cos(e.angle),z:e.z+u*Math.sin(e.angle),pitch:-Math.PI*.5*c,roll:s||i?0:-.12+c*.625}}function Oo(e){return Po(e)||e.kind==="blood"&&(e.death==="launch"||!!ii(e))}function Zm(e){let t=0;for(const n of e)!Oo(n)||n.age>=.24||(t+=Math.sin(n.age*32)*(1-n.age/.24)**2);return lt(t,-.5,1)}function Qm(){const e=new vi(1,9,14),t=e.getAttribute("position");for(let n=0;n<t.count;n++){const i=t.getY(n),r=(.72+i*.38)*(1+.19*Math.sin(12*i)+.15*Math.cos(7*i));t.setXYZ(n,t.getX(n)*r+.23*Math.sin(i*6),i,t.getZ(n)*r)}return e.computeVertexNormals(),e}function di(e,t,n,i){const r=new Ot(t,n,i);return r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(dc),e.add(r),r}function Jm(){const e=new Bf(.033,.146,6,12),t=e.getAttribute("position");for(let n=0;n<t.count;n++){const i=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+.07*Math.sin(r*320+i*160)*Math.cos(o*95);t.setXYZ(n,i*a+r*r*2.7,r,o*a)}return e.computeVertexNormals(),e}function eg(){const e=new fn(.065,.065,.014,20).rotateX(Math.PI/2),t=new nn(.092,.065,.016).translate(0,.094,0),n=new nn(.025,.065,.018).translate(0,.094,0),i=new ro;for(let a=0;a<10;a++){const s=a*Math.PI/5,l=a%2?.022:.053;a===0?i.moveTo(0,l):i.lineTo(Math.sin(s)*l,Math.cos(s)*l)}const r=new oo(i,{depth:.019,bevelEnabled:!1}).translate(0,0,-.0095);function o(a,s){const l=new Ie(s),c=a.index?a.toNonIndexed():a,u=new Jt(new Float32Array(c.attributes.position.count*3),3);for(let f=0;f<u.count;f++)u.setXYZ(f,l.r,l.g,l.b);return c.setAttribute("color",u)}return zc([o(e,16757794),o(t,12980499),o(n,16763956),o(r,11600390)])}function tg(e,t){const n=di(e,Qm(),new mt({color:13371157,specular:16762810,shininess:21,emissive:3276804}),112),i=di(e,new uc(.026,.007,6,10),new mt({color:16759852,specular:16776416,shininess:17,emissive:6958081}),96),r=di(e,new tn,new yt({map:t,transparent:!0,depthWrite:!1,opacity:.87,alphaTest:.08}),160);r.renderOrder=-4;const o=di(e,Jm(),new mt({color:10270504,specular:16383941,shininess:30}),48),a=di(e,eg(),new mt({vertexColors:!0,specular:16770721,shininess:15}),48),s=new on,l=new ie,c=new ie(0,1,0),u=new WeakSet;let f,d=0;function h(_){_.count!==_.instanceMatrix.count&&(s.updateMatrix(),_.setMatrixAt(_.count++,s.matrix))}return _=>{f!==_&&(f=_,d=r.count=0),n.count=i.count=o.count=a.count=0;for(const g of _.bursts){if(g.kind!=="teeth"&&g.kind!=="blood")continue;const m=Oo(g),p=ii(g),x=Math.sin(g.angle),v=Math.cos(g.angle),M=g.age,b=Je(g.x*913+g.z*317+g.angle*121|0);if(M>=.32&&!u.has(g)){u.add(g);for(let A=0;A<(m?7:2);A++){const P=(b()-.75)*(m?4.3:1.8),S=b()*1.6-.75;s.position.set(g.x+v*P+x*S,.009,g.z+x*P-v*S),s.rotation.set(-Math.PI/2,-g.angle-Math.atan2(S,P),0,"YXZ");const T=(m?.88:.43)*(.5+b());s.scale.set(T*1.8,T*.63,1),s.updateMatrix(),r.setMatrixAt(d,s.matrix),d=(d+1)%r.instanceMatrix.count,r.count=Math.min(r.count+1,r.instanceMatrix.count),r.instanceMatrix.needsUpdate=!0}}if(M>=.85)continue;if(M<.32){const A=M+.025,P=m?1:.42,S=Math.min(A,.088)*(1-M/.32);for(let T=0;T<(p==="crush"?22:m?14:5);T++){const N=(T%(p&&p!=="behead"?2:5)===0?1:-1)*(2.1+b()*6.8)*P,F=p==="split"?N*.34+b()-.5:p==="behead"?1.8+b()*3:(b()-.36)*7*P,O=(b()*2.2-.76)*P,H=v*N-x*O,B=x*N+v*O,X=A-S/2;s.position.set(g.x+X*H-x*.105,(p==="split"?1:g.y)+X*F-6*X*X,g.z+X*B+v*.105),l.set(H,F-12*X,B);const G=P*(.007+.026*b()**2)*(1-M/.32);s.scale.set(G,l.length()*S/2,G),s.quaternion.setFromUnitVectors(c,l.normalize()),h(n)}}if(!m||g.role>2)continue;const R=M+.025;if(g.role!==0){const A=g.role===1?o:a;for(let P=0;P<7;P++){const S=(P-3.4)*1.6,T=Math.cos(P*13.9)*1.45,C=g.y-.42+R*(1.9+Math.sin(7.7*P)*2.1-7.9*R);C<.08||(s.position.set(g.x+R*(S*v-x*T),C,g.z+R*(S*x+v*T)),s.rotation.set(P+R*7,-g.angle+R*5,R*S*4+P,"YXZ"),s.scale.setScalar(1),h(A))}continue}for(let A=0;A<16;A++){const P=A/15,S=.2-A*.055-R*(2.7+1.5*P),T=g.y-.32+(.092+R*.24)*Math.sin(5.3*P+11*R)+R*(3.4*P-6.7*R);T<.04||(s.position.set(g.x+S*v-.14*x,T,g.z+S*x+.14*v),s.rotation.set(A%2*1.07+R*3,-g.angle,Math.cos(5.3*P+11*R)*-.5,"YXZ"),s.scale.set(1.48,.84,1),h(i))}}for(const g of[n,i,o,a])g.count&&(g.instanceMatrix.needsUpdate=!0)}}function ng(e){let n=e.quality,i=0,r=0,o=0,a=0,s=0,l=0,c=8;return(u,f,d)=>{const h=d-o;if(u!==i||f!==r||n!==e.quality||!u||!f||!(h>0&&h<1e3))a=s=l=0;else if(n==="auto"&&(a+=Math.min(h,80),s++,a>=480)){const b=a/s;l=b<18?l+1:0,b>22&&(c=Math.max(0,c-1)),l===4&&(c=Math.min(8,c+1),l=0),a=s=0}o=d,i=u,r=f,n=e.quality;const g=n==="auto"?c/8:n==="low"?0:1,m=Math.max(1,u*f),p=lt(m*.625**2,480*270,960*540),x=Math.min(1,Math.sqrt(1920*1080/m)),v=Math.min(1,Math.sqrt(p/m)),M=n==="high"?1:v+(x-v)*g;return{width:Math.max(1,Math.round(u*M)),height:Math.max(1,Math.round(f*M)),reflection:.5+.5*g}}}function ig(e,t,n,i){const r=t.player,o=n?t.damage*.12+Math.max(0,t.freeze)*.23:0,a=n?Zm(t.bursts):0,s=64+4.8*a;(e.fov!==s||e.aspect!==i)&&(e.aspect=i,e.fov=s,e.updateProjectionMatrix());const l=n?Math.sin(t.slip/.32*Math.PI):0,c=n?Math.sin(r.walk*2)*.018:0;e.position.set(r.x,1.49+c-.283*l,r.z),e.rotation.set(r.pitch+o+a*.047,-r.yaw,-.043*a-o*.4-t.side*.135*l,"YXZ")}const rg=new URL("stance-BBoY93hJ.webp",import.meta.url).href,og=new URL("swing-Cwej2iXe.webp",import.meta.url).href,ag={idle:{file:"welder-keys.png",rect:[92,3,461,615],anchor:[222,610],height:1.77876},prep:{file:"welder-keys.png",rect:[688,25,487,593],anchor:[229,588],height:1.75143},wind:{file:"welder-keys.png",rect:[58,627,552,626],anchor:[257,618],height:1.85873},contact:{file:"welder-keys.png",rect:[645,672,596,579],anchor:[294,539],height:1.69218},run0:{file:"welder-run.png",rect:[69,0,494,616],anchor:[227,609],height:1.76338},run1:{file:"welder-run.png",rect:[695,1,511,603],anchor:[244,601],height:1.72617},run2:{file:"welder-run.png",rect:[67,631,501,616],anchor:[252,612],height:1.74548},run3:{file:"welder-run.png",rect:[691,631,496,595],anchor:[235,593],height:1.70327},drive:{file:"welder-finish.png",rect:[67,7,385,501],anchor:[172,485],height:1.78375},recover:{file:"welder-finish.png",rect:[543,6,436,498],anchor:[214,486],height:1.77307},kneel:{file:"welder-finish.png",rect:[1068,70,439,432],anchor:[178,417],height:1.53809},hit:{file:"welder-finish.png",rect:[18,518,462,488],anchor:[237,283],height:1.76505},tumble:{file:"welder-finish.png",rect:[504,526,487,449],anchor:[220,257],height:1.62399},down:{file:"welder-finish.png",rect:[1008,612,519,371],anchor:[276,167],height:1.34187},mid0:{file:"welder-mid.png",rect:[55,0,517,610],anchor:[221,602],height:1.74621},mid1:{file:"welder-mid.png",rect:[691,0,525,616],anchor:[258,614],height:1.76338},mid2:{file:"welder-mid.png",rect:[56,631,507,573],anchor:[263,566],height:1.66592},mid3:{file:"welder-mid.png",rect:[684,629,505,614],anchor:[246,612],height:1.75766}},sg={idle:{file:"coach-keys.png",rect:[79,7,469,599],anchor:[236,591],height:1.84735},prep:{file:"coach-keys.png",rect:[641,15,478,596],anchor:[294,582],height:1.80813},wind:{file:"coach-keys.png",rect:[38,636,510,613],anchor:[250,600],height:1.88014},contact:{file:"coach-keys.png",rect:[722,636,490,615],anchor:[179,600],height:1.86577},drive:{file:"coach-finish.png",rect:[60,8,387,485],anchor:[195,473],height:1.81171},recover:{file:"coach-finish.png",rect:[608,9,300,490],anchor:[136,480],height:1.81551},kneel:{file:"coach-finish.png",rect:[1101,94,368,393],anchor:[211,378],height:1.45611},hit:{file:"coach-finish.png",rect:[14,515,470,493],anchor:[216,233],height:1.85681},tumble:{file:"coach-finish.png",rect:[504,543,492,387],anchor:[163,214],height:1.45758},down:{file:"coach-finish.png",rect:[1016,592,508,361],anchor:[222,169],height:1.35965},run0:{file:"coach-run.png",rect:[75,8,434,613],anchor:[239,608],height:1.84965},run1:{file:"coach-run.png",rect:[681,7,460,602],anchor:[258,600],height:1.82633},run2:{file:"coach-run.png",rect:[69,637,450,614],anchor:[252,606],height:1.85267},run3:{file:"coach-run.png",rect:[700,637,451,596],anchor:[244,594],height:1.79835},mid0:{file:"coach-mid.png",rect:[82,7,449,577],anchor:[197,572],height:1.75049},mid1:{file:"coach-mid.png",rect:[678,7,471,609],anchor:[254,607],height:1.84757},mid2:{file:"coach-mid.png",rect:[71,637,461,598],anchor:[225,596],height:1.80439},mid3:{file:"coach-mid.png",rect:[696,637,454,603],anchor:[239,601],height:1.82936},altPrep:{file:"coach-counter.png",rect:[84,0,484,614],anchor:[230,600],height:1.86273},altWind:{file:"coach-counter.png",rect:[688,65,421,543],anchor:[217,528],height:1.65634},altDrive:{file:"coach-counter.png",rect:[87,623,416,628],anchor:[192,617],height:1.91562},altContact:{file:"coach-counter.png",rect:[717,608,395,643],anchor:[191,632],height:1.95071}},cg={idle:{file:"fish-keys.png",rect:[37,23,527,596],anchor:[311,586],height:1.76966},prep:{file:"fish-keys.png",rect:[669,23,538,598],anchor:[216,584],height:1.7662},wind:{file:"fish-keys.png",rect:[9,663,613,580],anchor:[303,568],height:1.74067},contact:{file:"fish-keys.png",rect:[664,649,579,594],anchor:[269,587],height:1.75439},run0:{file:"fish-run.png",rect:[44,6,520,609],anchor:[273,601],height:1.74334},run1:{file:"fish-run.png",rect:[638,6,559,600],anchor:[297,598],height:1.71758},run2:{file:"fish-run.png",rect:[36,633,557,615],anchor:[276,608],height:1.7696},run3:{file:"fish-run.png",rect:[647,633,565,598],anchor:[286,596],height:1.71186},drive:{file:"fish-finish.png",rect:[8,16,533,488],anchor:[315,476],height:1.73747},recover:{file:"fish-finish.png",rect:[604,16,360,491],anchor:[114,478],height:1.76191},kneel:{file:"fish-finish.png",rect:[1038,69,479,441],anchor:[239,416],height:1.57013},hit:{file:"fish-finish.png",rect:[12,532,505,467],anchor:[232,249],height:1.71633},tumble:{file:"fish-finish.png",rect:[517,521,473,479],anchor:[229,260],height:1.73249},down:{file:"fish-finish.png",rect:[994,606,528,354],anchor:[323,175],height:1.28038}},Ur={welder:ag,coach:sg,fish:cg},lg={run0:{file:"red-run.png",rect:[94,6,489,618],anchor:[181,610],height:1.7759},run1:{file:"red-run.png",rect:[724,2,495,620],anchor:[187,617],height:1.7816},run2:{file:"red-run.png",rect:[94,629,491,623],anchor:[223,613],height:1.7902},run3:{file:"red-run.png",rect:[723,622,508,631],anchor:[216,625],height:1.8132},wind:{file:"red-wind.png",rect:[128,4,921,1247],anchor:[406,1235],height:2.0113},contact:{file:"red-contact.png",rect:[213,76,831,1137],anchor:[425,1126],height:1.8048},hit:{file:"red-hit.png",rect:[102,13,1074,1220],anchor:[518,712],height:1.8827},down:{file:"red-down.png",rect:[102,30,1376,974],anchor:[703,510],height:1.5077}},fg={run0:{file:"zina-run.png",rect:[145,66,354,520],anchor:[142,509],height:1.7808},run1:{file:"zina-run.png",rect:[703,66,482,529],anchor:[167,524],height:1.8116},run2:{file:"zina-run.png",rect:[131,663,459,509],anchor:[179,499],height:1.7432},run3:{file:"zina-run.png",rect:[698,661,479,518],anchor:[175,513],height:1.774},wind:{file:"zina-actions.png",rect:[109,78,450,526],anchor:[191,515],height:1.8076},contact:{file:"zina-actions.png",rect:[671,105,479,499],anchor:[228,488],height:1.7089},hit:{file:"zina-actions.png",rect:[87,688,440,485],anchor:[293,202],height:1.6724},down:{file:"zina-actions.png",rect:[648,809,536,300],anchor:[254,122],height:1.0309}},ug={run0:{file:"kaban-run.png",rect:[78,0,470,622],anchor:[221,617],height:2.0393},run1:{file:"kaban-run.png",rect:[679,0,507,624],anchor:[265,621],height:2.0459},run2:{file:"kaban-run.png",rect:[77,626,476,627],anchor:[224,620],height:2.0557},run3:{file:"kaban-run.png",rect:[688,624,504,629],anchor:[227,624],height:2.0623},wind:{file:"kaban-actions.png",rect:[69,83,523,520],anchor:[259,509],height:2.0392},contact:{file:"kaban-actions.png",rect:[648,84,557,520],anchor:[286,508],height:1.8505},hit:{file:"kaban-actions.png",rect:[62,684,495,511],anchor:[305,314],height:2.0278},down:{file:"kaban-down.png",rect:[19,4,1514,1019],anchor:[847,596],height:1.8905}},Dr={red:lg,zina:fg,kaban:ug},dg={mid0:{file:"red-mid-run.png",rect:[91,9,478,605],anchor:[185,594],height:1.7536},mid1:{file:"red-mid-run.png",rect:[728,0,478,617],anchor:[193,612],height:1.7884},mid2:{file:"red-mid-run.png",rect:[98,633,477,616],anchor:[200,603],height:1.7855},mid3:{file:"red-mid-run.png",rect:[721,627,486,625],anchor:[167,620],height:1.8116},prep:{file:"red-mid-actions.png",rect:[78,27,393,490],anchor:[158,475],height:1.8352},drive:{file:"red-mid-actions.png",rect:[676,28,411,497],anchor:[147,484],height:1.8614},recover:{file:"red-mid-actions.png",rect:[34,554,433,518],anchor:[236,505],height:1.9401},kneel:{file:"red-mid-actions.png",rect:[660,575,394,462],anchor:[206,444],height:1.7303},tumble:{file:"red-mid-actions.png",rect:[23,1094,615,508],anchor:[300,269],height:1.5164}},pg={mid0:{file:"zina-mid-run.png",rect:[106,86,458,518],anchor:[180,506],height:1.774},mid1:{file:"zina-mid-run.png",rect:[687,55,485,554],anchor:[174,549],height:1.8973},mid2:{file:"zina-mid-run.png",rect:[112,671,485,533],anchor:[182,523],height:1.8253},mid3:{file:"zina-mid-run.png",rect:[701,640,487,564],anchor:[151,559],height:1.9315},prep:{file:"zina-mid-actions.png",rect:[42,65,412,429],anchor:[211,416],height:1.583},drive:{file:"zina-mid-actions.png",rect:[553,41,404,459],anchor:[182,445],height:1.6937},recover:{file:"zina-mid-actions.png",rect:[22,571,475,423],anchor:[182,408],height:1.5609},kneel:{file:"zina-mid-actions.png",rect:[597,576,383,406],anchor:[123,388],height:1.4982},tumble:{file:"zina-mid-actions.png",rect:[19,1074,462,354],anchor:[223,217],height:1.3063},idle:{file:"zina-mid-actions.png",rect:[617,1033,329,492],anchor:[135,478],height:1.8155}},hg={mid0:{file:"kaban-mid-run.png",rect:[79,20,488,604],anchor:[236,592],height:1.9739},mid1:{file:"kaban-mid-run.png",rect:[678,0,497,627],anchor:[249,625],height:2.049},mid2:{file:"kaban-mid-run.png",rect:[62,641,497,609],anchor:[248,598],height:1.9902},mid3:{file:"kaban-mid-run.png",rect:[699,627,493,627],anchor:[230,622],height:2.049},prep:{file:"kaban-mid-actions.png",rect:[53,44,400,454],anchor:[196,441],height:1.8607},drive:{file:"kaban-mid-actions.png",rect:[561,41,440,464],anchor:[205,449],height:1.9016},recover:{file:"kaban-mid-actions.png",rect:[20,554,492,449],anchor:[231,436],height:1.8402},kneel:{file:"kaban-mid-actions.png",rect:[591,576,383,421],anchor:[152,404],height:1.7254},tumble:{file:"kaban-mid-actions.png",rect:[25,1071,456,389],anchor:[233,283],height:1.5943},idle:{file:"kaban-mid-actions.png",rect:[574,1033,388,492],anchor:[198,480],height:2.0164}},Ir={red:dg,zina:pg,kaban:hg},Wt=[{...Dr.red,...Ir.red},{...Dr.zina,...Ir.zina},{...Dr.kaban,...Ir.kaban},Ur.welder,Ur.coach,Ur.fish],Rs=["run0","mid0","run1","mid1","run2","mid2","run3","mid3"];function mg(e,t=!1){if(e.phase==="down")return t?"down":e.death==="kneel"?"kneel":Hn-e.timer<(e.launched?.21:.15)?"hit":"tumble";if(e.phase==="stun"&&e.finishable)return"kneel";if(e.moving&&(e.phase==="approach"||e.phase==="wind"&&e.rush>0)){const i=Math.floor(e.walk*4/Math.PI)%Rs.length;return Rs["mid0"in Wt[e.role]?i:i-i%2]}const n=e.role===4&&e.second;if(e.phase==="wind"){if(e.rush>0)return"contact";const i=e.rush<0?-e.rush:e.timer,r=n?.31:e.warning;return i>r*.73?n?"altPrep":"prep":i<=Math.min(.14,r*.26)?n?"altDrive":"drive":n?"altWind":"wind"}return e.phase==="contact"?n?"altContact":"contact":e.phase==="follow"?!e.role&&e.timer>.4?"follow":"recover":e.role?"idle":"stance"}const zt={width:3.6,height:2.8,density:240};function gg({anchor:[e,t],rect:[,,n,i],height:r},o){const a=r/i,s=zt.width/2-e*a,l=zt.height/2-t*a;if(!Wt[o]||s<0||l<0||s+n*a>zt.width||l+r>zt.height)throw Error("Тело выходит за границы своего ряда");return[s,l+o*zt.height,n*a,r].map(c=>c*zt.density)}const _g={idle:{canvas:[1254,1254],basis:"ground",feet:[[186,613],[441,611]],hands:[[170,408],[503,405]],propTip:[369,348],contact:null,support:"both",pixelsPerMeter:345.7457},prep:{canvas:[1254,1254],basis:"ground",feet:[[747,613],[1087,602]],hands:[[810,405],[940,215]],propTip:[1003,378],contact:null,support:"both",pixelsPerMeter:338.58},wind:{canvas:[1254,1254],basis:"ground",feet:[[111,1236],[520,1245]],hands:[[143,772],[527,924]],propTip:[269,654],contact:null,support:"both",pixelsPerMeter:336.7886},contact:{canvas:[1254,1254],basis:"ground",feet:[[709,1211],[1168,1191]],hands:[[915,1e3],[980,966]],propTip:[912,1227],contact:[912,1227],support:"right",pixelsPerMeter:342.1629},run0:{canvas:[1254,1254],basis:"ground",feet:[[244,609],[367,511]],hands:[[170,340],[521,271]],propTip:[312,256],contact:null,support:"right",pixelsPerMeter:349.3286},run1:{canvas:[1254,1254],basis:"ground",feet:[[838,552],[1026,537]],hands:[[806,324],[1159,256]],propTip:[928,253],contact:null,support:"air",pixelsPerMeter:349.3286},run2:{canvas:[1254,1254],basis:"ground",feet:[[247,1125],[394,1243]],hands:[[163,962],[525,908]],propTip:[303,878],contact:null,support:"left",pixelsPerMeter:352.9114},run3:{canvas:[1254,1254],basis:"ground",feet:[[853,1197],[996,1164]],hands:[[774,935],[1084,908]],propTip:[917,880],contact:null,support:"air",pixelsPerMeter:349.3286},drive:{canvas:[1536,1024],basis:"ground",feet:[[147,492],[338,492]],hands:[[154,169],[338,261]],propTip:[314,314],contact:null,support:"right",pixelsPerMeter:280.8686},recover:{canvas:[1536,1024],basis:"ground",feet:[[601,492],[900,492]],hands:[[715,325],[919,338]],propTip:[895,386],contact:null,support:"both",pixelsPerMeter:280.8686},kneel:{canvas:[1536,1024],basis:"ground",feet:[[1128,485],null],hands:[[1200,353],[1435,459]],propTip:[1273,467],contact:null,support:"right-knee",pixelsPerMeter:280.8686},hit:{canvas:[1536,1024],basis:"pelvis",feet:[[162,944],[408,957]],hands:[[88,689],[408,663]],propTip:null,contact:[217,636],support:"air",pixelsPerMeter:276.48},tumble:{canvas:[1536,1024],basis:"pelvis",feet:[[908,922],[944,722]],hands:[[564,869],[805,566]],propTip:null,contact:null,support:"air",pixelsPerMeter:276.48},down:{canvas:[1536,1024],basis:"pelvis",feet:[[1444,926],[1477,766]],hands:[[1172,937],[1339,645]],propTip:null,contact:null,support:"torso",pixelsPerMeter:276.48},mid0:{canvas:[1254,1254],basis:"ground",feet:[[201,602],[360,537]],hands:[[159,340],[530,262]],propTip:[296,251],contact:null,support:"right-toe",pixelsPerMeter:349.3286},mid1:{canvas:[1254,1254],basis:"ground",feet:[[840,536],[1068,595]],hands:[[806,322],[1168,251]],propTip:[932,249],contact:null,support:"air",pixelsPerMeter:349.3286},mid2:{canvas:[1254,1254],basis:"ground",feet:[[262,1172],[378,1195]],hands:[[154,958],[520,912]],propTip:[297,876],contact:null,support:"left-toe",pixelsPerMeter:343.9543},mid3:{canvas:[1254,1254],basis:"ground",feet:[[840,1234],[998,1195]],hands:[[786,942],[1087,910]],propTip:[923,878],contact:null,support:"air",pixelsPerMeter:349.3286}},vg={idle:{canvas:[1254,1254],basis:"ground",feet:[[125,597],[505,597]],hands:[[217,156],[410,165]],propTip:null,contact:null,support:"both",pixelsPerMeter:324.2486},prep:{canvas:[1254,1254],basis:"ground",feet:[[801,597],[1069,537]],hands:[[706,392],[1048,168]],propTip:null,contact:null,support:"right",pixelsPerMeter:329.6229},wind:{canvas:[1254,1254],basis:"ground",feet:[[79,1236],[500,1202]],hands:[[109,749],[434,812]],propTip:null,contact:null,support:"right",pixelsPerMeter:326.04},contact:{canvas:[1254,1254],basis:"ground",feet:[[781,1236],[1021,1141]],hands:[[797,846],[1109,749]],propTip:null,contact:[1127,749],support:"right",pixelsPerMeter:329.6229},drive:{canvas:[1536,1024],basis:"ground",feet:[[103,481],[404,481]],hands:[[167,176],[382,116]],propTip:null,contact:null,support:"both",pixelsPerMeter:267.7029},recover:{canvas:[1536,1024],basis:"ground",feet:[[652,489],[834,452]],hands:[[720,250],[847,200]],propTip:null,contact:null,support:"right",pixelsPerMeter:269.8971},kneel:{canvas:[1536,1024],basis:"ground",feet:[null,[1418,467]],hands:[[1156,441],[1347,257]],propTip:null,contact:null,support:"left-knee",pixelsPerMeter:269.8971},hit:{canvas:[1536,1024],basis:"pelvis",feet:[[158,926],[318,983]],hands:[[70,715],[432,650]],propTip:null,contact:[217,573],support:"air",pixelsPerMeter:265.5086},tumble:{canvas:[1536,1024],basis:"pelvis",feet:[[933,851],[959,643]],hands:[[614,876],[794,586]],propTip:null,contact:null,support:"air",pixelsPerMeter:265.5086},down:{canvas:[1536,1024],basis:"pelvis",feet:[[1490,788],[1494,715]],hands:[[1224,895],[1339,625]],propTip:null,contact:null,support:"torso",pixelsPerMeter:265.5086},run0:{canvas:[1254,1254],basis:"ground",feet:[[265,616],[362,466]],hands:[[142,367],[405,186]],propTip:null,contact:null,support:"right",pixelsPerMeter:331.4143},run1:{canvas:[1254,1254],basis:"ground",feet:[[849,554],[1034,505]],hands:[[745,346],[1034,170]],propTip:null,contact:null,support:"air",pixelsPerMeter:329.6229},run2:{canvas:[1254,1254],basis:"ground",feet:[[244,1059],[391,1243]],hands:[[129,939],[407,822]],propTip:null,contact:null,support:"left",pixelsPerMeter:331.4143},run3:{canvas:[1254,1254],basis:"ground",feet:[[898,1163],[1e3,1143]],hands:[[761,949],[1034,808]],propTip:null,contact:null,support:"air",pixelsPerMeter:331.4143},mid0:{canvas:[1254,1254],basis:"ground",feet:[[224,577],[346,530]],hands:[[150,356],[425,185]],propTip:null,contact:null,support:"right-toe",pixelsPerMeter:329.6229},mid1:{canvas:[1254,1254],basis:"ground",feet:[[846,507],[1009,591]],hands:[[749,349],[1046,165]],propTip:null,contact:null,support:"air",pixelsPerMeter:329.6229},mid2:{canvas:[1254,1254],basis:"ground",feet:[[249,1163],[340,1233]],hands:[[138,946],[417,799]],propTip:null,contact:null,support:"left-toe",pixelsPerMeter:331.4143},mid3:{canvas:[1254,1254],basis:"ground",feet:[[874,1207],[994,1123]],hands:[[763,949],[1039,803]],propTip:null,contact:null,support:"air",pixelsPerMeter:329.6229},altPrep:{canvas:[1254,1254],basis:"ground",feet:[[133,600],[494,597]],hands:[[201,260],[498,56]],propTip:null,contact:null,support:"both",pixelsPerMeter:329.6229},altWind:{canvas:[1254,1254],basis:"ground",feet:[[779,593],[1030,541]],hands:[[745,385],[1041,201]],propTip:null,contact:null,support:"right",pixelsPerMeter:327.8314},altDrive:{canvas:[1254,1254],basis:"ground",feet:[[136,1240],[425,1198]],hands:[[271,822],[405,756]],propTip:null,contact:null,support:"right",pixelsPerMeter:327.8314},altContact:{canvas:[1254,1254],basis:"ground",feet:[[776,1238],[1041,1206]],hands:[[803,679],[1021,772]],propTip:null,contact:[792,661],support:"right",pixelsPerMeter:329.6229}},Mg={idle:{canvas:[1254,1254],basis:"ground",feet:[[201,609],[496,607]],hands:[[120,308],[514,428]],propTip:[104,589],contact:null,support:"both",pixelsPerMeter:336.7886},prep:{canvas:[1254,1254],basis:"ground",feet:[[736,607],[1032,589]],hands:[[747,193],[1148,222]],propTip:[772,468],contact:null,support:"both",pixelsPerMeter:338.58},wind:{canvas:[1254,1254],basis:"ground",feet:[[90,1231],[528,1222]],hands:[[253,702],[568,842]],propTip:[48,828],contact:null,support:"both",pixelsPerMeter:333.2057},contact:{canvas:[1254,1254],basis:"ground",feet:[[736,1236],[1129,1218]],hands:[[885,894],[1096,738]],propTip:[1215,881],contact:[1215,881],support:"right",pixelsPerMeter:338.58},run0:{canvas:[1254,1254],basis:"ground",feet:[[253,607],[391,480]],hands:[[136,265],[478,274]],propTip:[138,536],contact:null,support:"right",pixelsPerMeter:349.3286},run1:{canvas:[1254,1254],basis:"ground",feet:[[831,518],[1043,548]],hands:[[729,256],[1132,197]],propTip:[731,507],contact:null,support:"air",pixelsPerMeter:349.3286},run2:{canvas:[1254,1254],basis:"ground",feet:[[236,1087],[383,1241]],hands:[[125,858],[521,878]],propTip:[118,1132],contact:null,support:"left",pixelsPerMeter:347.5371},run3:{canvas:[1254,1254],basis:"ground",feet:[[855,1166],[1016,1152]],hands:[[736,856],[1125,883]],propTip:[726,1130],contact:null,support:"air",pixelsPerMeter:349.3286},drive:{canvas:[1536,1024],basis:"ground",feet:[[176,492],[472,487]],hands:[[224,176],[489,217]],propTip:[39,204],contact:null,support:"both",pixelsPerMeter:280.8686},recover:{canvas:[1536,1024],basis:"ground",feet:[[650,485],[790,461]],hands:[[816,246],[930,160]],propTip:[889,454],contact:null,support:"right",pixelsPerMeter:278.6743},kneel:{canvas:[1536,1024],basis:"ground",feet:[[1082,463],[1420,481]],hands:[[1216,320],[1479,230]],propTip:[1159,472],contact:null,support:"left-knee",pixelsPerMeter:280.8686},hit:{canvas:[1536,1024],basis:"pelvis",feet:[[64,849],[301,937]],hands:[[118,597],[476,704]],propTip:null,contact:[318,619],support:"air",pixelsPerMeter:272.0914},tumble:{canvas:[1536,1024],basis:"pelvis",feet:[[900,963],[952,715]],hands:[[560,854],[772,560]],propTip:null,contact:null,support:"air",pixelsPerMeter:276.48},down:{canvas:[1536,1024],basis:"pelvis",feet:[[1494,823],[1494,707]],hands:[[1242,913],[1301,641]],propTip:null,contact:null,support:"torso",pixelsPerMeter:276.48}},Nr={welder:_g,coach:vg,fish:Mg},xg={run0:{canvas:[1254,1254],feetR_L:[[207,616],[344,534]],support:"Правая пятка принимает вес",pxPerMeter:348,gripR_L:[[339,355],[409,313]],batKnob:[325,388],weaponFarPoint:[550,142]},run1:{canvas:[1254,1254],feetR_L:[[813,557],[1008,543]],support:"Пролёт, левое колено впереди",pxPerMeter:348,gripR_L:[[965,310],[1028,272]],batKnob:[941,346],weaponFarPoint:[1177,118]},run2:{canvas:[1254,1254],feetR_L:[[225,1135],[408,1242]],support:"Левая подошва принимает вес",pxPerMeter:348,gripR_L:[[333,977],[407,946]],batKnob:[314,1015],weaponFarPoint:[550,796]},run3:{canvas:[1254,1254],feetR_L:[[861,1180],[1017,1166]],support:"Пролёт, правое колено впереди",pxPerMeter:348,gripR_L:[[971,949],[1040,904]],batKnob:[953,985],weaponFarPoint:[1196,758]},wind:{canvas:[1254,1254],feetR_L:[[224,1239],[844,1197]],support:"Вес на левой, правая выставлена",pxPerMeter:620,gripR_L:[[952,375],[892,296]],batKnob:[1004,433],weaponFarPoint:[677,54]},contact:{canvas:[1254,1254],feetR_L:[[308,1202],[967,1167]],support:"Правая плоско, левая на носке",pxPerMeter:630,gripR_L:[[905,493],[839,387]],batKnob:[940,548],weaponFarPoint:[678,273],contactPoint:[678,273]},hit:{canvas:[1254,1254],feetR_L:[[600,1218],[1060,1065]],support:"Обе стопы в воздухе",pxPerMeter:648,contactPoint:[385,205]},down:{canvas:[1536,1024],feetR_L:[[1115,930],[1280,599]],support:"Затылок, верх спины, таз и пятки",pxPerMeter:646}},Sg={run0:{canvas:[1254,1254],feetR_L:[[249,575],[324,487]],support:"Правая плоско, авоська опускается",pxPerMeter:292,gripR_L:[[265,267],[461,270]],weaponFarPoint:[390,507]},run1:{canvas:[1254,1254],feetR_L:[[814,540],[927,505]],support:"Пролёт с левым коленом впереди, груз отстаёт",pxPerMeter:292,gripR_L:[[736,274],[1023,231]],weaponFarPoint:[1104,386]},run2:{canvas:[1254,1254],feetR_L:[[217,1090],[402,1162]],support:"Левая плоско, груз внизу",pxPerMeter:292,gripR_L:[[247,833],[473,870]],weaponFarPoint:[511,1087]},run3:{canvas:[1254,1254],feetR_L:[[821,1107],[926,1115]],support:"Пролёт с правым коленом впереди, груз отстаёт",pxPerMeter:292,gripR_L:[[731,823],[1027,838]],weaponFarPoint:[1097,1023]},wind:{canvas:[1254,1254],feetR_L:[[201,593],[399,537]],support:"Левая несёт вес, правая вытянута. Рука с грузом над левым плечом",pxPerMeter:291,gripR_L:[[168,400],[451,110]],weaponFarPoint:[491,294]},contact:{canvas:[1254,1254],feetR_L:[[805,593],[992,545]],support:"Вес переходит на переднюю правую, левая на носке",pxPerMeter:292,gripR_L:[[716,335],[1003,152]],weaponFarPoint:[1015,455],contactPoint:[1030,362]},hit:{canvas:[1254,1254],feetR_L:[[242,1113],[422,1162]],support:"Обе стопы в воздухе, кисти пусты",pxPerMeter:290,contactPoint:[274,756]},down:{canvas:[1254,1254],feetR_L:[[1084,972],[1083,924]],support:"Затылок, спина, таз и пятки, вид сверху",pxPerMeter:291}},Eg={run0:{canvas:[1254,1254],feetR_L:[[222,617],[375,508]],support:"Правая принимает вес на кромку пятки",pxPerMeter:305},run1:{canvas:[1254,1254],feetR_L:[[867,547],[1021,540]],support:"Пролёт, левое колено высоко",pxPerMeter:305},run2:{canvas:[1254,1254],feetR_L:[[197,1124],[405,1246]],support:"Левая подошва принимает вес",pxPerMeter:305},run3:{canvas:[1254,1254],feetR_L:[[852,1140],[978,1174]],support:"Пролёт, правое колено высоко",pxPerMeter:305},wind:{canvas:[1254,1254],feetR_L:[[191,592],[465,566]],support:"Левая нагружена, локти раскрываются",pxPerMeter:255},contact:{canvas:[1254,1254],feetR_L:[[872,592],[996,554]],support:"Передняя правая нагружена. Пузо выходит вперёд, обе кисти раскрыты",pxPerMeter:281,contactPoint:[947,405]},hit:{canvas:[1254,1254],feetR_L:[[316,1184],[489,1098]],support:"Обе стопы в воздухе, кулаки раскрылись",pxPerMeter:252,contactPoint:[281,764]},down:{canvas:[1536,1024],feetR_L:[[1100,874],[1349,556]],support:"Спина, таз и пятки, вид сверху",pxPerMeter:539}},Or={red:xg,zina:Sg,kaban:Eg},Wc=48,Xc=.4,Tg=[Or.red,Or.zina,Or.kaban,Nr.welder,Nr.coach,Nr.fish].map((e,t)=>["run0","run2"].map((n,i)=>{const{rect:r,anchor:o,height:a}=Wt[t][n],s=e[n];return(("feetR_L"in s?s.feetR_L:s.feet)[i][0]-r[0]-o[0])*a/r[3]}));function bg(){let e;const t=new WeakMap,n=[];return i=>{for(i!==e&&(e=i,n.length=0);n.length&&i.time-n[0].time>=Xc;)n.shift();for(const r of i.enemies){if(!r.moving||r.walk<=0)continue;const o=Math.floor(r.walk/Math.PI);if(t.get(r)===o)continue;t.set(r,o);const a=Tg[r.role][o%2],s=Math.atan2(i.player.x-r.x,i.player.z-r.z);n.length===Wc&&n.shift(),n.push({x:r.x+a*Math.cos(s),z:r.z-a*Math.sin(s),time:i.time})}return n}}function wg(e){const t=Ct(96,96,a=>{const s=Je(716);a.strokeStyle="#c1eaff";for(let l=0;l<70;l++){const c=s()*6.28;a.lineWidth=.6+s()*2,a.beginPath(),a.arc(48,48,31+s()*13,c,c+s()*.3),a.stroke()}}),n=new Ot(new tn,new yt({map:t,transparent:!0,depthWrite:!1,blending:An}),Wc);n.renderOrder=-2,e.add(n);const i=bg(),r=new on,o=new Ie;return r.rotation.x=-Math.PI*.5,a=>{const s=i(a);if(n.count=s.length,n.visible=n.count>0,!!n.visible){for(const[l,c]of s.entries()){const u=(a.time-c.time)/Xc,f=.32+u*.88;r.position.set(c.x,.017,c.z),r.scale.set(f,f,1),r.updateMatrix(),n.setMatrixAt(l,r.matrix),n.setColorAt(l,o.setScalar(.52*(1-u)**3))}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere()}}}const Rg=[[[23,303,98,327,118,368,216,381,267,404,331,393,375,359,421,308,392,217,363,174,402,28,145,15,20,153],[0,400,111,397,192,403,254,416,295,464,272,511,277,537,245,607,254,707,354,771,341,831,265,834,243,804,251,926,0,935],[433,207,443,265,481,319,578,373,867,251,859,0,567,0],[252,730,324,699,382,690,426,667,528,684,570,757,604,833,694,874,705,1220,341,1220,238,949,243,804,265,834,341,831,354,771],[528,684,595,670,669,681,717,656,815,652,1074,880,1074,1103,723,1080,694,874,604,833,570,757]],[[47,152,108,149,140,128,172,114,198,117,217,108,225,92,250,71,221,0,75,0],[0,227,109,166,140,143,166,150,183,181,176,203,121,243,93,272,88,317,0,316],[236,76,254,104,248,127,275,151,313,157,440,100,440,0,315,0],[101,259,152,237,191,214,224,191,253,175,264,213,287,280,265,349,256,401,186,463,74,462],[253,175,290,154,324,166,350,167,440,173,440,485,260,485,256,401,265,349,287,280,264,213]],[[51,151,111,140,124,161,150,162,174,176,202,181,255,175,278,155,282,113,268,60,211,0,50,0],[0,195,86,184,145,157,165,190,170,217,148,264,88,314,0,336],[273,85,295,122,329,143,336,165,376,183,471,76,479,0,356,0],[116,333,152,312,194,286,225,267,266,278,317,303,313,341,336,390,350,511,173,511],[317,303,363,273,392,259,432,253,495,255,495,453,336,443,336,390,313,341]],[[96,0,270,0,275,79,294,95,276,127,282,145,265,165,227,172,196,166,173,157,150,140,126,126,98,113],[0,73,125,94,144,157,146,203,133,229,110,250,0,259],[462,74,336,69,316,132,309,178,327,208,395,237,462,237],[0,264,111,237,152,233,189,238,215,258,233,300,238,363,232,488,0,488],[238,363,251,318,287,278,328,261,380,259,462,262,462,488,238,488]],[[116,0,255,0,244,64,235,77,244,91,244,103,230,111,205,105,182,89,158,80,119,72],[0,117,127,83,151,94,157,123,166,166,153,196,125,225,0,267],[470,54,300,49,287,86,285,112,295,151,315,176,394,209,470,205],[0,264,146,240,191,217,221,220,232,244,233,280,199,341,201,493,0,493],[237,280,258,231,275,215,301,217,350,230,470,241,470,493,220,493,225,335]],[[198,0,413,0,410,111,363,123,341,124,310,134,281,131,259,115,254,101,244,101,227,84,198,69],[0,0,189,0,211,76,241,100,217,118,194,149,186,169,116,171,0,134],[505,91,411,88,361,114,339,132,328,157,331,191,351,231,406,239,505,266],[0,190,67,180,123,185,158,194,187,209,202,241,220,307,226,364,0,430],[220,307,249,302,306,272,348,264,372,268,419,289,441,467,215,467]]];function Ag(e,t){const[,,n,i]=e.rect,r=[[1074,1220],[440,485],[495,511],[462,488],[470,493],[505,467]][t],o=e.cuts??(r?.[0]===n&&r[1]===i?Rg[t]:void 0);if(!o){const a=Math.max(.48,Math.min(.7,e.anchor[1]/i)),s=Math.max(.37,Math.min(.63,e.anchor[0]/n)),l=f=>s+f,c=(f,d)=>[d,0,l(f*.225),0,l(f*.23),.26,l(f*.18),.35,l(f*.25),a,d,a+.13],u=(f,d)=>[d,a+.13,l(f*.25),a,s,a-.025,s,1,d,1];return[[l(-.225),0,l(.225),0,l(.21),.25,l(.125),.32,l(-.08),.36,l(-.24),.28],c(-1,0),c(1,1),u(-1,0),u(1,1)].map(f=>f.map((d,h)=>d*(h%2?i:n)))}if(!Array.isArray(o)||o.length!==5||o.some(a=>!Array.isArray(a)||a.length<6||a.length%2||a.some((s,l)=>!Number.isFinite(s)||s<0||s>(l%2?i:n))||!a.some((s,l)=>l%2===0&&s!==a[0])||!a.some((s,l)=>l%2===1&&s!==a[1])))throw Error("Разметка разрыва вне кадра hit");return o}const yg=["#d23326","#138782","#414d75","#b98845","#9c54d3","#16bfae"],Cg=[["#e7a931","M12 9L49 32L82 7L65 41Q91 47 76 74L51 91L22 72Q10 51 35 41Z M32 52L37 70L61 70L66 52Z","M21 19L50 40L68 23M65 45L74 54M27 67L45 81"],["#82a738","M20 25H79L86 35V91H14V35Z M15 13H84V23H15Z","M14 15H86M31 38L38 75M61 78L68 42"],["#cf872c","M8 5H87L77 27L57 43Q92 61 66 84Q39 104 21 75Q12 51 41 44L8 27Z","M35 9L46 34M50 49L53 72M39 59L67 59"],["#ff351c","M10 3L34 27L55 9L38 1L70 4L73 31L59 42L91 85L78 96L44 55L11 51Z","M33 40L55 30M57 53L82 83"],["#efbb53","M7 25H48V44H61V24H95V45L66 59L58 83L25 84L7 65Z","M23 58L36 45L48 56L38 68ZM74 33H87"],["#b2d8e6","M3 53Q22 12 51 39L45 62L16 71ZM74 51L96 23V80Z","M17 49L20 50M43 50H81M50 26L56 52L45 80M67 32L70 49L61 70"]];function Hi(e,t,n,i){e.lineJoin=e.lineCap="round";const r=new Path2D(n);e.strokeStyle="#220d19",e.lineWidth=9,e.stroke(r);const o=e.createLinearGradient(10,0,90,90);o.addColorStop(0,"#ffded3"),o.addColorStop(.27,t),o.addColorStop(.5,"#301b22"),o.addColorStop(.58,t),o.addColorStop(1,"#371921"),e.fillStyle=o,e.fill(r,"evenodd"),e.save(),e.clip(r,"evenodd"),e.lineWidth=1.5,e.strokeStyle="#26151e88";for(let a=14;a<100;a+=8)e.beginPath(),e.moveTo(a,86),e.lineTo(a+20,51),e.stroke();e.restore(),e.strokeStyle="#fff2bf",e.lineWidth=4,e.stroke(new Path2D(i))}function Lg(e){const t=Je(742);for(let n=0;n<72;n++){const i=t()*Math.PI*2,r=t()*44;e.fillStyle=n%4?"#620616":"#9d0013",e.beginPath(),e.ellipse(50+Math.cos(i)*r,50+Math.sin(i)*r,(48-r)*.61,(48-r)*.38,i,0,Math.PI*2),e.fill()}e.fillStyle="#530414",e.beginPath(),e.ellipse(50,50,29,25,0,0,Math.PI*2),e.fill(),e.strokeStyle="#ff5a4999",e.lineWidth=1.5,e.stroke(new Path2D("M21 53Q24 70 43 70 M66 28L78 39 M75 64L69 68"))}const Pg={body:[0,0,512,512],upper:[512,0,512,384],lower:[1024,0,512,256],head:[1024,256,256,256],torso:[1280,256,256,256],armL:[1536,0,256,256],armR:[1792,0,256,256],legL:[1536,256,256,256],legR:[1792,256,256,256]},Fo=["head","armL","armR","legL","legR","torso"];function Ug(e){return Fo.map(t=>e==="body"?t!=="head":e==="lower"||e==="upper"?e==="lower"==(t==="legL"||t==="legR"):t===e)}const Fn=280;function Dg(e,t,n){const i=new Uint8Array(t*n).fill(Fo.length-1),r=[];for(let o=e.length-1;o>=0;o--){const a=e[o];for(let s=0;s<n;s++){const l=s+.5;r.length=0;for(let c=0,u=a.length-2;c<a.length;u=c,c+=2){const f=a[u+1],d=a[c+1];if(f>l==d>l)continue;const h=a[u]+(l-f)*(a[c]-a[u])/(d-f);r.push(s*t+Math.ceil(h-.5))}r.sort((c,u)=>c-u);for(let c=0;c<r.length;c+=2)i.fill(o,r[c],r[c+1])}}return i}function Ig(e,t,n){const[i,r,o,a]=e.rect,s=document.createElement("canvas"),l=Math.round(e.height*Fn),c=Math.round(l*o/a);s.height=l,s.width=c;const u=s.getContext("2d",{willReadFrequently:!0});if(!u)throw Error("Не удалось разметить фрагменты");const f=Ag(e,t).map(x=>x.map((v,M)=>v*(M%2?l/a:c/o))),d=Dg(f,c,l);u.drawImage(n,i,r,o,a,0,0,c,l);const h=u.getImageData(0,0,c,l),_=new Uint32Array(h.data.buffer),g=new Uint8Array(c*l),m=Je(514+t),p=Fo.map(()=>({left:c,right:0,top:l,bottom:0}));for(let x=0;x<l;x++)for(let v=0;v<c;v++){const M=x*c+v;if(h.data[4*M+3]<38){g[M]=255;continue}const b=v>2&&v<c-3?Math.floor(m()*5)-2:0,R=d[M+b];g[M]=R;const A=p[R];A.left=Math.min(A.left,v),A.right=Math.max(A.right,v+1),A.top=Math.min(A.top,x),A.bottom=Math.max(A.bottom,x+1)}return x=>{const v=Ug(x),M=p.filter((F,O)=>v[O]),b=Math.min(...M.map(F=>F.left)),R=Math.min(...M.map(F=>F.top)),A=Math.max(...M.map(F=>F.right))-b,P=Math.max(...M.map(F=>F.bottom))-R;if(A<=0||P<=0)throw Error(`Пустой фрагмент ${x} у роли ${t}`);const S=u.createImageData(A,P),T=new Uint32Array(S.data.buffer);for(let F=R;F<R+P;F++)for(let O=b;O<b+A;O++){const H=F*c+O,B=(F-R)*A+O-b;if(!v[g[H]])continue;T[B]=_[H];const X=6+Math.floor(m()*8);if(O<X||O+X>=c||F<X||F+X>=l||v[g[H-X]]!==!1&&v[g[H+X]]!==!1&&v[g[H-c*X]]!==!1&&v[g[H+c*X]]!==!1)continue;const G=m(),ae=G>.94,fe=G>.4;S.data[B*4]=ae?255:fe?196+G*50:94,S.data[B*4+1]=ae?178:fe?24:4,S.data[B*4+2]=ae?131:fe?38:18}u.putImageData(S,0,0);const C=(b+A/2-e.anchor[0]*c/o)/Fn,N=(e.anchor[1]*l/a-R-P/2)/Fn;return{image:s,x:C,y:N,dw:A,dh:P}}}function Ng(e){const n=Wt.length*512+256,i=[];return{map:Ct(2048,n,o=>{for(const[s,{hit:l}]of Wt.entries()){let c=function(_,g,m,p,x,v,M){const[b,R,A,P]=g,S=R+s*512,T=Math.min((A-10)/x,(P-10)/v),C=x*T,N=v*T;o.save(),o.translate(b+5,S+5),o.scale(T,T),o.beginPath(),o.rect(0,0,x,v),o.clip(),M(),o.restore(),h[_]={x:m,y:p,w:x,h:v,uv:[(b+5)/2048,1-(S+5+N)/n,C/2048,N/n]}},u=function(_,g,m,p){c(_,[512+128*g,384,128,128],0,.36,m,m,()=>{o.scale(m/100,m/100),p()})};const f=e[s].hit.map.image,d=Ig(l,s,f),h={};i.push(h);for(const[_,g]of Object.entries(Pg)){const{image:m,x:p,y:x,dw:v,dh:M}=d(_);c(_,g,p,x,v/Fn,M/Fn,()=>o.drawImage(m,0,0,v,M,0,0,v/Fn,M/Fn))}u("rag",0,.245,()=>Hi(o,yg[s],"M8 21Q37 4 57 29L84 12L73 40L93 36L64 92L64 68L38 86L46 57L12 63Z","M15 29Q44 21 55 42L77 30M20 39L42 39")),u("prize",1,.29,()=>{const[_,g,m]=Cg[s];Hi(o,_,g,m)}),u("bone",2,.34,()=>Hi(o,"#f3d9a1","M15 35Q0 24 16 15Q30 1 36 22L74 64Q98 52 92 77Q91 96 76 86Q58 97 60 74Z","M19 24L28 21L75 73")),u("gut",3,.38,()=>{o.fillStyle="#75061c",o.fill(new Path2D("M8 37L43 9L62 23L88 26L71 57L85 81L53 79L40 95L27 64Z"));for(const _ of["M10 60C26 19 58 22 40 56S20 15 61 24S92 51 71 64","M25 51C36 70 48 69 54 46S82 68 51 77Q35 72 16 84"]){o.save(),o.lineCap="round";for(const[g,m]of[[22,"#360413"],[17,"#980c27"],[10,"#da3738"],[3,"#ffccc3"]])g===3&&o.setLineDash([2,4,6,9,1,1]),o.lineWidth=g,o.strokeStyle=m,o.stroke(new Path2D(_)),o.translate(-.7,-1.5);o.restore()}})}function a(s,l,c,u){o.save(),o.translate(l*256+5,n-251),o.scale(2.46,2.46),u(),o.restore();for(const f of i)f[s]={x:0,y:.3,w:c,h:c,uv:[(l*256+5)/2048,5/n,246/2048,246/n]}}a("pool",0,1,()=>Lg(o)),a("heart",1,.26,()=>Hi(o,"#b21128","M44 31L36 8L52 7L61 29L77 13L84 21L72 39Q106 62 37 94Q-18 15 44 31Z","M22 48Q24 32 34 37 M53 51L65 67M65 31L46 58L43 75")),a("ribbon",2,1,()=>{o.fillStyle="#970416",o.fill(new Path2D("M2 91Q45 21 86 43L68 16L98 38L93 77L85 67Q64 42 21 76L47 50Z M10 65L21 48L29 48Z")),o.strokeStyle="#ff594f",o.lineWidth=2.6,o.stroke(new Path2D("M44 51Q60 37 68 44 M79 51L91 56"))})}),roles:i}}const As=["head",-1.6,.74,4.2,6.83],ys=["bone",1.22,1.02,3.8,-9.6],Fr=["prize",1.68,-.08,3.15,-7.2],kr=["rag",-.95,1.2,3.32,8.71],Cs=["gut",-.34,-.67,1.49,4.6],Og={behead:[["body",.26,.025,.59,-.41],As,Fr,["bone",-1.3,-.49,2.4,8.54],kr],split:[["upper",-1.36,.73,2.94,1.16],["lower",.66,-.48,.19,-.92],Cs,ys,kr,Fr,["heart",.28,.65,1.9,-4.59],["rag",-.68,-.85,4.1,-8.19]],crush:[["torso",.27,.41,2.04,-.87],["armL",-1.72,-.21,2.47,5.67],["armR",1.5,.93,2.17,-5.7],["legL",-.83,-.44,2.65,-4.52],["legR",.92,-.42,3.05,4.1],As,ys,kr,Fr,Cs,["bone",-1.06,.37,4.32,-5.9],["rag",.89,1.63,3.58,-10.03],["heart",.78,.11,3.88,7.6]]},Zn=22;function lo(e,t,n,i){const r=Math.cos(e.angle),o=Math.sin(e.angle),a=r*t+o*n,s=o*t-r*n,l={x:lt(e.x+a,-10,10),z:lt(e.z+s,-11,11)};if(vt(e,l,i,.12))return l;l.x=e.x,l.z=e.z;const c=Math.ceil(Math.hypot(a,s)/.12);for(let u=0;u<c;u++)bt(l,a/c,s/c,i,.12);return l}function Fg(e,t,n,i,r){const[,o,a,s,l]=t,c=Math.max(.08,.9+n.y),u=Math.sqrt(s**2+2*Zn*c),f=(s+u)/Zn,d=.38*u/Zn,h=f+d,_=lt((.035+i)*Math.max(1,h/Hn),0,h),g=_-f,m=_===h?0:g<0?c+_*(s-Zn*_/2):Zn*g*(d-g)/2,p=_/h,x=p*(1.68-.68*p),v=lo(e,n.x+o*x,a*x,r),M=l*x,b=Math.abs(Math.sin(M))*n.w+Math.abs(Math.cos(M))*n.h,R=-Math.acos(lt(m*2/b,0,1));return{...v,y:No+m,roll:M,pitch:R,dt:g,travel:x,t:_}}function Ls(e,t,n){const i=new yt({map:t,transparent:!0,alphaTest:.24,depthWrite:n,side:At,forceSinglePass:!0});i.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = cell.xy + cell.zw * vMapUv;`)};const r=[],o=n?256:1024;let a=0,s=-1;function l(){a=0;for(const u of r)u.count=0}function c(u,f,d){const h=Math.floor(a/o);if(!r[h]){const M=new tn;M.setAttribute("cell",new pc(new Float32Array(o*4),4));const b=new Ot(M,i,o);b.count=0,b.frustumCulled=!1,b.renderOrder=n?0:-.5/(h+1),e.add(b),r.push(b)}const _=r[h],g=a++%o;_.setMatrixAt(g,f),_.setColorAt(g,d);const[m,p,x,v]=u.uv;_.geometry.attributes.cell.setXYZW(g,m,p,x,v),h!==s&&(s=h,_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),_.geometry.attributes.cell.needsUpdate=!0),_.count=g+1}return{clear:l,put:c,begin:()=>{s=-1}}}function kg(e,t){const n=Ls(e,t.map,!0),i=Ls(e,t.map,!1),r=new on,o=new Ie,a=new Ie(Io),s=new Ie;function l(f,d,h,_,g){const m=t.roles[f.role],p=Og[d],x=Math.min((f.force??0)/3,(Hn-h)/.13);function v(b,R,A,P,S){r.rotation.set(-Math.PI/2,-f.angle,S,"YXZ"),r.position.set(b,.013,R),r.scale.set(A*P,A,1),r.updateMatrix(),g.put(m.pool,r.matrix,o)}const M=p.map(b=>Fg(f,b,m[b[0]],h,_));for(let b=0;b<(d==="crush"?6:2);b++){const R=p[b],A=M[b];if(A.t<.37&&A.dt<0&&Math.abs(R[1])>.5){const N=R[1]*Math.min(.56,A.travel),F=A.t*(R[3]-.5*Zn*A.t),O=lo(f,m[R[0]].x+R[1]*A.travel-N/2,R[2]*A.travel+.18,_);r.position.set(O.x,A.y-F/2,O.z),r.rotation.set(0,-f.angle,Math.atan2(F,N),"YXZ"),r.scale.set(Math.hypot(N,F),.22*(1-A.t/.37),1),r.updateMatrix(),g.put(m.ribbon,r.matrix,o)}if(A.dt<=0||x>=1)continue;const S=lt(Math.min(1-x,A.dt/.17),0,1)*(b===0?1.38:.73),T=Math.atan2(R[2],R[1]);v(A.x,A.z,S,1.37,T);const C=lo(f,m[R[0]].x+R[1]*(A.travel-.48),R[2]*(A.travel-.48),_);v(C.x,C.z,S*.32,3.9,T)}for(const[b,R]of p.entries()){const A=m[R[0]],P=M[b];r.position.set(P.x,P.y,P.z),r.rotation.set(P.pitch,-f.angle,P.roll,"YXZ"),r.scale.set(A.w,A.h,1),r.updateMatrix(),g.put(A,r.matrix,s.copy(o).lerp(a,P.travel**3))}}let c,u=0;return f=>{n.begin(),i.begin(),n.clear();for(const d of f.enemies){const h=ii(d);d.phase==="down"&&h&&l(d,h,Hn-d.timer,f.broken,n)}for((c!==f.corpses||f.corpses.length<u)&&(c=f.corpses,i.clear(),u=0);u<c.length;){const d=c[u++],h=ii(d);h&&l(d,h,Hn,f.broken,i)}}}const pi=new ie;function Bt(e,t,n,i,r,o){const a=2*Math.PI*r/4,s=Math.max(o-2*r,0),l=Math.PI/4;pi.copy(t),pi[i]=0,pi.normalize();const c=.5*a/(a+s),u=1-pi.angleTo(e)/l;return Math.sign(pi[n])===1?u*c:s/(a+s)+c+c*(1-u)}class yi extends nn{constructor(t=1,n=1,i=1,r=2,o=.1){const a=r*2+1;if(o=Math.min(t/2,n/2,i/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:r,radius:o},a===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const l=new ie,c=new ie,u=new ie(t,n,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,_=f.length/6,g=new ie,m=.5/a;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*o,f[p+1]=u.y*Math.sign(l.y)+c.y*o,f[p+2]=u.z*Math.sign(l.z)+c.z*o,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),h[x+0]=Bt(g,c,"z","y",o,i),h[x+1]=1-Bt(g,c,"y","z",o,n);break;case 1:g.set(-1,0,0),h[x+0]=1-Bt(g,c,"z","y",o,i),h[x+1]=1-Bt(g,c,"y","z",o,n);break;case 2:g.set(0,1,0),h[x+0]=1-Bt(g,c,"x","z",o,t),h[x+1]=Bt(g,c,"z","x",o,i);break;case 3:g.set(0,-1,0),h[x+0]=1-Bt(g,c,"x","z",o,t),h[x+1]=1-Bt(g,c,"z","x",o,i);break;case 4:g.set(0,0,1),h[x+0]=1-Bt(g,c,"x","y",o,t),h[x+1]=1-Bt(g,c,"y","x",o,n);break;case 5:g.set(0,0,-1),h[x+0]=Bt(g,c,"x","y",o,t),h[x+1]=1-Bt(g,c,"y","x",o,n);break}}static fromJSON(t){return new yi(t.width,t.height,t.depth,t.segments,t.radius)}}function fo(e){const t=new Map;for(const n of e.children){if(!(n instanceof ct)||Array.isArray(n.material))continue;n.updateMatrix(),t.has(n.material)||t.set(n.material,[]);const i=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();t.get(n.material)?.push(i.applyMatrix4(n.matrix))}e.clear();for(const[n,i]of t)e.add(new ct(zc(i),n));return e}function ko(){const e=Ct(256,768,t=>{const n=Je(315);t.fillStyle="#bc7b45",t.fillRect(0,0,256,768);for(let i=0;i<840;i++){const r=n()*256,o=n()*1160-400;t.strokeStyle=n()<.5?"#5c240747":"#ffd58447",t.lineWidth=n()*2.2,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+n()*12,o+110,r-n()*12,o+180,r+1,o+420),t.stroke()}for(let i=0;i<42;i++)t.fillStyle="#280c0972",t.fillRect(256*n(),n()*768,n()*3,2+n()*22);dr(t,43)});return new mt({map:e,bumpMap:e,bumpScale:.21,specular:9664357,shininess:27})}function Kc(){const e=Ct(512,512,t=>{const n=Je(211);t.fillStyle="#7d888f",t.fillRect(0,0,512,512);for(let i=0;i<180;i++){const r=n()*512,o=n()*512;t.strokeStyle=n()>.5?"#fcfcff6e":"#210b0b4d",t.beginPath(),t.moveTo(r,o),t.lineTo(r+n()*20-10,o+n()*48),t.stroke()}for(let i=0;i<56;i++){t.fillStyle="#641e0d70";const r=n()*512,o=n()*512;for(let a=0;a<20;a++)t.fillRect(r+n()*17,o+n()*23,4,3)}for(let i=0;i<38;i++){const r=n()*512,o=n()*512;t.fillStyle=i%3?"#3c262063":"#ffefe256";for(let a=0;a<68;a++)t.fillRect(r+n()**3*37,o+n()**2*27,1+n()*4,1+n()*3)}dr(t,66)});return e.wrapS=e.wrapT=Rn,new mt({map:e,bumpMap:e,bumpScale:.74,specular:13227498,shininess:44})}function uo(e=ko(),t=Kc(),n="full"){const i=n==="far",r=i?8:24,o=new mt({color:3940375,bumpMap:e.map,bumpScale:.6,shininess:18}),a=new mt({color:12567752,specular:16777215}),s={bat:new Vt,axe:new Vt,lid:new Vt};function l(v,M,b,R=0,A=0,P=0){const S=new ct(M,b);return S.position.set(R,A,P),s[v].add(S),S}const c=[[0,-.17],[.029,-.17],[.036,-.164],[.036,-.155],[.021,-.131],[.019,.13],[.026,.31],[.053,.64],[.055,.81],[.052,.84],[.04,.854],[0,.855]],u=e.clone();u.color.setHex(16177086),u.bumpScale=.82,l("bat",new Na(c.map(([v,M])=>new ut(v,M)),i?10:28),u);for(const[v,M]of[[.694,.009],[.724,.015],[.775,.006]])l("bat",new fn(.055,.055,M,r),o,0,v);const f=new Na([[0,-.17],[.029,-.17],[.03,-.15],[.022,-.12],[.021,.17],[.027,.4],[.03,.62],[.032,.782],[0,.785]].map(([v,M])=>new ut(v,M)),r);f.scale(1,1,1.08),l("axe",f,u);const d=new ro;d.moveTo(.085,.61),d.lineTo(.085,.75),d.lineTo(-.07,.75),d.quadraticCurveTo(-.15,.75,-.26,.81),d.quadraticCurveTo(-.292,.65,-.25,.515),d.lineTo(-.125,.61),d.lineTo(.085,.61);const h={bevelSegments:i?1:2,curveSegments:i?4:12},_=new oo(d,{depth:.044,bevelThickness:.014,bevelSize:.01,...h}),g=_.getAttribute("uv"),m=_.getAttribute("position");for(let v=0;v<m.count;v++){const M=m.getX(v);g.setXY(v,(M+.31)*2.46,(m.getY(v)-.49)*2.8),m.setZ(v,.022+(m.getZ(v)-.022)*(.22+.78*Gn.smoothstep(M,-.29,-.06)))}_.computeVertexNormals(),l("axe",_,t,0,0,-.022);const p=new ro;p.moveTo(-.26,.816),p.quadraticCurveTo(-.326,.65,-.25,.508),p.quadraticCurveTo(-.278,.65,-.26,.816),l("axe",new oo(p,{depth:.009,bevelThickness:.005,bevelSize:.003,...h}),a,0,0,-.0045);for(let v=0;v<5;v++){const M=.171+v*.019;l("axe",new fn(.0265,.025,.02,i?8:20),o,0,M).rotation.z=.097}for(const v of[-.037,.037]){const M=i?new Gf(.014):new vi(.014,10,8);l("axe",M,a,0,.688,v)}for(const v of["bat","axe","lid"]){const M=v==="lid"?.0275:.0245;l(v,new fn(M,M,.208,r),o);for(let R=0;!i&&R<11;R++)l(v,new fn(M+.0014,M,.018,24),o,0,-.094+R*.0188).rotation.z=.15;const b=M+.0018;for(const R of[-1,1])l(v,new fn(b,b,.006,r),t,0,R*.103)}const x=i?20:42;l("lid",new fn(.341,.355,.043,x),t,0,0,-.14).rotation.x=Math.PI/2;for(const v of[.346,.301,.178,.14])l("lid",new uc(v,.013,i?4:6,x),t,0,0,-.113);for(const v of[-1,1]){if(i){l("lid",new nn(.06,.046,.162),t,0,.122*v,-.058);continue}l("lid",new yi(.06,.046,.162,2,.014),t,0,.122*v,-.058),l("lid",new yi(.098,.064,.03,2,.01),t,0,.122*v,-.109),l("lid",new vi(.016,8,6),a,0,.122*v,.021);for(let M=0;M<6;M++){const b=M*Math.PI/3;l("lid",new vi(.011,8,6),a,.26*Math.cos(b),.26*Math.sin(b),-.14+.02*v)}}for(const v of Object.values(s))fo(v);return s}function Bg(e){const t=ko(),n=t.clone();n.color.set(4443844);const i=new mt({color:3159875}),r=new Vt,o=new Vt;e.add(r);const a=new nn,s=(_,g,m,p,x,v,M,b)=>{const R=new ct(a,b);R.position.set(g,m,p),R.scale.set(x,v,M),_.add(R)};for(const _ of ci)for(let g=0;g<3;g++){const m=wt.z+.36-.36*g,p=.43+.314*g;s(o,_.x,p,m,2.52,.092,.331,n),s(o,_.x,p-.112,m,2.48,.133,.28,i);for(const x of[-1,1])s(o,_.x+x*.85,p*.5,m,.077,p,.12,i)}for(const _ of[-1,1]){for(const g of[-.22,.22])s(r,_*1.32,.24,wt.z+g,.09,.48,.117,i);s(r,_*1.32,.62,wt.z-.28,.082,.92,.058,i)}for(let _=0;_<3;_++)s(r,0,.49,wt.z-.163+_*.184,3.38,.074,.168,t);for(const _ of[.785,1.015])s(r,0,_,wt.z-.284,3.38,.184,.076,n);const l=new mt({color:6723987}),c=new mt({color:11908785,specular:16499879}),u=Je(377);for(const _ of[-1,1])for(let g=0;g<3;g++){const m=wt.z+.36-.36*g,p=.43+.314*g;for(const x of[-1,1])s(o,_*3+x*.82,p+.048,m,.073,.02,.071,c),s(o,_*3+x*.85,p-.07,m+.176,.069,.285,.054,i);for(let x=0;x<41;x++)s(o,_*3+u()*2.49-1.25,p+u()*.08-.04,m+.168,.01+u()*.09,.009,.006,l)}fo(r),e.add(fo(o));const f=new Ot(a,t,24),d=new on;e.add(f);let h=!1;return _=>{if(r.visible=!_.broken,f.visible=_.broken,!_.broken){h=!1;return}if(h)return;const g=Je(994),m=_.time-_.smashTime;for(let p=0;p<f.count;p++){const x=.53+.34*g(),v=1+g()*4,M=(v+Math.sqrt(v*v+20*x))/10,b=Math.min(m,M);d.position.set((g()-.5)*(3+b*2),Math.max(.049,x+b*v-5*b*b),wt.z+b*(g()-.65)*4),d.scale.set(.29+g()*.68,.043,.095),d.rotation.set(b*(g()-.5)*8,b*(g()-.5)*6,Math.sin(Math.PI*b/M)*1.78),m>=M&&(d.rotation.x=0),d.updateMatrix(),f.setMatrixAt(p,d.matrix),f.setColorAt(p,new Ie(p%3===0?6737151:16777215))}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.computeBoundingSphere(),h=m>1.3}}function Gg(e){const t=[],n=e.nearest();n&&t.push({item:n,lit:n.y===0});for(const i of e.drops){if(i===n)continue;let r=i.y===0;if(r){const o=t.filter(({item:a})=>a.y===0&&Ye(i,a)<.6);if(o.some(({item:a})=>i.item===a.item))continue;r=!o.some(a=>a.lit)}t.push({item:i,lit:r})}return t}function Hg(e,t=Do(),n=ko(),i=Kc()){const r=uo(n,i),o=uo(n,i,"far"),a={axe:[],bat:[],lid:[]},s={axe:[],bat:[],lid:[]},l=["bat","axe","lid"];for(const c of l)for(const u of o[c].children){if(!(u instanceof ct))continue;const f=new Ot(u.geometry,u.material,Rc);f.instanceMatrix.setUsage(dc),a[c].push(f),e.add(f)}return c=>{const u={axe:0,bat:0,lid:0};for(const f of l)for(const d of a[f])d.count=0;for(const{item:f,lit:d}of Gg(c)){const h=u[f.item]++,_=s[f.item];if(!_[h]){const x=new Vt,v=new mc(new gc({map:t,transparent:!0,color:16751138,blending:An,opacity:.7,depthWrite:!1}));v.scale.set(1.13,.91,1);const M=r[f.item].clone();M.position.y=f.item==="lid"?0:-.32;const b=new Vt;b.add(M),x.add(b,v),_.push(x),e.add(x)}const g=_[h];g.visible=!0,g.position.set(f.x,.098+f.y,f.z);const[m,p]=g.children;if(p.visible=d,p.position.y=.137+.033*Math.sin(c.time*4),f.y===0?m.rotation.set(Math.PI/2,f.spin,0,"YXZ"):m.rotation.set(f.spin*.6,f.spin*.39,f.spin),m.visible=f.y>0||Ye(f,c.player)<=3.5,!m.visible){const x=m.children[0];x.updateWorldMatrix(!0,!1);for(const v of a[f.item])v.setMatrixAt(v.count++,x.matrixWorld)}}for(const f of l){for(let d=u[f];d<s[f].length;d++)s[f][d].visible=!1;for(const d of a[f])d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere())}}}function zg(){const e=new yi(1,1,1,2,.28),t=e.getAttribute("position");for(let n=0;n<t.count;n++){const i=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+Math.min(0,r)*1.12;t.setXYZ(n,i*a,r+.07*Math.cos(8*i)*Math.min(0,r),o*a)}return e.computeVertexNormals(),new Ot(e,new mt({specular:16774866,emissive:6369288,shininess:12}),96)}function Vg(e){const t=zg(),n=new Ot(new _c(1,1),new mt({specular:16762823,shininess:61}),920),i=new Ot(new nn,new mt({specular:16762456,shininess:38}),288),r=new mc(new gc({map:Do(),color:16763520,blending:An,transparent:!0,depthWrite:!1}));e.add(n,i,t,r);const o=new on,a=new Ie;return s=>{t.count=0,n.count=0,i.count=0,r.visible=!1;for(const l of s.bursts){const c=Oo(l),u=l.kind==="wood",f=l.kind==="spark",d=l.age,h=c?178:u?79:34,_=Je(913+Math.round(l.x*58+l.z*71)),g=Math.cos(l.angle),m=Math.sin(l.angle);d<.11&&(r.visible=!0,r.scale.setScalar(c?1.39:.72),r.material.opacity=.79-d*6,r.position.set(l.x-m*.18,l.y,l.z+g*.18));for(let p=0;p<h;p++){const x=Po(l)&&p%15===0,v=(_()-.61)*(c?14:7),M=_()*2.9-.68,b=(_()-.34)*6,R=.003+_()**4*(c?.021:.014),A=d+.018,P=l.x+(v*g-M*m)*A,S=l.z+(v*m+M*g)*A,T=l.y+b*A-A*A*6;if(T<.03||A>.81)continue;const C=x?t:u||f?i:n;C.count>=C.instanceMatrix.count||(o.position.set(P,T,S),x||u||f?(o.rotation.set(p+d*13,d*8,p+d*9),x?o.scale.set(.041,.059,.035).multiplyScalar(lt(1.65-d*3,.08,1)):o.scale.set(.006,.04+R*3,.007),a.set(u?13800274:x&&p%2?16773568:16764467)):(o.rotation.set(.24,l.angle,Math.atan2(b-12*A,v),"YXZ"),o.scale.set(R*(1+2.3*lt(1-5*d,0,1)),R,R),a.set(p%4===0?15862280:10289927)),o.updateMatrix(),C.setMatrixAt(C.count,o.matrix),C.setColorAt(C.count++,a))}}for(const l of[i,n,t])l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere())}}function qc(){return Ct(256,256,e=>{const t=Je(181);e.fillStyle="#700a0e";for(let n=0;n<190;n++){const i=t()*6.28,r=t()*115;e.beginPath(),e.arc(128+Math.cos(i)*r,128+Math.sin(i)*r,1+t()**3*(113-r)*.49,0,6.29),e.fill()}})}function Wg(e,t,n,i=qc()){const r=new tn(2.93,2.29).translate(-.15,.1,0),o=new yt({map:i,alphaTest:.3,transparent:!0,opacity:.67,depthWrite:!1}),a=new yt({map:n,alphaTest:.3,color:Io,transparent:!0,depthWrite:!1});a.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv.y = (vMapUv.y + ${Wt.length-1}. - instanceColor.b) / ${Wt.length}.;`),d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>","")};const s=[],l=new on;let c=0,u=0,f;return d=>{if(d.corpses!==f||d.corpses.length<c){f=d.corpses,c=u=0;for(const{bodies:h,pools:_}of s)h.count=_.count=0}for(;c<d.corpses.length;){const h=d.corpses[c++];if(ii(h))continue;const _=Math.floor(u/100),g=u++%100;if(!s[_]){const x=new Ot(t,a,100),v=new Ot(r,o,100);v.renderOrder=-3,x.renderOrder=-1/(_+1),s.push({bodies:x,pools:v}),e.add(x,v)}const{bodies:m,pools:p}=s[_];l.rotation.set(-Math.PI*.5,-h.angle,0,"YXZ"),m.setColorAt(g,new Ie(0,0,h.role)),m.instanceColor&&(m.instanceColor.needsUpdate=!0);for(const x of[m,p])l.position.set(h.x,x===m?No:.012,h.z),l.updateMatrix(),x.setMatrixAt(g,l.matrix),x.count=g+1,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}}function Xg(e,t){const n=new wo(12179455,2.71);n.position.set(-5,9,3),e.add(new hc(16770777,7557448,1.3),n);const i=Bg(e),r=Hg(e),o=Vg(e),a=wg(e),s=tg(e,qc()),l=kg(e,Ng(t));return c=>{i(c),r(c),o(c),a(c),s(c),l(c)}}class Kg extends Hf{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Zg(n)}),this.register(function(n){return new Qg(n)}),this.register(function(n){return new s1(n)}),this.register(function(n){return new c1(n)}),this.register(function(n){return new l1(n)}),this.register(function(n){return new e1(n)}),this.register(function(n){return new t1(n)}),this.register(function(n){return new n1(n)}),this.register(function(n){return new i1(n)}),this.register(function(n){return new jg(n)}),this.register(function(n){return new r1(n)}),this.register(function(n){return new Jg(n)}),this.register(function(n){return new a1(n)}),this.register(function(n){return new o1(n)}),this.register(function(n){return new Yg(n)}),this.register(function(n){return new f1(n)}),this.register(function(n){return new u1(n)})}load(t,n,i,r){const o=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Mi.extractUrlBase(t);a=Mi.resolveURL(c,this.path)}else a=Mi.extractUrlBase(t);this.manager.itemStart(t);const s=function(c){r?r(c):console.error(c),o.manager.itemError(t),o.manager.itemEnd(t)},l=new vc(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{o.parse(c,a,function(u){n(u),o.manager.itemEnd(t)},s)}catch(u){s(u)}},i,s)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,n,i,r){let o;const a={},s={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Yc){try{a[Ge.KHR_BINARY_GLTF]=new d1(t)}catch(f){r&&r(f);return}o=JSON.parse(a[Ge.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new w1(o,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[f.name]=f,a[f.name]=!0}if(o.extensionsUsed)for(let u=0;u<o.extensionsUsed.length;++u){const f=o.extensionsUsed[u],d=o.extensionsRequired||[];switch(f){case Ge.KHR_MATERIALS_UNLIT:a[f]=new $g;break;case Ge.KHR_DRACO_MESH_COMPRESSION:a[f]=new p1(o,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:a[f]=new h1;break;case Ge.KHR_MESH_QUANTIZATION:a[f]=new m1;break;default:d.indexOf(f)>=0&&s[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(s),c.parse(i,r)}parseAsync(t,n){const i=this;return new Promise(function(r,o){i.parse(t,n,r,o)})}}function qg(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Yg{constructor(t){this.parser=t,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,n=this.parser.json.nodes||[];for(let i=0,r=n.length;i<r;i++){const o=n[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const n=this.parser,i="light:"+t;let r=n.cache.get(i);if(r)return r;const o=n.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let c;const u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],It);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zf(u),c.distance=f;break;case"spot":c=new lc(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$t(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=n.createUniqueName(l.name||"light_"+t),r=Promise.resolve(c),n.cache.add(i,r),r}getDependency(t,n){if(t==="light")return this._loadLight(n)}createNodeAttachment(t){const n=this,i=this.parser,o=i.json.nodes[t],s=(o.extensions&&o.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return i._getNodeRef(n.cache,s,l)})}}class $g{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(t,n,i){const r=[];t.color=new Ie(1,1,1),t.opacity=1;const o=n.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],It),t.opacity=a[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(t,"map",o.baseColorTexture,hn))}return Promise.all(r)}}class jg{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){const r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(n.emissiveIntensity=o),Promise.resolve()}}class Zg{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(n.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&o.push(i.assignTexture(n,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(n,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(n,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new ut(s,s)}return Promise.all(o)}}class Qg{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return n.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class Jg{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(n.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&o.push(i.assignTexture(n,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(n.iridescenceIOR=a.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(n,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(o)}}class e1{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[];n.sheenColor=new Ie(0,0,0),n.sheenRoughness=0,n.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;n.sheenColor.setRGB(s[0],s[1],s[2],It)}return a.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&o.push(i.assignTexture(n,"sheenColorMap",a.sheenColorTexture,hn)),a.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(n,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(o)}}class t1{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(n.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&o.push(i.assignTexture(n,"transmissionMap",a.transmissionTexture)),Promise.all(o)}}class n1{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];n.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&o.push(i.assignTexture(n,"thicknessMap",a.thicknessTexture)),n.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return n.attenuationColor=new Ie().setRGB(s[0],s[1],s[2],It),Promise.all(o)}}class i1{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return n.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class r1{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];n.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&o.push(i.assignTexture(n,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return n.specularColor=new Ie().setRGB(s[0],s[1],s[2],It),a.specularColorTexture!==void 0&&o.push(i.assignTexture(n,"specularColorMap",a.specularColorTexture,hn)),Promise.all(o)}}class o1{constructor(t){this.parser=t,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return n.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&o.push(i.assignTexture(n,"bumpMap",a.bumpTexture)),Promise.all(o)}}class a1{constructor(t){this.parser=t,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:an}extendMaterialParams(t,n){const i=this.parser,r=i.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(n.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(n.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&o.push(i.assignTexture(n,"anisotropyMap",a.anisotropyTexture)),Promise.all(o)}}class s1{constructor(t){this.parser=t,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(t){const n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[this.name])return null;const o=r.extensions[this.name],a=n.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(t,o.source,a)}}class c1{constructor(t){this.parser=t,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(t){const n=this.name,i=this.parser,r=i.json,o=r.textures[t];if(!o.extensions||!o.extensions[n])return null;const a=o.extensions[n],s=r.images[a.source];let l=i.textureLoader;if(s.uri){const c=i.options.manager.getHandler(s.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}}class l1{constructor(t){this.parser=t,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(t){const n=this.name,i=this.parser,r=i.json,o=r.textures[t];if(!o.extensions||!o.extensions[n])return null;const a=o.extensions[n],s=r.images[a.source];let l=i.textureLoader;if(s.uri){const c=i.options.manager.getHandler(s.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}}class f1{constructor(t){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const n=this.parser.json,i=n.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(s){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,f=r.byteStride,d=new Uint8Array(s,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,d,r.mode,r.filter).then(function(h){return h.buffer}):a.ready.then(function(){const h=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(h),u,f,d,r.mode,r.filter),h})})}else return null}}class u1{constructor(t){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const n=this.parser.json,i=n.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=n.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==Gt.TRIANGLES&&c.mode!==Gt.TRIANGLE_STRIP&&c.mode!==Gt.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],l={};for(const c in a)s.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return s.length<1?null:(s.push(this.parser.createNodeMesh(t)),Promise.all(s).then(c=>{const u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,h=[];for(const _ of f){const g=new Kt,m=new ie,p=new si,x=new ie(1,1,1),v=new Ot(_.geometry,_.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,g.compose(m,p,x));for(const M in l)if(M==="_COLOR_0"){const b=l[M];v.instanceColor=new pc(b.array,b.itemSize,b.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&_.geometry.setAttribute(M,l[M]);on.prototype.copy.call(v,_),this.parser.assignFinalMaterial(v),h.push(v)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}}const Yc="glTF",hi=12,Ps={JSON:1313821514,BIN:5130562};class d1{constructor(t){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(t,0,hi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==Yc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-hi,o=new DataView(t,hi);let a=0;for(;a<r;){const s=o.getUint32(a,!0);a+=4;const l=o.getUint32(a,!0);if(a+=4,l===Ps.JSON){const c=new Uint8Array(t,hi+a,s);this.content=i.decode(c)}else if(l===Ps.BIN){const c=hi+a;this.body=t.slice(c,c+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class p1{constructor(t,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){const i=this.json,r=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,s={},l={},c={};for(const u in a){const f=po[u]||u.toLowerCase();s[f]=a[u]}for(const u in t.attributes){const f=po[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[t.attributes[u]],h=ei[d.componentType];c[f]=h.name,l[f]=d.normalized===!0}}return n.getDependency("bufferView",o).then(function(u){return new Promise(function(f,d){r.decodeDracoFile(u,function(h){for(const _ in h.attributes){const g=h.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}f(h)},s,c,It,d)})})}}class h1{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){return(n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0||(t=t.clone(),n.texCoord!==void 0&&(t.channel=n.texCoord),n.offset!==void 0&&t.offset.fromArray(n.offset),n.rotation!==void 0&&(t.rotation=n.rotation),n.scale!==void 0&&t.repeat.fromArray(n.scale),t.needsUpdate=!0),t}}class m1{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class $c extends Jf{constructor(t,n,i,r){super(t,n,i,r)}copySampleValue_(t){const n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r*3+r;for(let a=0;a!==r;a++)n[a]=i[o+a];return n}interpolate_(t,n,i,r){const o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,l=s*2,c=s*3,u=r-n,f=(i-n)/u,d=f*f,h=d*f,_=t*c,g=_-c,m=-2*h+3*d,p=h-d,x=1-m,v=p-d+f;for(let M=0;M!==s;M++){const b=a[g+M+s],R=a[g+M+l]*u,A=a[_+M+s],P=a[_+M]*u;o[M]=x*b+v*R+m*A+p*P}return o}}const g1=new si;class _1 extends $c{interpolate_(t,n,i,r){const o=super.interpolate_(t,n,i,r);return g1.fromArray(o).normalize().toArray(o),o}}const Gt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ei={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Us={9728:kn,9729:Qt,9984:Ks,9985:Yi,9986:mi,9987:xn},Ds={33071:Xs,33648:bo,10497:Rn},Br={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},po={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v1={CUBICSPLINE:void 0,LINEAR:Tc,STEP:Zf},Gr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M1(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new xc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),e.DefaultMaterial}function Dn(e,t,n){for(const i in n.extensions)e[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i])}function $t(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function x1(e,t,n){let i=!1,r=!1,o=!1;for(let c=0,u=t.length;c<u;c++){const f=t[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(e);const a=[],s=[],l=[];for(let c=0,u=t.length;c<u;c++){const f=t[c];if(i){const d=f.POSITION!==void 0?n.getDependency("accessor",f.POSITION):e.attributes.position;a.push(d)}if(r){const d=f.NORMAL!==void 0?n.getDependency("accessor",f.NORMAL):e.attributes.normal;s.push(d)}if(o){const d=f.COLOR_0!==void 0?n.getDependency("accessor",f.COLOR_0):e.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(l)]).then(function(c){const u=c[0],f=c[1],d=c[2];return i&&(e.morphAttributes.position=u),r&&(e.morphAttributes.normal=f),o&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function S1(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){const n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function E1(e){let t;const n=e.extensions&&e.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(n?t="draco:"+n.bufferView+":"+n.indices+":"+Hr(n.attributes):t=e.indices+":"+Hr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)t+=":"+Hr(e.targets[i]);return t}function Hr(e){let t="";const n=Object.keys(e).sort();for(let i=0,r=n.length;i<r;i++)t+=n[i]+":"+e[n[i]]+";";return t}function ho(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T1(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const b1=new Kt;class w1{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new qg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,o=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const l=s.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,o=s.indexOf("Firefox")>-1,a=o?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||o&&a<98?this.textureLoader=new Ro(this.options.manager):this.textureLoader=new Vf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){const i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Dn(o,s,r),$t(s,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(const l of s.scenes)l.updateMatrixWorld();t(s)})}).catch(n)}_markDefs(){const t=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=n.length;r<o;r++){const a=n[r].joints;for(let s=0,l=a.length;s<l;s++)t[a[s]].isBone=!0}for(let r=0,o=t.length;r<o;r++){const a=t[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,n){n!==void 0&&(t.refs[n]===void 0&&(t.refs[n]=t.uses[n]=0),t.refs[n]++)}_getNodeRef(t,n,i){if(t.refs[n]<=1)return i;const r=i.clone(),o=(a,s)=>{const l=this.associations.get(a);l!=null&&this.associations.set(s,l);for(const[c,u]of a.children.entries())o(u,s.children[c])};return o(i,r),r.name+="_instance_"+t.uses[n]++,r}_invokeOne(t){const n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){const r=t(n[i]);if(r)return r}return null}_invokeAll(t){const n=Object.values(this.plugins);n.unshift(this);const i=[];for(let r=0;r<n.length;r++){const o=t(n[r]);o&&i.push(o)}return i}getDependency(t,n){const i=t+":"+n;let r=this.cache.get(i);if(!r){switch(t){case"scene":r=this.loadScene(n);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(n)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(n)});break;case"accessor":r=this.loadAccessor(n);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(n)});break;case"buffer":r=this.loadBuffer(n);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(n)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(n)});break;case"skin":r=this.loadSkin(n);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(n)});break;case"camera":r=this.loadCamera(n);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,n)}),!r)throw new Error("Unknown type: "+t);break}this.cache.add(i,r)}return r}getDependencies(t){let n=this.cache.get(t);if(!n){const i=this,r=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(r.map(function(o,a){return i.getDependency(t,a)})),this.cache.add(t,n)}return n}loadBuffer(t){const n=this.json.buffers[t],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(o,a){i.load(Mi.resolveURL(n.uri,r.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){const n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(i){const r=n.byteLength||0,o=n.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(t){const n=this,i=this.json,r=this.json.accessors[t];if(r.bufferView===void 0&&r.sparse===void 0){const a=Br[r.type],s=ei[r.componentType],l=r.normalized===!0,c=new s(r.count*a);return Promise.resolve(new pn(c,a,l))}const o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(a){const s=a[0],l=Br[r.type],c=ei[r.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=r.byteOffset||0,h=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let g,m;if(h&&h!==f){const p=Math.floor(d/h),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count;let v=n.cache.get(x);v||(g=new c(s,p*h,r.count*h/u),v=new Wf(g,h/u),n.cache.add(x,v)),m=new Qf(v,l,d%h/u,_)}else s===null?g=new c(r.count*l):g=new c(s,d,r.count*l),m=new pn(g,l,_);if(r.sparse!==void 0){const p=Br.SCALAR,x=ei[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,b=new x(a[1],v,r.sparse.count*p),R=new c(a[2],M,r.sparse.count*l);s!==null&&(m=new pn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=b.length;A<P;A++){const S=b[A];if(m.setX(S,R[A*l]),l>=2&&m.setY(S,R[A*l+1]),l>=3&&m.setZ(S,R[A*l+2]),l>=4&&m.setW(S,R[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(t){const n=this.json,i=this.options,o=n.textures[t].source,a=n.images[o];let s=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(s=l)}return this.loadTextureImage(t,o,s)}loadTextureImage(t,n,i){const r=this,o=this.json,a=o.textures[t],s=o.images[n],l=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(n,i).then(function(u){u.flipY=!1,u.name=a.name||s.name||"",u.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(u.name=s.uri);const d=(o.samplers||{})[a.sampler]||{};return u.magFilter=Us[d.magFilter]||Qt,u.minFilter=Us[d.minFilter]||xn,u.wrapS=Ds[d.wrapS]||Rn,u.wrapT=Ds[d.wrapT]||Rn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kn&&u.minFilter!==Qt,r.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,n){const i=this,r=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());const a=r.images[t],s=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=s.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(f){return new Promise(function(d,h){let _=d;n.isImageBitmapLoader===!0&&(_=function(g){const m=new no(g);m.needsUpdate=!0,d(m)}),n.load(Mi.resolveURL(f,o.path),_,void 0,h)})}).then(function(f){return c===!0&&s.revokeObjectURL(l),$t(f,a),f.userData.mimeType=a.mimeType||T1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=u,u}assignTexture(t,n,i,r){const o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const l=o.associations.get(a);a=o.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),o.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),t[n]=a,a})}assignFinalMaterial(t){const n=t.geometry;let i=t.material;const r=n.attributes.tangent===void 0,o=n.attributes.color!==void 0,a=n.attributes.normal===void 0;if(t.isPoints){const s="PointsMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new Xf,Sr.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(s,l)),i=l}else if(t.isLine){const s="LineBasicMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new Mc,Sr.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(s,l)),i=l}if(r||o||a){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),o&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=i.clone(),o&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return xc}loadMaterial(t){const n=this,i=this.json,r=this.extensions,o=i.materials[t];let a;const s={},l=o.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){const f=r[Ge.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(s,o,n))}else{const f=o.pbrMetallicRoughness||{};if(s.color=new Ie(1,1,1),s.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],It),s.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(n.assignTexture(s,"map",f.baseColorTexture,hn)),s.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,s.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(n.assignTexture(s,"metalnessMap",f.metallicRoughnessTexture)),c.push(n.assignTexture(s,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,s)})))}o.doubleSided===!0&&(s.side=At);const u=o.alphaMode||Gr.OPAQUE;if(u===Gr.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===Gr.MASK&&(s.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==yt&&(c.push(n.assignTexture(s,"normalMap",o.normalTexture)),s.normalScale=new ut(1,1),o.normalTexture.scale!==void 0)){const f=o.normalTexture.scale;s.normalScale.set(f,f)}if(o.occlusionTexture!==void 0&&a!==yt&&(c.push(n.assignTexture(s,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==yt){const f=o.emissiveFactor;s.emissive=new Ie().setRGB(f[0],f[1],f[2],It)}return o.emissiveTexture!==void 0&&a!==yt&&c.push(n.assignTexture(s,"emissiveMap",o.emissiveTexture,hn)),Promise.all(c).then(function(){const f=new a(s);return o.name&&(f.name=o.name),$t(f,o),n.associations.set(f,{materials:t}),o.extensions&&Dn(r,f,o),f})}createUniqueName(t){const n=Kf.sanitizeNodeName(t||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(t){const n=this,i=this.extensions,r=this.primitiveCache;function o(s){return i[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,n).then(function(l){return Is(l,s,n)})}const a=[];for(let s=0,l=t.length;s<l;s++){const c=t[s],u=E1(c),f=r[u];if(f)a.push(f.promise);else{let d;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=Is(new yn,c,n),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const n=this,i=this.json,r=this.extensions,o=i.meshes[t],a=o.primitives,s=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?M1(this.cache):this.getDependency("material",a[l].material);s.push(u)}return s.push(n.loadGeometries(a)),Promise.all(s).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let h=0,_=u.length;h<_;h++){const g=u[h],m=a[h];let p;const x=c[h];if(m.mode===Gt.TRIANGLES||m.mode===Gt.TRIANGLE_STRIP||m.mode===Gt.TRIANGLE_FAN||m.mode===void 0)p=o.isSkinnedMesh===!0?new Sc(g,x):new ct(g,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Gt.TRIANGLE_STRIP?p.geometry=bs(p.geometry,fc):m.mode===Gt.TRIANGLE_FAN&&(p.geometry=bs(p.geometry,io));else if(m.mode===Gt.LINES)p=new Ao(g,x);else if(m.mode===Gt.LINE_STRIP)p=new qf(g,x);else if(m.mode===Gt.LINE_LOOP)p=new Yf(g,x);else if(m.mode===Gt.POINTS)p=new $f(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&S1(p,o),p.name=n.createUniqueName(o.name||"mesh_"+t),$t(p,o),m.extensions&&Dn(r,p,m),n.assignFinalMaterial(p),f.push(p)}for(let h=0,_=f.length;h<_;h++)n.associations.set(f[h],{meshes:t,primitives:h});if(f.length===1)return o.extensions&&Dn(r,f[0],o),f[0];const d=new Vt;o.extensions&&Dn(r,d,o),n.associations.set(d,{meshes:t});for(let h=0,_=f.length;h<_;h++)d.add(f[h]);return d})}loadCamera(t){let n;const i=this.json.cameras[t],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?n=new bn(Gn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(n=new sc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(n.name=this.createUniqueName(i.name)),$t(n,i),Promise.resolve(n)}loadSkin(t){const n=this.json.skins[t],i=[];for(let r=0,o=n.joints.length;r<o;r++)i.push(this._loadNodeShallow(n.joints[r]));return n.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",n.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const o=r.pop(),a=r,s=[],l=[];for(let c=0,u=a.length;c<u;c++){const f=a[c];if(f){s.push(f);const d=new Kt;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[c])}return new Ec(s,l)})}loadAnimation(t){const n=this.json,i=this,r=n.animations[t],o=r.name?r.name:"animation_"+t,a=[],s=[],l=[],c=[],u=[];for(let f=0,d=r.channels.length;f<d;f++){const h=r.channels[f],_=r.samplers[h.sampler],g=h.target,m=g.node,p=r.parameters!==void 0?r.parameters[_.input]:_.input,x=r.parameters!==void 0?r.parameters[_.output]:_.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),s.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(_),u.push(g))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){const d=f[0],h=f[1],_=f[2],g=f[3],m=f[4],p=[];for(let v=0,M=d.length;v<M;v++){const b=d[v],R=h[v],A=_[v],P=g[v],S=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const T=i._createAnimationTracks(b,R,A,P,S);if(T)for(let C=0;C<T.length;C++)p.push(T[C])}const x=new jf(o,void 0,p);return $t(x,r),x})}createNodeMesh(t){const n=this.json,i=this,r=n.nodes[t];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){const a=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let l=0,c=r.weights.length;l<c;l++)s.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(t){const n=this.json,i=this,r=n.nodes[t],o=i._loadNodeShallow(t),a=[],s=r.children||[];for(let c=0,u=s.length;c<u;c++)a.push(i.getDependency("node",s[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(a),l]).then(function(c){const u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,b1)});for(let h=0,_=f.length;h<_;h++)u.add(f[h]);return u})}_loadNodeShallow(t){const n=this.json,i=this.extensions,r=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=n.nodes[t],a=o.name?r.createUniqueName(o.name):"",s=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&s.push(l),o.camera!==void 0&&s.push(r.getDependency("camera",o.camera).then(function(c){return r._getNodeRef(r.cameraCache,o.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){s.push(c)}),this.nodeCache[t]=Promise.all(s).then(function(c){let u;if(o.isBone===!0?u=new ao:c.length>1?u=new Vt:c.length===1?u=c[0]:u=new on,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(o.name&&(u.userData.name=o.name,u.name=a),$t(u,o),o.extensions&&Dn(i,u,o),o.matrix!==void 0){const f=new Kt;f.fromArray(o.matrix),u.applyMatrix4(f)}else o.translation!==void 0&&u.position.fromArray(o.translation),o.rotation!==void 0&&u.quaternion.fromArray(o.rotation),o.scale!==void 0&&u.scale.fromArray(o.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(o.mesh!==void 0&&r.meshCache.refs[o.mesh]>1){const f=r.associations.get(u);r.associations.set(u,{...f})}return r.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const n=this.extensions,i=this.json.scenes[t],r=this,o=new Vt;i.name&&(o.name=r.createUniqueName(i.name)),$t(o,i),i.extensions&&Dn(n,o,i);const a=i.nodes||[],s=[];for(let l=0,c=a.length;l<c;l++)s.push(r.getDependency("node",a[l]));return Promise.all(s).then(function(l){for(let u=0,f=l.length;u<f;u++)o.add(l[u]);const c=u=>{const f=new Map;for(const[d,h]of r.associations)(d instanceof Sr||d instanceof no)&&f.set(d,h);return u.traverse(d=>{const h=r.associations.get(d);h!=null&&f.set(d,h)}),f};return r.associations=c(o),o})}_createAnimationTracks(t,n,i,r,o){const a=[],s=t.name?t.name:t.uuid,l=[];gn[o.path]===gn.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(s);let c;switch(gn[o.path]){case gn.weights:c=Fa;break;case gn.rotation:c=ka;break;case gn.translation:case gn.scale:c=Oa;break;default:i.itemSize===1?c=Fa:c=Oa;break}const u=r.interpolation!==void 0?v1[r.interpolation]:Tc,f=this._getArrayFromAccessor(i);for(let d=0,h=l.length;d<h;d++){const _=new c(l[d]+"."+gn[o.path],n.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){const i=ho(n.constructor),r=new Float32Array(n.length);for(let o=0,a=n.length;o<a;o++)r[o]=n[o]*i;n=r}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const r=this instanceof ka?_1:$c;return new r(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function R1(e,t,n){const i=t.attributes,r=new eu;if(i.POSITION!==void 0){const s=n.json.accessors[i.POSITION],l=s.min,c=s.max;if(l!==void 0&&c!==void 0){if(r.set(new ie(l[0],l[1],l[2]),new ie(c[0],c[1],c[2])),s.normalized){const u=ho(ei[s.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const s=new ie,l=new ie;for(let c=0,u=o.length;c<u;c++){const f=o[c];if(f.POSITION!==void 0){const d=n.json.accessors[f.POSITION],h=d.min,_=d.max;if(h!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(_[2]))),d.normalized){const g=ho(ei[d.componentType]);l.multiplyScalar(g)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const a=new tu;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=a}function Is(e,t,n){const i=t.attributes,r=[];function o(a,s){return n.getDependency("accessor",a).then(function(l){e.setAttribute(s,l)})}for(const a in i){const s=po[a]||a.toLowerCase();s in e.attributes||r.push(o(i[a],s))}if(t.indices!==void 0&&!e.index){const a=n.getDependency("accessor",t.indices).then(function(s){e.setIndex(s)});r.push(a)}return st.workingColorSpace!==It&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),$t(e,t),R1(e,t,n),Promise.all(r).then(function(){return t.targets!==void 0?x1(e,t.targets,n):e})}const A1=""+new URL("boxer-BBr-8-79.glb",import.meta.url).href,Bo=new ie(1,0,0),ri=new ie(0,1,0),ir=new ie(0,0,1),y1=new ie(0,0,-1),jc=Math.atan(.35),mo=new ie(0,-.014,-.069),C1=new ie(-.022,.014,-.105),Zc=55,rr=.303,Ns=Math.tan(Zc*Math.PI/360),Xt=(e,t)=>new si().setFromAxisAngle(e,t);function Go(e){const t=Xt(ri,-jc).multiply(Xt(ir,Math.PI/2));return e==="axe"&&t.multiply(Xt(ri,-Math.PI/2)),{rotation:t,scale:e==="lid"?.6:.68}}function Ht(e,t,n){const i=lt((n-e)/(t-e),0,1);return i*i*(3-2*i)}const L1={hook:.28,upper:.31,hammer:.4,execute:.4},or={drive:0,load:0,carry:0,kick:0,turn:0,returning:0,wind:0,release:0};function P1(e){if(!e||!(e.age>=0&&e.age<e.end&&e.contact>0&&e.contact<e.end)||!Number.isFinite(e.end))return or;const{move:t,weapon:n}=e,i=n==="bat"||n==="axe",r=i?.4:t?L1[t]:e.hand===-1?.07:.2,o=Math.min(1,e.age/e.contact),a=e.end-e.contact,s=e.hit?Math.min(wn,a*.25):0,l=Math.max(0,(e.age-e.contact-s)/(a-s)),c=Ht(i?.26:t?.19:.11,1,l),u=Ht(0,r,o),f=(Math.max(0,o-r)/(1-r))**(t?1.36:i?1.65:1.54),d=f*(1-c),h=u*(1-f),_=n==="bat"&&t!=="execute"?.57:i?.34:t?.16:0,g=Ht(0,i?.29:.2,l)*(1-c)*(e.hit?_:1),m=e.hit?Ht(0,.14,l)*(1-Ht(.14,.46,l)):0,p=Ht(r*.52,.96,o)*(1-Ht(.17,.97,l));return{drive:d,load:h,carry:g,kick:m,turn:p,returning:Math.sin(c*Math.PI),wind:u,release:c}}function U1(e,t,n){const i=e.attack,r=i?.weapon,o=i?.move==="execute",a=i?.move?!o:i?.hand===1&&r!=="bat",s={ray:new ie(-.05,o?-.22:a?.16:-.085,-1),range:o?1.1:1.8};if(!i)return s;const l=!i.aim&&n===i.hand&&i.age<i.contact&&r?e.targets(r).at(-1):void 0,c=l?{x:l.x,y:o?1.05:a?1.59:1.19,z:l.z}:i.aim;if(!c)return s;const u=new ie(c.x,c.y,c.z).project(t);return!Number.isFinite(u.x+u.y+u.z)||u.z>1||u.z<-1?s:{ray:new ie(lt(i.hand*u.x*t.aspect*Ns,-.72,.72),lt(u.y,-1,1)*Ns,-1),range:Math.hypot(c.x-e.player.x,c.z-e.player.z)}}function Qc(e,t,n,i,r){const a=t.clone().sub(e),s=a.length(),l=Math.min(s,.323+n-.011);a.normalize(),l<s&&t.copy(e).addScaledVector(a,l);const c=(.323**2-n**2+l*l)/(2*l),u=Math.sqrt(Math.max(0,.323**2-c**2)),f=new ie(i,-1+r,.12);return f.addScaledVector(a,-f.dot(a)).normalize(),e.clone().addScaledVector(a,c).addScaledVector(f,u)}function go(e,t){const n=t.clone().addScaledVector(e,-t.dot(e)).normalize().negate(),i=e.clone().negate(),r=new ie().crossVectors(n,i);return new si().setFromRotationMatrix(new Kt().makeBasis(i,r,n)).multiply(Xt(ri,jc))}function D1(e,t,n,i){const r=e==="axe",o=r?Math.atan2(.286,.67):0,a=(r?Math.hypot(.286,.67):.758)*Go(e).scale,s=t.clone().normalize(),l=n.dot(s),c=l+Math.sqrt(Math.max(0,a**2-n.lengthSq()+l**2)),u=s.multiplyScalar(c).sub(n).normalize();i.addScaledVector(u,-u.dot(i)).normalize();const f=u.clone().multiplyScalar(Math.cos(o)).addScaledVector(i,-Math.sin(o));return go(f,i)}function I1(e,t,{ray:n,range:i},r,o,a,s){const{drive:l,load:c,kick:u,carry:f,returning:d,release:h,turn:_}=r;let g=.53+.59*_+.15*d,m=0;const p=o==="hook",x=o==="upper",v=o==="hammer",M=o==="execute",b=v||M,R=o?(M?.399:v?.48:.413)+.046*Math.min(i,2):lt(.46+.089*i,.55,.657);if(t.lerp(n.normalize().multiplyScalar(R),l),o){const H=4*l*(1-l)*(1-h);p?(t.x+=.089*c+.084*H-.138*f,t.y+=.178*c+.027*H,t.z+=.043*c-.038*H,g+=.65*_,m=1.45*_+.57*c,s-=.82*_):x?(t.x+=.025*c-.063*H-.036*f,t.y+=-.028*c-.092*H+.122*f,t.z+=.009*c+.008*H,g-=1.08*_,s-=2.45*_+.6*c):(t.x+=(v?.086:-.101)*c+(v?.05:-.013)*H-(v?.103:.025)*f,t.y+=(v?.34:.362)*c+.089*H-.135*f,t.z+=.04*c-.047*H,g+=(v?.2:-.65)*_,m=2.58*_+1.04*c,s-=(v?1.66:.77)*_+.48*c),t.x+=.075*d,t.y+=(b?-.086:-.038)*d+(x?-.03:.029)*u,t.z+=.062*u+.029*d-.022*f}else t.x+=c*(a?.048:.017)+.041*d-.028*f,t.y+=c*(a?-.017:.006)+.013*u-.021*d+.012*f,t.z+=c*(a?.044:.014)+.042*u-.032*f+.016*d;const A=Xt(ir,s),P=C1.clone().multiplyScalar(l),S=P.clone().addScaledVector(ir,-rr).applyQuaternion(A),T=S.length(),C=Qc(e,t,T,g,m),N=t.clone().sub(C).normalize(),F=new si().setFromUnitVectors(S.normalize(),N).multiply(A);t.sub(P.applyQuaternion(F));const O=F.clone().multiply(Xt(Bo,-.09*(1-l))).multiply(Xt(ri,.035*(1-l)));return{arm:F,elbow:C,rotation:O}}function N1(e,t,n,i,r){const o=e==="axe",{drive:a,load:s,kick:l,carry:c,returning:u,release:f,wind:d,turn:h}=i,_=r==="upper",g=r==="hammer",m=r==="execute",p=g||m;let x=1.28+h,v=o?2.3*h+.93*s:.96*h;_?(x-=1.84*h,v=-.74*h):p&&(x-=(m?1.82:.92)*h,v=2.87*h+.84*s);const M=new ie(o?.16:.09,.85,o?-.588:-.655).normalize(),b=go(M,new ie(-.51,.19,-1));if(i===or)return{rotation:b,flare:x,high:v};const R=.39*Math.min(0,n.x),A=new ie(o?.158:.166,o?.009:-.078,o?-.423:-.336),P=o?new ie(-.68,-1,-.21):new ie(-1,.27,-.14),S=o?new ie(.016,.248,.041):new ie(.066,.077,.022),T=o?new ie(-.068,-.251,.08):new ie(-.215-R,.102,.034),C=o?new ie(.16,.88,.47):new ie(.87,.44,-.21),N=(o?Bo:ri).clone();let F=o?-.76:.6;_?(P.set(-.52,1,-.27),A.set(.159,-.13,-.358),S.set(-.034,-.069,.018),T.set(-.114-R,.19,.015),C.set(.71,o?-.22:-.12,-.91),N.set(1,.43,0).normalize(),F=o?.5:.56):p&&(P.set(g?-.94:-.2,-1,-.28),A.set(g?.174:.093,o?.041:-.039,o?-.35:-.32),S.set(g?.05:-.138,m?.3:.266,.043),T.set(g?-.118-R:-.035,-.148,.052),C.set((g?.44:-.12)+(o?0:.23),.95,o?.29:.12),N.set(1,g?-.52:-.13,0).normalize(),F=o?-.65:-.72),A.x+=.39*n.x,A.y+=(p?.28:.39)*n.y;const O=D1(e,n,A,P),H=go(C.normalize(),new ie(-.44,0,-1));return b.slerp(H,d*(1-f)).slerp(O,a),o||(F*=1-.68*Ht(.18,.72,-n.x)),b.premultiply(Xt(N,F*(c-.15*l))),t.lerp(A,a).addScaledVector(S,s).addScaledVector(T,c),t.y+=.023*l-(p?.035:.089)*u,t.z+=.025*l+(p?-.034:.022)*u,{rotation:b,flare:x,high:v}}function O1(){let e,t=0,n=0;return i=>(e!==i||i.time<t?n=Number(i.guard):n=lt(n+(i.guard?13:-10)*(i.time-t),0,1),e=i,t=i.time,Ht(0,1,n))}function F1(e,t,n,i,r){const o=n===1,a=e.attack,s=P1(a),l=a?.hand===n&&s!==or,c=o?e.right:e.shield?"lid":null,u=l?a.weapon:c,f=a?.move,d=l?s:or,{drive:h,load:_,kick:g,carry:m,returning:p,turn:x}=d,v=l?0:s.turn,M=U1(e,t,n),{ray:b}=M,R=Math.sin(i*2.85+.53*n),A=e.player.walk,P=Math.sin(e.slip/.32*Math.PI),S=Math.sin(A)*n*.013+R*.004-P*e.side*n*.043,T=e.guard?Math.max(0,...e.bursts.map(W=>W.kind==="spark"?1-Ht(0,.15,W.age):0)):0,C=-.018*T+Math.sin(2*A)*.009+Math.cos(i*2.85)*.006-e.damage*.12+P*.033,N=f==="execute",F=f==="hammer"||N,O=f==="upper"?.046*s.load:N?.086*s.turn:0,H=new ie(.224-.062*x+.028*_-.019*v,-.178+(F?.15:.068)*x+(F?.11:0)*_+.02*v-O,.035-(f?.115:.068)*x+.036*_+.055*v+.018*g),B=new ie((o?.247:.227)+S-.123*r-.041*v,(o?-.165:-.145)+C+.111*r+.047*v-O,(o?-.422:-.459)+.03*r+.04*v),X=f||a?.weapon?v:0,G=Ht(0,.44,-b.x)*X;!l&&!u&&(B.x+=.03*s.load+.016*X+.147*G,B.y+=.038*s.load+(N?.056:-.02)*X,!f&&a?.weapon==="bat"&&(B.y-=.094*v),B.z+=.083*X+.079*G-.044*s.load);const ae=1-Ht(0,.79,r+.5*_+x+.59*v);if(!u){const W=-.09+.043*R+x*.37-.39*r-.19*v+.17*p;B.z+=.029*T;const Y=I1(H,B,M,d,l?f:void 0,o,W);return{item:u,shoulder:H,wrist:B,loose:ae,...Y}}let fe,we,de;if(u==="lid"){const W=f==="hook";if(B.set(.295+S-.077*r+(F?.167:.088)*X+.05*G,-.242+C+.075*r-.055*v,-.407-.066*r+.164*X),fe=Xt(ri,-.36+.33*r+(W?1.15:.53)*h-.46*X).multiply(Xt(Bo,.33-.24*r+(W?.07:.24)*h)).multiply(Xt(ir,-1.06)),de=0,W){const Y=Go(u),pe=new ie(0,.35,-.14).multiplyScalar(Y.scale).applyQuaternion(Y.rotation).add(mo);B.lerp(b.normalize().multiplyScalar(.565).sub(pe.applyQuaternion(fe)),h),B.x+=.089*_-.104*m,B.y+=.073*_,de=.83*x}else B.lerp(b.multiplyScalar(.523).add(new ie(.104,-.041,.028)),h);B.z+=.029*_-.043*m+.051*g,we=.1+(W?.92*x:0)}else{const W=new ie(.281+S-.059*r+.054*v,-.147+C+.054*r+.024*v,-.467+.084*v),Y=N1(u,W,b,d,f);fe=Y.rotation,we=Y.flare,de=Y.high,B.copy(W).sub(mo.clone().applyQuaternion(fe))}B.z+=.029*T;const Ve=Qc(H,B,rr,we,de),qe=B.clone().sub(Ve).normalize(),He=new si().setFromUnitVectors(y1.clone().applyQuaternion(fe),qe).multiply(fe);return{item:u,rotation:fe,arm:He,elbow:Ve,shoulder:H,wrist:B,loose:ae}}function zr(e){const t=e==="linen",n=Je(t?400:919),i=768,r=Ct(i,i,o=>{o.fillStyle=t?"#ded2be":e==="skin"?"#c47e5d":"#b87355",o.fillRect(0,0,i,i);for(let a=0;a<1800;a++){const s=n()*i,l=n()*i,c=n()**3*69+3,u=o.createRadialGradient(s,l,0,s,l,c);u.addColorStop(0,["#1b08051d","#ffbc831f","#73101822","#5444311e"][a%4]),u.addColorStop(1,"#3a0c0900"),o.fillStyle=u,o.fillRect(s-c,l-c,2*c,2*c)}for(let a=0;a<6e3;a++){const s=n()*i,l=n()*i;o.fillStyle=a%2?"#fcebdb44":"#3f0b0661",o.fillRect(s,l,n()*2,n()*2)}if(t)for(let a=0;a<i;a+=3){o.fillStyle=a%2?"#20131563":"#20131541",o.fillRect(a,0,1,i),o.fillRect(0,a,i,1),o.fillStyle="#fffffc5f",o.fillRect(0,a+1,i,1);for(let s=0;s<i;s+=6)o.fillRect(s+a%2*3,a,1.6,2)}for(let a=0;a<(t?4200:e==="skin"?1e3:4900);a++){const s=n()*i,l=n()*i,c=3+27*n()**2;o.strokeStyle=t?a%2?"#31190c41":"#ffebcf60":"#240f0b55",o.lineWidth=n()*1.24+.4,o.beginPath(),o.moveTo(s,l),t?o.lineTo(s+c,l+n()*3-1.5):o.quadraticCurveTo(s+n()*9,l+2,s+c*.35,l+c*(e==="skin"?.26:1)),o.stroke()}for(let a=0;a<(t?73:24);a++){const s=n()*i,l=n()*i,c=n()**2*(t?13:4);o.fillStyle=a%3?"#30161389":"#661012a4";for(let u=0;u<52;u++)o.beginPath(),o.arc(s+n()**2*62,l+n()**2*41,n()**5*c+.6,0,6.29),o.fill()}dr(o,t?71:58)});return r.wrapS=r.wrapT=Rn,new mt({vertexColors:!0,map:r,bumpMap:r,bumpScale:t?1.28:1.83,specularMap:r,specular:t?9537147:12560291,shininess:t?18:62})}function k1(){return{cuff:zr("linen"),forearm:zr("forearm"),skin:zr("skin"),nail:new mt({vertexColors:!0,color:12288107,shininess:28}),rain:new mt({color:10247750,specular:16777215,shininess:11})}}function Vr(e,t,n){const i=Je(n),r=e.geometry.getAttribute("position"),o=e.geometry.getAttribute("normal"),a=e.geometry.morphAttributes.position?.[0],s=Array.from({length:r.count},(d,h)=>h).filter(d=>r.getZ(d)<.237&&(!a||a.getY(d)===0&&a.getZ(d)===0)),l=new Ot(new _c(1),t,n===313?320:158),c=new on,u=new ie,f=new ie(0,0,1);for(let d=0;d<l.count;d++){const h=s[Math.floor(i()*s.length)],_=53e-5+.00154*i()**3;u.fromBufferAttribute(o,h),c.position.fromBufferAttribute(r,h),c.quaternion.setFromUnitVectors(f,u),c.scale.set(_,_*(1+i()*.5),_*.64),c.updateMatrix(),l.setMatrixAt(d,c.matrix)}e.add(l)}const B1=new ie(0,0,1);function G1(e){const t=e.geometry;if(!t.hasAttribute("skinWeight")){const o=t.getAttribute("position"),a=[],s=[];for(let l=0;l<o.count;l++){const c=o.getZ(l)-rr,u=Gn.smoothstep(c,-.065,.065);a.push(0,1,0,0),s.push(1-u,u,0,0)}t.setAttribute("skinIndex",new cc(a,4)),t.setAttribute("skinWeight",new Jt(s,4))}const n=new Sc(t,e.material),i=new ao,r=new ao;return r.position.z=rr,i.add(r),n.add(i),n.bind(new Ec([i,r])),n.frustumCulled=!1,{forearm:n,upper:r}}function Os(e,t,n){e.add(t);for(const i of[e,t]){const r=i.geometry;if(!r.morphAttributes.position){const o=r.getAttribute("position"),a=new pn(new Float32Array(o.count*3),3);for(let s=0;s<o.count;s++){const l=-o.getY(s),u=Gn.smoothstep(-o.getZ(s),.036,.079)*Gn.smoothstep(l,.001,.026),f=u*Gn.smoothstep(l,.025,.041);n?a.setXYZ(s,0,-.003*f,0):a.setXYZ(s,-.003*f,-.005*f,-.007*u)}r.morphAttributes.position=[a],r.morphTargetsRelative=!0}i.updateMorphTargets()}return i=>{e.morphTargetInfluences&&t.morphTargetInfluences&&(e.morphTargetInfluences[0]=t.morphTargetInfluences[0]=i)}}function Fs(e,t,n,i,r){function o(p,x){const v=t.getObjectByName(p);if(!v?.isMesh||!v.geometry.hasAttribute("color"))throw Error(`Модель рук — ${p}`);const M=v.clone();return M.material=x,M}const a=new Vt,s=new Vt,{forearm:l,upper:c}=G1(o("Forearm",i.forearm));l.add(o("Cuff",i.cuff));const u=o("Fist",i.skin),f=o("Grip",i.skin),d=Os(u,o("FistNail",i.nail),!1),h=Os(f,o("GripNail",i.nail),!0);Vr(l,i.rain,313),Vr(u,i.rain,723),Vr(f,i.rain,673),s.add(u,f,o("Strap",i.cuff));const _=r===1?["bat","axe"]:["lid"];for(const p of _){const x=n[p],{scale:v,rotation:M}=Go(p);x.scale.setScalar(v),x.position.copy(mo),x.quaternion.copy(M),s.add(x)}a.scale.x=r,a.add(l,s),e.add(a);let g,m=0;return(p,x,v,M)=>{const b=F1(x,p,r,v,M);for(const S of _)n[S].visible=S===b.item;f.visible=!!b.item,u.visible=!b.item;const R=x.time-m,A=x.attack?.hand===r&&x.attack.age>=x.attack.contact;if(g===x&&!A&&!R&&x.time>0)return;if(g===x&&R>0&&!A){const S=b.wrist.distanceTo(s.position),T=s.quaternion.angleTo(b.rotation),C=Math.max(S/(R*7.6),T/(R*27));C>1&&(b.wrist.lerp(s.position,1-1/C),b.rotation.slerp(s.quaternion,1-1/C),b.arm.slerp(l.quaternion,1-1/C))}b.item?h(b.loose):d(b.loose),m=x.time,g=x;const P=b.shoulder.clone().sub(b.elbow).normalize().applyQuaternion(b.arm.clone().invert());c.quaternion.setFromUnitVectors(B1,P),s.position.copy(b.wrist),l.position.copy(b.wrist),l.quaternion.copy(b.arm),s.quaternion.copy(b.rotation)}}async function H1(){const{scene:e}=await new Kg().loadAsync(A1),t=new bc,n=new bn(Zc,16/9,.018,3),i=uo(),r=k1(),o=Fs(t,e,i,r,-1),a=Fs(t,e,i,r,1);t.add(new hc(16770773,9008527,.91));function s(u,f,d,h,_){const g=new wo(h,_);return g.position.set(u,f,d),t.add(g),g}s(-2,3,-5,10668799,7.3),s(3,2,1,16764083,1.23),s(-.5,2,4,16766404,.69),s(-4,2,-1,8694015,1.57);const l=s(4,1,-5,16724770,3.8),c=O1();return(u,f,d,h)=>{l.intensity=3.8+1.16*Math.sin(h*8),n.aspect=f.aspect,n.updateProjectionMatrix();const _=c(d);o(f,d,h,_),a(f,d,h,_),u.autoClear=!1,u.clearDepth(),u.render(t,n),u.autoClear=!0}}const z1=""+new URL("yard-school-DNOmioU4.webp",import.meta.url).href,V1=""+new URL("yard-sedan-DH-Pz2Bp.webp",import.meta.url).href,W1=""+new URL("yard-doors-CfCQXFoo.webp",import.meta.url).href,X1=""+new URL("yard-block-CZTTr2MM.webp",import.meta.url).href,K1=""+new URL("yard-road-DD02PCKi.webp",import.meta.url).href,q1=""+new URL("yard-weeds-KsKUibDK.webp",import.meta.url).href,Y1=""+new URL("yard-elm-DWqyhbZk.webp",import.meta.url).href,$1=""+new URL("yard-garage-DttUdZia.webp",import.meta.url).href,j1=""+new URL("yard-birch-DHszStka.webp",import.meta.url).href,Z1=""+new URL("yard-relay-CIMV-EtU.webp",import.meta.url).href,Q1=""+new URL("yard-surfaces-DgqS3xqP.webp",import.meta.url).href;function J1(e,{box:t,tube:n,post:i},r,o){const a=new xt,s=14.9,l=-21.8,c=3.12,u=.62,f=[[6,2,1,7,5,4,7,2,0,3],[7,5,0,1,3,2,6,4,5,7],[1,3,6,4,0,2,1,5,6,2]],d=Je(1717),h=10.6,_=.23,g=h-2*(h-u)/3;t(s+5.25,(h+g)/2,-6.36,9.96,h-g,30.88,4339002);for(const[M,b]of[[-12.44,18.72],[6.12,5.92]])t(s+5.25,g/2,M,9.96,g,b,2368299),t(s+5,u/2,M,10.03,u,b,4670027);t(s+5,g-.26,.04,10.06,.53,6.32,2630964);for(const M of[-1,1]){const b=.04+M*2.85;t(s+5,1.72,b,10,.5,.47,4798516),t(s+5,1.62,b,10,3.38,.46,2433323);for(const R of[15.15,19.5,23.54])i(R,b-M*.38,0,1.12,.106,6504252),i(R,b-M*.38,.87,1.04,.121,13745043)}for(const[M,b,R]of[[l,10,!1],[9.4,3,!0]])for(let A=0;A<b;A++){const P=M+A*c,S=(T,C,N=0)=>R?[s+c*A+T*c,C,M-N]:[s+N,C,P+T*c];for(let T=0;T<3;T++){if(!R&&(A===6||A===7)&&T===2)continue;const C=f[T][R?A+5:A],N=de=>(15+(C+de)*245.7)/1983,F=de=>(T+de)/3,O=de=>h-(h-u)*F(de),H=(de,Ve,qe,He,W,Y)=>{a.quad(S(de,O(qe),W),S(Ve,O(qe),W),S(Ve,O(He),W),S(de,O(He),W),N(de),F(qe),N(Ve),F(He),Y)},B=T===2?[.19,.22,.32]:[.28,.32,.43],X=[.15,.16,.17][T],G=[.83,.84,.85][T];H(0,1,0,X,0,B),H(0,1,G,1,0,B),H(0,.1,X,G,0,B),H(.91,1,X,G,0,B);const ae=(R?.58:1)*(.25+1.01*d()),fe=C===2||C===5||T===0&&C===7;H(.1,.91,X,G,_,fe?[.43,.58,.92]:[1.76*ae,1.08*ae,.87*ae]);const we=fe?4210500:9989193;for(const de of[.105,.54,.902])t(...S(de,O((X+G)/2),.166),R?.059:.112,O(X)-O(G),R?.112:.059,we);t(...S(.505,O(X+.133),.16),R?2.54:.12,.058,R?.12:2.54,we);for(const de of[.1,.91]){const Ve=de===.1?.063:.95;a.quad(S(de,O(X)),S(de,O(X),_),S(de,O(G),_),S(de,O(G)),N(Ve),F(X),N(de),F(G),[.16,.14,.15])}for(const de of[X,G])a.quad(S(.1,O(de)),S(.91,O(de)),S(.91,O(de),_),S(.1,O(de),_),N(.1),F(de-.03),N(.91),F(de),[.2,.18,.18]);t(...S(.505,O(G)-.022,.045),R?2.67:.45,.074,R?.45:2.67,9994869)}}a.lit(e,r,`
      vec3 viewDir=normalize(cameraPosition-place);
      float porch=exp(-length((place-vec3(14.9,3.8,-9.32))*vec3(1.,.51,.4)));
      float wet=exp(-abs(place.x-15.13)*100.);
      float sky=pow(1.-abs(viewDir.x),3.);
      diffuseColor.rgb*=vec3(.76,.81,.94)+vec3(3.,1.4,.51)*porch;
      diffuseColor.rgb+=vec3(.064,.103,.17)*(sky+.085)*wet;
      `);for(const M of[-21.55,-15.56,-6.18,3.13,9.16]){i(s-.15,M,.44,h,.143,5589325),n([s-.15,.44,M],[s-.4,.19,M],.15,6443866);for(let b=0;b<7;b++)i(s-.15,M,.56+1.55*b,.62+1.55*b,.174,9995641)}t(s+5,h,-6.2,10.55,.18,31.65,3222581),t(s+5,h+.128,-6.2,10.61,.08,31.69,8813427);for(const M of[-18,-11,-7.2,4.2])t(17,11,M,1.12,1.3,1.51,4141876);const m=-9.32;for(let M=0;M<6;M++){const b=11.26+M*.267,R=.14*(M+1);t((b+s)/2,R/2,m,s-b,R,5.77,6641492),t(b,R-.018,m,.081,.035,5.81,10717555)}t(14.55,2.4,m,.72,3.2,6.21,4470584);const p=new xt;p.quad([14.18,3.94,m-3.1],[14.18,3.94,m+3.1],[14.18,.83,m+3.1],[14.18,.83,m-3.1]),p.add(e,o),t(13.13,4.02,m,3.79,.31,6.74,4997184),t(13.08,4.19,m,3.99,.076,6.93,6640720);const x=Ct(768,96,M=>{M.fillStyle="#192127",M.fillRect(0,0,768,96),M.font="bold 68px Arial",M.fillStyle="#c9b69a",M.textAlign="center",M.fillText("Ш К О Л А   №  1 7",384,72),dr(M,43)}),v=new xt;v.quad([11.2,4.2,m-1.92],[11.2,4.2,m+1.92],[11.2,3.72,m+1.92],[11.2,3.72,m-1.92]),v.add(e,x);for(const M of[-1,1]){const b=m+M*2.7;i(12.88,b,.84,3.87,.21,7626838);for(let R=0;R<6;R++)i(11.37+R*.262,b,.14*(R+1),1.04+R*.14,.041,8812663);n([11.34,1.04,b],[12.88,1.86,b],.06,11509913)}}function e_(e,{box:t,post:n,tube:i},r,o,a){const s=new xt,l=new xt,c=Je(3214);for(const[p,x,v,M,b]of[[-15,-45,16.9,.39,28],[6,-55,22.1,-.39,18],[-35,-12,21,1.47,30],[-43,17,14.4,1.96,25],[-9,40,17.4,3.29,33],[20,35,22,2.9,25],[40,4,13,-1.47,29]]){const R=Math.cos(M),A=Math.sin(M),P=(O,H,B=0)=>[p+(O-.5)*b*R+B*A,H,x-(O-.5)*b*A+B*R];t(...P(.5,v*.5,-4.06),b,v,8,2041653,M);const S=[.38+c()*.12,.41+c()*.17,.54+c()*.19],T=Math.min(1,Math.round(v/3)/7),C=c()<.5?1-T:0,N=c()<.5,F=[0,.167,.262,.59,.682,1];N&&F.reverse();for(let O=0;O<5;O++){const H=N?1-F[O]:F[O],B=N?1-F[O+1]:F[O+1],X=O%2===0?0:1;if(s.quad(P(H,v,X),P(B,v,X),P(B,0,X),P(H,0,X),F[O],C,F[O+1],C+T,S),X)for(const G of[H,B])t(...P(G,v/2,.45),.072,v,1.14,2437448,M)}for(const O of[-.001,1.001])s.quad(P(O,v,0),P(O,v,-8),P(O,0,-8),P(O,0,0),.7,C,1,C+T,[.21,.24,.31]);t(...P(.5,v,-3.96),b+.21,.21,8.5,1581101,M);for(let O=0;O<7;O++){const H=(O+c()*.5)/7;if(t(...P(H,v+.35,-1.6),.61,.88,1.2,1580585,M),c()<.7){const[B,,X]=P(H,0,-2),G=v+1.64+c()*1.14;n(B,X,v,G,.066,1054755);for(const ae of[G,G-.48])i([B-.6,ae,X],[B+.6,ae,X],.059,1185574)}}}const u=s.add(e,r);u.material.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float lit=smoothstep(.028,.19,diffuseColor.r);
      vec2 window=floor(vMapUv*vec2(12.,7.));
      float curtains=fract(dot(window,vec2(.456,.832))+vColor.r*18.);
      diffuseColor.rgb*=mix(vec3(.28,.35,.47),vec3(4.1,3.5,2.6)*(.09+curtains*1.63),lit);
    `)};const f=new xt,d=(p,x)=>[p,x,-28+.31*(p-10)];f.quad(d(3.5,14.5),d(16.5,14.5),d(16.5,1),d(3.5,1),0,0,1,1,[.32,.34,.44]),f.add(e,a),t(11.45,7.3,-32.86,13.6,14.6,10,2501430,-.301),t(11.45,14.64,-32.86,14.04,.31,10.37,3487044,-.301);for(const p of[3.58,16.42]){const[,,x]=d(p,0);n(p,x+.17,0,14.56,.21,5724507)}const h=[];for(const[p,x,v,M,b,R]of[[-9.4,7.73,-15.65,14.81,9.91,-21.2],[-9.4,7.67,-15.65,-12.6,7.3,11.8],[9.6,8.33,12.27,-12.6,7.21,11.8]])for(const A of[1.31,1.84]){const P=S=>[p+(M-p)*S,x+(b-x)*S-4*S*(1-S)*A,v+(R-v)*S];for(let S=0;S<12;S++)h.push(...P(S/12),...P((S+1)/12))}const _=new yn;_.setAttribute("position",new Jt(h,3));const g=new Mc({color:658708,transparent:!0,opacity:.67,depthWrite:!1}),m=new Ao(_,g);m.renderOrder=-7,e.add(m);for(const[p,x,v,M]of[[-18,-9.6,1.43,14.1],[.5,23,3.29,8],[12,-22.5,-.42,9.7]]){const b=(A,P,S=0)=>[p+Math.cos(v)*A*M+Math.sin(v)*S,P,x-Math.sin(v)*A*M+Math.cos(v)*S];t(...b(0,1.56,-2.36),M,3.12,4.68,3224388,v),t(...b(0,3.14,-2.36),M+.25,.13,5.08,4409697,v),l.quad(b(-.5,3.1),b(.5,3.1),b(.5,0),b(-.5,0),0,0,x>0?.6:1,1,[.71,.76,.9]);const R=x>0?3:5;for(let A=0;A<=R;A++){const[P,,S]=b(A/R-.5,0);n(P,S,0,3.1,.088,4405569)}}l.lit(e,o,`
    float lamp=min(distance(place,vec3(9.08,4.17,-19.34)),distance(place,vec3(-14.45,3.91,-3.76)));
    diffuseColor.rgb*=vec3(.71,.81,1.)+vec3(4.,2.,.41)*exp(-.51*max(0.,lamp-3.));
    diffuseColor.rgb*=.21+.79*smoothstep(.0,1.35,place.y);
  `)}const ks=10.63,ar=11.57,t_=[[-6.3,-10.7],[6.3,-10.7],[-5.6,10.5],[5.6,10.5],[-9.6,0],[9.6,0]],zi=1.58;function Ho(){const e=[];for(const t of[-1,1])for(const n of[!1,!0]){const i=(s,l=0)=>n?[t*(ks+l),s]:[s,t*(ar+l)],r=n?ar:ks,o=t_.filter(([s,l])=>n?l===0&&s*t>0:l*t>0).map(([s,l])=>n?l:s);let a=-r;for(const s of[...o,r+zi]){const l=s-zi,c=Math.ceil((l-a)/3.45);for(let u=0;u<c;u++)e.push({a:i(a+(l-a)*u/c),b:i(a+(l-a)*(u+1)/c),gate:!1});if(s<r){const u=s+Math.sign(s||t)*zi;e.push({a:i(u),b:i(u+Math.sign(s||t)*.6,1.97),gate:!0})}a=s+zi}}return e}function Bs(e){const t=Ct(256,256,n=>{const i=Je(1071);n.lineCap="round";for(let r=0;r<=4;r++)for(let o=0;o<=4;o++){const a=r*64,s=o*64;for(const l of[!0,!1]){const c=(i()-.5)*(e?10:4),u=i();for(const[f,d]of[[e?6:8,e?"#654c43":"#191c27"],[e?3.7:4,e?u>.23?"#cab89b":"#927566":u>.5?"#5f666b":"#8d5b41"],[1.5,u>.6?"#fff0d6":"#baa592"]]){n.strokeStyle=d,n.lineWidth=f;const h=f===1.5?-1:0;n.beginPath(),n.moveTo(a+h,s+h),l?n.quadraticCurveTo(a+c+h,s+31,a+h,s+64):n.quadraticCurveTo(a+31,s+c+h,a+64,s+h),n.stroke()}}n.fillStyle=e?"#b39a79":"#3e2f29",n.fillRect(a-4,s-4,9,10),n.fillStyle="#efe2c4",n.fillRect(a-2,s-2,4,2)}});return t.wrapS=t.wrapT=Rn,t}function n_(e,{box:t,tube:n,post:i}){const o=new xt,a=new xt,s=Je(9947),l=new Map;for(const{a:d,b:h,gate:_}of Ho()){const[g,m]=d,[p,x]=h,v=Math.hypot(g-p,m-x);l.set(String(d),d),_||l.set(String(h),h);const M=m===-ar&&g>-4.9&&g<1&&!_,b=_?1.98:M?.88:2.07,R=(A,P)=>[g+(p-g)*A,P-.17*Math.sin(A*Math.PI)*(M?1:.22),m+(x-m)*A];for(let A=0;A<4;A++){const P=A/4,S=P+.25,T=F=>b+(M?.09*(g+F*(p-g)):0),C=R(P,T(P)),N=R(S,T(S));o.quad(C,N,R(S,.19),R(P,.19),P*v*2.45,0,S*v*2.45,b*2.45),n(C,N,.055,7227712)}if(n(R(0,.14),R(1,.14),.045,3487289),_){n(R(1,.11),R(1,b+.03),.058,7227712),n(R(0,.17),R(1,b),.038,8475461);for(const A of[.37,1.71])i(g,m,A,A+.16,.126,12425327)}}const c=Bs(!1);c.rotation=Math.PI/4;const u=o.add(e,c,{transparent:!0,opacity:.83,depthWrite:!1});u.renderOrder=-5;for(const[d,h]of l.values()){const _=h===-ar&&d>-2&&d<0?1.01:2.19;i(d,h,0,_,.087,3753296),i(d,h,_-.19,_-.079,.094,9851192),i(d,h,_,_+.03,.117,11182491),t(d,.092,h,.24,.184,.24,5524809)}for(const d of[-1,1]){const h=-8.55*d,_=-4.5*d,g=(p,x)=>[h-d*(.86*x+.22*Math.sin(p*Math.PI)*Math.sin(x*Math.PI)),2.4*(1-x)-(.81+.27*Math.sin(p*19))*Math.sin(p*Math.PI)*(1-x)*Math.sin(x*Math.PI),_+5.2*(p-.5)+.158*Math.sin(p*6.28)*Math.sin(x*4)];for(let p=0;p<10;p++)for(let x=0;x<4;x++){const v=p/10,M=(p+1)/10,b=x/4,R=(x+1)/4,A=1.16-.91*b;a.quad(g(v,b),g(M,b),g(M,R),g(v,R),v*9.5,b*5,M*9.5,R*5,[A,A,A])}for(const p of[0,1]){const x=_+5.2*(p-.5);n([h,0,x],[h,2.45,x],.115,13946307),n([h,.07,x],g(p,1),.115,7623238),n(g(p,1),g(p,0),.048,9669247);const v=[h,0,x];a.quad(g(p,0),g(p,0),g(p,1),v,0,0,1.9,5)}n(g(0,0),g(1,0),.116,13946307);for(let p=1;p<17;p++){const x=p/17;if(n(g(x-.003,0),g(x+.003,0),.127,8676944),p%5===3){const[v,M,b]=g(x,0);n([v+d*.056,M,b],[v+d*.02,M-.16-s()*.12,b+.03],.019,13286822)}}for(let p=0;p<36;p++){const x=.16+s()*2.2,v=_+(p%2?2.6:-2.6),M=s()*2.62,b=d*.052*Math.sin(M),R=.052*Math.cos(M);n([h+b,x,v+R],[h+b,x+.015+s()*.086,v+R],.013+s()*.019,8669745)}const m=d*8.9;for(let p=0;p<4;p++){const x=-4.8*d+(p-1.5)*1.46,v=1.6+p*.35;i(m,x,0,v,.097,3302498),i(m,x,v-.075,v,.104,12559767),p<3&&n([m,v-.11,x],[m,v-.11,x+1.46],.059,10905159),t(m,.064,x,.272,.128,.281,5590858)}}const f=a.add(e,Bs(!0),{transparent:!0,depthWrite:!1,opacity:.79});f.renderOrder=-4}function i_(){const e=Ct(1536,1536,t=>{t.fillStyle="white",t.fillRect(0,0,1536,1536),t.translate(768,768),t.scale(38.4,38.4);function n(r,o,a,s,l,c=0){t.save(),t.translate(r,o),t.rotate(c),t.scale(a,s);const u=t.createRadialGradient(0,0,.15,0,0,1);u.addColorStop(0,"black"),u.addColorStop(.5,"#0009"),u.addColorStop(1,"#0000"),t.fillStyle=u,t.globalAlpha=l,t.fillRect(-1,-1,2,2),t.restore()}function i(r,o,a,s){const[l,c,u]=Wn[0],f=(r-l)*a/(c-a),d=(o-u)*a/(c-a);n(r+f*.46,o+d*.46,Math.hypot(f,d)*.73,s,.72,Math.atan2(d,f))}for(const{x:r,z:o}of ci){n(r,o,2.1,1.14,.91),n(r+.19,o+.34,1.89,.9,.59);for(const a of[-1,1])for(const s of[-.36,0,.36])n(r+.85*a,o+s,.19,.26,.96),i(r+.85*a,o+s,.74-s,.15)}for(const{a:[r,o],b:[a,s]}of Ho())n(r,o,.44,.47,.85),o<0&&r<8&&i(r,o,2.1,.12),n((r+a)/2,(o+s)/2,Math.hypot(a-r,s-o)*.88,.27,.54,Math.atan2(s-o,a-r));for(const r of[-1,1]){for(let o=0;o<4;o++){const a=-4.8*r+(o-1.5)*1.46;n(8.9*r,a,.39,.45,.96),i(8.9*r,a,1.6+o*.35,.115)}for(const o of[-2.6,2.6])n(-8.96*r,o-4.5*r,.95,.28,.97),i(-8.55*r,o-4.5*r,2.45,.14)}n(-3.89,-16.35,2.09,3.8,1,-.54),n(18,0,6.6,3.9,.67);for(const[r,o]of[[-12.1,-8.51],[-15,-18],[12.4,-17],[1,16]])n(r,o,1.66,1.74,.94);n(12.54,-9.32,2.54,5.3,1),n(14.98,-6.2,1.6,32,1);for(const[r,,o]of Wn)n(r,o,1.4,1.36,1)});return e.colorSpace=vn,e}function r_(){const t=Je(2912),n=new Uint8Array(4*512*512),i=new Float32Array(512*512);for(const[a,s]of[[4,135],[8,89],[16,57],[32,46],[64,32],[128,23],[256,18]]){const l=Float32Array.from({length:a*a},()=>t()-.5),c=(u,f)=>l[u%a+f%a*a];for(let u=0;u<512*512;u++){const f=u%512*a/512,d=Math.floor(u/512)*a/512,h=Math.floor(f),_=Math.floor(d),g=f-h,m=d-_;i[u]+=s*((c(h,_)*(1-g)+c(h+1,_)*g)*(1-m)+(c(h,_+1)*(1-g)+c(h+1,_+1)*g)*m)}}const r=a=>Gn.clamp(Math.round(a),0,255);for(let a=0;a<512*512;a++){const s=i[a-a%512+(a+1)%512]-i[a],l=i[(a+512)%(512*512)]-i[a],c=4*a;n[c]=r(i[a]+127),n[c+1]=r(128+s*3+t()*39-19),n[c+2]=r(128+l*3+t()*39-19),n[c+3]=t()*255}const o=new nu(n,512,512);return o.wrapS=o.wrapT=Rn,o.magFilter=Qt,o.minFilter=xn,o.generateMipmaps=!0,o.needsUpdate=!0,o}const o_=`
  uniform sampler2D pool,road,noise,shadow,depthMap,surfaces;
  uniform float nearPlane;
  uniform vec3 lamps[10];
  uniform float t,pulse;
  varying vec3 pos;
  varying vec4 proj;

  float marking(float dist,float width){
    float edge=max(.002,.65*fwidth(dist));
    return 1.-smoothstep(width-edge,width+edge,abs(dist));
  }
  vec2 splash(vec2 cell){
    vec2 h=fract(floor(cell)*vec2(.381,.723)+floor(cell.yx)*vec2(.739,.537));
    vec2 delta=fract(cell)-(.25+.5*fract(h*26.7));
    float phase=fract(t*(1.9+h.y)+fract(h.x*129.42+h.y*68.2)*.94);
    float d=length(delta)-phase*.245;
    return delta*(1.-smoothstep(.0,.026,abs(d)))*(1.-phase)*21.;
  }
  float streak(vec3 lamp,vec3 ray,vec2 warp,float spread){
    vec3 light=normalize(lamp-pos);
    float side=light.x*ray.z-light.z*ray.x;
    float tilt=(light.y-ray.y)*mix(.74,1.19,smoothstep(1.,5.,lamp.y));
    vec2 lobe=vec2(side*spread,tilt)+warp;
    float l=max(0.,dot(ray,light));
    return l*l*l/(1.+85.*dot(lobe,lobe));
  }
  void main(){
    vec2 p=pos.xz;
    vec3 v=cameraPosition-pos;
    float dist=length(v);
    vec3 eye=v/dist;
    vec3 ray=vec3(-eye.x,eye.y,-eye.z);
    vec4 depth=texture2D(noise,p*vec2(.084,.117)+vec2(.3,.17));
    vec4 pebble=texture2D(noise,p*.49);
    float stone=texture2D(road,p*.211).r;
    float grain=texture2D(road,p*.57,-.72).r;
    float coarse=texture2D(road,p.yx*.068,-.55).r;
    float scuff=texture2D(road,p*vec2(.041,.122)+.47,-.6).r;
    float track=length(vec2(p.x-5.8,max(0.,abs(p.y)-4.5)));
    float lane=1.-smoothstep(2.6,2.63,abs(track-5.8)+.065*(coarse-.26));
    float strips=marking(fract((track-3.2)/1.04+.5)-.5,.033)*lane;
    float arc=marking(length(p)-3.,.043);
    float field=max(arc,marking(p.y,.037))*(1.-lane*.92);
    float paint=max(strips,field)*smoothstep(.12,.32,scuff+depth.r*.23-.11);
    float outer=smoothstep(.0,1.8,max(abs(p.x)-9.8,abs(p.y)-10.7));
    vec3 albedo=mix(vec3(.014,.019,.027),vec3(.083,.017,.018),lane);
    float seam=marking(fract((track-3.2)/1.04+scuff*.013)-.5,.007)*lane;
    albedo*=1.-.61*seam*smoothstep(.19,.31,coarse);
    albedo=mix(albedo,vec3(.255,.212,.172),paint*.91);
    albedo=mix(albedo,vec3(.023,.021,.027),outer*.86);
    float grit=mix(stone,scuff,lane*.53);
    float pavement=smoothstep(10.49,10.53,abs(p.x))*(1.-smoothstep(10.62,10.65,abs(p.y)));
    if(pavement>0.){
      vec2 tile=1.-abs(mod((p+vec2(.2,.37))/vec2(4.8,1.2),2.)-1.);
      vec3 slab=texture2D(surfaces,vec2(tile.x,.253+tile.y*.244)).rgb;
      albedo=mix(albedo,slab*vec3(.19,.21,.25),pavement);
      grit=mix(grit,slab.r+.079,pavement);
    }
    float level=depth.r+.41*(pebble.r-.5)-.46*(grit-.26)-.048*lane-.055*outer;
    float water=smoothstep(.442,.481,level);
    float rough=(1.-water)*(.46+.22*lane)+.043;
    float occlusion=texture2D(shadow,.5+vec2(p.x,-p.y)*.025).r;
    vec2 ring=splash(p*3.71)*(1.-smoothstep(3.,11.,dist))*water;
    vec2 slope=(depth.gb-.5)*.8+(pebble.gb-.5)*.62+vec2(grit-.25,coarse-.25)*.36;
    vec2 wave=slope*(rough+.064)+.041*ring+(pebble.ag-.5)*vec2(.053,.102)+vec2(scuff-.26,coarse-.26)*.052;
    vec2 uv=proj.xy/proj.w*vec2(.5,-.5)+.5;
    vec2 spread=vec2(.0018,.0028);
    float hit=max(texture2D(depthMap,uv-spread).r,texture2D(depthMap,uv+spread).r);
    float clearance=(hit-(proj.z/proj.w*.5+.5))*proj.w*cameraPosition.y/nearPlane;
    float contact=smoothstep(.0,.5,clearance);
    occlusion*=.33+.67*contact;
    vec2 blur=vec2(.001,.006)*rough;
    uv+=vec2(.066,.295)*wave*mix(.17,1.,contact);
    vec3 reflection=texture2D(pool,uv).rgb*.56+.22*(texture2D(pool,uv+blur).rgb+texture2D(pool,uv-blur).rgb);
    float fresnel=pow(1.-eye.y,3.);
    vec3 color=albedo*(.1+3.1*grit)*(.18+2.9*coarse)*(.68+.81*depth.r)*(.69-.47*water);
    color+=reflection*(.045+.26*fresnel+.33*water)*(.19+pebble.a+1.16*scuff);
    vec2 warp=wave*vec2(1.16,4.35)+vec2(.28,2.6)*(grain-.265);
    float cold=streak(lamps[0],ray,warp,3.2)+streak(lamps[1],ray,warp,3.7)+streak(lamps[2],ray,warp,4.);
    float warm=streak(lamps[3],ray,warp,4.5)+streak(lamps[4],ray,warp,8.)+streak(lamps[5],ray,warp,8.);
    float blue=streak(lamps[6],ray,warp,7.)*(.19+pulse*1.92);
    float red=streak(lamps[7],ray,warp,7.)*(2.11-pulse*1.92);
    warm+=.67*(streak(lamps[8],ray,warp,5.3)+streak(lamps[9],ray,warp,5.3));
    vec3 lights=vec3(.49,.69,1.)*cold+vec3(1.,.51,.19)*warm+vec3(.025,.16,1.)*blue+vec3(1.,.025,.043)*red;
    float spark=smoothstep(.16,.42,scuff+pebble.g*.47-.224);
    color+=lights*(.08+water*.85+spark*1.68);
    color+=pow(max(.0,grain*1.98+pebble.a*.42-.255),12.)*vec3(.19,.178,.217)*(1.-water);
    color*=1.-outer*.49;
    color+=vec3(.046,.06,.085)*(.12+.68*pebble.a)*dot(ring,ring)*(.4+cold+warm);
    color+=vec3(.02,.031,.066)*exp(-length(p-lamps[0].xz)*.155)*grit*4.;
    color+=vec3(.084,.029,.008)*exp(-length(p-lamps[3].xz)*.31)*grit*4.;
    color+=vec3(.21,.097,.022)*exp(-length(p-vec2(16.32,0.))*.83)*grit*4.;
    float sodium=min(distance(p,lamps[8].xz),distance(p,lamps[9].xz));
    color+=vec3(.38,.132,.029)*exp(-sodium*.43)*grit;
    color*=.09+.91*occlusion;
    color=mix(color,vec3(.022,.035,.063),smoothstep(18.,46.,dist));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`;function a_(e,t,n,i,r){const o=new zn(1,1,{depthTexture:new To(1,1)}),a={pool:{value:o.texture},depthMap:{value:o.depthTexture},nearPlane:{value:0},road:{value:t},surfaces:{value:r},noise:{value:i},shadow:{value:i_()},lamps:{value:[...Wn,Gc,...Bc,...kc,...Hc].map(c=>new ie(...c))},t:{value:0},pulse:{value:0}},s=new ct(new tn(104,104),new Nt({uniforms:a,vertexShader:`
      varying vec3 pos;
      varying vec4 proj;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        proj=gl_Position;
      }`,fragmentShader:o_}));s.rotation.x=-Math.PI*.5,e.add(s);const l=s_(e,s,n,o);return(c,u,f,d,h)=>{a.t.value=f,a.pulse.value=d,a.nearPlane.value=u.near,l(c,u,h)}}function s_(e,t,n,i){const r=new ut,o=new bn;return(a,s,l=1)=>{a.getDrawingBufferSize(r);const c=l*Math.min(.56,640/r.x,400/r.y);i.setSize(Math.max(1,Math.round(r.x*c)),Math.max(1,Math.round(r.y*c))),o.copy(s,!1),o.position.y*=-1,o.quaternion.x*=-1,o.quaternion.z*=-1;const u=a.getRenderTarget(),f=n.visible,d=t.visible;t.visible=n.visible=!1;try{a.setRenderTarget(i),a.render(e,o)}finally{a.setRenderTarget(u),t.visible=d,n.visible=f}}}const Jc=.479,el=.314;function c_(e,{tube:t},n){const{x:i,z:r}=ci[1],o=Jc+2*el,a=(g,m,p=0)=>[i+g,o+m,r-.36+p],s=new nn(.69,.318,.32,22,10,8),{position:l,uv:c}=s.attributes,u=new ie,f=new ie,d=new ie(.26,.074,.075),h=d.clone().negate();for(let g=0;g<l.count;g++){u.fromBufferAttribute(l,g),f.copy(u).clamp(h,d),u.sub(f).setLength(.085).add(f);const m=Math.sin(u.y*72+u.x*19)*Math.sin(u.x*12-u.y*8);u.z*=1+.071*m-.11*Math.exp(-((Math.abs(u.x)-.18)**2)*720),u.y-=Math.max(0,u.y)*(.18*Math.cos(8*u.x)+.05*m),l.setXYZ(g,u.x,u.y,u.z),c.setXY(g,c.getX(g)*.19,c.getY(g)*.081)}s.computeVertexNormals();const _=new ct(s,new mt({color:14308399,map:n,specular:12294288,specularMap:n,bumpMap:n,bumpScale:.072}));_.position.set(...a(0,.158)),e.add(_);for(const g of[-1,1]){const m=g*.184;t(a(0,.292),a(g*.24,.328),.014,2301473);for(const p of[-.16,.16])t(a(m,.009,p*.72),a(m,.074,p),.038,12423259),t(a(m,.074,p),a(m,.26,p),.041,15187326),t(a(m,.26,p),a(g*.119,.44,p*.37),.028,15977360),t(a(m,.217,p),a(m,.245,p),.047,4271141),t(a(0,.117,p*1.04),a(g*.245,.119,p*1.04),.009,12814691);t(a(-.123,.44,g*.06),a(.123,.44,g*.06),.045,3744030)}}function l_(e,t,n,i){const{box:r,tube:o,post:a}=t;c_(e,t,i);const s=new xt;for(const{x:l,z:c}of ci)for(let u=0;u<3;u++){const f=Jc+u*el,d=c+.533-.36*u,h=(g,m=0,p=0)=>[l+1.263*g,f+m,d+p],_=.754+u*.084;s.quad(h(-1),h(1),h(1,-.11),h(-1,-.11),0,_,1,_+.074),s.quad(h(-1,0,-.34),h(1,0,-.34),h(1),h(-1),.08,_,.92,_+.074),s.quad(h(1,0,-.34),h(-1,0,-.34),h(-1,-.11,-.34),h(1,-.11,-.34),0,_,1,_+.074);for(const g of[-1,1]){const m=l+g*.85;s.quad(h(g),h(g,0,-.34),h(g,-.11,-.34),h(g,-.11),.17,_,.31,_+.074),o([m+g*.32,f-.13,d-.12],[m,.05,d-.14],.037,6050123),r(m,.032,d-.17,.21,.064,.22,7492673),o([m,f-.044,d],[m,f-.044,d+.018],.04,12826018)}}for(const l of[-1,1]){const c=.04+l*2.6,u=(h,_)=>[h,_,c],f=l>0?0:1;s.quad(u(14.9,3.41),u(25,3.41),u(25,0),u(14.9,0),f,0,1-f,.496),o(u(14.9,3.05),u(25,3.05),.094,5525847),o(u(14.9,2.87),u(25,2.87),.061,10322283);for(const h of[15.1,18.2,21.3,24.4])a(h,c-l*.042,2.79,3.2,.048,2106155),l>0&&r(h,3.37,.04,.17,.096,5.2,6971742);const d=.04+l*2.11;r(12.4,.009,d,2.35,.018,.32,461586);for(let h=0;h<24;h++)r(11.25+h*.1,.023,d,.046,.022,.334,6842215)}for(const l of[16.32,22])r(l,3.37,.04,.29,.09,1.24,5589059);for(let l=0;l<6;l++){const c=11.26+l*.267,u=.14*(l+1),f=(_,g=0,m=0)=>[c+m,u+g,-9.32+_*2.885],d=l%2,h=.51+l%3*.061;s.quad(f(-1,-.02,-.004),f(1,-.02,-.004),f(1,-.14,-.004),f(-1,-.14,-.004),d,h,1-d,h+.034),s.quad(f(-1,.004,.269),f(1,.004,.269),f(1,.004),f(-1,.004),d,h,1-d,h+.058)}s.lit(e,n,`
      vec3 eye=normalize(cameraPosition-place);
      float top=abs(normalize(cross(dFdx(place),dFdy(place))).y);
      if(place.x>14.){
        vec3 d=place-vec3(16.32,3.32,0.);
        float fixture=1./(1.+d.x*d.x*.41+d.y*d.y*.29);
        float rear=1./(1.+pow(abs(place.x-22.),2.)*.7+d.y*d.y*.24);
        diffuseColor.rgb*=vec3(.066,.098,.16)+vec3(1.,.51,.19)*fixture+vec3(.21,.36,.48)*rear;
        diffuseColor.rgb*=.21+.79*smoothstep(.0,1.31,place.y);
      }else if(place.x>10.){
        diffuseColor.rgb*=vec3(.26,.26,.31)+vec3(1.28,.6,.19)*exp(-abs(place.z+9.32)*.51);
      }else{
        vec3 lamp=normalize(vec3(-9.4,8.66,-15.65)-place);
        float shine=pow(max(0.,dot(eye,lamp*vec3(-1.,1.,-1.))),13.);
        diffuseColor.rgb*=vec3(.48,.62,.75)+top*.35;
        diffuseColor.rgb+=top*vec3(.24,.4,.65)*shine;
        diffuseColor.rgb*=.14+.86*smoothstep(.55,1.23,length((place-vec3(3.,1.107,-2.66))*vec3(2.6,6.,5.6)));
      }
      `)}function f_(e){const t=new xt;for(const[i,r,o]of Wn){const a=-i*.79,s=-o*.49,l=(c,u)=>[i+a*u+c*(.86+u*7),r-u*r,o+s*u-c*(.35+u*3.8)*Math.sign(i*o)];for(let c=0;c<8;c++){const u=c/8,f=(c+1)/8;t.quad(l(-1,u),l(1,u),l(1,f),l(-1,f),0,u,1,f)}}const n=Ct(256,128,i=>{const r=Je(772),o=i.createLinearGradient(0,0,0,128);o.addColorStop(0,"#b1ceff77"),o.addColorStop(.35,"#9cc0ff38"),o.addColorStop(1,"#7899ff00"),i.fillStyle=o;for(let a=0;a<256;a++)i.globalAlpha=(.51+.26*r()+.16*Math.sin(a*.142))*Math.sin(Math.PI*a/256)**2,i.fillRect(a,0,1,128)});t.add(e,n,{transparent:!0,blending:An,depthWrite:!1,fog:!1}).renderOrder=-7}function u_(e,t){f_(e);const n=new ct(new vi(64,44,24,0,Math.PI*2,0,1.66),new Nt({uniforms:{clouds:{value:t}},side:Dt,depthWrite:!1,vertexShader:`
        varying vec3 ray;
        void main(){
          ray=position-cameraPosition;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec3 ray;
        uniform sampler2D clouds;
        void main(){
          vec3 d=normalize(ray);
          vec2 uv=d.xz/(1.9+3.4*d.y);
          float mass=texture2D(clouds,uv).r+texture2D(clouds,uv*2.85).r*.29;
          float cloud=smoothstep(.37,.96,mass);
          vec3 night=mix(vec3(.002,.004,.014),vec3(.05,.074,.12),exp(-3.9*max(.0,d.y)));
          float city=exp(-5.*length(d.xz-vec2(.11,-.95)));
          night+=vec3(.14,.083,.05)*city*exp(-3.5*max(.0,d.y));
          gl_FragColor=vec4(night*(.38+1.01*cloud),1.);
          #include <colorspace_fragment>
        }`}));n.renderOrder=1,e.add(n)}function d_(e,t){const n=new xt,i=Je(1710);for(const[o,a,s,l,c]of[[-11.87,3.64,-8.65,3.7,.28],[-14.7,2.71,-18,3.21,.18],[12.61,2.58,-16.9,3.31,.14],[.05,2.1,-21.1,2.91,.13],[-13.3,4.24,8.4,4.1,.26],[.93,2.47,16,2.86,.22],[12.17,3.7,14.2,4.25,.34],[-11.6,0,-6.31,1.24,.24],[-3.9,0,-12.64,.59,.24],[2.4,0,-12.56,1.24,.31],[11.81,0,-3.4,1.45,.29],[-10.91,0,3.61,1.35,.34],[2.24,0,12.5,1.2,.28],[11.7,0,5.3,1.81,.28]])for(let u=0;u<(a>0?16:9);u++){const f=u*2.4,d=l*(.43+i()*.54),h=l*(.49+i()*.49),_=a>0?l*(u%4)*.27:0,g=a>0?l*(.64*i()-.35):-.07,m=(x,v)=>[o+Math.cos(f)*x*d+Math.sin(f)*v*l*.07,a+_+v*h+x*g,s+Math.sin(f)*x*d-Math.cos(f)*v*l*.07],p=c*(.34+i());n.quad(m(0,1),m(1,1),m(1,0),m(0,0),0,0,1,1,[p*.69,p*.82,p*1.14])}const r=n.add(e,t,{alphaTest:.32});r.geometry.computeVertexNormals(),r.material.onBeforeCompile=o=>{const a=`#include <common>
varying float facing;`;o.vertexShader=o.vertexShader.replace("#include <common>",a).replace("#include <begin_vertex>",`#include <begin_vertex>
facing=abs(dot(normal,normalize(cameraPosition-position)));`),o.fragmentShader=o.fragmentShader.replace("#include <common>",a).replace("#include <alphatest_fragment>",`diffuseColor.a*=smoothstep(.06,.32,facing);
#include <alphatest_fragment>`)}}function p_(e,t,n,{box:i}){const r=Je(107),o=new xt,a=new xt;function s(f,d,h,_,g){const m=(v,M)=>[f+Math.cos(_)*v*g,M,d-Math.sin(_)*v*g],p=[.21,.32,.49],x=h-(h+.12)*.72;o.quad(m(-.22,h),m(.78,h),m(.78,x),m(-.22,x),0,0,1,.72,p),o.quad(m(-.08,x),m(.17,x),m(.17,-.12),m(-.08,-.12),.14,.72,.39,1,p)}for(const[f,d,h,_,g]of[[-12.1,-8.51,13.8,.46,7.17],[-15,-18,10,.63,-6],[-13.4,8.5,15,2.1,14],[12,14.4,13,3.98,-12],[12.4,-17,9,-.74,6],[1,16,9,2.91,6],[.18,-21,7.3,-.26,-5.6],[12.1,-22,12.2,-.26,8]])s(f,d,h,_,g);for(let f=0;f<25;f++){const d=2*Math.PI*f/25,h=Math.sin(d)*(23+7*r()),_=Math.cos(d)*(26+9*r());h>11&&_<14&&_>-25||Math.abs(h)<10&&_<0||s(h,_,5+8*r(),d+Math.PI,(f%2?1:-1)*(4+3.4*r()))}o.add(e,t,{alphaTest:.38});const l=new xt;function c(f,d,h,_,g,m){const p=Math.cos(h)*_*.5,x=Math.sin(h)*_*.5;l.quad([f-p,g,d-x],[f+p,g,d+x],[f+p,-.036,d+x],[f-p,-.036,d-x],0,0,1,1,[m,m,m*1.29])}for(const{a:[f,d],b:[h,_],gate:g}of Ho()){if(g)continue;const m=Math.atan2(_-d,h-f),p=Math.hypot(h-f,_-d),x=_===d?0:Math.sign(f),v=_===d?Math.sign(d):0;i((f+h)/2+x*.13,.066,(d+_)/2+v*.13,p-.033,.132,.24,6576468,-m);for(let M=0;M<6;M++){const b=r(),R=M%2?.33:-.13;c(f+b*(h-f)+x*R,d+b*(_-d)+v*R,m+.61*r()-.3,.5+r()*.77,.14+r()**2*.37,.38+r()*.69)}}for(let f=0;f<136;f++){const d=f/136*Math.PI*2,h=Math.sin(d)*(14+r()*7),_=Math.cos(d)*(15+r()*8),g=.73*r()+.29,m=.21+r()*.23;h>10&&_<12||_<0&&h>-9&&h<0||_<-12&&Math.abs(h-6.3)<2.8||h<-10&&Math.abs(_)<2.5||_>12&&Math.abs(Math.abs(h)-5.6)<2||c(h,_,-d,3.3,g,m)}for(let f=0;f<86;f++){const d=f/86*Math.PI*2;c(Math.sin(d)*30,Math.cos(d)*32,-d,5.91,1.21+r(),.14)}l.add(e,n,{alphaTest:.38});const u=Ct(128,128,f=>{const d=new Path2D("M64 99 L26 105 L31 91 L4 65 L18 60 L15 38 L39 48 L47 77 L39 24 L55 34 L64 3 L75 35 L87 25 L82 67 L97 45 L114 47 L109 64 L124 69 L95 90 L98 105 Z"),h=f.createLinearGradient(28,11,101,108);h.addColorStop(0,"#efbb69"),h.addColorStop(.42,"#9b5126"),h.addColorStop(.71,"#683819"),h.addColorStop(1,"#bb7432"),f.fillStyle=h,f.fill(d),f.strokeStyle="#ffcb7a",f.lineWidth=2,f.stroke(d),f.stroke(new Path2D("M66 126 L64 25 M64 95 L24 59 M65 94 L104 64"))});for(let f=0;f<980;f++){const d=r()*6.28,h=f%3!==0,_=r()<.5?1:-1;let g=20.8*r()-10.4,m=22.8*r()-11.4;h&&(r()<.5?g=_*(10.3-2.4*r()**3):m=_*(11.17-2.3*r()**3));const p=.024+.053*r(),x=Math.sin(d)*p,v=Math.cos(d)*p,M=(R,A)=>[g+R*x+A*v,.006+.004*R-.002*A,m+R*v-A*x],b=r()**2*.63+.06;a.quad(M(-1,-1),M(1,-1),M(1,1),M(-1,1),0,0,1,1,[b,b*1.13,b*1.26])}a.add(e,u,{alphaTest:.35})}function h_(e){const t=Je(1023),n=new yn,i=[];for(let a=0;a<3350;a++){const s=27*t()-13.5,l=29*t()-14.5,c=13*t(),u=.08+.156*t();i.push(s,c,l,s+.16*u,c,l)}n.setAttribute("position",new Jt(i,3));const r={value:0},o=new Ao(n,new Nt({uniforms:{time:r},transparent:!0,blending:An,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float strength;
      void main(){
        vec3 p=position;
        float offset=mod(float(gl_VertexID),2.);
        float d=.09+.13*fract(sin(p.z*31.)*417.73);
        p.y=mod(p.y-time*(7.2+11.7*d),13.)-offset*d;
        p.x+=.12*sin(p.z)-.079*p.y;
        float light=1.-smoothstep(1.,13.,distance(p.xz,vec2(-10.,-14.)));
        float amber=1.-smoothstep(.6,5.,distance(p.xz,vec2(12.,-9.)));
        strength=(.059+.129*offset+.22*light+.19*amber)*smoothstep(.85,3.2,distance(p,cameraPosition))*smoothstep(-.05,.16,p.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float strength;
      void main(){
        gl_FragColor=vec4(.7,.82,1.,strength);
      }`}));return e.add(o),{drops:o,time:r}}async function m_(e){const t=new Ro,[n,i,r,o,a,s,l,c,u,f,d]=await Promise.all([z1,V1,W1,X1,K1,Y1,$1,q1,j1,Z1,Q1].map(async x=>{const v=await t.loadAsync(x);return v.colorSpace=hn,v}));n.anisotropy=i.anisotropy=d.anisotropy=4,u.anisotropy=2,a.wrapS=a.wrapT=bo,a.anisotropy=2,a.colorSpace=vn,e.background=new Ie(2504018),e.fog=new iu(2636114,.019);const h=r_();u_(e,h);const _=km(e,a);J1(e,_,n,r),e_(e,_,o,l,f),l_(e,_,d,a),n_(e,_);const g=Vm(e,_,i,a);d_(e,u),p_(e,s,c,_),_.finish();const m=h_(e),p=a_(e,a,m.drops,h,d);return(x,v,M,b)=>{const R=g(M);m.time.value=M,p(x,v,M,R,b)}}async function g_(){const e=Object.assign({"../assets/cast/kaban-actions.png":lm,"../assets/cast/kaban-down.png":fm,"../assets/cast/kaban-run.png":um,"../assets/cast/red-contact.png":dm,"../assets/cast/red-down.png":pm,"../assets/cast/red-hit.png":hm,"../assets/cast/red-run.png":mm,"../assets/cast/red-wind.png":gm,"../assets/cast/zina-actions.png":_m,"../assets/cast/zina-run.png":vm,"../assets/inbetweens/kaban-mid-actions.png":Mm,"../assets/inbetweens/kaban-mid-run.png":xm,"../assets/inbetweens/red-mid-actions.png":Sm,"../assets/inbetweens/red-mid-run.png":Em,"../assets/inbetweens/zina-mid-actions.png":Tm,"../assets/inbetweens/zina-mid-run.png":bm,"../assets/outsiders/coach-counter.png":wm,"../assets/outsiders/coach-finish.png":Rm,"../assets/outsiders/coach-keys.png":Am,"../assets/outsiders/coach-mid.png":ym,"../assets/outsiders/coach-run.png":Cm,"../assets/outsiders/fish-finish.png":Lm,"../assets/outsiders/fish-keys.png":Pm,"../assets/outsiders/fish-run.png":Um,"../assets/outsiders/welder-finish.png":Dm,"../assets/outsiders/welder-keys.png":Im,"../assets/outsiders/welder-mid.png":Nm,"../assets/outsiders/welder-run.png":Om}),t=new Ro;async function n(_){const g=await t.loadAsync(_);return g.colorSpace=hn,g}const[i,r,o]=await Promise.all([n(rg),n(og),Promise.all(Object.entries(e).map(async([_,g])=>[_.split("/").pop(),await n(g)]))]),a=new Map(o),s={map:i,geo:ws("stance")},l={map:r,geo:ws("follow")},c=Wt.map(_=>{const g={};for(const m of Object.keys(_)){const p=_[m],x=a.get(p.file);if(!x)throw Error(`Отсутствует лист ${p.file}`);const{width:v,height:M}=x.image;g[m]={map:x,geo:Vc(p,v,M)}}return g}),u={geo:new tn(zt.width,zt.height),map:Ct(zt.width*zt.density,zt.height*zt.density*Wt.length,_=>{for(const[g,{down:m}]of Wt.entries()){const[p,x,v,M]=m.rect,[b,R,A,P]=gg(m,g);_.drawImage(c[g].down.map.image,p,x,v,M,b,R,A,P)}})},f=new Ie(Io),d=Ct(128,128,_=>{const g=_.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,"#000008ef"),g.addColorStop(1,"#00000000"),_.fillStyle=g,_.fillRect(0,0,128,128)});function h(_){const g=new yt({map:s.map,transparent:!0,alphaTest:.3,side:At,forceSinglePass:!0}),m=new ct(s.geo,g),p=Xm(_,m),x=Fm(g),v=new ct(new tn(2.42,1.3),new yt({map:d,transparent:!0,depthWrite:!1}));return v.rotation.x=-Math.PI*.5,v.renderOrder=-2,_.add(m,v),(M,b,R)=>{if(m.visible=v.visible=Ym(M),!M||!m.visible)return p();const A=M.phase==="down"?jm(M):void 0,P=mg(M,A?.grounded),S=P==="stance"?s:P==="follow"?l:c[M.role][P],T=lt(M.flinch/.2,0,1);m.geometry=S.geo,m.material.map=S.map,m.material.color.setRGB(1+.18*T,1-.31*T,1-.34*T).lerp(f,A?.turn??0),m.position.set(A?.x??M.x,A?.y??_i,A?.z??M.z),m.rotation.set(A?.pitch??0,A?-M.angle:Math.atan2(b.x-M.x,b.z-M.z),A?.roll??.109*T,"YXZ"),x(M,m.rotation.y,R,A?.turn??0),m.scale.y=A||M.walk>0?1:1+.007*Math.sin(R*5+M.role),p(A?.turn),v.position.set(M.x,.014,M.z),v.material.opacity=A?lt(.88-A.y*.55,.19,.8):.58}}return{actor:h,landed:u,frames:c}}async function __(e,t={quality:"high",motion:!0},n=[]){const i=new Q0({canvas:e,antialias:!1,alpha:!1}),r=new bc,o=new bn(64,16/9,.06,88),a=ng(t),[{actor:s,landed:l,frames:c},u,f]=await Promise.all([g_(),m_(r),H1()]);n.forEach((g,m)=>{const[p,x,v,M]=Wt[m].run0.rect,b=M*.43;g.width=g.height=144;const R=g.getContext("2d");if(!R)throw Error("Не удалось создать портрет");const A=c[m].run0.map.image;R.drawImage(A,p+(v-b)/2,x,b,b,0,0,g.width,g.height)});const d=[s(r)],h=Xg(r,c),_=Wg(r,l.geo,l.map);return(g,m)=>{const p=innerWidth,x=innerHeight,v=a(p,x,performance.now());if(!p||!x)return;(e.width!==v.width||e.height!==v.height)&&i.setSize(v.width,v.height,!1),ig(o,g,t.motion,p/x);const M=g.player;for(;d.length<g.enemies.length;)d.push(s(r));for(const[b,R]of d.entries())R(g.enemies[b],M,m);h(g),_(g),u(i,o,m,v.reflection),i.render(r,o),f(i,o,g,m)}}function Ae(e){const t=document.querySelector(e);if(!t)throw Error(e);return t}const Xn=Ae("canvas"),oi=Ae("#menu"),zo=Ae("#fight"),Vo=Ae("#practice"),v_=Ae("#training"),M_=Ae("#wave span"),Vi=Ae("#reticle"),Wo=Ae("#hud"),tl=Ae("h1"),nl=Ae("h2"),x_=Ae("#health strong"),S_=Ae("#health"),E_=Ae("#score"),$n=Ae("aside"),Xo=Ae("#hurt"),Ko=tm(Ae("#lens")),Ci=Fc(),_o=Fc(void 0,"strelka.demo.1"),T_=Ae("#record"),b_=Ae("#wave strong"),w_=Ae("#result"),Gs=Ae("#lineup"),R_=Ae("#gear"),Wi=Ae("#beat"),Xi=Ae("#warning"),rn=Ae("#demo"),Qi=Ae("#summary"),il=Ae("#intro"),qo=Ae("#return"),rl=Ae("#reload"),ol=Ae("#others"),A_=Ae("#progress"),y_=Ae("#stage"),Wr=Ae("#boss"),Xr=Ae("#track"),C_=un.map(()=>Ae("#pips").appendChild(document.createElement("i"))),al=Oc.map(([e,t])=>{const n=document.createElement("div"),i=document.createElement("canvas"),r=document.createElement("b"),o=document.createElement("span");return r.textContent=e,o.textContent=t,n.append(i,r,o),{entry:n,portrait:i}});let Hs;const Ji=Ae("#loadline");let ai=!1,Si=0;function sl(){const e=new Ai;return e.enemies=[Sn(-.1,.31),Sn(-1.8,-.81,5),Sn(1.14,-.91,3),Sn(-.85,-.34,4)],e.enemies[0].phase="wind",e.enemies[0].timer=.4,e.player.yaw=-.42,e.player.z=2.77,e.player.pitch=-.19,e}let j=sl(),Be="start",ln,vo,Mn;const en=new Set;function Ki(e,t){return e.exists?`${t}  •  ${e===Ci?"ВОЛН":"РАУНДОВ"} ${e.value.waves}   /   ОЧКОВ ${e.value.score}${e.saved?"":"   •   ДО ПЕРЕЗАГРУЗКИ"}`:""}function pr(){const e=Be==="start",t=Be==="pause",n=Be==="win",i=j instanceof qt?j:null,r=j instanceof Ut;oi.dataset.scene=Be,oi.hidden=!1,Wo.hidden=!0,il.hidden=!e,Qi.hidden=e,ol.hidden=!e&&!n,qo.hidden=e,tl.textContent=e?"СТРЕЛКА":t?"ПАУЗА":n?"ПОБЕДА":"НОКАУТ",nl.textContent=e?"Один на один. Как договаривались.":n?"А говорили, один на один.":t?"Бой приостановлен":i?"Двор требует реванша.":r?"Вернись в стойку.":"Попробуй побить свой рекорд.",rn.textContent=e?"ИГРАТЬ В ДЕМО":t?"ПРОДОЛЖИТЬ":n?"СЫГРАТЬ ЗАНОВО":i?`РЕВАНШ  •  РАУНД ${j.wave}`:"ЕЩЁ РАЗ  [R]";const o=r?"СПАРРИНГ  /  БЕЗ ЗАПИСИ РЕКОРДА":i?i.retries?"РЕВАНШ  /  БЕЗ ЗАПИСИ РЕКОРДА":Ki(_o,ai?"НОВЫЙ РЕКОРД":"ДЕМО"):Ki(Ci,ai?"НОВЫЙ РЕКОРД":"РЕКОРД");if(T_.textContent=e?[Ki(_o,"ДЕМО"),Ki(Ci,"РЕКОРД")].filter(Boolean).join(`
`):o,Qi.replaceChildren(),!e){const a=[["Очки",j.score],[i?"Раунд":r?"Побед":"Волн",i?`${j.wave} / ${un.length}`:j.cleared],["Нокауты",i?`${j.deaths} / ${yc}`:j.deaths]];i&&a.push(["Парирования",i.parries],["Добивания",i.finishes],["Реванши",i.retries]);for(const[s,l]of a){const c=document.createElement("div");c.textContent=String(s),c.appendChild(document.createElement("b")).textContent=String(l),Qi.append(c)}}}const Ei=Ae("#music input"),cl=Ae("#music strong"),zs=Ae("#music-status"),Ui=sm((e,t)=>{Ei.checked=e,Ei.disabled=t==="unavailable",Ei.dataset.track=t,cl.textContent=t==="unavailable"?"НЕТ ЗВУКОВОЙ ДОРОЖКИ":e?"МУЗЫКА ВКЛ":"МУЗЫКА ВЫКЛ"});let Vs=0;function ll(){Ei.disabled||(Ui.toggle(),Be==="play"&&(zs.textContent=cl.textContent,clearTimeout(Vs),Vs=window.setTimeout(()=>{zs.textContent=""},1100)))}Ei.onchange=ll;const mn=Ae("#settings"),fl=gu(matchMedia("(prefers-reduced-motion: reduce)").matches),Mt=fl.value,Mo=Ae("#quality"),sr=Ae("#mouse"),cr=Ae("#volume"),xo=Ae("#motion"),So=Ae("#tips");function ul(){Mo.value=Mt.quality,sr.value=String(Mt.sensitivity),cr.value=String(Mt.volume),xo.checked=Mt.motion,So.checked=Mt.tips,Ae("#mouseValue").textContent=`${sr.value}%`,Ae("#level").textContent=`${cr.value}%`,Mn&&Mn.gain.setTargetAtTime(Mt.volume/100,Mn.context.currentTime,.015)}ul();function Di(e){Ae("#saveState").textContent=fl.change(e)?"Сохранено":"Только до перезагрузки",ul()}sr.oninput=()=>Di({sensitivity:sr.valueAsNumber});cr.oninput=()=>Di({volume:cr.valueAsNumber});Mo.onchange=()=>Di({quality:Mo.value});So.onchange=()=>Di({tips:So.checked});xo.onchange=()=>Di({motion:xo.checked});Ae("#options").onclick=()=>mn.showModal();function dl(){mn.close(),!oi.hidden&&!rn.disabled&&rn.focus({preventScroll:!0})}Ae("#close").onclick=dl;mn.addEventListener("cancel",e=>{e.preventDefault(),dl()});const Ti=Ae("#expand");Ti.hidden=!document.fullscreenEnabled;Ti.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ae("#feedback").textContent="Браузер не разрешил полный экран"}};document.addEventListener("fullscreenchange",()=>{Ti.title=document.fullscreenElement?"Выйти из полного экрана":"На весь экран",Ti.setAttribute("aria-label",Ti.title)});const Kn=nm();let qi=!1;function Li(){Be==="play"&&(Be="pause",en.clear(),j.block(!1),document.pointerLockElement&&document.exitPointerLock(),ln?.suspend(),pr())}function Pi(e="primary",t){if(!(Be==="play"||Be==="error"||rn.disabled||mn.open)){(Be!=="pause"||e!=="primary")&&(e==="waves"?j=new Ai:e==="practice"?j=new Ut:Be==="start"||Be==="win"?j=new qt:j instanceof qt?j=j.retry():j instanceof Ut?j=new Ut(j.slot):j=new Ai,Si=0,ai=!1),Be="play",oi.hidden=!0,Wo.hidden=!1,en.clear(),ml();try{ln||(ln=new AudioContext,Mn=ln.createGain(),Mn.gain.value=Mt.volume/100,Mn.connect(ln.destination),vo=om(ln,Mn)),ln.resume(),Ui.play(ln,cm,Mn)}catch{vo=void 0}hl(t)}}function pl(){Be==="error"||Be==="play"||rn.disabled||(Be="start",j=sl(),Ko([]),Xo.style.opacity="0",Ui.end(),pr())}function hl(e){document.pointerLockElement||!Xn.requestPointerLock||(Kn.button(e),Xn.requestPointerLock()?.catch(()=>Kn.button()))}rn.onclick=e=>Pi("primary",e);zo.onclick=e=>Pi("waves",e);Vo.onclick=e=>Pi("practice",e);qo.onclick=pl;rl.onclick=()=>location.reload();document.addEventListener("pointerlockerror",()=>Kn.button());document.addEventListener("pointerlockchange",()=>{const e=qi;qi=!!document.pointerLockElement,qi||Kn.button(),e&&!qi&&Li()});window.addEventListener("blur",Li);document.addEventListener("visibilitychange",()=>{document.hidden&&Li()});window.addEventListener("keydown",e=>{if(e.repeat||mn.open)return;if(e.code==="KeyM"){ll();return}if(e.code==="F1"&&Be!=="error"){e.preventDefault(),Li(),mn.showModal();return}if(Be!=="play"){if(e.code==="KeyT"&&Pi(j instanceof Ut&&Be!=="start"?"waves":"practice"),e.code==="Escape"&&(Be==="end"||Be==="win")&&pl(),e.code==="Enter"&&e.target instanceof HTMLButtonElement&&e.target.matches(":focus-visible"))return;(e.code==="Enter"||(Be==="end"||Be==="win")&&e.code==="KeyR")&&(e.preventDefault(),Pi());return}if(e.code==="Escape"||e.code==="KeyP"){Li();return}if(j instanceof Ut){if(/^Digit[1-6]$/.test(e.code)){j=new Ut(Number(e.code.slice(-1))-1,j.right),Si=0;return}e.code==="KeyG"&&j.gear()}const t=J0.get(e.code);t&&j.special(t),en.add(e.code),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&j.block(!0),e.code==="Space"&&(e.preventDefault(),j.dodge(en.has("KeyA")?-1:1)),e.code==="KeyE"&&j.pickup(),(e.code==="KeyQ"||e.code==="KeyF")&&j.discard(e.code==="KeyF")});window.addEventListener("keyup",e=>{en.delete(e.code),e.code.startsWith("Shift")&&!en.has("ShiftLeft")&&!en.has("ShiftRight")&&j.block(!1)});window.addEventListener("contextmenu",e=>e.preventDefault());window.addEventListener("mousedown",e=>{Be==="play"&&(e.button===0||e.button===2)&&(document.pointerLockElement===Xn?Kn.edge():hl(e),j.punch(e.button===0?-1:1))});window.addEventListener("mouseup",()=>{Be==="play"&&document.pointerLockElement===Xn&&Kn.edge()});window.addEventListener("mousemove",e=>{Be==="play"&&Kn.move(j.player,e,document.pointerLockElement===Xn,Mt.sensitivity)});function L_(){Ui.end(),Ko([]),Xo.style.opacity="0",en.clear(),Be=j instanceof qt&&j.victory?"win":"end",j instanceof qt?!j.retries&&_o.update(j.cleared,j.score)&&(ai=!0):!(j instanceof Ut)&&Ci.update(j.cleared,j.score)&&(ai=!0),pr(),document.pointerLockElement&&document.exitPointerLock()}const jn=e=>Number(en.has(e));function P_(){const e=j.player;e.yaw+=(jn("ArrowRight")-jn("ArrowLeft"))*2.35*wn,j.tick(wn,jn("KeyD")-jn("KeyA"),jn("KeyW")-jn("KeyS"));for(const t of j.events){const n=(t.x-e.x)*Math.cos(e.yaw)+(t.z-e.z)*Math.sin(e.yaw);t.cue==="win"&&!(j instanceof Ut)&&!(j instanceof qt)&&Ci.update(j.cleared,j.score)&&(ai=!0),vo?.(t.cue,n*.46),Ui.duck(t.cue)}j.events.length=0,(j.state!=="play"||j instanceof qt&&j.victory)&&L_()}function ml(){x_.textContent=String(j.player.hp),S_.style.setProperty("--hp",`${j.player.hp}%`),Ko(Mt.motion?j.bursts:[]),Xo.style.opacity=String(j.damage*(Mt.motion?1.52:.6)),E_.textContent=String(j.score).padStart(6,"0"),b_.textContent=String(j.wave).padStart(2,"0");const e=j instanceof qt?j:null;M_.textContent=e?"РАУНД":j instanceof Ut?"СПАРРИНГ":"ВОЛНА",A_.hidden=!e,Wr.hidden=!e?.finale||!j.enemies[0]?.hp||j.enemies[0]?.hp<=0,e&&(C_.forEach((d,h)=>{d.className=h<e.cleared?"done":h===e.wave-1?"active":""}),y_.textContent=e.round.title,Wr.hidden||Wr.style.setProperty("--hp",`${100*j.enemies[0].hp/Cc}%`)),v_.textContent=j instanceof Ut?`1–6   /   ${j.name}      •      G   /   ОРУЖИЕ`:"";const t=e?.nextRound;Hs!==t&&(Hs=t,Gs.replaceChildren(...(t?.groups[0]??[]).map(d=>al[d].entry))),Gs.classList.toggle("tips",Mt.tips),w_.textContent=j.nextWave?j instanceof Ut?"ПОБЕДА":e?t?`РАУНД ${j.wave} ВЗЯТ   /   Далее • ${t.title}`:"СТАДИОН ТВОЙ":`ВОЛНА ${j.wave} ПРОЙДЕНА`:"",R_.textContent=[j.right==="bat"?"БИТА   /   Q":j.right==="axe"?"ТОПОР   /   Q":"",j.shield?"ЩИТ   /   F":""].filter(Boolean).join(`
`);const n=j.nextThreat(),i=n?.enemy,r=Lc(j,i),o=n?.punch;if(Wi.hidden=!o||!!r,Wi.hidden||(Wi.textContent=`${o}/2`,Wi.classList.toggle("second",o===2)),Xi.hidden=!n,n){const d=j.player,h=Math.atan2(n.enemy.x-d.x,d.z-n.enemy.z)-d.yaw;Xi.classList.toggle("flank",!!r),Xi.classList.toggle("urgent",!r&&n.timer<=Lo),Xi.style.transform=`translate(-50%,-50%) rotate(${h}rad) translateY(-${7+n.timer*8}vh)`}if(Xr.hidden=!0,!i&&!j.nextWave){const d=j.player,h=j.enemies.filter(_=>_.hp>0).sort((_,g)=>Ye(_,d)-Ye(g,d))[0];if(h){const _=Math.atan2(h.x-d.x,d.z-h.z)-d.yaw;Math.cos(_)<Math.cos(Math.atan(Math.tan(Math.PI*64/360)*innerWidth/innerHeight)*.87)&&(Xr.style.transform=`rotate(${_}rad)`,Xr.hidden=!1)}}const a=j.finisherCue(),s=!!a?.ready,l=!!a&&!s&&!i;if(Vi.classList.toggle("ready",s),Vi.classList.toggle("approach",l),a&&(s||l)?Vi.style.setProperty("--remaining",`${a.fraction}turn`):Vi.style.removeProperty("--remaining"),$n.classList.toggle("ready",s&&!r&&!o),$n.classList.toggle("approach",l),$n.classList.toggle("flank",!!r),o&&!r){const d=j.guard?j.shield?"Держи щит":"Держи блок":"Блок",h=o===1?"ФИНТ  •  Жди двойку":`ВТОРОЙ  •  ${d}`;$n.textContent=e&&!Mt.tips?"":h;return}let c=r;if(e&&(c=Mt.tips?mu(e,i,r):""),r){$n.textContent=c;return}j instanceof Ut?j.enemies.some(d=>d.hp>0)&&(c=j.right?"Парируй   •   SHIFT → V":"Молот   •   C → V"):!e&&j.wave===1&&!j.nextWave&&(c=i?"На красном   •   SHIFT или ПРОБЕЛ":"Двойка   •   ЛКМ  →  ПКМ"),!e&&j.guard&&(c=j.shield?"ЩИТ":"БЛОК");const u=j.nearest();if(u&&!i&&(c=`E   •   Взять ${{bat:"биту",lid:"щит",axe:"топор"}[u.item]}`),j.until>j.time&&(c=j.feedback),e?.finale&&e.deaths===yc&&(c=""),e?.nextWave&&!Mt.tips&&!u&&(c=""),(j.attack?.move==="execute"&&!j.attack.hit||typeof j.queued=="object"&&j.queued.move==="execute")&&(c="ДОБИВАНИЕ"),s&&(c=j.counter>j.time?"ПАРИРОВАНИЕ   •   V ДОБИТЬ":"V   •   ДОБИТЬ"),l&&(!e||Mt.tips)){const d=j.guard?"Отпусти SHIFT  →  W ближе":"W  •  Подойди ближе";c=j.counter>j.time?`ПАРИРОВАНИЕ  •  ${d}`:d}$n.textContent=c}async function U_(){const e=Er.onProgress;Er.onProgress=(l,c,u)=>{if(Be==="start"){rn.textContent=c<u?`ЗАГРУЗКА  ${c} / ${u}`:"НА СТАРТ…";const f=Math.round(c/u*100);Ji.style.setProperty("--load",`${f}%`),Ji.setAttribute("aria-valuenow",String(f))}};const t=al.map(l=>l.portrait),n=await __(Xn,Mt,t).finally(()=>{Er.onProgress=e});let i=performance.now(),r=0,o=!1,a=!0;window.addEventListener("resize",()=>{a=!0}),mn.addEventListener("close",()=>{a=!0});function s(l){const c=lt((l-i)/1e3,0,.2);if(i=l,Be==="play"){for(Si+=c*(j instanceof qt?j.speed:1);Si>=wn&&Be==="play";)P_(),Si-=wn;Be==="play"&&ml()}Be==="start"&&(r+=c),Be!=="error"&&(Be==="play"||Be==="start"||o||a)&&(n(j,Be==="start"?r:j.time),a=!1),o=Be==="play",Be!=="error"&&requestAnimationFrame(s)}Be!=="error"&&(s(i),Ji.hidden=!0,Vo.disabled=zo.disabled=rn.disabled=!1,pr())}function gl(){Be="error",en.clear(),ln?.suspend(),document.pointerLockElement&&document.exitPointerLock(),mn.open&&mn.close(),nl.textContent="Проверьте WebGL 2 и загрузку файлов игры",tl.textContent="НЕТ СВЯЗИ",oi.dataset.scene="error",Vo.disabled=zo.disabled=rn.disabled=!0,rn.textContent="АРЕНА НЕДОСТУПНА",il.hidden=Qi.hidden=qo.hidden=ol.hidden=Ji.hidden=!0,rl.hidden=!1,oi.hidden=!1,Wo.hidden=!0}Xn.addEventListener("webglcontextlost",gl);U_().catch(e=>{console.error(e),gl()});
