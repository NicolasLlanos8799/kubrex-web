import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-accent" aria-hidden="true"></div>
      <div className="footer-grid">
        <div className="footer-col footer-col--brand">
          <a className="footer-brand" href="/#inicio" aria-label="KUBREX, volver al inicio">
            <Wordmark label="KUBREX" />
          </a>
          <p className="footer-tagline">Recubrimientos de alta resistencia con poliurea.</p>
          <a className="footer-cta" href="https://wa.me/5493424639391?text=Hola%20KUBREX%2C%20quiero%20consultar%20por%20un%20recubrimiento%20para%20mi%20camioneta%20o%20equipo." target="_blank" rel="noopener noreferrer">
            <span>Pedir presupuesto</span>
            <span className="footer-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
    
        <nav className="footer-col" aria-label="Navegación del pie">
          <span className="footer-heading">EXPLORAR</span>
          <a href="/#aplicaciones">Aplicaciones</a>
          <a href="/#tecnologia">Tecnología</a>
          <a href="/#nosotros">Nosotros</a>
          <a href="/#trabajos">Trabajos</a>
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
