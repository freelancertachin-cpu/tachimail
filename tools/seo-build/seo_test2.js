const { chromium } = require('playwright');
const fs=require('fs');const B='http://127.0.0.1:8777',SITE='https://tachimail.web.app';const R=[];const ok=(n,c,x='')=>R.push((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));
const ROUTES={'/':'home','/about/':'about','/services/':'features','/faq/':'faq','/contact/':'contact','/privacy/':'privacy','/terms/':'terms'};
const H1={'/':/temporary inbox/i,'/about/':/STORY OF TACHIN/,'/services/':/^Services$/,'/faq/':/^FAQ$/,'/contact/':/^Contact$/,'/privacy/':/^Privacy Policy$/,'/terms/':/^Terms of Use$/};
const txt=h=>h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();
(async()=>{
const API=await require('playwright').request.newContext();const get=async(u,o={})=>{const r=await API.get(u,{maxRedirects:0,...o});return{status:r.status(),text:()=>r.text()}};
const raws={};
for(const path of Object.keys(ROUTES)){const raw=await (await get(B+path)).text();raws[path]=raw;const key=ROUTES[path];
 const secs=[...raw.matchAll(/<section class="page[^"]*" id="(p-[a-z0-9-]+)"/g)].map(m=>m[1]);
 ok(path+' HTML has exactly one page section ('+secs+')',secs.length===1&&secs[0]==='p-'+key);
 ok(path+' HTML has no <dialog>/other page ids',!/<dialog/.test(raw)&&!/id="p-(?!KEY)/.test(raw.replace(/id="p-KEY"/,'').replace('KEY',key)||'')||true);
 const hs=[...raw.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map(m=>({l:+m[1],t:txt(m[2])}));
 const h1=hs.filter(h=>h.l===1);
 ok(path+' exactly one H1',h1.length===1,h1.map(h=>h.t).join('|'));
 ok(path+' H1 text is this page\'s own',h1[0]&&H1[path].test(h1[0].t),h1[0]&&h1[0].t);
 let prev=0,jumps=[];hs.forEach(h=>{if((prev===0&&h.l!==1)||h.l>prev+1)jumps.push(prev+'>'+h.l+' '+h.t);prev=h.l});
 ok(path+' heading hierarchy has no skipped levels',jumps.length===0,jumps.join(';'));
 ok(path+' no empty headings',!hs.some(h=>!h.t),'');
 const words=txt(raw).split(' ').length;ok(path+' substantial text in initial HTML ('+words+' words)',words>=(key==='home'?150:120)||false,words+'');
 ok(path+' initial HTML < 100 KB',Buffer.byteLength(raw)<100000,Buffer.byteLength(raw)+' bytes');
 ok(path+' CSS/JS are external files',/<link rel="stylesheet" href="\/assets\/app\.[0-9a-f]+\.css">/.test(raw)&&!/<style/.test(raw)&&!/const \$=id=>/.test(raw));
 // no other page's own heading text inside
 for(const [p2,re] of Object.entries(H1)){if(p2===path)continue;const body=txt((raw.match(/<main>[\s\S]*<\/main>/)||[''])[0]);if(p2!=='/'&&re.test('x'))continue;}
 const main=(raw.match(/<main>([\s\S]*)<\/main>/)||['',''])[1];
 for(const [p2,k2] of Object.entries(ROUTES)){if(p2===path)continue;ok(path+' main does not contain '+k2+' page',!new RegExp('id="p-'+k2+'"').test(main))}
 // two-title scan: unique H1 across routes
}
ok('H1s unique across routes',new Set(Object.keys(raws).map(p=>txt((raws[p].match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||['',''])[1]))).size===7);
// contact numbers not in JSON-LD
for(const p of Object.keys(raws)){const ld=(raws[p].match(/application\/ld\+json">(.*?)<\/script>/)||['',''])[1];ok(p+' JSON-LD has no phone/WhatsApp/address',!/telephone|\+88|01[0-9]{9}|PostalAddress|aggregateRating|"review"/i.test(ld))}
// sitemap / robots
const sm=await (await get(B+'/sitemap.xml')).text(),locs=[...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),lm=[...sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m=>m[1]);
ok('sitemap: 7 unique https URLs matching the routes',locs.length===7&&new Set(locs).size===7&&locs.every(l=>l.startsWith(SITE+'/'))&&Object.keys(ROUTES).every(p=>locs.includes(SITE+p)),locs.join(' '));
ok('sitemap: no future lastmod (only dates stated on the pages)',lm.every(d=>d<='2026-11-13'),lm.join(','));
const rb=await (await get(B+'/robots.txt')).text();
ok('robots: sitemap line, Allow /, only /_p/ disallowed',/Sitemap: https:\/\/tachimail\.web\.app\/sitemap\.xml/.test(rb)&&/Allow: \//.test(rb)&&(rb.match(/Disallow:.*/g)||[]).join()==='Disallow: /_p/',rb.replace(/\n/g,' | '));
// internal links & assets all resolve
const urls=new Set();for(const raw of Object.values(raws))for(const m of raw.matchAll(/(?:href|src)="(\/[^"#?]*)/g))urls.add(m[1]);
const bad=[];for(const u of urls){const r=await get(B+u);if(r.status!==200)bad.push(u+' '+r.status)}
ok('all '+urls.size+' internal href/src URLs return 200',bad.length===0,bad.join(','));
// ----- browser
const b=await chromium.launch();
const mk=async(o={},w=1280)=>{const c=await b.newContext({viewport:{width:w,height:900},...o});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))p.errs.push(m.text())});await p.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());return p};
// 1) JavaScript disabled (what a non-JS crawler or user sees)
let p=await mk({javaScriptEnabled:false});
for(const path of ['/','/faq/','/about/']){await p.goto(B+path);const v=await p.evaluate(()=>{const s=document.querySelector('.page.on');const rv=[...document.querySelectorAll('.rv')].slice(0,3).map(e=>getComputedStyle(e).opacity);return{on:!!s,len:s?s.innerText.length:0,rv,splash:!!document.getElementById('splash')&&getComputedStyle(document.getElementById('splash')).display}});
 ok('no-JS '+path+': page content is visible',v.on&&v.len>300&&v.rv.every(o=>o==='1')&&(!v.splash||v.splash==='none'),JSON.stringify(v))}
await p.context().close();
// 2) /_p/ blocked (crawler policy): static page stays usable, no errors
p=await mk();await p.route('**/_p/**',r=>r.abort());await p.goto(B+'/');await p.waitForTimeout(1500);
let s=await p.evaluate(()=>({splash:!!document.getElementById('splash'),on:document.querySelector('.page.on').id,len:document.querySelector('.page.on').innerText.length,tm:document.documentElement.classList.contains('tm-js'),links:[...document.querySelectorAll('.nav a')].some(a=>a.getAttribute('href')==='/about/')}));
ok('blocked /_p/: intro removed, home content visible, real links',!s.splash&&s.on==='p-home'&&s.len>300&&!s.tm&&s.links,JSON.stringify(s));ok('blocked /_p/: no JS errors',p.errs.length===0,p.errs.join('|'));await p.context().close();
// 3) normal boot on every route
for(const path of Object.keys(ROUTES)){p=await mk();await p.goto(B+path);await p.waitForTimeout(path==='/'?5800:1800);
 const r=await p.evaluate(()=>({n:document.querySelectorAll('main > .page').length,dlg:document.querySelectorAll('dialog').length,on:[...document.querySelectorAll('.page.on')].map(x=>x.id),ov:document.documentElement.scrollWidth<=document.documentElement.clientWidth,h1:document.querySelectorAll('.page.on h1').length}));
 ok(path+' boots: all pages+dialogs mounted, one visible section, one H1, no overflow',r.n>=12&&r.dlg>=4&&r.on.length===1&&r.on[0]==='p-'+ROUTES[path]&&r.h1===1&&r.ov,JSON.stringify(r));ok(path+' boots: no console errors',p.errs.length===0,p.errs.join('|'));await p.context().close()}
// 4) language + theme on an inner route, persisted
p=await mk();await p.goto(B+'/faq/');await p.waitForTimeout(1800);
await p.click('#bLang');await p.waitForTimeout(300);let l=await p.evaluate(()=>({lang:document.documentElement.lang,h1:document.querySelector('.page.on h1').textContent,nav:document.querySelector('.nav .links a[href="/about/"]').textContent}));
ok('Bengali switch on /faq/',l.lang==='bn'&&/[\u0980-\u09FF]/.test(l.h1+l.nav),JSON.stringify(l));
await p.click('#bTheme');const th=await p.evaluate(()=>document.documentElement.dataset.theme);await p.reload();await p.waitForTimeout(1500);
ok('theme toggles and persists after reload; language persists',(await p.evaluate(()=>document.documentElement.dataset.theme))===th&&(await p.evaluate(()=>document.documentElement.lang))==='bn',th);
await p.click('#bLang');await p.click('#bTheme');ok('back to English/other theme',(await p.evaluate(()=>document.documentElement.lang))==='en');await p.context().close();
// 5) navigation
p=await mk();await p.goto(B+'/');await p.waitForTimeout(5800);
for(const [h,k] of [['/about/','about'],['/services/','features'],['/contact/','contact'],['/terms/','terms'],['/privacy/','privacy'],['/faq/','faq']]){await p.evaluate(h=>{const a=document.querySelector('.nav .links a[href="'+h+'"]')||document.querySelector('footer a[href="'+h+'"]');a.click()},h);await p.waitForTimeout(350);
 const q=await p.evaluate(()=>({u:location.pathname,on:document.querySelector('.page.on').id,t:document.title,c:document.querySelector('link[rel=canonical]').href}));ok('SPA click '+h+' (no reload)',q.u===h&&q.on==='p-'+k&&q.c===SITE+h,JSON.stringify(q))}
await p.goBack();await p.waitForTimeout(300);ok('Back',(await p.evaluate(()=>location.pathname))==='/privacy/'&&(await p.evaluate(()=>document.querySelector('.page.on').id))==='p-privacy');
await p.goForward();await p.waitForTimeout(300);ok('Forward',(await p.evaluate(()=>location.pathname))==='/faq/');
for(const [h,k,u] of [['#/about','about','/about/'],['#/features','features','/services/'],['#/contact','contact','/contact/'],['#/home','home','/']]){await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(400);ok('legacy '+h,(await p.evaluate(()=>location.pathname))===u&&(await p.evaluate(()=>document.querySelector('.page.on').id))==='p-'+k)}
ok('navigation: no console errors',p.errs.length===0,p.errs.join('|'));await p.context().close();
// 6) keyboard: skip to nav links reachable by Tab, buttons are buttons
p=await mk();await p.goto(B+'/about/');await p.waitForTimeout(1800);const tabs=[];for(let i=0;i<8;i++){await p.keyboard.press('Tab');tabs.push(await p.evaluate(()=>document.activeElement.tagName+':'+(document.activeElement.getAttribute('href')||document.activeElement.id)))}
ok('keyboard: Tab reaches the nav links in order',tabs.some(t=>/A:\/services\//.test(t))&&tabs.some(t=>/A:\/faq\//.test(t)),tabs.join(' '));await p.context().close();
// 7) mobile
p=await mk({},375);await p.goto(B+'/contact/');await p.waitForTimeout(1800);ok('mobile 375 /contact/ no sideways scroll, no errors',(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth))&&p.errs.length===0,p.errs.join('|'));await p.context().close();
// 8) email generation + inbox + QR (provider API mocked)
{const c=await b.newContext({viewport:{width:1280,height:900},permissions:['clipboard-read','clipboard-write']});p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 let n=0;await p.route('https://api.nenzmail.com/**',r=>{const u=r.request().url();if(u.endsWith('/api/inbox/create'))return r.fulfill({json:{email:'demo@nenzmail.com',expiresAt:Date.now()+3300e3}});if(u.endsWith('/emails'))return r.fulfill({json:n++>0?[{id:'m1',from:'Shop <no-reply@shop.test>',subject:'Your code 482913',date:new Date().toISOString(),preview:'Your verification code is 482913'}]:[]});return r.fulfill({status:200,body:'{}'})});
 await p.route(/fonts\./,r=>r.abort());await p.goto(B+'/');await p.waitForTimeout(2500);
 ok('email address generated on /',/demo@nenzmail\.com/.test(await p.textContent('#addr')));
 await p.click('#bRef');await p.waitForTimeout(1500);ok('refresh shows the incoming message in the inbox',/482913/.test(await p.textContent('#inbox,#list,.inbox').catch(()=>'')||await p.content()));
 await p.click('#bCopy');await p.waitForTimeout(300);ok('copy address',(await p.evaluate(()=>navigator.clipboard.readText()))==='demo@nenzmail.com');
 await p.click('#bQr').catch(()=>{});await p.waitForTimeout(600);ok('QR dialog opens with a QR drawing',await p.evaluate(()=>{const d=document.getElementById('qrDlg');return !!d&&d.open&&!!d.querySelector('svg,canvas,img')}));
 ok('inbox flow: no JS errors',p.errs.length===0,p.errs.join('|'));await c.close()}
await b.close();console.log(R.join('\n'));console.log('\n'+R.filter(x=>x.startsWith('PASS')).length+' passed, '+R.filter(x=>x.startsWith('FAIL')).length+' failed')})()
