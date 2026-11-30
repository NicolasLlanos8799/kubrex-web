import Script from "next/script";

export default function HomePage() {
  return (
    <>
      <div className="loader" id="loader" role="status" aria-label="KUBREX, cargando">
          <div className="loader-logo">
            <img className="loader-ghost" src="/assets/wordmark.png" alt="" aria-hidden="true" />
            <img className="loader-fill" src="/assets/wordmark.png" alt="" aria-hidden="true" />
          </div>
          <span className="loader-line" aria-hidden="true"></span>
        </div>

        <header className="site-header">
          <div className="header-inner">
            <a className="brand" href="#inicio" aria-label="KUBREX, inicio">
              <img src="/assets/wordmark.png" alt="KUBREX" />
            </a>

            <nav className="desktop-nav" aria-label="Navegación principal">
              <a href="#soluciones">Soluciones <span className="chevron" aria-hidden="true">⌄</span></a>
              <a href="#tecnologia">Tecnología</a>
              <a href="#proyectos">Proyectos</a>
              <a href="#nosotros">Nosotros</a>
            </nav>

            <a className="header-cta" href="#contacto">
              <span className="cta-full">Solicitar asesoramiento <svg className="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
              <span className="cta-short">Contactar</span>
            </a>

            <button className="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-nav">
              <span></span><span></span><span></span>
            </button>
          </div>

          <nav className="mobile-nav" id="mobile-nav" aria-label="Navegación móvil" hidden>
            <a href="#soluciones">Soluciones</a>
            <a href="#tecnologia">Tecnología</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Solicitar asesoramiento <svg className="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></a>
          </nav>
        </header>

        <main>
          <div className="hero-scroll">
          <section className="hero" id="inicio" aria-labelledby="hero-title">
            <picture className="hero-media">
              <source media="(max-width: 820px)" srcSet="/assets/hero-mobile.webp" />
              <img className="hero-image" src="/assets/kubrex-hero.webp" alt="Aplicación profesional de recubrimiento de poliurea sobre una superficie industrial" />
            </picture>
            <video className="hero-video" muted playsInline preload="none" tabIndex="-1" aria-hidden="true"
              data-mp4="/assets/hero-spray.mp4" data-webm="/assets/hero-spray.webm"></video>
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
                  <a className="hero-link" href="#soluciones">
                    <span className="arrow-circle" aria-hidden="true"><svg className="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
                    <span>Conocé nuestras soluciones</span>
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

          <section className="applications" id="soluciones" aria-labelledby="applications-title">
            <div className="applications-inner">
              <div className="applications-heading">
                <div className="applications-intro">
                  <span className="section-kicker"><span className="kicker-line"></span> SOLUCIONES</span>
                  <h2 id="applications-title">Nuestras<br /><span>soluciones</span></h2>
                </div>
                <p className="applications-lead">Recubrimientos de poliuretano para proteger, reforzar y extender la vida útil de tus equipos y superficies.</p>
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
                  <span className="application-arrow" aria-hidden="true"><svg className="arr" viewBox="0 0 24 24"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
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
                  <span className="application-arrow" aria-hidden="true"><svg className="arr" viewBox="0 0 24 24"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
                </a>

                <a className="application-card application-card--small application-card--roofs" href="https://www.kubrex.com.ar/aplicaciones/impermeabilizacion-techos" target="_blank" rel="noopener">
                  <img src="/assets/soluciones/solucion-techos.webp" alt="Techo industrial impermeabilizado con poliurea" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">03 <span>/ IMPERMEABILIZACIÓN</span></span>
                    <span className="application-title">Techos y cubiertas</span>
                    <span className="application-description">Protección continua contra filtraciones y desgaste.</span>
                  </span>
                  <span className="application-arrow" aria-hidden="true"><svg className="arr" viewBox="0 0 24 24"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
                </a>

                <a className="application-card application-card--small application-card--heavy" href="https://www.kubrex.com.ar/aplicaciones/hidrogruas-bateas-volcadores" target="_blank" rel="noopener">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/bd74d031-e2ce-417a-bccd-4fb1b1cc91ab/E0798E61-3B56-4890-AACD-E4B1C16ACAC1.JPG" alt="Camión volcador con caja volcadora negra al atardecer" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">04 <span>/ CAMIONES Y EQUIPOS</span></span>
                    <span className="application-title">Volcadores e hidrogrúas</span>
                    <span className="application-description">Recubrimiento de alta resistencia para el trabajo pesado.</span>
                  </span>
                  <span className="application-arrow" aria-hidden="true"><svg className="arr" viewBox="0 0 24 24"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
                </a>

                <a className="application-card application-card--small application-card--industrial" href="https://www.kubrex.com.ar/aplicaciones/sinfines-cementado-antidesgaste" target="_blank" rel="noopener">
                  <img src="https://raw.githubusercontent.com/NicolasLlanos8799/kubrex-web/main/imagenes/Sinf%C3%ADn%20industrial%20negro%20con%20reflejos%20dorados.png" alt="Componente industrial con recubrimiento antidesgaste" loading="lazy" />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">05 <span>/ EQUIPOS INDUSTRIALES</span></span>
                    <span className="application-title">Tolvas, bateas y mixers</span>
                    <span className="application-description">Recubrimiento antidesgaste para transporte y procesamiento de materiales.</span>
                  </span>
                  <span className="application-arrow" aria-hidden="true"><svg className="arr" viewBox="0 0 24 24"><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/></svg></span>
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
                <span className="section-kicker"><span className="kicker-line"></span> TECNOLOGÍA Y DESEMPEÑO</span>
                <span className="technology-edition">KUBREX / RHINO LININGS</span>
              </div>

              <div className="technology-layout">
                <div className="technology-copy">
                  <h2 id="technology-title">NO ES SOLO<br />UN <span>RECUBRIMIENTO.</span></h2>
                  <p className="technology-intro">Es una barrera de protección de alto desempeño. KUBREX trabaja con tecnología de poliurea Rhino Linings para crear recubrimientos diseñados para superficies que necesitan soportar condiciones exigentes.</p>
                  <a className="technology-link" href="#contacto">
                    <span className="technology-link-icon" aria-hidden="true">↗</span>
                    <span>Hablemos de tu proyecto</span>
                  </a>
                </div>

                <div className="technology-visual">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/59e2d5e7-4e26-4026-9a39-06fd51b03a8f/00609269-51CA-465E-8BCF-F148FFB19A75_1_102_o.jpeg" alt="Superficie de carga protegida con recubrimiento Rhino Linings" loading="lazy" />
                  <div className="technology-visual-shade"></div>
                  <div className="technology-stamp">
                    <span>TECNOLOGÍA</span>
                    <strong>RHINO<br />LININGS</strong>
                    <span>POLIUREA DE ALTO DESEMPEÑO</span>
                  </div>
                  <span className="technology-visual-caption">PROTECCIÓN APLICADA A LA SUPERFICIE</span>
                </div>
              </div>

              <div className="technology-features">
                <article className="technology-feature">
                  <span className="technology-feature-number">01</span>
                  <div>
                    <h3>RESISTENCIA</h3>
                    <p>Protección frente al desgaste, la abrasión y los impactos del uso intensivo.</p>
                  </div>
                </article>
                <article className="technology-feature">
                  <span className="technology-feature-number">02</span>
                  <div>
                    <h3>APLICACIÓN CONTINUA</h3>
                    <p>Una membrana uniforme, sin juntas, para cubrir y proteger la superficie.</p>
                  </div>
                </article>
                <article className="technology-feature">
                  <span className="technology-feature-number">03</span>
                  <div>
                    <h3>CURADO RÁPIDO</h3>
                    <p>La poliurea aplicada con equipos especializados cura en segundos.</p>
                  </div>
                </article>
              </div>

              <p className="technology-note">El sistema y la preparación se definen según el tipo de superficie y las condiciones de cada proyecto.</p>
            </div>
          

      <div className="process" id="proceso" aria-labelledby="process-title">
            <div className="process-inner">
              <div className="process-heading">
                <div>
                  <span className="section-kicker"><span className="kicker-line"></span> EL PROCESO KUBREX</span>
                  <h2 id="process-title">PRECISIÓN EN<br /><span>CADA ETAPA.</span></h2>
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
                    <h3>PREPARAR<br />LA SUPERFICIE.</h3>
                    <p>Se limpia y acondiciona la superficie para favorecer la adherencia del recubrimiento.</p>
                  </div>
                  <span className="process-step-index">01 — 03</span>
                </article>

                <article className="process-step process-step--featured">
                  <div className="process-step-top">
                    <span className="process-number">02</span>
                    <span className="process-step-label">APLICACIÓN</span>
                  </div>
                  <div className="process-step-body">
                    <h3>APLICAR CON<br />EQUIPO ESPECIALIZADO.</h3>
                    <p>La poliurea se proyecta en caliente y a alta presión para formar una capa continua y uniforme.</p>
                  </div>
                  <span className="process-step-index">02 — 03</span>
                </article>

                <article className="process-step">
                  <div className="process-step-top">
                    <span className="process-number">03</span>
                    <span className="process-step-label">RESULTADO</span>
                  </div>
                  <div className="process-step-body">
                    <h3>PROTEGER.<br />SEGUIR TRABAJANDO.</h3>
                    <p>El material cura en segundos y la superficie puede quedar lista en pocas horas, según el sistema aplicado.</p>
                  </div>
                  <span className="process-step-index">03 — 03</span>
                </article>
              </div>

              <div className="process-bottom">
                <span className="process-bottom-mark">K /</span>
                <p>UN PROCESO PROFESIONAL.<br /><strong>UNA PROTECCIÓN DURADERA.</strong></p>
                <a href="#contacto" className="process-cta">CONSULTÁ POR TU PROYECTO <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
      </section>

          <section className="projects" id="proyectos" aria-labelledby="projects-title">
            <div className="projects-inner">
              <div className="projects-heading">
                <div>
                  <span className="section-kicker"><span className="kicker-line"></span> TRABAJOS Y APLICACIONES</span>
                  <h2 id="projects-title">PROTECCIÓN<br /><span>EN ACCIÓN.</span></h2>
                </div>
                <p className="projects-lead">Soluciones aplicadas a superficies reales y entornos de trabajo exigentes. Cada proyecto parte de entender qué necesita protegerse.</p>
              </div>

              <div className="projects-showcase">
                <article className="project-feature">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/59e2d5e7-4e26-4026-9a39-06fd51b03a8f/00609269-51CA-465E-8BCF-F148FFB19A75_1_102_o.jpeg" alt="Camión utilitario con superficie de carga protegida con Rhino Linings" loading="lazy" />
                  <div className="project-image-shade"></div>
                  <div className="project-feature-content">
                    <span className="project-tag">01 / TRANSPORTE</span>
                    <h3>LISTO PARA<br />EL TRABAJO.</h3>
                    <p>Recubrimiento de alta resistencia para superficies de carga de vehículos utilitarios.</p>
                  </div>
                  <span className="project-photo-index">KUBREX — RHINO LININGS</span>
                </article>

                <div className="projects-side">
                  <article className="project-secondary project-secondary--agro">
                    <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/e09c5a3f-e53d-401f-b02d-a731e81c54af/IMG_3713.jpeg" alt="Aplicaciones KUBREX para el sector agroindustrial" loading="lazy" />
                    <div className="project-image-shade"></div>
                    <div className="project-secondary-content">
                      <span className="project-tag">02 / AGROINDUSTRIA</span>
                      <h3>EQUIPOS PARA<br />EL TRABAJO INTENSIVO.</h3>
                    </div>
                  </article>
                  <article className="project-secondary project-secondary--roof">
                    <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/e728285c-3d04-4de1-ac32-a2f7c1505734/IMG_1797.png" alt="Aplicación de recubrimiento impermeabilizante sobre cubierta" loading="lazy" />
                    <div className="project-image-shade"></div>
                    <div className="project-secondary-content">
                      <span className="project-tag">03 / CUBIERTAS</span>
                      <h3>PROTECCIÓN FRENTE<br />A LA HUMEDAD.</h3>
                    </div>
                  </article>
                </div>
              </div>

              <div className="projects-footer">
                <p>¿TENÉS UNA SUPERFICIE QUE NECESITA PROTECCIÓN?</p>
                <a href="#contacto">CONVERSEMOS SOBRE TU PROYECTO <span aria-hidden="true">↗</span></a>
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
                  <p className="about-intro">En KUBREX nos especializamos en recubrimientos de poliurea de alta resistencia para proteger, impermeabilizar y extender la vida útil de vehículos, maquinaria y estructuras.</p>
                  <p className="about-description">Trabajamos con tecnología internacional Rhino Linings y soluciones adaptadas a las exigencias de cada superficie y actividad.</p>
                </div>

                <div className="about-visual">
                  <img src="https://images.squarespace-cdn.com/content/v1/6897d2dc994d8c31d9e62655/e09c5a3f-e53d-401f-b02d-a731e81c54af/IMG_3713.jpeg" alt="Aplicaciones de recubrimiento KUBREX para el trabajo en el sector agroindustrial" loading="lazy" />
                  <div className="about-visual-overlay"></div>
                  <div className="about-visual-label">
                    <span>PROTECCIÓN DE ALTO DESEMPEÑO</span>
                    <strong>KUBREX</strong>
                  </div>
                </div>
              </div>

              <div className="about-credentials">
                <div className="about-credential">
                  <span className="about-credential-mark">01</span>
                  <div>
                    <h3>ESPECIALIZACIÓN</h3>
                    <p>Soluciones técnicas para vehículos, agroindustria, cubiertas y superficies industriales.</p>
                  </div>
                </div>
                <div className="about-credential">
                  <span className="about-credential-mark">02</span>
                  <div>
                    <h3>TECNOLOGÍA INTERNACIONAL</h3>
                    <p>Trabajamos con sistemas Rhino Linings para aplicaciones de protección de alto desempeño.</p>
                  </div>
                </div>
                <div className="about-credential">
                  <span className="about-credential-mark">03</span>
                  <div>
                    <h3>APLICADORES OFICIALES</h3>
                    <p>KUBREX es aplicador oficial de Rhino Linings en Argentina.</p>
                  </div>
                </div>
              </div>

              <div className="about-network">
                <span>UNA RED QUE CRECE</span>
                <p>¿Querés formar parte de nuestra red de aplicadores?</p>
                <a href="mailto:info@kubrex.com.ar?subject=Red%20de%20aplicadores%20KUBREX">SUMATE A KUBREX <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          

      <div className="contact" id="contacto" aria-labelledby="contact-title">
            <div className="contact-inner">
              <div className="contact-heading">
                <span className="section-kicker"><span className="kicker-line"></span> HABLEMOS DE TU PROYECTO</span>
                <h2 id="contact-title">¿QUÉ<br /><span>NECESITÁS</span><br />PROTEGER?</h2>
                <p>Contanos qué superficie querés proteger. Nuestro equipo puede orientarte para encontrar la solución adecuada.</p>
              </div>

              <div className="contact-content">
                <a className="contact-whatsapp" href="https://wa.me/5493424639391?text=Hola%20KUBREX%2C%20quiero%20consultar%20por%20un%20proyecto." target="_blank" rel="noopener noreferrer">
                  <span className="contact-whatsapp-copy">
                    <small>CONTACTO DIRECTO</small>
                    <strong>HABLEMOS POR WHATSAPP</strong>
                    <span>+54 9 342 463-9391</span>
                  </span>
                  <span className="contact-whatsapp-arrow" aria-hidden="true">↗</span>
                </a>

                <div className="contact-details">
                  <div className="contact-detail">
                    <span>EMAIL</span>
                    <a href="mailto:info@kubrex.com.ar">info@kubrex.com.ar</a>
                  </div>
                  <div className="contact-detail">
                    <span>UBICACIÓN</span>
                    <a href="https://www.google.com/maps/search/?api=1&query=San+Martin+3831%2C+Franck%2C+Santa+Fe%2C+Argentina" target="_blank" rel="noopener noreferrer">San Martín 3831<br />Franck, Santa Fe, Argentina ↗</a>
                  </div>
                  <div className="contact-detail">
                    <span>HORARIOS</span>
                    <p>Lunes a viernes<br />09:00 a 17:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </section>

          <footer className="site-footer">
            <div className="footer-main">
              <a className="footer-brand" href="#inicio" aria-label="KUBREX, volver al inicio">
                <img src="/assets/wordmark.png" alt="KUBREX" />
              </a>
              <p>RECUBRIMIENTOS DE ALTA RESISTENCIA<br />CON POLIUREA.</p>
              <nav className="footer-nav" aria-label="Navegación del pie">
                <a href="#soluciones">Soluciones</a>
                <a href="#tecnologia">Tecnología</a>
                <a href="#proyectos">Proyectos</a>
                <a href="#nosotros">Nosotros</a>
                <a href="#contacto">Contacto</a>
              </nav>
            </div>
            <div className="footer-bottom">
              <span>© <span id="current-year">2026</span> KUBREX. TODOS LOS DERECHOS RESERVADOS.</span>
              <a href="#inicio">VOLVER ARRIBA ↑</a>
            </div>
          </footer>
        </main>
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
