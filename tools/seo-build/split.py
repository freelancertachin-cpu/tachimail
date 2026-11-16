# Turns the full-document stage output into the final deployable site:
#   each route file = shared shell + ONLY that route's own page section (own H1, own content)
#   all other page sections live in one lazily-fetched file (/_p/pages.<hash>.html), mounted by the browser
#   CSS and JS are external, hash-named and immutable-cacheable
import re,os,shutil,hashlib,json,glob,pickle
HERE=os.path.dirname(os.path.abspath(__file__))+'/'      # tools/seo-build/
ROOT=HERE+'_work/'                                        # intermediate files from build.py / prerender.py
ST=ROOT+'stage/'
OUT=os.path.abspath(HERE+'../../public')+'/'              # <repo>/public (deployed by Firebase Hosting)
SITE='https://tachimail.web.app'
cfg=pickle.load(open(ROOT+'_cfg.pkl','rb')); PATHS=cfg['PATHS']
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'assets'); os.makedirs(OUT+'_p')
shutil.copytree(ST+'assets/img',OUT+'assets/img')
base=open(ROOT+'_base.html',encoding='utf8').read()
h=lambda b:hashlib.sha1(b if isinstance(b,bytes) else b.encode()).hexdigest()[:10]

# ---- external CSS / JS (taken from the untouched base so nothing the prerender did can leak into code)
css=re.search(r'<style>(.*?)</style>',base,re.S).group(1)
css+='\n/* no-JS / blocked-JS state: keep scroll-reveal content visible and the intro out of the way */\nhtml:not(.tm-js) .rv,html:not(.tm-js) .stg>*{opacity:1!important;transform:none!important}\nhtml:not(.tm-js) #splash{display:none!important}\n'
cssn=f'app.{h(css)}.css'; open(OUT+'assets/'+cssn,'w',encoding='utf8').write(css)
sc=list(re.finditer(r'<script\b[^>]*>.*?</script>',base,re.S))
first=next(i for i,m in enumerate(sc) if 'const $=id=>document.getElementById(id)' in m.group(0))
tail=sc[first:]
js='\n;\n'.join(re.sub(r'^<script[^>]*>|</script>$','',m.group(0)) for m in tail)
jsn=f'app.{h(js)}.js'; open(OUT+'assets/'+jsn,'w',encoding='utf8').write(js)

def span(t,open_re):
    m=re.search(open_re,t); assert m,open_re
    tag=re.match(r'<([a-z0-9]+)',m.group(0)).group(1); depth=0
    for x in re.finditer(r'<(/?)'+tag+r'\b[^>]*>',t[m.start():]):
        depth+= -1 if x.group(1) else 1
        if depth==0: return m.start(),m.start()+x.end()
    raise Exception('unbalanced')
sec=lambda t,i:t[slice(*span(t,r'<section class="page[^"]*" id="p-'+i+'"'))]
ALL=['home','features','about','history','faq','contact','report','privacy','terms','status','tools','404']

# ---- one lazily-loaded file with every page section (used only by the browser app, never by crawlers: see robots.txt)
src={'home':'index.html','features':'services/index.html','about':'about/index.html','faq':'faq/index.html','contact':'contact/index.html','privacy':'privacy/index.html','terms':'terms/index.html'}
cache={}
def stage(f):
    if f not in cache: cache[f]=open(ST+f,encoding='utf8').read()
    return cache[f]
home=stage('index.html'); ta=home.index('<div id="nt"'); tb=[m for m in re.finditer(r'<script\b[^>]*>.*?</script>',home[ta:],re.S)][0].start()+ta
TAIL=home[ta:tb]
frag='\n'.join(sec(stage(src.get(i,'index.html')),i) for i in ALL)+'\n<!--TAIL-->\n'+TAIL
pagesn=f'pages.{h(frag)}.html'; open(OUT+'_p/'+pagesn,'w',encoding='utf8').write(frag)

