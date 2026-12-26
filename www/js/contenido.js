// Todo el contenido de Ratito vive aquí. Para traducir la app, se traduce este archivo.

// Figura: lista de articulaciones por postura (ver figura.js)
const EJERCICIOS = {
  marcha_s: { t: 'Marcha sentada', d: 'Sube una rodilla y luego la otra, como si caminaras.', vista: 'silla', p: ['sentado', 'sentado_rodillaA', 'sentado', 'sentado_rodillaB'], ms: 700 },
  brazos_s: { t: 'Brazos al cielo', d: 'Sube los brazos despacio y bájalos hasta las piernas.', vista: 'silla', p: ['sentado', 'sentado_arriba'], ms: 1700 },
  pierna_s: { t: 'Estira la pierna', d: 'Estira una pierna al frente, sostén un segundo y cambia.', vista: 'silla', p: ['sentado', 'sentado_estiraA', 'sentado', 'sentado_estiraB'], ms: 1300 },
  pecho_s: { t: 'Abre el pecho', d: 'Lleva los codos hacia atrás y vuelve al frente.', vista: 'silla', p: ['sentado_frente', 'sentado_atras'], ms: 1400 },
  inclina_s: { t: 'Inclínate y vuelve', d: 'Lleva el pecho un poco hacia adelante, espalda larga, y vuelve.', vista: 'silla', p: ['sentado', 'sentado_inclina'], ms: 1700 },
  marcha_p: { t: 'Marcha en el lugar', d: 'Levanta una rodilla y luego la otra, a tu ritmo.', vista: 'libre', p: ['pie_marchaA', 'pie', 'pie_marchaB', 'pie'], ms: 550 },
  silla_p: { t: 'De la silla a estar de pie', d: 'Párate despacio y vuelve a sentarte sin dejarte caer.', vista: 'silla', p: ['sentado_frente', 'parado_lado'], ms: 1900 },
  pared_p: { t: 'Empuja la pared', d: 'Dobla los codos, acerca el pecho a la pared y empuja.', vista: 'pared', p: ['pared_lejos', 'pared_cerca'], ms: 1500 },
  puntas_p: { t: 'Ponte en puntas de pie', d: 'Apóyate en la silla, sube los talones y baja lento.', vista: 'respaldo', p: ['apoyo', 'apoyo_puntas'], ms: 1300 },
  cruz_p: { t: 'Brazos al costado y arriba', d: 'Abre los brazos, llévalos arriba y baja.', vista: 'libre', p: ['pie', 'pie_cruz', 'pie_arriba', 'pie_cruz'], ms: 1000 },
  lado_p: { t: 'Pierna al costado', d: 'Abre una pierna hacia el costado y vuelve. Luego la otra.', vista: 'libre', p: ['pie', 'pie_ladoA', 'pie', 'pie_ladoB'], ms: 1100 }
};
const RUTINAS = {
  silla: [
    ['marcha_s', 'brazos_s', 'pierna_s', 'pecho_s', 'inclina_s'],
    ['brazos_s', 'marcha_s', 'pecho_s', 'pierna_s', 'marcha_s'],
    ['pecho_s', 'pierna_s', 'marcha_s', 'inclina_s', 'brazos_s']
  ],
  pie: [
    ['marcha_p', 'cruz_p', 'silla_p', 'puntas_p', 'pared_p'],
    ['marcha_p', 'pared_p', 'lado_p', 'cruz_p', 'silla_p'],
    ['cruz_p', 'marcha_p', 'puntas_p', 'silla_p', 'lado_p']
  ]
};

