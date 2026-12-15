import type { Metadata } from "next";
import IntegrationsConnectorsContent from "@/components/sections/platform/IntegrationsConnectorsContent";
import FaqSection from "@/components/seo/FaqSection";
import { integrationsFaqs } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Integration & Connectors",
  description:
    "Connect everything and work without boundaries. Native connectors, ERP integrations, and third-party tools unified on Formezy.",
};

export default function IntegrationsConnectorsPage() {
  return (
    <>
      <IntegrationsConnectorsContent />
      <FaqSection faqs={integrationsFaqs} />
    </>
  );
}
