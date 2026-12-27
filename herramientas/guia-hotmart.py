# Arma la guía en PDF para quien compra en Hotmart. Uso, desde la carpeta del proyecto: python3 herramientas/guia-hotmart.py
import http.server, threading, functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory='.'))
threading.Thread(target=s.serve_forever, daemon=True).start()
B = f'http://127.0.0.1:{s.server_port}/'; D = 'https://amazoncorsario-cloud.github.io/ratito/'

HTML = """
<section class=h><div class=t><h1>Tu año de Ratito</h1><p>Gracias por tu compra. Aquí está todo para instalarlo en tu teléfono o tu computadora.</p></div><div class=v>BALCON</div>
<h2>En un teléfono Android</h2>
<ol><li>En tu compra de Hotmart, descarga el archivo <b>Ratito-Android.apk</b> desde el teléfono.</li>
<li>Abre el archivo descargado y toca <b>Instalar</b>.</li>
<li>Si el teléfono pregunta, permite instalar desde esa aplicación. Lo pregunta con toda app que no viene de su tienda.</li>
<li>Busca la <b>flor</b> entre tus aplicaciones y escribe tu nombre. Ya tienes todo abierto, sin número ni cuenta.</li></ol>
<p class=n>Instala solo el archivo de tu compra. Si tu teléfono no lo permite, usa el paso para Android de la página siguiente.</p></section>

<section class=h><h1>Windows, Mac y iPhone</h1>
<h2>1. Instala</h2>
<p><b>Computadora con Windows:</b> abre este enlace en Edge o Chrome y toca el ícono de instalar, a la derecha de la barra de direcciones. Queda como un programa más, con su propio ícono.</p>
<p class=e><a href="Dratito">CORTO</a></p>
<p><b>Mac:</b> abre el enlace en Safari y elige Archivo, <b>Agregar al Dock</b>.</p>
<p><b>iPhone o iPad:</b> abre el enlace en Safari, toca <b>Compartir</b> y elige <b>Agregar a inicio</b>.</p>
<p><b>Android, sin el archivo:</b> abre el enlace en Chrome, toca los tres puntos y elige <b>Agregar a pantalla principal</b>.</p>
<h2>2. Activa tu año</h2>
<ol><li>Busca tu <b>número de compra</b> en el correo de confirmación de Hotmart. Empieza con <b>HP</b>.</li>
<li>Abre Ratito desde su ícono nuevo, escribe tu nombre y toca <b>Empezar</b>.</li>
<li>Entra en <b>Ajustes</b> y toca <b>Ratito Plus</b>.</li>
<li>Escribe tu número en <b>¿Ya pagaste o tienes un código?</b> y toca <b>Activar mi año</b>.</li></ol>
<h2>¿Es un regalo?</h2>
<p>Abre <a href="Dregalo/">CORTO/regalo</a>, escribe tu número de compra y manda el mensaje por WhatsApp. La otra persona toca el enlace y ya tiene su año activado.</p></section>

<section class=h><h1>De regalo: refranes para completar</h1>
<p>Para imprimir y jugar en la sobremesa. Uno lee el comienzo y los demás lo terminan.</p>
<ol class=r>REFRANES</ol>
<p class=s><b>Respuestas:</b> RESPUESTAS</p>
<h2>Bueno saberlo</h2>
<p>Es un solo pago por un año y no se renueva solo. Es para una persona. Tus notas y contactos quedan solo en tu dispositivo.</p>
<p>Ratito ofrece ideas generales de bienestar y no reemplaza a tu médico. Antes de empezar ejercicio, consulta si tienes una enfermedad, una operación reciente o te has caído. Si algo duele, para.</p>
<p>¿Un problema? Responde el correo de tu compra y te ayudamos.</p></section>
"""
R = [('A quien madruga,', 'Dios lo ayuda'), ('Más vale pájaro en mano', 'que cien volando'), ('Al mal tiempo,', 'buena cara'), ('Ojos que no ven,', 'corazón que no siente'),
     ('Camarón que se duerme,', 'se lo lleva la corriente'), ('En boca cerrada', 'no entran moscas'), ('No por mucho madrugar', 'amanece más temprano'), ('Perro que ladra', 'no muerde'),
     ('Dime con quién andas', 'y te diré quién eres'), ('Más sabe el diablo por viejo', 'que por diablo')]
corto = D[8:-1]
HTML = (HTML.replace('Dratito"', D + '#instalar"').replace('Dregalo/', D + 'regalo/').replace('CORTO', corto)
        .replace('REFRANES', ''.join(f'<li>{a} <i></i></li>' for a, _ in R)).replace('RESPUESTAS', '; '.join(f'{i}, {b}' for i, (_, b) in enumerate(R, 1)) + '.'))
CSS = """@page{size:A4;margin:0}body{margin:0;background:#fff;color:#12302d;font:400 19px/1.45 Atkinson}.h{width:794px;height:1122px;box-sizing:border-box;padding:46px 70px 0;break-after:page;overflow:hidden}
.t{background:#ffb938;margin:-46px -70px 0;padding:44px 70px 6px;color:#2b1b00}h1{font:700 44px/1.1 Gabarito;margin:0 0 18px}.t h1{font-size:56px;margin:0}.t p{font-size:22px;margin:10px 0 0}
.v{background:#ffb938;margin:0 -70px 26px;padding-top:12px}.v svg{height:300px;display:block;margin:auto}ol{padding-left:28px;margin:0}li{margin:0 0 12px;font-size:20px}
h2{font:700 28px/1.2 Gabarito;margin:26px 0 10px;color:#0b6f6b}p{margin:0 0 12px}.e{font-size:23px;margin:0 0 16px}.n{margin-top:18px}.r li{font-size:23px;margin-bottom:17px}.r i{display:inline-block;width:230px;border-bottom:2px solid #12302d}
a{color:#0b6f6b;font-weight:700}*{print-color-adjust:exact}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    g = b.new_page(viewport={'width': 794, 'height': 1123}); g.goto(B + 'www/index.html'); g.wait_for_selector('#nombre')
    g.evaluate("""([h,c])=>{const bal=balcon(['mover','comer','calma','gente'],10);document.documentElement.style.colorScheme='light';document.body.className='';document.body.innerHTML=h.replace('BALCON',bal);
const s=document.createElement('style');s.textContent=c;document.head.append(s);document.title='Tu año de Ratito'}""", [HTML, CSS])
    g.wait_for_timeout(1800)
    alto = g.evaluate("[...document.querySelectorAll('.h')].map(x=>[x.lastElementChild.getBoundingClientRect().bottom-x.getBoundingClientRect().top,x.clientHeight])")
    print(alto); assert all(a <= b - 30 for a, b in alto), 'no entra en la página'
    g.pdf(path='tienda/hotmart/Tu-anio-de-Ratito.pdf', width='794px', height='1123px', print_background=True)
