# Arma las imágenes de la ficha de Google Play en tienda/imagenes. Antes: python3 pruebas/tienda.py
import threading,http.server,functools,os,shutil,base64
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8125),functools.partial(http.server.SimpleHTTPRequestHandler,directory='.')); threading.Thread(target=s.serve_forever,daemon=True).start()
O='tienda/imagenes/'; os.makedirs(O,exist_ok=True); shutil.copy('www/icono-512.png',O+'icono.png')
L=[('hoy','Diez minutos por día, para ti','#0b6f6b','#fff'),('mover','Ejercicios suaves, de pie o en silla','#ffb938','#2b1b00'),('comer','Comidas sencillas y ricas','#e4f1e0','#12302d'),
('calma','Respira con calma, sin apuro','#ffb938','#2b1b00'),('gente','Habla más seguido con tu gente','#ffe3ee','#12302d'),('balcon','Con cada cosa, florece tu balcón','#0b6f6b','#fff')]
F="@font-face{font-family:G;font-weight:700;src:url(/www/fonts/gabarito-700.woff2)}*{margin:0;box-sizing:border-box}"
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto('http://127.0.0.1:8125/robots.txt')
    for i,(k,t,f,c) in enumerate(L,1):
        d=base64.b64encode(open(f'/tmp/tienda/{k}.png','rb').read()).decode()
        g.set_content(f'<style>{F}body{{height:1920px;background:{f};overflow:hidden}}h1{{font:700 92px/1.05 G;color:{c};text-align:center;text-wrap:balance;height:330px;display:grid;place-content:center;padding:50px 70px 0}}img{{display:block;width:850px;margin:50px auto 0;border-radius:56px;border:14px solid #12302d}}</style><h1>{t}</h1><img src="data:image/png;base64,{d}">')
        g.evaluate('document.fonts.ready'); g.wait_for_timeout(200); g.screenshot(path=f'{O}captura-{i}-{k}.png')
    g=b.new_page(viewport={'width':1024,'height':500}); g.goto('http://127.0.0.1:8125/www/index.html'); g.wait_for_selector('#nombre')
    g.evaluate("()=>{document.body.className='';document.body.innerHTML='<div id=x><div><h1>Ratito</h1><p>Diez minutos por día para moverte, comer rico, respirar y conversar</p></div><div id=v>'+balcon(['mover','comer','calma','gente'],10)+'</div></div>';const s=document.createElement('style');s.textContent='body{margin:0;background:#ffb938}#x{width:1024px;height:500px;display:grid;grid-template-columns:480px 1fr;align-items:center;padding-left:60px;overflow:hidden;background:#ffb938;color:#2b1b00}#x h1{font:700 112px/1 Gabarito;margin:0}#x p{font:700 33px/1.25 Gabarito;margin:18px 0 0}#v svg{height:480px;width:auto;max-width:none;display:block;margin:auto}';document.head.append(s)}")
    g.wait_for_timeout(1800); g.screenshot(path=O+'grafico-1024x500.png')
