"use client";

import { useMemo, useState } from "react";

export default function TrabajosExplorer({ items }) {
  const grupos = useMemo(() => ["Todos", ...new Set(items.map((i) => i.grupo))], [items]);
  const [grupo, setGrupo] = useState("Todos");
  const visibles = grupo === "Todos" ? items : items.filter((i) => i.grupo === grupo);

  return (
    <>
      <div className="tw-filters" role="group" aria-label="Filtrar trabajos por categoría">
        {grupos.map((g) => (
          <button key={g} type="button" className="tw-chip" aria-pressed={g === grupo} onClick={() => setGrupo(g)}>
            {g}
            <span>{g === "Todos" ? items.length : items.filter((i) => i.grupo === g).length}</span>
          </button>
        ))}
      </div>

      <div className="tr-list" key={grupo}>
        {visibles.map((a, i) => (
          <a key={a.slug} className="tr-row" href={`/trabajos/${a.slug}`} style={{ "--i": i }}>
            <span className="tr-text">
              <small>{a.grupo}</small>
              <strong>{a.nombre}</strong>
              <span className="tr-meta">
                <span>{a.fotos} {a.fotos === 1 ? "foto" : "fotos"}</span>
                <i aria-hidden="true"></i>
                <span className="tr-view">Ver álbum</span>
              </span>
            </span>
            <span className="tr-strip" aria-hidden="true">
              {a.muestras.map((src, k) => (
                <img key={k} src={src} alt="" loading={i < 3 ? "eager" : "lazy"} />
              ))}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
