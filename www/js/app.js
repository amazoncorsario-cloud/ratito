{
  const $ = s => document.querySelector(s), vista = $('#vista');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const fecha = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const haceDias = n => { const d = new Date(); d.setDate(d.getDate() - n); return fecha(d); };
  const entre = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
  const numDia = () => Math.floor(new Date(fecha() + 'T12:00') / 864e5);
  const deHoy = (l, extra = 0) => l[(numDia() + extra) % l.length];
  const GRATIS = 14, CLAVE = 'ratito1';

  // ---------- datos: solo en este dispositivo ----------
  const vacio = () => ({ nombre: '', nivel: 'pie', letra: 0, voz: true, hora: '09:00', pais: '', inicio: fecha(), plus: false, gente: [], dias: {}, estado: 0, borr: {}, plaza: [], abz: [], oculto: [], reglas: false, lugar: '', quiere: '', opina: {}, hasta: '', tx: '', grupo: '' });
  let S = vacio();
  try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g) S = Object.assign(vacio(), g); } catch { }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch { } };
  const dia = (f = fecha()) => (S.dias[f] ??= { a: [] });
  const hechas = f => S.dias[f]?.a || [];
  const restan = () => Math.max(0, GRATIS - entre(S.inicio, fecha()));
  const pagado = () => S.plus || S.hasta >= fecha();
  const cobra = () => !Nativo.es && !!PAGO_WEB.enlace;
  const libre = () => Nativo.es && !Nativo.vende(); // primera versión de la tienda: todo gratis
  const conPlaza = () => !Nativo.es || Plaza.real; // en la tienda no se muestran respuestas de ejemplo
  const enWeb = !Nativo.es && location.hostname.endsWith('github.io');
  const BOTON_INSTALAR = `<a class="btn claro" href="#instalar">Instalar en ${/Android|iPhone|iPad/.test(navigator.userAgent) ? 'mi teléfono' : 'mi computadora'}</a>`;
  const instalada = () => Nativo.es || matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
  const abierto = k => libre() || pagado() || (S.prueba && !cobra()) || restan() > 0 || k === 'gente';

  let parar = () => { }, sel = null, comida = 0, mision = 0, tAviso;
  const avisar = t => { const a = $('#aviso'); a.textContent = t; a.className = 'ver'; clearTimeout(tAviso); tAviso = setTimeout(() => (a.className = ''), 3600); };
  const decir = t => S.voz && Nativo.hablar(t);
  function campanita() { // dos notas propias, tipo marimba
    if (!S.voz) return;
    try {
      const c = (campanita.c ??= new AudioContext()); c.resume();
      [[784, 0], [1175, .16]].forEach(([f, t]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.22, c.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + .5); o.connect(g).connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + .5); });
    } catch { }
  }
  function completar(k) {
    const d = dia(); if (!d.a.includes(k)) d.a.push(k); guardar(); campanita();
    avisar(d.a.length === 4 ? 'Tu balcón está en flor. ¡Qué lindo día!' : 'Floreció una planta en tu balcón.');
  }
  const cab = (k, t, s = '') => `<div class="cab ${k}"><a class="enlace" href="#hoy">‹ Volver</a><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</div>`;
  const val = id => esc(S.borr[id] ?? '');

  const arg = () => EN_AR && !!PAGO_AR.enlace;
  const precioWeb = () => (arg() ? PAGO_AR.precio : PAGO_WEB.precio);
  function botonesPago() {
    const pp = c => `<a class="btn ${c}" href="${esc(PAGO_WEB.enlace)}" data-a="irapagar">Pagar ${arg() ? esc(PAGO_WEB.precio) + ' ' : ''}con PayPal o tarjeta</a>`;
    const mp = c => (PAGO_AR.enlace ? `<a class="btn ${c}" href="${esc(PAGO_AR.enlace)}" target="_blank" rel="noopener" data-a="irapagar">${arg() ? 'Pagar con Mercado Pago' : `En Argentina: ${esc(PAGO_AR.precio)} con Mercado Pago`}</a>` : '');
    const ht = c => (PAGO_LATAM.enlace ? `<a class="btn ${c}" href="${esc(PAGO_LATAM.enlace)}" target="_blank" rel="noopener" data-a="irapagar">Pagar en tu moneda</a><p class="sub">Con tarjeta, efectivo o transferencia, según tu país. Pueden sumarse impuestos locales.</p>` : '');
    return arg() ? mp('') + pp('claro') : ht('') + pp(PAGO_LATAM.enlace ? 'claro' : '') + mp('claro');
  }

  let instala = null;
  function activar(tx) { const d = new Date(); d.setFullYear(d.getFullYear() + 1); S.hasta = fecha(d); if (tx) S.tx = tx; guardar(); setTimeout(() => avisar('¡Gracias! Tu año de Ratito Plus ya está activo.'), 300); }

  // ---------- pantallas ----------
  const V = {
    bienvenida: () => `<div class="ancho"><div class="fachada"><div class="saludo"><h1>Diez minutos por día, para ti</h1><p>Muévete, come rico, respira y habla con alguien. Con cada cosa, florece tu balcón.</p></div>${balcon(['mover', 'comer', 'calma', 'gente'], new Date().getHours())}</div>
<form class="panel" data-form="entrar"><label>¿Cómo te llamas?<input id="nombre" autocomplete="given-name" maxlength="30" value="${val('nombre')}" required></label>
<label>¿Cómo prefieres hacer ejercicio?<select id="nivel"><option value="pie">De pie, con apoyo</option><option value="silla">En una silla</option></select></label>
<button class="btn">Empezar</button>${instalada() ? '' : BOTON_INSTALAR}<p class="sub">${libre() ? 'Gratis' : GRATIS + ' días completos gratis'}. Sin tarjeta y sin crear cuenta. ${cobra() ? `Después, ${precioWeb()} por año si quieres seguir con todo.` : ''}</p>
${Nativo.es || enWeb ? '' : '<button type="button" class="btn claro" data-a="ejemplo">Ver la demo con datos de ejemplo</button>'}
<p class="sub">Ratito acompaña hábitos cotidianos. No diagnostica ni reemplaza a tu médico.</p></form></div>`,

    hoy() {
      const h = hechas(fecha()), hr = new Date().getHours(), r = deHoy(REFRANES), d = dia();
      const op = [1, 2, 3].map(i => r[1 + (i + numDia()) % 3]);
      const det = { mover: S.nivel === 'silla' ? '5 ejercicios en la silla' : '5 ejercicios suaves', comer: deHoy(COMIDAS).t, calma: 'Respira y anota algo lindo', gente: deHoy(MISIONES).t };
      return `<div class="ancho"><div class="fachada"><div class="saludo"><h1>${hr < 6 || hr >= 20 ? 'Buenas noches' : hr < 12 ? 'Buenos días' : 'Buenas tardes'}, ${esc(S.nombre)}</h1><p>${['Tu balcón te espera. Toca una planta para empezar.', 'Ya floreció una planta.', 'Dos plantas en flor. Vas muy bien.', 'Te falta una sola.', 'Todo en flor. Hasta mañana.'][h.length]}</p></div>${balcon(h, hr)}</div>
<div><div class="panel"><ul class="lista">${Object.keys(ACT).map(k => `<li><a class="tarea ${h.includes(k) ? 'ok' : ''}" href="#${abierto(k) ? k : 'plus'}"><span class="ico ${k}">${ICO[k]}</span><span><strong>${ACT[k].t}</strong><small>${det[k]}</small><small>${ACT[k].min} min${abierto(k) ? '' : ' · con Ratito Plus'}</small></span><span class="marca">${ICO.ok}</span></a></li>`).join('')}</ul>
<h2>¿Cómo te sientes hoy?</h2><div class="caras">${ANIMOS.map((a, i) => `<button data-a="animo" data-v="${i}" aria-pressed="${d.m === i}">${cara(i)}${a}</button>`).join('')}</div>
${d.m <= 1 ? '<div class="papel"><p>Gracias por contarlo. Un día así pesa menos si lo hablas con alguien.</p><p><a href="#gente">Escribirle a alguien de tu gente</a> o <a href="#ayuda">ver teléfonos de ayuda</a>.</p></div>' : ''}</div>
<div class="franja"><div class="panel"><h2>Completa el refrán</h2><p style="font-size:1.25rem">${r[0]}${d.r ? ` <strong>${r[1]}</strong>.` : '…'}</p>
${d.r ? `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`¿Te sabes este refrán? "${r[0]}…"\nHay uno nuevo cada día en Ratito: ${DIRECCION}`)}">Desafiar a alguien por WhatsApp</a>` : `<div class="opciones tres">${op.map(o => `<button class="btn" data-a="refran" data-v="${o}">${o}</button>`).join('')}</div>`}</div></div>
${pagado() || libre() ? '' : `<div class="panel"><p class="sub">${restan() ? `Te quedan ${restan()} días gratis.` : 'Terminaron tus días gratis. Tu gente y el refrán siguen abiertos.'} <a href="#plus">Conocer Ratito Plus</a></p></div>`}${cobra() ? `<div class="panel"><a class="btn claro" href="regalo/">${/^(12-2[6-9]|12-3|01-0[1-6])/.test(fecha().slice(5)) ? 'Regalo de Reyes: un año para mamá o papá' : 'Regalar un año a mamá o papá'}</a></div>` : ''}</div></div>`;
    },

    mover() {
      const ids = deHoy(RUTINAS[S.nivel]);
      return cab('mover', 'Moverte', 'Cinco ejercicios de 40 segundos') + `<svg class="figura" viewBox="0 0 240 224"></svg>
