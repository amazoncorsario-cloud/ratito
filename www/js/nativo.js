// Puente con el teléfono: avisos, voz y suscripción.
// En el navegador (demo) todo funciona sin cobrar y sin avisos.
const CLAVES_REVENUECAT = { ios: '', android: '' }; // claves públicas de RevenueCat, se completan al crear la cuenta
// Cobro en la versión web: enlace de pago de PayPal por un año. Vacío = no se cobra.
// En PayPal, la dirección de regreso tiene que ser DIRECCION + '?pago=ok'
const DIRECCION = 'https://amazoncorsario-cloud.github.io/ratito/';
const PAGO_WEB = { enlace: 'https://www.paypal.com/ncp/payment/XK5BQMV8Q8WUE', precio: 'US$ 7,99', correo: 'sergiomazzaroni@comexarg.com.mx' };
// Cobro en pesos para Argentina: link de pago de Mercado Pago. Vacío = no se muestra.
const PAGO_AR = { enlace: 'https://mpago.la/2V6sn9e', precio: '$ 12.990' };
// Cobro en moneda local para el resto de Latinoamérica (Hotmart: tarjeta, efectivo o transferencia según el país). Vacío = no se muestra.
const PAGO_LATAM = { enlace: 'https://pay.hotmart.com/R109211821V' };
// Se muestra primero el medio de pago del país: zona horaria del teléfono, sin pedir ubicación
const EN_AR = (() => { try { return /^America\/(Argentina\/|Buenos_Aires|Cordoba|Mendoza|Jujuy|Catamarca|Rosario)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return false; } })();
// PayPal: 17 letras y números. Mercado Pago: 10 a 14 números. Hotmart: HP y números
const RECIBO = /^([0-9A-Z]{17}|\d{10,14}|HP\d{8,20})$/;
// Códigos de grupos (centros, mutuales): se guarda la huella, no el código. Crear uno: node herramientas/codigo-grupo.mjs
// Formato: { h: 'huella sha-256', hasta: 'AAAA-MM-DD', grupo: 'Nombre del centro' }
const GRUPOS = [];
async function buscarGrupo(codigo) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codigo));
  const h = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  return GRUPOS.find(g => g.h === h);
}
const Nativo = (() => {
  const cap = window.Capacitor, es = !!cap?.isNativePlatform?.(), P = cap?.Plugins || {};
  const activo = info => !!info?.entitlements?.active?.plus;
  let listo = false, ofertas = null;
  return {
    es,
    vende: () => es && !!CLAVES_REVENUECAT[cap.getPlatform()], // sin clave, la app de la tienda es gratis y no muestra compras
    async iniciar() {
      if (!es) return null;
      P.App?.addListener('backButton', () => (location.hash && location.hash !== '#hoy' ? history.back() : P.App.minimizeApp?.()));
      const apiKey = CLAVES_REVENUECAT[cap.getPlatform()];
      if (!apiKey) return null;
      try {
        await P.Purchases.configure({ apiKey }); listo = true;
        ofertas = (await P.Purchases.getOfferings())?.current || null;
        return activo((await P.Purchases.getCustomerInfo()).customerInfo);
      } catch { return null; }
    },
    precios() { return { mes: ofertas?.monthly?.product?.priceString, anio: ofertas?.annual?.product?.priceString }; },
    async comprar(plan) {
      if (!es || !CLAVES_REVENUECAT[cap.getPlatform()]) return { demo: true };
      const aPackage = plan === 'anio' ? ofertas?.annual : ofertas?.monthly;
      if (!listo || !aPackage) return { error: 'La tienda no responde. Prueba de nuevo en unos minutos.' };
      try { return { ok: activo((await P.Purchases.purchasePackage({ aPackage })).customerInfo) }; }
      catch (e) { return e?.userCancelled || e?.data?.userCancelled ? { cancelado: true } : { error: 'No se pudo completar la compra. No se te cobró nada.' }; }
    },
    async restaurar() {
      if (!es) return { demo: true };
      try { return { ok: activo((await P.Purchases.restorePurchases()).customerInfo) }; } catch { return { error: 'No se pudo consultar la tienda.' }; }
    },
    async avisar(hora) {
      if (!es) return false;
      const N = P.LocalNotifications;
      await N.cancel({ notifications: [{ id: 1 }] }).catch(() => {});
      if (!hora) return true;
      if ((await N.requestPermissions()).display !== 'granted') return false;
      const [hour, minute] = hora.split(':').map(Number);
      await N.schedule({ notifications: [{ id: 1, title: 'Tu ratito', body: 'Diez minutos para ti. Tu balcón te espera.', schedule: { on: { hour, minute }, repeats: true } }] });
      return true;
    },
    hablar(texto) {
      if (es) return P.TextToSpeech?.speak({ text: texto, lang: 'es-US', rate: 0.9 }).catch(() => {});
      try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(texto); u.lang = 'es-MX'; u.rate = .9; const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('es')); if (v) u.voice = v; speechSynthesis.speak(u); } catch { }
    },
    callar() { if (es) P.TextToSpeech?.stop().catch(() => {}); else try { speechSynthesis.cancel(); } catch { } }
  };
})();
