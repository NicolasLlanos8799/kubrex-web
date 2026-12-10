import Script from "next/script";
import LocationMap from "./components/LocationMap";
import Wordmark from "./components/Wordmark";
import { resumen, opiniones } from "./data/trabajos";

export default function HomePage() {
  return (
    <>
      <div className="loader" id="loader" role="status" aria-label="KUBREX, cargando">
          <div className="loader-logo">
            <Wordmark className="loader-ghost" />
            <Wordmark className="loader-fill" />
          </div>
        </div>

        <div className="scroll-progress" aria-hidden="true"></div>

        <header className="site-header">
          <div className="header-inner">
            <a className="brand" href="#inicio" aria-label="KUBREX, inicio">
              <Wordmark label="KUBREX" />
            </a>

            <nav className="desktop-nav" aria-label="Navegación principal">
              <a href="#aplicaciones">Aplicaciones</a>
              <a href="#tecnologia">Tecnología</a>
              <a href="#nosotros">Nosotros</a>
              <a href="#trabajos">Trabajos</a>
            </nav>

            <a className="header-cta" href="#contacto">
              <span className="cta-full">Contactanos</span>
              <span className="cta-short">Contactanos</span>
            </a>

            <button className="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-nav">
              <span></span><span></span><span></span>
            </button>
          </div>

          <nav className="mobile-nav" id="mobile-nav" aria-label="Navegación móvil" hidden>
            <a href="#aplicaciones">Aplicaciones</a>
            <a href="#tecnologia">Tecnología</a>
            <a href="#nosotros">Nosotros</a>
              <a href="#trabajos">Trabajos</a>
            <a href="#contacto">Contactanos</a>
          </nav>
        </header>

        <main>
          <div className="hero-scroll">
          <section className="hero" id="inicio" aria-labelledby="hero-title">
            <picture className="hero-media">
              <source media="(max-width: 820px)" srcSet="/assets/hero-mobile.webp" />
              <source media="(min-width: 821px)" srcSet="/assets/hero-desktop.webp" />
              <img className="hero-image" src="/assets/kubrex-hero.webp" alt="Aplicación profesional de recubrimiento de poliurea sobre una superficie industrial" />
            </picture>
            <video className="hero-video" muted playsInline preload="none" tabIndex="-1" aria-hidden="true"
              data-mp4="/assets/hero-spray.mp4" data-webm="/assets/hero-spray.webm"
              data-mp4-desktop="/assets/hero-spray-desktop.mp4" data-webm-desktop="/assets/hero-spray-desktop.webm"></video>
            <div className="hero-overlay" aria-hidden="true"></div>

            <div className="hero-inner">
              <h1 className="hero-headline">
                <span className="headline-primary">RECUBRIMIENTOS</span>
                <span className="headline-secondary"><span className="hl-a">DE ALTA</span> <span className="hl-b">RESISTENCIA</span></span>
                <span className="headline-accent">CON POLIUREA</span>
              </h1>

              <div className="hero-bottom">
                <div className="hero-copy">
                  <h2 id="hero-title" className="visually-hidden">Recubrimientos de alta resistencia con poliurea</h2>
                  <a className="hero-link" href="#aplicaciones">
                    <span>Conocé dónde lo aplicamos</span>
                  </a>
                </div>

                <p className="hero-description">
                  <span className="description-rule" aria-hidden="true"></span>
                  <span>Tecnología avanzada<br />para máxima protección<br />y durabilidad.</span>
                </p>
              </div>
            </div>
          </section>
          </div>

          <section className="applications" id="aplicaciones" aria-labelledby="applications-title">
            <div className="applications-inner">
              <div className="applications-heading">
                <div className="applications-intro">
                  <span className="section-kicker"><span className="kicker-line"></span> APLICACIONES</span>
                  <h2 id="applications-title">Dónde lo<br /><span>aplicamos</span></h2>
                </div>
                <p className="applications-lead">Del campo a la obra y a la ruta: los equipos y superficies donde trabajamos todos los días.</p>
              </div>

              <div className="applications-grid">
                <a className="application-card application-card--large application-card--agro" href="https://www.kubrex.com.ar/aplicaciones/autodescargable-antidesgaste" target="_blank" rel="noopener">
                  <img src="https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/Cosecha%20al%20atardecer%20con%20KUBREX.png" alt="Camioneta KUBREX junto a maquinaria agrícola" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">01 <span>/ AGROINDUSTRIA</span></span>
                    <span className="application-title">Maquinaria agrícola</span>
                    <span className="application-description">Tolvas, sinfines, autodescargables y equipos de alto desgaste.</span>
                  </span>
                </a>

                <a className="application-card application-card--large application-card--vehicles" href="https://www.kubrex.com.ar/aplicaciones/protector-caja-hilux" target="_blank" rel="noopener">
                  <span className="application-image-gallery" aria-label="Pick-ups y utilitarios: galería automática">
                    <img className="vehicle-slide vehicle-slide--1" src="https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/Pick-up%20oscura%20al%20atardecer.png" alt="Pick-up con caja protegida" loading="lazy" />
                    <img className="vehicle-slide vehicle-slide--2" src="https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/Camioneta%20plana%20bajo%20luz%20dorada.png" alt="Camioneta de trabajo" loading="lazy" />
                    <img className="vehicle-slide vehicle-slide--3" src="https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/Furgoneta%20blanca%20en%20garaje%20industrial%20al%20atardecer.png" alt="Furgoneta de trabajo" loading="lazy" />
                  </span>
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">02 <span>/ VEHÍCULOS DE TRABAJO</span></span>
                    <span className="application-title">Pick-ups y utilitarios</span>
                    <span className="application-description">Cajas de carga, furgones y flotas de uso intensivo.</span>
                  </span>
                </a>

                <a className="application-card application-card--small application-card--roofs" href="https://www.kubrex.com.ar/aplicaciones/impermeabilizacion-techos" target="_blank" rel="noopener">
                  <img src="/assets/soluciones/solucion-techos.webp" alt="Techo industrial impermeabilizado con poliurea" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">03 <span>/ CONSTRUCCIÓN</span></span>
                    <span className="application-title">Techos y cubiertas</span>
                    <span className="application-description">Protección continua contra filtraciones y desgaste.</span>
                  </span>
                </a>

                <a className="application-card application-card--small application-card--heavy" href="https://www.kubrex.com.ar/aplicaciones/hidrogruas-bateas-volcadores" target="_blank" rel="noopener">
                  <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3LmqSmQCW0ChedDbsb7zoEZlAOF/c4e627e8-3cc2-4296-b154-745870d9b87f.jpg" alt="Camión volcador con caja volcadora negra al atardecer" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">04 <span>/ CAMIONES Y EQUIPOS</span></span>
                    <span className="application-title">Volcadores e hidrogrúas</span>
                    <span className="application-description">Recubrimiento de alta resistencia para el trabajo pesado.</span>
                  </span>
                </a>

                <a className="application-card application-card--small application-card--industrial" href="https://www.kubrex.com.ar/aplicaciones/sinfines-cementado-antidesgaste" target="_blank" rel="noopener">
                  <img src="https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/Sinf%C3%ADn%20industrial%20negro%20con%20reflejos%20dorados.png" alt="Componente industrial con recubrimiento antidesgaste" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">05 <span>/ EQUIPOS INDUSTRIALES</span></span>
                    <span className="application-title">Tolvas, bateas y mixers</span>
                    <span className="application-description">Recubrimiento antidesgaste para transporte y procesamiento de materiales.</span>
                  </span>
                </a>

                <a className="application-card application-card--small application-card--raptor" href="https://www.kubrex.com.ar/aplicaciones/protector-caja-raptor" target="_blank" rel="noopener">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/f200e0c8-b655-4648-b2b9-f7f836b42db3/3B88BB44-3010-4A3B-8276-E87CB35B6B7B.JPG?format=1000w" alt="F150 Raptor" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">06</span>
                    <span className="application-title">F150 Raptor</span>
                  </span>
                </a>

                <a className="application-card application-card--small application-card--furgon" href="https://www.kubrex.com.ar/aplicaciones/proteccion-furgon-caja" target="_blank" rel="noopener">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/b739f75e-5df8-4959-a036-bcf3585dcac3/663BD9B9-B66A-48A2-9B6E-16B18854B6CF.JPG?format=1000w" alt="Furgón" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">07</span>
                    <span className="application-title">Furgón</span>
                  </span>
                </a>

                <a className="application-card application-card--small application-card--livianos" href="https://www.kubrex.com.ar/aplicaciones/mini-trucks-con-baranda-volcable" target="_blank" rel="noopener">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/a56d5211-6ee5-44d2-9a0b-501aff65bc05/C9565DD9-07E2-4810-8330-AFA9C048E286.JPG?format=1000w" alt="Camiones livianos baranda volcable" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">08</span>
                    <span className="application-title">Camiones livianos baranda volcable</span>
                  </span>
                </a>
              </div>
              <div className="applications-foot">
                <span>UNA SOLUCIÓN PARA CADA SUPERFICIE.</span>
                <span className="applications-foot-line"></span>
                <span>KUBREX <span aria-hidden="true">®</span></span>
              </div>
            </div>
          </section>

          <section className="technology" id="tecnologia" aria-labelledby="technology-title">
            <div className="technology-inner">
              <div className="technology-topline">
                <span className="section-kicker"><span className="kicker-line"></span> TECNOLOGÍA Y SOLUCIONES</span>
                <span className="technology-edition">KUBREX / RHINO LININGS</span>
              </div>

              <div className="technology-layout">
                <div className="technology-copy">
                  <h2 id="technology-title">NO ES SOLO<br />UN <span>RECUBRIMIENTO.</span></h2>
                  <p className="technology-intro">Es una barrera de protección de alto desempeño. KUBREX trabaja con tecnología de poliurea Rhino Linings para crear recubrimientos diseñados para superficies que necesitan soportar condiciones exigentes.</p>
                  <a className="technology-link" href="#contacto">
                    <span>Consultanos por tu camioneta o equipo</span>
                  </a>
                </div>

                <div className="technology-visual">
                  <img src="/assets/tecnologia-kubrex.webp" alt="Aplicador de KUBREX proyectando poliurea Rhino Linings sobre una cubierta" loading="lazy" />
                  <div className="technology-visual-shade"></div>
                  <div className="technology-stamp">
                    <img className="technology-logo" src="/assets/rhinolinings.webp" alt="Rhino Linings" loading="lazy" />
                  </div>
                  <span className="technology-visual-caption">PROTECCIÓN APLICADA A LA SUPERFICIE</span>
                </div>
              </div>

              <div className="technology-features technology-features--four" id="soluciones">
                <div className="technology-feature">
                  <span className="technology-feature-number">01</span>
                  <div>
                    <h3>Protección antidesgaste</h3>
                    <p>Una capa continua que resiste el roce de granos, piedra, arena y materiales pesados.</p>
                  </div>
                </div>
                <div className="technology-feature">
                  <span className="technology-feature-number">02</span>
                  <div>
                    <h3>Impermeabilización sin juntas</h3>
                    <p>Membrana continua, sin uniones ni costuras, contra filtraciones y humedad.</p>
                  </div>
                </div>
                <div className="technology-feature">
                  <span className="technology-feature-number">03</span>
                  <div>
                    <h3>Barrera anticorrosiva</h3>
                    <p>Aísla el metal del agua, los fertilizantes y los químicos que lo deterioran.</p>
                  </div>
                </div>
                <div className="technology-feature">
                  <span className="technology-feature-number">04</span>
                  <div>
                    <h3>Resistencia a impactos</h3>
                    <p>Absorbe golpes y deja una superficie antideslizante, segura para la carga y el trabajo.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="process" id="proceso" aria-labelledby="process-title">
            <div className="process-inner">
              <div className="process-heading">
                <div>
                  <span className="section-kicker"><span className="kicker-line"></span> EL PROCESO KUBREX</span>
                  <h2 id="process-title"><span className="ln"><span>PRECISIÓN EN</span></span><span className="ln"><span className="gray">CADA ETAPA.</span></span></h2>
                </div>
                <p className="process-lead">El resultado empieza mucho antes de aplicar el producto. Cada etapa es importante para lograr una superficie correctamente preparada y protegida.</p>
              </div>

              <div className="process-sequence">
                <article className="process-step">
                  <div className="process-step-top">
                    <span className="process-number">01</span>
                    <span className="process-step-label">PREPARACIÓN</span>
                  </div>
                  <div className="process-step-body">
                    <h3><span className="ln"><span>PREPARAR</span></span><span className="ln"><span>LA SUPERFICIE.</span></span></h3>
                    <p>Se limpia y acondiciona la superficie para favorecer la adherencia del recubrimiento.</p>
                  </div>
                </article>

                <article className="process-step process-step--featured">
                  <div className="process-step-top">
                    <span className="process-number">02</span>
                    <span className="process-step-label">APLICACIÓN</span>
                  </div>
                  <div className="process-step-body">
                    <h3><span className="ln"><span>APLICAR CON</span></span><span className="ln"><span>EQUIPO ESPECIALIZADO.</span></span></h3>
                    <p>La poliurea se proyecta en caliente y a alta presión para formar una capa continua y uniforme.</p>
                  </div>
                </article>

                <article className="process-step">
                  <div className="process-step-top">
                    <span className="process-number">03</span>
                    <span className="process-step-label">RESULTADO</span>
                  </div>
                  <div className="process-step-body">
                    <h3><span className="ln"><span>PROTEGER.</span></span><span className="ln"><span>SEGUIR TRABAJANDO.</span></span></h3>
                    <p>El material cura en segundos y la superficie puede quedar lista en pocas horas, según el sistema aplicado.</p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="about" id="nosotros" aria-labelledby="about-title">
            <div className="about-inner">
              <div className="about-topline">
                <span className="section-kicker"><span className="kicker-line"></span> SOBRE KUBREX</span>
                <span className="about-location">FRANCK / SANTA FE / ARGENTINA</span>
              </div>

              <div className="about-layout">
                <div className="about-copy">
                  <h2 id="about-title">PROTEGEMOS<br /><span>LO QUE</span><br />HACE AVANZAR<br />TU TRABAJO.</h2>
                  <p className="about-intro">En KUBREX nos especializamos en recubrimientos de poliurea de alta resistencia para proteger, impermeabilizar y extender la vida útil de vehículos, maquinaria y estructuras. Somos aplicadores oficiales de Rhino Linings en Argentina.</p>
                </div>

                <div className="about-visual">
                  <img src="/assets/nosotros-kubrex.webp" alt="Caja de pick-up con recubrimiento de poliurea frente al cartel de KUBREX" loading="lazy" />
                  <div className="about-visual-overlay"></div>
                  <a className="about-visual-caption" href="https://www.lacapital.com.ar/la-region/agroactivauna-vidriera-que-laspymes-santafesinas-muestren-innovacion-y-conquisten-nuevos-mercados-n10263603.html" target="_blank" rel="noopener noreferrer">
                    <span>FOTO TOMADA EN AGROACTIVA</span>
                    <strong>Leé la nota en La Capital →</strong>
                  </a>
                </div>
              </div>

              <div className="network">
                <div className="network-copy">
                  <span className="section-kicker"><span className="kicker-line"></span> UNA RED QUE CRECE</span>
                  <h3><span className="ln"><span>¿QUERÉS FORMAR</span></span><span className="ln"><span>PARTE DE NUESTRA</span></span><span className="ln"><span className="gray">RED DE APLICADORES?</span></span></h3>
                </div>
                <a className="network-cta" href="mailto:info@kubrex.com.ar?subject=Red%20de%20aplicadores%20KUBREX"><span>SUMATE A KUBREX</span></a>
              </div>
            </div>
          </section>

          <section className="proof" id="trabajos" aria-labelledby="proof-title">
            <div className="proof-inner">
              <div className="proof-heading">
                <span className="section-kicker"><span className="kicker-line"></span> TRABAJOS Y OPINIONES</span>
                <h2 id="proof-title">LO QUE DICEN<br /><span>NUESTROS CLIENTES.</span></h2>
              </div>

              <div className="proof-layout">
                <a className="proof-count" href="/trabajos" aria-label="Ver nuestros trabajos">
                  <span className="proof-number">{resumen.mostrarMas ? "+" : ""}{resumen.totalTrabajos}</span>
                  <span className="proof-label">TRABAJOS REALIZADOS</span>
                  {resumen.puntaje ? <span className="proof-rating"><span aria-hidden="true">★★★★★</span> {resumen.puntaje.toString().replace(".", ",")} de valoración</span> : null}
                  <span className="proof-more">Ver nuestros trabajos <span aria-hidden="true">→</span></span>
                </a>

                <div className="proof-reviews">
                  {opiniones.map((o, i) => (
                    <figure className="proof-review" key={i}>
                      <blockquote>“{o.texto}”</blockquote>
                      <figcaption><strong>{o.nombre}</strong><span>{o.detalle}</span></figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="contact" id="contacto" aria-labelledby="contact-title">
            <div className="contact-inner">
              <div className="contact-heading">
                <span className="section-kicker"><span className="kicker-line"></span> ACERCATE A KUBREX</span>
                <h2 id="contact-title">¿QUÉ<br /><span>NECESITÁS</span><br />PROTEGER?</h2>
                <p>Traé tu camioneta, tu equipo o tu maquinaria. Escribinos para coordinar y te orientamos sobre la solución adecuada.</p>

                <a className="contact-whatsapp" href="https://wa.me/5493424639391?text=Hola%20KUBREX%2C%20quiero%20consultar%20por%20un%20recubrimiento%20para%20mi%20camioneta%20o%20equipo." target="_blank" rel="noopener noreferrer">
                  <span className="contact-whatsapp-copy">
                    <small>CONTACTO DIRECTO</small>
                    <strong>ESCRIBINOS POR WHATSAPP</strong>
                    <span>+54 9 342 463-9391</span>
                  </span>
                  
                </a>
              </div>

              <div className="contact-card">
                <span className="contact-card-title">DÓNDE ENCONTRARNOS</span>
                <div className="contact-detail">
                  <span>UBICACIÓN</span>
                  <a href="https://www.google.com/maps/search/?api=1&query=San+Martin+3831%2C+Franck%2C+Santa+Fe%2C+Argentina" target="_blank" rel="noopener noreferrer">San Martín 3831<br />Franck, Santa Fe, Argentina</a>
                </div>
                <div className="contact-detail">
                  <span>HORARIOS</span>
                  <p>Lunes a viernes<br />09:00 a 17:00</p>
                </div>
                <div className="contact-detail">
                  <span>EMAIL</span>
                  <a href="mailto:info@kubrex.com.ar">info@kubrex.com.ar</a>
                </div>
              </div>

              <LocationMap />
            </div>
          </section>

          <footer className="site-footer">
            <div className="footer-main">
              <a className="footer-brand" href="#inicio" aria-label="KUBREX, volver al inicio">
                <Wordmark label="KUBREX" />
              </a>
              <p>RECUBRIMIENTOS DE ALTA RESISTENCIA<br />CON POLIUREA.</p>
              <nav className="footer-nav" aria-label="Navegación del pie">
                <a href="#aplicaciones">Aplicaciones</a>
                <a href="#tecnologia">Tecnología</a>
                <a href="#nosotros">Nosotros</a>
              <a href="#trabajos">Trabajos</a>
                <a href="#contacto">Contacto</a>
              </nav>
            </div>
            <div className="footer-bottom">
              <span>© <span id="current-year">2026</span> KUBREX. TODOS LOS DERECHOS RESERVADOS.</span>
              <a href="#inicio">VOLVER ARRIBA</a>
            </div>
          </footer>
        </main>
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
