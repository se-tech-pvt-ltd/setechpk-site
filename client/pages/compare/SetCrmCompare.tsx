import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Scale, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

export const COMPARE_FAQS = [
  {
    question: "When should a business choose a horizontal CRM like Salesforce, Dynamics 365, or Zoho?",
    answer:
      "Horizontal CRMs are a strong fit for broad B2B sales organizations with complex deal-pipeline forecasting, large global partner ecosystems, or existing corporate licenses spanning marketing and sales automation outside regulated banking service desks.",
  },
  {
    question: "When is SetCRM a better fit than a generic sales CRM?",
    answer:
      "SetCRM fits best when teams run regulated banking, fintech, microfinance, or AMC service desks that need native accounts/cards/loans entities, gated time-boxed KYC access, 4-level TAT complaint escalations, masked session replay, SetAI querying, bilingual Voice/WhatsApp integration, or on-premise hosting out of the box.",
  },
  {
    question: "What hidden costs appear when retrofitting a sales CRM for banking complaints?",
    answer:
      "Organizations typically spend significant engineering effort building custom account/card objects, licensing third-party CTI telephony and WhatsApp connectors, adding separate session-recording or audit tools, and maintaining custom BI reports — each creating ongoing upgrade and integration overhead.",
  },
  {
    question: "Can SetCRM run on-premise or inside a private VPC?",
    answer:
      "Yes. Unlike many multi-tenant public-cloud-only SaaS CRMs, SetCRM supports cloud, private-VPC, and dedicated on-premise deployments to satisfy internal security and regional data-residency requirements.",
  },
  {
    question: "Does SetCRM include omnichannel Voice AI and WhatsApp out of the box?",
    answer:
      "SetCRM pairs natively with SETCONNEQ — SE TECH's omnichannel contact center uniting SIP trunks, bilingual English/Urdu Voice AI agents, Visual IVR Designer, official WhatsApp Business API, Web Chat, Email, and AI Interaction Ratings inside one shared agent screen.",
  },
];

const COMPARISON_ROWS: [string, string, string, string][] = [
  [
    "Native Banking Schema (Accounts, Cards, Loans, E-Forms)",
    "Built in out of the box",
    "Requires custom objects & implementation",
    "Not included; heavy workarounds needed",
  ],
  [
    "Gated, Time-Boxed KYC Access Logging",
    "Native time-limited sessions with attribution",
    "Custom permissions & add-on logging",
    "Basic static field permissions",
  ],
  [
    "Multi-Level Complaint Turnaround (4-Level TAT Timers)",
    "Native 4-level timers & overdue counters",
    "Requires workflow customization / plugins",
    "Basic single-tier ticket status",
  ],
  [
    "Privacy-Masked Agent Session Replay",
    "Included with 1×–8× playback & input masking",
    "Requires third-party replay tooling",
    "Text-only record history logs",
  ],
  [
    "Built-In Natural-Language Data Querying (SetAI)",
    "SetAI included (RBAC & PII-masked)",
    "Typically separate AI / BI add-on tiers",
    "Manual filters, CSV export or external BI",
  ],
  [
    "Bilingual (en-US / ur-PK) Voice AI, IVR & WhatsApp Desk",
    "Native SETCONNEQ embedded workspace",
    "Third-party CTI & WhatsApp apps required",
    "Limited add-on channels; rarely Urdu Voice AI",
  ],
  [
    "Deployment & Data Residency",
    "Cloud, Private VPC, or On-Premise",
    "Primarily public cloud (select VPC options)",
    "Public multi-tenant cloud only",
  ],
  [
    "Time to Go-Live for Regulated Service Desks",
    "Faster — banking entities & TAT ready",
    "Longer due to schema & CTI customization",
    "Fast for sales; slow/incomplete for compliance",
  ],
  [
    "Commercial Flexibility & Local Support",
    "Regional support across Pakistan & UAE",
    "Enterprise global partner-led model",
    "Self-serve global support queues",
  ],
  [
    "Best Fit",
    "Banks, fintechs, AMCs & audited desks",
    "Large global B2B sales & multi-dept orgs",
    "Early-stage SMB sales pipelines",
  ],
];

