"use client";

import { useEffect, useRef, useState } from "react";

const NOTA = "https://www.lacapital.com.ar/la-region/agroactivauna-vidriera-que-laspymes-santafesinas-muestren-innovacion-y-conquisten-nuevos-mercados-n10263603.html";
const INTERVALO = 5000;

const fotos = [
  { src: "/assets/nosotros-kubrex.webp", alt: "Caja de pick-up con recubrimiento de poliurea frente al cartel de KUBREX", etiqueta: "FOTO TOMADA EN AGROACTIVA", titulo: "Leé la nota en La Capital →", enlace: NOTA },
  { src: "/assets/nosotros-rhino-planta.webp", alt: "Equipo de KUBREX en el depósito de Rhino Linings, entre tambores de producto", etiqueta: "VISITA A RHINO LININGS", titulo: "En la planta de nuestro proveedor" },
  { src: "/assets/nosotros-rhino-oficina.webp", alt: "Dos integrantes de KUBREX frente al cartel de Rhino Linings", etiqueta: "VISITA A RHINO LININGS", titulo: "Aplicadores oficiales en Argentina", vertical: true }
];

export default function NosotrosCarousel() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);

  const ir = (i) => {
    const track = trackRef.current;
    const n = (i + fotos.length) % fotos.length;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: n * track.clientWidth, behavior: suave ? "smooth" : "auto" });
  };

  // las fotos empiezan a pasar recién cuando el carrusel está en pantalla
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= 0.7), { threshold: 0.7 });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || pausa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => ir(actual + 1), INTERVALO);
    return () => clearTimeout(id);
  }, [actual, pausa, visible]);

  return (
    <div ref={rootRef} className="about-visual about-carousel" role="group" aria-roledescription="carrusel" aria-label="Fotos de KUBREX"
      onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)} onBlur={() => setPausa(false)}>
      <div className="about-track" ref={trackRef}
        onScroll={(e) => setActual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {fotos.map((f, i) => (
          <figure className={`about-slide${f.vertical ? " about-slide--vertical" : ""}`} key={f.src} aria-hidden={i !== actual}
            style={f.vertical ? { "--bg": `url(${f.src})` } : undefined}>
            <img src={f.src} alt={f.alt} loading="lazy" />
            {f.enlace ? (
              <a className="about-visual-caption" href={f.enlace} target="_blank" rel="noopener noreferrer" tabIndex={i === actual ? 0 : -1}>
                <span>{f.etiqueta}</span><strong>{f.titulo}</strong>
              </a>
            ) : (
              <figcaption className="about-visual-caption"><span>{f.etiqueta}</span><strong>{f.titulo}</strong></figcaption>
            )}
          </figure>
        ))}
      </div>
      <div className="about-controls">
        {fotos.map((f, i) => (
          <button type="button" key={f.src} className={`about-dot${i === actual ? " is-active" : ""}`} aria-label={`Ver foto ${i + 1}`} aria-current={i === actual} onClick={() => ir(i)} />
        ))}
      </div>
    </div>
  );
}
