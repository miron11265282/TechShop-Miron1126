// Miron1126 3D scroll engine. A page sets window.STORY (one entry per .ch/.end section) and window.SHOTS (id -> image file).
import * as THREE from './lib/three.module.js';
import {RoomEnvironment} from './lib/RoomEnvironment.js';
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js';

const BASE=(window.ENGINE_BASE||''),IMGD=window.IMGDIR||'img/';
try{await Promise.all(['800 40px Unbounded','600 40px "Golos Text"','400 30px "Golos Text"','400 30px "PT Mono"'].map(f=>document.fonts.load(f)))}catch(e){}
const cv=document.getElementById('gl');
let R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});if(!R.getContext())throw 0}catch(e){document.body.classList.add('nogl');throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
scene.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),0.04).texture;
const cam=new THREE.PerspectiveCamera(28,1,0.05,50);
const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-2,3,4);scene.add(key);
const warm=new THREE.PointLight(0xffa860,6,8);warm.position.set(2.2,-1,1.5);scene.add(warm);
const stage=new THREE.Group();scene.add(stage);

const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lerp=THREE.MathUtils.lerp;
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,x:c.getContext('2d'),t,key:''}}
function drawOnce(w,h,f){const o=canvas(w,h);f(o.x,w,h);o.t.needsUpdate=true;return o.t}
function rrect(x,X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,r)}
function rrShape(w,h,r){const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s}
const loader=new THREE.TextureLoader();
const TEX={};function shot(id){if(!TEX[id]){const f=(window.SHOTS||{})[id]||(IMGD+id+'.jpg');const t=loader.load(BASE+f);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;TEX[id]=t}return TEX[id]}
const IMG={};function himg(id){if(!IMG[id]){const i=new Image();i.src=BASE+((window.SHOTS||{})[id]||(IMGD+id+'.jpg'));IMG[id]=i}return IMG[id]}
const tvLogo=new Image();tvLogo.src=BASE+IMGD+'tv-logo.png';

/* ---------- phone ---------- */
const W=1.62,H=0.78;
const ph=new THREE.Group();stage.add(ph);
const back=new THREE.Mesh(new RoundedBoxGeometry(W,H,0.014,4,0.1),new THREE.MeshPhysicalMaterial({color:0x2c3138,roughness:.38,metalness:.2,clearcoat:1,clearcoatRoughness:.25}));
const bump=new THREE.Mesh(new RoundedBoxGeometry(0.36,0.36,0.03,4,0.07),new THREE.MeshPhysicalMaterial({color:0x3a4048,roughness:.3,metalness:.5,clearcoat:1}));bump.position.set(-W/2+0.26,H/2-0.26,-0.02);back.add(bump);
const lensM=new THREE.MeshPhysicalMaterial({color:0x05070a,roughness:.05,metalness:.2,clearcoat:1}),ringM=new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:1,roughness:.25});
[[-0.08,0.08],[0.08,0.08],[-0.08,-0.08]].forEach(([x,y])=>{const g=new THREE.CylinderGeometry(0.058,0.058,0.02,40);g.rotateX(Math.PI/2);const ring=new THREE.Mesh(g,ringM);ring.position.set(bump.position.x+x,bump.position.y+y,-0.04);back.add(ring);const g2=new THREE.CylinderGeometry(0.044,0.044,0.022,40);g2.rotateX(Math.PI/2);const l=new THREE.Mesh(g2,lensM);l.position.copy(ring.position);l.position.z-=0.002;back.add(l)});
const copper=new THREE.MeshStandardMaterial({color:0xc07a3a,metalness:1,roughness:.35});
for(let i=0;i<9;i++){const tr=new THREE.Mesh(new THREE.TorusGeometry(0.06+i*0.018,0.005,8,64),copper);tr.position.set(0.25,0,0.01);back.add(tr)}
const nfc=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.46,0.002),new THREE.MeshStandardMaterial({color:0x1b1d21,roughness:.8}));nfc.position.set(0.25,0,0.0075);back.add(nfc);
const logo=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.12),new THREE.MeshBasicMaterial({transparent:true,map:drawOnce(700,120,(c,w,h)=>{c.fillStyle='rgba(255,255,255,.22)';c.font='800 76px Unbounded';c.textAlign='center';c.textBaseline='middle';c.fillText('Miron1126',w/2,h/2+4)})}));logo.rotation.y=Math.PI;logo.position.set(0.2,-0.05,-0.0075);back.add(logo);
const battTex=drawOnce(640,520,(c,w,h)=>{c.fillStyle='#17191d';c.fillRect(0,0,w,h);c.fillStyle='#F2700C';c.fillRect(0,0,w,70);c.fillStyle='#17191d';c.font='800 40px Unbounded';c.fillText('Miron1126',28,50);c.fillStyle='#e8eaed';c.font='600 52px "Golos Text"';c.fillText('Li-ion 4500 mAh',28,170);c.font='400 30px "Golos Text"';c.fillStyle='#9aa0a8';c.fillText('Не разбирать. Разве что в игре.',28,230);for(let i=0;i<60;i++){c.fillStyle='#e8eaed';c.fillRect(28+i*6,h-120,(i*7%3)+1,80)}});
const darkM=new THREE.MeshStandardMaterial({color:0x22252a,roughness:.6});
const batt=new THREE.Mesh(new RoundedBoxGeometry(0.72,0.6,0.03,3,0.02),[darkM,darkM,darkM,darkM,new THREE.MeshStandardMaterial({map:battTex,roughness:.5}),darkM]);batt.position.set(0.3,-0.02,0);
const pcbTex=drawOnce(1024,1024,(c,w,h)=>{c.fillStyle='#0f4d33';c.fillRect(0,0,w,h);c.strokeStyle='#2f8a5c';c.lineWidth=3;for(let i=0;i<140;i++){let x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){rnd()<.5?x+=(rnd()-.5)*260:y+=(rnd()-.5)*260;c.lineTo(x,y)}c.stroke()}c.fillStyle='#c9a64a';for(let i=0;i<220;i++){c.beginPath();c.arc(rnd()*w,rnd()*h,4,0,7);c.fill()}});
const board=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.66,0.016),new THREE.MeshStandardMaterial({map:pcbTex,roughness:.55,metalness:.1}));board.position.set(-0.42,0,0);
const shieldM=new THREE.MeshStandardMaterial({color:0xc8ccd2,metalness:1,roughness:.32});
[[-0.09,0.12,0.26,0.22],[0.12,-0.12,0.2,0.24],[-0.14,-0.17,0.16,0.14],[0.16,0.18,0.14,0.12]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.022),shieldM);m.position.set(x,y,0.018);board.add(m)});
const flex=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.05,0.004),new THREE.MeshStandardMaterial({color:0xd98a1e,roughness:.4,metalness:.3}));flex.position.set(0.3,0.25,0.012);board.add(flex);
const inner=new THREE.Group();inner.add(board,batt);
const fsh=rrShape(W,H,0.1);fsh.holes.push(rrShape(W-0.05,H-0.05,0.08));
const metal=new THREE.MeshStandardMaterial({color:0xb9bec6,metalness:1,roughness:.28});
const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(fsh,{depth:0.05,bevelEnabled:true,bevelSize:0.006,bevelThickness:0.006,bevelSegments:3,curveSegments:16}),metal);frame.geometry.translate(0,0,-0.025);
const sideBtn=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.012,0.022),metal);sideBtn.position.set(0.35,H/2+0.006,0);frame.add(sideBtn);
const scrM=new THREE.MeshBasicMaterial({toneMapped:false});
const panel=new THREE.Mesh(new RoundedBoxGeometry(W-0.03,H-0.03,0.01,3,0.08),new THREE.MeshStandardMaterial({color:0x050608,roughness:.3}));
const scr=new THREE.Mesh(new THREE.PlaneGeometry(W-0.09,H-0.09),scrM);scr.position.z=0.0055;panel.add(scr);
const glass=new THREE.Mesh(new RoundedBoxGeometry(W-0.01,H-0.01,0.008,3,0.09),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.12,roughness:0,clearcoat:1,envMapIntensity:1.6}));
const layers=[[glass,0.05,0.8],[panel,0.035,0.52],[frame,0,0.17],[inner,-0.012,-0.24],[back,-0.042,-0.72]];
layers.forEach(([m])=>ph.add(m));
const matTex=drawOnce(1024,640,(c,w,h)=>{c.fillStyle='#1f7a72';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=2;for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.fillStyle='rgba(255,255,255,.55)';for(let x=0;x<w;x+=16)c.fillRect(x,0,2,x%64?10:20);c.font='600 22px "Golos Text"';c.fillText('Коврик мастера Miron1126',30,h-28)});
const mat=new THREE.Mesh(new THREE.PlaneGeometry(2.7,1.7),new THREE.MeshStandardMaterial({map:matTex,roughness:.9,transparent:true}));mat.position.z=-0.06;mat.userData.skip=1;ph.add(mat);
const cable=new THREE.Group();cable.userData.skip=1;ph.add(cable);
const cableM=new THREE.MeshStandardMaterial({color:0xf2f3f5,roughness:.5});
const plug=new THREE.Mesh(new RoundedBoxGeometry(0.16,0.09,0.05,2,0.015),cableM);plug.position.x=0.08;cable.add(plug);
const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,1.3,12),cableM);cord.rotation.z=Math.PI/2;cord.position.x=0.8;cable.add(cord);

