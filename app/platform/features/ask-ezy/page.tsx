import type { Metadata } from "next";
import AskEzyContent from "@/components/sections/platform/AskEzyContent";
import FaqSection from "@/components/seo/FaqSection";
import { askEzyFaqs } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "AskEzy Intelligence",
  description:
    "Ask. Understand. Act. AskEzy Intelligence turns your Formezy business data into instant, context-aware answers for faster decisions.",
};

export default function AskEzyPage() {
  return (
    <>
      <AskEzyContent />
      <FaqSection faqs={askEzyFaqs} />
    </>
  );
}
