import Wordmark from "./Wordmark";

export default function SubHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="KUBREX, inicio">
          <Wordmark label="KUBREX" />
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="/#soluciones">Soluciones</a>
          <a href="/#aplicaciones">Aplicaciones</a>
          <a href="/#nosotros">Nosotros</a>
          <a href="/trabajos">Trabajos</a>
        </nav>
        <a className="header-cta" href="/#contacto">
          <span className="cta-full">Contactanos</span>
          <span className="cta-short">Contactanos</span>
        </a>
      </div>
    </header>
  );
}
