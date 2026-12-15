import type { Metadata } from "next";
import TailoredErpContent from "@/components/sections/platform/TailoredErpContent";
import FaqSection from "@/components/seo/FaqSection";
import { tailoredErpFaqs } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Tailored ERP",
  description:
    "Build a tailored ERP on Formezy: production, procurement, inventory, quality, finance and HR modules designed around how your business actually works.",
};

export default function TailoredErpPage() {
  return (
    <>
      <TailoredErpContent />
      <FaqSection faqs={tailoredErpFaqs} />
    </>
  );
}
