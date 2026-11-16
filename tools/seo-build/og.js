const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});await p.goto('file:///home/claude/tachimail/seo/og.html');await p.screenshot({path:'/home/claude/tachimail/seo/public/assets/og-image.png'});await b.close()})()