/* ---------- PC ---------- */
const pc=new THREE.Group();stage.add(pc);
const beige=new THREE.MeshStandardMaterial({color:0xd9d0b8,roughness:.55}),beige2=new THREE.MeshStandardMaterial({color:0xc9bfa5,roughness:.6}),blackM=new THREE.MeshStandardMaterial({color:0x1b1c1e,roughness:.5});
const mon=new THREE.Group();pc.add(mon);mon.position.set(-0.3,0.12,0);
mon.add(new THREE.Mesh(new RoundedBoxGeometry(1.12,0.92,0.14,4,0.05),beige));
const tube=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.6,0.6,4,1),beige2);tube.rotation.x=Math.PI/2;tube.rotation.y=Math.PI/4;tube.scale.set(1,1,0.8);tube.position.z=-0.36;mon.add(tube);
const monM=new THREE.MeshBasicMaterial({toneMapped:false});
const monScr=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.675),monM);monScr.position.set(0,0.03,0.0705);mon.add(monScr);
const monFrame=new THREE.Mesh(new THREE.PlaneGeometry(0.96,0.73),blackM);monFrame.position.set(0,0.03,0.0702);mon.add(monFrame);
const stand=new THREE.Mesh(new RoundedBoxGeometry(0.5,0.08,0.4,2,0.03),beige2);stand.position.set(0,-0.5,-0.1);mon.add(stand);
const led=new THREE.Mesh(new THREE.SphereGeometry(0.014,12,8),new THREE.MeshBasicMaterial({color:0x34d36a}));led.position.set(0.46,-0.38,0.072);mon.add(led);
const tower=new THREE.Group();pc.add(tower);tower.position.set(0.78,0.02,-0.05);
tower.add(new THREE.Mesh(new RoundedBoxGeometry(0.42,1.04,0.86,3,0.03),beige));
[[0.36,0.1],[0.22,0.1],[0.08,0.07]].forEach(([y,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.32,h,0.01),beige2);m.position.set(0,y,0.432);tower.add(m);const s=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.012,0.012),blackM);s.position.set(0,y,0.438);tower.add(s)});
const pwr=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.02,24),beige2);pwr.rotation.x=Math.PI/2;pwr.position.set(0,-0.22,0.435);tower.add(pwr);
const tled=new THREE.Mesh(new THREE.SphereGeometry(0.012,12,8),new THREE.MeshBasicMaterial({color:0x34d36a}));tled.position.set(0.12,-0.22,0.435);tower.add(tled);
const keyTex=drawOnce(1024,320,(c,w,h)=>{c.fillStyle='#d9d0b8';c.fillRect(0,0,w,h);c.fillStyle='#ece5d2';for(let r=0;r<5;r++)for(let k=0;k<15;k++)c.fillRect(24+k*66,22+r*58,54,46);c.fillRect(200,22+5*58-10,500,30)});
const kb=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.04,0.32),[beige,beige,new THREE.MeshStandardMaterial({map:keyTex,roughness:.6}),beige,beige,beige]);kb.position.set(-0.3,-0.48,0.55);kb.rotation.x=0.08;pc.add(kb);
pc.scale.setScalar(0.82);

