// Services catalog for Nodo Travesías — community mesh portal
// Se dejan únicamente los servicios indicados para la página principal.

const SERVICES = [
  {
    id: 'alertas',
    name: 'Alertas',
    tagline: 'Reporta emergencias y avisos',
    desc: 'Canal comunitario para reportar emergencias, avisos urgentes, novedades del clima, vías cerradas y situaciones que deben conocer los vecinos.',
    glyph: 'bell',
    category: 'Seguridad',
    size: '60 KB',
    offline: true,
    activity: 2,
    live: true,
    highlights: [
      { label: 'Derrumbe en km 14 — vía al pueblo', when: 'Hace 40 min', by: '⚠ Activa' },
      { label: 'Lluvias fuertes esta tarde', when: 'Pronóstico', by: 'Radio comunitaria' },
      { label: 'Quema controlada autorizada', when: 'Vereda Las Palmas', by: 'Bomberos' },
    ],
  },
  {
    id: 'rapicampo',
    name: 'Rapicampo',
    tagline: 'Compra y vende productos',
    desc: 'Espacio local para publicar, comprar y vender productos del campo, alimentos, insumos y artículos disponibles dentro de la comunidad.',
    glyph: 'commerce',
    category: 'Economía',
    size: '260 KB',
    offline: false,
    activity: 14,
    highlights: [
      { label: 'Café pergamino — 1 arroba', when: '$180.000', by: 'Finca El Porvenir' },
      { label: 'Panela cuadrada', when: '$3.500 / unidad', by: 'Trapiche La Loma' },
      { label: 'Huevos campesinos', when: 'Cubeta disponible', by: 'Familia Ortiz' },
    ],
  },
  {
    id: 'trueques',
    name: 'Trueques',
    tagline: 'Intercambia bienes con vecinos',
    desc: 'Módulo para intercambiar productos, herramientas, alimentos o servicios sin necesidad de usar dinero.',
    glyph: 'swap',
    category: 'Economía solidaria',
    size: '180 KB',
    offline: true,
    activity: 18,
    highlights: [
      { label: 'Cambio miel por yuca', when: '2 botellas', by: 'Apiario La Colmena' },
      { label: 'Cambio gallinas por maíz', when: '3 aves', by: 'Finca San Antonio' },
      { label: 'Cambio clases de guitarra', when: 'Por hortalizas', by: 'Profe Mateo' },
    ],
  },
  {
    id: 'caseta-comunal',
    name: 'Caseta Comunal',
    tagline: 'Avisos y eventos del pueblo',
    desc: 'Cartelera comunitaria para publicar reuniones, eventos, noticias del pueblo, acuerdos, invitaciones y mensajes de interés general.',
    glyph: 'house',
    category: 'Organización',
    size: '220 KB',
    offline: true,
    activity: 7,
    highlights: [
      { label: 'Asamblea de la Junta de Acción Comunal', when: 'Dom 28 · 2:00 p.m.', by: 'Caseta comunal' },
      { label: 'Minga para arreglo del camino', when: 'Sáb 27 · 6:00 a.m.', by: 'Comunidad' },
      { label: 'Horarios del colectivo', when: 'Hace 3 días', by: 'Junta' },
    ],
  },
  {
    id: 'turismo',
    name: 'Turismo',
    tagline: 'Lugares y guías de la región',
    desc: 'Guía comunitaria con lugares de interés, rutas, senderos, recomendaciones, contactos locales y relatos del territorio.',
    glyph: 'mountain',
    category: 'Territorio',
    size: '340 KB',
    offline: true,
    activity: 11,
    highlights: [
      { label: 'Ruta al mirador de la vereda', when: '1 hora', by: 'Guía comunitaria' },
      { label: 'Cascada El Encanto', when: 'Disponible', by: 'Familia anfitriona' },
      { label: 'Recomendaciones para visitantes', when: 'Actualizado', by: 'Nodo Travesías' },
    ],
  },
  {
    id: 'musica',
    name: 'Música',
    tagline: 'Canciones de la comunidad',
    desc: 'Archivo sonoro comunitario con canciones, coplas, audios, relatos musicales y memorias culturales del territorio.',
    glyph: 'music',
    category: 'Cultura',
    size: '520 MB',
    offline: true,
    activity: 9,
    highlights: [
      { label: 'Coplas de la vereda', when: 'Audio', by: 'Grupo juvenil' },
      { label: 'Canciones para la minga', when: 'Lista comunitaria', by: 'Nodo Travesías' },
      { label: 'Relatos musicales de abuelos', when: 'Archivo local', by: 'Memoria viva' },
    ],
  },
  {
    id: 'saberes',
    name: 'Saberes',
    tagline: 'Conocimiento comunitario',
    desc: 'Biblioteca de saberes locales: recetas, historias, plantas, prácticas campesinas, memoria oral y aprendizajes compartidos.',
    glyph: 'book',
    category: 'Conocimiento',
    size: '410 KB',
    offline: true,
    activity: 21,
    highlights: [
      { label: 'Receta de abono orgánico', when: 'Paso a paso', by: 'Don Gilberto' },
      { label: 'Plantas medicinales del patio', when: 'Guía ilustrada', by: 'Doña Evelia' },
      { label: 'Historias del camino viejo', when: 'Audio', by: 'Mayores de la comunidad' },
    ],
  },
];

// Ticker items (live alerts, simulated)
const TICKER = [
  '⚠ Derrumbe km 14 — paso cerrado',
  '◉ 43 vecinos conectados al nodo',
  '☁ Lluvias fuertes 3:00 p.m.',
  '♬ Nuevo audio comunitario en Música',
  '◎ Última sincronización: hace 12 min',
  '♺ Trueques activos esta semana',
];

window.SERVICES = SERVICES;
window.TICKER = TICKER;
