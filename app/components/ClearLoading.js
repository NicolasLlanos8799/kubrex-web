"use client";

import { useEffect } from "react";

// Las páginas internas no cargan main.js, que es quien quita la clase que bloquea el scroll.
export default function ClearLoading() {
  useEffect(() => {
    document.documentElement.classList.remove("is-loading");
  }, []);
  return null;
}
