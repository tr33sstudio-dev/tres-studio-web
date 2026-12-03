// Catálogo del portafolio. Para agregar un proyecto: sus imágenes en public/proyectos/ y una entrada aquí.
// La portada usa «portada»; la página del caso muestra «galeria» (y «bloques» si el caso tiene más historia).

export type Categoria = 'experiencias' | '3d' | 'branding' | 'logos' | 'ux' | 'motion';

export const CATEGORIAS: { id: Categoria; nombre: string; corto: string }[] = [
  { id: 'experiencias', nombre: 'Experiencias interactivas', corto: 'Experiencias' },
  { id: '3d', nombre: 'Modelado 3D', corto: '3D' },
  { id: 'branding', nombre: 'Branding', corto: 'Branding' },
  { id: 'logos', nombre: 'Logos', corto: 'Logos' },
  { id: 'ux', nombre: 'Diseño UX/UI', corto: 'UX/UI' },
  { id: 'motion', nombre: 'Motion y redes', corto: 'Motion' },
];

export interface Imagen { src: string; alt: string; ancho?: 'completo' | 'mitad' | 'celular' }
export interface Bloque { titulo: string; texto: string; imagenes?: Imagen[] }

export interface Proyecto {
  id: string;
  titulo: string;
  categorias: Categoria[];
  /** Una línea para la tarjeta. */
  bajada: string;
  /** Párrafo de presentación en la página del caso. */
  resumen: string;
  portada: string;
  /** Video corto en bucle (sin sonido) que reemplaza la portada en la tarjeta y en el caso. */
  adelanto?: string;
  servicios: string[];
  herramientas?: string[];
  galeria: Imagen[];
  bloques?: Bloque[];
  enlaces?: { texto: string; url: string }[];
  /** Logo suelto para el muro de logos. */
  logo?: string;
  destacado?: boolean;
  /** Fondo de la tarjeta mientras carga la imagen (color dominante). */
  color?: string;
}

const P = 'proyectos/';
const A = P + 'academia/';

