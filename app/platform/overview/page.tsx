import type { Metadata } from "next";
import OverviewContent from "@/components/sections/platform/OverviewContent";
import FaqSection from "@/components/seo/FaqSection";
import { overviewFaqs } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Platform Overview",
  description:
    "Formezy is the Enterprise Application Platform that unifies every input, every team and every workflow — so the right information reaches the right people, automatically.",
};

export default function PlatformOverviewPage() {
  return (
    <>
      <OverviewContent />
      <FaqSection faqs={overviewFaqs} />
    </>
  );
}