<div class="panel" id="ej" aria-live="off"><p>Deja espacio alrededor y usa una silla firme, sin ruedas. Si sientes dolor, mareo o falta de aire, para y busca ayuda.</p><button class="btn" data-a="rutina">Empezar</button>
<ol class="pasos">${ids.map(i => `<li>${EJERCICIOS[i].t}</li>`).join('')}</ol><button class="enlace" data-a="nivel">${S.nivel === 'silla' ? 'Prefiero hacerlo de pie' : 'Prefiero hacerlo en una silla'}</button></div>`;
    },
    comer() {
      const c = deHoy(COMIDAS, comida);
      return cab('comer', esc(c.t), `${c.min} minutos en la cocina`) + `<div class="panel">${plato(c.plato)}<p class="sub" style="text-align:center">Una guía fácil: mitad verduras o frutas, un cuarto proteína y un cuarto cereal o tubérculo.</p>
<h2>Necesitas</h2><ul class="pasos">${c.ing.map(i => `<li>${i}</li>`).join('')}</ul><h2>Cómo se hace</h2><ol class="pasos">${c.p.map(i => `<li>${i}</li>`).join('')}</ol><p class="papel">${c.tip}</p>
<button class="btn" data-a="comi">La voy a preparar</button><button class="btn claro" data-a="otra">Ver otra idea</button><p class="sub">Si tu médico te indicó una dieta o tienes alergias, sigue esa indicación.</p></div>`;
    },
    calma: () => cab('calma', 'Calma', 'Un minuto y medio de respiración lenta') + `<div class="aire"><div class="globo"></div><div><b id="fase">Cuando quieras</b></div></div>
