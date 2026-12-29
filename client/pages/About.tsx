import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Bot, ExternalLink, Globe, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

export default function About() {
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="About SE TECH - SaaS Product Company for Omnichannel & CRM"
        description="SE TECH (Pvt) Ltd is a product-focused software company building SETCONNEQ (AI omnichannel contact center) and SetCRM (banking & compliance CRM with SetAI) for Pakistan and MENA."
        keywords="about SE TECH, SETCONNEQ company, SetCRM company, SaaS product company Pakistan, AI contact center UAE"
      />

      {/* Hero */}
      <section className="bg-secondary/30 py-14 lg:py-20">
        <div className="container-width text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-3 border-primary/30 text-primary bg-white">
            About SE TECH
          </Badge>
          <h1 className="text-3xl lg:text-5xl font-extrabold mb-4 tracking-tight">
            Building the AI Customer-Operations Suite for Pakistan &amp; MENA
          </h1>
          <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
            SE TECH (Pvt) Ltd is a product company focused on two tightly integrated platforms:
            <strong className="font-semibold text-foreground"> SETCONNEQ</strong> (AI omnichannel contact center) and
            <strong className="font-semibold text-foreground"> SetCRM</strong> (enterprise banking &amp; compliance CRM with SetAI).
          </p>
        </div>
      </section>

      {/* Focus Pillars */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-primary/5 border-none">
              <CardContent className="pt-6 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold">Product-First Focus</h2>
                <p className="text-sm text-muted-foreground">
                  Every engineering release strengthens our core platforms — SETCONNEQ and SetCRM — rather than one-off client projects.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-none">
              <CardContent className="pt-6 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold">Practical AI</h2>
                <p className="text-sm text-muted-foreground">
                  Voice AI agents with IVR guardrails, automated QA ratings, and SetAI natural-language data querying built directly into live workflows.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-none">
              <CardContent className="pt-6 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold">Built for Regulation</h2>
                <p className="text-sm text-muted-foreground">
                  Time-boxed KYC sessions, 4-level TAT escalations, privacy-masked session replay, and cloud or on-premise deployment options.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Two Products Story */}
      <section className="section-padding bg-secondary/30">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <Badge variant="outline" className="bg-white">Why We Built It</Badge>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">
                Contact centers and CRMs shouldn&apos;t live in separate silos
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Support and operations teams in Pakistan and the UAE were forced to stitch together global contact-center tools with no Urdu AI, disconnected WhatsApp phones, and rigid legacy CRMs that couldn&apos;t match local KYC and SLA rules.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex gap-3">
                  <Bot className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">SETCONNEQ (Omnichannel + Voice AI)</h3>
                    <p className="text-sm text-muted-foreground">
                      Voice/SIP, Visual IVR (en-US / ur-PK), WhatsApp Business API, Web Chat, Email, Social &amp; AI Interaction Ratings.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Globe className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">SetCRM (Enterprise CRM + SetAI)</h3>
                    <p className="text-sm text-muted-foreground">
                      Customer 360°, KYC, Accounts &amp; Cards, 4-level TAT complaints, no-code workflows, audit replay &amp; SetAI natural-language querying.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-3">
                <Button className="rounded-full px-6" asChild>
                  <Link to="/products">
                    Explore Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-full px-6 bg-white" asChild>
                  <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                    setconneq.com <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg">
              <img
                src="/screenshots/setconneq-agent-workspace-640w.webp"
                srcSet="/screenshots/setconneq-agent-workspace-640w.webp 640w, /screenshots/setconneq-agent-workspace-1024w.webp 1024w, /screenshots/setconneq-agent-workspace.webp 1600w"
                sizes="(max-width: 1024px) 100vw, 540px"
                width={1600}
                height={1000}
                loading="lazy"
                alt="SETCONNEQ agent workspace with embedded SetCRM KYC panel"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding">
        <div className="container-width text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-8">Built for high-trust customer operations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Banks & Digital Banking",
              "Asset Management (AMCs)",
              "Fintech & Payments",
              "Insurance",
              "Real Estate & PropTech",
              "Healthcare & Clinics",
              "E-Commerce & Retail",
              "Education & Admissions",
            ].map((industry) => (
              <div
                key={industry}
                className="p-4 border rounded-xl bg-white hover:border-primary/50 hover:text-primary transition-colors cursor-default"
              >
                <span className="font-semibold text-sm">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container-width text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Talk to the product team</h2>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            See how SETCONNEQ and SetCRM fit your channels, compliance workflows, and deployment model.
          </p>
          <Button size="lg" className="rounded-full px-7 bg-primary hover:bg-orange-600 text-white" asChild>
            <Link to="/contact">Book a Demo</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
