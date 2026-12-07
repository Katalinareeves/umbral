import * as THREE from 'three';
const Tmaterial=THREE;
const approvedTextures=(()=>{const T=Tmaterial;function textures(kind,wear){let seed=321+kind*71;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;const N=512,c=document.createElement('canvas'),b=document.createElement('canvas');c.width=c.height=b.width=b.height=N;const a=c.getContext('2d'),h=b.getContext('2d');const base=['#c3c0b2','#89958b','#91918a','#8f9089','#a49d87','#888b85'][kind];a.fillStyle=base;a.fillRect(0,0,N,N);h.fillStyle='#808080';h.fillRect(0,0,N,N);
for(let i=0;i<18000;i++){let x=rnd()*N,y=rnd()*N,w=kind===3?1+rnd()*4:.5+rnd()*2.2,l=rnd();a.fillStyle=kind===3?['#dedbd0','#555b58','#b8b2a3','#777b74'][Math.floor(rnd()*4)]:l>.5?'rgba(255,255,245,.10)':'rgba(30,31,26,.11)';a.globalAlpha=kind===3?.65:1;a.fillRect(x,y,w,w*(.6+rnd()));h.fillStyle=l>.5?'#858585':'#797979';h.fillRect(x,y,w,w);}
a.globalAlpha=1;
if(kind===4){a.strokeStyle='#69675e';a.lineWidth=3;a.strokeRect(1,1,510,510);h.strokeStyle='#5a5a5a';h.lineWidth=4;h.strokeRect(1,1,510,510);}
if(kind===2){a.strokeStyle='rgba(45,45,40,.12)';a.lineWidth=2;a.strokeRect(0,0,512,512);for(let x of [35,477])for(let y of [35,477]){a.fillStyle='#74756e';a.beginPath();a.arc(x,y,5,0,7);a.fill();}}
for(let i=0;i<35;i++){let x=rnd()*N,y=rnd()*N,rad=12+rnd()*70;const g=a.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,'rgba(69,61,43,'+(.035+wear*.15)+')');g.addColorStop(1,'rgba(69,61,43,0)');a.fillStyle=g;a.fillRect(x-rad,y-rad,2*rad,2*rad);}
for(let i=0;i<Math.floor(wear*90);i++){let x=rnd()*N,y=rnd()*N;a.strokeStyle='rgba(45,41,33,.16)';a.lineWidth=.6+rnd();a.beginPath();a.moveTo(x,y);a.lineTo(x+2+rnd()*12,y+(rnd()-.5)*9);a.stroke();}
const map=new T.CanvasTexture(c),bump=new T.CanvasTexture(b);map.colorSpace=T.SRGBColorSpace;for(let t of [map,bump]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;}return {map,bump};}

return {wall:textures(1,.17),floor:textures(3,.17)};})();

const officeV3=(()=>{const T=THREE,models=[new T.Group(),new T.Group(),new T.Group()];function surface(color,rough=.75,metal=0){return new T.MeshStandardMaterial({color,roughness:rough,metalness:metal});}
function woodMaterial(){const c=document.createElement('canvas');c.width=1024;c.height=512;let a=c.getContext('2d'),seed=821;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296; a.fillStyle='#514333';a.fillRect(0,0,1024,512);for(let i=0;i<1800;i++){let y=rnd()*512,x=rnd()*1024;a.strokeStyle=i%3?'rgba(29,18,9,.23)':'rgba(185,159,119,.20)';a.lineWidth=.4+rnd()*2;a.beginPath();a.moveTo(x,y);a.bezierCurveTo(x+80,y+3,x+150,y-5,x+300+rnd()*300,y+1);a.stroke();}const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.003,roughness:.78,metalness:0});}
function fabricMaterial(){let c=document.createElement('canvas');c.width=c.height=256;let a=c.getContext('2d');a.fillStyle='#35453e';a.fillRect(0,0,256,256);for(let i=0;i<256;i+=3){a.fillStyle='rgba(200,210,192,.13)';a.fillRect(i,0,1,256);a.fillStyle='rgba(15,23,17,.18)';a.fillRect(0,i,256,1);}let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.003,roughness:1});}
function enamel(){const c=document.createElement('canvas');c.width=c.height=512;const a=c.getContext('2d');let seed=44;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;a.fillStyle='#626b60';a.fillRect(0,0,512,512);for(let i=0;i<22000;i++){let v=rnd();a.fillStyle=v>.5?'rgba(210,215,200,.045)':'rgba(25,31,25,.06)';a.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1+rnd()*2);}for(let i=0;i<70;i++){let x=rnd()*512,y=rnd()*512;a.strokeStyle='rgba(48,49,42,.12)';a.beginPath();a.moveTo(x,y);a.lineTo(x+1+rnd()*7,y+1+rnd()*4);a.stroke();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.0012,roughness:.83,metalness:.12});}
const wood=woodMaterial(),edge=surface(0x49392a,.76),steel=surface(0x646b64,.54,.32),paint=enamel(),dark=surface(0x252924,.91),polishedMetal=surface(0x9b9e94,.36,.65),cloth=fabricMaterial(),paper=surface(0xddd8bf,.98),rubber=surface(0x292c29,.94);
function mesh(g,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.castShadow=true;o.receiveShadow=true;o.position.set(x,y,z);g.add(o);return o;}
function block(g,x,y,z,w,h,d,m){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}
function round(g,x,y,z,w,h,d,r,m){r=Math.min(r,w*.45,h*.45,d*.45);const sh=new T.Shape(),a=-w/2,b=-h/2;sh.moveTo(a+r,b);sh.lineTo(a+w-r,b);sh.quadraticCurveTo(a+w,b,a+w,b+r);sh.lineTo(a+w,b+h-r);sh.quadraticCurveTo(a+w,b+h,a+w-r,b+h);sh.lineTo(a+r,b+h);sh.quadraticCurveTo(a,b+h,a,b+h-r);sh.lineTo(a,b+r);sh.quadraticCurveTo(a,b,a+r,b);const geo=new T.ExtrudeGeometry(sh,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.45,bevelThickness:r,bevelSegments:2,curveSegments:5});geo.translate(0,0,-(d-2*r)/2);return mesh(g,geo,m,x,y,z);}
function tube(g,a,b,r,m,r2=r){let d=new T.Vector3(...b).sub(new T.Vector3(...a));let o=mesh(g,new T.CylinderGeometry(r2,r,d.length(),12),m,...a);o.position.addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
function screw(g,x,y,z){let o=mesh(g,new T.CylinderGeometry(.005,.005,.002,10),polishedMetal,x,y,z);o.rotation.x=Math.PI/2;block(g,x,y,z+.0015,.006,.001,.001,dark);}
function handle(g,x,y,z,w=.11){tube(g,[x-w/2,y,z],[x-w/2,y,z+.023],.007,polishedMetal);tube(g,[x+w/2,y,z],[x+w/2,y,z+.023],.007,polishedMetal);tube(g,[x-w/2,y,z+.023],[x+w/2,y,z+.023],.007,polishedMetal);}
function label(g,x,y,z,w,h,txt){const c=document.createElement('canvas');c.width=256;c.height=80;const a=c.getContext('2d');a.fillStyle='#c6c1a9';a.fillRect(0,0,256,80);a.fillStyle='#343b33';a.font='bold 32px monospace';a.textAlign='center';a.fillText(txt,128,51);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;mesh(g,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.9}),x,y,z);}

