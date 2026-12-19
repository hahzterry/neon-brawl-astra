import { readFile, mkdir, writeFile, cp, copyFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
await mkdir('output',{recursive:true});
if(process.env.ROLLDOWN_PATH){
 const {rolldown}=await import(pathToFileURL(process.env.ROLLDOWN_PATH).href);
 const build=await rolldown({input:'src/main.js'});await build.write({file:'game.js',format:'iife',minify:true});
} else {
 const {build}=await import('esbuild');await build({entryPoints:['src/main.js'],bundle:true,outfile:'game.js',target:'es2020',format:'iife',minify:true,legalComments:'inline'});
}
const dataURL=async(path,mime)=>'data:'+mime+';base64,'+(await readFile(path)).toString('base64');
let html=await readFile('index.html','utf8'),css=await readFile('game.css','utf8');
for(const family of ['russo-one','chakra-petch','press-start-2p']){
 const path='assets/fonts/'+family+'.woff2';css=css.replaceAll(path,await dataURL(path,'font/woff2'));
 css+='\n/* '+await readFile('assets/licenses/'+family+'.txt','utf8')+' */\n';
}
css+='\n/* '+await readFile('assets/licenses/three.txt','utf8')+' */\n';
html=html.replace('<link rel="stylesheet" href="game.css">',()=>'<style>'+css+'</style>');
const js=(await readFile('game.js','utf8')).replace(/<\/script/gi,'<\\/script');
html=html.replace('<script src="game.js" defer></script>','').replace('</body>',()=>'<script>'+js+'</script></body>');
await writeFile('output/LUV-N-HipHop.html',html);
console.log('Built game.js and output/LUV-N-HipHop.html');

await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
for(const file of ['index.html','game.css','game.js'])await copyFile(file,'dist/'+file);
await cp('assets','dist/assets',{recursive:true});
console.log('Static Vercel output: dist/');
