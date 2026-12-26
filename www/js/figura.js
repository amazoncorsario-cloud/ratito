// Persona articulada que muestra cada ejercicio.
// Postura = cabeza, hombroA, hombroB, codoA, manoA, codoB, manoB, caderaA, caderaB, rodillaA, pieA, rodillaB, pieB
const POSTURAS = (() => {
  const sent = [104, 58, 98, 88, 98, 88, 104, 118, 130, 138, 104, 118, 130, 138, 94, 148, 94, 148, 142, 150, 144, 208, 142, 150, 144, 208];
  const pie = [120, 40, 102, 72, 138, 72, 96, 102, 94, 130, 144, 102, 146, 130, 110, 132, 130, 132, 109, 170, 107, 208, 131, 170, 133, 208];
  const apoyo = [96, 40, 92, 72, 92, 72, 112, 94, 142, 100, 112, 94, 142, 100, 92, 132, 92, 132, 94, 170, 92, 208, 94, 170, 92, 208];
  const con = (b, c) => b.map((v, i) => c[i] ?? v);
  const sube = (b, y, hasta = 26) => b.map((v, i) => (i % 2 && i < hasta ? v + y : v));
  return {
    sentado: sent,
    sentado_rodillaA: con(sent, { 18: 138, 19: 124, 20: 144, 21: 180 }),
    sentado_rodillaB: con(sent, { 22: 138, 23: 124, 24: 144, 25: 180 }),
    sentado_arriba: con(sent, { 6: 108, 7: 60, 8: 112, 9: 26, 10: 100, 11: 60, 12: 98, 13: 26 }),
    sentado_estiraA: con(sent, { 18: 146, 19: 148, 20: 202, 21: 146 }),
    sentado_estiraB: con(sent, { 22: 146, 23: 148, 24: 202, 25: 146 }),
    sentado_frente: con(sent, { 6: 122, 7: 98, 8: 154, 9: 94, 10: 122, 11: 98, 12: 154, 13: 94 }),
    sentado_atras: con(sent, { 0: 102, 1: 56, 6: 74, 7: 104, 8: 104, 9: 108, 10: 74, 11: 104, 12: 104, 13: 108 }),
    sentado_inclina: con(sent, { 0: 146, 1: 74, 2: 130, 3: 98, 4: 130, 5: 98, 6: 138, 7: 126, 8: 150, 9: 146, 10: 138, 11: 126, 12: 150, 13: 146 }),
    parado_lado: [136, 38, 132, 70, 132, 70, 154, 82, 186, 80, 154, 82, 186, 80, 132, 130, 132, 130, 138, 168, 142, 208, 138, 168, 142, 208],
    pie,
    pie_marchaA: con(pie, { 18: 104, 19: 138, 20: 108, 21: 176, 10: 152, 11: 92, 12: 140, 13: 70 }),
    pie_marchaB: con(pie, { 22: 136, 23: 138, 24: 132, 25: 176, 6: 88, 7: 92, 8: 100, 9: 70 }),
    pie_cruz: con(pie, { 6: 72, 7: 74, 8: 42, 9: 74, 10: 168, 11: 74, 12: 198, 13: 74 }),
    pie_arriba: con(pie, { 6: 88, 7: 46, 8: 100, 9: 18, 10: 152, 11: 46, 12: 140, 13: 18 }),
    pie_ladoA: con(pie, { 18: 90, 19: 166, 20: 70, 21: 198 }),
    pie_ladoB: con(pie, { 22: 150, 23: 166, 24: 170, 25: 198 }),
    pared_lejos: [112, 46, 106, 78, 106, 78, 138, 82, 170, 82, 138, 82, 170, 82, 88, 134, 88, 134, 78, 170, 66, 208, 78, 170, 66, 208],
    pared_cerca: [142, 56, 132, 86, 132, 86, 140, 112, 170, 88, 140, 112, 170, 88, 102, 138, 102, 138, 84, 172, 66, 208, 84, 172, 66, 208],
    apoyo,
    apoyo_puntas: con(sube(apoyo, -12, 22), { 8: 142, 9: 100, 12: 142, 13: 100, 20: 94, 21: 202, 23: 158, 24: 94, 25: 202 })
  };
})();

