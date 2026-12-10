import { notFound } from "next/navigation";
import Landing from "../../components/Landing";
import { modelos, getModelo } from "../../data/modelos";

export const generateStaticParams = () => modelos.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = getModelo(slug);
  if (!m) return {};
  const url = `/proteccion-caja/${m.slug}`;
  const title = `Protección de caja ${m.nombre} con poliurea (bedliner)`;
  const description = `Protegé la caja de tu ${m.nombre} con poliurea Rhino Linings: sin juntas, antideslizante y resistente a golpes y óxido. KUBREX, Franck, Santa Fe.`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: "website", url, title: `${title} | KUBREX`, description } };
}

export default async function ModeloPage({ params }) {
  const { slug } = await params;
  const m = getModelo(slug);
  if (!m) notFound();
  return (
    <Landing
      path={`/proteccion-caja/${m.slug}`}
      kicker="Cajas de pick-ups"
      h1={`Protección de caja ${m.nombre} con poliurea`}
      lead={`Un recubrimiento de poliurea para la caja de tu ${m.nombre}: una capa continua, sin juntas, que protege del óxido, los golpes y el desgaste.`}
      secciones={[
        { h: `Por qué proteger la caja de tu ${m.nombre}`, p: `${m.uso} Una caja sin protección se raya, se oxida y pierde valor de reventa. ${m.extra}` },
        { h: "Mejor que un protector de caja común", p: "Los bedliners de plástico o goma dejan juntas donde se acumulan humedad y suciedad. La poliurea se proyecta y se adhiere directamente al metal, sellando toda la superficie, incluidos cantos, esquinas y pasa-ruedas." },
        { h: "Cómo pedir tu presupuesto", p: `Escribinos por WhatsApp con el año de tu ${m.nombre} y fotos de la caja. Te asesoramos sobre la mejor solución.` },
      ]}
      puntos={["Sin juntas: no entra humedad ni suciedad", "Superficie antideslizante que sujeta la carga", "Resiste golpes, rayones y abrasión", "Barrera contra el óxido", "Se adapta a la forma exacta de la caja", "Fácil de limpiar"]}
      faqs={[
        { q: `¿Pueden proteger la caja de una ${m.nombre} usada?`, a: "Sí. Se prepara la superficie (limpieza, tratamiento del óxido y lijado) antes de aplicar." },
        { q: "¿Se pierde espacio en la caja?", a: "La poliurea forma una capa fina y pareja que copia la forma de la caja, sin restar espacio relevante." },
      ]}
      links={[
        { href: "/servicios/proteccion-caja-camioneta-poliurea", text: "Protección de caja de camioneta" },
        ...modelos.filter((o) => o.slug !== m.slug).slice(0, 3).map((o) => ({ href: `/proteccion-caja/${o.slug}`, text: `Caja ${o.nombre}` })),
        { href: "/poliurea-vs-bedliner-vs-pintura-anticorrosiva", text: "Poliurea vs bedliner vs pintura" },
      ]}
      linksTitulo="Más información"
      albumHref={m.album ? `/trabajos/${m.album}` : null}
      serviceName={`Protección de caja ${m.nombre} con poliurea`}
      area={{ "@type": "Country", name: "Argentina" }}
      waText={`Hola KUBREX, quiero consultar por la protección de caja de mi ${m.nombre}.`}
      breadcrumb={[{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }, { name: m.nombre, path: `/proteccion-caja/${m.slug}` }]}
    />
  );
}
