import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, ArrowRight, CheckCircle, GitBranch, Link as LinkIcon, Workflow, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

export default function Integrations() {
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Integrations — SIP, WhatsApp, Banking APIs & n8n | SE TECH"
        description="Connect SETCONNEQ and SetCRM with SIP trunks, WhatsApp Business API, core banking & card APIs, webhooks, n8n, Zapier, and Make.com."
        keywords="SETCONNEQ integrations, SetCRM integrations, n8n, Zapier, Make.com, WhatsApp Business API, SIP trunks, core banking API"
      />
      {/* Hero */}
      <section className="bg-secondary/30 py-12 lg:py-20">
        <div className="container-width text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-3 border-primary/30 text-primary bg-white">
            Product Integrations
          </Badge>
          <h1 className="text-3xl lg:text-5xl font-extrabold mb-4 tracking-tight">
            Connect SETCONNEQ &amp; SetCRM to Your Stack
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sync customer records, automate ticket escalations, and connect voice/messaging events to your core banking, ERP, and automation tools via APIs and webhooks.
          </p>
        </div>
      </section>

      {/* Supported Automation Platforms */}
      <section className="section-padding">
        <div className="container-width">
          <h2 className="text-2xl font-bold mb-8 text-center">Automation Platforms Supported</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-all border-primary/20">
              <CardContent className="pt-6 text-center">
                <a href="https://zapier.com" target="_blank" rel="noopener noreferrer" className="block">
                  <div className="h-24 flex items-center justify-center mx-auto mb-6 bg-white rounded-lg p-4">
                    <img
                      src="/integrations/zapier.webp"
                      width={175}
                      height={80}
                      alt="Zapier"
                      className="h-20 w-auto object-contain hover:scale-105 transition-transform mix-blend-darken"
                    />
                  </div>
                </a>
                <h3 className="text-lg font-bold mb-2">Zapier</h3>
                <p className="text-sm text-muted-foreground">
                  Connect SETCONNEQ leads and SetCRM complaint events to thousands of cloud apps without code.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-all border-primary/20">
              <CardContent className="pt-6 text-center">
                <a href="https://make.com" target="_blank" rel="noopener noreferrer" className="block">
                  <div className="h-24 flex items-center justify-center mx-auto mb-6">
                    <img
                      src="/integrations/make.webp"
                      width={80}
                      height={80}
                      alt="Make.com"
                      className="h-20 w-auto object-contain hover:scale-105 transition-transform"
                    />
                  </div>
                </a>
                <h3 className="text-lg font-bold mb-2">Make.com</h3>
                <p className="text-sm text-muted-foreground">
                  Build multi-step visual scenarios triggered by inbound WhatsApp messages, calls, or SLA breaches.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-all border-primary/20">
              <CardContent className="pt-6 text-center">
                <a href="https://n8n.io" target="_blank" rel="noopener noreferrer" className="block">
                  <div className="h-24 flex items-center justify-center mx-auto mb-6">
                    <img
                      src="/integrations/n8n.webp"
                      width={80}
                      height={80}
                      alt="n8n"
                      className="h-20 w-auto object-contain hover:scale-105 transition-transform"
                    />
                  </div>
                </a>
                <h3 className="text-lg font-bold mb-2">n8n</h3>
                <p className="text-sm text-muted-foreground">
                  Self-hosted workflow automation ideal for private-VPC and on-premise banking deployments.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Integration Use Cases */}
      <section className="section-padding bg-secondary/30">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-6">Real Suite Workflows</h2>
              <div className="space-y-6">
                {[
                  {
                    icon: <GitBranch className="h-5 w-5 text-primary" />,
                    title: "Voice / WhatsApp → SetCRM Lead & Case",
                    desc: "Automatically open or enrich Customer 360° profiles and complaints straight from live SETCONNEQ calls and chats.",
                  },
                  {
                    icon: <Workflow className="h-5 w-5 text-primary" />,
                    title: "Core Banking & Card APIs",
                    desc: "Sync real-time balances, card statuses, transaction histories, and E-Form updates directly inside SetCRM.",
                  },
                  {
                    icon: <LinkIcon className="h-5 w-5 text-primary" />,
                    title: "TAT Escalations & Webhooks",
                    desc: "Push instant alerts to Slack, Teams, email, or internal ops systems whenever a complaint crosses an SLA threshold.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-base">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-background p-6 rounded-xl shadow-xl border">
              <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 flex-wrap">
                <div className="px-3 py-2 rounded-lg bg-orange-50 border border-orange-200 text-orange-700 font-bold text-xs sm:text-sm">
                  WhatsApp / SIP
                </div>
                <ArrowRight className="text-muted-foreground h-4 w-4" />
                <div className="px-3 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs sm:text-sm">
                  SETCONNEQ
                </div>
                <ArrowRight className="text-muted-foreground h-4 w-4" />
                <div className="px-3 py-2 rounded-lg bg-primary/10 border border-primary/30 text-primary font-bold text-xs sm:text-sm">
                  SetCRM + Core API
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-1.5 bg-secondary rounded w-3/4" />
                <div className="h-1.5 bg-secondary rounded w-full" />
                <div className="h-1.5 bg-secondary rounded w-5/6" />
              </div>
              <div className="mt-6 p-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-medium flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5" /> Event Synced &amp; Logged for Audit
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-width text-center">
          <h2 className="text-2xl font-bold mb-8">Why Connect Your Channels &amp; CRM</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: <Zap className="h-6 w-6 text-amber-500" />, title: "Zero Manual Entry", desc: "Auto-sync calls, chats & cases." },
              { icon: <CheckCircle className="h-6 w-6 text-emerald-500" />, title: "Fewer Errors", desc: "Single source of customer truth." },
              { icon: <Activity className="h-6 w-6 text-blue-500" />, title: "Faster Resolution", desc: "Live context on every interaction." },
              { icon: <LinkIcon className="h-6 w-6 text-purple-500" />, title: "Full Auditability", desc: "Webhook & session logs end-to-end." },
            ].map((benefit) => (
              <div key={benefit.title} className="p-5 border rounded-xl bg-white">
                <div className="mx-auto w-fit mb-3">{benefit.icon}</div>
                <h3 className="font-bold mb-1 text-sm">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary/5">
        <div className="container-width text-center">
          <h2 className="text-2xl font-bold mb-4">Need to connect a specific core system?</h2>
          <Button size="lg" className="rounded-full px-6" asChild>
            <Link to="/contact">Talk to Our Product Team</Link>
          </Button>
          <p className="text-xs text-muted-foreground mt-8 max-w-2xl mx-auto">
            All trademarks, logos, and brand names are the property of their respective owners. Zapier, Make.com, and n8n logos identify integration compatibility and do not imply endorsement.
          </p>
        </div>
      </section>
    </div>
  );
}