<div class="panel"><button class="btn" data-a="respirar">Empezar a respirar</button><p class="sub">Respira cómodo, sin forzar. Si te mareas, vuelve a tu ritmo normal.</p>
<form data-form="nota" class="panel" style="padding:0"><label>${deHoy(PREGUNTAS)}<textarea id="nota" rows="3" maxlength="400" placeholder="Escribe lo que quieras">${val('nota')}</textarea></label><button class="btn claro">Guardar en mi balcón</button></form></div>`,

    gente() {
      const ord = [...S.gente].sort((a, b) => (a.u || '') < (b.u || '') ? -1 : 1);
      if (!S.gente.some(p => p.id === sel)) sel = ord[0]?.id ?? null;
      const p = S.gente.find(x => x.id === sel), m = deHoy(MISIONES, mision);
      const cuando = x => { if (!x.u) return 'Aún no le escribes desde aquí'; const n = entre(x.u, fecha()); return n < 1 ? 'Hablaron hoy' : n === 1 ? 'Hablaron ayer' : `Hace ${n} días`; };
      const EST = ['Disponible', 'Tomando un café', 'Salí a caminar', 'Con ganas de charlar', 'De siesta'];
      const url = t => `https://wa.me/${(p?.tel || '').replace(/\D/g, '')}?text=${encodeURIComponent(t)}`;
      const txt = p ? m.m.replace('{n}', p.n) : '';
      return cab('gente', 'Tu gente', 'La ventana se enciende si hablaron esta semana.') + `<div class="panel"><section class="msn"><header><span>Mi gente (${S.gente.length})</span><i></i></header>
<div class="cuerpo">${ord.map(x => `<button class="per" data-a="persona" data-v="${x.id}" aria-pressed="${x.id === sel}">${ventanita(x.u && entre(x.u, fecha()) <= 7)}<span><b>${esc(x.n)}</b><small>${cuando(x)}</small></span></button>`).join('') || '<p style="padding:1rem">Agrega a las personas con las que quieres hablar más seguido.</p>'}</div>
<div class="pie"><label for="estado">Mi estado<select id="estado">${EST.map((e, i) => `<option ${i === S.estado ? 'selected' : ''}>${e}</option>`).join('')}</select></label>
${p ? `<a class="gris" target="_blank" rel="noopener" data-a="hablo" href="${esc(url(`Mi estado de hoy: ${EST[S.estado]}. ¿Y el tuyo?`))}">Enviar mi estado a ${esc(p.n)}</a>` : ''}</div></section>
${p ? `<h2>${m.t}</h2><p class="papel">${esc(txt)}</p><a class="btn" target="_blank" rel="noopener" data-a="hablo" href="${esc(url(txt))}">Enviar a ${esc(p.n)} por WhatsApp</a>
<div class="dos"><button class="btn claro" data-a="otram">Otro mensaje</button><button class="btn claro" data-a="hable">Ya hablamos</button></div><button class="enlace" data-a="quitar">Quitar a ${esc(p.n)} de la lista</button>` : ''}
<form data-form="persona" class="papel panel" style="margin:0"><h2>Agregar a alguien</h2><label>Nombre<input id="pn" maxlength="30" value="${val('pn')}" required></label><label>WhatsApp con código de país (opcional)<input id="pt" type="tel" inputmode="tel" placeholder="Ejemplo: 54 9 11 …" value="${val('pt')}"></label><button class="btn">Agregar</button></form>
<p class="sub">Los nombres y teléfonos quedan solo en este dispositivo.</p></div>`;
    },

    plaza: () => `<div class="fachada"><div class="saludo" style="padding-bottom:1.2rem"><h1>La plaza</h1><p>${PREGUNTAS_PLAZA[Plaza.pregunta(numDia())]}</p></div></div>
<div class="panel"><form data-form="plaza" class="panel" style="padding:0"><label>Tu respuesta<textarea id="ptx" rows="3" maxlength="280" required>${val('ptx')}</textarea></label>
<label>Tu ciudad (opcional)<input id="plu" maxlength="30" value="${esc(S.borr.plu ?? S.lugar)}"></label>
${S.reglas ? '' : '<label class="fila" style="display:flex;justify-content:start"><input id="preg" type="checkbox" required style="flex:none"><span>Soy mayor de 18 y acepto <a href="#reglas">las reglas de la plaza</a></span></label>'}<button class="btn">Compartir en la plaza</button></form>
<section class="msn"><header><span>Sala: La plaza</span><i></i></header><div class="cuerpo" id="posts"><p style="padding:1rem">Abriendo la sala…</p></div></section>
${Plaza.real ? '' : '<p class="sub">Demo: estas respuestas son de ejemplo y lo que escribas queda solo en este dispositivo.</p>'}
<p class="sub">Nadie puede escribirte en privado. Nunca te pediremos dinero. Si alguien lo hace, denúncialo.</p></div>`,
    reglas: () => `<div class="panel"><a class="enlace" href="#plaza">‹ Volver</a><h1>Las reglas de la plaza</h1><ul class="pasos"><li>Trata a cada persona como a un buen vecino.</li><li>Sin insultos, odio, contenido sexual ni violencia. No hay segundas oportunidades.</li><li>Sin teléfonos, direcciones, enlaces ni datos de pago.</li><li>Sin ventas, préstamos ni inversiones.</li><li>No des consejos médicos. Cuenta tu experiencia y sugiere consultar.</li></ul><p>Cada respuesta se revisa antes de aparecer. Las denuncias se atienden en menos de 24 horas y quien rompe las reglas queda fuera.</p></div>`,

    balcon() {
      const n = new Date(), y = n.getFullYear(), m = n.getMonth(), ini = (new Date(y, m, 1).getDay() + 6) % 7, tot = new Date(y, m + 1, 0).getDate(), pre = fecha().slice(0, 8);
      const fs = Array.from({ length: tot }, (_, i) => pre + String(i + 1).padStart(2, '0')), con = fs.filter(f => hechas(f).length), flores = fs.reduce((s, f) => s + hechas(f).length, 0);
      const notas = Object.entries(S.dias).filter(([, d]) => d.n).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 12);
      const an = fs.filter(f => S.dias[f]?.m >= 0), bien = an.filter(f => S.dias[f].m >= 3).length;
      return `<div class="panel"><h1>Mi balcón</h1><div class="cifras"><p><b>${con.length}</b>días con flores</p><p><b>${flores}</b>flores este mes</p><p><b>${bien}</b>días en que te sentiste bien</p></div>
<h2>${n.toLocaleDateString('es', { month: 'long', year: 'numeric' }).replace(/^./, c => c.toUpperCase())}</h2><div class="mes">${['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map(d => `<b>${d}</b>`).join('')}${'<span></span>'.repeat(ini)}${fs.map((f, i) => `<div class="dia ${f === fecha() ? 'hoy' : ''} ${f > fecha() ? 'fut' : ''}">${i + 1}${ramo(hechas(f))}</div>`).join('')}</div>
<p class="sub">Si un día no pudiste, no se pierde nada. Las flores quedan.</p>
<h2>Cosas lindas que anotaste</h2>${notas.map(([f, d]) => `<div class="papel"><small class="sub">${new Date(f + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long' })}</small><p>${esc(d.n)}</p></div>`).join('') || '<p class="sub">Cuando escribas algo en Calma, lo vas a encontrar aquí.</p>'}</div>`;
    },

    ajustes: () => `<div class="panel"><h1>Ajustes</h1><label>Tamaño de la letra<select id="letra">${['Grande', 'Más grande', 'Enorme'].map((t, i) => `<option value="${i}" ${S.letra == i ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
<label>Ejercicios<select id="anivel"><option value="pie" ${S.nivel === 'pie' ? 'selected' : ''}>De pie, con apoyo</option><option value="silla" ${S.nivel === 'silla' ? 'selected' : ''}>En una silla</option></select></label>
<label class="fila" style="display:flex">Voz y sonidos<input id="voz" type="checkbox" ${S.voz ? 'checked' : ''}></label>
${Nativo.es ? `<label>Aviso diario<input id="hora" type="time" value="${esc(S.hora)}"></label><button class="btn claro" data-a="recordar">Activar el aviso</button>` : '<p class="sub">El aviso diario funciona en la app instalada.</p>'}
${Nativo.es ? '' : `<a class="btn" href="#prueba">Contar cómo me fue</a>${instalada() ? '' : BOTON_INSTALAR}<a class="btn claro" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Te recomiendo Ratito: diez minutos por día para moverse, comer rico y conversar. Es gratis para probar. ' + DIRECCION)}">Recomendar Ratito a alguien</a>`}<a class="btn claro" href="#ayuda">Teléfonos de ayuda</a>${libre() ? '<a class="btn claro" href="#prueba">Contar cómo me fue</a>' : '<a class="btn claro" href="#plus">Ratito Plus</a>'}<a class="btn claro" href="#privacidad">Privacidad${libre() ? '' : ', devoluciones'} y contacto</a><button class="enlace" data-a="borrar">Borrar todos mis datos</button></div>`,

    plus() {
      const p = Nativo.precios();
      if (cobra() && !pagado()) return `<div class="fachada">${balcon(['mover', 'comer', 'calma', 'gente'], 10)}</div><div class="panel"><h1>Un año de Ratito Plus</h1><ul class="pasos"><li>Una rutina suave cada día, de pie o en silla, con voz que te guía</li><li>Comidas sencillas con ingredientes del barrio</li><li>Respiración guiada y tu cuaderno</li><li>Sin publicidad y sin vender tus datos</li></ul>
<p style="font-size:1.25rem"><b>${esc(precioWeb())}</b> por todo el año. Es un solo pago y <b>no se renueva solo</b>.</p>
${botonesPago()}
<form data-form="recibo" class="papel panel" style="margin:0"><h2>¿Ya pagaste o tienes un código?</h2><label>Número de transacción de PayPal${PAGO_AR.enlace ? ', de operación de Mercado Pago' : ''}${PAGO_LATAM.enlace ? ', de Hotmart' : ''} o código de tu grupo<input id="tx" maxlength="30" autocapitalize="characters" required></label>${PAGO_AR.enlace ? '<p class="sub">En Mercado Pago, el número de operación está en el comprobante. Cópialo y vuelve a esta pantalla.</p>' : ''}<button class="btn claro">Activar mi año</button></form>
<div class="papel"><h3>¿Es un regalo para tu mamá o tu papá?</h3><p>Paga desde tu teléfono y mándale su año por WhatsApp.</p><p><a href="${DIRECCION}regalo/">Cómo regalarlo, paso a paso</a></p></div><p><a href="#grupos">Precio para centros de jubilados, mutuales y grupos</a></p>
${PAGO_WEB.correo ? `<p class="sub">Si no te gusta, escribe a <a href="mailto:${PAGO_WEB.correo}" style="overflow-wrap:anywhere">${PAGO_WEB.correo}</a> en los primeros 14 días desde el pago y te devolvemos el dinero.</p>` : ''}<p class="sub">"Tu gente" y el refrán siguen gratis aunque no pagues. <a href="#privacidad">Privacidad y condiciones</a></p><a class="enlace" href="#hoy">Volver a hoy</a></div>`;
      return `<div class="fachada">${balcon(['mover', 'comer', 'calma', 'gente'], 10)}</div><div class="panel"><h1>${pagado() ? 'Ya tienes Ratito Plus' : 'Tu ratito de cada día, menos que un café'}</h1>
<ul class="pasos"><li>Una rutina suave cada día, de pie o en silla, con voz que te guía</li><li>Comidas sencillas con ingredientes del barrio</li><li>Respiración guiada y tu cuaderno</li><li>Sin publicidad y sin vender tus datos</li></ul>
${pagado() ? `<p>Gracias por apoyar Ratito. ${S.hasta ? 'Tu año está activo hasta el ' + new Date(S.hasta + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) + '. No se renueva solo.' : 'Puedes cancelar cuando quieras desde la tienda de tu teléfono.'}</p>${S.tx ? `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Te regalé un año de Ratito: diez minutos por día para moverte, comer rico y conversar. Ábrelo desde aquí y ya queda activado: ' + DIRECCION + '?regalo=' + S.tx)}">Enviar este año como regalo</a><p class="sub">También sirve para activarlo en tu otro teléfono. Es para una sola persona.</p>` : S.hasta && !S.grupo ? '<p class="sub">¿Era un regalo? La otra persona lo activa en su teléfono con el número de tu comprobante.</p>' : ''}` : `<div class="planes opciones"><label><input type="radio" name="plan" value="anio" checked><span>Por año</span><b>${esc(p.anio || 'US$ 7,99')}</b></label><label><input type="radio" name="plan" value="mes"><span>Por mes</span><b>${esc(p.mes || 'US$ 0,99')}</b></label></div>
<button class="btn" data-a="comprar">Continuar</button><button class="enlace" data-a="restaurar">Ya pagué, recuperar mi compra</button>
<p class="sub">${Nativo.es ? 'La suscripción se renueva sola al mismo precio hasta que la canceles, desde la tienda de tu teléfono y al menos 24 horas antes de renovar.' : 'Esto es una demo: no se cobra nada. Los precios son de muestra.'} <a href="#privacidad">Privacidad y condiciones</a></p>`}
<a class="enlace" href="#hoy">Volver a hoy</a></div>`;
    },
    instalar: () => { const ios = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), and = /Android/.test(navigator.userAgent);
      const A1 = `<section class="papel"><h2>Android</h2>${instala ? '<br><button class="btn" data-a="instalar">Instalar ahora</button>' : ''}<ol class="pasos"><li>Abre esta página en <b>Chrome</b>.</li><li>Toca los <b>tres puntos</b>, arriba a la derecha.</li><li>Toca <b>Agregar a pantalla principal</b> o <b>Instalar app</b>.</li><li>Busca el ícono de la flor entre tus aplicaciones.</li></ol></section>`;
      const I1 = `<section class="papel"><h2>iPhone y iPad</h2><ol class="pasos"><li>Abre esta página en <b>Safari</b>.</li><li>Toca <b>Compartir</b>, el cuadrado con la flecha hacia arriba.</li><li>Baja y toca <b>Agregar a inicio</b>.</li><li>Toca <b>Agregar</b>. Queda el ícono de la flor en tu pantalla.</li></ol></section>`;
      const P1 = `<section class="papel"><h2>Computadora con Windows</h2><p>Está gratis en Microsoft Store.</p><br><a class="btn" target="_blank" rel="noopener" href="https://apps.microsoft.com/detail/9NT9QPJ5XZ1L">Instalar desde Microsoft Store</a></section><section class="papel"><h2>Otras computadoras</h2><p>En Chrome o Edge, busca el ícono de instalar a la derecha de la barra de direcciones. En una Mac con Safari: Archivo, Agregar al Dock.</p></section>`;
      return `<div class="panel"><a class="enlace" href="#hoy">‹ Volver</a><h1>Instala Ratito</h1><p>Instalarla es gratis y casi no ocupa espacio.</p>${(ios ? [I1, A1, P1] : and ? [A1, I1, P1] : [P1, A1, I1]).join('')}<p class="sub">Si abriste el enlace dentro de WhatsApp o Facebook, elige primero "Abrir en el navegador".</p></div>`; },

    grupos: () => `<div class="panel"><a class="enlace" href="#plus">‹ Volver</a><h1>Ratito para tu grupo</h1><p>Para centros de jubilados, mutuales, municipios, residencias, parroquias y clubes. Un código activa Ratito Plus durante un año a todas las personas del grupo.</p>
<div class="papel"><h2>Hasta 50 personas</h2><p style="font-size:1.4rem"><b>US$ 99 por año</b></p><p>Son menos de US$ 2 por persona. Pago único, sin renovación automática.</p></div>
<ul class="pasos"><li>Un código para compartir en el grupo de WhatsApp o en la cartelera.</li><li>Instructivo de instalación para imprimir.</li><li>30 días de prueba gratis para que el grupo decida.</li></ul>
<p>Escribe a <a href="mailto:${PAGO_WEB.correo}?subject=Ratito%20para%20mi%20grupo" style="overflow-wrap:anywhere">${PAGO_WEB.correo}</a> con el nombre del grupo, la ciudad y cuántas personas son.</p></div>`,

    prueba() {
      const d = Object.entries(S.dias).filter(([, x]) => x.a.length), o = S.opina;
      const op = (id, t, l) => `<label for="${id}">${t}<select id="${id}" data-op="1"><option value="">Elige una respuesta</option>${l.map(x => `<option ${o[id] === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
      return `<div class="panel"><a class="enlace" href="#ajustes">‹ Volver</a><h1>Cuéntanos cómo te fue</h1><p>Usaste Ratito ${d.length} ${d.length === 1 ? 'día' : 'días'}. Son cuatro preguntas y se envían por WhatsApp a quien te invitó.</p>
${op('facil', '¿Fue fácil de usar?', ['Muy fácil', 'Más o menos', 'Difícil'])}${op('mejor', '¿Qué parte te gustó más?', ['Moverme', 'Comer rico', 'Calma', 'Tu gente', ...(conPlaza() ? ['La plaza'] : []), 'El refrán', 'Ninguna'])}${op('pagaria', '¿Pagarías US$ 7,99 por año?', ['Sí', 'Tal vez', 'No'])}
<label>¿Qué le cambiarías?<textarea id="cambio" rows="3" maxlength="300">${val('cambio')}</textarea></label><button class="btn" data-a="informe">Preparar mi respuesta</button><div id="informe"></div><p class="sub">Se envían tus respuestas y cuántos días usaste cada parte. No se envían tus notas, tu ánimo ni tus contactos.</p></div>`;
    },
    ayuda: () => `<div class="panel"><a class="enlace" href="#hoy">‹ Volver</a><h1>No tienes que pasarlo a solas</h1><p>Si estás en peligro o piensas en hacerte daño, llama ahora a emergencias o a una línea de apoyo de tu país. También sirve llamar a alguien de confianza y pedirle que venga.</p>
${Object.entries(AYUDA).map(([k, [e, a]]) => `<div class="papel"><h3>${k}</h3><p>Emergencias: <a href="tel:${e}"><b>${e}</b></a><br>Apoyo emocional: <a href="tel:${a.replace(/ /g, '')}"><b>${a}</b></a></p></div>`).join('')}
<p>¿Otro país? <a href="https://findahelpline.com/es" target="_blank" rel="noopener">Busca tu línea en findahelpline.com</a>.</p></div>`,
    privacidad: () => `<div class="panel"><a class="enlace" href="#ajustes">‹ Volver</a><h1>Privacidad y condiciones</h1><h2>Tus datos</h2><p>Tu ánimo, tus notas y tus contactos se guardan solo en este dispositivo. Ratito no los recibe ni los vende. Si borras la app, se borran.</p>${conPlaza() ? `<p>Si respondes en la plaza, tu nombre, tu ciudad y tu texto se guardan en un servidor y los ven otras personas. Los borras desde Ajustes, con todo lo demás.</p>` : ''}<p>${libre() ? 'Esta versión es gratis: no hay compras ni publicidad.' : Nativo.es ? 'El pago lo procesa la tienda de tu teléfono. Un servicio externo, RevenueCat, confirma si la suscripción está activa y no recibe tus notas ni tus contactos.' : `El pago lo procesa PayPal${PAGO_AR.enlace ? ' o Mercado Pago' : ''}, con sus propias condiciones.`}</p><p>Al tocar un botón de WhatsApp se abre esa aplicación, con sus propias condiciones.</p><h2>Salud</h2><p>Ratito ofrece ideas generales de bienestar. No es un producto médico, no diagnostica ni trata enfermedades. Consulta a tu médico antes de empezar ejercicio si tienes una condición, una operación reciente o dudas.</p>${libre() ? '' : `<h2>Suscripción</h2><p>${Nativo.es ? 'Se cobra por mes o por año, se renueva sola y se cancela desde la tienda.' : `En la versión web es un pago único por un año, que procesa PayPal${PAGO_AR.enlace ? ' o Mercado Pago' : ''}. No se renueva solo. Ratito no ve los datos de tu tarjeta.`}</p>`}${Nativo.es ? '' : '<h2>Devoluciones</h2><p>Tienes 14 días desde el pago para pedir la devolución de todo el dinero. Escribe un correo con el número de tu comprobante.</p>'}<h2>Contacto</h2><p>Dudas, devoluciones o borrado de datos: <a href="mailto:${PAGO_WEB.correo}" style="overflow-wrap:anywhere">${PAGO_WEB.correo}</a></p></div>`
  };

  // ---------- navegación ----------
  const TABS = [['hoy', 'Hoy'], ['gente', 'Gente'], ['plaza', 'Plaza'], ['balcon', 'Balcón'], ['ajustes', 'Ajustes']];
  function ir(foco = true) {
    parar(); parar = () => { }; Nativo.callar();
    document.documentElement.dataset.letra = S.letra;
    let r = location.hash.slice(1); if (!Object.hasOwn(V, r)) r = 'hoy';
    if (!S.nombre && !['privacidad', 'ayuda', 'instalar', 'grupos'].includes(r)) r = 'bienvenida';
    else if (S.nombre && r === 'bienvenida') r = 'hoy';
    if (ACT[r] && !abierto(r)) r = 'plus';
    if ((!conPlaza() && ['plaza', 'reglas'].includes(r)) || (libre() && ['plus', 'grupos', 'instalar'].includes(r))) r = 'hoy';
    document.body.className = ['bienvenida', 'mover', 'calma'].includes(r) ? 'sinmenu' : '';
    vista.innerHTML = V[r]();
    $('#menu').innerHTML = TABS.filter(([k]) => k !== 'plaza' || conPlaza()).map(([k, t]) => `<a href="#${k}" ${k === r ? 'aria-current="page"' : ''}>${ICO[k]}${t}</a>`).join('');
    if (r === 'mover') { const f = crearFigura($('.figura')); f.mostrar(EJERCICIOS[deHoy(RUTINAS[S.nivel])[0]]); parar = f.parar; }
    if (r === 'plaza') posts();
    if (foco) { scrollTo(0, 0); vista.focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', () => ir());

  // ---------- plaza ----------
  async function posts() {
    const q = Plaza.pregunta(numDia()); let l;
    try { l = await Plaza.leer(q); } catch { if ($('#posts')) $('#posts').innerHTML = '<p style="padding:1rem">No pudimos abrir la sala. Revisa tu conexión y vuelve a entrar.</p>'; return; }
    if (!$('#posts')) return;
    const mios = S.plaza.filter(m => m.q === q && !l.some(x => x.texto === m.texto));
    $('#posts').innerHTML = mios.map(m => `<article class="post"><b>${esc(S.nombre)}${m.lugar ? ', ' + esc(m.lugar) : ''}</b><p>${esc(m.texto)}</p><small>${Plaza.real ? 'En revisión. Aparece cuando la aprobemos.' : 'Solo tú la ves en esta demo.'}</small></article>`).join('') +
      l.filter(m => !S.oculto.includes(m.autor) && !S.oculto.includes(m.id)).map(m => { const ya = S.abz.includes(m.id); return `<article class="post"><b>${esc(m.nombre)}${m.lugar ? ', ' + esc(m.lugar) : ''}</b><p>${esc(m.texto)}</p><div><button class="gris" data-a="abrazo" data-v="${esc(m.id)}" ${ya ? 'disabled' : ''}>${ya ? 'Abrazo enviado' : 'Mandar un abrazo'} (${(+m.abrazos || 0) + (ya && !Plaza.real ? 1 : 0)})</button><details><summary>Más</summary><button class="enlace" data-a="denuncia" data-v="${esc(m.id)}">Denunciar</button><button class="enlace" data-a="bloqueo" data-v="${esc(m.autor)}">No ver más a ${esc(m.nombre)}</button></details></div></article>`; }).join('') || '<p style="padding:1rem">Sé la primera persona en responder.</p>';
  }

  // ---------- rutina y respiración ----------
  function rutina() {
    parar();
    const ids = deHoy(RUTINAS[S.nivel]), f = crearFigura($('.figura')), DUR = 40;
    let i = 0, q = DUR, pausa = false, reloj;
    const pinta = () => {
      const e = EJERCICIOS[ids[i]]; f.mostrar(e); decir(`${e.t}. ${e.d}`);
      $('#ej').innerHTML = `<p class="sub">Ejercicio ${i + 1} de ${ids.length}</p><h2>${e.t}</h2><p>${e.d}</p><div class="reloj" id="q">${q}</div><div class="barra"><i id="b"></i></div><div class="dos"><button class="btn claro" data-a="pausa">Pausa</button><button class="btn" data-a="sigue">${i < ids.length - 1 ? 'Siguiente' : 'Terminar'}</button></div>`;
    };
    const sig = () => { if (++i < ids.length) { q = DUR; pinta(); } else { clearInterval(reloj); f.parar(); completar('mover'); decir('Muy bien. Terminaste.'); location.hash = 'hoy'; } };
    reloj = setInterval(() => { if (pausa) return; q--; if (q <= 0) return sig(); $('#q').textContent = q; $('#b').style.width = (1 - q / DUR) * 100 + '%'; if (q === 20) decir('Vas por la mitad.'); }, 1000);
    parar = () => { clearInterval(reloj); f.parar(); };
    rutina.sig = sig; rutina.pausa = b => { pausa = !pausa; b.textContent = pausa ? 'Seguir' : 'Pausa'; };
    pinta();
  }
  function respirar() {
    let n = 0, t; const g = $('.globo'), x = $('#fase'), CICLOS = 9;
    const dentro = () => { if (n++ >= CICLOS) { x.textContent = 'Muy bien'; g.classList.remove('dentro'); return completar('calma'); } x.textContent = 'Toma aire'; decir('Toma aire'); g.style.transitionDuration = '4s'; g.classList.add('dentro'); t = setTimeout(fuera, 4000); };
    const fuera = () => { x.textContent = 'Suelta despacio'; decir('Suelta despacio'); g.style.transitionDuration = '6s'; g.classList.remove('dentro'); t = setTimeout(dentro, 6000); };
    parar(); parar = () => clearTimeout(t); dentro();
  }

  // ---------- acciones ----------
  const hablo = () => { const p = S.gente.find(x => x.id === sel); if (p) p.u = fecha(); completar('gente'); };
  const A = {
    ejemplo() {
      S = vacio(); S.nombre = 'Marta'; S.inicio = haceDias(3);
      S.gente = [{ id: 1, n: 'Lucía', tel: '', u: haceDias(1) }, { id: 2, n: 'Tío Raúl', tel: '', u: haceDias(16) }, { id: 3, n: 'Graciela', tel: '', u: haceDias(4) }];
      const k = Object.keys(ACT);
      for (let i = 1; i < 26; i++) if (i % 6) S.dias[haceDias(i)] = { a: k.filter((_, j) => (i * 3 + j * 5) % 4 < 3), m: [3, 4, 2, 3, 3, 4][i % 6] };
      dia(haceDias(1)).n = 'Mi nieta me llamó para contarme que aprobó.'; dia(haceDias(4)).n = 'Volví a caminar hasta la plaza.'; dia().a = ['mover'];
      guardar(); location.hash = 'hoy'; ir();
    },
    animo(b) { dia().m = +b.dataset.v; guardar(); const y = scrollY; ir(false); scrollTo(0, y); },
    refran(b) { if (b.dataset.v === deHoy(REFRANES)[1]) { dia().r = 1; guardar(); campanita(); const y = scrollY; ir(false); scrollTo(0, y); } else avisar('Casi. Prueba con otra palabra.'); },
    rutina, pausa: b => rutina.pausa(b), sigue: () => rutina.sig(), respirar,
    nivel() { S.nivel = S.nivel === 'silla' ? 'pie' : 'silla'; guardar(); ir(); },
    comi() { completar('comer'); location.hash = 'hoy'; }, otra() { comida++; ir(); },
    persona(b) { sel = +b.dataset.v; const y = scrollY; ir(false); scrollTo(0, y); }, otram() { mision++; const y = scrollY; ir(false); scrollTo(0, y); },
    hablo() { setTimeout(() => { hablo(); ir(false); }, 300); }, hable() { hablo(); ir(false); },
    async abrazo(b) { const id = b.dataset.v; b.disabled = true; try { await Plaza.abrazar(id); S.abz.push(id); guardar(); campanita(); posts(); } catch { b.disabled = false; avisar('No salió. Prueba de nuevo.'); } },
    async denuncia(b) { try { await Plaza.denunciar(b.dataset.v); S.oculto.push(b.dataset.v); guardar(); posts(); avisar('Gracias. Ya no la verás y la vamos a revisar.'); } catch { avisar('No salió. Prueba de nuevo.'); } },
    async bloqueo(b) { try { await Plaza.bloquear(b.dataset.v); S.oculto.push(b.dataset.v); guardar(); posts(); avisar('Listo. No verás más a esta persona.'); } catch { avisar('No salió. Prueba de nuevo.'); } },
    informe() {
      const d = S.dias, con = Object.keys(d).filter(f => d[f].a.length), c = k => con.filter(f => d[f].a.includes(k)).length;
      const semana2 = con.filter(f => { const n = entre(S.inicio, f); return n >= 7 && n < 14; }).length, o = S.opina;
      const t = `Prueba de Ratito\nNombre: ${S.nombre}\nEmpecé: ${S.inicio}\nDías usados: ${con.length} (segunda semana: ${semana2})\nMoverme ${c('mover')}, Comer ${c('comer')}, Calma ${c('calma')}, Gente ${c('gente')}, Plaza ${S.plaza.length}\nFácil: ${o.facil || '-'}\nMe gustó más: ${o.mejor || '-'}\nPagaría US$ 7,99 al año: ${o.pagaria || '-'}\nTocó pagar: ${S.quiere || 'no'}\nCambiaría: ${$('#cambio').value.trim() || '-'}`;
      $('#informe').innerHTML = `<p class="papel" style="white-space:pre-line">${esc(t)}</p><br><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t)}">Enviar por WhatsApp</a>`;
      $('#informe').scrollIntoView({ block: 'end' });
    },
    instalar() {
      if (instala) { instala.prompt(); instala = null; return; }
      avisar(/iPhone|iPad/.test(navigator.userAgent) ? 'En Safari: toca Compartir y luego "Agregar a inicio".' : 'En Chrome: toca los tres puntos y luego "Agregar a la pantalla principal".');
    },
    quitar() { S.gente = S.gente.filter(x => x.id !== sel); guardar(); ir(false); },
    async recordar() { S.hora = $('#hora').value; guardar(); avisar(await Nativo.avisar(S.hora) ? `Te aviso todos los días a las ${S.hora}.` : 'Activa las notificaciones de Ratito en los ajustes del teléfono.'); },
    async borrar(b) { if (b.dataset.si) { try { await Plaza.borrarTodo(); } catch { return avisar('Sin conexión no podemos borrar lo que publicaste. Prueba de nuevo.'); } S = vacio(); guardar(); Nativo.avisar(''); location.hash = 'hoy'; ir(); } else { b.dataset.si = 1; b.textContent = 'Toca otra vez para borrar todo. No se puede deshacer.'; } },
    irapagar() { S.quiere = 'sí, anual'; guardar(); },
    async comprar(b) { b.disabled = true; const r = await Nativo.comprar($('[name=plan]:checked').value); b.disabled = false; fin(r.demo ? { demo: true, plan: $('[name=plan]:checked').value === 'anio' ? 'sí, anual' : 'sí, mensual' } : r); },
    async restaurar() { fin(await Nativo.restaurar()); }
  };
  const fin = r => { if (r.demo) { if (r.plan) { S.quiere = r.plan; guardar(); } S.prueba = true; guardar(); return avisar('Es una versión de prueba: no se cobra nada. Sigue usándola gratis.'); } if (r.error) return avisar(r.error); if (r.cancelado) return; if (r.ok) { S.plus = true; guardar(); ir(); } else avisar('No encontramos una suscripción activa.'); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a]?.(b); });
  document.addEventListener('submit', async e => {
    e.preventDefault(); const k = e.target.dataset.form, v = id => $('#' + id).value.trim();
    if (k === 'plaza') {
      const texto = v('ptx'), lugar = v('plu'), q = Plaza.pregunta(numDia()), mal = revisarTexto(texto) || (lugar && revisarTexto(lugar + '    '));
      if (mal) return avisar(mal);
      try { await Plaza.publicar(q, { nombre: S.nombre, lugar, texto }); } catch { return avisar('No se pudo enviar. Tu texto sigue aquí: prueba de nuevo.'); }
      S.plaza.unshift({ q, texto, lugar }); S.lugar = lugar; S.reglas = true; campanita();
      avisar(Plaza.real ? 'Gracias. La revisamos y aparece en la plaza.' : 'Así se vería tu respuesta en la plaza.');
    }
    if (k === 'entrar') { if (!v('nombre')) return; S.nombre = v('nombre'); S.nivel = v('nivel'); S.inicio = fecha(); }
    if (k === 'persona') { if (!v('pn')) return; sel = Date.now(); S.gente.push({ id: sel, n: v('pn'), tel: v('pt') }); campanita(); }
    if (k === 'nota') { if (!v('nota')) return; dia().n = v('nota'); completar('calma'); }
    if (k === 'recibo') {
      const t = v('tx').toUpperCase().replace(/[\s#]/g, ''), g = t.startsWith('RATITO-') ? await buscarGrupo(t) : null;
      if (g && g.hasta >= fecha()) { S.hasta = g.hasta; S.grupo = g.grupo; guardar(); avisar(`Listo. Entraste con ${g.grupo}.`); }
      else if (RECIBO.test(t)) activar(t);
      else return avisar(t.startsWith('RATITO-') ? 'Ese código de grupo no está activo. Pregunta en tu centro.' : 'Ese número no parece correcto. Cópialo tal como figura en tu comprobante.');
      if (location.hash === '#plus') return ir(); location.hash = 'plus'; return;
    }
    S.borr = {}; guardar(); ir(k === 'entrar');
  });
  document.addEventListener('input', e => { if (['nombre', 'nota', 'pn', 'pt', 'ptx', 'plu', 'cambio'].includes(e.target.id)) { S.borr[e.target.id] = e.target.value; guardar(); } });
  document.addEventListener('change', e => {
    const { id, value, checked } = e.target;
    if (e.target.dataset.op) { S.opina[id] = value; return guardar(); }
    if (id === 'letra') S.letra = +value; else if (id === 'anivel') S.nivel = value; else if (id === 'voz') S.voz = checked; else if (id === 'estado') S.estado = e.target.selectedIndex; else return;
    guardar(); if (id === 'letra' || id === 'estado') { const y = scrollY; ir(false); scrollTo(0, y); }
  });
  const regalo = new URLSearchParams(location.search).get('regalo') || '';
  if (cobra() && RECIBO.test(regalo)) { activar(regalo); history.replaceState(null, '', location.pathname); }
  if (cobra() && new URLSearchParams(location.search).get('pago') === 'ok') { activar(new URLSearchParams(location.search).get('tx') || ''); history.replaceState(null, '', location.pathname + '#plus'); }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); instala = e; if (location.hash === '#instalar') ir(false); });
  if (!Nativo.es && self === top) try { navigator.serviceWorker?.register('sw.js').catch(() => { }); } catch { }
  ir(false);
  Nativo.iniciar().then(p => { if (p !== null && p !== S.plus) { S.plus = p; guardar(); ir(false); } });
}
