import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Globe, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

export default function TermsOfService() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      body: "By accessing or using https://setech.pk and related services provided by SE TECH (Pvt) Ltd (\"SE TECH\", \"we\", \"our\"), you agree to these Terms of Service. If you do not agree, please discontinue use of the website.",
    },
    {
      title: "2. Use of Website & Services",
      body: "This website provides information about SE TECH's SaaS products (SETCONNEQ and SetCRM) and supported integrations. You agree to use the website only for lawful purposes and not to disrupt, scrape abusively, or attempt unauthorized access to our systems.",
    },
    {
      title: "3. Intellectual Property",
      body: "All content, branding, trademarks, graphics, and software showcased on this website remain the property of SE TECH (Pvt) Ltd or their respective owners. Third-party logos (such as Zapier, Make.com, and n8n) are used solely to identify integration capabilities and remain the trademarks of their respective owners.",
    },
    {
      title: "4. Software Agreements & Pricing",
      body: "Specific commercial terms, service-level agreements (SLAs), data residency, and pricing for SetCRM or SETCONNEQ deployments are governed by separate written agreements executed with SE TECH (Pvt) Ltd.",
    },
    {
      title: "5. Limitation of Liability",
      body: "Information on this website is provided on an \"as is\" basis for general informational purposes. To the fullest extent permitted by applicable law, SE TECH is not liable for indirect, incidental, or consequential damages arising from your use of the website.",
    },
    {
      title: "6. Privacy",
      body: "Your submission of personal information through this website is also governed by our Privacy Policy. Please review it to understand how we handle contact form inquiries and API-connected data.",
    },
    {
      title: "7. Changes to These Terms",
      body: "We may update these Terms of Service from time to time. Continued use of the website after updates are posted constitutes acceptance of the revised terms.",
    },
  ];

  return (
    <div className="overflow-hidden min-h-screen bg-slate-50/50 pb-16">
      <SEO
        title="Terms of Service — SE TECH (Pvt) Ltd"
        description="Review the Terms of Service governing use of setech.pk and enterprise SaaS platforms (SETCONNEQ and SetCRM) provided by SE TECH (Pvt) Ltd."
      />

      <section className="bg-slate-900 text-white py-14 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="container-width text-center max-w-4xl mx-auto relative z-10">
          <Badge variant="outline" className="mb-4 border-orange-500/40 text-orange-400 bg-orange-500/10 px-3 py-1">
            Legal
          </Badge>
          <h1 className="text-3xl lg:text-5xl font-bold mb-4 tracking-tight">Terms of Service</h1>
          <p className="text-slate-300 text-sm lg:text-base max-w-2xl mx-auto">
            Last Updated: <span className="font-semibold text-white">December 2026</span>
          </p>
        </div>
      </section>

      <section className="container-width max-w-4xl mx-auto pt-10 px-4 sm:px-6 space-y-6">
        {sections.map((section) => (
          <Card key={section.title} className="border-border/60 shadow-sm">
            <CardContent className="pt-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-primary shrink-0" />
                <h2 className="text-lg font-bold tracking-tight">{section.title}</h2>
              </div>
              <p className="text-slate-700 leading-relaxed text-sm lg:text-base">
                {section.body}
              </p>
            </CardContent>
          </Card>
        ))}

        <Card className="border-border/60 shadow-sm bg-orange-500/5">
          <CardContent className="pt-6 space-y-3">
            <h2 className="text-lg font-bold tracking-tight">Contact Us</h2>
            <p className="text-sm lg:text-base text-slate-700">
              For questions about these terms, reach SE TECH (Pvt) Ltd at:
            </p>
            <div className="space-y-1.5 text-sm lg:text-base">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a href="mailto:info@setech.pk" className="text-primary hover:underline font-medium">
                  info@setech.pk
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary shrink-0" />
                <a href="https://setech.pk" className="text-primary hover:underline font-medium">
                  https://setech.pk
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center pt-4 flex items-center justify-center gap-6 text-sm">
          <Link to="/privacy-policy" className="text-primary hover:underline font-medium">
            Privacy Policy
          </Link>
          <Link to="/" className="text-primary hover:underline font-medium">
            &larr; Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
