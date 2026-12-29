import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, CheckCircle, ExternalLink, Landmark, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

export default function Products() {
  return (
    <div className="overflow-hidden">
      <SEO
        title="Products — SETCONNEQ Omnichannel & SetCRM | SE TECH"
        description="Explore SE TECH's AI SaaS suite: SETCONNEQ omnichannel contact center with Voice AI agents and SetCRM banking, KYC & complaint CRM with SetAI querying."
        keywords="SETCONNEQ, SetCRM, SetAI, Voice AI agents, omnichannel contact center, banking CRM, WhatsApp Business API, IVR designer, KYC CRM"
      />
      {/* Hero */}
      <section className="bg-secondary/30 py-12 lg:py-20">
        <div className="container-width text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-3 border-primary/30 text-primary bg-white">
            Our Products
          </Badge>
          <h1 className="text-3xl lg:text-5xl font-extrabold mb-4 tracking-tight">
            AI Omnichannel Contact Center &amp; Banking CRM Suite
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            SE TECH builds two tightly integrated platforms designed for high-growth customer support
            teams and regulated enterprises across Pakistan, the UAE, and MENA. Deploy either
            platform standalone or run them together on one unified customer record.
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
                An enterprise CRM tailored for banks, fintechs, AMCs, and compliance-driven service
                operations needing time-boxed KYC access, accounts/cards management, 4-level TAT
                complaint escalations, visual workflows, privacy-masked session replay audits, and
                SetAI natural-language querying.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "SetAI Natural-Language Querying of Live CRM & SLA Data",
                  "KYC Onboarding & Customer 360° Profiles",
                  "Accounts, Cards & 4-Level Complaint TAT Escalations",
                  "No-Code Workflows & Privacy-Masked Session Replay Audits",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="rounded-full px-6" asChild>
                  <Link to="/products/set-crm">
                    Explore SetCRM <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-6" asChild>
                  <Link to="/compare/setcrm-vs-generic-crm">Compare vs. Generic CRMs</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* SETCONNEQ (formerly CXB) */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-3 bg-orange-600 hover:bg-orange-700">AI Omnichannel Contact Center</Badge>
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">SETCONNEQ (formerly CXB)</h2>
              <p className="text-base text-muted-foreground mb-6">
                SE TECH&apos;s complete AI omnichannel contact center uniting Voice/SIP trunks,
                bilingual Voice AI agents, visual IVR Designer (en-US / ur-PK), Official WhatsApp
                Business API, Website Live Chat, Email, Facebook, and Instagram — with cloud,
                private-VPC, and on-premise deployment options.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Bilingual English & Urdu Voice AI Agents + Visual IVR Designer",
                  "Official Multi-Agent WhatsApp Business API (WABA)",
                  "Web Live Chat, Email, Facebook & Instagram in One Desk",
                  "Supervisor Listen / Whisper / Barge & AI Interaction Ratings",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-orange-600 shrink-0" />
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

      {/* Suite Architecture & Deployment Matrix */}
      <section className="section-padding bg-slate-50 border-y border-slate-200/80">
        <div className="container-width max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-white">
              Suite Matrix
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              Suite Architecture &amp; Deployment Matrix
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              How SETCONNEQ, SetCRM, and the combined SE TECH suite map across channels, AI
              automation, compliance governance, and hosting environments.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">Dimension</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">SETCONNEQ</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">SetCRM</th>
                  <th className="py-3.5 px-5 font-semibold text-primary">Combined Suite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  [
                    "Primary Role",
                    "Omnichannel contact center & live engagement desk",
                    "Banking, KYC, accounts/cards & complaint CRM",
                    "Single screen from first call/chat to audited resolution",
                  ],
                  [
                    "Built-In AI",
                    "Voice AI agents (en-US/ur-PK) & AI Interaction Ratings",
                    "SetAI natural-language querying of live CRM & SLA data",
                    "Automated intake, QA scoring & plain-language reporting",
                  ],
                  [
                    "Core Channels / Entities",
                    "Voice/SIP, IVR, WhatsApp (WABA), Web Chat, Email, FB & IG",
                    "Customer 360°, KYC, Accounts, Cards, Loans, E-Forms & TAT",
                    "Live KYC & complaint panels embedded directly in agent calls",
                  ],
                  [
                    "Compliance & Audit Controls",
                    "HD call recording, Listen/Whisper/Barge & risk flags",
                    "Time-boxed KYC sessions, RBAC & masked session replay",
                    "End-to-end interaction, access & workflow audit trail",
                  ],
                  [
                    "Deployment Options",
                    "Cloud, Private VPC, or On-Premise",
                    "Cloud, Private VPC, or On-Premise",
                    "Unified single-tenant VPC or Pakistan/MENA on-premise",
                  ],
                ].map(([dim, sc, crm, combined]) => (
                  <tr key={dim} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-medium text-slate-900">{dim}</td>
                    <td className="py-3.5 px-5 text-slate-700">{sc}</td>
                    <td className="py-3.5 px-5 text-slate-700">{crm}</td>
                    <td className="py-3.5 px-5 font-medium text-slate-900">{combined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Deep-Dive Guides & Architecture */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              Architecture &amp; Comparisons
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              Deep-Dive Guides &amp; Architecture
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Evaluate how our AI capabilities, regulated banking architecture, and CRM data model fit your organization.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/products/set-ai"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Bot className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                SetAI &amp; Bilingual Voice AI
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-grow">
                See how SetAI natural-language querying, English/Urdu Voice AI agents, and AI Interaction Ratings run with RBAC and IVR guardrails.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-primary">
                Read AI Overview <ArrowRight className="ml-1.5 h-4 w-4" />
              </span>
            </Link>

            <Link
              to="/solutions/banking-crm"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Landmark className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                Banking, Fintech &amp; AMC CRM
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-grow">
                Explore regulated-operations workflows covering time-boxed KYC, 4-level TAT escalations, masked session replay, and on-premise hosting.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-primary">
                Explore Solution <ArrowRight className="ml-1.5 h-4 w-4" />
              </span>
            </Link>

            <Link
              to="/compare/setcrm-vs-generic-crm"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                SetCRM vs. Generic CRMs
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-grow">
                Compare SetCRM side by side against horizontal sales CRMs across banking schema, KYC governance, TAT timers, SetAI, and data residency.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-primary">
                View Comparison <ArrowRight className="ml-1.5 h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
