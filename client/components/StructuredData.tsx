import { useEffect } from "react";

export function StructuredData() {
  useEffect(() => {
    // Prerendered static HTML already embeds the full @graph JSON-LD; skip duplicate injection.
    if (document.querySelector('script[type="application/ld+json"]')) {
      return;
    }

    const graphSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://setech.pk/#organization",
          name: "SE TECH (Pvt) Ltd",
          legalName: "SE TECH (PRIVATE) LIMITED",
          alternateName: "SE TECH",
          foundingDate: "2024",
          url: "https://setech.pk",
          logo: {
            "@type": "ImageObject",
            url: "https://setech.pk/favicon-512.png",
            width: 512,
            height: 512,
          },
          description:
            "SaaS product company building SETCONNEQ (AI omnichannel contact center with Voice AI agents, IVR, WhatsApp & chat) and SetCRM (enterprise banking & compliance CRM with SetAI).",
          email: "info@setech.pk",
          telephone: "+92-333-2413454",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Karachi",
            addressCountry: "PK",
          },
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
        },
        {
          "@type": "WebSite",
          "@id": "https://setech.pk/#website",
          name: "SE TECH",
          url: "https://setech.pk",
          publisher: { "@id": "https://setech.pk/#organization" },
        },
        {
          "@type": "SoftwareApplication",
          name: "SETCONNEQ",
          alternateName: "CXB Platform",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Omnichannel Contact Center & ACD",
          operatingSystem: "Web Browser, Cloud, On-Premise",
          url: "https://setconneq.com",
          sameAs: ["https://www.g2.com/products/setconneq/reviews"],
          description:
            "AI-powered omnichannel contact center uniting Voice AI agents, SIP trunks, visual IVR Designer (en-US/ur-PK), official WhatsApp Business API, Web Chat, Email, Facebook, Instagram, and AI Interaction Ratings.",
          publisher: { "@id": "https://setech.pk/#organization" },
          featureList: [
            "Bilingual English & Urdu Voice AI Agents",
            "Visual IVR Designer (en-US & ur-PK)",
            "Official Multi-Agent WhatsApp Business API (WABA)",
            "SIP Trunks, ACD Queues & HD Call Recording",
            "Supervisor Listen, Whisper & Barge",
            "AI Interaction Ratings & Quality Assurance",
          ],
        },
        {
          "@type": "SoftwareApplication",
          name: "SetCRM",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Banking & Enterprise CRM",
          operatingSystem: "Web Browser, Cloud, On-Premise",
          url: "https://setech.pk/products/set-crm",
          sameAs: ["https://www.g2.com/products/setcrm/reviews"],
          description:
            "Enterprise CRM for banking, fintech, AMC, and compliance-driven operations featuring SetAI natural-language data querying, Customer 360° profiles, KYC verification, accounts and cards management, 4-level TAT complaint escalations, visual workflows, and privacy-masked session replay audits.",
          publisher: { "@id": "https://setech.pk/#organization" },
          featureList: [
            "SetAI Natural-Language Data Querying",
            "Time-Boxed KYC Onboarding & Compliance Hub",
            "Customer 360° Profiles",
            "Bank Accounts & Cards Lifecycle Workspace",
            "Complaint Intake & 4-Level TAT Escalations",
            "No-Code Visual Workflow Creator",
            "Privacy-Masked Session Replay Audits",
          ],
        },
      ],
    };

    const id = "structured-data-graph";
    const existing = document.getElementById(id);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    script.text = JSON.stringify(graphSchema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(id);
      if (el) el.remove();
    };
  }, []);

  return null;
}
