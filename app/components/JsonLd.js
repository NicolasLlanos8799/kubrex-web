// Inserta datos estructurados (schema.org) como JSON-LD. Escapa "<" para evitar cierres de script.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