BOOT=('<script>(function(){var m=document.querySelector("main"),D=document;'
 'function run(){var s=D.createElement("script");s.src="/assets/'+jsn+'";D.body.appendChild(s)}'
 'function off(){D.documentElement.classList.remove("tm-js");var p=D.getElementById("splash");if(p)p.remove()}'
 'if(!window.fetch||!m){off();return}'
 'fetch("/_p/'+pagesn+'").then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){'
 'var p=h.split("<!--TAIL-->"),t=D.createElement("template");t.innerHTML=p[0];[].slice.call(t.content.children).forEach(function(e){if(!D.getElementById(e.id))m.appendChild(e)});'
 'var u=D.createElement("template");u.innerHTML=p[1];[].slice.call(u.content.children).forEach(function(e){D.body.appendChild(e)});run()}).catch(off)})();</script>')
EARLY=('<script>document.documentElement.classList.add("tm-js");try{var v=localStorage.getItem("tm_dark");'
 'document.documentElement.dataset.theme=(v===null?matchMedia("(prefers-color-scheme:dark)").matches:JSON.parse(v))?"dark":"light"}catch(e){}</script>')

routes={k:p for k,p in PATHS.items()}; routes['404']=None
for k,p in routes.items():
    f=('404.html' if k=='404' else (p.strip('/')+'/index.html' if p!='/' else 'index.html'))
    t=stage(f)
    own=k if k!='features' else 'features'
    # drop every page section except this route's own
    for i in ALL:
        if i!=own:
            a,b=span(t,r'<section class="page[^"]*" id="p-'+i+'"'); t=t[:a]+t[b:]
    t=re.sub(r'(<section class="page)("\s+id="p-'+own+'")',r'\1 on\2',t,count=1)
    ta=t.index('<div id="nt"'); tb=[m for m in re.finditer(r'<script\b[^>]*>.*?</script>',t[ta:],re.S)][0].start()+ta
    assert t[ta:tb].strip()==TAIL.strip(),k
    t=t[:ta]+t[tb:]
    # external stylesheet
    a=t.index('<style>'); b=t.index('</style>',a)+8; t=t[:a]+f'<link rel="stylesheet" href="/assets/{cssn}">'+t[b:]
    # external app script (replaces the contiguous block of inline app scripts at the end of <body>)
    ss=list(re.finditer(r'<script\b[^>]*>.*?</script>',t,re.S)); fi=next(i for i,m in enumerate(ss) if 'const $=id=>document.getElementById(id)' in m.group(0))
    t=t[:ss[fi].start()]+BOOT+t[ss[-1].end():]
    t=t.replace('<meta charset="UTF-8">','<meta charset="UTF-8">\n'+EARLY,1)
    t=t.replace('<link rel="stylesheet" href="/assets/'+cssn+'">','<link rel="preload" href="/assets/'+jsn+'" as="script">\n<link rel="stylesheet" href="/assets/'+cssn+'">',1)
    d=OUT+(f.rsplit('/',1)[0]+'/' if '/' in f else ''); os.makedirs(d,exist_ok=True)
    open(OUT+f,'w',encoding='utf8').write(t)

# ---- static files, sitemap, service worker
for r,_,fs in os.walk(HERE+'static'):
    for f in fs:
        src_=os.path.join(r,f); dst=OUT+os.path.relpath(src_,HERE+'static'); os.makedirs(os.path.dirname(dst),exist_ok=True); shutil.copy(src_,dst)
LASTMOD={'privacy':'2026-11-07','terms':'2026-11-07'}   # only where the page itself states its date
u=''
for k,p in PATHS.items():
    u+=f'  <url>\n    <loc>{SITE}{p}</loc>\n'+(f'    <lastmod>{LASTMOD[k]}</lastmod>\n' if k in LASTMOD else '')+'  </url>\n'
open(OUT+'sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+u+'</urlset>\n')
sw=open(HERE+'static/sw.js',encoding='utf8').read()
ver=h(css+js+frag)
sw=sw.replace("'tm-shell-v2'","'tm-shell-"+ver+"'").replace("const SHELL = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png'];",
  "const SHELL = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/assets/"+cssn+"', '/assets/"+jsn+"', '/_p/"+pagesn+"'];")
sw=sw.replace("u.pathname.startsWith('/assets/img/')","u.pathname.startsWith('/assets/')||u.pathname.startsWith('/_p/')")
open(OUT+'sw.js','w',encoding='utf8').write(sw)
print('css',cssn,len(css),'js',jsn,len(js),'pages',pagesn,len(frag))
for f in sorted(glob.glob(OUT+'**/*.html',recursive=True)): print(os.path.relpath(f,OUT),os.path.getsize(f))