export default function SetCrmCompare() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <SEO
        title="SetCRM vs. Generic CRMs for Banking & Compliance | SE TECH"
        description="Compare SetCRM against horizontal sales CRMs (Salesforce, Dynamics, Zoho) across native KYC, banking entities, 4-level TAT timers, SetAI, and on-prem hosting."
        keywords="SetCRM vs Salesforce, SetCRM vs Dynamics 365, SetCRM vs Zoho, banking CRM comparison, KYC CRM vs sales CRM, complaint management CRM"
      />

      {/* Hero */}
      <section className="relative pt-12 pb-14 lg:pt-16 lg:pb-16 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,88,12,0.08),_transparent_55%)]" />
        <div className="container-width relative z-10 max-w-4xl mx-auto text-center space-y-5">
          <Badge
            variant="outline"
            className="border-primary/30 bg-white text-primary px-3.5 py-1 text-xs font-semibold tracking-wide"
          >
            <Scale className="mr-1.5 h-3.5 w-3.5" />
            Objective Buyer Comparison
          </Badge>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            SetCRM vs. Horizontal Sales CRMs for{" "}
            <span className="text-gradient">Banking &amp; Compliance Operations</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Horizontal CRMs such as <strong>Salesforce</strong>,{" "}
            <strong>Microsoft Dynamics 365</strong>, <strong>Zoho</strong>, and{" "}
            <strong>HubSpot</strong> excel at general B2B deal pipelines and broad third-party app
            marketplaces. <strong>SetCRM</strong> is built specifically out of the box for banking,
            fintech, AMC, and compliance-heavy service desks in Pakistan and MENA.
          </p>
        </div>
      </section>

      {/* 10-Row Comparison Table */}
      <section className="pb-16 lg:pb-20">
        <div className="container-width max-w-6xl">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-4 px-5 font-semibold text-slate-900">Evaluation Criteria</th>
                  <th className="py-4 px-5 font-semibold text-primary">SetCRM (SE TECH)</th>
                  <th className="py-4 px-5 font-semibold text-slate-700">Enterprise Horizontal CRMs</th>
                  <th className="py-4 px-5 font-semibold text-slate-600">SMB Sales CRMs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map(([criteria, setcrm, ent, smb]) => (
                  <tr key={criteria} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-medium text-slate-900">{criteria}</td>
                    <td className="py-3.5 px-5 font-medium text-slate-900 bg-orange-50/25">{setcrm}</td>
                    <td className="py-3.5 px-5 text-slate-700">{ent}</td>
                    <td className="py-3.5 px-5 text-slate-500">{smb}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500 text-center">
            Feature availability varies by edition and third-party marketplace add-ons; verify specific enterprise licensing directly with each vendor.
          </p>
        </div>
      </section>

      {/* Hidden Customization Overhead */}
      <section className="section-padding bg-slate-50 border-y border-slate-200/80">
        <div className="container-width max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Wrench className="h-5 w-5" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                The hidden customization overhead of retrofitting a sales CRM
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                A sales pipeline CRM can be adapted into a banking service desk — but every gap
                between sales leads and regulated servicing becomes a permanent customization,
                licensing, and upgrade burden for your IT team.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-slate-900">
                What typically has to be bolted onto a generic CRM:
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  "Custom data models for bank accounts, cards, loans, KYC expiries & E-Forms",
                  "Gated, time-limited KYC access workflows and agent view attribution logs",
                  "Multi-level TAT escalation timers with overdue day/hour/minute counters",
                  "External CTI telephony, Visual IVR (English/Urdu) & WhatsApp API middleware",
                  "Third-party session-recording tools with sensitive input masking",
                  "Separate BI reporting layers instead of built-in natural-language SetAI querying",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="container-width max-w-3xl">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              FAQ
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              CRM Selection FAQ
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Honest guidance on when to pick a horizontal platform versus a purpose-built banking CRM.
            </p>
          </div>

          <div className="space-y-3">
            {COMPARE_FAQS.map((faq, idx) => {
              const isOpen = faqOpen === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => setFaqOpen(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          <div className="pt-4">{faq.answer}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 lg:pb-24">
        <div className="container-width">
          <div className="relative rounded-3xl bg-slate-900 px-8 py-12 lg:px-14 lg:py-16 text-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(234,88,12,0.28),_transparent_50%)]" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Evaluate SetCRM side by side with your current stack
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Request a sandbox walkthrough to map your KYC stages, complaint TAT levels, core
                APIs, and on-premise hosting requirements live.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button size="lg" className="rounded-full px-8 h-11 bg-primary hover:bg-orange-600 text-white" asChild>
                  <Link to="/contact">
                    Request Sandbox Demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7 h-11 bg-transparent border-slate-700 text-slate-100 hover:bg-slate-800 hover:text-white"
                  asChild
                >
                  <Link to="/solutions/banking-crm">Banking CRM Solution</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
