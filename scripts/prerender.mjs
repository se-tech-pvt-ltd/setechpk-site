import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrEntry = path.join(rootDir, "dist-ssr", "entry-server.js");

const SITE_URL = "https://setech.pk";
const OG_IMAGE = `${SITE_URL}/og-image.png?v=2`;

const orgNode = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "SE TECH (Pvt) Ltd",
  legalName: "SE TECH (PRIVATE) LIMITED",
  alternateName: "SE TECH",
  foundingDate: "2024",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/favicon-512.png`,
    width: 512,
    height: 512,
  },
  description:
    "AI-native SaaS product company building SETCONNEQ (omnichannel contact center with Voice AI agents, visual IVR, WhatsApp & chat) and SetCRM (banking & compliance CRM with SetAI).",
  email: "info@setech.pk",
  telephone: "+92-333-2413454",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  areaServed: [
    { "@type": "Country", name: "Pakistan" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  knowsAbout: [
    "Omnichannel contact center software",
    "Bilingual English and Urdu Voice AI agents",
    "Visual IVR Designer",
    "WhatsApp Business API (WABA)",
    "Banking and compliance CRM",
    "KYC onboarding and verification workflows",
    "4-level TAT complaint escalation tracking",
    "Natural-language CRM data querying (SetAI)",
    "Privacy-masked session replay audits",
  ],
  sameAs: [
    "https://setconneq.com",
    "https://www.linkedin.com/company/se-tech-pvt",
    "https://www.instagram.com/setech._/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "info@setech.pk",
    telephone: "+92-333-2413454",
    availableLanguage: ["English", "Urdu"],
  },
};

const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "SE TECH",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
};

const setconneqNode = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#setconneq`,
  name: "SETCONNEQ",
  alternateName: "CXB Platform",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Omnichannel Contact Center & ACD",
  operatingSystem: "Web Browser, Cloud, Private VPC, On-Premise",
  url: "https://setconneq.com",
  sameAs: ["https://www.g2.com/products/setconneq/reviews"],
  description:
    "AI-powered omnichannel contact center uniting bilingual English & Urdu Voice AI agents over SIP with visual IVR Designer (en-US/ur-PK), ACD queues, HD call recording, Supervisor Listen/Whisper/Barge, official WhatsApp Business API, Web Chat, Email, Facebook, Instagram, and AI Interaction Ratings.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  featureList: [
    "Bilingual English & Urdu Voice AI Agents",
    "Visual IVR Designer (en-US & ur-PK)",
    "Official Multi-Agent WhatsApp Business API (WABA)",
    "SIP Trunks, ACD Queues & HD Call Recording",
    "Supervisor Listen, Whisper & Barge",
    "AI Interaction Ratings & Quality Assurance",
  ],
};

const setcrmNode = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#setcrm`,
  name: "SetCRM",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Banking & Enterprise CRM",
  operatingSystem: "Web Browser, Cloud, Private VPC, On-Premise",
  url: `${SITE_URL}/products/set-crm`,
  sameAs: ["https://www.g2.com/products/setcrm/reviews"],
  description:
    "Enterprise CRM for banks, fintechs, AMCs, and compliance-driven operations featuring SetAI natural-language data querying, Customer 360° profiles, time-boxed KYC verification, accounts and cards controls, 4-level TAT complaint escalations, no-code workflows, and privacy-masked session replay audits.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  featureList: [
    "SetAI Natural-Language Data Querying",
    "Time-Boxed KYC Onboarding & Compliance Hub",
    "Customer 360° Profiles",
    "Bank Accounts & Cards Lifecycle Workspace",
    "Complaint Intake & 4-Level TAT Escalations",
    "No-Code Visual Workflow Creator",
    "Privacy-Masked Session Replay Audits",
  ],
};

