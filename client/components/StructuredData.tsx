import { useEffect } from "react";

export function StructuredData() {
  useEffect(() => {
    const graphSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://setech.pk/#organization",
          name: "SE TECH (Pvt) Ltd",
          alternateName: "SE TECH",
          url: "https://setech.pk",
          logo: {
            "@type": "ImageObject",
            url: "https://setech.pk/favicon-512.png",
            width: 512,
            height: 512,
          },
          description:
            "Technology solutions provider specializing in custom software development, SetCRM, SETCONNEQ AI omnichannel contact center, cloud integrations, and dedicated engineering teams.",
          email: "info@setech.pk",
          telephone: "+92-333-2413454",
          address: {
            "@type": "PostalAddress",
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
          "@type": "Service",
          serviceType: "Software Development",
          provider: { "@id": "https://setech.pk/#organization" },
          areaServed: [
            { "@type": "Country", name: "Pakistan" },
            { "@type": "Country", name: "United Arab Emirates" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Technology Services",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Custom Software Development",
                  description:
                    "Tailored software solutions built to meet unique business requirements.",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Cloud & API Integrations",
                  description:
                    "Workflow automation and system integrations using REST/GraphQL APIs, n8n, Zapier, and Make.com.",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Dedicated Engineering Teams",
                  description:
                    "Vetted developers, designers, and technical experts working as an extension of your team.",
                },
              },
            ],
          },
        },
        {
          "@type": "SoftwareApplication",
          name: "SetCRM",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web Browser",
          url: "https://setech.pk/products/set-crm",
          description:
            "Enterprise CRM platform for banking, fintech, and compliance-driven operations with KYC workflows, customer accounts, cards management, ticketing, automation, and session audit replay.",
          publisher: { "@id": "https://setech.pk/#organization" },
          featureList: [
            "KYC Onboarding & Compliance Hub",
            "Customer 360° Profiles",
            "Accounts & Cards Lifecycle Workspace",
            "Complaint & SLA Ticketing",
            "No-Code Visual Workflow Creator",
            "Session Replay Audits",
          ],
        },
        {
          "@type": "SoftwareApplication",
          name: "SETCONNEQ",
          alternateName: "CXB Platform",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Omnichannel Contact Center & ACD",
          operatingSystem: "Web Browser, Cloud, On-Premise",
          url: "https://setconneq.com",
          description:
            "AI-powered omnichannel contact center uniting Voice/SIP trunks, visual IVR Designer, WhatsApp Business API, Web Chat, Email, Facebook, and Instagram with English and Urdu AI.",
          publisher: { "@id": "https://setech.pk/#organization" },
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
