// node herramientas/codigo-grupo.mjs "Centro San Martín" 2027-12-31
// Muestra el código para entregar y la línea para pegar en GRUPOS (www/js/nativo.js). El código no se guarda en el proyecto.
import { randomInt, createHash } from 'crypto';
const L = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', c = 'RATITO-' + Array.from({ length: 10 }, () => L[randomInt(L.length)]).join('');
console.log('Código:', c); console.log(JSON.stringify({ h: createHash('sha256').update(c).digest('hex'), hasta: process.argv[3], grupo: process.argv[2] }) + ',');
