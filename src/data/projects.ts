export type ProjectMotif = "corte" | "siembra" | "damero" | "ensamble";

export type Project = {
  slug: string;
  name: string;
  client: string;
  category: string;
  /** Una línea para la portada. */
  excerpt: string;
  description: string;
  solution: string;
  /** Completar solo con tecnologías confirmadas. Vacío = no se muestra. */
  technologies: string[];
  /** URL publicada. `null` = no se muestra el enlace. */
  url: string | null;
  /**
   * Captura real en /public/proyectos (1600×1000). `null` = portada ilustrada.
   * `npm run capturas` las genera a partir de las URL.
   */
  image: string | null;
  motif: ProjectMotif;
};

export const projects: Project[] = [
  {
    slug: "servipro-integral",
    name: "Servipro Integral",
    client: "Servipro Integral",
    category: "Sitio corporativo",
    excerpt: "Servicios de soldadura y oxicorte, presentados con claridad técnica.",
    description:
      "Empresa de servicios de soldadura y oxicorte que necesitaba mostrar su experiencia técnica con una imagen más profesional.",
    solution:
      "Sitio corporativo que organiza los servicios y facilita que un cliente tome contacto con la empresa.",
    technologies: [],
    url: null,
    image: null,
    motif: "corte",
  },
  {
    slug: "huerto-tante-puppe",
    name: "Huerto Tante Puppe",
    client: "Huerto Tante Puppe",
    category: "Tienda online",
    excerpt: "Un catálogo de semillas ordenado para encontrar y comprar.",
    description:
      "Tienda de semillas con identidad propia y un catálogo que debía ser claro y fácil de recorrer.",
    solution:
      "Tienda online con el catálogo organizado y un proceso de compra sencillo de principio a fin.",
    technologies: [],
    url: "https://huertotantepuppe.cl",
    image: null,
    motif: "siembra",
  },
  {
    slug: "projekt-santiago",
    name: "Projekt Santiago",
    client: "Projekt Santiago",
    category: "Sitio corporativo",
    excerpt: "Una presencia digital alineada con la calidad de sus servicios.",
    description:
      "La marca buscaba una presencia digital que estuviera a la altura de los servicios que entrega.",
    solution:
      "Sitio profesional, con una estructura clara y una dirección visual alineada con la imagen de la marca.",
    technologies: [],
    url: null,
    image: null,
    motif: "damero",
  },
  {
    slug: "muebleria-la-flor-del-valle",
    name: "Mueblería La Flor del Valle",
    client: "Mueblería La Flor del Valle",
    category: "Tienda online",
    excerpt: "El catálogo de muebles, disponible también desde el celular.",
    description:
      "Mueblería que necesitaba una tienda online para mostrar su catálogo de muebles.",
    solution:
      "Tienda adaptable a celulares, con el catálogo organizado y una administración sencilla de los productos.",
    technologies: [],
    url: null,
    image: null,
    motif: "ensamble",
  },
];
