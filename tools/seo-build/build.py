import re,hashlib,os,json,shutil,html
HERE=os.path.dirname(os.path.abspath(__file__))+'/'   # tools/seo-build/
WORK=HERE+'_work/'                                    # intermediate files (git-ignored)
SRC=HERE+'source-index.html'
OUT=WORK+'stage/'
SITE='https://tachimail.web.app'
TODAY='2026-11-14'
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'assets/img')
s=open(SRC,encoding='utf8').read()
def rep(old,new,count=1):
    global s
    n=s.count(old); assert n==count,f'expected {count}, found {n}: {old[:90]!r}'
    s=s.replace(old,new)

# ---------- A. move embedded base64 media into real files (smaller pages, cacheable) ----------
EXT={'image/webp':'webp','image/jpeg':'jpg','image/png':'png','video/mp4':'mp4'}
import base64
seen={}
def media(m):
    mime,b=m.group(1),m.group(2)
    h=hashlib.sha1(b.encode()).hexdigest()[:10]; fn=f'{h}.{EXT[mime]}'
    if fn not in seen:
        open(OUT+'assets/img/'+fn,'wb').write(base64.b64decode(b)); seen[fn]=len(b)
    return '/assets/img/'+fn
s=re.sub(r'data:([a-z]+/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]{3000,})',media,s)

# ---------- B. absolute asset paths (pages now live in sub-folders) ----------
rep('href="favicon.ico"','href="/favicon.ico"')
rep('href="icon-192.png"','href="/icon-192.png"')
rep('href="manifest.webmanifest"','href="/manifest.webmanifest"')
rep('href="apple-touch-icon.png"','href="/apple-touch-icon.png"')
rep("serviceWorker.register('sw.js')","serviceWorker.register('/sw.js')")

# ---------- C. navigation: Features is presented as "Services" ----------
rep("n_feat:'Features'","n_feat:'Services'")
rep("n_feat:'ফিচার'","n_feat:'সার্ভিস'")

# ---------- D. real URLs, crawlable links, SPA router that understands them ----------
PATHS={'home':'/','about':'/about/','features':'/services/','faq':'/faq/','contact':'/contact/','privacy':'/privacy/','terms':'/terms/'}
def link(m):
    k=m.group(2)
    if k in PATHS and 'data-goto' not in m.group(0): return m.group(1)+'href="'+PATHS[k]+'"'
    if k=='home': return m.group(1)+'href="/"'
    return m.group(0)
n0=len(re.findall(r'<a [^>]*href="#/',s))
s=re.sub(r'(<a (?:[^>]*? )?)href="#/([a-z0-9-]+)"(?=[^>]*>)',lambda m:link(m) if True else m.group(0),s)
# route(): path-aware, keeps legacy #/page links working and tidies the address bar
OLD="function route(){const p=(location.hash.replace('#/','')||'home');const id=document.getElementById('p-'+p)?p:'404';"
NEW=("const TM_PATHS="+json.dumps(PATHS)+";\n"
"function tmPathKey(){const p=location.pathname.replace(/index\\.html$/,'');const e=Object.entries(TM_PATHS).find(([k,v])=>v===p||v.slice(0,-1)===p);return e?e[0]:null}\n"
"function tmMeta(id){const m=(window.TM_META||{})[id];const set=(sel,attr,val)=>{const e=document.querySelector(sel);if(e&&val)e.setAttribute(attr,val)};\n"
" const url='https://tachimail.web.app'+(TM_PATHS[id]||'/');\n"
" document.title=m?m.t:((document.getElementById('p-'+id)&&(document.querySelector('#p-'+id+' h1')||{}).textContent||'TachiMail').trim()+' | TachiMail');\n"
" set('link[rel=canonical]','href',url);set('meta[property=\"og:url\"]','content',url);\n"
" if(m){set('meta[name=description]','content',m.d);set('meta[property=\"og:title\"]','content',m.t);set('meta[property=\"og:description\"]','content',m.d);set('meta[name=\"twitter:title\"]','content',m.t);set('meta[name=\"twitter:description\"]','content',m.d)}\n"
" const r=document.querySelector('meta[name=robots]');if(r)r.setAttribute('content',(TM_PATHS[id]||id==='home')?'index,follow,max-image-preview:large':'noindex,follow')}\n"
"function route(){let p=location.hash.startsWith('#/')?location.hash.slice(2):'';if(!p)p=tmPathKey()||'home';\n"
" if(location.hash.startsWith('#/')&&TM_PATHS[p]&&location.pathname!==TM_PATHS[p]){try{history.replaceState(null,'',TM_PATHS[p])}catch(e){}}\n"
" const id=document.body.dataset.notfound?'404':(document.getElementById('p-'+p)?p:'404');tmMeta(id);")
rep(OLD,NEW)
rep("addEventListener('hashchange',route);","addEventListener('hashchange',route);addEventListener('popstate',()=>{if(!location.hash)route()});\n"
"document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest&&e.target.closest('a[href^=\"/\"]');if(!a||a.hasAttribute('data-goto')||a.target==='_blank'||a.hasAttribute('download'))return;\n"
" const u=new URL(a.href);if(u.origin!==location.origin)return;const k=Object.keys(TM_PATHS).find(k=>TM_PATHS[k]===u.pathname);if(!k)return;e.preventDefault();$('links').classList.remove('open');\n"
" if(location.pathname!==u.pathname||location.hash){try{history.pushState(null,'',u.pathname)}catch(x){location.href=u.pathname;return}}route()});")
print('anchors rewritten; remaining hash anchors:',len(re.findall(r'<a [^>]*href="#/',s)),'of',n0)