/* ---------- frying pan, pancake, stove (CookingMiron1126) ---------- */
const pan=new THREE.Group();stage.add(pan);pan.visible=false;
const iron=new THREE.MeshStandardMaterial({color:0x2a2d31,roughness:.42,metalness:.75});
const panIn=new THREE.MeshStandardMaterial({color:0x1c1e21,roughness:.6,metalness:.5});
const lp=[];[[0,0],[0.6,0],[0.66,0.01],[0.7,0.05],[0.74,0.13],[0.76,0.15],[0.73,0.15],[0.69,0.07],[0.64,0.035],[0,0.035]].forEach(([r,y])=>lp.push(new THREE.Vector2(r,y)));
const panBody=new THREE.Mesh(new THREE.LatheGeometry(lp,64),iron);pan.add(panBody);
const panFloor=new THREE.Mesh(new THREE.CircleGeometry(0.64,64),panIn);panFloor.rotation.x=-Math.PI/2;panFloor.position.y=0.036;pan.add(panFloor);
const wood=new THREE.MeshStandardMaterial({map:drawOnce(256,64,(c,w,h)=>{c.fillStyle='#7a4a26';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.strokeStyle=`rgba(${40+rnd()*40},${20+rnd()*20},10,.35)`;c.lineWidth=1+rnd()*2;c.beginPath();const y=rnd()*h;c.moveTo(0,y);c.bezierCurveTo(w*.3,y+rnd()*8-4,w*.6,y+rnd()*8-4,w,y+rnd()*6-3);c.stroke()}}),roughness:.7});
const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.045,0.22,16),iron);neck.rotation.z=Math.PI/2+0.18;neck.position.set(0.85,0.12,0);pan.add(neck);
const handle=new THREE.Mesh(new RoundedBoxGeometry(0.62,0.08,0.1,3,0.035),wood);handle.position.set(1.22,0.19,0);handle.rotation.z=0.18;pan.add(handle);
function cake(top){return drawOnce(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,top?'#f2c66b':'#f7dc95');g.addColorStop(.8,top?'#e0a447':'#efc979');g.addColorStop(1,top?'#b8742a':'#d9a95a');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<(top?150:60);i++){const r=2+rnd()*(top?11:6),x=w/2+(rnd()-.5)*w*.9,y=h/2+(rnd()-.5)*h*.9;c.fillStyle=top?`rgba(${120+rnd()*40},${60+rnd()*30},20,${.25+rnd()*.4})`:`rgba(200,150,70,${.2+rnd()*.25})`;c.beginPath();c.ellipse(x,y,r,r*(.6+rnd()*.5),rnd()*3,0,7);c.fill()}})}
const cakeSide=new THREE.MeshStandardMaterial({color:0xd9a050,roughness:.8});
const pancake=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.025,64),[cakeSide,new THREE.MeshStandardMaterial({map:cake(0),roughness:.75}),new THREE.MeshStandardMaterial({map:cake(1),roughness:.75})]);
pancake.position.y=0.05;pan.add(pancake);
// stove: dark stGlass top with a glowing burner and gas flames
const stove=new THREE.Group();stove.userData.skip=1;pan.add(stove);
const enamel=new THREE.MeshStandardMaterial({color:0xefe9df,roughness:.45,metalness:.1});
const stBody=new THREE.Mesh(new RoundedBoxGeometry(2.3,0.5,1.7,4,0.06),enamel);stBody.position.set(0.15,-0.43,0);stove.add(stBody);
const stGlass=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.02,1.6),new THREE.MeshStandardMaterial({color:0x121417,roughness:.15,metalness:.4}));stGlass.position.set(0.15,-0.17,0);stove.add(stGlass);
const ringMat=new THREE.MeshBasicMaterial({color:0xff5a1f,transparent:true,opacity:0});
const burner=new THREE.Mesh(new THREE.RingGeometry(0.42,0.6,64),ringMat);burner.rotation.x=-Math.PI/2;burner.position.set(0,-0.155,0);stove.add(burner);
const burner2=new THREE.Mesh(new THREE.RingGeometry(0.2,0.3,48),new THREE.MeshBasicMaterial({color:0x2a2d31}));burner2.rotation.x=-Math.PI/2;burner2.position.set(0.95,-0.155,0.45);stove.add(burner2);
const flames=new THREE.Group();stove.add(flames);const flameMat=new THREE.MeshBasicMaterial({color:0x4aa8ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
for(let i=0;i<18;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.035,0.14,8),flameMat);const a=i/18*Math.PI*2;f.position.set(Math.cos(a)*0.47,-0.09,Math.sin(a)*0.47);f.userData.a=a;flames.add(f)}
const knobs=[];for(let i=0;i<4;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.05,24),new THREE.MeshStandardMaterial({color:0x2a2d31,roughness:.4}));k.rotation.x=Math.PI/2;k.position.set(-0.55+i*0.3,-0.4,0.87);stove.add(k);knobs.push(k)}
// plate with a growing stack, berries and sour cream
const plate=new THREE.Group();plate.userData.skip=1;pan.add(plate);plate.position.set(-1.35,-0.15,0.15);
const plateM=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.5,0.04,64),new THREE.MeshStandardMaterial({color:0xfbfaf6,roughness:.25}));plate.add(plateM);
const rim=new THREE.Mesh(new THREE.TorusGeometry(0.6,0.012,8,64),new THREE.MeshStandardMaterial({color:0xF2700C,roughness:.4}));rim.rotation.x=Math.PI/2;rim.position.y=0.022;plate.add(rim);
const stack=[];for(let i=0;i<7;i++){const c=pancake.clone();c.position.set((rnd()-.5)*0.03,0.04+i*0.028,(rnd()-.5)*0.03);c.scale.setScalar(0.92);c.rotation.y=rnd()*6;plate.add(c);stack.push(c)}
const cream=new THREE.Mesh(new THREE.SphereGeometry(0.14,24,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xfffbf0,roughness:.35}));cream.scale.y=.55;plate.add(cream);
const berries=[];for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.045,16,12),new THREE.MeshStandardMaterial({color:i%2?0x7a1430:0x2b2a6e,roughness:.3}));const a=i/6*Math.PI*2+.4;b.userData.o=[Math.cos(a)*0.24,Math.sin(a)*0.24];plate.add(b);berries.push(b)}
// steam
const steamTex=drawOnce(64,64,(c,w,h)=>{const g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
const steam=[];for(let i=0;i<14;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:steamTex,transparent:true,depthWrite:false,opacity:0}));sp.userData.o=rnd();sp.userData.x=(rnd()-.5)*0.8;sp.userData.z=(rnd()-.5)*0.6;pan.add(sp);steam.push(sp)}
const panParts=[panBody,panFloor,neck,handle,pancake];
function cookPan(s,t){// s.flip 0..1 toss, s.stove 0..1 stove fade-in, s.fire 0..1, s.stack 0..1, s.steam 0..1
 const f=s.flip||0,ft=window.__flipT?cl((performance.now()-window.__flipT)/850):1,n=(window.__flips||0)-(ft<1?1:0),u=Math.max(Math.sin(Math.PI*f),Math.sin(Math.PI*ft)*1.1);pancake.position.set(-0.02*u,0.05+u*0.85,0);pancake.rotation.set(0,0,0);pancake.rotation.x=-Math.PI*(ease(cl(f))+n+ease(ft));pancake.rotation.z=u*0.25;
 const st=s.stove||0;stove.visible=st>0.01;stove.position.y=-0.6*(1-ease(st));[stBody.material,stGlass.material].forEach(m=>{m.transparent=st<1;m.opacity=st});
 const fire=s.fire||0;ringMat.opacity=fire*0.55;flames.visible=fire>0.02;flames.children.forEach((fl,i)=>{const k=0.7+0.3*Math.sin(t*14+i*1.7);fl.scale.set(1,fire*k,1);fl.position.y=-0.15+0.07*fire*k});
 knobs[0].rotation.y=fire*2.2;
 const sk=s.stack||0;plate.visible=sk>0.01;plate.scale.setScalar(Math.max(0.001,ease(cl(sk*3))));stack.forEach((c,i)=>c.visible=sk*8>i+1);const top=Math.min(7,Math.floor(sk*8));cream.position.y=0.04+top*0.028+0.01;cream.visible=sk>0.8;berries.forEach((b,i)=>{b.visible=sk>0.85+i*0.02;b.position.set(b.userData.o[0],cream.position.y+0.02,b.userData.o[1])});
 const sm=s.steam||0;steam.forEach(p=>{const a=(t*0.35+p.userData.o)%1;p.position.set(p.userData.x+Math.sin(t+p.userData.o*9)*0.06,0.12+a*1.1,p.userData.z);p.scale.setScalar(0.25+a*0.5);p.material.opacity=sm*0.3*Math.sin(Math.PI*a)})}