const desk=models[0],drawer=new T.Group();desk.add(drawer);
// Desk 1.45 x .75 x .76, veneer top with separate edge band and welded support frame.
round(desk,0,.729,0,1.45,.045,.75,.009,edge);round(desk,0,.756,0,1.44,.017,.74,.006,wood);
for(let x of [-.65,.65]){for(let z of [-.30,.30]){round(desk,x,.35,z,.038,.69,.038,.005,steel);round(desk,x,.014,z,.052,.028,.052,.005,rubber);}block(desk,x,.665,0,.035,.045,.63,steel);block(desk,x,.12,0,.035,.035,.62,steel);}
block(desk,0,.665,-.30,1.30,.055,.035,steel);block(desk,0,.43,-.32,1.22,.36,.026,wood);
for(const x of [.254,.606])block(desk,x,.40,0,.018,.59,.61,wood);block(desk,.43,.115,0,.34,.02,.59,wood);block(desk,.43,.40,-.30,.34,.57,.02,wood);for(const y of [.29,.47])block(desk,.43,y,.29,.34,.015,.025,edge);for(let i=0;i<3;i++){let y=.20+i*.18,g=i===2?drawer:desk;round(g,.43,y,.316,.34,.155,.027,.004,wood);handle(g,.43,y,.334,.12);for(let x of [.30,.56])screw(g,x,y+.052,.331);}
block(drawer,.43,.52,.06,.30,.012,.49,edge);for(let x of [.28,.58])block(drawer,x,.565,.06,.012,.09,.49,edge);
label(desk,-.52,.68,.323,.105,.029,'G-01 / 04');
const chair=models[1],seat=new T.Group();chair.add(seat);
for(let i=0;i<5;i++){let a=i*Math.PI*2/5,x=.29*Math.cos(a),z=.29*Math.sin(a);tube(chair,[0,.105,0],[x,.055,z],.024,steel);tube(chair,[x,.055,z],[x,.038,z],.015,polishedMetal);for(let side of [-1,1]){let o=mesh(chair,new T.CylinderGeometry(.035,.035,.022,16),rubber,x+side*.017,.035,z);o.rotation.z=Math.PI/2;}}
tube(chair,[0,.09,0],[0,.32,0],.037,dark);tube(chair,[0,.28,0],[0,.43,0],.022,polishedMetal);
round(seat,0,.435,0,.43,.07,.42,.025,dark);round(seat,0,.48,.012,.46,.10,.45,.045,cloth);tube(seat,[0,.43,-.13],[0,.80,-.235],.021,steel);const back=round(seat,0,.82,-.23,.43,.40,.095,.04,cloth);back.rotation.x=-.10;for(let x of [-.245,.245]){tube(seat,[x,.45,-.03],[x,.65,-.035],.014,steel);round(seat,x,.665,.01,.066,.042,.24,.012,dark);}tube(seat,[.12,.427,.02],[.29,.417,.02],.009,polishedMetal);round(seat,.30,.417,.02,.035,.025,.04,.008,rubber);
const seam=surface(0x25342d,.98);
for(let side of [-1,1]){tube(seat,[side*.221,.483,-.16],[side*.221,.483,.17],.0025,seam);tube(seat,[side*.204,.66,-.185],[side*.204,.95,-.213],.0025,seam);}
tube(seat,[-.17,.483,.221],[.17,.483,.221],.0025,seam);
for(const x of [-.12,.12]){screw(seat,x,.78,-.278);}
const cabinet=models[2],cabDrawer=new T.Group();cabinet.add(cabDrawer);
// Folded sheet steel, recessed fronts, separate plinth and runner gap.
for(const x of [-.226,.226])round(cabinet,x,.68,0,.018,1.28,.62,.003,paint);round(cabinet,0,1.31,0,.47,.025,.62,.004,paint);block(cabinet,0,.68,-.30,.44,1.26,.018,paint);block(cabinet,0,.08,0,.44,.025,.59,paint);for(let i=0;i<4;i++){let yy=.065+i*.30;block(cabinet,0,yy,.301,.43,.018,.02,dark);for(const x of [-.205,.205])block(cabinet,x,yy+.06,0,.018,.025,.55,steel);}round(cabinet,0,.043,0,.465,.085,.61,.004,dark);block(cabinet,0,.70,-.28,.425,1.18,.012,dark);
for(let i=0;i<4;i++){let y=.207+i*.30,g=i===3?cabDrawer:cabinet;round(g,0,y,.327,.43,.284,.034,.006,paint);handle(g,0,y+.02,.348,.15);round(g,0,y-.068,.350,.105,.045,.006,.002,polishedMetal);label(g,0,y-.068,.354,.088,.032,['1998–04','2005–13','2014–26','G-01'][i]);}
block(cabDrawer,0,1.07,.08,.40,.014,.48,steel);for(let x of [-.20,.20])block(cabDrawer,x,1.16,.08,.015,.17,.48,steel);for(let i=0;i<8;i++)block(cabDrawer,0,1.20,-.11+i*.045,.34,.14,.018,paper);
let lock=mesh(cabinet,new T.CylinderGeometry(.012,.012,.005,16),polishedMetal,.16,1.25,.35);lock.rotation.x=Math.PI/2;block(cabinet,.16,1.25,.354,.003,.011,.002,dark);

