import * as THREE from 'three';

export function addStationVisuals({scene, rooms, roomGroups, lights}) {
  const T=THREE;
  const mat=(color,roughness=.82,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const dark=mat(0x303832,.72,.28), enamel=mat(0x777d72,.62,.22), trim=mat(0x555e55,.78), rubber=mat(0x252a26,.95);
  const glow=new T.MeshBasicMaterial({color:0xe9e3ca});
  const warmGlow=new T.MeshBasicMaterial({color:0xd8c9a8});
  const details=[];
  const addBox=(g,x,y,z,w,h,d,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);details.push(o);return o;};
  const addTube=(g,a,b,r,m)=>{const v=new T.Vector3(...b).sub(new T.Vector3(...a));const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),m);o.position.set(...a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(o);details.push(o);return o;};

  // A continuous architectural language: shadow gaps, service rails and protective corners.
  rooms.forEach((r,i)=>{
    const g=roomGroups[i], half=r.w/2;
    for(const side of [-1,1]){
      addBox(g,side*(half-.035),.965,(r.z0+r.z1)/2,.055,.035,r.z1-r.z0-.08,trim);
      addBox(g,side*(half-.045),2.91,(r.z0+r.z1)/2,.075,.065,r.z1-r.z0-.08,dark);
      addBox(g,side*(half-.11),2.78,(r.z0+r.z1)/2,.045,.055,r.z1-r.z0-.12,enamel);
      for(const z of [r.z0+.14,r.z1-.14]){
        addBox(g,side*(half-.09),1.52,z,.035,2.92,.035,dark);
        addBox(g,side*(half-.068),1.52,z,.012,2.88,.012,enamel);
      }
    }
    // Recessed fluorescent fixture with a metal louvre and a slightly warm diffuser.
    for(let z=r.z0+1.45;z<r.z1-.35;z+=3.3){
      addBox(g,0,2.885,z,1.52,.095,.48,dark);
      addBox(g,0,2.833,z,1.42,.018,.39,enamel);
      addBox(g,0,2.819,z,1.30,.012,.29,i===2?glow:warmGlow);
      for(let x of [-.48,-.24,0,.24,.48]) addBox(g,x,2.802,z,.012,.012,.31,dark);
      const point=new T.PointLight(i===2?0xd5e5df:0xffe8c9,i===2?1.35:1.8,5.2,1.8);
      point.position.set(0,2.68,z);g.add(point);details.push(point);
    }
    // Cable tray and clips along one wall.
    addBox(g,-half+.105,2.67,(r.z0+r.z1)/2,.075,.055,r.z1-r.z0-.3,dark);
    for(let z=r.z0+.35;z<r.z1;z+=.72) addBox(g,-half+.105,2.67,z,.11,.075,.035,enamel);
  });

  // Administration: actual wall-mounted records board, junction box and old radiator.
  const office=roomGroups[1];
  const board=new T.Group();board.position.set(2.245,1.82,7.85);board.rotation.y=-Math.PI/2;office.add(board);
  addBox(board,0,0,0,1.10,.78,.075,dark);
  addBox(board,0,0,.043,1.04,.72,.018,mat(0x8b8877,.96));
  addBox(board,0,.315,.056,1.02,.035,.012,mat(0x4d574e));
  for(let i=0;i<3;i++){
    addBox(board,-.31+i*.31,-.045,.066,.235,.43,.008,mat(i===1?0xc5bea7:0xb6b19d,.98));
    addBox(board,-.31+i*.31,-.045,.072,.17,.008,.004,mat(0x77796e));
    addBox(board,-.31+i*.31,-.105,.072,.145,.006,.004,mat(0x999486));
  }
  // Steel radiator under the wall, with repeated fins and pipework.
  addBox(office,2.12,.39,8.72,.19,.48,1.05,enamel);
  for(let i=0;i<13;i++) addBox(office,2.015,.39,8.23+i*.081,.035,.40,.018,dark);
  addTube(office,[2.02,.13,8.18],[2.02,.13,8.04],.018,enamel);
  addTube(office,[2.02,.13,8.04],[1.92,.13,8.04],.018,enamel);
  // A ceiling-mounted emergency light and a junction cabinet near the office entrance.
  addBox(office,-2.22,2.45,5.58,.055,.22,.38,dark);
  addBox(office,-2.185,2.45,5.58,.012,.15,.30,glow);
  addBox(office,2.20,1.12,5.72,.10,.25,.23,enamel);
  addBox(office,2.14,1.12,5.72,.015,.17,.15,dark);

  return details;
}
