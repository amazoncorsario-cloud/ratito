// Ilustraciones propias en SVG
const ACT = {
  mover: { t: 'Moverte', c: '#c8391f', min: 4 }, comer: { t: 'Comer rico', c: '#3f7d2c', min: 1 },
  calma: { t: 'Calma', c: '#4a56b5', min: 3 }, gente: { t: 'Tu gente', c: '#c91b62', min: 2 }
};
const trazo = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  mover: trazo('<circle cx="13" cy="4" r="2"/><path d="M12 8l-3 5 4 3 1 5M9 13l-2 7M12 8l4 3 3-1M12 8L8 9l-2 3"/>'),
  comer: trazo('<path d="M6 3v7a2 2 0 004 0V3M8 12v9M17 3c-3 2-3 8 0 10v8"/>'),
  calma: trazo('<path d="M3 9c3 0 3-3 6-3s3 3 6 3 3-3 6-3M3 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/>'),
  gente: trazo('<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'),
  hoy: trazo('<path d="M5 21V10a7 7 0 0114 0v11M3 21h18M5 15h14M12 15v6"/>'),
  plaza: trazo('<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-8 12-8 12 0M15 14c4-1 7 2 7 6"/>'),
  balcon: trazo('<path d="M4 5h16v15H4zM4 10h16M9 3v4M15 3v4"/>'),
  ajustes: trazo('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
  ok: trazo('<path d="M5 12l5 5 9-10"/>')
};
const cara = n => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="${['#7d8fd1', '#8fb4d9', '#e9d27a', '#ffcf4d', '#ffb21f'][n]}"/><circle cx="16" cy="20" r="3" fill="#2b1b00"/><circle cx="32" cy="20" r="3" fill="#2b1b00"/><path d="M14 ${[36, 34, 32, 30, 28][n]}Q24 ${[25, 29, 32, 37, 43][n]} 34 ${[36, 34, 32, 30, 28][n]}" stroke="#2b1b00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

