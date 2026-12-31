"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { aplicadores } from "../data/aplicadores";

const ARGENTINA = [[-55.1, -73.6], [-21.7, -53.6]];
const CITY_ZOOM = 11;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const consulta = (p) =>
  `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(`Hola ${p.nombre}, quiero consultar por un recubrimiento.`)}`;

const comoLlegar = (p) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.direccion}, ${p.ciudad}, ${p.provincia}, Argentina`)}`;

export default function Aplicadores() {
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const apiRef = useRef(null);
  const [activo, setActivo] = useState(null);

  useEffect(() => {
    let map;
    let io;
    let cancelled = false;
    const timers = [];

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapEl.current) return;

      map = L.map(mapEl.current, { zoomControl: false, scrollWheelZoom: false, zoomSnap: 0.25 });
      // arranca lejos (toda Sudamérica) para después acercarse a la Argentina completa
      map.setView([-30, -62], 2.5);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        className: "kx-tiles",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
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

      apiRef.current = {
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
          <h2 id="dealers-title">PUNTOS DE<br /><span>APLICACIÓN.</span></h2>
          <p>Elegí el punto más cercano para proteger tu camioneta, tu equipo o tu obra.</p>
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
