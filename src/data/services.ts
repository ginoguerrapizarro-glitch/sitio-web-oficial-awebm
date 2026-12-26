export type QA = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string[];
  includes: string[];
  /** Situación en la que este servicio es el adecuado (página Servicios). */
  when: string;
  seo: { title: string; description: string };
  headline: string;
  intro: string;
  problem: { title: string; body: string[] };
  benefits: { title: string; body: string }[];
  features: { title: string; body: string }[];
  process: { title: string; body: string }[];
  faq: QA[];
};

export const services: Service[] = [
  {
    slug: "diseno-web",
    name: "Diseño y desarrollo web",
    short: "Diseño web",
    summary: [
      "Diseño sitios web corporativos, institucionales y landing pages con una identidad visual personalizada. Cada proyecto se estructura para comunicar con claridad, generar confianza y facilitar que tus visitantes se conviertan en clientes.",
    ],
    includes: [
      "Diseño personalizado y adaptable",
      "Arquitectura de información",
      "Diseño UX/UI",
      "Formularios y contacto por WhatsApp",
      "Panel de administración",
      "Optimización para dispositivos móviles",
    ],
    when: "Tu negocio no tiene sitio, o el que tiene ya no representa lo que haces.",
    seo: {
      title: "Diseño de páginas web para empresas en Valle de Aconcagua",
      description:
        "Diseño y desarrollo de sitios web corporativos y landing pages a medida. Atención directa desde el Valle de Aconcagua para San Felipe, Los Andes y todo Chile.",
    },
    headline: "Un sitio web que explica bien lo que haces.",
    intro:
      "Diseño y desarrollo sitios corporativos, institucionales y landing pages a medida. Primero ordeno lo que tu cliente necesita saber; después le doy forma visual y lo construyo.",
    problem: {
      title: "Quien te busca decide en tu sitio si te escribe o sigue de largo.",
      body: [
        "Muchos negocios trabajan bien, pero su web no lo muestra: textos confusos, servicios difíciles de encontrar, páginas que se ven mal en el celular o un contacto escondido al final.",
        "Un sitio bien estructurado responde rápido tres preguntas: qué ofreces, por qué confiar en ti y cómo contactarte.",
      ],
    },
    benefits: [
      { title: "Tus servicios se entienden", body: "Cada página tiene un objetivo y un orden de lectura pensado para tu cliente." },
      { title: "Tu imagen es coherente", body: "Colores, tipografía y fotografías responden a tu marca, sin partir de una plantilla genérica." },
      { title: "Contactarte es fácil", body: "Formularios breves y acceso a WhatsApp en los puntos donde la persona ya está lista para preguntar." },
    ],
    features: [
      { title: "Diseño para cada pantalla", body: "La composición se reorganiza para celular, tablet y computador." },
      { title: "Contenido administrable", body: "Panel en español para editar textos, imágenes y páginas." },
      { title: "Base preparada para Google", body: "Títulos, descripciones, encabezados y direcciones ordenadas desde el inicio." },
      { title: "Carga cuidada", body: "Imágenes, fuentes y código optimizados antes de publicar." },
    ],
    process: [
      { title: "Conversación y objetivos", body: "Reviso tu negocio, tus clientes y lo que el sitio debe conseguir." },
      { title: "Estructura y diseño", body: "Defino las páginas, el contenido de cada una y la propuesta visual para tu revisión." },
      { title: "Construcción", body: "Desarrollo el sitio, integro formularios y pruebo en distintos dispositivos." },
      { title: "Publicación", body: "Publico, verifico el funcionamiento y te enseño a administrarlo." },
    ],
    faq: [
      { q: "¿Qué necesito tener listo para comenzar?", a: "Tu logotipo, una idea de los servicios que quieres mostrar y las fotografías que tengas. Si falta material, definimos juntos qué conseguir y en qué orden." },
      { q: "¿Puedes rediseñar mi sitio actual?", a: "Sí. Reviso primero qué contenidos y direcciones conviene conservar, para no perder lo que ya funciona o está indexado en Google." },
      { q: "¿Cuál es la diferencia entre un sitio corporativo y una landing page?", a: "El sitio corporativo presenta el negocio completo en varias páginas. La landing page se concentra en una sola oferta o campaña y en una sola acción." },
    ],
  },
  {
    slug: "tiendas-online",
    name: "Tiendas online",
    short: "Tiendas online",
    summary: [
      "Desarrollo tiendas online con WooCommerce, preparadas para administrar productos, controlar inventario y recibir pedidos de manera sencilla.",
      "Cada tienda se construye pensando en la experiencia de compra, la seguridad y la facilidad de administración.",
    ],
    includes: [
      "WooCommerce",
      "Integración de medios de pago",
      "Configuración de envíos",
      "Administración de productos y categorías",
      "Gestión de inventario",
      "Optimización del proceso de compra",
    ],
    when: "Vendes por mensajes o en persona y quieres recibir pedidos ordenados.",
    seo: {
      title: "Diseño de tiendas online con WooCommerce en Chile",
      description:
        "Desarrollo de tiendas online con WooCommerce: medios de pago, envíos, inventario y un proceso de compra claro. Atención directa para negocios de todo Chile.",
    },
    headline: "Una tienda fácil de comprar y fácil de administrar.",
    intro:
      "Desarrollo tiendas con WooCommerce para negocios que necesitan mostrar su catálogo, cobrar en línea y llevar el inventario sin enredos.",
    problem: {
      title: "Vender por mensajes funciona, hasta que los pedidos se acumulan.",
      body: [
        "Responder precios uno a uno, confirmar stock de memoria y anotar direcciones en un chat consume horas y provoca errores.",
        "Una tienda online ordena ese trabajo: el cliente ve precio y disponibilidad, paga y elige la entrega; tú recibes un pedido completo.",
      ],
    },
    benefits: [
      { title: "Pedidos completos", body: "Productos, pago, datos y forma de entrega llegan juntos a un mismo lugar." },
      { title: "Catálogo bajo control", body: "Precios, categorías, variaciones y stock se actualizan desde el panel." },
      { title: "Compra sin fricción", body: "Menos pasos y menos dudas entre elegir un producto y pagarlo." },
    ],
    features: [
      { title: "Medios de pago", body: "Integración con pasarelas disponibles en Chile y transferencia, según lo que tu negocio tenga contratado." },
      { title: "Envíos y retiro", body: "Zonas, tarifas y retiro en tienda configurados según cómo despachas." },
      { title: "Inventario", body: "Control de stock por producto y variación, con avisos de baja existencia." },
      { title: "Búsqueda y categorías", body: "Un catálogo ordenado para que cada producto se encuentre rápido, también en el celular." },
    ],
    process: [
      { title: "Catálogo y operación", body: "Reviso qué vendes, cómo despachas y cómo cobras hoy." },
      { title: "Diseño de la compra", body: "Defino categorías, ficha de producto, carro y pago." },
      { title: "Configuración", body: "Construyo la tienda e integro pagos, envíos e inventario." },
      { title: "Pruebas y entrega", body: "Hago compras de prueba, publico y te enseño a gestionar productos y pedidos." },
    ],
    faq: [
      { q: "¿Puedo vender con una tienda WooCommerce?", a: "Sí. WooCommerce permite implementar un sistema de comercio electrónico con gestión de productos, inventario, pedidos, pagos y envíos." },
      { q: "¿Quién carga los productos?", a: "Se define en el presupuesto. Puedo cargar el catálogo inicial o enseñarte a hacerlo, incluso de forma masiva con una planilla." },
      { q: "¿Hay costos además del desarrollo?", a: "Sí: dominio, hosting, comisiones de la pasarela de pago y, en algunos casos, licencias de complementos. Quedan especificados en el presupuesto." },
    ],
  },
  {
    slug: "mantenimiento-web",
    name: "Mantenimiento y optimización",
    short: "Mantenimiento",
    summary: [
      "Mantengo tu sitio web actualizado, seguro y funcionando correctamente mediante tareas de mantenimiento preventivo y optimización técnica.",
    ],
    includes: [
      "Actualizaciones de WordPress y complementos",
      "Copias de seguridad",
      "Revisión de seguridad",
      "Optimización de rendimiento",
      "Corrección de errores",
      "Optimización de imágenes y recursos",
    ],
    when: "Tu sitio está lento, desactualizado o nadie se hace cargo de él.",
    seo: {
      title: "Mantenimiento de páginas web WordPress",
      description:
        "Mantenimiento de páginas web: actualizaciones de WordPress, respaldos, revisión de seguridad, corrección de errores y optimización de velocidad.",
    },
    headline: "Tu sitio al día, respaldado y con alguien a cargo.",
    intro:
      "Me ocupo del trabajo técnico que un sitio necesita después de publicado: actualizaciones, respaldos, seguridad y velocidad.",
    problem: {
      title: "Un sitio web sin mantenimiento se deteriora en silencio.",
      body: [
        "Los complementos quedan obsoletos, aparecen vulnerabilidades, las páginas se vuelven lentas y un formulario puede dejar de funcionar sin que nadie lo note.",
        "El mantenimiento preventivo busca detectar esos problemas antes de que los encuentre un cliente.",
      ],
    },
    benefits: [
      { title: "Menos imprevistos", body: "Las actualizaciones se hacen con respaldo previo y revisión posterior." },
      { title: "Un respaldo disponible", body: "Si algo falla, existe una copia desde la cual recuperar el sitio." },
      { title: "Una persona responsable", body: "Sabes a quién escribirle, y esa persona conoce tu sitio." },
    ],
    features: [
      { title: "Actualizaciones controladas", body: "WordPress, tema y complementos, revisando que todo siga funcionando." },
      { title: "Seguridad", body: "Revisión de accesos, versiones vulnerables y archivos sospechosos." },
      { title: "Velocidad", body: "Caché, imágenes, base de datos y recursos que frenan la carga." },
      { title: "Correcciones", body: "Diagnóstico y solución de errores visuales y de funcionamiento." },
    ],
    process: [
      { title: "Diagnóstico", body: "Reviso el estado del sitio: versiones, errores, seguridad y velocidad." },
      { title: "Puesta al día", body: "Respaldo, actualizo y corrijo lo más urgente." },
      { title: "Mantenimiento periódico", body: "Realizo las tareas acordadas con la frecuencia que tu sitio necesita." },
      { title: "Informe", body: "Te cuento qué se hizo y qué conviene mejorar." },
    ],
    faq: [
      { q: "¿Mantienes sitios que no desarrollaste?", a: "Sí, después de un diagnóstico inicial. Así sé en qué estado está el sitio y qué se debe resolver antes de comenzar." },
      { q: "¿Qué accesos necesitas?", a: "Normalmente un usuario administrador de WordPress y acceso al hosting. Conviene crear cuentas propias para el mantenimiento, sin compartir tu contraseña personal." },
      { q: "¿Incluye cambios de contenido?", a: "Depende del plan acordado. El alcance y las horas quedan definidos en el presupuesto." },
    ],
  },
  {
    slug: "posicionamiento-seo",
    name: "SEO y posicionamiento orgánico",
    short: "SEO",
    summary: [
      "Optimizo la estructura y los contenidos de tu sitio para mejorar su comprensión por parte de Google y aumentar las posibilidades de aparecer en búsquedas relacionadas con tus servicios.",
    ],
    includes: [
      "SEO técnico",
      "Investigación de palabras clave",
      "Optimización de títulos y descripciones",
      "Estructura de encabezados",
      "Indexación y Search Console",
      "Optimización de contenido",
    ],
    when: "Tienes un sitio correcto, pero no aparece cuando buscan lo que ofreces.",
    seo: {
      title: "Posicionamiento SEO para negocios locales",
      description:
        "Posicionamiento SEO para negocios: SEO técnico, palabras clave, títulos, contenidos y Search Console. Trabajo directo desde la Región de Valparaíso.",
    },
    headline: "Que Google entienda lo que ofreces, y a quién.",
    intro:
      "Optimizo la parte técnica y los contenidos de tu sitio para que aparezca en búsquedas relacionadas con tus servicios y tu zona.",
    problem: {
      title: "Estar publicado no significa aparecer en las búsquedas.",
      body: [
        "Si las páginas no usan las palabras de tus clientes, comparten el mismo título o tienen errores de indexación, Google no tiene cómo saber cuándo mostrarlas.",
        "El SEO corrige esas bases y ordena el contenido según lo que la gente busca. Es un trabajo gradual, y nadie puede garantizar una posición.",
      ],
    },
    benefits: [
      { title: "Búsquedas con intención", body: "El foco está en quienes ya buscan un servicio como el tuyo." },
      { title: "Decisiones con datos", body: "Search Console muestra qué consultas llegan a tu sitio y dónde hay espacio para mejorar." },
      { title: "Mejor lectura para todos", body: "Lo que ordena una página para Google también la aclara para las personas." },
    ],
    features: [
      { title: "Revisión técnica", body: "Indexación, velocidad, enlaces rotos, sitemap y datos estructurados." },
      { title: "Palabras clave", body: "Términos que usan tus clientes, agrupados por servicio y zona." },
      { title: "Páginas optimizadas", body: "Títulos, descripciones, encabezados y enlaces internos." },
      { title: "SEO local", body: "Contenido y datos que reflejan tu ubicación y cobertura reales." },
    ],
    process: [
      { title: "Auditoría", body: "Reviso cómo está el sitio y qué ve Google hoy." },
      { title: "Plan de contenidos", body: "Relaciono cada búsqueda relevante con una página." },
      { title: "Optimización", body: "Aplico las mejoras técnicas y de contenido por prioridad." },
      { title: "Seguimiento", body: "Observo la evolución en Search Console y ajusto." },
    ],
    faq: [
      { q: "¿Cuánto demora en verse un resultado?", a: "Depende del estado del sitio, la competencia y los contenidos. Google necesita tiempo para volver a rastrear y evaluar las páginas, por lo que se trabaja en plazos de meses." },
      { q: "¿Garantizas el primer lugar en Google?", a: "No. Nadie controla los resultados de Google. Sí puedo comprometer el trabajo técnico y de contenido que mejora tus posibilidades." },
      { q: "¿Sirve si atiendo solo en mi zona?", a: "Sí. En negocios locales el trabajo se concentra en las búsquedas de tu comuna y alrededores, con información coherente en tu sitio y en tu ficha de Google." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
