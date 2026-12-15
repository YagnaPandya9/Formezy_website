type JsonLdProps = {
  /** One schema.org node, or several that are emitted together as an @graph. */
  data: Record<string, unknown> | Record<string, unknown>[];
};

/** Server-rendered JSON-LD so crawlers that do not run JavaScript still see it. */
export default function JsonLd({ data }: JsonLdProps) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}
