import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MessageSquareText,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

export const SET_AI_FAQS = [
  {
    question: "How does SetAI enforce permissions and data privacy?",
    answer:
      "SetAI is designed to respect the signed-in user's role-based access control (RBAC) and time-boxed KYC permissions inside SetCRM. Users can only query records they are already authorized to view, and sensitive fields remain subject to PII masking policies.",
  },
  {
    question: "What languages do SETCONNEQ Voice AI agents support?",
    answer:
      "SETCONNEQ Voice AI agents and the Visual IVR Designer support both English (en-US) and Urdu (ur-PK) call routing, prompts, and speaker-labeled transcripts for teams serving Pakistan, the UAE, and MENA.",
  },
  {
    question: "What happens when a caller needs a human agent during a Voice AI call?",
    answer:
      "Rather than relying on unconstrained prompts, Voice AI runs with deterministic Visual IVR fallbacks and executes context-preserving warm handoffs to live ACD queues — passing call notes and transcripts directly to the agent workspace.",
  },
  {
    question: "Can SetAI and Voice AI run in private-VPC or on-premise environments?",
    answer:
      "Yes. Both SETCONNEQ and SetCRM support cloud, private-VPC, and dedicated on-premise deployment architectures to align with internal IT security and institutional data-residency requirements.",
  },
];

const EXAMPLE_PROMPTS = [
  {
    label: "Complaint TAT",
    prompt: "Show open Level-3 overdue card complaints by branch this week.",
  },
  {
    label: "KYC Expiry",
    prompt: "List accounts with KYC verification expiring in the next 30 days.",
  },
  {
    label: "SLA Performance",
    prompt: "Compare average resolution time across personal loan vs. ATM disputes this month.",
  },
  {
    label: "Workload Triage",
    prompt: "Which complaint queues have more than 15 unassigned high-priority tickets?",
  },
];

