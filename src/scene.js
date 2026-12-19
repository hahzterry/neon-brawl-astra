import * as T from 'three';
import {cast,roster,clamp} from './roster.js';
import {makeFighter,poseFighter,mat,mesh,box,orb,cyl,ring} from './models.js';

const portraits = {};
export const portraitFor=id=>portraits[id]||'';
export async function loadArt(){ /* All geometry and typography are generated locally. */ }

const floorM=mat(0x17101e,.38,.32), wall=mat(0x18111f,.17,.8), dark=mat(0x09080e,.2,.66),
 gold=mat(0xa88b50,.75,.4), seat=mat(0x5c224b,.25,.62), neonPink=mat(0xff408f,.15,.38,0xff1975,2.2),
 neonGold=mat(0xffcb73,.2,.38,0xff9f35,1.7), neonBlue=mat(0x48cbd8,.12,.4,0x18bacf,1.9);
const planeGeo=new T.PlaneGeometry(1,1), circleGeo=new T.CircleGeometry(1,36), torusGeo=new T.TorusGeometry(1,.035,8,32);
function textTexture(top,bottom,large=false){
 const cvs=document.createElement('canvas');cvs.width=1024;cvs.height=256;const c=cvs.getContext('2d');
 const g=c.createLinearGradient(0,0,1024,256);g.addColorStop(0,'#130a20');g.addColorStop(.5,'#33122e');g.addColorStop(1,'#100e1c');c.fillStyle=g;c.fillRect(0,0,1024,256);
 c.strokeStyle='#e9b85f';c.lineWidth=6;c.strokeRect(15,15,994,226);
 c.textAlign='center';c.fillStyle='#f8e4b5';c.font='bold 105px sans-serif';c.fillText(top,512,117);
 c.font='bold 33px sans-serif';c.fillStyle='#ff91be';c.fillText(bottom,512,184);
 const tx=new T.CanvasTexture(cvs);tx.colorSpace=T.SRGBColorSpace;return tx;
}
function stage(scene){
 const world=new T.Group();scene.add(world);
 box(world,floorM,0,-.12,0,22,.22,12);
 box(world,dark,0,2.6,-4.7,23,6,.30);
 box(world,wall,0,.75,-3.25,14.5,1.45,2.25);
 box(world,gold,0,1.42,-2.34,14.5,.05,.06);
 // LED tiles, stage outline, club booth and concentric lighting architecture.
 for(let i=-9;i<=9;i++) {
  box(world,i%2?neonPink:neonBlue,i*1.15,0.008,-1.9,1.02,.018,.045);
  box(world,mat(0x2f2235,.48,.40),i*1.15,-.008,0,1.08,.012,3.7);
  box(world,i%2?neonPink:neonGold,i*1.15,0.015,2.0,1.02,.018,.035);
 }
 for(let i=-4;i<=4;i++){
  box(world,wall,i*2.55,2.85,-4.45,2.40,4.75,.22);
  box(world,gold,i*2.55-1.19,2.86,-4.28,.035,4.75,.04);
  if(i!==0)box(world,i%2?neonPink:neonBlue,i*2.55,3.1,-4.15,.08,3.5,.07);
 }
 // Central DJ console / geometric panels.
 box(world,dark,0,1.55,-3.1,4.7,1.05,1.08);
 box(world,gold,0,2.095,-3.1,4.9,.065,1.19);
 box(world,neonPink,0,1.46,-2.55,4.42,.05,.045);
 const sign=mesh(world,planeGeo,new T.MeshBasicMaterial({map:textTexture('LUV N HIPHOP','A T L A N T A   /   A F T E R   D A R K')}),0,3.46,-4.0,6.0,1.50,1);
 for(const i of [-1,1]){
  box(world,seat,i*5.2,1.30,-3.1,3.0,.75,.85);
  box(world,seat,i*5.2,1.8,-3.46,3.0,.76,.25);
  for(let j=0;j<4;j++)box(world,gold,i*5.2-1.15+j*.76,1.59,-3.0,.032,.56,.05);
  box(world,dark,i*3.5,2.07,-3.3,1.05,1.55,.58);
  for(const y of [1.76,2.36]){
   const sp=cyl(world,mat(0x302933,.25,.65),i*3.5,y,-2.98,.34,.085,.34);sp.rotation.x=Math.PI/2;
   ring(world,neonGold,i*3.5,y,-2.92,.30,.30,.065);
   orb(world,dark,i*3.5,y,-2.88,.125,.125,.045);
  }
  box(world,gold,i*7.65,2.4,-3.75,.14,4.8,.14);
  box(world,neonPink,i*7.65,2.4,-3.65,.06,4.7,.05);
 }
 // Original audience silhouettes. Instancing keeps mobile draw calls low.
 const audienceMat=mat(0x412c3e,.05,.88);
 const heads=new T.InstancedMesh(new T.SphereGeometry(.145,10,7),audienceMat,24);
 const bodies=new T.InstancedMesh(new T.CapsuleGeometry(.19,.35,2,6),audienceMat,24);
 const dummy=new T.Object3D();for(let i=0;i<24;i++){
  const x=(i<12?-1:1)*(2.7+(i%12)*.36), z=-2.80-(i%2)*.22, h=1.72+Math.sin(i*2.4)*.15;
  dummy.position.set(x,h+.43,z);dummy.rotation.set(0,i*.8,0);dummy.scale.set(1,.98,1);dummy.updateMatrix();heads.setMatrixAt(i,dummy.matrix);
  dummy.position.y-=.37;dummy.updateMatrix();bodies.setMatrixAt(i,dummy.matrix);
 }world.add(heads,bodies);
 // Transparent volumetric beams in the back only; never occlude hit readability.
 const beams=[];for(let i=0;i<5;i++){
  const x=(i-2)*2.8;
  const cone=new T.Mesh(new T.ConeGeometry(.75,4.2,16,1,true),new T.MeshBasicMaterial({color:i%2?0x7a94ff:0xef2a87,transparent:true,opacity:.075,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));
  cone.position.set(x,3.5,-2.4);cone.rotation.z=Math.PI+(i-2)*.18; world.add(cone);beams.push(cone);
  orb(world,i%2?neonBlue:neonPink,x,5.55,-2.4,.22,.12,.22);
 }
 box(world,gold,0,5.5,-3.9,20,.07,.08);
 return {world,beams};
}

function lightScene(scene){
 scene.add(new T.HemisphereLight(0xf2d7f7,0x51324b,2.05));
 const key=new T.DirectionalLight(0xfff1d5,3.1);key.position.set(-3,7,6);scene.add(key);
 const rim=new T.DirectionalLight(0xff6aad,2.3);rim.position.set(6,4,-5);scene.add(rim);
 const fill=new T.DirectionalLight(0x65bbff,1.0);fill.position.set(-6,3,1);scene.add(fill);
}
export class Scene{
 constructor(canvas,reduced){
  this.canvas=canvas;this.reduced=reduced;this.invalidated=true;this.clock=0;this.particles=[];this.shake=0;this.models=new Map();this.shots=[];this.fx=[];
  try{
   this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
   this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.20;
   this.renderer.setClearColor(0x110b1b);
  }catch(err){
   // WebGL is essential to the true 3D edition; report it clearly instead of leaving a black screen.
   this.error='WebGL 2 is unavailable. Enable hardware acceleration or try a recent Chrome, Safari or Firefox.';
   return;
  }
  this.scene=new T.Scene();this.scene.background=new T.Color(0x140d22);this.scene.fog=new T.Fog(0x140d22,17,34);
  lightScene(this.scene);this.stage=stage(this.scene);
  this.camera=new T.OrthographicCamera(-7,7,4,-4,.1,80);this.camera.position.set(0,4,13);this.camera.lookAt(0,2.0,0);
  this.size=13.7;this.cx=0;
  this.shadowMat = new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.42,depthWrite:false});
  this.shadows=Array.from({length:2},()=>{const s=new T.Mesh(circleGeo,this.shadowMat);s.rotation.x=-Math.PI/2;s.scale.set(.75,.42,1);this.scene.add(s);return s;});
  this.fxGroup=new T.Group();this.scene.add(this.fxGroup);
  this.buildPortraits();
  this.resize();new ResizeObserver(()=>this.resize()).observe(canvas);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.contextLost=true;document.getElementById('status').textContent='3D graphics interrupted. Reload to recover.';});
  canvas.addEventListener('webglcontextrestored',()=>{this.contextLost=false;this.invalidated=true;});
 }
 buildPortraits(){
  const sc=new T.Scene();sc.background=new T.Color(0x211629);lightScene(sc);
  const cam=new T.OrthographicCamera(-.77,.77,.9,-.9,.05,20);cam.position.set(1.0,2.3,5.5);cam.lookAt(0,2.1,0);
  this.renderer.setPixelRatio(1);this.renderer.setSize(192,224,false);
  for(const id of roster){
   const model=makeFighter(id);this.models.set(id,model);
   sc.add(model);poseFighter(model,{id,x:640,y:0,dir:1,pose:0,anim:0},0,true);
   model.rotation.y=.08;this.renderer.render(sc,cam);portraits[id]=this.canvas.toDataURL('image/webp',.88);
   sc.remove(model);
  }
 }
 resize(){
  if(!this.renderer)return;
  const w=Math.max(1,this.canvas.clientWidth),h=Math.max(1,this.canvas.clientHeight);
  this.w=w;this.h=h;this.aspect=w/h;
  const dpr=Math.min(window.devicePixelRatio||1,matchMedia('(pointer:coarse)').matches?1.35:1.7,1500/w);
  this.renderer.setPixelRatio(Math.max(.75,dpr));this.renderer.setSize(w,h,false);this.invalidated=true;
 }
 effect(name,d){
  if(!this.renderer)return;
  if(['hit','block','parry','guardbreak','clash'].includes(name)&&d){
   this.fx.push({x:(d.x-640)/100,y:(d.y||110)/100,life:18,max:18,color:d.color||'#fff2af',kind:name});
   if(!this.reduced)this.shake=name==='hit'?Math.max(this.shake,d.superHit ? .20 : .075):.035;
  }else if(name==='dust'&&d){
   this.fx.push({x:(d.x-640)/100,y:.08,life:12,max:12,color:'#aa809a',kind:'dust'});
  }else if(name==='round'){this.fx=[];}
 }
 draw(game,teams,dt){
  if(!this.renderer||this.contextLost)return;
  this.invalidated=false;this.clock+=dt||0;
  const menu=!game;
  let actors=game?.players||[{id:teams[0][0],x:420,y:0,dir:1,pose:0,anim:0},{id:teams[1][0],x:860,y:0,dir:-1,pose:0,anim:10}];
  const portrait=this.aspect<1;
  if(menu){
   // Wide home screen leaves the left half for navigation; portrait centers the duo.
   actors=actors.map((f,i)=>({...f,x:portrait?440+i*400:830+i*290}));
  }
  for(const m of this.models.values())m.visible=false;
  actors.forEach((f,i)=>{
   const model=this.models.get(f.id); if(!model)return;
   // Draft prevents duplicate picks; both distinct models stay visible.
   if(model.parent!==this.scene)this.scene.add(model);
   model.visible=true;poseFighter(model,f,this.clock,menu);
   this.shadows[i].position.set((f.x-640)/100,.027,0);this.shadows[i].scale.set(.75-f.y*.001,.39-f.y*.0004,1);
   this.shadows[i].visible=true;
  });
  let wanted,cx,cy;
  if(menu){wanted=portrait?8.7:13.1;cx=portrait?0:0;cy=portrait?2.2:2.1;}
  else{
   const gap=Math.abs(actors[0].x-actors[1].x)/100;
   wanted=clamp(gap+(portrait?3.0:3.8),portrait?7.5:8.5,13.5);cx=clamp(((actors[0].x+actors[1].x)/2-640)/100,-2.3,2.3);
   cy=1.78; 
   if(portrait){wanted=Math.max(wanted,8.4);cy=1.75;}
  }
  this.size+=(wanted-this.size)*(menu?.22:.14);this.cx+=(cx-this.cx)*.17;
  const w=this.size,h=w/this.aspect;
  this.camera.left=-w/2;this.camera.right=w/2;this.camera.top=h/2;this.camera.bottom=-h/2;
  const shake=this.reduced?0:Math.sin(this.clock*2.8)*this.shake;this.shake*=.80;
  this.camera.position.set(this.cx+shake,4.1,13.2);
  this.camera.lookAt(this.cx,cy,0);this.camera.updateProjectionMatrix();
  for(let i=0;i<this.stage.beams.length;i++)this.stage.beams[i].rotation.z=Math.PI+(i-2)*.18+(this.reduced?0:Math.sin(this.clock*.012+i)*.17);
  // Reuse one fixed-size pool of 3D projectile and impact meshes.
  const effects=[...(game?.shots||[]).map(s=>({kind:'shot',x:(s.x-640)/100,y:s.y/100,r:s.r/100,color:s.color,super:s.super,age:s.age,life:1,max:1})),...this.fx];
  while(this.fxGroup.children.length<effects.length){
   const e=new T.Group();const core=new T.Mesh(new T.SphereGeometry(.15,12,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true}));
   const halo=new T.Mesh(torusGeo,new T.MeshBasicMaterial({color:0xffab33,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
   e.add(core,halo);this.fxGroup.add(e);
  }
  this.fxGroup.children.forEach((group,i)=>{
   const e=effects[i];group.visible=!!e;if(!e)return;
   const [core,halo]=group.children;group.position.set(e.x,e.y,e.kind==='shot'?.18:.45);
   const phase=1-e.life/e.max, s=e.kind==='shot'?(e.super?1.9:1):.55+phase*2.4;
   group.scale.setScalar(Math.max(.1,s));halo.rotation.set(e.kind==='dust'?Math.PI/2:0,0,this.clock*.05);
   core.material.color.set(e.color);core.material.opacity=e.kind==='shot'?1:Math.max(0,1-phase*1.4);
   halo.material.color.set(e.color);halo.material.opacity=e.kind==='shot'?.95:Math.max(0,1-phase);
   halo.scale.setScalar(e.kind==='shot'?.31:.53);core.scale.setScalar(e.kind==='shot'?1.1:.9);
  });
  if(dt>0)this.fx=this.fx.filter(e=>(e.life-=Math.max(.5,dt))>0);
  this.renderer.render(this.scene,this.camera);
 }
}
