import * as THREE from 'three';
import {approvedTextures,officeV3,createElectronics} from './models/corte.js?v=2';
import {debug,resolution} from './config.js';

const $=id=>document.getElementById(id),T=THREE;
const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'low-power'});renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.outputColorSpace=T.SRGBColorSpace;document.body.prepend(renderer.domElement);
const electronicsV9=createElectronics(renderer);
const scene=new T.Scene();scene.background=new T.Color(0x090e0e);scene.fog=new T.Fog(0x0c1314,10,26);const camera=new T.PerspectiveCamera(66,innerWidth/innerHeight,.045,35);camera.rotation.order='YXZ';scene.add(camera);
const ambient=new T.HemisphereLight(0xd2dcd5,0x414139,.77);scene.add(ambient);const lamp=new T.SpotLight(0xe2efff,0,13,.48,.55,1.7);camera.add(lamp,lamp.target);lamp.target.position.z=-5;
const roomGroups=[],walls=[],solid=[],interact=[],doors=[],lights=[];let stage=0,activeRoom=0,flash=false,paused=true,started=false,looked=false,anomaly=false,elapsed=0;
const boxGeo=new T.BoxGeometry(1,1,1);function mat(c,r=.85,m=0){return new T.MeshStandardMaterial({color:c,roughness:r,metalness:m})}
const lower=mat(0x56665c),trim=mat(0x3e4742),ceiling=mat(0x666a61),metal=mat(0x444d48,.57,.35),wood=mat(0x5e4a35),black=mat(0x1e2724),ivory=mat(0xadae9f),red=mat(0x693d35);
function wallMaterial(w,h,kind='wall'){const source=approvedTextures[kind],map=source.map.clone(),bump=source.bump.clone();map.repeat.set(w*(kind==='floor'?2:1),h*(kind==='floor'?2:1));bump.repeat.copy(map.repeat);map.needsUpdate=bump.needsUpdate=true;return new T.MeshStandardMaterial({map,bumpMap:bump,bumpScale:kind==='floor'?.002:.004,roughness:.94});}
function box(g,x,y,z,w,h,d,m){const o=new T.Mesh(boxGeo,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;}
function plane(g,x,y,z,w,h,m,ry=0,rx=0){const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);g.add(o);return o}
function tube(g,a,b,r,m){const v=new T.Vector3(...b).sub(new T.Vector3(...a));let o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),10),m);o.position.set(...a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(o);return o}
function label(g,x,y,z,w,h,lines,ry=0,bg='#27332d',fg='#cad3c5'){const c=document.createElement('canvas');c.width=512;c.height=256;const p=c.getContext('2d');p.fillStyle=bg;p.fillRect(0,0,512,256);p.strokeStyle=fg;p.lineWidth=3;p.strokeRect(9,9,494,238);p.fillStyle=fg;p.font='bold 32px monospace';p.textAlign='center';lines.forEach((l,i)=>p.fillText(l,256,90+i*48,470));const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return plane(g,x,y,z,w,h,new T.MeshStandardMaterial({map:tx,roughness:.9}),ry)}
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128;const ctx=shadowCanvas.getContext('2d'),gr=ctx.createRadialGradient(64,64,7,64,64,62);gr.addColorStop(0,'rgba(8,10,8,.7)');gr.addColorStop(.45,'rgba(8,10,8,.38)');gr.addColorStop(1,'rgba(8,10,8,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);const shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false});
function shadow(g,x,z,w,d){plane(g,x,.012,z,w,d,shadowMat,0,-Math.PI/2);}
function segment(g,x,z,X,Z){let len=Math.hypot(X-x,Z-z),ang=Math.atan2(Z-z,X-x);let o=box(g,(x+X)/2,1.5,(z+Z)/2,len,3,.15,wallMaterial(len,3));o.rotation.y=-ang;let lo=box(g,(x+X)/2,.46,(z+Z)/2,len,.92,.164,lower);lo.rotation.y=-ang;let tr=box(g,(x+X)/2,.075,(z+Z)/2,len,.15,.19,trim);tr.rotation.y=-ang;walls.push([x,z,X,Z]);}

const rooms=[
 {name:'Recepción',x0:-3.5,x1:3.5,z0:0,z1:6},
 {name:'Corredor',x0:-1.2,x1:1.2,z0:6,z1:12},
 {name:'Oficina',x0:-6.2,x1:-1.2,z0:6,z1:11},
 {name:'Ascensor',x0:-1.2,x1:1.2,z0:12,z1:15}
];
const groups=rooms.map(r=>{const g=new T.Group();scene.add(g);let w=r.x1-r.x0,d=r.z1-r.z0,X=(r.x0+r.x1)/2,Z=(r.z0+r.z1)/2;plane(g,X,0,Z,w,d,wallMaterial(w,d,'floor'),0,-Math.PI/2);box(g,X,3.05,Z,w,.1,d,ceiling);box(g,X,2.92,Z,1.3,.12,.3,metal);box(g,X,2.84,Z,1.2,.035,.22,new T.MeshBasicMaterial({color:0xe1dbc5}));return g;});
const [reception,corridor,office,lift]=groups;
const seg=(g,a,b,c,d)=>segment(g,a,b,c,d);
seg(reception,-3.5,0,3.5,0);seg(reception,-3.5,0,-3.5,6);seg(reception,3.5,0,3.5,6);seg(reception,-3.5,6,-1.2,6);seg(reception,1.2,6,3.5,6);
seg(corridor,1.2,6,1.2,12);seg(corridor,-1.2,6,-1.2,7.4);seg(corridor,-1.2,8.6,-1.2,12);
seg(office,-6.2,6,-1.2,6);seg(office,-6.2,6,-6.2,11);seg(office,-6.2,11,-1.2,11);
seg(lift,-1.2,12,-.65,12);seg(lift,.65,12,1.2,12);seg(lift,-1.2,12,-1.2,15);seg(lift,1.2,12,1.2,15);seg(lift,-1.2,15,1.2,15);
const local=new T.PointLight(0xffe4bc,17,12,1.6);scene.add(local);
const frameMat=mat(0x474b44),doorMat=mat(0x66513b,.8),steelMat=mat(0x777d75,.55,.4);
function doorway(g,hx,hz,base,width,kind){
 const frame=new T.Group();frame.position.set(hx,0,hz);frame.rotation.y=base;g.add(frame);
 for(const u of [-.045,width+.045])box(frame,u,1.13,0,.09,2.26,.24,frameMat);
 box(frame,width/2,2.23,0,width+.18,.10,.24,frameMat);box(frame,width/2,2.65,0,width+.02,.74,.15,lower);
 const hinge=new T.Group();hinge.position.set(hx,0,hz);hinge.rotation.y=base;g.add(hinge);
 box(hinge,width/2,1.095,0,width-.035,2.15,.085,kind==='lift'?steelMat:doorMat);
 for(const u of [.07,width-.07])box(hinge,u,1.095,.048,.045,2.12,.017,frameMat);
 for(const v of [.10,2.08])box(hinge,width/2,v,.048,width-.12,.045,.017,frameMat);
 for(const side of [-1,1]){box(hinge,width-.14,1.02,side*.058,.065,.18,.025,steelMat);box(hinge,width-.20,1.05,side*.10,.16,.035,.06,steelMat);}
 for(const v of [.23,1.91])box(hinge,.025,v,.055,.055,.13,.055,steelMat);
 const d={hinge,hx,hz,base,width,angle:0,target:0,kind};doors.push(d);
 interact.push({x:hx+Math.cos(base)*width/2,z:hz-Math.sin(base)*width/2,r:1.8,kind:'door',door:d,label:()=>d.target?'Cerrar puerta':kind==='lift'?'Abrir ascensor':'Abrir oficina'});
}
doorway(office,-1.2,7.4,-Math.PI/2,1.2,'office');
doorway(lift,-.65,12,0,1.3,'lift');
function place(g,src,x,z,rot=0,scale=1,y=0,collision=true){const obj=src.clone(true);obj.scale.setScalar(scale);obj.rotation.y=rot;let b=new T.Box3().setFromObject(obj);obj.position.set(x-(b.min.x+b.max.x)/2,y-b.min.y,z-(b.min.z+b.max.z)/2);g.add(obj);obj.updateMatrixWorld(true);b=new T.Box3().setFromObject(obj);if(collision){solid.push({x0:b.min.x,x1:b.max.x,z0:b.min.z,z1:b.max.z});shadow(g,x,z,(b.max.x-b.min.x)*1.35,(b.max.z-b.min.z)*1.5);}return obj}

function furniture(g,x,z,rot){place(g,officeV3.officeDesk,x,z,rot);let dx=Math.sin(rot),dz=Math.cos(rot);place(g,officeV3.chair,x+dx*.95,z+dz*.95,rot+Math.PI);place(g,electronicsV9.crt,x-dx*.15,z-dz*.15,rot,.8,.765,false);place(g,electronicsV9.keyboard,x+dx*.25,z+dz*.25,rot,.8,.765,false);}
furniture(reception,-2.1,2.7,Math.PI/2);
furniture(office,-4.8,7.6,Math.PI/2);
place(office,officeV3.cabinet,-5.7,10.2,Math.PI/2);
place(office,officeV3.cabinet,-5.1,10.2,Math.PI/2);
for(let i=0;i<3;i++){box(reception,2.9,.45,2+i*.62,.55,.12,.56,metal);box(reception,3.13,.76,2+i*.62,.10,.50,.56,lower);for(const dz of [-.22,.22])box(reception,2.9,.22,2+i*.62+dz,.035,.44,.035,metal);}
const records=[
 ['03','23:14 — Autorización','El observador B ha aceptado participar voluntariamente. No se le ha comunicado el protocolo completo.','Conservar ambas series. No corregir los datos.'],
 ['07','23:31 — Medición','Los canales A y B presentan un desfase de 31 ms. Los relojes de referencia coinciden.','El desfase no es instrumental.'],
 ['11','23:46 — Incidencia','El corredor aparece con dos longitudes incompatibles en los registros.','No volver solo.']
];
function record(g,x,z,i,y){box(g,x,y,z,.22,.018,.29,ivory);interact.push({x,z,r:1.65,kind:'note',i,label:()=> 'Examinar registro '+records[i][0]});}
record(reception,-2.1,2.35,0,.80);record(office,-4.8,7.28,1,.80);
box(office,-3.3,.40,10.45,1.4,.80,.75,wood);solid.push({x0:-4,x1:-2.6,z0:10.075,z1:10.825});record(office,-3.3,10.35,2,.82);
const marker=label(corridor,1.09,1.85,10.5,.65,.38,['SALIDA','↓'],-Math.PI/2);
const seen=new Set();let x=0,z=1.2,yaw=Math.PI,pitch=0,keys={},last=0,count=0,stamp=0,subUntil=0,ended=false;
function say(t){$('subtitle').textContent=t;subUntil=performance.now()+6500;}
function objective(){$('objective').textContent=ended?'UMBRAL':seen.size<3?'Explora la estación · '+seen.size+'/3 registros':!anomaly?'Investiga el corredor':'Accede al ascensor';}
function note(i){const [id,title,body,remark]=records[i];paused=true;keys={};$('nt').textContent=title;$('nb').replaceChildren();const el=(tag,txt,cls)=>{const o=document.createElement(tag);o.textContent=txt;if(cls)o.className=cls;return o;};$('nb').append(el('small','ESTACIÓN 07 / REGISTRO '+id,'archive'),el('p',body),el('p',remark,'annotation'));$('note').style.display='grid';document.exitPointerLock?.();}
function distSeg(px,pz,s){const [a,b,c,d]=s,dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((px-a)*dx+(pz-b)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(px-a-t*dx,pz-b-t*dz)}

function blocked(px,pz){if(!rooms.some(r=>px>=r.x0&&px<=r.x1&&pz>=r.z0&&pz<=r.z1))return true;if(walls.some(s=>distSeg(px,pz,s)<.23))return true;if(solid.some(b=>px>b.x0-.18&&px<b.x1+.18&&pz>b.z0-.18&&pz<b.z1+.18))return true;return doors.some(d=>{let a=d.base+d.angle;return distSeg(px,pz,[d.hx,d.hz,d.hx+d.width*Math.cos(a),d.hz-d.width*Math.sin(a)])<.20;});}
function target(){let best=null,bd=Infinity;for(const o of interact){let dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz);if(d<o.r&&d<bd&&(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/Math.max(d,.01)>.05){if(walls.some(w=>{for(let k=1;k<8;k++)if(distSeg(x+dx*k/8,z+dz*k/8,w)<.09)return true;return false;}))continue;best=o;bd=d;}}return best;}
function use(){const o=target();if(!o)return;if(o.kind==='door'){const d=o.door;if(d.kind==='lift'&&!anomaly){say('El ascensor no responde.');return;}d.target=d.target?0:-Math.PI*.48;return;}if(o.kind==='note'){seen.add(o.i);objective();note(o.i);}}
function finish(){if(ended)return;ended=true;paused=true;document.exitPointerLock?.();$('ending').style.display='grid';}
function resize(){renderer.setPixelRatio(1);let w=resolution||640;renderer.setSize(w,Math.round(w*innerHeight/innerWidth),false);renderer.domElement.style.width=innerWidth+'px';renderer.domElement.style.height=innerHeight+'px';camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}resize();addEventListener('resize',resize);
$('start').onclick=()=>{$('menu').style.display='none';paused=false;started=true;renderer.domElement.requestPointerLock?.();objective();};$('close').onclick=()=>{$('note').style.display='none';paused=false;renderer.domElement.requestPointerLock?.();};renderer.domElement.onclick=()=>{if(started&&!paused)renderer.domElement.requestPointerLock?.();};
addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement&&!paused){yaw-=e.movementX*.0022;pitch=Math.max(-1.25,Math.min(1.25,pitch-e.movementY*.0022));}});addEventListener('keydown',e=>{if(paused)return;keys[e.code]=true;if(e.repeat)return;if(e.code==='KeyE')use();if(e.code==='KeyL'){flash=!flash;lamp.intensity=flash?24:0;}});addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>keys={});
function loop(now){requestAnimationFrame(loop);let dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!paused){let f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0),v=2.3*dt/Math.max(1,Math.hypot(f,s)),dx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*v,dz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*v;if(!blocked(x+dx,z))x+=dx;if(!blocked(x,z+dz))z+=dz;for(const d of doors){let a=d.angle+(d.target-d.angle)*Math.min(1,dt*7),b=d.base+a;if(distSeg(x,z,[d.hx,d.hz,d.hx+d.width*Math.cos(b),d.hz-d.width*Math.sin(b)])>.25){d.angle=a;d.hinge.rotation.y=b;}}if(seen.size===3&&z>8.7&&z<12&&Math.abs(x)<1.2&&!anomaly){let dot=(-Math.sin(yaw)*(1.09-x)-Math.cos(yaw)*(10.5-z))/Math.max(.01,Math.hypot(1.09-x,10.5-z));if(dot>.55)looked=true;if(looked&&dot<-.2){anomaly=true;marker.visible=false;label(corridor,1.09,1.85,10.5,.65,.38,['NO HAY','SALIDA'],-Math.PI/2,'#342b25','#e0bba1');say('... Ese letrero no decía eso.');objective();}}if(anomaly&&z>13.5)finish();}
camera.position.set(x,1.65,z);camera.rotation.set(pitch,yaw,0);let r=rooms.find(r=>x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1)||rooms[0];local.position.set((r.x0+r.x1)/2,2.65,(r.z0+r.z1)/2);let o=target();$('hint').textContent=!paused&&o?'E · '+o.label():'';if(now>subUntil)$('subtitle').textContent='';renderer.render(scene,camera);count++;if(now-stamp>1000){$('fps').textContent=Math.round(count*1000/(now-stamp))+' FPS · '+renderer.info.render.calls+' llamadas · '+Math.round(renderer.info.render.triangles/1000)+'k tris';count=0;stamp=now;}}
requestAnimationFrame(loop);