const PLANTAS = {
  mover: () => [[-15, -34], [0, -48], [16, -36], [-6, -24], [9, -22]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle r="5" cx="${(5.5 * Math.cos(a / 57.3)).toFixed(1)}" cy="${(5.5 * Math.sin(a / 57.3)).toFixed(1)}" fill="#e2401f"/>`).join('')}<circle r="3" fill="#ffd45c"/></g>`).join(''),
  comer: () => [[-14, -20], [0, -46], [15, -27], [-9, -37], [5, -18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="#ffd22e"/><circle cx="${x - 2}" cy="${y - 2}" r="2.2" fill="#fff3b0"/>`).join(''),
  calma: () => [-16, -8, 0, 8, 16].map((x, i) => { const h = [44, 54, 62, 52, 42][i]; return `<path d="M${x / 2} 0L${x} ${-h + 14}" stroke="#3f7d2c" stroke-width="2.5"/>` + [0, 7, 14, 21].map(k => `<ellipse cx="${x}" cy="${-h + k}" rx="4.6" ry="4.6" fill="${k % 14 ? '#6a75dd' : '#4a56b5'}"/>`).join(''); }).join(''),
  gente: () => [[-18, -26], [-6, -44], [9, -50], [19, -31], [2, -27], [-13, -12]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 120, 240].map(a => `<path d="M0 0C-7 -5 -5 -12 0 -13C5 -12 7 -5 0 0Z" fill="#d91c6b" transform="rotate(${a})"/>`).join('')}<circle r="2" fill="#fff"/></g>`).join('')
};
function maceta(k, x, y, hecho) {
  const hojas = '<path d="M0 0C-3 -14 -16 -14 -20 -24C-8 -25 -2 -16 0 -6C3 -20 12 -24 20 -28C18 -13 8 -9 0 0ZM0 0V-34C-7 -30 -7 -20 0 -14C7 -22 6 -32 0 -34Z" fill="#3f8f3a"/>';
  return `<a href="#${k}" class="${hecho ? 'hecho' : ''}" aria-label="${ACT[k].t}${hecho ? ', hecho' : ''}"><g transform="translate(${x} ${y})"><rect x="-30" y="-70" width="60" height="122" fill="transparent"/><g class="brote" transform="scale(1.05)">${hojas}</g><g class="flores">${PLANTAS[k]()}</g><path d="M-21 -2H21L16 28H-16Z" fill="#a4471f"/><rect x="-24" y="-6" width="48" height="10" rx="3" fill="#c15a2b"/></g></a>`;
}
function balcon(hechas, hora) {
  const noche = hora < 6 || hora >= 20, tarde = hora >= 17 && !noche;
  const cielo = noche ? '#17305c' : tarde ? '#ff9a76' : '#7fd3e6', c1 = noche ? '#1d4a55' : tarde ? '#a55a6b' : '#57a86b', c2 = noche ? '#143a42' : tarde ? '#7a3f5c' : '#2f8456';
  const astro = noche ? '<circle cx="232" cy="92" r="20" fill="#fdf3c7"/><circle cx="223" cy="87" r="18" fill="#17305c"/>' + [[110, 84], [146, 62], [186, 98], [264, 124], [98, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')
    : `<circle cx="${tarde ? 128 : 232}" cy="${tarde ? 150 : 92}" r="26" fill="#fff0b3"/>` + (tarde ? '' : '<path d="M96 122h52a11 11 0 00-6-20 17 17 0 00-32-3 13 13 0 00-14 23Z" fill="#fff"/>');
  const luz = noche ? '#ffd45c' : '#0b6f6b';
  const casa = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 4} ${y}h${w + 8}l-6 -9h${-w + 4}Z" fill="#a4471f"/><rect x="${x + w / 2 - 5}" y="${y + 10}" width="10" height="14" rx="5" fill="${luz}"/>`;
  const postigo = x => `<rect x="${x}" y="78" width="40" height="190" rx="4" fill="#0b6f6b"/>` + Array.from({ length: 11 }, (_, i) => `<rect x="${x + 6}" y="${88 + i * 16}" width="28" height="7" rx="2" fill="#2a9c94"/>`).join('');
  return `<svg viewBox="0 0 360 336" role="group" aria-label="Tu balcón: ${hechas.length} de 4 plantas en flor">
<defs><clipPath id="arco"><path d="M64 300V130A116 96 0 01296 130V300Z"/></clipPath></defs>
<path d="M54 300V130A126 106 0 01306 130V300Z" fill="#fff"/>
<g clip-path="url(#arco)"><rect x="60" y="20" width="240" height="290" fill="${cielo}"/>${astro}<path d="M50 200Q110 140 180 186T310 164V310H50Z" fill="${c1}"/>
${casa(92, 194, 30, 60, '#f7f1e3')}${casa(126, 184, 34, 70, '#ef7d6a')}${casa(200, 190, 32, 64, '#f7f1e3')}${casa(236, 200, 30, 60, '#ffd45c')}<path d="M50 236Q150 206 310 238V310H50Z" fill="${c2}"/></g>
${postigo(8)}${postigo(312)}
<g stroke="#123" stroke-width="3.5" stroke-linecap="round"><path d="M46 238H314"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${50 + i * 20} 238V292"/>`).join('')}</g>
<rect x="30" y="290" width="300" height="34" rx="5" fill="#fff"/><rect x="42" y="324" width="276" height="12" fill="#e5e0d3"/>
${Object.keys(ACT).map((k, i) => maceta(k, 78 + i * 68, 264, hechas.includes(k))).join('')}
<g font-family="Gabarito,sans-serif" font-size="15.5" font-weight="700" fill="#12302d" text-anchor="middle" aria-hidden="true">${['Mover', 'Comer', 'Calma', 'Gente'].map((t, i) => `<text x="${78 + i * 68}" y="313">${t}</text>`).join('')}</g></svg>`;
}
const plato = ([v, p, g]) => `<svg class="plato" viewBox="0 0 220 220" role="img" aria-label="Plato: mitad verduras, un cuarto proteína, un cuarto cereal o tubérculo"><circle cx="110" cy="110" r="106" fill="#0b6f6b"/><circle cx="110" cy="110" r="96" fill="#fff"/><circle cx="110" cy="110" r="78" fill="#eef3f1"/>
<path d="M106 38A72 72 0 00106 182Z" fill="${v}"/><path d="M114 38A72 72 0 01182 106H114Z" fill="${p}"/><path d="M114 114H182A72 72 0 01114 182Z" fill="${g}" stroke="#d8c79a"/>
${[[70, 84], [58, 116], [84, 112], [74, 146], [92, 68], [94, 160]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" transform="rotate(${i * 47} ${x} ${y})" fill="#fff" opacity=".28"/>`).join('')}${[[134, 66], [154, 88], [130, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#000" opacity=".14"/>`).join('')}${[[130, 130], [152, 128], [134, 152], [158, 142], [124, 168]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" transform="rotate(${i * 60} ${x} ${y})" fill="#7a5a1e" opacity=".3"/>`).join('')}</svg>`;
const ventanita = luz => `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" fill="#a4471f"/><rect x="6" y="6" width="28" height="28" fill="${luz ? '#ffd22e' : '#3b4a52'}"/><path d="M20 6V34M6 20H34" stroke="#fff" stroke-width="3"/>${luz ? '<circle cx="13" cy="28" r="4" fill="#7a4a10"/><path d="M7 34a6 6 0 0112 0Z" fill="#7a4a10"/>' : ''}</svg>`;
const ramo = h => `<svg viewBox="0 0 40 26" aria-hidden="true">${Object.keys(ACT).map((k, i) => h.includes(k) ? `<circle cx="${[9, 17, 25, 32][i]}" cy="${[11, 6, 7, 12][i]}" r="5.5" fill="${ACT[k].c}"/>` : '').join('')}${h.length ? '<path d="M13 18H28L26 26H15Z" fill="#a4471f"/>' : ''}</svg>`;
