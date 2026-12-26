# Póster 720x1080, caja 1080x1080 e icono 300x300 para Microsoft Store
import threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8126),functools.partial(http.server.SimpleHTTPRequestHandler,directory='.')); threading.Thread(target=s.serve_forever,daemon=True).start()
O='tienda/imagenes/'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    for n,w,h,t in [('ms-poster-720x1080',720,1080,170),('ms-caja-1080',1080,1080,200)]:
        g=b.new_page(viewport={'width':w,'height':h}); g.goto('http://127.0.0.1:8126/www/index.html'); g.wait_for_selector('#nombre')
        g.evaluate("([w,h,t])=>{document.body.className='';document.body.innerHTML='<div id=x><h1>Ratito</h1><p>Diez minutos por día para ti</p><div id=v>'+balcon(['mover','comer','calma','gente'],10)+'</div></div>';const s=document.createElement('style');s.textContent=`body{margin:0;background:#ffb938}#x{width:${w}px;height:${h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;background:#ffb938;color:#2b1b00;text-align:center}#x h1{font:700 ${t}px/1 Gabarito;margin:0}#x p{font:700 44px/1.2 Gabarito;margin:14px 0 24px}#v svg{height:${h*0.58}px;width:auto;max-width:${w-60}px;display:block;margin:auto}`;document.head.append(s)}",[w,h,t])
        g.wait_for_timeout(1800); g.screenshot(path=O+n+'.png')
    g=b.new_page(viewport={'width':300,'height':300}); g.goto('http://127.0.0.1:8126/robots.txt')
    g.set_content('<style>*{margin:0}</style><img src="http://127.0.0.1:8126/www/icono-512.png" width=300 height=300>'); g.wait_for_timeout(500); g.screenshot(path=O+'ms-icono-300.png')
