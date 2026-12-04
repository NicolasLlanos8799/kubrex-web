"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

// Franck, Santa Fe, Argentina (San Martín 3831).
// TODO: replace with the exact coordinates of the shop (right click on Google Maps -> copy coordinates).
const PLACE = [-31.59, -61.4];
const ARGENTINA = { center: [-38.4, -64.5], zoom: 4 };
const FINAL_ZOOM = 17;
const FLY_SECONDS = 7.5;

const fmt = (v) => `${v < 0 ? "-" : ""}${Math.abs(v).toFixed(4)}°`;

export default function LocationMap() {
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const apiRef = useRef(null);
  const coordRef = useRef(null);
  const zoomRef = useRef(null);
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

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);
      L.control.zoom({ position: "bottomright" }).addTo(map);

      const icon = L.divIcon({
        className: "kx-marker",
        iconSize: [40, 52],
        iconAnchor: [20, 52],
        html:
          '<div class="kx-pin"><span class="kx-pulse"></span>' +
          '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 51C6 33 1 25 1 18a19 19 0 0 1 38 0c0 7-5 15-19 33z" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="20" cy="18" r="7" fill="#111"/></svg>' +
          '<div class="kx-card"><small>KUBREX</small><strong>San Martín 3831</strong><span>Franck, Santa Fe, Argentina</span></div></div>'
      });
      const marker = L.marker(PLACE, { icon, keyboard: false, interactive: false }).addTo(map);
      const pinEl = () => marker.getElement()?.querySelector(".kx-pin");

      const updateHud = () => {
        const c = map.getCenter();
        if (coordRef.current) coordRef.current.textContent = `${fmt(c.lat)}  ${fmt(c.lng)}`;
        if (zoomRef.current) zoomRef.current.textContent = `ZOOM ×${Math.round(Math.pow(2, map.getZoom() - ARGENTINA.zoom))}`;
      };
      map.on("move zoom", updateHud);
      updateHud();

      map.on("click focus", () => map.scrollWheelZoom.enable());
      map.on("mouseout", () => map.scrollWheelZoom.disable());

      apiRef.current = { map, pinEl };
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

  function setArrived(on) {
    const pin = apiRef.current?.pinEl();
    if (!pin) return;
    pin.classList.toggle("is-arrived", on);
    if (!on) pin.classList.remove("is-drop");
  }

  function fly() {
    const a = apiRef.current;
    if (!a) return;
    const { map, pinEl } = a;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const arrive = () => {
      const pin = pinEl();
      if (!pin) return;
      pin.classList.add("is-drop");
      setTimeout(() => pin.classList.add("is-arrived"), 650);
    };
    if (reduce) {
      map.setView(PLACE, FINAL_ZOOM, { animate: false });
      const pin = pinEl();
      if (pin) pin.classList.add("is-drop", "is-arrived");
      return;
    }
    map.once("moveend", arrive);
    map.flyTo(PLACE, FINAL_ZOOM, { duration: FLY_SECONDS, easeLinearity: 0.1 });
  }

  function replay() {
    const a = apiRef.current;
    if (!a) return;
    setArrived(false);
    a.map.setView(ARGENTINA.center, ARGENTINA.zoom, { animate: false });
    setTimeout(fly, 400);
  }

  return (
    <div className="contact-map" ref={wrapRef}>
      <div className="contact-map-canvas" ref={mapEl} role="region" aria-label="Mapa con la ubicación de KUBREX en Franck, Santa Fe" />
      <div className="contact-map-hud" aria-hidden="true">
        <small>COORDENADAS</small>
        <strong ref={coordRef} />
        <span ref={zoomRef} />
      </div>
      <div className="contact-map-bar">
        <span>FRANCK, SANTA FE · ARGENTINA</span>
        <div>
          <button type="button" onClick={replay} disabled={!ready}>REPETIR RECORRIDO</button>
          <a href="https://www.google.com/maps/search/?api=1&query=San+Martin+3831%2C+Franck%2C+Santa+Fe%2C+Argentina" target="_blank" rel="noopener noreferrer">CÓMO LLEGAR</a>
        </div>
      </div>
    </div>
  );
}
