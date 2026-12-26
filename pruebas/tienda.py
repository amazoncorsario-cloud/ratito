# Prueba la app como la verá quien la baje de Google Play (simula el teléfono) y saca las capturas de la ficha.
import threading,http.server,functools,os
from playwright.sync_api import sync_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='www'); http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8124),h); threading.Thread(target=s.serve_forever,daemon=True).start()
U='http://127.0.0.1:8124/index.html'; O='/tmp/tienda/'; os.makedirs(O,exist_ok=True)
CAP="window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'android',Plugins:{App:{addListener(){}},LocalNotifications:{cancel:async()=>{},requestPermissions:async()=>({display:'granted'}),schedule:async()=>{}},TextToSpeech:{speak:async()=>{},stop:async()=>{}}}}"
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); err=[]
    c=b.new_context(viewport={'width':360,'height':640},device_scale_factor=3,service_workers='block'); c.add_init_script(CAP); g=c.new_page()
    g.on('pageerror',lambda e:err.append(str(e))); g.clock.install(time='2026-12-28T10:00:00')
    g.goto(U); t=g.inner_text('body'); assert 'Gratis. Sin tarjeta' in t and 'días completos' not in t and 'demo' not in t.lower(),t
    g.fill('#nombre','Ana'); g.click('text=Empezar'); g.wait_for_selector('.tarea'); assert g.locator('#menu a').count()==4
    g.evaluate("()=>{const s=JSON.parse(localStorage.ratito1);s.inicio='2020-01-01';localStorage.ratito1=JSON.stringify(s)}"); g.reload(); g.wait_for_selector('.tarea')
    for v in ['hoy','mover','comer','calma','gente','balcon','ajustes','privacidad','prueba','ayuda','plaza','reglas','plus','grupos','instalar']:
        g.goto(U+'?'+v+'#'+v); g.clock.run_for(1500); t=g.inner_text('body').lower()
        for mala in ['demo','paypal','ratito plus','us$','suscrip','revenuecat','la plaza','días gratis','undefined','null']:
            if mala in t: print('OJO',v,repr(mala), t[max(0,t.find(mala)-60):t.find(mala)+60].replace('\n',' '))
        assert g.evaluate('document.documentElement.scrollWidth')<=360,v
    g.goto(U+'?a#ajustes'); g.click('text=Activar el aviso'); g.wait_for_timeout(200); print('aviso:',g.inner_text('#aviso'))
    # datos de muestra para las capturas
    g.evaluate("""()=>{const s=JSON.parse(localStorage.ratito1),f=n=>{const d=new Date(2026,11,28-n,12);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
      s.dias={};for(let i=1;i<27;i++)if(i%6)s.dias[f(i)]={a:['mover','comer','calma','gente'].filter((_,j)=>(i*3+j*5)%4<3),m:[3,4,2,3,3,4][i%6]};s.dias[f(0)]={a:['mover','calma']};
      s.gente=[{id:'1',n:'Rosa',tel:'',u:f(1)},{id:'2',n:'Miguel',tel:'',u:f(3)},{id:'3',n:'Carmen',tel:'',u:f(16)}];localStorage.ratito1=JSON.stringify(s)}""")
    for v in ['hoy','mover','comer','calma','gente','balcon']:
        g.goto(U+'?c'+v+'#'+v); g.wait_for_timeout(300)
        if v=='mover': g.click('text=Empezar')
        if v=='calma': g.click('text=Empezar a respirar')
        g.clock.run_for(3800); g.wait_for_timeout(600); g.screenshot(path=O+v+'.png')
    print('errores:',err)