export const PROYECTOS: Proyecto[] = [
  {
    id: 'academia-punto-de-venta',
    titulo: 'Academia del Punto de Venta',
    categorias: ['experiencias', '3d', 'ux'],
    bajada: 'Una tienda en 3D para formar mercaderistas desde el celular.',
    resumen: 'Un mercaderista aprende casi todo en la tienda: mirando a otro, preguntando, equivocándose frente al cliente. Diseñamos una academia que lleva ese aprendizaje a un supermercado en 3D que se abre en el navegador, sin instalar nada. Nueve actividades enseñan los conceptos del trade marketing haciéndolos: tocar, arrastrar, calcular y negociar, con una voz que acompaña cada paso.',
    portada: A + 'c-pasillo.jpg',
    adelanto: A + 'adelanto.mp4',
    servicios: ['Concepto y guion pedagógico', 'Diseño UX/UI', 'Modelado 3D', 'Desarrollo web 3D', 'Narración con IA'],
    herramientas: ['Blender', 'Babylon.js', 'TypeScript', 'Mixamo', 'Figma'],
    destacado: true,
    color: '#1B1C22',
    enlaces: [
      { texto: 'Probar la experiencia', url: 'https://tr33sstudio-dev.github.io/academia-punto-de-venta/' },
      { texto: 'Ver el video', url: A + 'video.mp4' },
    ],
    galeria: [],
    bloques: [
      {
        titulo: 'Una tienda que se siente real',
        texto: 'Modelamos un supermercado completo: góndolas, neveras, frescos, panadería, licores y cajas, con miles de productos y precios. Corre en tiempo real en el navegador, con luz física y sombras, y se recorre con el dedo o con el mouse.',
        imagenes: [
          { src: A + 'c-tienda.jpg', alt: 'Entrada de la tienda 3D con la huerta y las góndolas', ancho: 'completo' },
          { src: A + 'huerta-cliente.jpg', alt: 'Clientes recorriendo la huerta', ancho: 'mitad' },
          { src: A + 'tienda-aerea.jpg', alt: 'Vista aérea del layout de la tienda', ancho: 'mitad' },
        ],
      },
      {
        titulo: 'Nueve actividades, de la góndola a la negociación',
        texto: 'Partes de la góndola, planograma y etiquetas, errores de exhibición, matemáticas del punto de venta, cacería de agotados, distribución de la tienda y una negociación contra el reloj. Cada una se puede repetir, da pistas cuando hacen falta y al final entrega un certificado con los resultados.',
        imagenes: [
          { src: A + 'vocab-cara.jpg', alt: 'Actividad partes de la góndola', ancho: 'mitad' },
          { src: A + 'planograma.jpg', alt: 'Actividad de planograma', ancho: 'mitad' },
          { src: A + 'mate-pum.jpg', alt: 'Actividad de matemáticas: precio por unidad de medida', ancho: 'mitad' },
          { src: A + 'agotados.jpg', alt: 'Cacería de agotados en la nevera de carnes', ancho: 'mitad' },
          { src: A + 'dist-ok.jpg', alt: 'Distribución de la tienda vista desde arriba', ancho: 'completo' },
        ],
      },
      {
        titulo: 'Personajes que respiran, gesticulan y hablan',
        texto: 'Clientes, cajera y administrador con modelos y animaciones de Mixamo ajustados en Blender. Don Carlos, el administrador, mueve las manos y la boca al ritmo de su voz: hay que convencerlo antes de que se le acabe el tiempo.',
        imagenes: [
          { src: A + 'c-doncarlos-cara.jpg', alt: 'Don Carlos, el administrador de la tienda', ancho: 'mitad' },
          { src: A + 'nego-opciones.jpg', alt: 'Negociación con tiempo con don Carlos', ancho: 'mitad' },
        ],
      },
      {
        titulo: 'Hecha primero para el celular',
        texto: 'La mayoría de los mercaderistas se capacita desde el teléfono, entre visita y visita. El panel se acomoda abajo, los botones son grandes y la tienda se adapta sola a la potencia de cada equipo. Para baja visión hay un modo de alto contraste según WCAG 2.2, y todo está narrado.',
        imagenes: [
          { src: A + 'm-mate1.jpg', alt: 'Matemáticas en el celular', ancho: 'celular' },
          { src: A + 'm-pum.jpg', alt: 'Precio por unidad en el celular', ancho: 'celular' },
          { src: A + 'm-nego2.jpg', alt: 'Negociación en el celular', ancho: 'celular' },
          { src: A + 'm-nego3.jpg', alt: 'Espacio conseguido en el celular', ancho: 'celular' },
        ],
      },
      {
        titulo: 'Al final, un certificado',
        texto: 'Quien termina la ruta recibe un certificado con el puntaje de cada actividad, listo para imprimir o guardar en PDF.',
        imagenes: [{ src: A + 'certificado.jpg', alt: 'Certificado final con resultados', ancho: 'completo' }],
      },
    ],
  },
  // ---------- Branding y logos ----------
  ...([
    ['phi-project', 'Phi Project', 'phi', '#3E3FCF', 'Identidad visual con un monograma que une la letra phi y la palabra project.'],
    ['nowaste-kitchen', 'NoWaste Kitchen', 'nowaste', '#D39A1D', 'Marca para una cocina que rescata alimentos: cercana, cálida y con mensaje.'],
    ['the-hub-dev', 'The Hub Dev', 'hubdev', '#1A1530', 'Identidad para una comunidad de desarrollo: un cubo que también es casa.'],
    ['mamacuchi', 'MamaCuchi', 'mamacuchi', '#3A2618', 'Panadería artesanal: una marca clásica, de obrador, con alma de barrio.'],
    ['diabetter', 'Diabetter', 'diabetter', '#21409A', 'Marca para acompañar a personas con diabetes: amable, clara y optimista.'],
    ['serava-studio', 'Serava Studio', 'serava', '#1C1B1A', 'Identidad sobria y arquitectónica para un estudio de diseño.'],
  ] as const).map(([id, titulo, f, color, bajada]): Proyecto => ({
    id, titulo, categorias: ['branding', 'logos'], bajada, color,
    resumen: `${bajada} Diseñamos el logotipo y lo llevamos a las piezas donde la marca vive todos los días, impresas y digitales.`,
    portada: P + `logo-${f}.jpg`, logo: P + `logo-${f}.jpg`,
    servicios: ['Logotipo', 'Identidad visual', 'Aplicaciones de marca'],
    galeria: [
      { src: P + `logo-${f}.jpg`, alt: `Logotipo de ${titulo}`, ancho: 'mitad' },
      { src: P + `marca-${f}.jpg`, alt: `Aplicaciones de la marca ${titulo}`, ancho: 'mitad' },
    ],
  })),
  // ---------- 3D ----------
  {
    id: 'doby', titulo: 'Doby', categorias: ['3d'], color: '#E9E7F3',
    bajada: 'Personaje inflable del Globo Team, hecho por completo en 3D.',
    resumen: 'Doby es uno de los miembros del Globo Team: un perro de globo hecho completamente de aire y alegría. Lo modelamos, le dimos materiales brillantes y lo pusimos en distintas poses y fondos para que la marca lo use donde quiera.',
    portada: P + '3d-doby-portada.jpg', servicios: ['Diseño de personaje', 'Modelado 3D', 'Render'], herramientas: ['Blender'],
    galeria: [{ src: P + '3d-doby.jpg', alt: 'Doby en varias poses', ancho: 'completo' }],
  },
  {
    id: 'capullito-capuralla', titulo: 'Capullito Capuralla', categorias: ['3d'], color: '#3544D5',
    bajada: 'Una tortuga que cuenta la diversidad de Cartagena.',
    resumen: 'Capullito Capuralla es una tortuga pensada bajo el concepto de una Cartagena alegre, culturalmente diversa y con una biodiversidad que tiene mucho para ofrecer. Del boceto al modelo final, con sus vistas y materiales.',
    portada: P + '3d-capullito-portada.jpg', servicios: ['Diseño de personaje', 'Modelado 3D', 'Texturizado'], herramientas: ['Blender'],
    galeria: [{ src: P + '3d-capullito.jpg', alt: 'Capullito Capuralla: modelo, vistas y proceso', ancho: 'completo' }],
  },
  {
    id: 'producto-3d', titulo: 'Producto en 3D', categorias: ['3d'], color: '#120C08',
    bajada: 'Visualización de producto con luz de estudio.',
    resumen: 'Modelos 3D detallados de productos para verlos desde cualquier ángulo antes de producirlos, en catálogos o animaciones: la etiqueta, el vidrio y el líquido se comportan como en la vida real.',
    portada: P + '3d-producto.jpg', servicios: ['Modelado 3D', 'Materiales', 'Iluminación y render'], herramientas: ['Blender'],
    galeria: [{ src: P + '3d-producto.jpg', alt: 'Botella y vaso en render de estudio', ancho: 'mitad' }],
  },
  {
    id: 'escenarios-3d', titulo: 'Escenarios', categorias: ['3d'], color: '#151310',
    bajada: 'Ambientes nocturnos con atmósfera de cine.',
    resumen: 'Escenarios completos con luz, clima y atmósfera, para contar una historia en una sola imagen o servir de fondo a una animación.',
    portada: P + '3d-escenario.jpg', servicios: ['Modelado de entornos', 'Iluminación', 'Render'], herramientas: ['Blender'],
    galeria: [{ src: P + '3d-escenario.jpg', alt: 'Calle de noche con una casa y un auto clásico', ancho: 'completo' }],
  },
  {
    id: 'stands-3d', titulo: 'Stands y recorridos', categorias: ['3d', 'experiencias'], color: '#0F0A0B',
    bajada: 'Espacios de marca para recorrer antes de construirlos.',
    resumen: 'Stands y espacios comerciales modelados en 3D para presentar la propuesta, decidir materiales y luces y hacer recorridos virtuales antes de construir.',
    portada: P + '3d-stands.jpg', servicios: ['Diseño de espacios', 'Modelado 3D', 'Recorridos'], herramientas: ['Blender'],
    galeria: [{ src: P + '3d-stands.jpg', alt: 'Stand de marca con luces rojas', ancho: 'completo' }],
  },
  // ---------- UX/UI ----------
  {
    id: 'app-domicilios', titulo: 'App de domicilios', categorias: ['ux'], color: '#F6B53B',
    bajada: 'Pedir comida en pocos toques, con seguimiento en vivo.',
    resumen: 'Diseño de una app de domicilios: del menú al pago y al seguimiento del pedido en el mapa, con una interfaz oscura que deja brillar la comida.',
    portada: P + 'ux-app.jpg', servicios: ['Diseño UX/UI', 'Prototipo'], herramientas: ['Figma'],
    galeria: [{ src: P + 'ux-app.jpg', alt: 'Pantallas de la app de domicilios', ancho: 'completo' }],
  },
  {
    id: 'target-investigations', titulo: 'Target Investigations', categorias: ['ux'], color: '#1A2236',
    bajada: 'Sitio web corporativo, sobrio y confiable, en escritorio y celular.',
    resumen: 'Sitio web para una empresa de investigaciones: una portada con presencia, servicios claros y una versión móvil igual de cuidada.',
    portada: P + 'ux-target.jpg', servicios: ['Diseño UX/UI', 'Diseño web responsive'], herramientas: ['Figma'],
    galeria: [{ src: P + 'ux-target.jpg', alt: 'Sitio web en computador y celular', ancho: 'completo' }],
  },
  // ---------- Motion y redes ----------
  {
    id: 'motion-graphics', titulo: 'Motion graphics', categorias: ['motion'], color: '#121315',
    bajada: 'Animación y motion aplicados a producto y UI.',
    resumen: 'Transformamos ideas en piezas en movimiento: elementos 2D y 3D, efectos y tipografía dinámica que capturan la atención desde el primer segundo, desde explicativos hasta spots para redes.',
    portada: P + 'motion-redbull.jpg', servicios: ['Motion graphics', 'Animación 3D'], herramientas: ['After Effects', 'Blender'],
    enlaces: [{ texto: 'Ver el proyecto en Behance', url: 'https://www.behance.net/gallery/254209279/Animacion-y-Motion-Graphics-aplicados-a-UIUX' }],
    galeria: [{ src: P + 'motion-redbull.jpg', alt: 'Proceso de animación de una lata', ancho: 'completo' }],
  },
  {
    id: 'redes-sociales', titulo: 'Contenido para redes', categorias: ['motion'], color: '#CFE6F2',
    bajada: 'Carruseles y posts que explican y venden.',
    resumen: 'Contenido para redes sociales: carruseles que explican un tema paso a paso y posts de lanzamiento con una línea visual coherente con cada marca.',
    portada: P + 'redes-post.jpg', servicios: ['Contenido para redes', 'Diseño gráfico'],
    galeria: [
      { src: P + 'redes-carrusel.jpg', alt: 'Carrusel informativo para redes', ancho: 'completo' },
      { src: P + 'redes-post.jpg', alt: 'Posts de lanzamiento de un auto', ancho: 'completo' },
    ],
  },
];