const SETCRM_FAQS = [
  {
    q: "What is SetAI inside SetCRM?",
    a: "SetAI is SetCRM's built-in AI assistant that lets banking, compliance, and operations teams ask questions in plain language over live Customer 360°, account, complaint, and SLA data without writing SQL or waiting for custom BI reports — respecting role-based access control and KYC permissions.",
  },
  {
    q: "What is SetCRM and who is it built for?",
    a: "SetCRM is an enterprise Customer Relationship Management platform engineered by SE TECH for banks, fintechs, microfinance institutions, AMCs, and compliance-driven service operations. It combines Customer 360° profiles, KYC verification, accounts and cards management, complaint SLA tracking, visual workflow automation, and session replay audits in one workspace.",
  },
  {
    q: "How does SetCRM handle KYC privacy and access control?",
    a: "Sensitive customer profiles are protected behind gated, time-limited KYC access sessions that attribute every view to the signed-in agent. Combined with role-based access and privacy-masked session replay, operations teams can monitor service quality without exposing raw credentials or input secrets.",
  },
  {
    q: "Can SetCRM integrate with core banking, card systems, and contact centers?",
    a: "Yes. SetCRM is built to integrate with core banking ledgers, card management systems, E-Forms, and external automation platforms via APIs — and pairs seamlessly with SETCONNEQ (SE TECH's omnichannel Voice, IVR, WhatsApp, and chat platform) so agents see calls, chats, and complaints together.",
  },
  {
    q: "How does complaint escalation (TAT) tracking work?",
    a: "Every complaint tracks up to four configurable turnaround time (TAT) escalation levels with live overdue counters, status transitions, linked customer accounts/cards, internal investigation notes, attachments, and full audit history.",
  },
  {
    q: "Can operations teams customize workflows and dashboards without code?",
    a: "Yes. Managers can customize dashboard layouts using the modular Widget Library and configure routing, condition checks, and automated assignments through the visual Trigger → Conditions → Actions Workflow Creator.",
  },
  {
    q: "Is SetCRM available on cloud or on-premise?",
    a: "SetCRM supports both cloud and dedicated on-premise / private-VPC deployments to align with internal IT security and data-residency requirements. Contact our team to discuss architecture and sandbox access.",
  },
];

const SET_AI_FAQS = [
  {
    q: "How does SetAI enforce permissions and data privacy?",
    a: "SetAI is designed to respect the signed-in user's role-based access control (RBAC) and time-boxed KYC permissions inside SetCRM. Users can only query records they are already authorized to view, and sensitive fields remain subject to PII masking policies.",
  },
  {
    q: "What languages do SETCONNEQ Voice AI agents support?",
    a: "SETCONNEQ Voice AI agents and the Visual IVR Designer support both English (en-US) and Urdu (ur-PK) call routing, prompts, and speaker-labeled transcripts for teams serving Pakistan, the UAE, and MENA.",
  },
  {
    q: "What happens when a caller needs a human agent during a Voice AI call?",
    a: "Rather than relying on unconstrained prompts, Voice AI runs with deterministic Visual IVR fallbacks and executes context-preserving warm handoffs to live ACD queues — passing call notes and transcripts directly to the agent workspace.",
  },
  {
    q: "Can SetAI and Voice AI run in private-VPC or on-premise environments?",
    a: "Yes. Both SETCONNEQ and SetCRM support cloud, private-VPC, and dedicated on-premise deployment architectures to align with internal IT security and institutional data-residency requirements.",
  },
];

const BANKING_CRM_FAQS = [
  {
    q: "Who is SE TECH's Banking & AMC CRM solution designed for?",
    a: "It is designed for retail and digital banks, microfinance institutions, fintechs, payment operators, insurance teams, and asset management companies (AMCs) in Pakistan, the UAE, and MENA that need structured KYC, account/card servicing, and multi-level complaint turnaround tracking.",
  },
  {
    q: "Does SetCRM claim formal regulatory certifications?",
    a: "No — SetCRM does not claim third-party regulatory certification. Instead, it provides configurable 4-level TAT escalation workflows, gated time-boxed KYC viewing logs, privacy-masked session replay, RBAC, and private-VPC or on-premise hosting to support regulated institutional policies and internal audits.",
  },
  {
    q: "Can SetCRM and SETCONNEQ be deployed on-premise for data residency?",
    a: "Yes. Both platforms support cloud, private-VPC, and dedicated on-premise deployment architectures so customer records, KYC dossiers, call recordings, and session replays can stay within your approved infrastructure boundary.",
  },
  {
    q: "How does the embedded omnichannel workspace help bank service desks?",
    a: "When a customer calls via SIP voice or messages over official WhatsApp Business API, SETCONNEQ opens live SetCRM KYC, account, card, and complaint panels inside the same agent screen — eliminating tab switching and speeding up first-contact resolution.",
  },
  {
    q: "How do supervisors monitor compliance and SLA breaches in real time?",
    a: "Supervisors track overdue complaint counters across four configurable TAT escalation levels, review automated AI Interaction Ratings on calls and chats, query live backlogs via SetAI, and replay agent sessions with sensitive input masking enabled.",
  },
];