/* ---------- screens ---------- */
const fast=canvas(1260,600),boot=canvas(1024,768),reel=canvas(1260,600),chat=canvas(1260,600),numc=canvas(1260,600),gl=canvas(1260,600),hub=canvas(1260,600);
const OS=[["MS-DOS 1.25",1982,"l"],["Windows 98",1998,"u"],["Windows 10",2015,"u"],["Mac System 6",1988,"e"],["OS X El Capitan",2015,"u"],["iOS 5",2011,"r"],["Android 1.5 Cupcake",2009,"e"],["Android 12",2021,"c"],["Tizen",2018,"r"],["EMUI 5",2016,"c"],["ColorOS 13",2022,"c"],["Nothing OS 3.0",2024,"r"],["CyanogenMod 11",2013,"u"],["LineageOS 18.1",2021,"c"],["Firefox OS",2013,"e"],["Ubuntu 4.10",2004,"e"],["Debian 13",2025,"u"],["Zorin OS 17",2023,"c"],["FydeOS",2018,"r"],["HP-UX 11i",2000,"l"],["RISC OS 5",2002,"e"],["Palm webOS",2009,"e"],["KaiOS 2.5",2017,"r"],["Solaris 2.6",1997,"l"]];
const RC={c:'#9aa3ad',u:'#3ddc84',r:'#4aa3ff',e:'#b25cff',l:'#ffb020'};
function portrait(o,f){const x=o.x;x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1260,600);x.translate(1260,0);x.rotate(Math.PI/2);f(x,600,1260);x.restore();o.t.needsUpdate=true}
const D={};
D.fast=p=>{const k='f'+Math.round(p*100);if(fast.key===k)return fast.t;fast.key=k;const x=fast.x,w=1260,h=600;
 x.fillStyle='#050a14';x.fillRect(0,0,w,h);x.fillStyle='#3ddc84';x.font='800 64px Unbounded';x.fillText('FASTBOOT',60,110);
 x.font='400 30px "PT Mono"';x.fillStyle='#9fb4c8';['PRODUCT_NAME - miron','BOOTLOADER - unlocked','SECURE BOOT - no','USB - '+(p>0?'connected':'waiting')].forEach((s,i)=>x.fillText(s,60,180+i*42));
 x.fillStyle=p>=1?'#3ddc84':'#fff';x.font='600 40px "Golos Text"';x.fillText(p<=0?'Подключи кабель':p<1?"Writing 'system'  "+Math.round(p*100)+'%':'Прошивка установлена',60,430);
 x.fillStyle='#1a2533';rrect(x,60,470,w-120,26,13);x.fill();x.fillStyle='#3ddc84';if(p>0){rrect(x,60,470,(w-120)*p,26,13);x.fill()}fast.t.needsUpdate=true;return fast.t};
D.boot=(kbP,spl,B)=>{B=B||{};const nm=B.name||'TechVerse',sub=B.sub||'Открываем кейсы с операционками',lg=B.logo===undefined?tvLogo:null;const w=1024,h=768,x=boot.x,k='b'+nm+Math.round(kbP*200)+'_'+Math.round(spl*50);if(boot.key===k)return boot.t;boot.key=k;
 if(spl<=0){x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#c8c8c8';x.font='400 30px "PT Mono"';
  ['Miron BIOS v1.126, Energy Saving Edition','(C) 1995-2026 miron1126','','Main Processor : Pentium MMX 233MHz','Memory Testing : '+String(Math.round(kbP*65536)).padStart(5,' ')+'K'+(kbP>=1?' OK':''),'','Detecting IDE Primary Master  ... '+(kbP>0.6?nm.toUpperCase()+' HDD':''),'Detecting IDE Primary Slave   ... '+(kbP>0.8?'CD-ROM 52X':''),'',kbP>=1?'Loading '+nm+'...':''].forEach((s,i)=>x.fillText(s,40,70+i*44));
  x.fillText('Press DEL to enter SETUP',40,h-40);if(kbP<1&&Math.round(kbP*40)%2)x.fillRect(40,70+10*44-26,18,30)}
 else{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,B.c1||'#0b1b3a');g.addColorStop(1,B.c2||'#1d0b3a');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=Math.min(1,spl*2);
  if(lg&&lg.complete)x.drawImage(lg,w/2-96,h/2-170,192,192);x.fillStyle='#fff';x.font='800 72px Unbounded';x.textAlign='center';x.fillText(nm,w/2,lg?h/2+90:h/2+20);x.font='400 28px "Golos Text"';x.fillStyle='#d6dcff';x.fillText(sub,w/2,lg?h/2+140:h/2+80);
  x.fillStyle='#ffffff22';x.fillRect(w/2-200,h/2+190,400,8);x.fillStyle='#ffd34d';x.fillRect(w/2-200,h/2+190,400*spl,8);x.textAlign='left';x.globalAlpha=1}
 boot.t.needsUpdate=true;return boot.t};
