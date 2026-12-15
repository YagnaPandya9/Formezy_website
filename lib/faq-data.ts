/**
 * Answer-first FAQs for key pages. Each answer opens with a direct one-sentence
 * answer so search snippets and AI engines (ChatGPT, Perplexity, Gemini, AI
 * Overviews, Claude) can quote it as is. Rendered visibly by
 * components/seo/FaqSection.tsx and emitted as FAQPage JSON-LD.
 *
 * Keep every answer factual and consistent with the rest of the site.
 */
export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "What is Formezy?",
    answer:
      "Formezy is an Enterprise Application Platform (EAP) by Safal Infosoft for building ERP, CRM, supply chain and operations systems with low-code tools. Teams design forms, workflows, approvals and dashboards visually, and the AskEzy AI assistant answers questions about live business data.",
  },
  {
    question: "Who makes Formezy?",
    answer:
      "Formezy is built by Safal Infosoft, an enterprise software company headquartered in Ahmedabad, India, that has been building business systems since 2006. DataNote ERP, Safal Infosoft's earlier ERP product, is now part of Formezy.",
  },
  {
    question: "Is Formezy an ERP?",
    answer:
      "Formezy is a platform you build your ERP on, rather than a fixed ERP package. You can assemble ERP, CRM, HR, procurement, quality, inventory and supply chain modules that follow your own workflows, all on one shared data layer.",
  },
  {
    question: "Do I need developers to use Formezy?",
    answer:
      "No. Business teams can build forms, workflows, approvals and reports with Formezy's no-code visual builder and Logic Builder. Developers can extend the platform with Developer Studio, REST APIs and webhooks when they need custom logic.",
  },
  {
    question: "Which industries use Formezy?",
    answer:
      "Formezy is used in heavy, process and discrete manufacturing, metals, retail, wholesale, rental, construction and EPC projects, and service-based businesses. For metal manufacturers there is a dedicated edition, Formezy Metal ERP, at metalerp.com.",
  },
  {
    question: "Does Formezy have a mobile app?",
    answer:
      "Yes. Formezy has mobile apps for iOS and Android with approvals, submissions, push notifications, biometric sign-in and offline approvals, using the same roles and permissions as the web app.",
  },
  {
    question: "What does Formezy integrate with?",
    answer:
      "Formezy connects to tools such as Microsoft 365, Excel, Google Sheets, NetSuite, Oracle and WordPress through native connectors, REST APIs and webhooks, so it can extend an existing ERP instead of replacing it.",
  },
  {
    question: "How do I get started with Formezy?",
    answer:
      "Book a demo on formezy.com. The Safal Infosoft team maps your current processes, shows how they run on Formezy and plans the rollout with you.",
  },
];

export const overviewFaqs: Faq[] = [
  {
    question: "What is an Enterprise Application Platform (EAP)?",
    answer:
      "An Enterprise Application Platform is software for building and running the business applications a company needs, such as ERP, CRM and workflow tools, on one shared data and security layer. Formezy is an EAP: instead of buying separate systems, teams build connected applications that match how they work.",
  },
  {
    question: "How is Formezy different from a traditional ERP?",
    answer:
      "A traditional ERP makes you adapt your processes to its fixed modules. With Formezy you model your own workflows, approvals and data with low-code tools, connect existing systems, and change the application as the business changes, without a long custom development project.",
  },
  {
    question: "How does Formezy work?",
    answer:
      "You map how work moves between people and tools, define workflows with visual rules, approvals and branches, connect your ERP, CRM, messaging and files, and then run the whole process on one platform with dashboards and AskEzy for visibility.",
  },
  {
    question: "Can Formezy replace spreadsheets and email-based processes?",
    answer:
      "Yes. Formezy turns spreadsheet trackers and email approvals into structured forms and workflows with ownership, notifications and an audit trail, so data is entered once and shared across teams.",
  },
];

