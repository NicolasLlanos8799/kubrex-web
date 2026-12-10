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

      <div className="tw-grid" key={grupo}>
        {visibles.map((a, i) => (
          <a key={a.slug} className="tw-card" href={`/trabajos/${a.slug}`} style={{ "--i": i }}>
            <img className="tw-img tw-img--a" src={a.portada} alt={`Álbum ${a.nombre}`} loading={i < 4 ? "eager" : "lazy"} />
            {a.segunda ? <img className="tw-img tw-img--b" src={a.segunda} alt="" loading="lazy" aria-hidden="true" /> : null}
            <span className="tw-shade" aria-hidden="true"></span>
            <span className="tw-index" aria-hidden="true">{String(a.n).padStart(2, "0")}</span>
            <span className="tw-info">
              <small>{a.grupo}</small>
              <strong>{a.nombre}</strong>
              <span className="tw-meta">
                <span>{a.fotos} {a.fotos === 1 ? "foto" : "fotos"}</span>
                <i aria-hidden="true"></i>
                <span className="tw-view">Ver álbum</span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