D.reel=t=>{const x=reel.x,w=1260,h=600;x.fillStyle='#07070c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='800 40px Unbounded';x.fillText('TechVerse',40,70);x.font='400 26px "Golos Text"';x.fillStyle='#9aa3ad';x.fillText('Кейс «Все эпохи»',40,110);
 const cw=210,off=(t*420)%(cw*OS.length);for(let i=-1;i<8;i++){const n=Math.floor(off/cw)+i,o=OS[((n%OS.length)+OS.length)%OS.length],X=i*cw-(off%cw)+20,Y=170;
  x.fillStyle='#15151f';rrect(x,X,Y,cw-20,300,16);x.fill();x.fillStyle=RC[o[2]];x.fillRect(X,Y+290,cw-20,10);x.globalAlpha=.18;rrect(x,X+30,Y+30,cw-80,130,14);x.fill();x.globalAlpha=1;x.fillStyle='#fff';x.font='600 22px "Golos Text"';
  let line='',ly=Y+200;o[0].split(' ').forEach(wd=>{if(x.measureText(line+wd).width>cw-50){x.fillText(line,X+16,ly);ly+=28;line=''}line+=wd+' '});x.fillText(line,X+16,ly);x.fillStyle='#9aa3ad';x.font='400 20px "Golos Text"';x.fillText(o[1],X+16,Y+270)}
 x.fillStyle='#ffd34d';x.fillRect(w/2-3,150,6,340);reel.t.needsUpdate=true;return reel.t};
D.chat=q=>{const k='c'+Math.round(q*120);if(chat.key===k)return chat.t;chat.key=k;
 portrait(chat,(x,w,h)=>{const msg='Скачай miron1126mess, он бесплатный';
  if(q<0.66){x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1aa0e0';x.fillRect(0,0,w,130);x.fillStyle='#fff';x.font='600 36px "Golos Text"';x.fillText('Фоня',120,80);x.beginPath();x.arc(66,66,34,0,7);x.fill();x.fillStyle='#1aa0e0';x.font='800 34px Unbounded';x.fillText('Ф',52,80);
   const bub=(t,y,me)=>{x.font='400 30px "Golos Text"';const lines=[];let l='';t.split(' ').forEach(wd=>{if(x.measureText(l+wd).width>360){lines.push(l);l=''}l+=wd+' '});lines.push(l);const bw=Math.min(420,Math.max(...lines.map(s=>x.measureText(s).width))+40),bh=lines.length*40+28,bx=me?w-bw-30:30;
    x.fillStyle=me?'#1aa0e0':'#eef1f5';rrect(x,bx,y,bw,bh,22);x.fill();x.fillStyle=me?'#fff':'#15171b';lines.forEach((s,i)=>x.fillText(s,bx+20,y+46+i*40));return y+bh+20};
   let y=bub('Привет! Я Фоня из miron1126mess',170,0);y=bub('Что умеешь?',y,1);y=bub('Чаты, группы, каналы, голосовые и звонки',y,0);
   const typed=msg.slice(0,Math.round(cl(q/0.42)*msg.length));if(q>0.45){y=bub(msg,y,1);x.fillStyle='#1aa0e0';x.font='400 24px "Golos Text"';x.fillText('доставлено ✓✓',w-230,y)}
   x.fillStyle='#f2f4f7';x.fillRect(0,h-130,w,130);x.fillStyle='#fff';rrect(x,24,h-105,w-150,80,40);x.fill();x.fillStyle='#15171b';x.font='400 30px "Golos Text"';x.fillText(q>0.45?'':typed+(Math.round(q*60)%2?'|':''),50,h-52);
   x.fillStyle='#1aa0e0';x.beginPath();x.arc(w-64,h-65,40,0,7);x.fill()}
  else{const a=cl((q-0.66)/0.15);x.fillStyle='#fff';x.fillRect(0,0,w,h);x.globalAlpha=a;x.fillStyle='#15171b';x.font='600 30px "Golos Text"';x.fillText('miron1126mess',40,80);x.font='300 70px "Golos Text"';x.fillText('чаты',40,190);x.fillStyle='#9aa3ad';x.fillText('  группы',190,190);
   [['Ф','#1aa0e0','Фоня','Скачай miron1126mess...'],['М','#e0457b','Мирон','завтра выкладываю обнову'],['T','#7a3df0','TechVerse','вышла 5.3.2'],['P','#00a37a','PhoneLogy','кто починил 100 телефонов?'],['К','#f08a24','Кодеры','голосовое 0:14'],['N','#e3a21a','Нумерология','число дня: 7']].forEach((r,i)=>{const y=260+i*150;x.fillStyle=r[1];x.fillRect(40,y,100,100);x.fillStyle='#fff';x.font='600 44px "Golos Text"';x.fillText(r[0],74,y+66);x.fillStyle='#15171b';x.font='600 34px "Golos Text"';x.fillText(r[2],170,y+40);x.fillStyle='#6b7280';x.font='400 28px "Golos Text"';x.fillText(r[3],170,y+86)});
   x.fillStyle='#1aa0e0';x.beginPath();x.arc(w-90,h-110,50,0,7);x.fill();x.fillStyle='#fff';x.font='300 64px "Golos Text"';x.fillText('+',w-110,h-88);x.globalAlpha=1}});return chat.t};
const callc=canvas(1260,600);
D.call=(q,t)=>{portrait(callc,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1aa0e0');g.addColorStop(1,'#0b5f8a');x.fillStyle=g;x.fillRect(0,0,w,h);
 const cy=430,on=q>0.45;if(!on){for(let i=0;i<3;i++){const r=((t*0.8+i/3)%1);x.strokeStyle='rgba(255,255,255,'+(1-r)*.6+')';x.lineWidth=4;x.beginPath();x.arc(w/2,cy,110+r*170,0,7);x.stroke()}}
 x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.arc(w/2,cy,110,0,7);x.fill();x.fillStyle='#fff';x.font='300 110px "Golos Text"';x.textAlign='center';x.fillText('Ф',w/2,cy+38);
 x.font='500 52px "Golos Text"';x.fillText('Фоня',w/2,cy+230);x.font='400 32px "Golos Text"';x.globalAlpha=.85;const sec=Math.round(cl((q-0.45)/0.55)*94);x.fillText(on?('0'+(sec/60|0)).slice(-2)+':'+('0'+sec%60).slice(-2):'вызов…',w/2,cy+285);x.globalAlpha=1;
 [[w/2-170,'#ffffff33'],[w/2,'#e0263c'],[w/2+170,'#ffffff33']].forEach(([cx,c])=>{x.fillStyle=c;x.beginPath();x.arc(cx,h-200,62,0,7);x.fill()});x.textAlign='left'});return callc.t};
