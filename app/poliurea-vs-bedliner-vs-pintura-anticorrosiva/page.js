import Landing from "../components/Landing";

const description = "Poliurea vs bedliner de plástico o goma vs pintura anticorrosiva: diferencias, ventajas y cuándo conviene cada una para camionetas, camiones y equipos.";
export const metadata = {
  title: "Poliurea vs bedliner vs pintura anticorrosiva",
  description,
  alternates: { canonical: "/poliurea-vs-bedliner-vs-pintura-anticorrosiva" },
  openGraph: { type: "article", url: "/poliurea-vs-bedliner-vs-pintura-anticorrosiva", title: "Poliurea vs bedliner vs pintura anticorrosiva | KUBREX", description },
};

export default function ComparativaPage() {
  return (
    <Landing
      path="/poliurea-vs-bedliner-vs-pintura-anticorrosiva"
      kicker="Guía comparativa"
      h1="Poliurea vs bedliner vs pintura anticorrosiva"
      lead="Tres formas de proteger la caja de una camioneta, un camión o un equipo. Te contamos en qué se diferencian para que elijas bien."
      secciones={[
        { h: "Poliurea", p: "Se proyecta y cura sobre el metal formando una capa gruesa, elástica y continua, sin juntas. Resiste golpes, abrasión, humedad y corrosión, y es la opción más duradera para trabajo exigente." },
        { h: "Bedliner de plástico o goma (protector que se apoya)", p: "Es una pieza que se coloca dentro de la caja. Es rápido de instalar, pero deja huecos donde se acumulan humedad y suciedad, y la chapa puede oxidarse por debajo sin que se note." },
        { h: "Pintura anticorrosiva", p: "Protege contra el óxido, pero forma una capa fina que se raya, se descascara con los golpes y la abrasión, y necesita retoques frecuentes en equipos de trabajo." },
        { h: "¿Cuál conviene?", p: "Para vehículos y equipos que trabajan todos los días, con carga, golpes y humedad, la poliurea es la opción que mejor combina protección y duración. Escribinos con fotos y te aconsejamos según tu caso." },
      ]}
      faqs={[
        { q: "¿La poliurea es mejor que la pintura anticorrosiva?", a: "Para uso exigente, sí: forma una capa mucho más gruesa y elástica, que resiste golpes y abrasión sin descascararse." },
        { q: "¿Puedo poner poliurea sobre un bedliner viejo?", a: "No: primero hay que retirarlo y preparar la superficie. Consultanos por tu caso." },
      ]}
      links={[
        { href: "/que-es-la-poliurea", text: "¿Qué es la poliurea?" },
        { href: "/servicios/proteccion-caja-camioneta-poliurea", text: "Protección de caja de camioneta" },
        { href: "/servicios/recubrimiento-antidesgaste-industrial-poliurea", text: "Recubrimiento antidesgaste industrial" },
      ]}
      linksTitulo="Más información"
      serviceName="Recubrimiento de poliurea"
      area={{ "@type": "Country", name: "Argentina" }}
      waText="Hola KUBREX, vi la comparativa y quiero consultar por poliurea."
      breadcrumb={[{ name: "Inicio", path: "/" }, { name: "Poliurea vs bedliner vs pintura anticorrosiva", path: "/poliurea-vs-bedliner-vs-pintura-anticorrosiva" }]}
    />
  );
}
