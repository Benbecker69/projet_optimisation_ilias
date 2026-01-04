import { Article, Category } from "./types";

// Données mock pour la démonstration
// Dans un vrai projet, ces données viendraient d'une API ou base de données

export const categories: Category[] = [
  {
    id: "1",
    name: "Actualidad",
    slug: "actualidad",
    description: "Noticias de actualidad y última hora",
    count: 1234,
  },
  {
    id: "2",
    name: "Tecnología",
    slug: "tecnologia",
    description: "Noticias sobre tecnología, gadgets y software",
    count: 987,
  },
  {
    id: "3",
    name: "Ciencia",
    slug: "ciencia",
    description: "Descubrimientos científicos y avances",
    count: 654,
  },
  {
    id: "4",
    name: "Cultura",
    slug: "cultura",
    description: "Arte, música, cine y entretenimiento",
    count: 543,
  },
  {
    id: "5",
    name: "Política",
    slug: "politica",
    description: "Noticias políticas nacionales e internacionales",
    count: 432,
  },
  {
    id: "6",
    name: "Deportes",
    slug: "deportes",
    description: "Fútbol, baloncesto y más deportes",
    count: 321,
  },
];

export const articles: Article[] = [
  {
    id: "1",
    title: "El futuro de la inteligencia artificial: avances y desafíos éticos en 2026",
    excerpt:
      "Un análisis profundo sobre los últimos desarrollos en IA y las preguntas éticas que plantean para la sociedad moderna. Los expertos debaten sobre regulación y transparencia.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/ia-2026",
    thumbnail: "https://picsum.photos/seed/ai2026/400/300",
    author: "María García",
    category: "Tecnología",
    tags: ["IA", "ética", "tecnología", "futuro"],
    votes: 245,
    comments: 67,
    clicks: 1523,
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // Hace 2 horas
    source: "TechReview",
  },
  {
    id: "2",
    title: "Nueva misión espacial europea descubre indicios de agua en luna de Júpiter",
    excerpt:
      "La ESA confirma datos prometedores de su última misión a Europa, la luna helada de Júpiter. Los científicos están entusiasmados con las implicaciones para la búsqueda de vida extraterrestre.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/europa-agua",
    thumbnail: "https://picsum.photos/seed/europa/400/300",
    author: "Carlos Ruiz",
    category: "Ciencia",
    tags: ["espacio", "ESA", "Júpiter", "vida extraterrestre"],
    votes: 189,
    comments: 43,
    clicks: 892,
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    source: "Ciencia Hoy",
  },
  {
    id: "3",
    title: "España lidera la transición energética en Europa con récord de renovables",
    excerpt:
      "Por primera vez, las energías renovables superan el 70% de la producción eléctrica nacional. El gobierno anuncia nuevas inversiones en infraestructura verde.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/renovables-espana",
    thumbnail: "https://picsum.photos/seed/solar/400/300",
    author: "Ana Martínez",
    category: "Actualidad",
    tags: ["energía", "renovables", "España", "clima"],
    votes: 312,
    comments: 89,
    clicks: 2341,
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    source: "El Periódico Verde",
  },
  {
    id: "4",
    title: "El streaming supera definitivamente a la televisión tradicional en audiencias",
    excerpt:
      "Los últimos datos de audiencia confirman el cambio de paradigma en el consumo audiovisual. Las plataformas de streaming acumulan ya el 60% del tiempo de pantalla.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/streaming-tv",
    thumbnail: "https://picsum.photos/seed/streaming/400/300",
    author: "Pablo López",
    category: "Cultura",
    tags: ["streaming", "televisión", "entretenimiento", "media"],
    votes: 156,
    comments: 72,
    clicks: 1876,
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    source: "Media Digital",
  },
  {
    id: "5",
    title: "Nuevo tratamiento experimental muestra resultados prometedores contra el Alzheimer",
    excerpt:
      "Un equipo de investigadores españoles publica resultados positivos de la fase II de ensayos clínicos. El medicamento podría frenar la progresión de la enfermedad.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/alzheimer-tratamiento",
    thumbnail: "https://picsum.photos/seed/medical/400/300",
    author: "Dra. Laura Sánchez",
    category: "Ciencia",
    tags: ["medicina", "Alzheimer", "investigación", "salud"],
    votes: 423,
    comments: 34,
    clicks: 3421,
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    source: "Salud Investigación",
  },
  {
    id: "6",
    title: "La Selección Española clasifica para el Mundial con victoria contundente",
    excerpt:
      "España golea 4-0 a su rival y asegura su plaza en el próximo Mundial. El equipo demuestra un juego brillante y promete grandes actuaciones.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/seleccion-mundial",
    thumbnail: "https://picsum.photos/seed/futbol/400/300",
    author: "Roberto Fernández",
    category: "Deportes",
    tags: ["fútbol", "selección", "mundial", "deportes"],
    votes: 567,
    comments: 234,
    clicks: 8765,
    publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    source: "Deportes24",
  },
  {
    id: "7",
    title: "El Parlamento Europeo aprueba nueva regulación sobre privacidad digital",
    excerpt:
      "La nueva normativa refuerza la protección de datos personales y establece sanciones más severas para las empresas que incumplan. Entrará en vigor en 2027.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/privacidad-ue",
    thumbnail: "https://picsum.photos/seed/privacy/400/300",
    author: "Elena Torres",
    category: "Política",
    tags: ["UE", "privacidad", "datos", "regulación"],
    votes: 198,
    comments: 56,
    clicks: 1234,
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    source: "Europa Press",
  },
  {
    id: "8",
    title: "Descubren nueva especie de dinosaurio en excavaciones de Teruel",
    excerpt:
      "Paleontólogos españoles identifican un nuevo saurópodo que habitó la península hace 145 millones de años. El hallazgo reescribe parte de la historia prehistórica europea.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/dinosaurio-teruel",
    thumbnail: "https://picsum.photos/seed/dino/400/300",
    author: "Dr. Miguel Ángel Pérez",
    category: "Ciencia",
    tags: ["paleontología", "dinosaurios", "Teruel", "descubrimiento"],
    votes: 287,
    comments: 45,
    clicks: 2109,
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    source: "Ciencia España",
  },
  {
    id: "9",
    title: "Apple presenta su nuevo dispositivo de realidad mixta con IA integrada",
    excerpt:
      "La compañía de Cupertino revela la segunda generación de su casco de realidad mixta con capacidades de IA avanzadas. El precio sigue siendo elevado pero las funciones impresionan.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/apple-vr",
    thumbnail: "https://picsum.photos/seed/apple/400/300",
    author: "David Jiménez",
    category: "Tecnología",
    tags: ["Apple", "VR", "IA", "gadgets"],
    votes: 134,
    comments: 89,
    clicks: 4532,
    publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000),
    source: "Tech Today",
  },
  {
    id: "10",
    title: "Festival de cine de San Sebastián anuncia su programación con sorpresas",
    excerpt:
      "La 74ª edición del Zinemaldia incluirá estrenos mundiales de directores consagrados y nuevos talentos. La sección oficial promete ser una de las más competidas.",
    content: "Contenido completo del artículo...",
    url: "https://example.com/zinemaldia",
    thumbnail: "https://picsum.photos/seed/cinema/400/300",
    author: "Lucía Hernández",
    category: "Cultura",
    tags: ["cine", "festival", "San Sebastián", "cultura"],
    votes: 98,
    comments: 23,
    clicks: 876,
    publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000),
    source: "Cine & Más",
  },
];

/**
 * Récupère les articles triés par popularité (votes)
 */
export function getPopularArticles(limit?: number): Article[] {
  const sorted = [...articles].sort((a, b) => b.votes - a.votes);
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Récupère les articles triés par date (les plus récents)
 */
export function getRecentArticles(limit?: number): Article[] {
  const sorted = [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Récupère les articles triés par nombre de clics
 */
export function getMostVisitedArticles(limit?: number): Article[] {
  const sorted = [...articles].sort((a, b) => b.clicks - a.clicks);
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Récupère un article par son ID
 */
export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

/**
 * Récupère les articles par catégorie
 */
export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter(
    (article) => article.category.toLowerCase() === categorySlug.toLowerCase()
  );
}