export default function SetAi() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <SEO
        title="SetAI & Voice AI — Natural-Language CRM & Call AI | SE TECH"
        description="Query live CRM, KYC & SLA data in plain language with SetAI, automate English/Urdu calls with Voice AI agents, and score 100% of interactions automatically."
        keywords="SetAI, natural language CRM query, Voice AI agents Pakistan, English Urdu Voice AI, AI Interaction Ratings, banking AI CRM, SETCONNEQ AI, SE TECH"
      />

      {/* Hero */}
      <section className="relative pt-12 pb-16 lg:pt-16 lg:pb-20 overflow-hidden bg-gradient-to-b from-orange-50/60 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,88,12,0.10),_transparent_55%)]" />
        <div className="container-width relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <Badge
              variant="outline"
              className="border-primary/30 bg-white/80 text-primary px-3.5 py-1 text-xs font-semibold tracking-wide"
            >
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Practical AI Across Both Platforms
            </Badge>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              SetAI &amp; Bilingual Voice AI for{" "}
              <span className="text-gradient">Enterprise CRM and Contact Centers</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Every layer of the SE TECH suite puts AI where operations teams actually feel the
              bottleneck: plain-language data querying with <strong>SetAI</strong>, English &amp;
              Urdu <strong>Voice AI agents</strong> with IVR guardrails, and automated{" "}
              <strong>AI Interaction Ratings</strong> across calls and chats.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button size="lg" className="rounded-full px-7 h-11 shadow-md shadow-primary/20" asChild>
                <Link to="/contact">
                  Book AI Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-7 h-11 bg-white border-slate-200 hover:bg-slate-50"
                asChild
              >
                <Link to="/products/set-crm">Explore SetCRM</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Three Production AI Layers */}
      <section className="section-padding border-t border-slate-200/80">
        <div className="container-width space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              Three AI Layers
            </Badge>
            <h2 className="text-2xl lg:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              One governed AI architecture from call intake to audit insight
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Built directly into live CRM records and telephony queues — not bolted on as an isolated chatbot widget.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Layer 1: SetAI */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                Inside SetCRM
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                SetAI Natural-Language Querying
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Operations, compliance, and branch leaders ask questions in plain language over live
                Customer 360°, account, card, complaint, and 4-level TAT SLA records — without
                writing SQL or waiting for manual BI reports.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mt-auto">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Scoped to user RBAC &amp; KYC access permissions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Instant SLA bottleneck &amp; backlog visibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>No separate BI license required</span>
                </li>
              </ul>
            </div>

            {/* Layer 2: Voice AI */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <PhoneCall className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                Inside SETCONNEQ
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Bilingual Voice AI Agents
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Autonomous English (en-US) and Urdu (ur-PK) Voice AI agents handle inbound SIP
                telephony inquiries, capture intent, and route callers smoothly with deterministic
                Visual IVR fallbacks and warm handoffs to live desks.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mt-auto">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Deterministic Visual IVR fallback rules</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Context-preserving warm handoff to ACD queues</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Live Supervisor Listen / Whisper / Barge support</span>
                </li>
              </ul>
            </div>

            {/* Layer 3: AI Interaction Ratings */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <BarChart3 className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                Inside SETCONNEQ
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                AI Interaction Ratings &amp; QA
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Replace manual call sampling with automated quality evaluation across voice calls,
                WhatsApp Business API, Web Chat, Email, and social threads — producing bilingual
                transcripts, sentiment, mood timelines, and risk flags.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mt-auto">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>English &amp; Urdu speaker-labeled transcripts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Customer mood, politeness scores &amp; risk flags</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Audio-synced mood timeline for fast coaching</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Example SetAI Prompts */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:p-10">
            <div className="max-w-2xl mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
                <Bot className="h-4 w-4" /> Example SetAI Operational Queries
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Ask your live CRM &amp; SLA data directly
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {EXAMPLE_PROMPTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm"
                >
                  <span className="inline-block rounded-full bg-orange-50 border border-orange-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-primary mb-2">
                    {item.label}
                  </span>
                  <p className="text-sm font-medium text-slate-800">&ldquo;{item.prompt}&rdquo;</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Governance Table */}
      <section className="section-padding bg-slate-50 border-y border-slate-200/80">
        <div className="container-width max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-white">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
              Enterprise Guardrails
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              AI Governance, RBAC &amp; Privacy Guardrails
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Engineered to support regulated banking, fintech, and AMC compliance workflows without exposing sensitive customer data.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">AI Capability</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">Data &amp; Scope</th>
                  <th className="py-3.5 px-5 font-semibold text-primary">Security &amp; Compliance Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  [
                    "SetAI Data Querying",
                    "Customer 360°, accounts, cards, complaints & TAT timers",
                    "RBAC-scoped query execution respecting user role permissions",
                  ],
                  [
                    "KYC Record Visibility",
                    "Identity verification & CNIC expiry records",
                    "Time-boxed KYC sessions logged with agent attribution",
                  ],
                  [
                    "Sensitive Input Handling",
                    "Agent session replay & operational form entries",
                    "Automatic PII input masking during audit playback",
                  ],
                  [
                    "Voice AI Call Flows",
                    "Inbound SIP voice calls (en-US / ur-PK)",
                    "Deterministic Visual IVR fallback rules for policy safety",
                  ],
                  [
                    "Escalations & QA",
                    "Complex disputes & low-sentiment calls",
                    "Human-in-the-loop warm handoff with transcript & risk flags",
                  ],
                  [
                    "Hosting & Residency",
                    "Recordings, transcripts, audit replays & CRM records",
                    "Cloud, private-VPC, or on-premise deployment support",
                  ],
                ].map(([cap, scope, ctrl]) => (
                  <tr key={cap} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-medium text-slate-900">{cap}</td>
                    <td className="py-3.5 px-5 text-slate-700">{scope}</td>
                    <td className="py-3.5 px-5 text-slate-800 font-medium">{ctrl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              SetAI &amp; Voice AI Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              How permissions, bilingual telephony, handoffs, and on-premise hosting work in production.
            </p>
          </div>

          <div className="space-y-3">
            {SET_AI_FAQS.map((faq, idx) => {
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

      {/* CTA Banner */}
      <section className="pb-16 lg:pb-24">
        <div className="container-width">
          <div className="relative rounded-3xl bg-slate-900 px-8 py-12 lg:px-14 lg:py-16 text-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(234,88,12,0.28),_transparent_50%)]" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Test SetAI &amp; Voice AI on your real workflows
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Book a walkthrough covering live bilingual IVR/Voice AI handoffs, AI Interaction
                Ratings, and SetAI querying across sample banking and complaint records.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button size="lg" className="rounded-full px-8 h-11 bg-primary hover:bg-orange-600 text-white" asChild>
                  <Link to="/contact">
                    Book AI Demo <ArrowRight className="ml-2 h-4 w-4" />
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
