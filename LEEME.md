# Ratito
Una sola base de código para Android, iPhone, iPad y Mac con chip Apple (Capacitor).

- `www/` la app. Abre `www/index.html` para verla.
- `www/js/contenido.js` textos, ejercicios, comidas, refranes y teléfonos de ayuda.
- `www/js/nativo.js` aquí van las claves públicas de RevenueCat.
- `www/js/plaza.js` aquí van la dirección y la clave pública de Supabase. Sin ellas, la plaza muestra ejemplos.
- `servidor/esquema.sql` base de datos de la plaza.
- `android/`, `ios/` proyectos nativos.
- `.github/workflows/` compilación en la nube, sin necesidad de tener una Mac.
- `tienda/ficha.md` textos para App Store y Google Play.

## Antes de publicar
1. Pegar `servidor/esquema.sql` en Supabase y activar el ingreso anónimo.
2. Crear los productos en las tiendas y en RevenueCat, y completar las claves.
3. Publicar la política de privacidad y las condiciones en una página web.
4. Correr los dos flujos de GitHub y probar compra, restauración, avisos y voz en teléfonos reales.

## Qué está probado y qué no
Probado: la app completa en navegador y las reglas del servidor (`npm run prueba:servidor`).
Sin probar: compilación nativa, cobro real, avisos, voz nativa y conexión con un Supabase real. Necesitan las cuentas.

## Aprobar respuestas de la plaza
En Supabase, tabla `mensajes`: cambiar `estado` de `pendiente` a `aprobado` o `rechazado`.

## Página pública y cobro
- La raíz (`index.html`, `sw.js`, `manifest.json`, íconos) se genera con `node herramientas/armar-web.mjs`. No se edita a mano. GitHub la publica sola al subir cambios.
- El cobro web usa un enlace de PayPal (`PAGO_WEB`) y, para Argentina, uno de Mercado Pago (`PAGO_AR`), los dos en `www/js/nativo.js`. El precio en pesos está fijo: si cambia, hay que crear otro link. La activación se guarda en el teléfono y no se verifica contra PayPal ni Mercado Pago: conviene comparar los números.
