const { chromium } = require('playwright');
const B='http://127.0.0.1:8777',SITE='https://tachimail.web.app';const R=[];const ok=(n,c,x='')=>R.push((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));
const URLS={'/':'home','/about/':'about','/services/':'features','/faq/':'faq','/contact/':'contact','/privacy/':'privacy','/terms/':'terms'};
(async()=>{const b=await chromium.launch();
const open=async(path,w=1280)=>{const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))p.errs.push(m.text())});
 await p.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());await p.goto(B+path);await p.waitForTimeout(path==='/'?500:900);return p};
const titles=new Set(),descs=new Set();
for(const [path,key] of Object.entries(URLS)){
 // raw HTML (what a non-JS crawler gets)
 const raw=await (await fetch(B+path)).text();
 const g=re=>(raw.match(re)||[])[1];
 const title=g(/<title>([^<]*)<\/title>/),desc=g(/<meta name="description" content="([^"]*)"/),canon=g(/<link rel="canonical" href="([^"]*)"/),robots=g(/<meta name="robots" content="([^"]*)"/);
 ok(path+' raw: title 15-65 chars',title&&title.length>=15&&title.length<=65,title+' ('+(title||'').length+')');
 ok(path+' raw: description 70-165 chars',desc&&desc.length>=70&&desc.length<=165,(desc||'').length+'');
 ok(path+' raw: canonical = production URL',canon===SITE+path,canon);
 ok(path+' raw: indexable robots meta',/^index,follow/.test(robots||''),robots);
 ok(path+' raw: og:title/og:description/og:image/twitter:card',/og:title/.test(raw)&&/og:description/.test(raw)&&/og:image" content="https:\/\/tachimail.web.app\/assets\/og-image.jpg/.test(raw)&&/twitter:card" content="summary_large_image/.test(raw));
 titles.add(title);descs.add(desc);
 const ld=[...raw.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>{try{return JSON.parse(m[1])}catch(e){return null}});
 ok(path+' raw: JSON-LD parses',ld.length===1&&ld[0]&&ld[0]['@graph'].length>=1,JSON.stringify(ld[0]&&ld[0]['@graph'].map(x=>x['@type'])));
 ok(path+' raw: has h1 text in HTML',new RegExp('<h1[^>]*>[^<]{3,}').test((raw.match(new RegExp('<section class="page[^"]*" id="p-'+key+'"[\\s\\S]*'))||[''])[0]));
 // rendered
 const p=await open(path);
 const st=await p.evaluate(()=>({on:[...document.querySelectorAll('.page.on')].map(x=>x.id),title:document.title,canon:document.querySelector('link[rel=canonical]').href,url:location.pathname+location.hash,h1s:document.querySelectorAll('.page.on h1').length,ov:document.documentElement.scrollWidth<=document.documentElement.clientWidth}));
 ok(path+' rendered: shows only #p-'+key,st.on.length===1&&st.on[0]==='p-'+key,JSON.stringify(st.on));
 ok(path+' rendered: exactly one H1',st.h1s===1,st.h1s+'');
 ok(path+' rendered: no console errors',p.errs.length===0,p.errs.join('|'));
 ok(path+' rendered: no sideways scroll',st.ov);
 await p.context().close();
}
ok('titles unique',titles.size===7);ok('descriptions unique',descs.size===7);
// SPA navigation by crawlable links
let p=await open('/');await p.waitForTimeout(5500);
const hrefs=await p.evaluate(()=>[...document.querySelectorAll('.nav a, footer a')].map(a=>a.getAttribute('href')));
for(const h of ['/','/about/','/services/','/faq/','/contact/','/privacy/','/terms/'])ok('crawlable link in nav/footer: '+h,hrefs.includes(h));
ok('no nav link is only a #/ hash for the 7 key pages',!hrefs.some(h=>/^#\/(home|about|features|faq|contact|privacy|terms)$/.test(h)));
await p.evaluate(()=>document.querySelector('.nav .links a[href="/faq/"]').click());await p.waitForTimeout(600);
let s=await p.evaluate(()=>({u:location.pathname,on:document.querySelector('.page.on').id,t:document.title,c:document.querySelector('link[rel=canonical]').href}));
ok('click FAQ link: SPA route + URL + title + canonical',s.u==='/faq/'&&s.on==='p-faq'&&/^FAQ/.test(s.t)&&s.c===SITE+'/faq/',JSON.stringify(s));
await p.goBack();await p.waitForTimeout(500);s=await p.evaluate(()=>({u:location.pathname,on:document.querySelector('.page.on').id,t:document.title}));
ok('browser Back returns to home',s.u==='/'&&s.on==='p-home'&&/^TachiMail/.test(s.t),JSON.stringify(s));
await p.goForward();await p.waitForTimeout(500);ok('browser Forward returns to FAQ',(await p.evaluate(()=>document.querySelector('.page.on').id))==='p-faq');
await p.evaluate(()=>{location.hash='#/contact'});await p.waitForTimeout(500);s=await p.evaluate(()=>({u:location.pathname+location.hash,on:document.querySelector('.page.on').id}));
ok('legacy #/contact link is tidied to /contact/',s.u==='/contact/'&&s.on==='p-contact',JSON.stringify(s));
await p.evaluate(()=>{location.hash='#/tools'});await p.waitForTimeout(500);s=await p.evaluate(()=>({on:document.querySelector('.page.on').id,r:document.querySelector('meta[name=robots]').content,c:document.querySelector('link[rel=canonical]').href}));
ok('other (hash-only) pages still work and are noindex',s.on==='p-tools'&&/noindex/.test(s.r),JSON.stringify(s));
await p.evaluate(()=>{location.hash='#/features'});await p.waitForTimeout(500);ok('legacy #/features goes to /services/',(await p.evaluate(()=>location.pathname))==='/services/');
ok('SPA navigation: no console errors',p.errs.length===0,p.errs.join('|'));
await p.context().close();
// 404 page
p=await open('/does-not-exist/');s=await p.evaluate(()=>({on:document.querySelector('.page.on').id,r:document.querySelector('meta[name=robots]').content,c:!!document.querySelector('link[rel=canonical]')}));
ok('/does-not-exist/ renders the 404 page, noindex, no canonical',s.on==='p-404'&&/noindex/.test(s.r)&&!s.c,JSON.stringify(s));await p.context().close();
// mobile: nav + no overflow
p=await open('/about/',375);ok('mobile /about/ no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));await p.context().close();
// mail engine still starts on home (API mocked)
const c=await b.newContext({viewport:{width:1280,height:900}});p=await c.newPage();
await p.route('https://api.nenzmail.com/**',r=>{const u=r.request().url();if(u.endsWith('/api/inbox/create'))return r.fulfill({json:{email:'demo@nenzmail.com',expiresAt:Date.now()+3300e3}});if(u.endsWith('/emails'))return r.fulfill({json:[]});return r.fulfill({status:200,body:'{}'})});
await p.route(/fonts\./,r=>r.abort());await p.goto(B+'/');await p.waitForTimeout(2500);
ok('home: address still generated',/demo@nenzmail\.com/.test(await p.textContent('#addr')));
await b.close();console.log(R.join('\n'));console.log('\n'+R.filter(x=>x.startsWith('PASS')).length+' passed, '+R.filter(x=>x.startsWith('FAIL')).length+' failed')})()
