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
        description="Explore SE TECH's SaaS platforms: SetCRM for compliance-driven CRM, KYC, accounts, cards, and workflow automation, and SETCONNEQ for AI omnichannel contact center operations."
        keywords="SetCRM, SETCONNEQ, CXB platform, CRM software, omnichannel contact center, WhatsApp Business API, IVR designer, workflow automation, KYC CRM"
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
              <div className="relative rounded-xl overflow-hidden shadow-xl border bg-slate-900 aspect-video group">
                <img
                  src="/crm/dashboard.webp"
                  alt="SetCRM live operations dashboard"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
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
                  "KYC Onboarding & Customer 360° Profiles",
                  "Accounts, Cards & SLA Ticketing",
                  "No-Code Visual Workflow Creator",
                  "Session Replay Audit Trails",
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
                  "Voice, SIP Trunks, ACD Queues & Visual IVR Designer",
                  "Official Multi-Agent WhatsApp Business API (WABA)",
                  "24/7 English & Urdu AI Bot + AI Interaction Ratings",
                  "Supervisor Listen / Whisper / Barge & HD Recording",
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
              <div className="relative rounded-xl overflow-hidden shadow-xl border bg-slate-900 aspect-video flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-slate-900/70 z-10" />
                <div className="relative z-20 text-center px-6">
                  <span className="text-xs uppercase tracking-widest text-orange-300 font-semibold block mb-2">
                    Omnichannel Contact Center
                  </span>
                  <h3 className="text-3xl font-bold text-white">SETCONNEQ</h3>
                  <p className="text-sm text-slate-200 mt-1">Voice · WhatsApp · Web Chat · Email · Social</p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
                  alt="SETCONNEQ omnichannel analytics"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
