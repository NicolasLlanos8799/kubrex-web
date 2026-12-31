import Script from "next/script";
import Aplicadores from "../components/Aplicadores";
import Footer from "../components/Footer";
import SubHeader from "../components/SubHeader";
import JsonLd from "../components/JsonLd";
import { puntos, migas } from "../../lib/schema";

export const metadata = {
  alternates: { canonical: "/aplicadores" },
  title: "Aplicadores | KUBREX",
  description: "Puntos de aplicación de KUBREX en Franck, Tucumán, Rosario y San Francisco. Buscá el más cercano y cómo llegar.",
};

export default function AplicadoresPage() {
  return (
    <>
      <JsonLd data={puntos} />
      <JsonLd data={migas([["Aplicadores", "/aplicadores"]])} />
      <SubHeader />
      <main>
        <Aplicadores />
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
