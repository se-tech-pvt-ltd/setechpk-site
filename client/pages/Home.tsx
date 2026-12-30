import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Globe,
  Landmark,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { StructuredData } from "@/components/StructuredData";
import { SEO } from "@/components/SEO";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="SE TECH — AI Omnichannel Contact Center & Banking CRM"
        description="SE TECH builds SETCONNEQ (Voice AI, IVR, WhatsApp & live chat contact center) and SetCRM (banking, KYC & SLA complaint CRM with SetAI) for Pakistan & MENA."
        keywords="SE TECH, SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM, KYC CRM, WhatsApp Business API, IVR designer, Pakistan, UAE"
        ogType="website"
      />
      <StructuredData />

      {/* Hero Section — Pure Product Suite */}
      <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-20 overflow-hidden bg-gradient-to-b from-orange-50/55 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,88,12,0.10),_transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(15,23,42,0.04),_transparent_55%)]" />

        <div className="container-width relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <motion.div initial={false} animate="visible" variants={fadeInUp}>
              <Badge
                variant="outline"
                className="border-primary/30 bg-white/80 text-primary px-3.5 py-1 text-xs font-semibold tracking-wide"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                AI Customer-Operations Product Suite
              </Badge>
            </motion.div>

            <motion.h1
              initial={false}
              animate="visible"
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08]"
            >
              Omnichannel Contact Center &amp;{" "}
              <span className="text-gradient">Enterprise CRM</span>
            </motion.h1>

            <motion.p
              initial={false}
              animate="visible"
              variants={fadeInUp}
              className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              SE TECH builds two AI-native SaaS platforms that work as one suite:
              <strong className="font-semibold text-slate-900"> SETCONNEQ</strong> for Voice AI,
              IVR, WhatsApp &amp; chat — and
              <strong className="font-semibold text-slate-900"> SetCRM</strong> for KYC, accounts,
              cards, SLA complaints &amp; SetAI data querying.
            </motion.p>

            <motion.div
              initial={false}
              animate="visible"
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <Button size="lg" className="rounded-full px-7 h-11 shadow-md shadow-primary/20" asChild>
                <Link to="/contact">
                  Book a Product Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-7 h-11 bg-white border-slate-200 hover:bg-slate-50"
                asChild
              >
                <Link to="/products">Explore Both Products</Link>
              </Button>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Voice AI &amp; SetAI Built-In
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Cloud, Private VPC &amp; On-Premise
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> English &amp; Urdu Ready
              </span>
            </div>
          </div>

          {/* Dual Unified Product Preview */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 lg:mt-14 max-w-5xl mx-auto"
          >
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)]">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200/80">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-3 text-[11px] font-medium text-slate-500">
                    SETCONNEQ Agent Workspace · Live SetCRM Embedded
                  </span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Voice · WhatsApp · Web Chat · SetCRM
                </span>
              </div>
              <img
                src="/screenshots/setconneq-agent-workspace-1024w.webp"
                srcSet="/screenshots/setconneq-agent-workspace-640w.webp 640w, /screenshots/setconneq-agent-workspace-1024w.webp 1024w, /screenshots/setconneq-agent-workspace.webp 1600w"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 1024px"
                width={1600}
                height={1000}
                loading="eager"
                decoding="sync"
                {...({ fetchpriority: "high" } as Record<string, string>)}
                alt="SETCONNEQ unified agent workspace with live voice softphone, WhatsApp, Web Chat, and embedded SetCRM KYC panel"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Two Core Products */}
      <section className="section-padding bg-slate-50/70 border-y border-slate-200/80">
        <div className="container-width">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-white">
              Our Products
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Two flagship platforms. One connected stack.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Deploy either platform standalone, or run them together for unified customer interactions, CRM records, and compliance audits.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* SETCONNEQ Card */}
            <Card className="overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all flex flex-col">
              <div className="aspect-[16/10] bg-slate-50 border-b border-slate-200 overflow-hidden">
                <img
                  src="/screenshots/setconneq-ivr-designer-640w.webp"
                  srcSet="/screenshots/setconneq-ivr-designer-640w.webp 640w, /screenshots/setconneq-ivr-designer-1024w.webp 1024w, /screenshots/setconneq-ivr-designer.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 540px"
                  width={1600}
                  height={1000}
                  loading="lazy"
                  alt="SETCONNEQ visual IVR Designer showing English and Urdu call flow routing"
                  className="w-full h-auto block"
                />
              </div>
              <CardContent className="p-6 sm:p-8 flex flex-col flex-grow">
                <Badge className="w-fit mb-3 bg-orange-600 hover:bg-orange-700 text-white">
                  AI Omnichannel Contact Center
                </Badge>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">SETCONNEQ</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  Unite Voice, SIP trunks, visual IVR, official WhatsApp Business API, Web Chat, Email, and Social — powered by bilingual Voice AI agents and automated QA ratings.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-6">
                  {[
                    "English & Urdu Voice AI agents with IVR fallback & warm handoff",
                    "Visual IVR Designer (en-US & ur-PK) + ACD queues & HD recording",
                    "Multi-agent WhatsApp (WABA), Web Chat, Email, FB & Instagram",
                    "Supervisor Listen/Whisper/Barge & AI Interaction Ratings",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3">
                  <Button className="rounded-full px-6" asChild>
                    <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                      Visit setconneq.com <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" className="rounded-full px-5" asChild>
                    <Link to="/products/cxb">Platform Overview</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* SetCRM Card */}
            <Card className="overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all flex flex-col">
              <div className="aspect-[16/10] bg-slate-50 border-b border-slate-200 overflow-hidden flex items-center justify-center p-2">
                <img
                  src="/crm/dashboard-640w.webp"
                  srcSet="/crm/dashboard-640w.webp 640w, /crm/dashboard-1024w.webp 1024w, /crm/dashboard.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 540px"
                  width={1600}
                  height={699}
                  loading="lazy"
                  alt="SetCRM operations dashboard with KPI summary cards, sales funnel, and agent charts"
                  className="w-full h-auto block rounded-lg shadow-sm border border-slate-200/70"
                />
              </div>
              <CardContent className="p-6 sm:p-8 flex flex-col flex-grow">
                <Badge className="w-fit mb-3 bg-slate-900 hover:bg-slate-800 text-white">
                  Banking &amp; Compliance CRM
                </Badge>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">SetCRM</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  Purpose-built CRM for banks, fintechs, AMCs, and regulated teams — featuring Customer 360° dossiers, KYC governance, cards &amp; accounts, TAT escalations, and SetAI.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-6">
                  {[
                    "SetAI assistant for natural-language querying of live CRM & SLA data",
                    "Time-boxed KYC verification & Customer 360° profiles",
                    "Bank accounts, card controls & 4-level complaint TAT escalations",
                    "No-code workflow builder & privacy-masked session replay audits",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3">
                  <Button className="rounded-full px-6" asChild>
                    <Link to="/products/set-crm">
                      Explore SetCRM <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="rounded-full px-5" asChild>
                    <Link to="/solutions/banking-crm">Banking CRM</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How Both Products Work Together */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              End-to-End Flow
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              From first call or WhatsApp to audited resolution
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              No swivel-chairing between separate telephony, chat, ticketing, and CRM apps.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                icon: PhoneCall,
                title: "Voice AI & IVR Engage",
                desc: "Customer reaches out via Voice/SIP, WhatsApp, or Web Chat. Voice AI or IVR handles routine requests in English or Urdu.",
              },
              {
                step: "02",
                icon: MessageSquare,
                title: "Context-Rich Handoff",
                desc: "Complex cases route to the right queue with full transcript, live call controls, and embedded SetCRM Customer 360°.",
              },
              {
                step: "03",
                icon: GitBranch,
                title: "SLA & Workflow Action",
                desc: "Agents log complaints, freeze/manage cards, or trigger no-code escalation workflows with 4-level TAT timers.",
              },
              {
                step: "04",
                icon: Bot,
                title: "SetAI & Audit Insights",
                desc: "AI Interaction Ratings score every conversation while leaders query live CRM & SLA data via SetAI with full audit replay.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-400">{item.step}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Readiness */}
      <section className="section-padding bg-slate-50/70 border-y border-slate-200/80">
        <div className="container-width">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Security & Audit Governance",
                desc: "Time-boxed KYC viewing sessions, role-based access control, HD call recordings, and privacy-masked session replay built for regulated reviews.",
                href: "/solutions/banking-crm",
                cta: "Banking & AMC CRM",
              },
              {
                icon: Landmark,
                title: "Cloud, VPC or On-Premise",
                desc: "Deploy rapidly in the cloud or inside your own private VPC / Pakistan Tier-III / on-premise environment for strict data-residency requirements.",
                href: "/compare/setcrm-vs-generic-crm",
                cta: "Compare vs. Generic CRMs",
              },
              {
                icon: Globe,
                title: "Built for Pakistan & MENA",
                desc: "Native English and Urdu (en-US / ur-PK) Voice AI and IVR prompts, WhatsApp Business API focus, and local enterprise deployment support.",
                href: "/products/set-ai",
                cta: "Explore SetAI & Voice AI",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Card key={card.title} className="bg-white border border-slate-200 shadow-sm flex flex-col">
                  <CardContent className="pt-6 space-y-3 flex flex-col flex-grow">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">{card.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-grow">{card.desc}</p>
                    <Link
                      to={card.href}
                      className="inline-flex items-center text-xs font-semibold text-primary hover:underline pt-1"
                    >
                      {card.cta} <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrations Strip */}
      <section className="section-padding">
        <div className="container-width">
          <div className="rounded-3xl bg-orange-50/70 border border-orange-200/70 p-8 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-primary border border-orange-200/70 mb-4">
              <Workflow className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Connects to your existing banking, ERP &amp; messaging stack
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-5">
              Connect SETCONNEQ and SetCRM with automation platforms, SIP carriers, core banking APIs, and webhooks.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5 mb-6">
              {["WhatsApp Cloud API", "SIP Trunks", "n8n", "Zapier", "Make.com", "REST / GraphQL APIs", "Webhooks"].map(
                (tool) => (
                  <span
                    key={tool}
                    className="bg-white border border-slate-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-800 shadow-sm"
                  >
                    {tool}
                  </span>
                ),
              )}
            </div>
            <Button variant="outline" size="sm" className="rounded-full bg-white" asChild>
              <Link to="/integrations">
                View Product Integrations <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="pb-16 lg:pb-24">
        <div className="container-width">
          <div className="relative rounded-3xl bg-slate-900 px-8 py-12 lg:px-14 lg:py-16 text-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(234,88,12,0.28),_transparent_50%)]" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                See SETCONNEQ &amp; SetCRM in action
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Schedule a live walkthrough covering Voice AI agents, WhatsApp automation, KYC
                workflows, 4-level TAT escalations, and SetAI querying.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button size="lg" className="rounded-full px-8 h-11 bg-primary hover:bg-orange-600 text-white" asChild>
                  <Link to="/contact">
                    Book a Demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7 h-11 bg-transparent border-slate-700 text-slate-100 hover:bg-slate-800 hover:text-white"
                  asChild
                >
                  <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                    Visit setconneq.com <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