// plato: [verdura, proteína, grano o tubérculo]
const COMIDAS = [
  { t: 'Lentejas con zanahoria y arroz', min: 35, plato: ['#e8792b', '#7a4a2a', '#f7ecd2'], ing: ['1 taza de lentejas', '2 zanahorias', '1 cebolla', '1 tomate', '1 taza de arroz cocido'], p: ['Dora la cebolla y el tomate picados.', 'Suma las lentejas, la zanahoria y 3 tazas de agua.', 'Cocina 30 minutos y sirve con el arroz.'], tip: 'Haz el doble y congela una porción para la semana.' },
  { t: 'Tortilla de verduras al sartén', min: 15, plato: ['#4c9a3f', '#f5c33b', '#d9a066'], ing: ['3 huevos', '1 taza de espinaca o acelga', '1/2 cebolla', '1 rebanada de pan integral'], p: ['Cocina la cebolla y la espinaca hasta que bajen.', 'Agrega los huevos batidos y tapa.', 'Dale vuelta cuando esté firme y sirve con el pan.'], tip: 'Sirve para usar la verdura que te quedó de ayer.' },
  { t: 'Ensalada de garbanzos', min: 10, plato: ['#d8432f', '#e2b45c', '#8dbb4a'], ing: ['1 lata de garbanzos', '1 tomate', '1 pepino', 'Aceite de oliva y limón'], p: ['Enjuaga bien los garbanzos.', 'Pica el tomate y el pepino.', 'Mezcla todo con limón y aceite.'], tip: 'Enjuagar la lata le quita buena parte de la sal.' },
  { t: 'Pollo al horno con calabaza', min: 45, plato: ['#f08a24', '#c98544', '#8dbb4a'], ing: ['2 piezas de pollo', '2 tazas de calabaza en cubos', 'Ajo y orégano', 'Hojas verdes'], p: ['Pon el pollo y la calabaza en una bandeja con ajo y orégano.', 'Hornea 40 minutos a fuego medio.', 'Acompaña con hojas verdes.'], tip: 'Las especias dan sabor sin necesidad de más sal.' },
  { t: 'Sopa de verduras con fideos', min: 25, plato: ['#6aa84f', '#e8792b', '#f3dc9a'], ing: ['1 papa', '1 zanahoria', '1 calabacín', '1 puñado de fideos'], p: ['Corta las verduras en cubos pequeños.', 'Hierve 15 minutos en un litro y medio de agua.', 'Suma los fideos y cocina 8 minutos más.'], tip: 'Una sopa es buena excusa para invitar a alguien.' },
  { t: 'Avena con fruta y nueces', min: 8, plato: ['#c9304f', '#8a5a33', '#efe0c0'], ing: ['1/2 taza de avena', '1 taza de leche o agua', '1 fruta de estación', 'Un puñado de nueces'], p: ['Cocina la avena con la leche 5 minutos, sin dejar de mover.', 'Corta la fruta encima.', 'Termina con las nueces.'], tip: 'La fruta madura endulza sola.' },
  { t: 'Pescado con papas y limón', min: 30, plato: ['#8dbb4a', '#f2d3c0', '#f0cf6a'], ing: ['2 filetes de pescado', '2 papas', '1 limón', 'Perejil'], p: ['Corta las papas finas y hornéalas 15 minutos.', 'Pon el pescado encima con limón.', 'Hornea 12 minutos más y agrega perejil.'], tip: 'El pescado congelado también sirve y suele costar menos.' },
  { t: 'Frijoles con arroz y aguacate', min: 20, plato: ['#7fae3b', '#4b2a22', '#f7ecd2'], ing: ['2 tazas de frijoles cocidos', '1 taza de arroz', '1/2 aguacate', 'Cebolla y cilantro'], p: ['Calienta los frijoles con cebolla.', 'Sirve sobre el arroz.', 'Termina con aguacate y cilantro.'], tip: 'Frijol y arroz juntos hacen una comida completa y barata.' },
  { t: 'Berenjenas al horno con queso', min: 35, plato: ['#5b3a6e', '#f3e3a1', '#d8432f'], ing: ['2 berenjenas', '2 tomates', '100 g de queso fresco', 'Orégano'], p: ['Corta las berenjenas a lo largo y hornea 20 minutos.', 'Cubre con tomate, queso y orégano.', 'Hornea 10 minutos más.'], tip: 'Quedan ricas también frías, al día siguiente.' },
  { t: 'Ensalada tibia de quinua', min: 25, plato: ['#d8432f', '#efe0c0', '#6aa84f'], ing: ['1 taza de quinua', '1 pimiento', '1 taza de arvejas', 'Limón'], p: ['Lava la quinua y cocínala 15 minutos.', 'Saltea el pimiento y las arvejas.', 'Mezcla todo con limón.'], tip: 'Si no consigues quinua, usa arroz integral.' },
  { t: 'Huevos con tomate y maíz', min: 15, plato: ['#d8432f', '#f5c33b', '#f0cf6a'], ing: ['3 huevos', '2 tomates', '1 taza de maíz', '1/2 cebolla'], p: ['Cocina la cebolla y el tomate 6 minutos.', 'Suma el maíz.', 'Agrega los huevos y revuelve hasta que cuajen.'], tip: 'Una cena completa en un solo sartén.' },
  { t: 'Guiso de pavo y calabacín', min: 30, plato: ['#6aa84f', '#c98544', '#f7ecd2'], ing: ['300 g de pavo o pollo', '2 calabacines', '1 cebolla', '1 taza de arroz'], p: ['Dora la carne en trozos con la cebolla.', 'Suma el calabacín y media taza de agua.', 'Tapa 15 minutos y sirve con arroz.'], tip: 'Come sin pantalla: la comida se disfruta más.' }
];