const COMPARE_FAQS = [
  {
    q: "When should a business choose a horizontal CRM like Salesforce, Dynamics 365, or Zoho?",
    a: "Horizontal CRMs are a strong fit for broad B2B sales organizations with complex deal-pipeline forecasting, large global partner ecosystems, or existing corporate licenses spanning marketing and sales automation outside regulated banking service desks.",
  },
  {
    q: "When is SetCRM a better fit than a generic sales CRM?",
    a: "SetCRM fits best when teams run regulated banking, fintech, microfinance, or AMC service desks that need native accounts/cards/loans entities, gated time-boxed KYC access, 4-level TAT complaint escalations, masked session replay, SetAI querying, bilingual Voice/WhatsApp integration, or on-premise hosting out of the box.",
  },
  {
    q: "What hidden costs appear when retrofitting a sales CRM for banking complaints?",
    a: "Organizations typically spend significant engineering effort building custom account/card objects, licensing third-party CTI telephony and WhatsApp connectors, adding separate session-recording or audit tools, and maintaining custom BI reports — each creating ongoing upgrade and integration overhead.",
  },
  {
    q: "Can SetCRM run on-premise or inside a private VPC?",
    a: "Yes. Unlike many multi-tenant public-cloud-only SaaS CRMs, SetCRM supports cloud, private-VPC, and dedicated on-premise deployments to satisfy internal security and regional data-residency requirements.",
  },
  {
    q: "Does SetCRM include omnichannel Voice AI and WhatsApp out of the box?",
    a: "SetCRM pairs natively with SETCONNEQ — SE TECH's omnichannel contact center uniting SIP trunks, bilingual English/Urdu Voice AI agents, Visual IVR Designer, official WhatsApp Business API, Web Chat, Email, and AI Interaction Ratings inside one shared agent screen.",
  },
];

