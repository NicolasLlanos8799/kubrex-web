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
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/8b688922-7953-42c7-a0a1-3eb31c66c6f6/3B601F98-44BE-4CEF-89CB-1FC5E4F6874C.poster.JPG?format=1500w", alt: "Toyota Hilux 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/35af3a51-8964-47aa-80bd-57610de061b2/5B4E55CA-4BAE-4AF7-9F61-36F8DD37F86B.poster.JPG?format=1500w", alt: "Toyota Hilux 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/5c8c825e-8b87-4502-b294-568cdf569fd9/98C5F059-CC3D-40F4-BF67-4044B397F0B2.JPG?format=1500w", alt: "Toyota Hilux 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/8a7f133a-3eb9-4821-80ae-27b1d96922ae/Screenshot+2025-10-28+at+4.51.34%E2%80%AFPM.png?format=1500w", alt: "Toyota Hilux 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/cf60777f-246e-4546-b3ec-c3bba38130b4/9DC38765-B82B-4CF8-88E2-B61B44996E8B.poster.JPG?format=1500w", alt: "Toyota Hilux 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/9bc261b7-35c7-40e1-8e6f-d17f56c5049b/8A02DB2B-CA0C-49C4-A017-5D3134520C34.poster.JPG?format=1500w", alt: "Toyota Hilux 6" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/d28aae12-abef-4bf9-87e1-a5b2fc5a8174/6BC5C267-1BD1-453B-B1FB-5BCD2FA9F51D.poster.JPG?format=1500w", alt: "Toyota Hilux 7" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/1761682053033-JW2XL2GOO90NAUIN9MEY/853F9E04-E37C-4DC3-9066-35DCA696104D.png?format=1500w", alt: "Toyota Hilux 8" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/2772f18f-e71e-4274-be9f-eac484eaaa4c/7DF92719-D31B-4253-99A1-D22F3DDAF8D7.JPG?format=1500w", alt: "Toyota Hilux 9" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/9dc38fda-325c-424e-954a-20ad5d05545f/0490A89F-80F1-4386-9F38-C6C9BBB29E58.poster.JPG?format=1500w", alt: "Toyota Hilux 10" },
    ],
  },
  {
    slug: "f150-raptor",
    nombre: "F150 Raptor",
    grupo: "Camionetas",
    descripcion: "Protector de caja para F150 Raptor.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/f200e0c8-b655-4648-b2b9-f7f836b42db3/3B88BB44-3010-4A3B-8276-E87CB35B6B7B.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/0693b38c-4838-4a52-8300-a43524224d73/A009C732-0EFC-4D05-921B-C9FF406B3FCC_1_105_c.jpeg?format=1500w", alt: "F150 Raptor 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/5a861dd1-8c67-46d8-8a4f-1984253d35b2/360E8D89-AFC2-4886-9662-DD2497AA0A37.JPG?format=1500w", alt: "F150 Raptor 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/bd41965c-c11e-40ef-ac50-443564500ac0/AE1CAC28-323E-4013-930A-2358053B3831.JPG?format=1500w", alt: "F150 Raptor 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/48e9d58e-13cc-479c-a7f5-b9ffd4982041/AFD1F6D0-8CFF-42F0-B493-A74EC062A3E7.JPG?format=1500w", alt: "F150 Raptor 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/1954cf9c-5d96-4bb7-b12c-3c4c92c0e51e/EBC28FBE-17DE-48CA-832B-B6B2740ED128.JPG?format=1500w", alt: "F150 Raptor 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/104ab8b1-b974-4238-bee3-613a28fcbd83/F0DF2EC9-BCC4-4F0D-B548-C77A756D80C7.JPG?format=1500w", alt: "F150 Raptor 6" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/f200e0c8-b655-4648-b2b9-f7f836b42db3/3B88BB44-3010-4A3B-8276-E87CB35B6B7B.JPG?format=1500w", alt: "F150 Raptor 7" },
    ],
  },
  {
    slug: "furgon",
    nombre: "Furgón",
    grupo: "Utilitarios",
    descripcion: "Protección de caja de furgón.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b739f75e-5df8-4959-a036-bcf3585dcac3/663BD9B9-B66A-48A2-9B6E-16B18854B6CF.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/dc89aef4-6d11-4106-a22b-9570a095b903/BCF911D1-696D-44B6-92AA-6EA16984DD72.JPG?format=1500w", alt: "Furgón 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/e93fb667-3087-4e26-8e8d-680f7b88493e/9558FB05-7D09-43BB-8506-24B9C5B9C3AD.JPG?format=1500w", alt: "Furgón 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/8d42a616-cf38-47bb-8dbe-39115734f818/5814B48E-5B4F-4D3A-B81D-E6D46580DD6C.JPG?format=1500w", alt: "Furgón 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/2dc9156d-c4d1-4af6-9648-4fa06684ea0d/AEEE73CE-0A29-4FBC-94F0-0891164221ED.JPG?format=1500w", alt: "Furgón 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b739f75e-5df8-4959-a036-bcf3585dcac3/663BD9B9-B66A-48A2-9B6E-16B18854B6CF.JPG?format=1500w", alt: "Furgón 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/4dd1bf11-6099-4f97-8174-8d74e4c95518/D8D5B561-5A54-4212-B1D0-F5D2C579EE2E.JPG?format=1500w", alt: "Furgón 6" },
    ],
  },
  {
    slug: "hidrogruas",
    nombre: "Hidrogrúas",
    grupo: "Camiones y equipos",
    descripcion: "Hidrogrúas, bateas y volcadores.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/bd74d031-e2ce-417a-bccd-4fb1b4cc91ab/E0798E61-3B56-4890-AACD-E4B1C16ACAC1.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/7466c857-4336-4bd9-8738-8b863c1f6212/IMG_5128.jpeg?format=1500w", alt: "Hidrogrúas 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/e2dd301a-a0a9-4652-b9c9-0cde79f9d0b5/IMG_5149.jpeg?format=1500w", alt: "Hidrogrúas 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/5dc480d8-cac5-445e-af02-18664d3edf58/IMG_5135.jpeg?format=1500w", alt: "Hidrogrúas 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/51a082e9-5bcc-404d-9d0b-c2e2734b17fc/IMG_5137.jpeg?format=1500w", alt: "Hidrogrúas 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/2a7b0329-6005-4f44-9510-256d4f1cbe89/IMG_5142.jpeg?format=1500w", alt: "Hidrogrúas 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/a4033928-7f57-40fe-8e97-d1f9f470288d/IMG_5146.jpeg?format=1500w", alt: "Hidrogrúas 6" },
    ],
  },
  {
    slug: "camiones-livianos-baranda-volcable",
    nombre: "Camiones livianos baranda volcable",
    grupo: "Camiones y equipos",
    descripcion: "Camiones livianos con baranda volcable.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/a56d5211-6ee5-44d2-9a0b-501aff65bc05/C9565DD9-07E2-4810-8330-AFA9C048E286.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b05a6d84-9b33-4bfa-b7c9-0e2760c65bac/5F061A40-6271-43E5-B832-7DB5CFC9C168.JPG?format=1500w", alt: "Camiones livianos baranda volcable 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/638eb410-3451-4cc6-a96a-471dd5e10f4e/18371537-9172-49CD-8D45-F0017AABB9D4.JPG?format=1500w", alt: "Camiones livianos baranda volcable 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/36db73cb-a4ff-4854-8546-02a3d6e84014/6D740B20-4AF5-4E2B-A0B5-FBA610F35825.JPG?format=1500w", alt: "Camiones livianos baranda volcable 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/a9176e00-7633-4fa7-afa0-cd69a529fb44/5A22795B-5039-4606-94D7-61D149F5C8BC.JPG?format=1500w", alt: "Camiones livianos baranda volcable 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/df8220c2-8190-416f-99fa-078d832eb28f/5FB75AD4-70D0-450C-A59C-554A6037CEB7.poster.JPG?format=1500w", alt: "Camiones livianos baranda volcable 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/85f83a5c-747f-4143-b244-57e638bec88d/FA357185-EF30-428F-B611-19DB4D42BB42.JPG?format=1500w", alt: "Camiones livianos baranda volcable 6" },
    ],
  },
  {
    slug: "maquinas-agricolas",
    nombre: "Máquinas agrícolas",
    grupo: "Agroindustria",
    descripcion: "Autodescargable antidesgaste para máquinas agrícolas.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/15504b37-84fc-4181-9bde-b259239aa0e7/feac91_d9f33c0285954af88f41b048b817f9c0%7Emv2.jpeg?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/90c75d86-fd08-453c-b574-18df286b0f94/IMG_2327.JPG?format=1500w", alt: "Máquinas agrícolas 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b421dbdc-a6ba-4d86-bf42-070b22842b58/801D17D4-AF17-40AC-896D-1654233BF66A.poster.JPG?format=1500w", alt: "Máquinas agrícolas 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/9c5da017-1a20-410c-b3fe-d9b210436b3c/AB65B9A5-5417-4C20-9992-5A1D1B3A0649.JPG?format=1500w", alt: "Máquinas agrícolas 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/e839a0df-6d9a-439b-83e0-0608b80809e9/449BAC71-FDDD-481A-A3AA-8AC52A9D1E03.JPG?format=1500w", alt: "Máquinas agrícolas 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/3630f42c-2863-4f53-98a6-61e1251741e8/IMG_0605.JPG?format=1500w", alt: "Máquinas agrícolas 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/123e7353-1198-486b-a983-65363d3f5d7f/8932B3A9-0C13-4534-A857-527A007B794F.JPG?format=1500w", alt: "Máquinas agrícolas 6" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/23b590a2-7508-41c2-a46c-a17a511f232b/C99741F7-F895-481E-8663-95CF825A999F.JPG?format=1500w", alt: "Máquinas agrícolas 7" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/2f1bab8f-70f5-4de0-94e3-d824038ea110/IMG_2334.JPG?format=1500w", alt: "Máquinas agrícolas 8" },
    ],
  },
  {
    slug: "sinfines-cosechadora",
    nombre: "Sinfines cosechadora",
    grupo: "Agroindustria",
    descripcion: "Sinfines de cosechadora con cementado antidesgaste.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/0bc88e51-64d8-4514-b6dd-66db60ee4c6b/CADC364B-0C27-4A01-B61B-CB6AB4118B4F.JPG?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/0689b192-f5e4-4241-9a98-b3731a53d59a/C753E4C2-8F04-466F-A970-946D8E755FC0.JPG?format=1500w", alt: "Sinfines cosechadora 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/c6f2756d-fc6d-4dd9-94e0-ec3c933931c3/BFEBFB82-C5B6-4B39-83EC-8846BDE1D160.poster.JPG?format=1500w", alt: "Sinfines cosechadora 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/06f049b1-246b-4a0b-a145-6faf0198075c/77396930-7CF0-4A5A-9C41-3CF6921399B0.JPG?format=1500w", alt: "Sinfines cosechadora 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/0bc88e51-64d8-4514-b6dd-66db60ee4c6b/CADC364B-0C27-4A01-B61B-CB6AB4118B4F.JPG?format=1500w", alt: "Sinfines cosechadora 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/c9dade97-5dba-426f-9fef-e6fd2d87af9b/D420F1B1-28E2-4EF7-A9BD-4F09418AF266.JPG?format=1500w", alt: "Sinfines cosechadora 5" },
    ],
  },
  {
    slug: "impermeabilizacion",
    nombre: "Impermeabilización",
    grupo: "Impermeabilización",
    descripcion: "Impermeabilización de techos.",
    portada: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/017c71e8-0b06-44bc-9d9f-78d55781b720/IMG_1797.png?format=1500w",
    fotos: [
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/1781027477247-CR2C7ADPS1KBOXUOXT2U/DA871A88-1E50-4B75-A593-C2E21BC43560.png?format=1500w", alt: "Impermeabilización 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/ff759162-09b9-4c5d-a4f3-fa34598793be/DA92B872-7461-4F68-A5E3-650FF39933E4.JPG?format=1500w", alt: "Impermeabilización 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/6db6c2a2-8f64-4c8f-b1ad-dc1090f61f49/A6D912FD-BD76-4B55-B2A5-BB0B968E1DAA.JPG?format=1500w", alt: "Impermeabilización 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/7647acaf-539d-4473-87cd-d7a6d94459b7/B0DE6197-1285-4262-B5BE-9EB517AF8014.JPG?format=1500w", alt: "Impermeabilización 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/cc0df950-d59d-40d4-8df1-e76f85830436/2b040d39-9f20-4cdd-bccc-d7a21a298ba2.jpg?format=1500w", alt: "Impermeabilización 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/aee823ed-4205-48c9-99e3-cac1f6ce9bd4/12329B1B-2882-4F25-8DDD-7A8B2504F4C8.JPG?format=1500w", alt: "Impermeabilización 6" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/59349f1b-8d7a-4623-8bba-a8112205d5e1/AB4772DB-DB4F-487A-BBA7-1606C1B2F47B.JPG?format=1500w", alt: "Impermeabilización 7" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/cab43eca-8a23-492b-98f3-a9a52fc00810/IMG_4123.jpeg?format=1500w", alt: "Impermeabilización 8" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/8ba06dc9-064e-493e-a7d8-3539e08be36a/B20DEF7E-30FD-4BDD-A2EF-4DC72E63E5A8.poster.JPG?format=1500w", alt: "Impermeabilización 9" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/13949bcd-a123-4b19-be24-0d59daafd014/C4EC2C3C-3B86-45A6-A89B-0928035E94BD.poster.JPG?format=1500w", alt: "Impermeabilización 10" },
      { src: "https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/8f104e3b-115a-4d32-9f5b-92d2d6ea345b/719D4CBA-1190-48C1-B0CA-7639C60EEA38.JPG?format=1500w", alt: "Impermeabilización 11" },
    ],
  },
];

export const getAlbum = (slug) => albums.find((a) => a.slug === slug);
