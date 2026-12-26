// La plaza: una pregunta por día, respuestas cortas, abrazos. Sin mensajes privados.
// Con SUPABASE completo usa el servidor (servidor/esquema.sql). Vacío = demo con textos de ejemplo.
const SUPABASE = { url: '', clave: '' };
const PREGUNTAS_PLAZA = [
  '¿Qué recuerdas de tus primeros días en Internet?', '¿Qué te ayuda cuando la casa está muy callada?', '¿Qué plato te hace sentir en familia?',
  '¿Qué empezaste a hacer después de los 40?', '¿Cómo hiciste un amigo ya de grande?', '¿Qué canción pondrías ahora mismo?', '¿Qué consejo te cambió la vida?',
  '¿Qué ves desde tu ventana?', '¿Qué truco de cocina le enseñarías a todos?', '¿Qué te costaba y ahora te sale bien?'
];
const EJEMPLOS_PLAZA = [
  { id: 'e1', autor: 'a1', nombre: 'Marisa', lugar: 'Rosario', texto: 'El ruido del módem y mi mamá gritando que colgara, que esperaba una llamada.', abrazos: 24 },
  { id: 'e2', autor: 'a2', nombre: 'Joaquín', lugar: 'Puebla', texto: 'Chateaba con un señor de Chile sobre plantas. Treinta años después sigo cuidando el limonero que me recomendó.', abrazos: 41 },
  { id: 'e3', autor: 'a3', nombre: 'Elvira', lugar: 'Sevilla', texto: 'Ir al cibercafé con mi hijo. Él jugaba y yo aprendía a mandar correos.', abrazos: 17 },
  { id: 'e4', autor: 'a4', nombre: 'Nelson', lugar: 'Cali', texto: 'Dejar una foto cargando, irme a hacer café, volver y que todavía faltara la mitad.', abrazos: 33 }
];
// Primer filtro, en el teléfono. El servidor repite el control y una persona aprueba.
function revisarTexto(t) {
  if (t.length < 4) return 'Escribe un poquito más.';
  if (/(\d[\s().-]*){7,}/.test(t)) return 'Por tu seguridad, no publiques teléfonos ni números de cuenta.';
  if (/https?:|www\.|\S+@\S+|\.(com|net|org)\b/i.test(t)) return 'Por seguridad, aquí no van enlaces ni correos.';
  if (/\b(transferencia|western union|bitcoin|cripto\w*|pr[eé]stamo|inversi[oó]n|cbu|clabe|bizum)\b/i.test(t)) return 'En la plaza no se habla de pagos, préstamos ni inversiones.';
  return '';
}
const Plaza = (() => {
  const real = !!SUPABASE.url; let ses = null;
  async function sesion() {
    if (ses && ses.vence > Date.now() + 6e4) return ses.t;
    let g = null; try { g = JSON.parse(localStorage.getItem('ratito-sesion')); } catch { }
    const pide = (ruta, cuerpo) => fetch(SUPABASE.url + '/auth/v1/' + ruta, { method: 'POST', headers: { apikey: SUPABASE.clave, 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    let r = g ? await pide('token?grant_type=refresh_token', { refresh_token: g }) : null;
    if (!r?.ok) r = await pide('signup', {}); // usuario anónimo: sin correo ni teléfono
    if (!r.ok) throw Error('sesion');
    const j = await r.json(); ses = { t: j.access_token, id: j.user.id, vence: Date.now() + j.expires_in * 1000 };
    try { localStorage.setItem('ratito-sesion', JSON.stringify(j.refresh_token)); } catch { }
    return ses.t;
  }
  async function api(ruta, metodo = 'GET', cuerpo) {
    const t = await sesion();
    const r = await fetch(SUPABASE.url + '/rest/v1/' + ruta, { method: metodo, headers: { apikey: SUPABASE.clave, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: cuerpo && JSON.stringify(cuerpo) });
    if (!r.ok) throw Error(r.status); return metodo === 'GET' ? r.json() : null;
  }
  return {
    real,
    pregunta: n => (real ? n % PREGUNTAS_PLAZA.length : 0),
    async leer(p) { return real ? api(`plaza?pregunta=eq.${p}&order=creado.desc&limit=60`) : EJEMPLOS_PLAZA; },
    async publicar(p, d) { if (real) await api('mensajes', 'POST', { pregunta: p, ...d }); },
    async abrazar(id) { if (real) await api('abrazos', 'POST', { mensaje: id }); },
    async denunciar(id) { if (real) await api('denuncias', 'POST', { mensaje: id }); },
    async bloquear(quien) { if (real) await api('bloqueos', 'POST', { bloqueado: quien }); },
    async borrarTodo() { if (real) await api('rpc/borrar_mi_cuenta', 'POST', {}); try { localStorage.removeItem('ratito-sesion'); } catch { } ses = null; }
  };
})();
