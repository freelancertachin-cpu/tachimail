const { chromium } = require('playwright');const R=[];const ok=(n,c,x='')=>R.push((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));
(async()=>{const b=await chromium.launch();
// --- service worker + offline
let c=await b.newContext({viewport:{width:1280,height:900},serviceWorkers:'allow'});let p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!(127|localhost))/,r=>r.abort());
await p.goto('http://localhost:8765/faq/');await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(1500);await p.reload();await p.waitForTimeout(1500);
const names=await p.evaluate(async()=>{const k=await caches.keys();const o=[];for(const n of k){const c=await caches.open(n);o.push(...(await c.keys()).map(r=>new URL(r.url).pathname))}return o});
ok('SW precached app shell (css, js, pages file, home, manifest)',['/','/manifest.webmanifest'].every(x=>names.includes(x))&&names.some(n=>/^\/assets\/app\..*\.js$/.test(n))&&names.some(n=>/^\/assets\/app\..*\.css$/.test(n))&&names.some(n=>/^\/_p\/pages\..*\.html$/.test(n)),names.join(' '));
ok('SW cached the visited /faq/ page under its own URL',names.includes('/faq/'));
ok('SW never cached API/cross-origin requests',names.every(n=>!/api|nenz/i.test(n)));
await c.setOffline(true);
for(const path of ['/faq/','/','/about/']){try{await p.goto('http://localhost:8765'+path,{timeout:8000});await p.waitForTimeout(1500);
 const v=await p.evaluate(()=>({on:document.querySelector('.page.on')&&document.querySelector('.page.on').id,n:document.querySelectorAll('main > .page').length}));
 const want={'/faq/':'p-faq','/':'p-home','/about/':'p-about'}[path];
 ok('offline: '+path+' opens and shows the right page after boot',v.on===want&&v.n>=12,JSON.stringify(v))}catch(e){ok('offline: '+path,false,e.message.split('\n')[0])}}
ok('offline: no JS errors',errs.length===0,errs.join('|'));await c.close();
// --- visual regression: new split build vs previous full-document build (same state)
const shot=async(base,path,w)=>{const cx=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce',serviceWorkers:'block'});const q=await cx.newPage();
 await q.route(/^https?:\/\/(?!(127|localhost))/,r=>r.abort());
 await q.addInitScript(()=>{Date.now=()=>1790000000000});
 await q.goto(base+path);await q.waitForTimeout(6500);await q.addStyleTag({content:'*{animation:none!important;transition:none!important;caret-color:transparent!important}'});await q.waitForTimeout(300);
 const buf=await q.screenshot({fullPage:false});await cx.close();return buf};
const {PNG}=(()=>{try{return require('pngjs')}catch(e){return{}}})();
const fs=require('fs');
for(const w of [])for(const path of ['/','/faq/','/about/','/contact/','/services/']){
 const a=await shot('http://127.0.0.1:8778',path,w),n=await shot('http://127.0.0.1:8777',path,w);
 fs.writeFileSync(`/tmp/claude-0/vis_${w}_${path.replace(/\//g,'_')}_old.png`,a);fs.writeFileSync(`/tmp/claude-0/vis_${w}_${path.replace(/\//g,'_')}_new.png`,n);}
await b.close();console.log(R.join('\n'));console.log('\n'+R.filter(x=>x.startsWith('PASS')).length+' passed, '+R.filter(x=>x.startsWith('FAIL')).length+' failed')})()
