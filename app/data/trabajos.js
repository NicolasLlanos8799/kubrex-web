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
    slug: "toyota-hilux",
    nombre: "Toyota Hilux",
    grupo: "Camionetas",
    descripcion: "Protector de caja para Toyota Hilux.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/239ae339-e884-4020-b768-48027aa5bcc8/7DF92719-D31B-4253-99A1-D22F3DDAF8D7_4_5005_c.jpeg?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/239ae339-e884-4020-b768-48027aa5bcc8/7DF92719-D31B-4253-99A1-D22F3DDAF8D7_4_5005_c.jpeg?format=1500w", alt: "Toyota Hilux" },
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
    slug: "hidrogruas",
    nombre: "Hidrogrúas",
    grupo: "Camiones y equipos",
    descripcion: "Hidrogrúas, bateas y volcadores.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/bd74d031-e2ce-417a-bccd-4fb1b4cc91ab/E0798E61-3B56-4890-AACD-E4B1C16ACAC1.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/bd74d031-e2ce-417a-bccd-4fb1b4cc91ab/E0798E61-3B56-4890-AACD-E4B1C16ACAC1.JPG?format=1500w", alt: "Hidrogrúas" },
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
  {
    slug: "maquinas-agricolas",
    nombre: "Máquinas agrícolas",
    grupo: "Agroindustria",
    descripcion: "Autodescargable antidesgaste para máquinas agrícolas.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/15504b37-84fc-4181-9bde-b259239aa0e7/feac91_d9f33c0285954af88f41b048b817f9c0%7Emv2.jpeg?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/15504b37-84fc-4181-9bde-b259239aa0e7/feac91_d9f33c0285954af88f41b048b817f9c0%7Emv2.jpeg?format=1500w", alt: "Máquinas agrícolas" },
    ],
  },
  {
    slug: "sinfines-cosechadora",
    nombre: "Sinfines cosechadora",
    grupo: "Agroindustria",
    descripcion: "Sinfines de cosechadora con cementado antidesgaste.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/0bc88e51-64d8-4514-b6dd-66db60ee4c6b/CADC364B-0C27-4A01-B61B-CB6AB4118B4F.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/0bc88e51-64d8-4514-b6dd-66db60ee4c6b/CADC364B-0C27-4A01-B61B-CB6AB4118B4F.JPG?format=1500w", alt: "Sinfines cosechadora" },
    ],
  },
  {
    slug: "impermeabilizacion",
    nombre: "Impermeabilización",
    grupo: "Impermeabilización",
    descripcion: "Impermeabilización de techos.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/017c71e8-0b06-44bc-9d9f-78d55781b720/IMG_1797.png?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/017c71e8-0b06-44bc-9d9f-78d55781b720/IMG_1797.png?format=1500w", alt: "Impermeabilización" },
    ],
  },
];

export const getAlbum = (slug) => albums.find((a) => a.slug === slug);
