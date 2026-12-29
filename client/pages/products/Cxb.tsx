import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart2, Bot, CheckCircle, ExternalLink, Globe, MessageSquare, PhoneCall, Share2, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

export default function Cxb() {
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="SETCONNEQ - AI Omnichannel Contact Center & Voice AI Agents"
        description="SETCONNEQ (formerly CXB) unites bilingual English & Urdu Voice AI agents, SIP trunks, visual IVR Designer, WhatsApp Business API, Web Chat, Email, Social, and AI Interaction Ratings."
        keywords="SETCONNEQ, Voice AI agents, omnichannel contact center Pakistan, WhatsApp Business API, IVR designer, SIP trunks, English Urdu AI bot"
      />

      {/* Hero */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/20 via-slate-950 to-slate-950" />
        <div className="container-width relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-orange-600 hover:bg-orange-700 text-white">
              Now Available as SETCONNEQ
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              AI Omnichannel &amp; <br />
              <span className="text-orange-400">Voice AI Agents</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              SETCONNEQ (formerly CXB) unites bilingual English &amp; Urdu Voice AI agents, visual IVR Designer, SIP trunks, official WhatsApp Business API, Web Chat, Email, Facebook, and Instagram — natively paired with SetCRM.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="rounded-full px-7 bg-orange-600 hover:bg-orange-700 text-white" asChild>
                <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                  Visit setconneq.com <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-7 border-slate-700 text-slate-100 bg-transparent hover:bg-slate-900 hover:text-white" asChild>
                <Link to="/contact">Book a Demo</Link>
              </Button>
            </div>
          </div>

          {/* Product Previews */}
          <div className="mt-12 grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-white shadow-2xl">
              <img
                src="/screenshots/setconneq-agent-workspace-640w.webp"
                srcSet="/screenshots/setconneq-agent-workspace-640w.webp 640w, /screenshots/setconneq-agent-workspace-1024w.webp 1024w, /screenshots/setconneq-agent-workspace.webp 1600w"
                sizes="(max-width: 1024px) 100vw, 540px"
                width={1600}
                height={1000}
                alt="SETCONNEQ unified agent workspace with live voice softphone, Web Chat, WhatsApp, and embedded SetCRM KYC panel"
                className="w-full h-auto block"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-white shadow-2xl">
              <img
                src="/screenshots/setconneq-ivr-designer-640w.webp"
                srcSet="/screenshots/setconneq-ivr-designer-640w.webp 640w, /screenshots/setconneq-ivr-designer-1024w.webp 1024w, /screenshots/setconneq-ivr-designer.webp 1600w"
                sizes="(max-width: 1024px) 100vw, 540px"
                width={1600}
                height={1000}
                alt="SETCONNEQ visual IVR Designer with English and Urdu call flow routing"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="section-padding">
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">Complete AI Omnichannel Capabilities</h2>
            <p className="text-base text-muted-foreground">
              Built for fast-growing support teams, banks, fintechs, and AMCs in Pakistan and MENA.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Bot className="h-6 w-6 text-primary" />,
                title: "Bilingual Voice AI Agents",
                desc: "Autonomous English & Urdu Voice AI agents handle inbound calls over SIP with deterministic IVR fallback and warm human handoffs."
              },
              {
                icon: <PhoneCall className="h-6 w-6 text-primary" />,
                title: "Voice, SIP & ACD Queues",
                desc: "Full voice channel with SIP trunks, skill-based ACD routing, HD call recording, and Supervisor Listen/Whisper/Barge."
              },
              {
                icon: <Workflow className="h-6 w-6 text-primary" />,
                title: "Visual IVR Designer",
                desc: "Drag-and-drop call flow designer supporting English (en-US) and Urdu (ur-PK) prompts, menus, and queue routing."
              },
              {
                icon: <MessageSquare className="h-6 w-6 text-primary" />,
                title: "Unified Omnichannel Inbox",
                desc: "Handle WhatsApp Business API (WABA), Web Live Chat, Email, Facebook, and Instagram in one shared agent desk."
              },
              {
                icon: <BarChart2 className="h-6 w-6 text-primary" />,
                title: "AI Interaction Ratings",
                desc: "Automated quality scoring, sentiment tracking, SLA visibility, and live contact-center dashboards."
              },
              {
                icon: <Share2 className="h-6 w-6 text-primary" />,
                title: "Cloud or On-Premise",
                desc: "Deploy rapidly in the cloud or on-premise / local Tier-III infrastructure for regulated banking and AMC workloads."
              }
            ].map((feature) => (
              <Card key={feature.title} className="hover:shadow-lg transition-all border-border/70">
                <CardContent className="pt-6">
                  <div className="mb-3 bg-primary/10 w-fit p-2.5 rounded-xl">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-padding bg-secondary/40">
        <div className="container-width">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-background p-6 rounded-xl shadow-sm border">
              <h3 className="text-xl font-bold mb-3">Embedded with SetCRM</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Give agents live KYC profiles, bank accounts, cards, and 4-level TAT complaint workflows right inside the call and chat screen.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm font-medium">
                  <CheckCircle className="h-4 w-4 text-primary" /> Single screen across Voice, WhatsApp &amp; CRM
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <CheckCircle className="h-4 w-4 text-primary" /> SetAI querying across interaction &amp; complaint data
                </li>
              </ul>
            </div>
            <div className="bg-background p-6 rounded-xl shadow-sm border">
              <h3 className="text-xl font-bold mb-3">Explore Pricing &amp; Comparisons</h3>
              <p className="text-sm text-muted-foreground mb-4">
                View live plans, screenshots, architecture details, and comparisons on setconneq.com.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm font-medium">
                  <CheckCircle className="h-4 w-4 text-primary" /> Clear per-agent pricing &amp; PKR billing options
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <CheckCircle className="h-4 w-4 text-primary" /> Dedicated Enterprise &amp; On-Premise deployments
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container-width">
          <div className="bg-slate-900 rounded-2xl p-10 text-center text-white">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">Ready to See SETCONNEQ Live?</h2>
            <p className="text-slate-300 text-lg mb-6 max-w-2xl mx-auto">
              Visit setconneq.com for Voice AI details, plans, and product comparisons.
            </p>
            <Button size="lg" className="rounded-full px-7 bg-orange-600 hover:bg-orange-700 text-white" asChild>
              <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                Go to setconneq.com <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