const today=new Date(),dd=today.getDate(),mm=today.getMonth()+1,yy=today.getFullYear();
const dsum=n=>String(n).split('').reduce((a,b)=>a+ +b,0);const red=n=>{while(n>9&&n!==11&&n!==22)n=dsum(n);return n};
const dayNum=red(dsum(dd)+dsum(mm)+dsum(yy));
const MEAN={1:'День начинать новое',2:'День договариваться',3:'День творить',4:'День наводить порядок',5:'День перемен',6:'День помогать близким',7:'День подумать и разобраться',8:'День для денег и дел',9:'День закончить начатое',11:'День интуиции',22:'День больших планов'};
const ds=String(dd)+String(mm)+String(yy),na=dsum(ds),nb=dsum(na),nc=Math.abs(na-2*+String(dd)[0]),nd=dsum(nc);
const cnt=[0,0,0,0,0,0,0,0,0,0];(ds+na+nb+nc+nd).split('').forEach(ch=>cnt[+ch]++);
const CELL={1:'характер',2:'энергия',3:'интерес',4:'здоровье',5:'логика',6:'труд',7:'удача',8:'долг',9:'память'};
D.num=q=>{const k='n';if(numc.key===k)return numc.t;numc.key=k;portrait(numc,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4f7fb');g.addColorStop(1,'#dfe9f7');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='#15171b';x.font='600 30px "Golos Text"';x.fillText('Нумерология',40,80);x.fillStyle='#6b7280';x.font='400 28px "Golos Text"';x.fillText('Сегодня, '+today.toLocaleDateString('ru-RU',{day:'numeric',month:'long'}),40,140);
 x.fillStyle='#1aa0e0';x.font='800 300px Unbounded';x.textAlign='center';x.fillText(String(dayNum),w/2,560);x.textAlign='left';x.fillStyle='#15171b';x.font='600 40px "Golos Text"';x.fillText('Число дня',40,660);x.font='400 32px "Golos Text"';x.fillStyle='#374151';x.fillText(MEAN[dayNum],40,720);
 x.fillStyle='#1aa0e0';rrect(x,40,h-200,w-80,100,20);x.fill();x.fillStyle='#fff';x.font='600 32px "Golos Text"';x.fillText('Мой квадрат Пифагора',80,h-138)});return numc.t};
D.glitch=q=>{const k='g'+Math.round(q*80);if(gl.key===k)return gl.t;const im=himg('signallost');if(!im.complete)return gl.t;gl.key=k;const x=gl.x,w=1260,h=600;
 x.fillStyle='#0b0c10';x.fillRect(0,0,w,h);const n=24,sh=h/n;let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let i=0;i<n;i++){const off=(r()-.5)*900*(1-ease(cl(q)));x.drawImage(im,0,i*sh*im.height/h,im.width,sh*im.height/h,off,i*sh,w,sh+1)}
 if(q<1){x.fillStyle='rgba(255,60,80,.12)';for(let i=0;i<30;i++)x.fillRect(r()*w,r()*h,r()*200,2)}
 x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,h-64,w,64);x.fillStyle=q>=1?'#3ddc84':'#ffb020';x.font='600 30px "Golos Text"';x.fillText(q>=1?'IMG_0412.JPG восстановлен':'Сборка секторов: '+Math.round(q*100)+'%',30,h-22);gl.t.needsUpdate=true;return gl.t};
D.hub=q=>{const k='h'+Math.round(q*40);if(hub.key===k)return hub.t;const im=himg('hub');if(!im.complete)return hub.t;hub.key=k;const x=hub.x,w=1260,h=600;x.drawImage(im,0,0,w,h);
 const a=cl((q-0.35)/0.25);if(a>0){x.fillStyle='rgba(8,10,14,'+(.55*a)+')';x.fillRect(0,0,w,h);const px=w-430*a;x.fillStyle='#14171c';rrect(x,px,30,400,h-60,22);x.fill();x.fillStyle='#fff';x.font='600 30px "Golos Text"';x.fillText('Чат поверх игры',px+28,84);x.fillStyle='#9aa3ad';x.font='400 22px "Golos Text"';x.fillText('Shift + Tab',px+28,118);
  [['Аня','кто прошёл главу 3?'],['Мирон','вышла v16, качайте'],['Петя','у меня рекорд 9000']].forEach((m,i)=>{x.fillStyle='#1f242b';rrect(x,px+24,160+i*110,352,90,16);x.fill();x.fillStyle='#ff8a1f';x.font='600 22px "Golos Text"';x.fillText(m[0],px+44,196+i*110);x.fillStyle='#e6e9ee';x.font='400 22px "Golos Text"';x.fillText(m[1],px+44,228+i*110)})}
 hub.t.needsUpdate=true;return hub.t};

/* ---------- numerology digits ---------- */
const digits=new THREE.Group();stage.add(digits);
[1,4,7,2,5,8,3,6,9].forEach((n,i)=>{const t=drawOnce(256,256,(x,w,h)=>{x.fillStyle='#ffffff';rrect(x,8,8,w-16,h-16,28);x.fill();x.strokeStyle='#d6dbe2';x.lineWidth=3;x.stroke();x.fillStyle=cnt[n]?'#15171b':'#b8bec7';x.font=(cnt[n]>3?'800 48px':'800 64px')+' Unbounded';x.textAlign='center';x.fillText(cnt[n]?String(n).repeat(cnt[n]):'—',w/2,138);x.fillStyle='#6b7280';x.font='500 26px "Golos Text"';x.fillText(CELL[n],w/2,204)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.userData.grid=new THREE.Vector3((i%3-1)*0.36,(1-Math.floor(i/3))*0.36,0);s.userData.from=new THREE.Vector3(-0.97+(rnd()-.5)*0.4,(rnd()-.5)*0.4,-0.3);s.userData.d=i*0.04;digits.add(s)});

/* ---------- morph cubes ---------- */
const NC=1500;
const cubes=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xF2700C,emissive:0x6a2600,roughness:.45,metalness:.2}),NC);cubes.frustumCulled=false;stage.add(cubes);cubes.visible=false;
const cr=[];for(let i=0;i<NC;i++)cr.push({d:rnd()*0.35,h:0.15+rnd()*0.5,s:0.018+rnd()*0.03,r:rnd()*6,sp:(rnd()-.5)*8});
const dummy=new THREE.Object3D();
function sample(root){root.updateMatrixWorld(true);const inv=stage.matrixWorld.clone().invert(),parts=[];let tot=0;
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let p=o;while(p&&p!==root){if(p.userData.skip)return;p=p.parent}if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,s=new THREE.Vector3();b.getSize(s);const ws=new THREE.Vector3();o.getWorldScale(ws);s.multiply(ws);const a=2*(s.x*s.y+s.y*s.z+s.x*s.z)+1e-4;tot+=a;parts.push({o,b,a})});
 const out=[];for(let i=0;i<NC;i++){let r=rnd()*tot,pp=parts[0];for(const p of parts){if((r-=p.a)<=0){pp=p;break}}const b=pp.b,v=new THREE.Vector3(lerp(b.min.x,b.max.x,rnd()),lerp(b.min.y,b.max.y,rnd()),lerp(b.min.z,b.max.z,rnd()));const k=['x','y','z'][Math.floor(rnd()*3)];v[k]=rnd()<.5?b.min[k]:b.max[k];v.applyMatrix4(pp.o.matrixWorld).applyMatrix4(inv);out.push(v)}return out}
