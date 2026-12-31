"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { aplicadores } from "../data/aplicadores";
// contorno de Argentina e Islas Malvinas (Natural Earth, dominio público)
import contorno from "../data/argentina.json";

const ARGENTINA = [[-55.1, -73.6], [-21.7, -53.6]];
const CITY_ZOOM = 11;
const LIMITES = [[-62, -88], [-16, -42]];
const MUNDO = [[-85, -180], [85, -180], [85, 180], [-85, 180]];

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const consulta = (p) =>
  `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(`Hola ${p.nombre}, quiero consultar por un recubrimiento.`)}`;

const comoLlegar = (p) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.direccion}, ${p.ciudad}, ${p.provincia}, Argentina`)}`;

// destino sin origen: Google Maps arranca desde donde está la persona
const ruta = (p) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${p.direccion}, ${p.ciudad}, ${p.provincia}, Argentina`)}`;

// distancia en línea recta entre dos puntos [lat, lng], en km
const distancia = ([lat1, lon1], [lat2, lon2]) => {
  const rad = (g) => (g * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
};

export default function Aplicadores() {
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const apiRef = useRef(null);
  const [activo, setActivo] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [cercano, setCercano] = useState(null);
  const [aviso, setAviso] = useState("");

  const buscarCercano = () => {
    setAviso("");
    if (!navigator.geolocation) {
      setAviso("Tu navegador no permite obtener la ubicación. Elegí un punto de la lista.");
      return;
    }
    setBuscando(true);
    // la ubicación se usa solo en el navegador para calcular la distancia: no se envía ni se guarda
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const yo = [coords.latitude, coords.longitude];
        const [p] = aplicadores
          .map((a) => ({ ...a, km: distancia(yo, a.coords) }))
          .sort((a, b) => a.km - b.km);
        setBuscando(false);
        setCercano(p);
        apiRef.current?.near(p.id, yo);
      },
      (error) => {
        setBuscando(false);
        setAviso(
          error.code === error.PERMISSION_DENIED
            ? "No diste permiso de ubicación. Activalo en tu navegador o elegí un punto de la lista."
            : "No pudimos obtener tu ubicación. Probá de nuevo o elegí un punto de la lista."
        );
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  };

  useEffect(() => {
    let map;
    let io;
    let cancelled = false;
    const timers = [];

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapEl.current) return;

      map = L.map(mapEl.current, {
        zoomControl: false,
        scrollWheelZoom: false,
        zoomSnap: 0.25,
        minZoom: 3,
        maxBounds: LIMITES,
        maxBoundsViscosity: 1
      });
      // arranca un poco más lejos para después acercarse a la Argentina completa
      map.setView([-38.4, -63.6], 3);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        className: "kx-tiles",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
      // máscara: tapa todo lo que no es Argentina y dibuja su contorno
      const renderer = L.svg({ padding: 1 });
      L.polygon([MUNDO, ...contorno], { renderer, stroke: false, fillColor: "#111111", fillOpacity: 1, interactive: false }).addTo(map);
      L.polygon(contorno.map((anillo) => [anillo]), { renderer, color: "#ffffff", weight: 1.5, opacity: 0.85, fillColor: "#ffffff", fillOpacity: 0.07, interactive: false }).addTo(map);
      L.control.zoom({ position: "bottomright" }).addTo(map);
      map.on("click focus", () => map.scrollWheelZoom.enable());
      map.on("mouseout", () => map.scrollWheelZoom.disable());

      const markers = new Map();
      aplicadores.forEach((p, i) => {
        const icon = L.divIcon({
          className: "kx-point",
          iconSize: [34, 34],
          iconAnchor: [17 - (p.separar?.[0] ?? 0), 17 - (p.separar?.[1] ?? 0)],
          html: `<span class="kx-dot"><b>${i + 1}</b></span>`
        });
        const marker = L.marker(p.coords, { icon, title: `${p.nombre}, ${p.ciudad}` }).addTo(map);
        marker.bindTooltip(p.nombre, { direction: "top", offset: [0, -16], className: "kx-tip" });
        marker.on("click", () => apiRef.current.focus(p.id));
        markers.set(p.id, marker);
      });
      const dot = (id) => markers.get(id)?.getElement()?.querySelector(".kx-dot");

      const overview = (animate) => {
        const opts = { padding: [36, 36] };
        if (animate && !reduced()) map.flyToBounds(ARGENTINA, { ...opts, duration: 2.6 });
        else map.fitBounds(ARGENTINA, { ...opts, animate: false });
      };
      const showPoints = () =>
        aplicadores.forEach((p, i) => {
          timers.push(setTimeout(() => dot(p.id)?.classList.add("is-in"), reduced() ? 0 : 320 * i));
        });
      const select = (id) => {
        aplicadores.forEach((p) => dot(p.id)?.classList.toggle("is-active", p.id === id));
        setActivo(id);
      };

      let yoMarker;

      apiRef.current = {
        near(id, yo) {
          const p = aplicadores.find((a) => a.id === id);
          select(id);
          aplicadores.forEach((a) => dot(a.id)?.classList.add("is-in"));
          yoMarker?.remove();
          const icon = L.divIcon({ className: "kx-point", iconSize: [18, 18], iconAnchor: [9, 9], html: '<span class="kx-me"></span>' });
          yoMarker = L.marker(yo, { icon, keyboard: false }).addTo(map);
          yoMarker.bindTooltip("Vos", { direction: "top", offset: [0, -10], className: "kx-tip" });
          const opts = { padding: [60, 60], maxZoom: CITY_ZOOM };
          if (reduced()) map.fitBounds([yo, p.coords], { ...opts, animate: false });
          else map.flyToBounds([yo, p.coords], { ...opts, duration: 2.2 });
        },
        focus(id) {
          const p = aplicadores.find((a) => a.id === id);
          select(id);
          dot(id)?.classList.add("is-in");
          if (reduced()) map.setView(p.coords, CITY_ZOOM, { animate: false });
          else map.flyTo(p.coords, CITY_ZOOM, { duration: 2.2 });
        },
        all() {
          select(null);
          overview(true);
        }
      };

      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          if (!reduced()) map.once("moveend", showPoints);
          overview(true);
          if (reduced()) showPoints();
        },
        { threshold: 0.35 }
      );
      io.observe(wrapRef.current);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (io) io.disconnect();
      if (map) map.remove();
    };
  }, []);

  return (
    <section className="dealers" id="aplicadores" aria-labelledby="dealers-title">
      <div className="dealers-inner">
        <div className="dealers-heading">
          <span className="section-kicker"><span className="kicker-line"></span> APLICADORES</span>
          <h1 id="dealers-title">ENCONTRÁ UN APLICADOR<br /><span>KUBREX CERCA TUYO</span></h1>
          <p>Elegí el punto más cercano para proteger tu camioneta, tu equipo o tu obra.</p>
        </div>

        <div className="dealers-near">
          <button type="button" className="dealers-find" onClick={buscarCercano} disabled={buscando}>
            {buscando ? "BUSCANDO…" : "BUSCAR EL MÁS CERCANO A MÍ"}
          </button>
          <div aria-live="polite">
            {aviso ? <p className="dealers-warning">{aviso}</p> : null}
            {cercano && !aviso ? (
              <div className="dealers-result">
                <div>
                  <small>TU PUNTO MÁS CERCANO · A UNOS {Math.max(1, Math.round(cercano.km))} KM EN LÍNEA RECTA</small>
                  <strong>{cercano.nombre}</strong>
                  <span>{cercano.direccion}, {cercano.ciudad}, {cercano.provincia}</span>
                </div>
                <a href={ruta(cercano)} target="_blank" rel="noopener noreferrer">CÓMO LLEGAR</a>
              </div>
            ) : null}
          </div>
        </div>

        <div className="dealers-layout">
          <div className="dealers-map contact-map" ref={wrapRef}>
            <div className="dealers-canvas" ref={mapEl} role="region" aria-label="Mapa de Argentina con los puntos de aplicación de KUBREX" />
            <button type="button" className="dealers-all" onClick={() => apiRef.current?.all()} disabled={!activo}>
              VER TODO EL MAPA
            </button>
          </div>

          <ol className="dealers-list">
            {aplicadores.map((p, i) => (
              <li key={p.id} className={activo === p.id ? "is-active" : undefined}>
                <button type="button" aria-pressed={activo === p.id} onClick={() => apiRef.current?.focus(p.id)}>
                  <span className="dealers-number">{i + 1}</span>
                  <span>
                    <strong>{p.nombre}</strong>
                    <span>{p.direccion}<br />{p.ciudad}, {p.provincia}</span>
                  </span>
                </button>
                <div className="dealers-links">
                  <a href={consulta(p)} target="_blank" rel="noopener noreferrer">WHATSAPP</a>
                  <a href={comoLlegar(p)} target="_blank" rel="noopener noreferrer">CÓMO LLEGAR</a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
