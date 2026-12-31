import Wordmark from "./Wordmark";

/* Mismo navbar que el inicio (links, botón y menú móvil); los anclas apuntan al home. */
export default function SubHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="KUBREX, inicio">
          <Wordmark label="KUBREX" />
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="/#aplicaciones">Aplicaciones</a>
          <a href="/#tecnologia">Tecnología</a>
          <a href="/#nosotros">Nosotros</a>
          <a href="/trabajos">Trabajos</a>
          <a href="/#aplicadores">Aplicadores</a>
        </nav>

        <a className="header-login" href="/login"><svg className="login-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-3.7 3.9-5.6 7.5-5.6s6.6 1.9 7.5 5.6"/></svg><span>Ingresar</span></a>

        <a className="header-cta" href="/#contacto">
          <span className="cta-full">Contactanos</span>
          <span className="cta-short">Contactanos</span>
        </a>

        <button className="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-nav">
          <span></span><span></span><span></span>
        </button>
      </div>

      <nav className="mobile-nav" id="mobile-nav" aria-label="Navegación móvil" hidden>
        <a href="/#aplicaciones">Aplicaciones</a>
        <a href="/#tecnologia">Tecnología</a>
        <a href="/#nosotros">Nosotros</a>
        <a href="/trabajos">Trabajos</a>
        <a href="/#aplicadores">Aplicadores</a>
        <a href="/#contacto">Contactanos</a>
        <a className="mobile-login" href="/login"><svg className="login-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-3.7 3.9-5.6 7.5-5.6s6.6 1.9 7.5 5.6"/></svg><span>Ingresar</span></a>
      </nav>
    </header>
  );
}
