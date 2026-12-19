import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import {resolve} from 'node:path';
import {mkdir} from 'node:fs/promises';
const args=process.env.CHROMIUM_ARGS?JSON.parse(process.env.CHROMIUM_ARGS):['--enable-unsafe-swiftshader'];
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args});
await mkdir('output/playwright',{recursive:true});
const scenarios=[
 {name:'desktop',width:1280,height:800,touch:false,file:'index.html'},
 {name:'portrait',width:390,height:844,touch:true,file:'index.html'},
 {name:'landscape',width:844,height:390,touch:true,file:'index.html'},
 {name:'compact-portable',width:320,height:568,touch:true,file:'output/LUV-N-HipHop.html'}
];
try {
 for(const item of scenarios){
  const page=await browser.newPage({viewport:{width:item.width,height:item.height},deviceScaleFactor:1,hasTouch:item.touch,isMobile:item.touch});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(resolve(item.file)).href);
  await page.locator('#home:not([hidden])').waitFor({timeout:45000});
  await page.screenshot({path:'output/playwright/'+item.name+'-home.png'});
  await page.locator('#mainMenu [data-act=teams]').click();
  assert.equal(await page.locator('#rosterGrid button').count(),10);
  assert.equal(new Set(await page.locator('[data-fighter]').evaluateAll(items=>items.map(el=>el.dataset.fighter))).size,10);
  await page.locator('[data-slot="0"]').click();
  await page.locator('[data-fighter=diamond]').click();
  assert.match(await page.locator('[data-slot="0"]').innerText(),/Diamond/);
  await page.locator('#size').click();
  await page.locator('#mode').click(); // local versus, deterministic hit check
  await page.screenshot({path:'output/playwright/'+item.name+'-draft.png'});
  await page.locator('#teamFight').click();
  await page.locator('#combat:not([hidden])').waitFor();
  await page.waitForFunction(()=>document.getElementById('banner').textContent==='',{},{timeout:30000});
  assert.match(await page.locator('.hudSide:not(.opponent) .name').innerText(),/Diamond/i);
  assert.equal(await page.locator('#pad').isVisible(),item.touch);
  if(item.touch){
    const bounds=await page.locator('#pad button').evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}}));
    assert.ok(bounds.every(b=>b.x>=-1&&b.y>=0&&b.right<=item.width+1&&b.bottom<=item.height+1&&b.w>=40&&b.h>=40),'touch controls clipped');
    await page.locator('[data-key="dash"]').tap();await page.locator('[data-key="punch"]').tap();
  }else{
    await page.keyboard.down('KeyD');
    const initial=Number(await page.locator('#timer').textContent());
    await page.waitForFunction(start=>Number(document.querySelector('#timer').textContent)<=start-3,initial,{timeout:60000});
    await page.keyboard.up('KeyD');
    for(let i=0;i<10;i++){await page.keyboard.press('KeyJ');await page.waitForTimeout(320);}

    await page.waitForFunction(()=>Number(document.querySelector('.opponent .health').getAttribute('aria-valuenow'))<100,{}, {timeout:20000});
  }
  await page.screenshot({path:'output/playwright/'+item.name+'-fight.png'});
  await page.locator('#pauseBtn').click();await page.locator('#breakPanel:not([hidden])').waitFor();
  await page.locator('#breakMenu [data-act=resume]').click();
  await page.locator('#pauseBtn').click();
  await page.locator('#breakMenu [data-act=home]').click();
  await page.locator('#mainMenu [data-act=practice]').click();
  await page.waitForFunction(()=>document.getElementById('timer').textContent==='∞');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),item.width);
  assert.deepEqual(errors,[]);
  console.log(item.name+' passed: menu, all 10 avatars, draft, local 1v1, controls, pause, practice');
  await page.close();
 }
}finally{await browser.close();}
