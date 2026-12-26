import sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='www')
class Q(http.server.ThreadingHTTPServer): pass
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=Q(('127.0.0.1',8123),h); threading.Thread(target=s.serve_forever,daemon=True).start()
U='http://127.0.0.1:8123/index.html'; O='/tmp/cap/'
import os; os.makedirs(O,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); err=[]
    c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1.5); g=c.new_page()
    g.on('pageerror',lambda e:err.append(str(e))); g.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
    g.clock.install()
    g.goto(U); g.wait_for_selector('#nombre'); g.screenshot(path=O+'0.png')
    # alta normal
    g.fill('#nombre','<b>Ana'); g.click('text=Empezar'); g.wait_for_selector('.tarea'); assert '<b>Ana' in g.inner_text('h1')
    # rutina completa
    g.click('a.tarea[href="#mover"]'); g.click('text=Empezar'); g.clock.run_for(1500); g.screenshot(path=O+'mover.png')
    g.click('text=Pausa'); q=g.inner_text('#q'); g.clock.run_for(5000); assert g.inner_text('#q')==q; g.click('text=Seguir')
    g.clock.run_for(210000); g.wait_for_selector('.tarea.ok'); print('rutina ok')
    g.goto(U+'#calma'); g.click('text=Empezar a respirar'); g.clock.run_for(95000); assert g.inner_text('#fase')=='Muy bien'
    g.fill('#nota','Algo lindo'); g.click('text=Guardar en mi balcón')
    g.goto(U+'#comer'); g.click('text=La voy a preparar'); g.wait_for_selector('.tarea'); assert g.locator('.tarea.ok').count()==3
    g.click('.caras button >> nth=0'); assert g.locator('text=ver teléfonos de ayuda').count()==1
    w=g.evaluate("REFRANES[Math.floor(new Date(new Date().toLocaleDateString('sv')+'T12:00')/864e5)%REFRANES.length][1]"); g.click(f'[data-a=refran][data-v="{w}"]'); g.wait_for_selector('text=Desafiar')
    g.goto(U+'#gente'); g.fill('#pn','Tía Rosa'); g.fill('#pt','+54 9 11 5555-1111'); g.click('button:text-is("Agregar")'); href=g.get_attribute('a.btn[data-a=hablo]','href'); assert 'wa.me/5491155551111?text=' in href; g.click('text=Ya hablamos')
    g.goto(U+'#plaza'); g.wait_for_selector('.post')
    g.fill('#ptx','Mi teléfono es 11 5555 1234'); g.check('#preg'); g.click('text=Compartir en la plaza'); assert 'teléfonos' in g.inner_text('#aviso')
    g.fill('#ptx','El módem <script>'); g.click('text=Compartir en la plaza'); g.wait_for_selector('text=Solo tú la ves'); n=g.locator('.post').count(); assert n==5
    g.click('text=Mandar un abrazo >> nth=0'); g.wait_for_selector('text=Abrazo enviado'); g.click('summary >> nth=1'); g.click('.post details[open] >> text=Denunciar'); g.wait_for_timeout(100); assert g.locator('.post').count()==4
    g.reload(); g.wait_for_selector('.post'); assert g.locator('.post').count()==4; print('plaza ok')
    # vencimiento de la prueba
    g.evaluate("()=>{const s=JSON.parse(localStorage.ratito1);s.inicio='2020-01-01';localStorage.ratito1=JSON.stringify(s)}"); g.goto(U+'?x=1#mover'); g.wait_for_selector('#tx'); assert g.get_attribute('[data-a=irapagar][href*=paypal]','href').startswith('https://www.paypal.com/ncp/payment/'); g.evaluate("document.querySelector('[data-a=irapagar]').removeAttribute('href')"); g.click('[data-a=irapagar]'); g.fill('#tx','5ab12345cd678901e'); g.click('text=Activar mi año'); g.wait_for_selector('text=Ya tienes'); g.goto(U+'?x=9#mover'); g.wait_for_selector('.figura'); g.goto(U+'?x=8#plus'); assert 'regalo%3D5AB12345CD678901E' in g.get_attribute('a.btn[href*="wa.me"]','href')
    k=b.new_context(); o=k.new_page(); o.goto(U+'?regalo=5AB12345CD678901E'); o.fill('#nombre','Mamá'); o.click('button:text-is("Empezar")'); o.goto(U+'?y#plus'); o.wait_for_selector('text=Ya tienes'); assert 'regalo' not in o.url; k.close()
    k=b.new_context(); o=k.new_page(); o.goto(U); o.fill('#nombre','Eva'); o.click('button:text-is("Empezar")'); o.goto(U+'#plus'); o.fill('#tx','ratito-abc'); o.click('text=Activar mi año'); o.wait_for_function("document.querySelector('#aviso').textContent.includes('no está activo')")
    o.evaluate("async()=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('RATITO-ABC'));GRUPOS.push({h:[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),hasta:'2099-01-01',grupo:'Centro Sol'})}"); o.click('text=Activar mi año'); o.wait_for_selector('text=Ya tienes'); k.close(); print('muro, pago, regalo y grupo ok')
    g.goto(U+'#prueba'); g.select_option('#pagaria','Sí'); g.fill('#cambio','Nada'); g.click('text=Preparar mi respuesta'); i=g.inner_text('#informe'); print(i); assert 'Pagaría US$ 7,99 al año: Sí' in i and 'sí, anual' in i and 'Algo lindo' not in i
    g.goto(U+'?x=2#ajustes'); g.click('text=Borrar todos'); g.click('text=Toca otra vez'); g.wait_for_selector('#nombre'); print('borrar ok')
    # capturas con ejemplo
    g.click('[data-a=ejemplo]'); g.wait_for_selector('.tarea'); g.clock.run_for(1500)
    for v in ['instalar','grupos','hoy','gente','plaza','balcon','comer','calma','plus','ajustes','ayuda','prueba','privacidad']:
        g.goto(U+'#'+v); g.clock.run_for(4500); g.wait_for_timeout(1000); g.screenshot(path=O+v+'.png',full_page=True)
        for W in (320,390):
            g.set_viewport_size({'width':W,'height':844}); x=g.evaluate('document.documentElement.scrollWidth'); assert x<=W,(v,W,x)
    g.evaluate("()=>{const s=JSON.parse(localStorage.ratito1);s.letra=2;localStorage.ratito1=JSON.stringify(s)}"); g.goto(U+'?x=3#hoy'); g.set_viewport_size({'width':360,'height':760}); g.clock.run_for(1500); g.screenshot(path=O+'enorme.png'); print('ancho enorme',g.evaluate('document.documentElement.scrollWidth'))
    st=c.storage_state(); d=b.new_context(viewport={'width':1280,'height':800},storage_state=st,color_scheme='dark').new_page(); d.goto(U+'#hoy'); d.evaluate("()=>{const s=JSON.parse(localStorage.ratito1);s.letra=0;localStorage.ratito1=JSON.stringify(s)}"); d.reload(); d.wait_for_timeout(1300); d.screenshot(path=O+'mac.png')
    # sin conexión
    k=b.new_context(); o=k.new_page(); o.goto(U); o.evaluate('navigator.serviceWorker.ready'); o.wait_for_timeout(800); k.set_offline(True); o.reload(); o.wait_for_selector('#nombre'); print('sin conexión ok'); k.close()
    # todos los ejercicios
    g.set_viewport_size({'width':1240,'height':520}); g.goto('about:blank'); g.goto(U+'?x=4#hoy')
    g.evaluate("()=>{document.body.innerHTML='<div style=\"display:grid;grid-template-columns:repeat(8,1fr);gap:4px;background:#ffb938;color:#2b1b00\">'+Object.values(EJERCICIOS).flatMap(e=>[...new Set(e.p)].map(()=>'<svg viewBox=\"0 0 240 224\"></svg>')).join('')+'</div>';let i=0;const q=document.querySelectorAll('svg');Object.values(EJERCICIOS).forEach(e=>[...new Set(e.p)].forEach(p=>{const f=crearFigura(q[i++]);f.mostrar({...e,p:[p,p]});f.parar()}))}"); g.screenshot(path=O+'figuras.png',full_page=True)
    print('errores:',[e for e in err if '404' not in e])
