import {mkdir,writeFile} from 'node:fs/promises';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {makeFighter,poseFighter} from '../src/models.js';
import {cast,roster} from '../src/roster.js';
globalThis.FileReader=class{
 readAsArrayBuffer(blob){blob.arrayBuffer().then(buffer=>{this.result=buffer;this.onloadend?.();},err=>{this.error=err;this.onerror?.(err);});}
 readAsDataURL(blob){blob.arrayBuffer().then(buffer=>{this.result='data:'+blob.type+';base64,'+Buffer.from(buffer).toString('base64');this.onloadend?.();});}
};
await mkdir('assets/models',{recursive:true});
for(const id of roster){
 const model=makeFighter(id);
 poseFighter(model,{id,x:640,y:0,dir:1,pose:0,anim:0},0);
 model.rotation.y=0;
 // Remove transient runtime references, retain named articulated joints.
 model.userData={avatar:cast[id].name,signature:cast[id].move,originalFictionalModel:true};
 const data=await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:true});
 const name=cast[id].name.toLowerCase().replaceAll(' ','-');
 await writeFile('assets/models/'+name+'.glb',Buffer.from(data));
 console.log(name, data.byteLength);
}
