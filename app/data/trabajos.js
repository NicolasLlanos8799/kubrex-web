/*
 * Contenido de la sección "Trabajos realizados" y de la galería /trabajos.
 *
 * ⚠️ TODO ANTES DE PUBLICAR: todo lo marcado con `ejemplo: true` es CONTENIDO DE
 * PRUEBA (opiniones, cifras y fotos de stand-in). Reemplazalo por datos reales.
 *
 * Cómo cargar fotos reales:
 *  1. Copiá las fotos a `public/assets/trabajos/<album>/` (ej. public/assets/trabajos/hilux/01.webp).
 *  2. Agregalas en `fotos` del álbum correspondiente con la ruta `/assets/trabajos/hilux/01.webp`.
 *  3. Para un álbum nuevo (ej. "Amarok") agregá un objeto más en `albums`.
 *
 * El número de trabajos del home sale de `totalTrabajos`; `cantidad` de cada álbum
 * es solo el texto que se muestra (si no la ponés, se cuenta con las fotos cargadas).
 */

const RAW = "https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/";

export const resumen = {
  totalTrabajos: 500, // ejemplo: reemplazar por la cifra real
  mostrarMas: true, // muestra "+500"
  puntaje: 4.9, // ejemplo: reemplazar (o poner null para ocultarlo)
  cantidadOpiniones: 0, // ejemplo
  ejemplo: true,
};

export const opiniones = [
  {
    nombre: "Nombre del cliente",
    detalle: "Hilux · Franck, Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Ranger · Esperanza, Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Volcador · Rafaela, Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Amarok · Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Furgón · Franck, Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Maquinaria agrícola · Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "S10 · Esperanza, Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Tolva · Rafaela, Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Hilux · Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
  {
    nombre: "Nombre del cliente",
    detalle: "Camión · Santa Fe",
    texto: "Acá va la opinión real de un cliente. Reemplazar este texto de ejemplo.",
    ejemplo: true,
  },
];

export const albums = [
  {
    slug: "hilux",
    nombre: "Toyota Hilux",
    grupo: "Camionetas",
    descripcion: "Protección de caja y accesorios para Hilux.",
    portada: RAW + "Pick-up%20oscura%20al%20atardecer.png",
    fotos: [
      { src: RAW + "Pick-up%20oscura%20al%20atardecer.png", alt: "Hilux con caja protegida con poliurea", ejemplo: true },
      { src: RAW + "Camioneta%20plana%20bajo%20luz%20dorada.png", alt: "Hilux con recubrimiento KUBREX", ejemplo: true },
    ],
  },
  {
    slug: "ranger",
    nombre: "Ford Ranger",
    grupo: "Camionetas",
    descripcion: "Cajas de carga recubiertas en Ranger.",
    portada: RAW + "Camioneta%20plana%20bajo%20luz%20dorada.png",
    fotos: [
      { src: RAW + "Camioneta%20plana%20bajo%20luz%20dorada.png", alt: "Ranger con caja protegida", ejemplo: true },
    ],
  },
  {
    slug: "furgones",
    nombre: "Furgones y utilitarios",
    grupo: "Utilitarios",
    descripcion: "Pisos y cajas de furgones de reparto y trabajo.",
    portada: RAW + "Furgoneta%20blanca%20en%20garaje%20industrial%20al%20atardecer.png",
    fotos: [
      { src: RAW + "Furgoneta%20blanca%20en%20garaje%20industrial%20al%20atardecer.png", alt: "Furgón con piso recubierto", ejemplo: true },
    ],
  },
  {
    slug: "volcadores",
    nombre: "Volcadores y camiones",
    grupo: "Camiones y equipos",
    descripcion: "Cajas volcadoras y equipos de trabajo pesado.",
    portada: RAW + "Volquete%20Blanco%20al%20Atardecer.png",
    fotos: [
      { src: RAW + "Volquete%20Blanco%20al%20Atardecer.png", alt: "Volcador con caja recubierta", ejemplo: true },
    ],
  },
  {
    slug: "maquinaria-agricola",
    nombre: "Maquinaria agrícola",
    grupo: "Agroindustria",
    descripcion: "Tolvas, sinfines y autodescargables.",
    portada: RAW + "Cosecha%20al%20atardecer%20con%20KUBREX.png",
    fotos: [
      { src: RAW + "Cosecha%20al%20atardecer%20con%20KUBREX.png", alt: "Maquinaria agrícola con recubrimiento", ejemplo: true },
      { src: RAW + "Sinf%C3%ADn%20industrial%20negro%20con%20reflejos%20dorados.png", alt: "Sinfín con recubrimiento antidesgaste", ejemplo: true },
    ],
  },
  {
    slug: "f150-raptor",
    nombre: "F150 Raptor",
    grupo: "Camionetas",
    descripcion: "Protector de caja para F150 Raptor.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/f200e0c8-b655-4648-b2b9-f7f836b42db3/3B88BB44-3010-4A3B-8276-E87CB35B6B7B.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/f200e0c8-b655-4648-b2b9-f7f836b42db3/3B88BB44-3010-4A3B-8276-E87CB35B6B7B.JPG?format=1500w", alt: "F150 Raptor" },
    ],
  },
  {
    slug: "furgon",
    nombre: "Furgón",
    grupo: "Utilitarios",
    descripcion: "Protección de caja de furgón.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b739f75e-5df8-4959-a036-bcf3585dcac3/663BD9B9-B66A-48A2-9B6E-16B18854B6CF.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b739f75e-5df8-4959-a036-bcf3585dcac3/663BD9B9-B66A-48A2-9B6E-16B18854B6CF.JPG?format=1500w", alt: "Furgón" },
    ],
  },
  {
    slug: "camiones-livianos-baranda-volcable",
    nombre: "Camiones livianos baranda volcable",
    grupo: "Camiones y equipos",
    descripcion: "Camiones livianos con baranda volcable.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/a56d5211-6ee5-44d2-9a0b-501aff65bc05/C9565DD9-07E2-4810-8330-AFA9C048E286.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/a56d5211-6ee5-44d2-9a0b-501aff65bc05/C9565DD9-07E2-4810-8330-AFA9C048E286.JPG?format=1500w", alt: "Camiones livianos baranda volcable" },
    ],
  },
];

export const getAlbum = (slug) => albums.find((a) => a.slug === slug);
