// Puntos de aplicación de KUBREX. Para sumar o corregir uno, editar esta lista.
// Direcciones de Tucumán y Rosario según los perfiles verificados de Google; el resto, de
// https://www.kubrex.com.ar/mapa-de-aplicadores
// `coords` ubica el pin: es exacto en Franck y a nivel ciudad en el resto.
// `separar` corre el número unos píxeles para que no tape a los vecinos en la vista general.
export const aplicadores = [
  { id: "franck", nombre: "Kubrex Casa Central", direccion: "San Martín 3831", ciudad: "Franck", provincia: "Santa Fe", whatsapp: "5493424639391", coords: [-31.5715437, -60.9343338] },
  { id: "tucuman", nombre: "Kubrex Tucumán", direccion: "Paraguay 78", ciudad: "Yerba Buena", provincia: "Tucumán", whatsapp: "5493815013899", coords: [-26.816, -65.3] },
  { id: "rosario", nombre: "Kubrex Rosario", direccion: "J. A. Ramos 802", ciudad: "Rosario", provincia: "Santa Fe", whatsapp: "5493417566921", coords: [-32.95, -60.66], separar: [0, 10] },
  { id: "san-francisco", nombre: "Color Extremo", direccion: "Rosalía Pubill 1445", ciudad: "San Francisco", provincia: "Córdoba", whatsapp: "5493564665512", coords: [-31.43, -62.08], separar: [-20, -4] }
];
