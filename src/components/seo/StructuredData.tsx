
import "server-only";

import type { Locale } from
  "@/config/locales";

import type { RouteId } from
  "@/config/routes";

import {
  buildPageStructuredData,
  type StructuredData as SchemaData,
} from "@/lib/seo/structured-data";

/* =========================================================
   ELF–PROSPECTA–SAS
   Safe JSON-LD rendering
   ========================================================= */

interface JsonLdProps {
  data:
    | SchemaData
    | readonly SchemaData[];
}

export function JsonLd({
  data,
}: JsonLdProps) {
  const serialized = JSON.stringify(
    data
  )
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serialized,
      }}
    />
  );
}

interface StructuredDataProps {
  routeId: RouteId;

  locale: Locale;
}

export default function StructuredData({
  routeId,
  locale,
}: StructuredDataProps) {
  const schemas = buildPageStructuredData(
    routeId,
    locale
  );

  if (schemas.length === 0) {
    return null;
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <JsonLd
          key={`${routeId}-${locale}-${index}`}
          data={schema}
        />
      ))}
    </>
  );
}