const MISIONES = [
  { t: 'Pregúntale cómo está, de verdad', m: 'Hola {n}, hoy me acordé de ti. ¿Cómo has estado?' },
  { t: 'Comparte un recuerdo', m: '{n}, me vino a la memoria una anécdota nuestra y me reí solo de pensarla. ¿Te acuerdas de aquella vez…?' },
  { t: 'Invita a tomar algo', m: '{n}, ¿tomamos un café esta semana? Tengo ganas de verte.' },
  { t: 'Pide una receta', m: 'Hola {n}, ¿me pasas la receta de eso tan rico que haces?' },
  { t: 'Da las gracias', m: '{n}, nunca te lo dije así de claro: gracias por todo lo que hiciste por mí.' },
  { t: 'Propón una caminata', m: '{n}, ¿salimos a caminar un rato mañana? Media horita, sin apuro.' },
  { t: 'Manda una canción', m: '{n}, escuché una canción que me hizo pensar en ti. ¿Cuál es la que más te gusta últimamente?' },
  { t: 'Pide un consejo', m: 'Hola {n}, necesito tu opinión sobre algo. ¿Te puedo llamar más tarde?' },
  { t: 'Saluda sin motivo', m: '¡Hola {n}! Paso a mandarte un abrazo, nada más.' },
  { t: 'Retoma una charla pendiente', m: '{n}, hace mucho que no hablamos y te extraño. ¿Cómo va todo por ahí?' }
];

const REFRANES = [
  ['Más vale tarde que', 'nunca', 'temprano', 'mañana'], ['A quien madruga, Dios lo', 'ayuda', 'despierta', 'saluda'],
  ['En casa de herrero, cuchillo de', 'palo', 'plata', 'pan'], ['Ojos que no ven, corazón que no', 'siente', 'sueña', 'miente'],
  ['Más vale pájaro en mano que cien', 'volando', 'cantando', 'soñando'], ['Dime con quién andas y te diré quién', 'eres', 'fuiste', 'paga'],
  ['Al mal tiempo, buena', 'cara', 'capa', 'sopa'], ['El que mucho abarca, poco', 'aprieta', 'duerme', 'gana'],
  ['No hay mal que por bien no', 'venga', 'tenga', 'pase'], ['Perro que ladra no', 'muerde', 'come', 'duerme'],
  ['A caballo regalado no se le mira el', 'diente', 'precio', 'paso'], ['Camarón que se duerme se lo lleva la', 'corriente', 'sirena', 'gente'],
  ['Barriga llena, corazón', 'contento', 'valiente', 'dormido'], ['Quien mal anda, mal', 'acaba', 'baila', 'cena'],
  ['De tal palo, tal', 'astilla', 'silla', 'semilla'], ['Agua que no has de beber, déjala', 'correr', 'hervir', 'crecer'],
  ['Donde comen dos, comen', 'tres', 'pocos', 'mejor'], ['Cría cuervos y te sacarán los', 'ojos', 'dientes', 'ahorros'],
  ['Zapatero, a tus', 'zapatos', 'asuntos', 'anchas'], ['La esperanza es lo último que se', 'pierde', 'cuenta', 'compra'],
  ['Más sabe el diablo por viejo que por', 'diablo', 'sabio', 'pillo'], ['A palabras necias, oídos', 'sordos', 'atentos', 'finos'],
  ['Cada oveja con su', 'pareja', 'lana', 'pastor'], ['Poco a poco se llega', 'lejos', 'cansado', 'tarde']
];

const PREGUNTAS = ['¿Qué fue lo más lindo de hoy?', '¿Quién te hizo sonreír esta semana?', '¿Qué olor te recuerda a tu infancia?', '¿Qué hiciste hoy que te costaba?', '¿Qué agradeces de tu casa?', '¿Qué canción te levanta el ánimo?', '¿Qué te gustaría aprender este año?'];

const ANIMOS = ['Muy mal', 'Mal', 'Más o menos', 'Bien', 'Muy bien'];

// Números de emergencia y de apoyo emocional. Revisar cada seis meses.
const AYUDA = {
  Argentina: ['911', '135'], Chile: ['131', '*4141'], Colombia: ['123', '106'], España: ['112', '024'],
  'Estados Unidos': ['911', '988'], México: ['911', '800 911 2000'], Perú: ['106', '113'], Uruguay: ['911', '0800 0767']
};