function crearFigura(svg) {
  let id = 0;
  const L = (a, b, c, w, col) => `<path d="M${a} L${b} L${c}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const escena = {
    silla: '<path d="M78 92V160H128M80 160V210M126 160V210" stroke="#0b6f6b" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    respaldo: '<path d="M144 104V210M144 162H188V210" stroke="#0b6f6b" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    pared: '<rect x="178" y="14" width="40" height="200" fill="#0b6f6b"/>', libre: ''
  };
  function pinta(q, vista) {
    const P = i => q[i * 2].toFixed(1) + ' ' + q[i * 2 + 1].toFixed(1);
    const piel = '#b9713f', pielF = '#9c5b30', ropa = '#d6246e', pant = '#1d3f58', pantF = '#142e42';
    const suelo = '<path d="M20 214H220" stroke="currentColor" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>';
    const pieS = i => { const x = q[i * 2], y = q[i * 2 + 1], f = vista === 'libre' ? 0 : 9; return `<ellipse cx="${x + f * .6}" cy="${y + 1}" rx="${f ? 13 : 9}" ry="6" fill="#fff" stroke="#142e42" stroke-width="2.5"/>`; };
    const mano = (i, c) => `<circle cx="${q[i * 2]}" cy="${q[i * 2 + 1]}" r="6.5" fill="${c}"/>`;
    const mx = (q[2] + q[4]) / 2, my = (q[3] + q[5]) / 2, hx = q[0], hy = q[1];
    svg.innerHTML = suelo + escena[vista] +
      L(P(2), P(5), P(6), 11, pielF) + mano(6, pielF) + L(P(8), P(11), P(12), 16, pantF) + pieS(12) +
      L(P(7), P(9), P(10), 16, pant) + pieS(10) +
      `<path d="M${P(1)} L${P(2)} L${P(8)} L${P(7)}Z" fill="${ropa}" stroke="${ropa}" stroke-width="22" stroke-linejoin="round"/>` +
      `<path d="M${mx} ${my - 6}L${hx} ${hy + 8}" stroke="${piel}" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="${hx}" cy="${hy}" r="17" fill="${piel}"/>` +
      `<path d="M${hx - 18} ${hy + 5}C${hx - 23} ${hy - 24} ${hx + 20} ${hy - 28} ${hx + 17} ${hy - 5}C${hx + 5} ${hy - 7} ${hx - 4} ${hy - 12} ${hx - 9} ${hy - 3}Z" fill="#dfe3e4"/><circle cx="${hx - 15}" cy="${hy - 13}" r="8" fill="#dfe3e4"/>` +
      `<circle cx="${hx + (vista === 'libre' ? -6 : 5)}" cy="${hy + 1}" r="2" fill="#2b1b00"/>${vista === 'libre' ? `<circle cx="${hx + 6}" cy="${hy + 1}" r="2" fill="#2b1b00"/>` : ''}<path d="M${hx + (vista === 'libre' ? -5 : 4)} ${hy + 8}q${vista === 'libre' ? 5 : 4} 4 ${vista === 'libre' ? 10 : 8} -1" stroke="#2b1b00" stroke-width="2" fill="none" stroke-linecap="round"/>` +
      L(P(1), P(3), P(4), 11, piel) + `<path d="M${P(1)}L${((q[2] + q[6]) / 2).toFixed(1)} ${((q[3] + q[7]) / 2).toFixed(1)}" stroke="${ropa}" stroke-width="16" stroke-linecap="round"/>` + mano(4, piel);
  }
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  return {
    mostrar(ej) {
      cancelAnimationFrame(id);
      const ps = ej.p.map(n => POSTURAS[n]), t0 = performance.now();
      const ms = quieto ? 2200 : ej.ms;
      const cuadro = t => {
        const f = Math.max(0, t - t0) / ms, i = Math.floor(f) % ps.length, r = f % 1;
        const e = quieto ? 0 : r < .5 ? 2 * r * r : 1 - 2 * (1 - r) * (1 - r);
        const a = ps[i], b = ps[(i + 1) % ps.length];
        pinta(a.map((v, k) => v + (b[k] - v) * e), ej.vista);
        id = requestAnimationFrame(cuadro);
      };
      pinta(ps[0], ej.vista); id = requestAnimationFrame(cuadro);
    },
    enInstante(ej, seg) { const ps = ej.p.map(n => POSTURAS[n]), f = seg * 1000 / ej.ms, i = Math.floor(f) % ps.length, r = f % 1, e = r < .5 ? 2 * r * r : 1 - 2 * (1 - r) * (1 - r), a = ps[i], b = ps[(i + 1) % ps.length]; pinta(a.map((v, k) => v + (b[k] - v) * e), ej.vista); },
    parar() { cancelAnimationFrame(id); }
  };
}
