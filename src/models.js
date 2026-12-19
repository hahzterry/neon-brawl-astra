import * as T from 'three';
import {cast} from './roster.js';

// Original handcrafted 3D streetwear figurines: geometry, materials and joint hierarchy.
// Shared meshes keep the ten-character roster lightweight.
const sphereGeo=new T.SphereGeometry(1,16,12);
const boxGeo=new T.BoxGeometry(1,1,1);
const cylGeo=new T.CylinderGeometry(1,1,1,12);
const taperedGeo=new T.CylinderGeometry(.78,1,1,12);
const torusGeo=new T.TorusGeometry(1,.13,8,24);
const matCache=new Map();
export function mat(color,metalness=0,roughness=.65,emissive=0, intensity=0){
 const key=[color,metalness,roughness,emissive,intensity].join(':');
 if(!matCache.has(key))matCache.set(key,new T.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:intensity}));
 return matCache.get(key);
}
export function mesh(parent,geo,material,x,y,z,sx=1,sy=1,sz=1){
 const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;
}
export const box=(p,m,x,y,z,sx,sy,sz)=>mesh(p,boxGeo,m,x,y,z,sx,sy,sz);
export const orb=(p,m,x,y,z,sx,sy,sz)=>mesh(p,sphereGeo,m,x,y,z,sx,sy,sz);
export const cyl=(p,m,x,y,z,sx,sy,sz)=>mesh(p,cylGeo,m,x,y,z,sx,sy,sz);
export const ring=(p,m,x,y,z,sx,sy,sz)=>mesh(p,torusGeo,m,x,y,z,sx,sy,sz);
const black=mat(0x100e14),white=mat(0xe8e4de),gold=mat(0xeebf68,.78,.29), silver=mat(0x9eced5,.7,.28), sole=mat(0x242831), pupil=mat(0x181312),eyeWhite=mat(0xf4e5d4), lip=mat(0x793c37),hairDark=mat(0x1a1210);
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
export function makeFighter(id) {
 const c=cast[id],root=new T.Group(),rig=group(root);root.name=id;rig.name="BodyRig";
 const sk=mat(c.skin,.02,.64),cloth=mat(c.jacket,.08,.58),pants=mat(c.pants,.02,.82),accent=mat(c.trim,.25,.45),hair=mat(c.hairColor??0x1c1515,.01,.83);
 const b=c.build, fem=!!c.female, hipY=1.15, torso=group(rig,0,hipY,0);
 orb(torso,pants,0,.03,0,.34*b,.22,.255);
 orb(torso,cloth,0,.40,0,.36*b,.51,.245);
 orb(torso,cloth,0,.64,0,.45*b,.28,.27);
 orb(torso,black,0,.51,.246,.19*b,.34,.035);
 // Lapels and contrasting trim, zipper and pocket details
 for(const side of [-1,1]){
  const lap=box(torso,accent,side*.17*b,.57,.242,.075,.47,.035);lap.rotation.z=side*.17;
  box(torso,black,side*.245*b,.23,.211,.17,.09,.04);
  box(torso,accent,side*.245*b,.245,.237,.16,.017,.018);
 }
 box(torso,silver,0,.39,.285,.022,.57,.012);
 box(torso,accent,0,.01,.245,.61*b,.07,.06);
 box(torso,gold,0,.01,.29,.13,.075,.035);
 cyl(torso,sk,0,.91,0,.125,.23,.125);
 if(c.chain){
  const neck=ring(torso,gold,0,.75,.238,.225,.19,.13);neck.rotation.x=.24;
  const chain=ring(torso,gold,0,.66,.274,.16,.25,.13);chain.rotation.x=.17;
  const pendant=box(torso,gold,0,.44,.3,.12,.12,.045);pendant.rotation.z=Math.PI/4;
  orb(torso,silver,0,.44,.336,.035,.035,.02);
 }
 const head=group(torso,0,1.08,0);
 torso.name="Torso";head.name="Head";
 const shape={guci:[1.09,.98,1.05],jeezy:[1.07,1.03,1.0],ciara:[.92,1.05,1],ushr:[.98,1.06,.98],youn:[.90,1.12,.96],guna:[1.07,.99,1.03],nene:[1.04,1.08,1],zay:[.99,1.03,1.04],scrapi:[1.1,.98,1.05],diamond:[.94,1.02,.98]}[id];
 head.scale.set(...shape);
 // Face modeled in depth rather than a flat texture.
 orb(head,sk,0,.11,.015,.255,.30,.24);
 orb(head,sk,0,-.055,.035,.216,.20,.202);
 for(const s of [-1,1]){
  orb(head,sk,s*.247,.085,0,.065,.10,.059);
  orb(head,eyeWhite,s*.098,.145,.215,.067,.038,.025);
  orb(head,pupil,s*.098,.146,.238,.027,.027,.013);
  orb(head,white,s*.107,.156,.25,.008,.008,.006);
  const brow=orb(head,hair,s*.097,.208,.205,.082,.018,.027);brow.rotation.z=s*.11;
  if(fem)ring(head,gold,s*.271,-.018,.008,.041,.078,.044);
  else if(c.chain)orb(head,silver,s*.266,.037,.04,.027,.027,.022);
 }
 orb(head,sk,0,.083,.248,.060,.065,.052);
 orb(head,lip,0,-.045,.228,.09,.021,.017);
 orb(head,sk,0,-.085,.217,.077,.022,.017);
 if(c.beard){
  orb(head,hairDark,0,-.088,.065,.202,.136,.181);
  orb(head,sk,0,.034,.213,.153,.084,.041);
  orb(head,lip,0,-.043,.24,.08,.016,.018);
 }
 if(c.glasses){
  for(const s of [-1,1]){
   box(head,gold,s*.11,.149,.243,.178,.106,.027);
   box(head,mat(0x152030,.42,.22),s*.11,.149,.269,.153,.081,.016);
   box(head,silver,s*.11,.181,.282,.13,.012,.008);
  }
  box(head,gold,0,.155,.273,.05,.025,.016);
 }
 if(c.hair==='cap'){
  orb(head,black,0,.331,-.005,.275,.148,.259);
  box(head,accent,0,.292,.236,.38,.026,.25);
  box(head,white,0,.354,.219,.095,.052,.015);
 } else if(c.hair==='locs'||c.hair==='braids'){
  orb(head,hair,0,.326,-.02,.253,.14,.241);
  const n=c.hair==='braids'?12:11;
  for(let i=0;i<n;i++){
   const a=(i/n)*Math.PI*2;
   const length=c.hair==='braids'?.15+.045*(i%3):.24+.055*(i%4);
   const lock=orb(head,i%5===0 && id==='youn'?mat(0x9a7229):hair,Math.sin(a)*.224,.18-length*.23,-.035+Math.cos(a)*.205,.044,length,.047);
   lock.rotation.z=Math.sin(a)*.31;lock.rotation.x=Math.cos(a)*.17;
  }
 } else if(['ponytail','bob','long'].includes(c.hair)){
  orb(head,hair,0,.327,-.005,.268,.151,.245);
  orb(head,hair,0,.11,-.16,.249,.268,.151);
  if(c.hair==='ponytail'){orb(head,hair,0,.27,-.265,.116,.13,.14);orb(head,hair,0,-.012,-.29,.105,.29,.14);}
  else for(const s of [-1,1]){
   const long=c.hair==='long';
   const strand=orb(head,hair,s*.21,-(long?.14:.015),-.035,.095,long?.40:.235,.115);
   strand.rotation.z=s*.11;
   orb(head,hair,s*.135,.18,.10,.145,.19,.10).rotation.z=s*.55;
  }
 } else {
  orb(head,hair,0,.337,-.015,.257,c.hair==='short'?.116:.092,.235);
  for(const s of [-1,1])orb(head,hair,s*.20,.225,-.07,.054,.10,.13);
 }
 const shoulders=[],elbows=[],hips=[],knees=[],shoes=[];
 for(const s of [-1,1]){
  const sh=group(torso,s*.39*b,.665,0);sh.name=s<0?'Shoulder_L':'Shoulder_R';shoulders.push(sh);
  orb(sh,cloth,0,-.047,0,.14*b,.16,.15);
  const upper=mesh(sh,taperedGeo,cloth,0,-.20,0,.141*b,.40,.14); 
  box(sh,accent,0,-.31,.093,.17,.06,.06);
  const elbow=group(sh,0,-.409,0);elbow.name=s<0?'Elbow_L':'Elbow_R';elbows.push(elbow);
  orb(elbow,cloth,0,-.015,0,.128*b,.13,.135);
  mesh(elbow,taperedGeo,cloth,0,-.165,0,.118*b,.32,.115);
  cyl(elbow,accent,0,-.32,0,.122,.055,.125);
  orb(elbow,sk,0,-.385,.015,.118,.137,.12);
  orb(elbow,sk,-s*.074,-.354,.034,.057,.078,.058);
  if(c.chain&&s===-1)cyl(elbow,gold,0,-.285,0,.135,.075,.133);
  const h=group(rig,s*.18*b,hipY-.05,0);h.name=s<0?'Hip_L':'Hip_R';hips.push(h);
  orb(h,pants,0,-.12,0,.171*b,.19,.17);
  mesh(h,taperedGeo,pants,0,-.24,0,.164*b,.48,.153);
  const kn=group(h,0,-.48,0);kn.name=s<0?'Knee_L':'Knee_R';knees.push(kn);
  orb(kn,pants,0,-.02,0,.151*b,.145,.15);
  mesh(kn,taperedGeo,pants,0,-.24,0,.131*b,.47,.135);
  box(kn,accent,s*.112*b,-.28,.045,.035,.38,.042);
  const shoe=group(kn,0,-.505,.035);shoe.name=s<0?'Foot_L':'Foot_R';shoes.push(shoe);
  orb(shoe,white,0,.008,.067,.157,.11,.235);
  box(shoe,sole,0,-.059,.069,.293,.064,.442);
  box(shoe,accent,0,.046,.153,.21,.066,.12);
  for(let i=0;i<3;i++)box(shoe,white,0,.104,.055+i*.041,.18,.018,.021);
 }
 rig.scale.setScalar(c.scale);
 root.userData={id,rig,torso,head,shoulders,elbows,hips,knees,shoes,base:hipY};
 return root;
}