return {officeDesk:desk,chair,cabinet};})();
function createElectronics(renderer){const T=THREE;const models=[new T.Group(),new T.Group(),new T.Group()];
function surface(color,rough=.75,metal=0){return new T.MeshStandardMaterial({color,roughness:rough,metalness:metal});}
function woodMaterial(){const c=document.createElement('canvas');c.width=1024;c.height=512;let a=c.getContext('2d'),seed=821;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296; a.fillStyle='#514333';a.fillRect(0,0,1024,512);for(let i=0;i<1800;i++){let y=rnd()*512,x=rnd()*1024;a.strokeStyle=i%3?'rgba(29,18,9,.23)':'rgba(185,159,119,.20)';a.lineWidth=.4+rnd()*2;a.beginPath();a.moveTo(x,y);a.bezierCurveTo(x+80,y+3,x+150,y-5,x+300+rnd()*300,y+1);a.stroke();}const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.003,roughness:.78,metalness:0});}
function fabricMaterial(){let c=document.createElement('canvas');c.width=c.height=256;let a=c.getContext('2d');a.fillStyle='#35453e';a.fillRect(0,0,256,256);for(let i=0;i<256;i+=3){a.fillStyle='rgba(200,210,192,.13)';a.fillRect(i,0,1,256);a.fillStyle='rgba(15,23,17,.18)';a.fillRect(0,i,256,1);}let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.003,roughness:1});}
function enamel(){const c=document.createElement('canvas');c.width=c.height=512;const a=c.getContext('2d');let seed=44;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;a.fillStyle='#626b60';a.fillRect(0,0,512,512);for(let i=0;i<22000;i++){let v=rnd();a.fillStyle=v>.5?'rgba(210,215,200,.045)':'rgba(25,31,25,.06)';a.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1+rnd()*2);}for(let i=0;i<70;i++){let x=rnd()*512,y=rnd()*512;a.strokeStyle='rgba(48,49,42,.12)';a.beginPath();a.moveTo(x,y);a.lineTo(x+1+rnd()*7,y+1+rnd()*4);a.stroke();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.0012,roughness:.83,metalness:.12});}
const wood=woodMaterial(),edge=surface(0x49392a,.76),steel=surface(0x646b64,.54,.32),paint=enamel(),dark=surface(0x252924,.91),polishedMetal=surface(0x9b9e94,.36,.65),cloth=fabricMaterial(),paper=surface(0xddd8bf,.98),rubber=surface(0x292c29,.94);
function mesh(g,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.castShadow=true;o.receiveShadow=true;o.position.set(x,y,z);g.add(o);return o;}
function block(g,x,y,z,w,h,d,m){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}
function round(g,x,y,z,w,h,d,r,m){r=Math.min(r,w*.45,h*.45,d*.45);const sh=new T.Shape(),a=-w/2,b=-h/2;sh.moveTo(a+r,b);sh.lineTo(a+w-r,b);sh.quadraticCurveTo(a+w,b,a+w,b+r);sh.lineTo(a+w,b+h-r);sh.quadraticCurveTo(a+w,b+h,a+w-r,b+h);sh.lineTo(a+r,b+h);sh.quadraticCurveTo(a,b+h,a,b+h-r);sh.lineTo(a,b+r);sh.quadraticCurveTo(a,b,a+r,b);const geo=new T.ExtrudeGeometry(sh,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.45,bevelThickness:r,bevelSegments:2,curveSegments:5});geo.translate(0,0,-(d-2*r)/2);return mesh(g,geo,m,x,y,z);}
function tube(g,a,b,r,m,r2=r){let d=new T.Vector3(...b).sub(new T.Vector3(...a));let o=mesh(g,new T.CylinderGeometry(r2,r,d.length(),12),m,...a);o.position.addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
function screw(g,x,y,z){let o=mesh(g,new T.CylinderGeometry(.005,.005,.002,10),polishedMetal,x,y,z);o.rotation.x=Math.PI/2;block(g,x,y,z+.0015,.006,.001,.001,dark);}
function handle(g,x,y,z,w=.11){tube(g,[x-w/2,y,z],[x-w/2,y,z+.023],.007,polishedMetal);tube(g,[x+w/2,y,z],[x+w/2,y,z+.023],.007,polishedMetal);tube(g,[x-w/2,y,z+.023],[x+w/2,y,z+.023],.007,polishedMetal);}
function label(g,x,y,z,w,h,txt){const c=document.createElement('canvas');c.width=256;c.height=80;const a=c.getContext('2d');a.fillStyle='#c6c1a9';a.fillRect(0,0,256,80);a.fillStyle='#343b33';a.font='bold 32px monospace';a.textAlign='center';a.fillText(txt,128,51);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;mesh(g,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.9}),x,y,z);}


