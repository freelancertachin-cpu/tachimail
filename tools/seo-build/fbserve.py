# Minimal emulation of the Firebase Hosting rules in firebase.json (trailingSlash + cleanUrls, redirects, 404.html)
import http.server,os,sys,json
PUB=sys.argv[1]; PORT=int(sys.argv[2])
CFG=json.load(open(os.path.join(os.path.dirname(PUB.rstrip('/')),'firebase.json')))['hosting']
RED={r['source']:r['destination'] for r in CFG['redirects']}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=PUB,**k)
    def log_message(s,*a): pass
    def send_head(s):
        p=s.path.split('?')[0]
        if p in RED: s.send_response(301); s.send_header('Location',RED[p]); s.end_headers(); return None
        if p.endswith('/index.html'): s.send_response(301); s.send_header('Location',p[:-10]); s.end_headers(); return None
        fp=os.path.join(PUB,p.lstrip('/'))
        if os.path.isdir(fp) and not p.endswith('/'): s.send_response(301); s.send_header('Location',p+'/'); s.end_headers(); return None
        if not os.path.exists(fp) or (os.path.isdir(fp) and not os.path.exists(os.path.join(fp,'index.html'))):
            body=open(os.path.join(PUB,'404.html'),'rb').read(); s.send_response(404); s.send_header('Content-Type','text/html'); s.send_header('Content-Length',str(len(body))); s.end_headers(); s.wfile.write(body); return None
        return super().send_head()
http.server.ThreadingHTTPServer(('127.0.0.1',PORT),H).serve_forever()
