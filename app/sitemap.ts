import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { jobs } from "@/lib/job-data";
import { absoluteUrl, toIsoDate } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Every static page under app/. When you add a page, add its path here.
 * Blog posts and job openings are added automatically from lib data.
 */
const STATIC_ROUTES = [
  "/",
  "/about/careers",
  "/about/company",
  "/about/leadership",
  "/about/safal-infosoft",
  "/contact",
  "/cookies",
  "/integrations",
  "/integrations/industry-4-0",
  "/integrations/third-party-api",
  "/platform/capabilities",
  "/platform/features",
  "/platform/features/agentic-workflows",
  "/platform/features/ask-ezy",
  "/platform/features/developer-studio",
  "/platform/features/logic-builder",
  "/platform/features/mobile-access",
  "/platform/features/reporting-dashboards",
  "/platform/features/security-compliance",
  "/platform/features/workflow-automation",
  "/platform/how-it-works",
  "/platform/integrations",
  "/platform/integrations-connectors",
  "/platform/overview",
  "/platform/use-cases",
  "/platform/use-cases/asset-management-system",
  "/platform/use-cases/construction-epc-projects",
  "/platform/use-cases/crm-system",
  "/platform/use-cases/discrete-manufacturing",
  "/platform/use-cases/document-management-system",
  "/platform/use-cases/finance-management-system",
  "/platform/use-cases/heavy-manufacturing",
  "/platform/use-cases/human-resources-management-system",
  "/platform/use-cases/inventory-management-system",
  "/platform/use-cases/planning-production-management",
  "/platform/use-cases/process-industries",
  "/platform/use-cases/procurement-management-system",
  "/platform/use-cases/quality-control-management",
  "/platform/use-cases/rd-design-management-system",
  "/platform/use-cases/rental-industry",
  "/platform/use-cases/retail-industry",
  "/platform/use-cases/service-based-businesses",
  "/platform/use-cases/supply-chain-management-system",
  "/platform/use-cases/tailored-crm",
  "/platform/use-cases/tailored-erp",
  "/platform/use-cases/task-management-system",
  "/platform/use-cases/tenant-management-system",
  "/platform/use-cases/wholesale-industry",
  "/privacy",
  "/resources/blogs",
  "/resources/case-studies",
  "/resources/downloads",
  "/resources/videos",
  "/terms",
];

const LEGAL = new Set(["/privacy", "/terms", "/cookies"]);

function priorityFor(path: string): number {
  if (path === "/") return 1;
  if (LEGAL.has(path)) return 0.2;
  if (path.startsWith("/platform/") || path === "/contact") return 0.8;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: LEGAL.has(path) ? "yearly" : "monthly",
    priority: priorityFor(path),
  }));

  const posts: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/resources/blogs/${post.slug}`),
    lastModified: toIsoDate(post.date) ?? now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const openings: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: absoluteUrl(`/about/careers/${job.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [...pages, ...posts, ...openings];
}
