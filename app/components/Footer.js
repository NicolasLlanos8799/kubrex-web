import Wordmark from "./Wordmark";

const MAPS = "https://www.google.com/maps/search/?api=1&query=San+Martin+3831%2C+Franck%2C+Santa+Fe%2C+Argentina";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-lead">
          <a className="footer-brand" href="/#inicio" aria-label="KUBREX, volver al inicio">
            <Wordmark label="KUBREX" />
          </a>
          <p className="footer-statement">
            Recubrimientos de <span>alta resistencia</span> con poliurea.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Navegación del pie">
          <a href="/#aplicaciones"><i>01</i>Aplicaciones</a>
          <a href="/#tecnologia"><i>02</i>Tecnología</a>
          <a href="/#nosotros"><i>03</i>Nosotros</a>
          <a href="/#trabajos"><i>04</i>Trabajos</a>
          <a href="/#contacto"><i>05</i>Contacto</a>
        </nav>
      </div>

      <div className="footer-info">
        <div className="footer-cell">
          <span>UBICACIÓN</span>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">San Martín 3831<br />Franck, Santa Fe</a>
        </div>
        <div className="footer-cell">
          <span>EMAIL</span>
          <a href="mailto:info@kubrex.com.ar">info@kubrex.com.ar</a>
        </div>
        <div className="footer-cell">
          <span>INSTAGRAM</span>
          <a href="https://www.instagram.com/kubrex.oficial/" target="_blank" rel="noopener noreferrer">@kubrex.oficial</a>
        </div>
        <div className="footer-cell">
          <span>HORARIOS</span>
          <p>Lunes a viernes<br />09:00 a 17:00</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© <span id="current-year">2026</span> KUBREX. TODOS LOS DERECHOS RESERVADOS.</span>
        <a className="footer-credit" href="https://www.weareleba.com" target="_blank" rel="noopener noreferrer">Desarrollado por <strong>We Are Leba</strong></a>
      </div>

      <Wordmark className="footer-watermark" />
    </footer>
  );
}
