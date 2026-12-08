"use client";

import { useCallback, useEffect, useState } from "react";

export default function Lightbox({ fotos, titulo }) {
  const [abierta, setAbierta] = useState(null);

  const cerrar = useCallback(() => setAbierta(null), []);
  const mover = useCallback(
    (d) => setAbierta((i) => (i === null ? i : (i + d + fotos.length) % fotos.length)),
    [fotos.length]
  );

  useEffect(() => {
    if (abierta === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [abierta, cerrar, mover]);

  return (
    <>
      <div className="gallery-grid">
        {fotos.map((f, i) => (
          <button key={f.src} type="button" className="gallery-item" onClick={() => setAbierta(i)} aria-label={`Ampliar foto ${i + 1} de ${titulo}`}>
            <img src={f.src} alt={f.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {abierta !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={titulo} onClick={cerrar}>
          <button type="button" className="lightbox-close" onClick={cerrar} aria-label="Cerrar">×</button>
          {fotos.length > 1 && (
            <>
              <button type="button" className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); mover(-1); }} aria-label="Foto anterior">‹</button>
              <button type="button" className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); mover(1); }} aria-label="Foto siguiente">›</button>
            </>
          )}
          <img src={fotos[abierta].src} alt={fotos[abierta].alt} onClick={(e) => e.stopPropagation()} />
          <span className="lightbox-count">{abierta + 1} / {fotos.length}</span>
        </div>
      )}
    </>
  );
}