export const askEzyFaqs: Faq[] = [
  {
    question: "What is AskEzy?",
    answer:
      "AskEzy is Formezy's built-in AI assistant. It answers questions in plain language using your live Formezy data, summarizes reports and documents, and reminds you about tasks, meetings and pending approvals.",
  },
  {
    question: "Does AskEzy use my real business data?",
    answer:
      "Yes. AskEzy queries the records, workflows and modules in your own Formezy environment, so answers reflect how your business actually operates rather than generic information.",
  },
  {
    question: "Can AskEzy show data a user is not allowed to see?",
    answer:
      "No. AskEzy follows Formezy's role-based access, so each person only gets answers from the data their role is permitted to see.",
  },
  {
    question: "Who is AskEzy for?",
    answer:
      "AskEzy is built for everyday questions from managers, team leads and operational staff, not only analysts. Anyone can ask about workflow status, overdue items or trends without training or report building.",
  },
];

export const securityFaqs: Faq[] = [
  {
    question: "Is Formezy secure?",
    answer:
      "Formezy protects data with encryption in transit and at rest, granular role-based permissions down to field and record level, multi-factor authentication, and immutable audit logs, with the same security model across web, mobile and APIs.",
  },
  {
    question: "Does Formezy support single sign-on?",
    answer:
      "Yes. Formezy supports SSO with SAML and SCIM for enterprise identity management, alongside multi-factor authentication.",
  },
  {
    question: "Does Formezy keep an audit trail?",
    answer:
      "Yes. Formezy records who did what, when and on which record in a chronological activity feed, and the logs can be exported for internal or external audits.",
  },
  {
    question: "Which security standards does Formezy follow?",
    answer:
      "Formezy's security practices are aligned with SOC 2 Type II and ISO 27001, with audit-ready logging, retention policies and data export and deletion controls for regulated industries.",
  },
];

export const integrationsFaqs: Faq[] = [
  {
    question: "What systems can Formezy connect to?",
    answer:
      "Formezy connects to business tools such as Microsoft 365, Excel, Google Sheets, NetSuite, Oracle, WordPress and G Suite with pre-built connectors, and to other systems through REST APIs and webhooks.",
  },
  {
    question: "Can Formezy work alongside our existing ERP?",
    answer:
      "Yes. Formezy can extend your ERP without replacing your system of record, syncing data and events in real time and triggering workflows when something changes in the connected system.",
  },
  {
    question: "How are integrations secured and monitored?",
    answer:
      "Integrations use secure authentication and role-based access, with field mapping, transformation rules, monitoring, logging and error recovery built in.",
  },
];

export const mobileFaqs: Faq[] = [
  {
    question: "Is there a Formezy mobile app?",
    answer:
      "Yes. Formezy is available on iOS (App Store) and Android (Google Play) for approvals, submissions, record updates and notifications on the go.",
  },
  {
    question: "Does the Formezy app work offline?",
    answer:
      "Yes. The mobile app is offline-first where connectivity is limited and supports offline approvals and submissions, which sync when the device reconnects.",
  },
  {
    question: "Is mobile access as secure as the web app?",
    answer:
      "Yes. The app uses the same roles and permissions as the web platform, with Face ID and Touch ID sign-in and a full audit trail.",
  },
];

export const tailoredErpFaqs: Faq[] = [
  {
    question: "What is a tailored ERP?",
    answer:
      "A tailored ERP is an ERP system built around a company's own processes instead of a fixed, one-size-fits-all package. With Formezy, manufacturers and distributors build their ERP modules with low-code tools and adjust them as the business changes.",
  },
  {
    question: "Which ERP modules can I build on Formezy?",
    answer:
      "Common modules include production planning, procurement, inventory, quality control, sales and CRM, finance, HR, asset management and supply chain, all sharing one database so data flows between departments.",
  },
  {
    question: "Is Formezy suitable for small and mid-sized manufacturers?",
    answer:
      "Yes. Formezy lets growing manufacturers start with the modules they need most and add more over time, without the cost and rigidity of a large ERP implementation.",
  },
];
