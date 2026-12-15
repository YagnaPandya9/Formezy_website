import type { Metadata } from "next";
import { Inter, Rancho, Sora } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookDemoModal from "@/components/ui/BookDemoModal";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_URL,
  organizationJsonLd,
  softwareJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
});

const rancho = Rancho({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rancho",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" resolves to each page's own URL, so every page gets a self-referencing
  // canonical and og:url instead of all pointing at the homepage.
  alternates: { canonical: "./" },
  title: {
    default: "Formezy — Build Enterprise Systems Without Complex Development",
    template: "%s · Formezy",
  },
  description:
    "Formezy is an Enterprise Application Platform that lets modern businesses build ERP, CRM, supply chain and operations systems — without writing complex code.",
  keywords: [
    "Enterprise Application Platform",
    "EAP",
    "low-code",
    "no-code",
    "ERP",
    "CRM",
    "workflow automation",
    "Formezy",
  ],
  openGraph: {
    type: "website",
    url: "./",
    title: "Formezy — Enterprise Application Platform",
    description:
      "Build enterprise systems without complex development. Unified workflows, automation and intelligence on one platform.",
    siteName: "Formezy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Formezy — Enterprise Application Platform",
    description:
      "Build enterprise systems without complex development. Unified workflows, automation and intelligence on one platform.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  // Search Console / Bing Webmaster Tools ownership tags. Set the codes in
  // .env.local before building; nothing is emitted while they are empty.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${rancho.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd(), softwareJsonLd()]} />
        {/* Global page background — HomeBG covers every page */}
        <div
          className="pointer-events-none fixed inset-0 -z-50"
          aria-hidden
          style={{
            backgroundImage: "url('/images/HomeBG.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BookDemoModal />
      </body>
    </html>
  );
}