function morph(m,A,B){cubes.visible=m>0&&m<1;if(!cubes.visible)return;for(let i=0;i<NC;i++){const c=cr[i],u=cl((m-c.d)/0.65),e=ease(u);dummy.position.lerpVectors(A[i],B[i],e);dummy.position.y+=Math.sin(Math.PI*e)*c.h;dummy.position.x+=Math.sin(Math.PI*e)*Math.sin(c.r)*0.25;dummy.rotation.set(c.r+e*c.sp,c.r*2+e*c.sp,0);dummy.scale.setScalar(c.s*(0.35+0.9*Math.sin(Math.PI*u)));dummy.updateMatrix();cubes.setMatrixAt(i,dummy.matrix)}cubes.instanceMatrix.needsUpdate=true}

/* ---------- states ---------- */
const POSE={front:{p:[0,0,0],r:[0.16,-0.32,-0.08],s:1.08},expl:{p:[-0.1,0,0],r:[0.42,-1.02,-0.12],s:0.92},mat:{p:[0,-0.1,0],r:[-1.05,0,0.05],s:1.05},spin:{p:[0,0,0],r:[0.12,0,0],s:1},chat:{p:[0,0.02,0],r:[0.08,-0.28,Math.PI/2],s:0.92},num:{p:[-0.55,0,0],r:[0.1,0.32,Math.PI/2],s:0.8},old:{p:[0,0,0],r:[0.5,0.45,0.12],s:1},end:{p:[0,0,0],r:[0.16,-0.4,-0.08],s:1},pc:{p:[0,0,0],r:[0.08,-0.42,0],s:0.82},pcface:{p:[0,0,0],r:[0,0,0],s:0.82},pan:{p:[0,-0.1,0],r:[0.62,-0.35,0.04],s:0.95},stove:{p:[-0.12,0.12,0],r:[0.5,-0.5,0.02],s:0.66},plate:{p:[0.12,0.1,0],r:[0.55,-0.2,0.02],s:0.6}};
const base=(o,pose)=>({obj:o,p:[...POSE[pose].p],r:[...POSE[pose].r],s:POSE[pose].s,e:0,mat:0,cab:0,zoom:0,dig:0,spin:0,flip:0,stove:0,fire:0,stack:0,steam:0,key:o+pose});
/* page widgets draw into window.WCANVAS and set window.WDIRTY=1; engine shows it on the monitor (pcw) or phone (phw) */
const WT={};function wtex(ph){const c=window.WCANVAS;if(!c)return null;
 if(!WT.m){WT.m=new THREE.CanvasTexture(c);WT.m.colorSpace=THREE.SRGBColorSpace;WT.m.anisotropy=8;if(c.height>c.width){WT.po=document.createElement('canvas');WT.po.width=1260;WT.po.height=600}WT.p=new THREE.CanvasTexture(WT.po||c);WT.p.colorSpace=THREE.SRGBColorSpace;WT.p.anisotropy=8;window.WDIRTY=1}
 if(window.WDIRTY){window.WDIRTY=0;if(WT.po){const x=WT.po.getContext('2d');x.setTransform(1,0,0,1,0,0);x.translate(1260,0);x.rotate(Math.PI/2);x.drawImage(c,0,0,600,1260)}WT.m.needsUpdate=true;WT.p.needsUpdate=true}
 return ph?WT.p:WT.m}
const ST={
 show:(q,a)=>{const s=base('phone',a.pose||'front');s.scr=()=>shot(a.id);return s},
 explode:(q,a)=>{const s=base('phone','expl');s.e=ease(cl(q*1.7));s.scr=()=>shot(a.id);return s},
 flash:(q,a)=>{const s=base('phone','mat');s.mat=1;s.cab=ease(cl((q-0.22)/0.14));const p=cl((q-0.38)/0.45);s.scr=()=>q<0.12?shot(a.id||'flashlab'):D.fast(s.cab<1?0:p);return s},
 pc:(q,a)=>{const s=base('pc','pc');s.mon=()=>shot(a.id||'ts-desk');return s},
 boot:(q,a)=>{const zi=ease(cl(q/0.14)),zo=a.stay?0:ease(cl((q-0.7)/0.12));const s=base('pc','pc');s.zoom=zi*(1-zo);const f=s.zoom;s.r=s.r.map((v,i)=>lerp(v,POSE.pcface.r[i],f));s.key='pcpc';
  const kbP=cl((q-0.13)/0.3),spl=cl((q-0.46)/0.18);s.mon=()=>q<0.1?shot(a.id||'ts-desk'):D.boot(kbP,spl,a.brand);return s},
 reel:(q,a)=>{const s=base('phone','spin');s.spin=1;s.scr=t=>D.reel(t);return s},
 chat:(q,a)=>{const s=base('phone','chat');s.scr=()=>D.chat(cl((q-0.1)/0.8));return s},
 num:(q,a)=>{const s=base('phone','num');s.dig=cl((q-0.12)/0.5);s.scr=()=>D.num(q);return s},
 glitch:(q,a)=>{const s=base('phone','old');s.scr=()=>D.glitch(cl((q-0.1)/0.6));return s},
 call:(q,a)=>{const s=base('phone','chat');s.scr=t=>D.call(q,t);return s},
 pan:(q,a)=>{const s=base('pan','pan');s.flip=a.still?0:cl((q-0.3)/0.4);s.steam=0.6;return s},
 stove:(q,a)=>{const s=base('pan','stove');s.stove=1;s.fire=ease(cl((q-0.15)/0.3));s.steam=s.fire;s.flip=cl((q-0.6)/0.3);return s},
 plate:(q,a)=>{const s=base('pan','plate');s.stove=1;s.fire=1;s.steam=1;s.stack=cl(0.15+q*1.1);return s},
 pcw:(q,a)=>{const s=base('pc','pc');s.mon=()=>wtex(0)||shot(a.id||'ts-desk');return s},
 phw:(q,a)=>{const s=base('phone',a.pose||'front');s.scr=()=>wtex(1)||shot(a.id);return s},
 pcshow:(q,a)=>{const s=base('pc','pc');s.mon=()=>shot(a.id);return s},
 hub:(q,a)=>{const s=base('phone','front');s.scr=()=>D.hub(cl(q));return s},
 end:(q,a)=>{const s=base('phone','end');s.scr=()=>shot(a.id||'phonelogy');return s}
};
const STORY=window.STORY;
const specAt=(k,q)=>{const a=STORY[Math.max(0,Math.min(STORY.length-1,k))];return ST[a.s](q,a)};
const SAMP={};
const OBJ={phone:ph,pc:pc,pan:pan};
function apply(s,t){const o=OBJ[s.obj];o.position.set(...s.p);o.rotation.set(...s.r);if(s.spin)o.rotation.y+=Math.sin(t*0.9)*0.6;o.scale.setScalar(s.s);
 if(s.obj==='phone'){layers.forEach(([m,z,sp])=>m.position.z=z+sp*s.e);mat.material.opacity=s.mat;mat.visible=s.mat>0.01;cable.visible=s.cab>0.01;cable.scale.x=Math.max(s.cab,0.001);cable.position.set(W/2+0.01+(1-s.cab)*0.6,0,0)}
 if(s.obj==='pan')cookPan(s,t)}