const ivory=surface(0xb5ae98,.78),beige=surface(0x908d7c,.84),black=surface(0x262b27,.88),keycap=surface(0xc4c0ad,.87),keyAlt=surface(0x8e9285,.86),glass=surface(0x1e2925,.19,.04),green=surface(0x39604a,.57),screen=new T.Group();
function grainPlastic(base){const c=document.createElement('canvas');c.width=c.height=256;const a=c.getContext('2d');a.fillStyle=base;a.fillRect(0,0,256,256);let n=71;for(let i=0;i<18000;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;let x=n%256;n=(Math.imul(n,1664525)+1013904223)>>>0;let y=(n>>>9)%256;a.fillStyle=i%2?'rgba(40,40,30,.06)':'rgba(255,255,230,.07)';a.fillRect(x,y,1,1);}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.001,roughness:.82});}
const abs=grainPlastic('#9f9988'),absDark=grainPlastic('#666b60');
const bakelite=grainPlastic('#343b35'),keyIvory=grainPlastic('#b9b5a3'),keyGrey=grainPlastic('#777e72');
abs.roughness=.86;absDark.roughness=.89;bakelite.roughness=.55;keyIvory.roughness=.91;keyGrey.roughness=.88;
// Small procedural environment reflection, only used by the CRT glass.
const ec=document.createElement('canvas');ec.width=512;ec.height=256;const ex=ec.getContext('2d');ex.fillStyle='#202b27';ex.fillRect(0,0,512,256);
let eg=ex.createLinearGradient(0,0,0,256);eg.addColorStop(0,'#777e73');eg.addColorStop(.5,'#343d35');eg.addColorStop(1,'#151b18');ex.fillStyle=eg;ex.fillRect(0,0,512,256);ex.fillStyle='#c2bd9f';ex.fillRect(103,53,143,7);ex.fillStyle='#858d80';ex.fillRect(310,83,53,16);
const envTex=new T.CanvasTexture(ec);envTex.mapping=T.EquirectangularReflectionMapping;envTex.colorSpace=T.SRGBColorSpace;const pmrem=new T.PMREMGenerator(renderer);const glassEnv=pmrem.fromEquirectangular(envTex).texture;pmrem.dispose();envTex.dispose();
function cableCurve(points){class WireCurve extends T.Curve{getPoint(t,target=new T.Vector3()){const f=Math.max(0,Math.min(1,t))*(points.length-1),i=Math.min(points.length-2,Math.floor(f)),u=f-i;const p0=points[Math.max(0,i-1)],p1=points[i],p2=points[i+1],p3=points[Math.min(points.length-1,i+2)];const v=k=>.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u*u*u);return target.set(v(0),v(1),v(2));}}return new WireCurve();}
function cable(g,points,r=.0035,m=black){return mesh(g,new T.TubeGeometry(cableCurve(points),32,r,7,false),m,0,0,0);}
function hole(g,x,y,z,r=.005){let o=mesh(g,new T.CircleGeometry(r,12),dark,x,y,z);return o;}
function curveBox(g,x,y,z,w,h,d,r,m){return round(g,x,y,z,w,h,d,r,m);}
const pc=models[0];pc.add(screen);
const caseABS=grainPlastic('#a8a493'),rearABS=grainPlastic('#85877a'),seamABS=grainPlastic('#424941'),towerPaint=grainPlastic('#74796f');
caseABS.roughness=.85;rearABS.roughness=.86;towerPaint.roughness=.79;
const ventMat=surface(0x30342e,.95),socketMat=surface(0x343932,.74),ledMat=new T.MeshBasicMaterial({color:0x729d73});
// 15-inch CRT: molded rear shell, a separate front bezel and a genuine open screen recess.
// Profile follows rounded rectangular cross-sections with smooth normals and continuous UVs.
function crtShell(){const N=64,p=[],uv=[],ix=[];const rings=[[-.255,.084,.075],[-.248,.109,.094],[-.226,.128,.112],[-.18,.142,.126],[-.115,.163,.143],[-.035,.180,.157],[.09,.187,.164],[.123,.184,.161]];
for(let j=0;j<rings.length;j++){let [z,w,h]=rings[j];for(let k=0;k<=N;k++){let a=k/N*Math.PI*2,c=Math.cos(a),d=Math.sin(a);p.push(w*Math.sign(c)*Math.pow(Math.abs(c),.37),h*Math.sign(d)*Math.pow(Math.abs(d),.37),z);uv.push(k/N,j/(rings.length-1));}}
for(let j=0;j<rings.length-1;j++)for(let k=0;k<N;k++){let a=j*(N+1)+k,b=a+1,c=a+N+1,d=c+1;ix.push(a,b,c,b,d,c);}
let back=p.length/3;p.push(0,0,-.255);uv.push(.5,0);for(let k=0;k<N;k++)ix.push(back,k+1,k);
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
rearABS.side=T.DoubleSide;mesh(pc,crtShell(),rearABS,-.185,.302,0);
function outline(w,h,r){const q=new T.Shape();let x=-w/2,y=-h/2;q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h-r);q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);return q;}
function bezel(g,x,y,z,w,h,iw,ih,m,depth,r=.025){let q=outline(w,h,r);q.holes.push(outline(iw,ih,.018));let geo=new T.ExtrudeGeometry(q,{depth,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:3,curveSegments:10});mesh(g,geo,m,x,y,z);}
bezel(pc,-.185,.302,.117,.379,.330,.306,.244,seamABS,.009);
bezel(pc,-.185,.302,.128,.382,.332,.304,.240,caseABS,.041);
bezel(pc,-.185,.312,.141,.310,.248,.280,.218,rearABS,.014,.018);
// A single glass surface switches emission rather than overlapping two nearly coincident meshes.
function crtGeometry(){const N=40,M=30,p=[],uv=[],ix=[];for(let y=0;y<=M;y++)for(let x=0;x<=N;x++){let a=x/N*2-1,b=y/M*2-1;p.push(a*.144*(1-.045*Math.pow(b,6)),b*.112*(1-.045*Math.pow(a,6)),.020*(1-.55*a*a-.45*b*b));uv.push(x/N,y/M);}for(let y=0;y<M;y++)for(let x=0;x<N;x++){let k=y*(N+1)+x;ix.push(k,k+1,k+N+2,k,k+N+2,k+N+1);}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
const canvas=document.createElement('canvas');canvas.width=768;canvas.height=576;const cx=canvas.getContext('2d');
cx.fillStyle='#080e0c';cx.fillRect(0,0,768,576);cx.strokeStyle='#42674f';cx.lineWidth=2;cx.strokeRect(32,32,704,512);
cx.font='bold 22px monospace';cx.fillStyle='#93c4a2';cx.fillText('ESTACION 07 / ANALISIS DE FASE',49,67);cx.font='17px monospace';cx.fillStyle='#74a287';['TERMINAL G01-04            03:14:26','CANAL A       SINCRONIZADO','CANAL B       DESFASE +0.031 s','MUESTRAS      004096','ESTADO        DIVERGENCIA PERSISTENTE'].forEach((v,i)=>cx.fillText(v,49,111+i*31));
cx.strokeStyle='#345747';cx.lineWidth=1;for(let i=0;i<=8;i++){let x=48+i*84;cx.beginPath();cx.moveTo(x,286);cx.lineTo(x,480);cx.stroke();}for(let i=0;i<=4;i++){let y=286+i*48;cx.beginPath();cx.moveTo(48,y);cx.lineTo(720,y);cx.stroke();}
for(let k=0;k<2;k++){cx.strokeStyle=k?'#648b72':'#a5c9a9';cx.lineWidth=2;cx.beginPath();for(let i=0;i<=670;i++){let y=382+55*Math.sin(i*.035+k*.42)*Math.exp(-i/1800);if(i)cx.lineTo(48+i,y);else cx.moveTo(48+i,y);}cx.stroke();}
cx.fillStyle='#789b80';cx.fillText('> CONSERVAR AMBOS REGISTROS _',49,520);
for(let y=0;y<576;y+=3){cx.fillStyle='rgba(0,0,0,.20)';cx.fillRect(0,y,768,1);}
let vg=cx.createRadialGradient(384,288,140,384,288,475);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.80)');cx.fillStyle=vg;cx.fillRect(0,0,768,576);
const st=new T.CanvasTexture(canvas);st.colorSpace=T.SRGBColorSpace;st.anisotropy=4;
const glassPhysical=new T.MeshPhysicalMaterial({color:0x202a24,roughness:.24,metalness:0,clearcoat:.45,clearcoatRoughness:.16,envMap:glassEnv,envMapIntensity:.65,emissive:0xffffff,emissiveMap:st,emissiveIntensity:.70});
const glassMesh=mesh(pc,crtGeometry(),glassPhysical,-.185,.312,.150);glassMesh.castShadow=false;
// Molded pedestal, swivel joint, separate bottom rubber feet.
round(pc,-.185,.023,-.045,.285,.040,.282,.017,rearABS);round(pc,-.185,.043,-.045,.268,.020,.265,.008,caseABS);
let pivot=mesh(pc,new T.SphereGeometry(.062,24,14),seamABS,-.185,.080,-.045);pivot.scale.y=.52;
round(pc,-.185,.119,-.025,.181,.036,.154,.013,rearABS);
for(let x of [-.285,-.085])for(let z of [-.142,.055])round(pc,x,.005,z,.032,.010,.026,.003,rubber);
// Upper and lateral louvers: deep slots with raised lips, follow the shell profile.
for(let i=0;i<12;i++){let x=-.185+(i-5.5)*.023;let yy=.302+.145*Math.sqrt(Math.max(.22,1-Math.pow((x+.185)/.18,4)));let o=block(pc,x,yy,-.073,.011,.003,.104,ventMat);o.rotation.x=-.14;}
for(let side of [-1,1])for(let j=0;j<9;j++){let z=-.158+j*.022,x=-.185+side*(.143+j*.0042);let o=block(pc,x,.318,z,.003,.046,.009,ventMat);o.rotation.y=side*.19;}
for(const x of [-.342,-.028])for(const y of [.196,.414])screw(pc,x,y,.123);
round(pc,-.185,.164,.166,.255,.018,.009,.003,rearABS);
for(let j=0;j<4;j++)round(pc,-.272+j*.031,.164,.175,.020,.011,.008,.003,caseABS);
let power=mesh(pc,new T.CircleGeometry(.0038,16),ledMat,-.028,.164,.176);
round(pc,-.043,.164,.174,.019,.015,.008,.003,seamABS);
label(pc,-.185,.145,.171,.086,.010,'VISTA / 15');
label(pc,-.185,.288,-.256,.12,.055,'S07-CRT 004');
for(let i=0;i<3;i++)block(pc,-.225+i*.034,.197,-.249,.026,.021,.012,socketMat);
// Computer chassis: folded sheet-metal side panels and a removable front fascia.
const tower=new T.Group();pc.add(tower);tower.position.set(.216,0,-.034);
for(const x of [-.086,.086])round(tower,x,.215,0,.010,.421,.406,.003,towerPaint);
round(tower,0,.425,0,.181,.015,.412,.003,towerPaint);round(tower,0,.017,0,.179,.023,.412,.004,seamABS);
block(tower,0,.214,-.199,.168,.397,.014,steel);
round(tower,0,.221,.194,.184,.419,.025,.007,rearABS);
bezel(tower,0,.283,.208,.165,.233,.142,.210,caseABS,.015,.006);
for(let y of [.365,.303]){round(tower,0,y,.224,.143,.054,.013,.003,rearABS);block(tower,-.006,y+.006,.232,.101,.003,.002,dark);round(tower,.053,y-.012,.234,.020,.009,.005,.002,caseABS);hole(tower,-.058,y-.012,.233,.0028);}
round(tower,0,.235,.226,.141,.046,.010,.003,caseABS);block(tower,0,.235,.233,.113,.004,.002,seamABS);
for(let j=0;j<10;j++){round(tower,0,.053+j*.012,.219,.132,.005,.004,.001,ventMat);}
round(tower,.039,.188,.225,.042,.022,.010,.005,caseABS);hole(tower,-.045,.188,.231,.003);label(tower,0,.158,.225,.075,.017,'G01-04');
for(const x of [-.067,.067])for(const y of [.055,.387]){let q=mesh(tower,new T.CylinderGeometry(.0035,.0035,.002,10),polishedMetal,x,y,-.208);q.rotation.x=Math.PI/2;}
for(let i=0;i<8;i++)block(tower,.091,.255+i*.014,-.12,.002,.005,.115,ventMat);
let fan=mesh(tower,new T.CircleGeometry(.043,32),ventMat,0,.326,-.208);fan.rotation.y=Math.PI;for(let i=0;i<5;i++){let o=block(tower,0,.326,-.210,.074,.003,.003,steel);o.rotation.z=i*Math.PI/5;}
for(let i=0;i<4;i++)block(tower,-.035+i*.024,.10,-.211,.015,.028,.014,socketMat);
block(tower,.043,.235,-.211,.032,.025,.014,dark);
cable(pc,[[-.185,.198,-.249],[-.18,.026,-.31],[.02,.008,-.34],[.216,.12,-.25]],.0045);
cable(pc,[[.259,.235,-.245],[.27,.025,-.32],[.33,.007,-.35],[.39,.007,-.36]],.004);
// Full-size ANSI-style 104-key workstation keyboard, sculpted row heights.
const kb=models[1],boardKeys=new T.Group();kb.add(boardKeys);
const keyBase=grainPlastic('#a29f90'),keyLight=grainPlastic('#c2beae'),keyMod=grainPlastic('#96968a');keyBase.roughness=.87;keyLight.roughness=.91;keyMod.roughness=.9;
const keyboardBody=new T.Group();kb.add(keyboardBody);
round(keyboardBody,-.035,.015,0,.457,.026,.188,.008,absDark);
const upper=round(keyboardBody,-.035,.035,0,.454,.025,.184,.007,keyBase);upper.rotation.x=.055;
const well=round(keyboardBody,-.035,.044,.002,.435,.004,.159,.0015,keyBase);well.rotation.x=.055;
const recess=grainPlastic('#7f8074');
for(const [x,z,w,d] of [[-.113,-.002,.280,.101],[.076,-.032,.057,.043],[.076,.033,.057,.039],[.154,-.003,.077,.102],[-.115,-.079,.280,.019],[.076,-.079,.057,.019]]){const q=round(keyboardBody,x,.046-z*.055,z,w,.002,d,.0007,recess);q.rotation.x=.055;}
round(keyboardBody,-.035,.038,.083,.441,.012,.018,.003,keyBase);
const kc=document.createElement('canvas');kc.width=1024;kc.height=512;const ka=kc.getContext('2d');ka.clearRect(0,0,1024,512);ka.fillStyle='#323b31';ka.textAlign='center';ka.textBaseline='middle';
const legends=[],keys=[],pitch=.0185;
function capGeo(w,d,h){let p=[],u=[],ix=[];for(const [ww,dd,y] of [[w,d,0],[w*.97,d*.97,.002],[w*.92,d*.90,h-.002],[w*.89,d*.87,h]])for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x*ww/2,y,z*dd/2);u.push((x+1)/2,(z+1)/2);}for(let j=0;j<3;j++)for(let k=0;k<4;k++){let a=j*4+k,b=j*4+(k+1)%4;ix.push(a,a+4,b,b,a+4,b+4);}ix.push(12,14,13,12,15,14);let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g;}
function k(x,z,units,txt,alt=false,row=2){const w=pitch*units-.0012,d=.0185,h=[.010,.011,.010,.009,.009,.010][row],y=.046-z*.055;let o=mesh(boardKeys,capGeo(w,d,h),alt?keyMod:keyLight,x,y,z);keys.push({x,z,w,txt,y:y+h+.0007});return o;}
const layout=[
[['~',1],...Array.from('1234567890').map(t=>[t,1]),['-',1],['=',1],['Bksp',2]],
[['Tab',1.5],...Array.from('QWERTYUIOP').map(t=>[t,1]),['[',1],[']',1],['\\',1.5]],
[['Caps',1.75],...Array.from('ASDFGHJKL').map(t=>[t,1]),[';',1],["'",1],['Enter',2.25]],
[['Shift',2.25],...Array.from('ZXCVBNM').map(t=>[t,1]),[',',1],['.',1],['/',1],['Shift',2.75]],
[['Ctrl',1.25],['Win',1.25],['Alt',1.25],['',6.25],['Alt',1.25],['Win',1.25],['Menu',1.25],['Ctrl',1.25]]
];
layout.forEach((row,i)=>{let x=-.251;row.forEach(([t,w])=>{k(x+w*pitch/2,-.042+i*.020,w,t,t.length>1,i+1);x+=w*pitch;});});
k(-.242,-.079,1,'Esc',true,0);for(let i=0;i<12;i++)k(-.205+i*pitch+Math.floor(i/4)*.009,-.079,1,'F'+(i+1),true,0);
for(let i=0;i<3;i++){k(.057+i*pitch,-.079,1,['Prt','Scr','Pau'][i],true,0);k(.057+i*pitch,-.042,1,['Ins','Home','PgUp'][i],true,1);k(.057+i*pitch,-.022,1,['Del','End','PgDn'][i],true,2);}
k(.075,.018,1,'↑',true,4);for(let i=0;i<3;i++)k(.057+i*pitch,.038,1,['←','↓','→'][i],true,5);
for(let i=0;i<4;i++)k(.128+i*pitch,-.042,1,['Num','/','*','-'][i],true,1);
for(let i=0;i<3;i++)for(let j=0;j<3;j++)k(.128+j*pitch,-.022+i*.020,1,['7','8','9','4','5','6','1','2','3'][i*3+j],false,i+2);
k(.137,.038,2,'0',false,5);k(.165,.038,1,'.',false,5);
function tallKey(x,z,txt,row){const y=.046-z*.055,h=.011,w=.0173;mesh(boardKeys,capGeo(w,.0385,h),keyMod,x,y,z);keys.push({x,z,w,txt,y:y+h+.0007});}
tallKey(.184,-.012,'+',3);tallKey(.184,.028,'Ent',5);
keys.forEach((v,i)=>{if(!v.txt)return;let u=(i%16)*64,y=Math.floor(i/16)*64;ka.font=(v.txt.length>2?'16':'25')+'px Arial';ka.fillText(v.txt,u+32,y+30,57);legends.push({v,u,y});});
const kt=new T.CanvasTexture(kc);kt.colorSpace=T.SRGBColorSpace;const km=new T.MeshBasicMaterial({map:kt,transparent:true,depthWrite:false});
const pos=[],uv=[],ind=[];legends.forEach(({v,u,y},i)=>{let a=v.x-v.w*.34,b=v.x+v.w*.34,c=v.z-.006,d=v.z+.006;pos.push(a,v.y,c,a,v.y,d,b,v.y,d,b,v.y,c);uv.push(u/1024,1-y/512,u/1024,1-(y+64)/512,(u+64)/1024,1-(y+64)/512,(u+64)/1024,1-y/512);ind.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);});const kg=new T.BufferGeometry();kg.setAttribute('position',new T.Float32BufferAttribute(pos,3));kg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));kg.setIndex(ind);kg.computeVertexNormals();mesh(boardKeys,kg,km,0,0,0).castShadow=false;
for(let i=0;i<3;i++){round(kb,.137+i*.020,.045,-.079,.015,.004,.008,.0015,absDark);mesh(kb,new T.BoxGeometry(.007,.0015,.003),new T.MeshBasicMaterial({color:i===0?0x6d9766:0x343d32}),.137+i*.020,.048,-.079);}
for(const x of [-.216,.145])for(const z of [-.062,.065])round(kb,x,.005,z,.025,.010,.025,.003,rubber);
// Molded mouse: closed elliptical footprint with lower and upper shells sharing the same outline.
const mouse=new T.Group();kb.add(mouse);mouse.position.set(.29,0,.025);
const mouseMat=grainPlastic('#a4a294'),mouseLower=grainPlastic('#74776e');mouseMat.roughness=.77;
function mouseSurface(lower=false,button=0){let p=[],uv=[],ix=[],N=36,M=32;
for(let j=0;j<=M;j++){let t=j/M,z=(t-.5)*.112,w=.033*Math.pow(Math.max(.00005,Math.sin(Math.PI*t)),.35)*(1-.09*t),h=.036*Math.pow(Math.max(.00005,Math.sin(Math.PI*t)),.65)*(1+.15*t);
for(let k=0;k<=N;k++){let a=k/N*Math.PI;if(button){a=button<0?Math.PI/2+.035+k/N*(Math.PI/2-.035):k/N*(Math.PI/2-.035);t=.055+(j/M)*.32;z=(t-.5)*.112;w=.033*Math.pow(Math.max(.00005,Math.sin(Math.PI*t)),.35)*(1-.09*t);h=.036*Math.pow(Math.max(.00005,Math.sin(Math.PI*t)),.65)*(1+.15*t);}
let y=lower?.009-.007*Math.sin(a):.010+h*Math.sin(a)+(button?.0007:0);
p.push(w*Math.cos(a),y,z);uv.push(k/N,j/M);}}
for(let j=0;j<M;j++)for(let k=0;k<N;k++){let a=j*(N+1)+k,b=a+1,c=a+N+1,d=c+1;ix.push(a,c,b,b,c,d);}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
mouseMat.side=T.DoubleSide;mouseLower.side=T.DoubleSide;keyLight.side=T.DoubleSide;
mesh(mouse,mouseSurface(true),mouseLower,0,0,0);mesh(mouse,mouseSurface(),mouseMat,0,0,0);
for(const side of [-1,1])mesh(mouse,mouseSurface(false,side),keyLight,0,0,0);
// Narrow seam between two molded buttons follows the curved top.
const mid=[];for(let i=0;i<=24;i++){let t=.055+i/24*.32;mid.push([0,.010+.036*Math.pow(Math.sin(Math.PI*t),.65)*(1+.15*t)+.0008,(t-.5)*.112]);}cable(mouse,mid,.0006,dark);
let ball=mesh(mouse,new T.SphereGeometry(.012,20,12),rubber,0,.003,.011);ball.scale.y=.65;
cable(kb,[[.29,.015,-.030],[.29,.01,-.13],[.16,.008,-.17],[.12,.01,-.13]],.0028);
cable(kb,[[-.12,.025,-.09],[-.12,.012,-.14],[-.18,.009,-.19]],.003);
// Telephone: sloping shell with separate handset and coiled cord.
const phone=models[2],hand=new T.Group();phone.add(hand);
const shellMat=grainPlastic('#878778'),baseMat=grainPlastic('#3c423a'),receiverMat=grainPlastic('#303932'),buttonMat=grainPlastic('#b6b5a1');receiverMat.roughness=.66;shellMat.roughness=.84;buttonMat.roughness=.92;
const slope=.19,top=z=>.066-slope*z;
// Molded shell with rounded perimeter and smoothly varying height; closed indexed mesh.
function moldedShell(){const p=[],uv=[],idx=[],N=64;const rings=[[.106,.099,.012],[.112,.105,.023],[.111,.104,.035],[.104,.097,.060],[.096,.089,.066]];for(const [w,d,h] of rings)for(let j=0;j<N;j++){let t=j/N*Math.PI*2,co=Math.cos(t),si=Math.sin(t),x=w*Math.sign(co)*Math.pow(Math.abs(co),.27),z=d*Math.sign(si)*Math.pow(Math.abs(si),.27);p.push(x,h-(h>.04?slope*z:0),z);uv.push((x+.12)/.24,(z+.12)/.24);}for(let k=0;k<rings.length-1;k++)for(let j=0;j<N;j++){let a=k*N+j,b=k*N+(j+1)%N;idx.push(a,a+N,b,b,a+N,b+N);}let center=p.length/3;p.push(0,.066,0);uv.push(.5,.5);for(let j=0;j<N;j++)idx.push(center,(rings.length-1)*N+(j+1)%N,(rings.length-1)*N+j);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
shellMat.side=T.DoubleSide;mesh(phone,moldedShell(),shellMat,0,0,0);
round(phone,0,.015,0,.218,.023,.204,.009,baseMat);
for(const x of [-.081,.081])for(const z of [-.076,.076])round(phone,x,.005,z,.026,.010,.022,.003,rubber);
// Inset control panel follows the top slope; dark gasket around the keypad.
const panel=new T.Group();phone.add(panel);panel.position.set(.038,.069,.002);panel.rotation.x=slope;
round(panel,0,0,0,.105,.006,.145,.0025,baseMat);round(panel,0,.003,0,.098,.005,.137,.002,absDark);
const kc2=document.createElement('canvas');kc2.width=512;kc2.height=512;const c2=kc2.getContext('2d');c2.fillStyle='#b6b5a1';c2.fillRect(0,0,512,512);c2.textAlign='center';c2.fillStyle='#2d382e';const nums=['1','2','3','4','5','6','7','8','9','*','0','#'],letters=['','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ','','',''];
for(let i=0;i<12;i++){let x=(i%3)*128,y=Math.floor(i/3)*128;c2.font='bold 52px Arial';c2.fillText(nums[i],x+64,y+61);c2.font='18px Arial';c2.fillText(letters[i],x+64,y+92);}
const tex2=new T.CanvasTexture(kc2);tex2.colorSpace=T.SRGBColorSpace;const keyLegend=new T.MeshStandardMaterial({map:tex2,roughness:.91});
for(let i=0;i<12;i++){let x=(i%3-1)*.028,z=(Math.floor(i/3)-1.5)*.029;round(panel,x,.007,z,.025,.006,.025,.0025,dark);round(panel,x,.010,z,.021,.007,.021,.003,buttonMat);const g=new T.PlaneGeometry(.017,.017);g.rotateX(-Math.PI/2);const u=g.attributes.uv;for(let j=0;j<u.count;j++)u.setXY(j,((i%3)*128+u.getX(j)*128)/512,1-(Math.floor(i/3)*128+(1-u.getY(j))*128)/512);mesh(panel,g,keyLegend,x,.014,z);}
const strip=new T.Group();phone.add(strip);strip.position.set(.038,.069+slope*.079,-.079);strip.rotation.x=slope;round(strip,0,.002,0,.09,.006,.015,.002,baseMat);const tag=document.createElement('canvas');tag.width=512;tag.height=96;let tt=tag.getContext('2d');tt.fillStyle='#d0c9ae';tt.fillRect(0,0,512,96);tt.fillStyle='#343d33';tt.font='bold 34px monospace';tt.textAlign='center';tt.fillText('EST. 07  /  EXT. 204',256,60);let tx=new T.CanvasTexture(tag);tx.colorSpace=T.SRGBColorSpace;let tp=mesh(strip,new T.PlaneGeometry(.083,.013),new T.MeshStandardMaterial({map:tx,roughness:.86}),0,.006,0);tp.rotation.x=-Math.PI/2;
// Two cradle wells with raised lips and sprung hook switch.
for(const z of [-.069,.069]){const y=top(z);round(phone,-.057,y+.003,z,.073,.010,.052,.004,baseMat);for(const x of [-.09,-.025])round(phone,x,y+.009,z,.009,.014,.046,.003,shellMat);}
round(phone,-.057,top(-.069)+.009,-.069,.018,.015,.021,.004,dark);
// Organic handset: variable elliptical section, wide acoustic capsules and narrow grip.
function receiver(){const p=[],uv=[],ix=[],N=28,M=52;for(let j=0;j<=M;j++){let t=j/M,z=(t-.5)*.184;let end=Math.pow(Math.abs(2*t-1),2.3),cap=Math.min(1,Math.sin(Math.PI*t)*8);let width=(.020+.014*end)*cap+.001,height=(.016+.007*end)*cap+.001,y=.107+.027*Math.sin(Math.PI*t)-slope*z;for(let i=0;i<N;i++){let a=i/N*Math.PI*2;p.push(-.057+width*Math.cos(a),y+height*Math.sin(a),z);uv.push(i/N,t);}}for(let j=0;j<M;j++)for(let i=0;i<N;i++){let a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,a+N,b,b+N,a+N);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
receiverMat.side=T.DoubleSide;mesh(hand,receiver(),receiverMat,0,0,0);
for(const z of [-.072,.072]){let y=.087-slope*z;let cap=mesh(hand,new T.CylinderGeometry(.027,.028,.012,32),baseMat,-.057,y,z);cap.scale.z=.86;for(let i=0;i<15;i++){let a=i*2.39996,r=.003+Math.sqrt(i/15)*.018;let h=mesh(hand,new T.CircleGeometry(.00165,10),dark,-.057+r*Math.cos(a),y-.0061,z+r*Math.sin(a)*.82);h.rotation.x=Math.PI/2;}}
const connector=round(phone,-.109,.032,.063,.016,.018,.023,.004,baseMat);
const cord=[];for(let i=0;i<=200;i++){let t=i/200,a=t*30*Math.PI;cord.push([-.115-.115*Math.sin(t*Math.PI*.8),.020+.008*Math.cos(a),.063+.10*t+.009*Math.sin(a)]);}mesh(phone,new T.TubeGeometry(cableCurve(cord),200,.0025,8,false),rubber,0,0,0);
cable(phone,[[-.109,.032,.063],[-.118,.028,.063],cord[0]],.003);
const lead= new T.Group();phone.add(lead);
function updateLead(lift){while(lead.children.length){let o=lead.children.pop();o.geometry.dispose();}cable(lead,[cord[cord.length-1],[-.14,.025,.17],[-.10,.06+lift*.4,.12],[-.057,.095+lift,.089]],.003);}
updateLead(0);

return {crt:pc,keyboard:kb,deskphone:phone};}


export { approvedTextures, officeV3, createElectronics };
