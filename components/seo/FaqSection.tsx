import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import type { Faq } from "@/lib/faq-data";

type Props = {
  faqs: Faq[];
  title?: string;
  description?: string;
};

/**
 * Visible FAQ block + FAQPage JSON-LD. Uses native <details>, so every answer
 * is in the server HTML (crawlers that don't run JavaScript still read it)
 * and works without client-side code.
 */
export default function FaqSection({
  faqs,
  title = "Frequently asked questions",
  description,
}: Props) {
  if (faqs.length === 0) return null;
  return (
    <section className="py-16 md:py-24" aria-labelledby="faq-heading">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="container-app">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <h2 id="faq-heading" className="h2 text-balance">
            {title}
          </h2>
          {description ? (
            <p className="text-base text-ink-secondary md:text-lg">{description}</p>
          ) : null}
        </div>
        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="group overflow-hidden rounded-card border border-surface-border bg-white open:border-purple-300 open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-[16px] font-semibold text-ink md:text-[18px]">{faq.question}</h3>
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-50 text-lg text-purple-primary transition-transform group-open:rotate-45 group-open:bg-purple-primary group-open:text-white"
                >
                  +
                </span>
              </summary>
              <p className="border-t border-surface-border px-6 py-5 text-[15px] leading-[1.7] text-ink-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
