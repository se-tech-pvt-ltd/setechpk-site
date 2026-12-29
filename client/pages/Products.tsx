import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

export default function Products() {
  return (
    <div className="overflow-hidden">
      <SEO
        title="Our Products - SetCRM & SETCONNEQ Omnichannel"
        description="Explore SE TECH's two AI SaaS products: SETCONNEQ (omnichannel contact center with Voice AI agents, visual IVR, WhatsApp & chat) and SetCRM (banking & compliance CRM with SetAI)."
        keywords="SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM, WhatsApp Business API, IVR designer, KYC CRM"
      />
      {/* Hero */}
      <section className="bg-secondary/30 py-12 lg:py-20">
        <div className="container-width text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-3">Our Products</Badge>
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Enterprise-Grade SaaS Solutions</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Powerful platforms built in-house to streamline operations, automate customer engagement, and scale compliance-ready teams.
          </p>
        </div>
      </section>

      {/* Products List */}
      <section className="section-padding">
        <div className="container-width space-y-16">
          {/* SET CRM */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-slate-200 bg-slate-50 aspect-[16/10] flex items-center justify-center p-3 group">
                <img
                  src="/crm/dashboard-640w.webp"
                  srcSet="/crm/dashboard-640w.webp 640w, /crm/dashboard-1024w.webp 1024w, /crm/dashboard.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 540px"
                  width={1600}
                  height={699}
                  alt="SetCRM live operations dashboard"
                  className="w-full h-auto block rounded-lg shadow-sm border border-slate-200/70 group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Badge className="mb-3">Customer Relationship Management</Badge>
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">SetCRM</h2>
              <p className="text-base text-muted-foreground mb-6">
                An enterprise CRM tailored for financial services and compliance-driven operations needing KYC tracking, accounts/cards management, SLA ticketing, visual workflows, and session replay audits.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "SetAI Natural-Language Querying of Live CRM & SLA Data",
                  "KYC Onboarding & Customer 360° Profiles",
                  "Accounts, Cards & 4-Level Complaint TAT Escalations",
                  "No-Code Workflows & Privacy-Masked Session Replay Audits",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="rounded-full px-6" asChild>
                <Link to="/products/set-crm">
                  Explore SetCRM <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* SETCONNEQ (formerly CXB) */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-3 bg-orange-600 hover:bg-orange-700">AI Omnichannel Contact Center</Badge>
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">SETCONNEQ (formerly CXB)</h2>
              <p className="text-base text-muted-foreground mb-6">
                SE TECH&apos;s complete AI omnichannel platform uniting Voice/SIP trunks, visual IVR Designer, Official WhatsApp Business API, Website Live Chat, Email, Facebook, and Instagram — with cloud and on-premise deployment options.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Bilingual English & Urdu Voice AI Agents + Visual IVR Designer",
                  "Official Multi-Agent WhatsApp Business API (WABA)",
                  "Web Live Chat, Email, Facebook & Instagram in One Desk",
                  "Supervisor Listen / Whisper / Barge & AI Interaction Ratings",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-orange-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="rounded-full px-6 bg-orange-600 hover:bg-orange-700" asChild>
                  <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                    Visit setconneq.com <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-6" asChild>
                  <Link to="/products/cxb">Overview</Link>
                </Button>
              </div>
            </div>
            <div>
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-slate-200 bg-white aspect-[16/10] group">
                <img
                  src="/screenshots/setconneq-agent-workspace-640w.webp"
                  srcSet="/screenshots/setconneq-agent-workspace-640w.webp 640w, /screenshots/setconneq-agent-workspace-1024w.webp 1024w, /screenshots/setconneq-agent-workspace.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 540px"
                  width={1600}
                  height={1000}
                  alt="SETCONNEQ unified agent workspace with live voice softphone, Web Chat, WhatsApp, and embedded SetCRM KYC panel"
                  className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
