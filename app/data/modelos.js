/*
 * Páginas por modelo de camioneta (SEO). Contenido genérico y verificable: no se dan medidas
 * ni datos técnicos del vehículo. Reforzar con fotos reales de cada modelo cuando haya.
 */
export const modelos = [
  { slug: "hilux", nombre: "Toyota Hilux", album: "toyota-hilux",
    uso: "Es una de las pick-ups más usadas para trabajo rural y de obra, por eso su caja recibe cargas pesadas, herramientas y barro todos los días.",
    extra: "Tenemos un álbum con trabajos realizados en Hilux." },
  { slug: "ranger", nombre: "Ford Ranger", album: null,
    uso: "Muy elegida para trabajo y campo, la caja de la Ranger sufre golpes de carga, humedad y roce de herramientas.",
    extra: "Consultanos y te mostramos trabajos similares." },
  { slug: "amarok", nombre: "Volkswagen Amarok", album: null,
    uso: "Usada tanto para trabajo como para uso mixto, la Amarok suele pedir una protección que cuide la caja sin perder la terminación de la camioneta.",
    extra: "Consultanos por el acabado que mejor se adapta a tu uso." },
  { slug: "s10", nombre: "Chevrolet S10", album: null,
    uso: "Una pick-up de trabajo habitual en el campo y el transporte liviano, cuya caja se desgasta con la carga y la humedad.",
    extra: "Escribinos con fotos de tu S10 y te asesoramos." },
  { slug: "frontier", nombre: "Nissan Frontier", album: null,
    uso: "Camioneta mediana de uso mixto, cuya caja se expone a golpes, rayones y óxido con el tiempo.",
    extra: "Consultanos y coordinamos tu trabajo." },
  { slug: "f150-raptor", nombre: "Ford F150 Raptor", album: "f150-raptor",
    uso: "Una pick-up de alto desempeño cuya caja merece una protección acorde, resistente y con una terminación prolija.",
    extra: "Tenemos un álbum con trabajos realizados en F150 Raptor." },
];
export const getModelo = (slug) => modelos.find((m) => m.slug === slug);
