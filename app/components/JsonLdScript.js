import { serializeJsonLd } from "@/app/lib/jsonld";

export default function JsonLdScript({ data }) {
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}