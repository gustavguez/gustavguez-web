// Datos estructurados (schema.org) dentro de un <script>.
// Se escapa "<" para que un texto con "</script>" no pueda cerrar la etiqueta antes de tiempo.
export default function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
