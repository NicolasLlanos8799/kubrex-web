"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const ID = process.env.NEXT_PUBLIC_CLARITY_ID;

// Microsoft Clarity graba las visitas: solo en las páginas públicas, nunca en
// el login ni en las invitaciones (el CRM no usa este layout).
const PUBLICAS = ["/trabajos", "/aplicadores"];

export default function Clarity() {
  const path = usePathname();
  const publica = path === "/" || PUBLICAS.some((p) => path === p || path.startsWith(`${p}/`));
  if (!ID || !publica) return null;

  return (
    <Script id="clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(ID)});`}
    </Script>
  );
}