export const SERVICIOS = [
  { titulo: 'Experiencias interactivas', texto: 'Mundos en 3D que se recorren desde el navegador: capacitaciones, recorridos de marca y simuladores.', foto: A + 'c-tienda.jpg', proyecto: 'academia-punto-de-venta' },
  { titulo: 'Branding y logos', texto: 'Nombre, logotipo y las piezas donde la marca vive todos los días.', foto: P + 'marca-nowaste.jpg', proyecto: 'nowaste-kitchen' },
  { titulo: 'Modelado 3D', texto: 'Productos, personajes, escenarios y stands para verlos antes de producirlos.', foto: P + '3d-producto.jpg', proyecto: 'producto-3d' },
  { titulo: 'Diseño UX/UI', texto: 'Sitios y apps pensados primero para el celular.', foto: P + 'ux-target.jpg', proyecto: 'target-investigations' },
  { titulo: 'Motion graphics', texto: 'Explicativos, spots y piezas animadas en 2D y 3D.', foto: P + 'motion-redbull.jpg', proyecto: 'motion-graphics' },
  { titulo: 'Contenido para redes', texto: 'Carruseles y publicaciones con la línea de la marca.', foto: P + 'redes-carrusel.jpg', proyecto: 'redes-sociales' },
];

/** Herramientas con las que trabaja el estudio (íconos reales en public/iconos). */
export const HERRAMIENTAS = [
  { nombre: 'Blender', icono: 'iconos/blender.svg' },
  { nombre: 'Figma', icono: 'iconos/figma.svg' },
  { nombre: 'After Effects', icono: 'iconos/after-effects.svg' },
  { nombre: 'Premiere Pro', icono: 'iconos/premiere.svg' },
  { nombre: 'Unity', icono: 'iconos/unity.svg' },
  { nombre: 'Babylon.js', icono: 'iconos/babylondotjs.svg' },
];

export const CONTACTO = {
  correo: 'TR3SStudio@gmail.com',
  telefono: '324 870 0695',
  whatsapp: 'https://wa.me/573248700695',
};
