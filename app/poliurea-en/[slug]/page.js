import { notFound } from "next/navigation";
import Landing from "../../components/Landing";
import { zonas, getZona } from "../../data/zonas";
import { servicios, getServicio } from "../../data/servicios";

export const generateStaticParams = () => zonas.map((z) => ({ slug: z.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const z = getZona(slug);
  if (!z) return {};
  const url = `/poliurea-en/${z.slug}`;
  return {
    title: z.h1,
    description: z.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${z.h1} | KUBREX`, description: z.description },
  };
}

export default async function ZonaPage({ params }) {
  const { slug } = await params;
  const z = getZona(slug);
  if (!z) notFound();
  const links = [
    ...z.servicios.map((s) => getServicio(s)).filter(Boolean).map((s) => ({ href: `/servicios/${s.slug}`, text: s.nombre })),
    ...zonas.filter((o) => o.slug !== z.slug).slice(0, 2).map((o) => ({ href: `/poliurea-en/${o.slug}`, text: `Poliurea en ${o.nombre}` })),
    { href: "/que-es-la-poliurea", text: "¿Qué es la poliurea?" },
  ];
  return (
    <Landing
      path={`/poliurea-en/${z.slug}`}
      kicker={`${z.nombre}, ${z.provincia}`}
      h1={z.h1}
      lead={z.lead}
      secciones={[...z.secciones, { h: "Dónde estamos", p: "Nuestro taller está en San Martín 3831, Franck, Santa Fe. Atendemos clientes de toda la región y del país." }]}
      faqs={z.faqs}
      links={links}
      linksTitulo="Servicios y zonas relacionadas"
      serviceName={`Recubrimiento de poliurea para clientes de ${z.nombre}`}
      area={{ "@type": "City", name: z.nombre }}
      waText={`Hola KUBREX, te escribo desde ${z.nombre} para consultar por poliurea.`}
      breadcrumb={[{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }, { name: z.nombre, path: `/poliurea-en/${z.slug}` }]}
    />
  );
}