export function poseFighter(root,f,time=0,menu=false){
 const {rig,torso,head,shoulders:sh,elbows:el,hips:hi,knees:kn,shoes,base}=root.userData;
 const c=cast[f.id],dir=f.dir||1,p=f.pose||0;
 root.position.set((f.x-640)/100,f.y/100,0);
 root.rotation.set(0,dir*1.12,0);
 root.scale.setScalar(1);
 rig.position.set(0,0,0);rig.rotation.set(0,0,0);
 torso.position.y=base;torso.rotation.set(.02,0,.02);
 head.rotation.set(-.03,0,0);
 const walk=p===4||p===5||!!f.dash;
 const swing=walk?Math.sin(time*.16+f.anim*.09)*.48:0;
 const beat=Math.sin(time*.035+f.anim*.04)*.026;
 for(let i=0;i<2;i++){
  const side=i?1:-1;
  sh[i].scale.setScalar(1);sh[i].rotation.set(-.65+side*.1,0,side*.24);
  el[i].rotation.set(-1.42,0,0);
  hi[i].rotation.set(side*(.10+swing),0,side*.075);
  kn[i].rotation.set(.11+Math.max(0,-side*swing)*.8,0,0);
  shoes[i].rotation.set(-.1,0,0);
 }
 torso.position.y+=beat;
 if(walk){torso.rotation.x=.16;sh[0].rotation.x+=swing*.45;sh[1].rotation.x-=swing*.45;}
 if(p===6||p===11){rig.position.y=-.30;hi[0].rotation.x=-.65;hi[1].rotation.x=-.72;kn[0].rotation.x=.95;kn[1].rotation.x=.99;torso.rotation.x=.22;}
 if([8,9].includes(p)){
  const i=p===8?0:1;
  torso.rotation.y=i===0?-.28:.35;torso.rotation.x=.21;
  sh[i].rotation.x=-Math.PI/2-.08;sh[i].rotation.z=0;el[i].rotation.x=-.10;
  sh[i].scale.set(1,1.13,1);
 }else{sh[0].scale.setScalar(1);sh[1].scale.setScalar(1);}
 if([10,11,16].includes(p)){
  const k=p===11?0:1;
  hi[k].rotation.x=p===10?-1.47:p===11?-1.32:-1.30;kn[k].rotation.x=.12;
  shoes[k].rotation.x=.12;
  torso.rotation.x=-.24;
  if(p===16){hi[1-k].rotation.x=.5;kn[1-k].rotation.x=1.3;torso.rotation.x=-.25;}
 }
 if(p===7){hi[0].rotation.x=-.67;hi[1].rotation.x=-.43;kn[0].rotation.x=.91;kn[1].rotation.x=.88;}
 if(p===12){sh[0].rotation.x=-1.13;sh[1].rotation.x=-1.13;el[0].rotation.x=-1.15;el[1].rotation.x=-1.15;torso.rotation.x=-.08;}
 if(p===13){torso.rotation.x=-.35;head.rotation.x=-.26;sh[0].rotation.x=.4;sh[1].rotation.x=.3;}
 if(p===14){rig.rotation.z=dir*1.45;rig.position.y=.38;sh[0].rotation.x=.05;sh[1].rotation.x=.05;el[0].rotation.x=-.25;el[1].rotation.x=-.25;}
 if(p===15){sh[0].rotation.x=-2.65;sh[1].rotation.x=-2.65;el[0].rotation.x=-.6;el[1].rotation.x=-.6;}
 if(f.attack?.name==='blast'||f.attack?.name==='super'){
  if(p===9){for(let i=0;i<2;i++){sh[i].rotation.x=-1.55;el[i].rotation.x=-.10;sh[i].rotation.z=(i?1:-1)*.09;}}
 }
 if(menu){head.rotation.y=-dir*.12;torso.rotation.y=-dir*.07;}
}