function breadcrumb(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function faqNode(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

const ROUTES = [
  {
    path: "/",
    outFile: "index.html",
    title: "SE TECH — AI Omnichannel Contact Center & Banking CRM",
    description:
      "SE TECH builds SETCONNEQ (Voice AI, IVR, WhatsApp & live chat contact center) and SetCRM (banking, KYC & SLA complaint CRM with SetAI) for Pakistan & MENA.",
    keywords:
      "SE TECH, SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM, KYC CRM, WhatsApp Business API, IVR designer, Pakistan, UAE",
    schema: { "@context": "https://schema.org", "@graph": [orgNode, websiteNode, setconneqNode, setcrmNode] },
  },
  {
    path: "/products",
    outFile: "products/index.html",
    title: "Products — SETCONNEQ Omnichannel & SetCRM | SE TECH",
    description:
      "Explore SE TECH's AI SaaS suite: SETCONNEQ omnichannel contact center with Voice AI agents and SetCRM banking, KYC & complaint CRM with SetAI querying.",
    keywords: "SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM, WhatsApp Business API, IVR designer, KYC CRM",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setconneqNode,
        setcrmNode,
        {
          "@type": "CollectionPage",
          url: `${SITE_URL}/products`,
          name: "SE TECH AI Product Suite",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": "ItemList",
          name: "SE TECH AI SaaS Products",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "SETCONNEQ", url: "https://setconneq.com" },
            { "@type": "ListItem", position: 2, name: "SetCRM", url: `${SITE_URL}/products/set-crm` },
            { "@type": "ListItem", position: 3, name: "SetAI & Voice AI", url: `${SITE_URL}/products/set-ai` },
          ],
        },
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
        ]),
      ],
    },
  },
  {
    path: "/products/set-crm",
    outFile: "products/set-crm/index.html",
    title: "SetCRM — Banking, KYC & Complaint CRM with SetAI | SE TECH",
    description:
      "SetCRM unifies Customer 360°, gated KYC, bank accounts & cards, 4-level TAT complaint escalations, no-code workflows, session replay, and SetAI querying.",
    keywords:
      "SetCRM, SetAI, banking CRM, fintech CRM Pakistan, KYC CRM, complaint management system, TAT escalation CRM, workflow automation CRM, session replay audit, SE TECH",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setcrmNode,
        faqNode(SETCRM_FAQS),
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: "SetCRM", url: `${SITE_URL}/products/set-crm` },
        ]),
      ],
    },
  },
  {
    path: "/products/set-ai",
    outFile: "products/set-ai/index.html",
    title: "SetAI & Voice AI — Natural-Language CRM & Call AI | SE TECH",
    description:
      "Query live CRM, KYC & SLA data in plain language with SetAI, automate English/Urdu calls with Voice AI agents, and score 100% of interactions automatically.",
    keywords:
      "SetAI, natural language CRM query, Voice AI agents Pakistan, English Urdu Voice AI, AI Interaction Ratings, banking AI CRM, SETCONNEQ AI, SE TECH",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setcrmNode,
        setconneqNode,
        {
          "@type": "WebPage",
          url: `${SITE_URL}/products/set-ai`,
          name: "SetAI & Bilingual Voice AI",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
        faqNode(SET_AI_FAQS),
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: "SetAI & Voice AI", url: `${SITE_URL}/products/set-ai` },
        ]),
      ],
    },
  },
  {
    path: "/products/cxb",
    outFile: "products/cxb/index.html",
    title: "SETCONNEQ — Voice AI & WhatsApp Contact Center | SE TECH",
    description:
      "SETCONNEQ (formerly CXB) unites English & Urdu Voice AI agents, SIP trunks, visual IVR, WhatsApp Business API, web chat, email, and AI QA ratings.",
    keywords:
      "SETCONNEQ, Voice AI agents, omnichannel contact center Pakistan, WhatsApp Business API, IVR designer, SIP trunks, English Urdu AI bot",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setconneqNode,
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: "SETCONNEQ", url: `${SITE_URL}/products/cxb` },
        ]),
      ],
    },
  },
  {
    path: "/solutions/banking-crm",
    outFile: "solutions/banking-crm/index.html",
    title: "Banking, Fintech & AMC CRM — KYC & TAT Compliance | SE TECH",
    description:
      "Purpose-built banking, fintech & AMC CRM for Pakistan and MENA with gated KYC, account/card controls, 4-level TAT escalations, SetAI, and on-prem options.",
    keywords:
      "banking CRM Pakistan, fintech CRM, AMC CRM, KYC CRM software, complaint TAT tracking CRM, on-premise banking CRM MENA, SetCRM",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setcrmNode,
        setconneqNode,
        {
          "@type": "WebPage",
          url: `${SITE_URL}/solutions/banking-crm`,
          name: "Banking, Fintech & AMC CRM Solution",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
        faqNode(BANKING_CRM_FAQS),
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: "Banking CRM", url: `${SITE_URL}/solutions/banking-crm` },
        ]),
      ],
    },
  },
  {
    path: "/compare/setcrm-vs-generic-crm",
    outFile: "compare/setcrm-vs-generic-crm/index.html",
    title: "SetCRM vs. Generic CRMs for Banking & Compliance | SE TECH",
    description:
      "Compare SetCRM against horizontal sales CRMs (Salesforce, Dynamics, Zoho) across native KYC, banking entities, 4-level TAT timers, SetAI, and on-prem hosting.",
    keywords:
      "SetCRM vs Salesforce, SetCRM vs Dynamics 365, SetCRM vs Zoho, banking CRM comparison, KYC CRM vs sales CRM, complaint management CRM",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setcrmNode,
        {
          "@type": "WebPage",
          url: `${SITE_URL}/compare/setcrm-vs-generic-crm`,
          name: "SetCRM vs. Horizontal Sales CRMs",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
        faqNode(COMPARE_FAQS),
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: "SetCRM vs. Generic CRMs", url: `${SITE_URL}/compare/setcrm-vs-generic-crm` },
        ]),
      ],
    },
  },
  {
    path: "/integrations",
    outFile: "integrations/index.html",
    title: "Integrations — SIP, WhatsApp, Banking APIs & n8n | SE TECH",
    description:
      "Connect SETCONNEQ and SetCRM with SIP trunks, WhatsApp Business API, core banking & card APIs, webhooks, n8n, Zapier, and Make.com.",
    keywords: "SETCONNEQ integrations, SetCRM integrations, n8n, Zapier, Make.com, WhatsApp Business API, SIP trunks, core banking API",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        {
          "@type": "WebPage",
          url: `${SITE_URL}/integrations`,
          name: "SETCONNEQ & SetCRM Integrations",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
        {
          "@type": "ItemList",
          name: "Supported SETCONNEQ & SetCRM Integrations",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "SIP Trunks & WebRTC Telephony" },
            { "@type": "ListItem", position: 2, name: "Official Meta WhatsApp Business Cloud API" },
            { "@type": "ListItem", position: 3, name: "Core Banking & Card Management APIs" },
            { "@type": "ListItem", position: 4, name: "REST & GraphQL Webhooks" },
            { "@type": "ListItem", position: 5, name: "n8n Workflow Automation" },
            { "@type": "ListItem", position: 6, name: "Zapier" },
            { "@type": "ListItem", position: 7, name: "Make.com" },
          ],
        },
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Integrations", url: `${SITE_URL}/integrations` },
        ]),
      ],
    },
  },
  {
    path: "/about",
    outFile: "about/index.html",
    title: "About SE TECH — Omnichannel & Banking CRM Product Company",
    description:
      "SE TECH (Pvt) Ltd builds SETCONNEQ (AI omnichannel contact center) and SetCRM (banking & compliance CRM with SetAI) for organizations in Pakistan & MENA.",
    keywords: "about SE TECH, SETCONNEQ company, SetCRM company, SaaS product company Pakistan, AI contact center UAE",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        {
          "@type": "AboutPage",
          url: `${SITE_URL}/about`,
          name: "About SE TECH (Pvt) Ltd",
          about: { "@id": `${SITE_URL}/#organization` },
        },
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "About", url: `${SITE_URL}/about` },
        ]),
      ],
    },
  },
  {
    path: "/contact",
    outFile: "contact/index.html",
    title: "Book a Product Demo — SETCONNEQ & SetCRM | SE TECH",
    description:
      "Schedule a live walkthrough of SETCONNEQ (Voice AI & omnichannel) or request SetCRM sandbox access. Reach SE TECH at info@setech.pk or +92 333 2413454.",
    keywords: "SETCONNEQ demo, SetCRM demo, SetAI demo, contact SE TECH, omnichannel contact center demo, banking CRM sandbox",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        {
          "@type": "ContactPage",
          url: `${SITE_URL}/contact`,
          name: "Book a Product Demo — SE TECH",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        },
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Book a Demo", url: `${SITE_URL}/contact` },
        ]),
      ],
    },
  },
  {
    path: "/privacy-policy",
    outFile: "privacy-policy/index.html",
    title: "Privacy Policy — SE TECH (Pvt) Ltd",
    description:
      "Read how SE TECH (Pvt) Ltd collects, protects, and handles website demo inquiries, contact data, and authorized LinkedIn API information.",
    keywords: "Privacy Policy, SE TECH privacy, LinkedIn API, data protection, data privacy, user rights",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Privacy Policy", url: `${SITE_URL}/privacy-policy` },
        ]),
      ],
    },
  },
  {
    path: "/terms",
    outFile: "terms/index.html",
    title: "Terms of Service — SE TECH (Pvt) Ltd",
    description:
      "Review the Terms of Service governing use of setech.pk and enterprise SaaS platforms (SETCONNEQ and SetCRM) provided by SE TECH (Pvt) Ltd.",
    keywords: "SE TECH terms of service, legal",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Terms of Service", url: `${SITE_URL}/terms` },
        ]),
      ],
    },
  },
  {
    path: "/404",
    outFile: "404.html",
    title: "Page Not Found (404) | SE TECH",
    description: "The requested page could not be found on setech.pk.",
    keywords: "SE TECH",
    noindex: true,
    schema: { "@context": "https://schema.org", "@graph": [orgNode] },
  },
];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadTags(route) {
  const canonicalUrl = route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const robots = route.noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const safeJsonLd = JSON.stringify(route.schema).replace(/</g, "\\u003c");

  const tags = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="title" content="${escapeAttr(route.title)}" />`,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(route.keywords)}" />`,
    `<meta name="author" content="SE TECH (Pvt) Ltd" />`,
    `<meta name="robots" content="${robots}" />`,
  ];

  if (!route.noindex) {
    tags.push(`<link rel="canonical" href="${canonicalUrl}" />`);
  }

  tags.push(
    `<meta property="og:type" content="website" />`,
    ...(!route.noindex ? [`<meta property="og:url" content="${canonicalUrl}" />`] : []),
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:site_name" content="SE TECH" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(!route.noindex ? [`<meta name="twitter:url" content="${canonicalUrl}" />`] : []),
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(route.title)}" />`,
    ...(route.path === "/"
      ? [
          `<link rel="preload" as="image" type="image/webp" href="/screenshots/setconneq-agent-workspace-1024w.webp" imagesrcset="/screenshots/setconneq-agent-workspace-640w.webp 640w, /screenshots/setconneq-agent-workspace-1024w.webp 1024w, /screenshots/setconneq-agent-workspace.webp 1600w" imagesizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 1024px" fetchpriority="high" />`,
        ]
      : []),
    `<script type="application/ld+json">${safeJsonLd}</script>`,
  );

  return tags.join("\n  ");
}

