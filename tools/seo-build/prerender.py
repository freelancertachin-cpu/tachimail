# Fills the English text of every static data-i element and the JS-built inner pages into the HTML files,
# so crawlers that do not run JavaScript still see real content. JS re-renders over it unchanged.
import re,json,subprocess,time,os,sys
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'_work')+'/'   # intermediate files from build.py
PUB=ROOT+'stage/'
srv=subprocess.Popen(['python3','-m','http.server','8766','--directory',PUB],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
JS=r'''
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const out={};
const ctx=await b.newContext({viewport:{width:1280,height:900}});const p=await ctx.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8766/');await p.waitForTimeout(1500);
out.keys=await p.evaluate(()=>{const m={};document.querySelectorAll('[data-i]').forEach(e=>{if(!(e.dataset.i in m))m[e.dataset.i]=e.innerHTML});return m});
out.pages={};
for(const k of ['features','faq','contact','privacy','terms','about']){await p.evaluate(k=>{location.hash='#/'+k},k);await p.waitForTimeout(900);
 out.pages[k]=await p.evaluate(k=>document.getElementById('p-'+k).innerHTML,k)}
console.log(JSON.stringify(out));await b.close()})()
'''
open(ROOT+'_pre.js','w').write(JS)
env=dict(os.environ,NODE_PATH=subprocess.check_output(['npm','root','-g']).decode().strip())
r=subprocess.run(['node',ROOT+'_pre.js'],capture_output=True,text=True,env=env); srv.terminate()
assert r.returncode==0,r.stderr
data=json.loads(r.stdout.strip().splitlines()[-1])
keys,pages=data['keys'],data['pages']
SEC={'features':'features','faq':'faq','contact':'contact','privacy':'privacy','terms':'terms'}
def fill_keys(t):
    n=[0]
    def f(m):
        key=m.group(3)
        if key in keys and keys[key].strip():
            n[0]+=1; return m.group(1)+keys[key]+m.group(4)
        return m.group(0)
    pat=re.compile(r'(<([a-z0-9]+)\b[^>]*?\bdata-i="([^"]+)"[^>]*>)(</\2>)')
    sub=lambda x:pat.sub(lambda m:m.group(1)+(keys[m.group(3)] if m.group(3) in keys and keys[m.group(3)].strip() else '')+m.group(4),x)
    out=[];pos=0   # never touch <script>/<style> text
    for m in re.finditer(r'<(script|style)\b.*?</\1>',t,re.S):
        out.append(sub(t[pos:m.start()]));out.append(m.group(0));pos=m.end()
    out.append(sub(t[pos:]));return ''.join(out)
def inner_replace(t,open_re,new_inner):
    m=re.search(open_re,t); assert m,open_re
    tag=re.match(r'<([a-z0-9]+)',m.group(0)).group(1); depth=0
    for x in re.finditer(r'<(/?)'+tag+r'\b[^>]*>',t[m.start():]):
        depth+= -1 if x.group(1) else 1
        if depth==0:
            return t[:m.end()]+new_inner+t[m.start()+x.start():]
    raise Exception('unbalanced')
import glob
for f in glob.glob(PUB+'**/*.html',recursive=True):
    t=open(f,encoding='utf8').read()
    t=fill_keys(t)
    for k,sec in pages.items():
        if k in ('about',): continue
        folder={'features':'services'}.get(k,k)
        if f.endswith(folder+'/index.html'):
            t=inner_replace(t,r'<section class="page[^"]*" id="p-'+k+'"[^>]*>',sec)
    open(f,'w',encoding='utf8').write(t)
print('prerendered',len(keys),'keys')
