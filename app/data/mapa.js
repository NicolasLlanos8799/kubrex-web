// Mapa base oficial del Instituto Geográfico Nacional (oscurecido con CSS, ver .kx-tiles), igual
// en los dos mapas de la web: nombres en castellano e Islas Malvinas como corresponde. Sin clave.
export const MAPA_BASE = "https://wms.ign.gob.ar/geoserver/gwc/service/tms/1.0.0/capabaseargenmap@EPSG%3A3857@png/{z}/{x}/{-y}.png";
export const MAPA_CREDITO =
  '<a href="https://www.ign.gob.ar/AreaServicios/Argenmap/Introduccion" target="_blank" rel="noopener">Instituto Geográfico Nacional</a> + <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';

// Rótulo propio: a escala país el mapa base no escribe nombres. Se oculta al acercarse.
export function rotularMalvinas(L, map) {
  const icon = L.divIcon({ className: "kx-rotulo", iconSize: [120, 16], iconAnchor: [60, 0], html: "Islas Malvinas" });
  const rotulo = L.marker([-52.55, -59.4], { icon, interactive: false, keyboard: false });
  const actualizar = () => (map.getZoom() < 6 ? rotulo.addTo(map) : rotulo.remove());
  map.on("zoomend", actualizar);
  actualizar();
}