# footer headings: h4 -> h2 so heading levels never skip on short pages
a=s.index('<footer id="siteFooter">'); z=s.index('</footer>',a)
ft=s[a:z]; assert ft.count('<h4')==4
s=s[:a]+ft.replace('<h4','<h2').replace('</h4>','</h2>')+s[z:]
rep('.ft-links h4{','.ft-links h2{',2)

# heading levels: card/section titles directly under the page H1 are H2 (same look via .sh)
rep("<h3>${f[1]}</h3><p>${f[2]}</p>","<h2 class=\"sh\">${f[1]}</h2><p>${f[2]}</p>")
rep("<h3>${h[1]}</h3><p>${h[2]}</p>","<h2 class=\"sh\">${h[1]}</h2><p>${h[2]}</p>")
rep("<h3>${b[0]}</h3><p>${b[1]}</p></div>`).join('');renderPrivacyPolicy();","<h2 class=\"sh\">${b[0]}</h2><p>${b[1]}</p></div>`).join('');renderPrivacyPolicy();")
n=len(re.findall(r'<h3 data-i="ct_[a-z_0-9]+"></h3>',s)); assert n>=5,n
s=re.sub(r'<h3 data-i="(ct_[a-z_0-9]+)"></h3>',r'<h2 class="sh" data-i="\1"></h2>',s)
rep('.card h3{font-size:1.05rem;font-weight:600;margin-bottom:4px}','.card h3,.card h2.sh{font-size:1.05rem;font-weight:600;margin-bottom:4px}')
rep('.body h3{font-size:1.08rem;font-weight:600;margin-bottom:6px}','.body h3,.body h2.sh{font-size:1.08rem;font-weight:600;margin-bottom:6px}')

# the reader's subject line is a message title, not a page heading (and starts empty)
rep('<h3 id="rs"></h3>','<div id="rs" role="heading" aria-level="3"></div>')
rep('.rh h3{font-size:1.2rem','.rh h3,.rh #rs{font-size:1.2rem')

# ---------- E. unique SEO data per URL ----------
META={
 'home':dict(t='TachiMail: Free Temporary Email, No Sign-up Needed',
  d='Get a free temporary email address in one second. No account, no password. Verification codes and links show up automatically, and the inbox expires on its own.',
  h1='A temporary inbox. A little more control.'),
 'about':dict(t='About TachiMail and Its Developer | TachiMail',
  d='Meet Tachin Ahmed, the developer from Dhamrai, Dhaka who built TachiMail, and read why this free temporary email service was made.'),
 'features':dict(t='Services: Free Temporary Email Features | TachiMail',
  d='What TachiMail offers: a free temporary inbox with no sign-up, instant addresses, smart OTP and link detection, a sandboxed message view and automatic expiry.'),
 'faq':dict(t='FAQ: Temporary Email Questions Answered | TachiMail',
  d='Answers to 17 common questions about TachiMail: how long an inbox lasts, why a message may not arrive, privacy, safety and troubleshooting.'),
 'contact':dict(t='Contact TachiMail: Support, Feedback and Partnerships',
  d='Contact the TachiMail developer by email, phone, WhatsApp, Facebook or Instagram for feedback, partnership or support.'),
 'privacy':dict(t='Privacy Policy | TachiMail',
  d='How TachiMail handles your data: what stays in your browser, how mail is received and deleted, and what external services are involved.'),
 'terms':dict(t='Terms of Use | TachiMail',
  d='The rules for using TachiMail: permitted and prohibited use, responsibility for your address, and service limits.'),
}
NAMES={'about':'About','features':'Services','faq':'FAQ','contact':'Contact','privacy':'Privacy Policy','terms':'Terms of Use'}
ORG={"@type":"Organization","@id":SITE+"/#organization","name":"TachiMail","url":SITE+"/","logo":{"@type":"ImageObject","url":SITE+"/icon-512.png","width":512,"height":512},
 "email":"tachimail10@gmail.com","sameAs":["https://www.instagram.com/tachimail/","https://www.facebook.com/share/1CMztk7nLA/"]}