function samp(s){if(SAMP[s.key])return SAMP[s.key];const z={...s,spin:0,e:0,mat:0,cab:0};apply(z,0);stage.updateMatrixWorld(true);const o=OBJ[z.obj],v=o.visible;o.visible=true;const r=SAMP[s.key]=sample(o);o.visible=v;return r}
function mix(a,b,u){const s={...b};s.p=a.p.map((v,i)=>lerp(v,b.p[i],u));s.r=a.r.map((v,i)=>lerp(v,b.r[i],u));s.s=lerp(a.s,b.s,u);['e','mat','cab','zoom','dig','flip','stove','fire','stack','steam'].forEach(k=>s[k]=lerp(a[k],b[k],u));return s}

/* ---------- loop ---------- */
let sp=0,tsp=0,mx=0,my=0,mobile=false;
const secs=()=>[...document.querySelectorAll('.ch,.end')];
function measure(){const s=secs(),y=scrollY+innerHeight*.5;let f=0;for(let k=0;k<s.length;k++){const e=s[k];if(y>=e.offsetTop)f=k+cl((y-e.offsetTop)/e.offsetHeight)}return Math.min(f,STORY.length-0.001)}
addEventListener('scroll',()=>{tsp=measure()},{passive:true});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){const w=innerWidth,h=innerHeight;mobile=w<820;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=mobile?44:28;cam.updateProjectionMatrix();tsp=measure()}
addEventListener('resize',size);size();sp=tsp;
const rail=[...document.querySelectorAll('#rail button')];
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.4),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:drawOnce(256,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,4,w/2,h/2,w/2);g.addColorStop(0,'rgba(20,24,30,.42)');g.addColorStop(1,'rgba(20,24,30,0)');c.fillStyle=g;c.fillRect(0,0,w,h)})}));
shadow.rotation.x=-Math.PI/2;scene.add(shadow);
const camT=new THREE.Vector3(),wp=new THREE.Vector3();
function loop(now){const t=now*0.001;
 sp+=(tsp-sp)*0.1;if(Math.abs(tsp-sp)<1e-4)sp=tsp;
 const k=Math.floor(sp),q=sp-k;
 document.body.classList.toggle('deep',sp>0.9&&k<STORY.length-1);
 rail.forEach(b=>b.classList.toggle('on',(b.dataset.k||'').split(',').includes(String(k))));
 const bx=mobile?0:0.62,by=mobile?0.78:0.02;
 stage.position.set(bx,by,0);stage.scale.setScalar(mobile?0.62:1);stage.rotation.set(0,0,0);stage.updateMatrixWorld(true);
 let cur=specAt(k,q);const prev=k>0?specAt(k-1,1):cur;
 let vis=cur.obj,m=1;
 if(prev.obj!==cur.obj&&k>0){m=cl((q-0.04)/0.46);const A=samp(prev),B=samp(specAt(k,0));if(m<0.1){cur=prev}vis=(m<0.1||m>0.9)?cur.obj:'';morph(m,A,B)}
 else{cubes.visible=false;const u=ease(cl(q/0.25));if(k>0&&u<1)cur=mix(prev,cur,u)}
 ph.visible=vis==='phone';pc.visible=vis==='pc';pan.visible=vis==='pan';
 apply(cur,t);
 if(cur.obj==='phone'&&cur.scr)scrM.map=cur.scr(t);
 if(cur.obj==='pc'&&cur.mon)monM.map=cur.mon(t);
 // digits
 const dg=cur.dig||0;digits.visible=dg>0;digits.position.set(mobile?0.38:0.42,mobile?-0.15:0,0.1);digits.children.forEach(s=>{const u=ease(cl((dg-s.userData.d)/0.6));s.position.lerpVectors(s.userData.from,s.userData.grid,u);s.scale.setScalar((mobile?0.26:0.3)*u);s.material.opacity=u});
 const zoom=cur.zoom||0;document.body.classList.toggle('zoom',zoom>0.5);
 stage.position.y=by+Math.sin(t*1.1)*0.02*(1-zoom);stage.rotation.set(my*0.12*(1-zoom),mx*0.3*(1-zoom),0);
 cam.position.set(0,0,5.2);
 if(zoom>0){stage.updateMatrixWorld(true);monScr.getWorldPosition(wp);const sc=0.675*0.82*(mobile?0.62:1),vh=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),d=Math.max(sc/(0.62*vh),0.9*0.82*(mobile?0.62:1)/(0.94*vh*cam.aspect));
  camT.set(wp.x-(mobile?0:0.2*d*vh*cam.aspect),wp.y-(mobile?0.22*d*vh:0),wp.z+d);cam.position.lerp(camT,zoom)}
 shadow.position.set(bx,-0.82,0);shadow.visible=!mobile&&zoom<0.2&&dg<=0;
 R.render(scene,cam);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__sp=()=>sp;
