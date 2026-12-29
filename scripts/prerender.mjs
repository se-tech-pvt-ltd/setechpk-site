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
  alternateName: "SE TECH",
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

const ROUTES = [
  {
    path: "/",
    outFile: "index.html",
    title: "SE TECH - AI Omnichannel Contact Center & Enterprise CRM",
    description:
      "SE TECH (Pvt) Ltd builds two integrated AI SaaS platforms: SETCONNEQ (omnichannel contact center with Voice AI agents, visual IVR, WhatsApp & chat) and SetCRM (banking & compliance CRM with SetAI).",
    keywords:
      "SE TECH, SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM, KYC CRM, WhatsApp Business API, IVR designer, Pakistan, UAE",
    schema: { "@context": "https://schema.org", "@graph": [orgNode, websiteNode, setconneqNode, setcrmNode] },
  },
  {
    path: "/products",
    outFile: "products/index.html",
    title: "Our Products - SetCRM & SETCONNEQ Omnichannel | SE TECH",
    description:
      "Explore SE TECH's two AI SaaS products: SETCONNEQ (omnichannel contact center with Voice AI agents, visual IVR, WhatsApp & chat) and SetCRM (banking & compliance CRM with SetAI).",
    keywords: "SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setconneqNode,
        setcrmNode,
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
    title: "SetCRM - Banking, Fintech & Compliance CRM Platform | SE TECH",
    description:
      "SetCRM unifies SetAI natural-language data querying, KYC verification, Customer 360° profiles, bank accounts & cards management, 4-level SLA complaint escalations, visual workflow automation, and privacy-masked session replay audits.",
    keywords:
      "SetCRM, SetAI, banking CRM, fintech CRM Pakistan, KYC CRM, complaint management system, TAT escalation CRM, workflow automation CRM, session replay audit, SE TECH",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
        setcrmNode,
        {
          "@type": "FAQPage",
          mainEntity: SETCRM_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
        breadcrumb([
          { name: "Home", url: SITE_URL },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: "SetCRM", url: `${SITE_URL}/products/set-crm` },
        ]),
      ],
    },
  },
  {
    path: "/products/cxb",
    outFile: "products/cxb/index.html",
    title: "SETCONNEQ - AI Omnichannel Contact Center & Voice AI Agents | SE TECH",
    description:
      "SETCONNEQ (formerly CXB) unites bilingual English & Urdu Voice AI agents, SIP trunks, visual IVR Designer, WhatsApp Business API, Web Chat, Email, Social, and AI Interaction Ratings.",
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
    path: "/integrations",
    outFile: "integrations/index.html",
    title: "Integrations - Connect SETCONNEQ & SetCRM to Your Stack | SE TECH",
    description:
      "Connect SETCONNEQ and SetCRM with SIP trunks, WhatsApp Business API, core banking APIs, webhooks, n8n, Zapier, and Make.com.",
    keywords: "SETCONNEQ integrations, SetCRM integrations, n8n, Zapier, Make.com, WhatsApp Business API, SIP trunks, core banking API",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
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
    title: "About SE TECH - SaaS Product Company for Omnichannel & CRM",
    description:
      "SE TECH (Pvt) Ltd is a product-focused software company building SETCONNEQ (AI omnichannel contact center) and SetCRM (banking & compliance CRM with SetAI) for Pakistan and MENA.",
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
    title: "Book a Demo - Contact SE TECH",
    description:
      "Request a live demo or sandbox access for SETCONNEQ (AI omnichannel contact center & Voice AI) or SetCRM (banking & compliance CRM with SetAI). Email info@setech.pk or call +92 333 2413454.",
    keywords: "SETCONNEQ demo, SetCRM demo, SetAI demo, contact SE TECH, omnichannel contact center demo, banking CRM sandbox",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode,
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
    title: "Privacy Policy - SE TECH",
    description:
      "SE TECH Privacy Policy explaining how we handle website contact inquiries and information obtained through LinkedIn APIs and related services.",
    keywords: "SE TECH privacy policy, data protection, user rights",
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
    title: "Terms of Service - SE TECH",
    description:
      "Terms of Service governing use of https://setech.pk and SaaS products provided by SE TECH (Pvt) Ltd.",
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
    description: "The requested page could not be found on SE TECH.",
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

  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="title" content="${escapeAttr(route.title)}" />`,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(route.keywords)}" />`,
    `<meta name="author" content="SE TECH (Pvt) Ltd" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:site_name" content="SE TECH" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${canonicalUrl}" />`,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(route.title)}" />`,
    `<script type="application/ld+json">${safeJsonLd}</script>`,
  ].join("\n  ");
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
    console.log(`Prerendered ${route.outFile.padEnd(26)} (${words} words)`);
  }
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