WEBSITE={"@type":"WebSite","@id":SITE+"/#website","url":SITE+"/","name":"TachiMail","alternateName":["Tachi Mail"],"description":META['home']['d'],"inLanguage":["en","bn"],"publisher":{"@id":SITE+"/#organization"}}
def schema(k):
    g=[]
    if k=='home': g=[ORG,WEBSITE,{"@type":"WebPage","@id":SITE+"/#webpage","url":SITE+"/","name":META[k]['t'],"description":META[k]['d'],"isPartOf":{"@id":SITE+"/#website"},"about":{"@id":SITE+"/#organization"},"inLanguage":"en"}]
    else:
        typ={'about':'AboutPage','contact':'ContactPage'}.get(k,'WebPage'); u=SITE+PATHS[k]
        g=[{"@type":typ,"@id":u+"#webpage","url":u,"name":META[k]['t'],"description":META[k]['d'],"isPartOf":{"@id":SITE+"/#website"},"inLanguage":"en","breadcrumb":{"@id":u+"#breadcrumb"}},
           {"@type":"BreadcrumbList","@id":u+"#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},{"@type":"ListItem","position":2,"name":NAMES[k],"item":u}]}]
    return '<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False,separators=(',',':'))+'</script>'

# Google Search Console ownership verification (HTML tag method). Homepage only, exact tag as issued by Google.
GSC_TAG='<meta name="google-site-verification" content="iMP9TZl1Nal5AMrTqUNfxWt6sflnsA8tDg3ymVfu5Ks" />'
def head(k,robots='index,follow,max-image-preview:large',verify=False):
    m=META.get(k); u=SITE+PATHS.get(k,'/')
    e=lambda x:html.escape(x,quote=True)
    return (f'<title>{e(m["t"])}</title>\n<meta name="description" content="{e(m["d"])}">\n<meta name="robots" content="{robots}">\n'+(GSC_TAG+'\n' if verify else '')+f'<link rel="canonical" href="{u}">\n'
      f'<meta property="og:type" content="website">\n<meta property="og:site_name" content="TachiMail">\n<meta property="og:title" content="{e(m["t"])}">\n<meta property="og:description" content="{e(m["d"])}">\n<meta property="og:url" content="{u}">\n<meta property="og:image" content="{SITE}/assets/og-image.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="TachiMail: free temporary email">\n<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="bn_BD">\n'
      f'<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="{e(m["t"])}">\n<meta name="twitter:description" content="{e(m["d"])}">\n<meta name="twitter:image" content="{SITE}/assets/og-image.jpg">\n'
      +schema(k)+'\n<script>window.TM_META='+json.dumps({a:{'t':b['t'],'d':b['d']} for a,b in META.items()},ensure_ascii=False)+';</script>')
rep('<title>TachiMail</title>','@@HEAD@@')
BASE=s
def page(k,robots='index,follow,max-image-preview:large',splash=False,verify=False):
    t=BASE.replace('@@HEAD@@',head(k if k in META else 'home',robots,verify))
    if not splash:   # direct landings on inner pages must not be covered by the intro animation
        a=t.index('<div id="splash"'); 
        depth=0;i=a
        for m in re.finditer(r'<(/?)div\b',t[a:]):
            depth+= -1 if m.group(1) else 1
            if depth==0: b=a+m.end(); b=t.index('>',a+m.start())+1; break
        t=t[:a]+t[b:]
    return t
open(WORK+'_base.html','w',encoding='utf8').write(BASE)
import pickle;pickle.dump(dict(META=META,PATHS=PATHS),open(WORK+'_cfg.pkl','wb'))
for k,pth in PATHS.items():
    t=page(k,splash=(k=='home'),verify=(k=='home'))
    d=OUT+pth.strip('/'); os.makedirs(d,exist_ok=True)
    open(d+('/' if d!=OUT.rstrip('/') else '')+'index.html','w',encoding='utf8').write(t)
# 404: real page, never indexed
t=page('home',robots='noindex,follow')
t=t.replace('<body','<body data-notfound="1"',1); t=re.sub(r'<link rel="canonical"[^>]*>\n','',t)
open(OUT+'404.html','w',encoding='utf8').write(t)
print('pages written; media files:',len(seen),'bytes of base64 moved:',sum(seen.values()))

