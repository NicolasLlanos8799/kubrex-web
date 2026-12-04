"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

// Franck, Santa Fe, Argentina (San Martín 3831). Adjust if the pin needs to be exact.
const PLACE = [-31.5833, -61.7833];
const ARGENTINA = { center: [-38.4, -64.5], zoom: 4 };
const FINAL_ZOOM = 16;

export default function LocationMap() {
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let map;
    let io;
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapEl.current) return;

      map = L.map(mapEl.current, {
        center: ARGENTINA.center,
        zoom: ARGENTINA.zoom,
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: true,
        zoomSnap: 0.25
      });
      mapRef.current = { map, L };

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);

      L.control.zoom({ position: "bottomright" }).addTo(map);

      const icon = L.divIcon({
        className: "map-pin",
        html: '<span class="map-pin-pulse"></span><span class="map-pin-dot"></span><span class="map-pin-label">KUBREX</span>',
        iconSize: [0, 0]
      });
      L.marker(PLACE, { icon, keyboard: false }).addTo(map);

      // Wheel zoom only after the visitor clicks the map (so page scrolling is not hijacked)
      map.on("click focus", () => map.scrollWheelZoom.enable());
      map.on("mouseout", () => map.scrollWheelZoom.disable());

      setReady(true);

      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            fly();
          }
        },
        { threshold: 0.45 }
      );
      io.observe(wrapRef.current);
    })();

    return () => {
      cancelled = true;
      if (io) io.disconnect();
      if (map) map.remove();
    };
  }, []);

  function fly() {
    const m = mapRef.current;
    if (!m) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      m.map.setView(PLACE, FINAL_ZOOM, { animate: false });
      return;
    }
    m.map.flyTo(PLACE, FINAL_ZOOM, { duration: 6, easeLinearity: 0.2 });
  }

  function replay() {
    const m = mapRef.current;
    if (!m) return;
    m.map.setView(ARGENTINA.center, ARGENTINA.zoom, { animate: false });
    setTimeout(fly, 350);
  }

  return (
    <div className="contact-map" ref={wrapRef}>
      <div className="contact-map-canvas" ref={mapEl} role="region" aria-label="Mapa con la ubicación de KUBREX en Franck, Santa Fe" />
      <div className="contact-map-bar">
        <span>FRANCK, SANTA FE · ARGENTINA</span>
        <div>
          <button type="button" onClick={replay} disabled={!ready}>REPETIR RECORRIDO</button>
          <a href="https://www.google.com/maps/search/?api=1&query=San+Martin+3831%2C+Franck%2C+Santa+Fe%2C+Argentina" target="_blank" rel="noopener noreferrer">CÓMO LLEGAR ↗</a>
        </div>
      </div>
    </div>
  );
}
