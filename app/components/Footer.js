import Wordmark from "./Wordmark";

const WHATSAPP = "https://wa.me/5493424639391?text=Hola%20KUBREX%2C%20quiero%20consultar%20por%20un%20recubrimiento%20para%20mi%20camioneta%20o%20equipo.";
const MAPS = "https://www.google.com/maps/search/?api=1&query=San+Martin+3831%2C+Franck%2C+Santa+Fe%2C+Argentina";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-accent" aria-hidden="true"></div>
      <div className="footer-main">
        <a className="footer-brand" href="/#inicio" aria-label="KUBREX, volver al inicio">
          <Wordmark label="KUBREX" />
        </a>
        <nav className="footer-nav" aria-label="Navegación del pie">
          <a href="/#aplicaciones">Aplicaciones</a>
          <a href="/#tecnologia">Tecnología</a>
          <a href="/#nosotros">Nosotros</a>
          <a href="/#trabajos">Trabajos</a>
          <a href="/#contacto">Contacto</a>
        </nav>
        <a className="footer-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <span>Pedir presupuesto</span>
          <span className="footer-cta-arrow" aria-hidden="true">→</span>
        </a>
      </div>

      <div className="footer-info">
        <a href={MAPS} target="_blank" rel="noopener noreferrer">San Martín 3831, Franck, Santa Fe</a>
        <a href="mailto:info@kubrex.com.ar">info@kubrex.com.ar</a>
        <a href="https://www.instagram.com/kubrex.oficial/" target="_blank" rel="noopener noreferrer">@kubrex.oficial</a>
        <span>Lun a vie · 09:00 a 17:00</span>
      </div>

      <div className="footer-bottom">
        <span>© <span id="current-year">2026</span> KUBREX. TODOS LOS DERECHOS RESERVADOS.</span>
        <a className="footer-credit" href="https://www.weareleba.com" target="_blank" rel="noopener noreferrer">Desarrollado por <strong>We Are Leba</strong></a>
      </div>
    </footer>
  );
}
