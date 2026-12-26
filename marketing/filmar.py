import sys,os,subprocess,http.server,threading,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
modo=sys.argv[1]; qs=sys.argv[2:]
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='.')); threading.Thread(target=s.serve_forever,daemon=True).start()
O='marketing/salida/'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); g=b.new_page(viewport={'width':1080,'height':1920}); g.on('pageerror',lambda e:print('ERR',e)); g.goto(f'http://127.0.0.1:{s.server_port}/marketing/piezas.html'); g.evaluate("Promise.all(['700 40px Gabarito','400 40px Atkinson','700 40px Atkinson','400 40px Pixelify'].map(f=>document.fonts.load(f)))")
    if modo=='img':
        g.set_viewport_size({'width':1080,'height':1350})
        for c in qs or g.evaluate('Object.keys(C)'): g.evaluate('c=>carta(c)',c); g.screenshot(path=O+c+'.png')
    if modo=='ver':
        for q in qs: v,t=q.split('@'); g.evaluate('([v,t])=>cuadro(v,t)',[v,float(t)]); g.screenshot(path=f'/tmp/cap/v_{v}_{t}.jpg',type='jpeg',quality=80)
    if modo=='video':
        for v in qs:
            d=g.evaluate('v=>V[v].d',v); f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p',O+v+'.tmp.mp4'],stdin=subprocess.PIPE)
            ant=None
            for i in range(int(d*30)):
                h=g.evaluate('([v,t])=>cuadro(v,t)',[v,i/30])
                if h!=ant: ant=h; j=g.screenshot(type='jpeg',quality=92)  # si no cambió nada, repite el cuadro
                f.stdin.write(j)
            f.stdin.close(); assert f.wait()==0; os.rename(O+v+'.tmp.mp4',O+v+'.mp4'); print(v,'ok',flush=True)