async function run() {
  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const { render } = await import(pathToFileURL(ssrEntry).href);

  // Extract script/preload tags and inline the single small compiled CSS file to eliminate render-blocking CSS
  const assetTagsMatch = template.match(
    /(?:<script type="module"[^>]*><\/script>\s*|<link rel="modulepreload"[^>]*>\s*|<link rel="stylesheet"[^>]*>\s*)+/,
  );
  let assetTags = assetTagsMatch ? assetTagsMatch[0].trim() : "";
  const cssLinkMatch = assetTags.match(/<link[^>]+rel="stylesheet"[^>]+href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssLinkMatch) {
    const cssPath = path.join(distDir, cssLinkMatch[1].replace(/^\//, ""));
    if (fs.existsSync(cssPath)) {
      const cssContent = fs.readFileSync(cssPath, "utf8");
      assetTags = assetTags.replace(cssLinkMatch[0], `<style>${cssContent}</style>`);
    }
  }

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const outPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    const html = `<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  ${buildHeadTags(route)}

  <!-- Favicons -->
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png?v=2" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2" />
  <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2" />

  <!-- Theme -->
  <meta name="theme-color" content="#ea580c" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="SE TECH" />

  ${assetTags}

  <!-- Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-NL2EK6M3T3"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-NL2EK6M3T3');
  </script>
  <!-- Microsoft Clarity (deferred until after load/idle to protect LCP/TBT) -->
  <script>
    (function(c,l,a,r,i){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      function load(){
        var t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        var y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      }
      if(l.readyState==="complete"){load();}else{c.addEventListener("load",function(){(c.requestIdleCallback||function(f){setTimeout(f,1500)})(load);},{once:true});}
    })(window,document,"clarity","script","101li1wu000");
  </script>
</head>

<body>
  <div id="root">${appHtml}</div>
</body>

</html>
`;

    fs.writeFileSync(outPath, html, "utf8");
    const words = appHtml
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean).length;
    console.log(`Prerendered ${route.outFile.padEnd(40)} (${words} words)`);
  }
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
