import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="footer-brand" href="/#inicio" aria-label="KUBREX, volver al inicio">
          <Wordmark label="KUBREX" />
        </a>
        <nav className="footer-nav" aria-label="Navegación del pie">
          <a href="/#aplicaciones">Aplicaciones</a>
          <a href="/#tecnologia">Tecnología</a>
          <a href="/#nosotros">Nosotros</a>
          <a href="/#trabajos">Trabajos</a>
          <a href="/#aplicadores">Aplicadores</a>
          <a href="/#contacto">Contacto</a>
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© <span id="current-year">2026</span> KUBREX. TODOS LOS DERECHOS RESERVADOS.</span>
        <a className="footer-credit" href="https://www.weareleba.com" target="_blank" rel="noopener noreferrer">Desarrollado por <strong>We Are Leba</strong></a>
      </div>
    </footer>
  );
}
