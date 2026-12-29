import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Landmark,
  Lock,
  MessageSquareWarning,
  PhoneCall,
  Server,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

export const BANKING_CRM_FAQS = [
  {
    question: "Who is SE TECH's Banking & AMC CRM solution designed for?",
    answer:
      "It is designed for retail and digital banks, microfinance institutions, fintechs, payment operators, insurance teams, and asset management companies (AMCs) in Pakistan, the UAE, and MENA that need structured KYC, account/card servicing, and multi-level complaint turnaround tracking.",
  },
  {
    question: "Does SetCRM claim formal regulatory certifications?",
    answer:
      "No — SetCRM does not claim third-party regulatory certification. Instead, it provides configurable 4-level TAT escalation workflows, gated time-boxed KYC viewing logs, privacy-masked session replay, RBAC, and private-VPC or on-premise hosting to support regulated institutional policies and internal audits.",
  },
  {
    question: "Can SetCRM and SETCONNEQ be deployed on-premise for data residency?",
    answer:
      "Yes. Both platforms support cloud, private-VPC, and dedicated on-premise deployment architectures so customer records, KYC dossiers, call recordings, and session replays can stay within your approved infrastructure boundary.",
  },
  {
    question: "How does the embedded omnichannel workspace help bank service desks?",
    answer:
      "When a customer calls via SIP voice or messages over official WhatsApp Business API, SETCONNEQ opens live SetCRM KYC, account, card, and complaint panels inside the same agent screen — eliminating tab switching and speeding up first-contact resolution.",
  },
  {
    question: "How do supervisors monitor compliance and SLA breaches in real time?",
    answer:
      "Supervisors track overdue complaint counters across four configurable TAT escalation levels, review automated AI Interaction Ratings on calls and chats, query live backlogs via SetAI, and replay agent sessions with sensitive input masking enabled.",
  },
];

const PAIN_POINTS = [
  {
    icon: Lock,
    title: "Unlogged KYC Profile Viewing",
    desc: "When any agent can open sensitive identity details permanently without attribution, internal audit teams struggle to verify who accessed customer dossiers and when.",
  },
  {
    icon: MessageSquareWarning,
    title: "Spreadsheets Missing TAT Deadlines",
    desc: "Tracking customer disputes across emails and spreadsheets hides overdue turnaround timers until an escalation reaches senior leadership or an ombudsman.",
  },
  {
    icon: PhoneCall,
    title: "Disconnected Voice & WhatsApp Desks",
    desc: "Agents juggling separate telephony softphones, WhatsApp devices, and CRM tabs lose conversation context and repeat verification questions on every handoff.",
  },
  {
    icon: Server,
    title: "Public-Cloud Residency Limits",
    desc: "Many regional banks, AMCs, and fintechs cannot place sensitive customer ledgers, CNIC records, or call recordings exclusively inside multi-tenant foreign SaaS clouds.",
  },
];

export default function BankingCrm() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <SEO
        title="Banking, Fintech & AMC CRM — KYC & TAT Compliance | SE TECH"
        description="Purpose-built banking, fintech & AMC CRM for Pakistan and MENA with gated KYC, account/card controls, 4-level TAT escalations, SetAI, and on-prem options."
        keywords="banking CRM Pakistan, fintech CRM, AMC CRM, KYC CRM software, complaint TAT tracking CRM, on-premise banking CRM MENA, SetCRM"
      />

      {/* Hero */}
      <section className="relative pt-12 pb-16 lg:pt-16 lg:pb-20 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,88,12,0.08),_transparent_55%)]" />
        <div className="container-width relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <Badge
              variant="outline"
              className="border-primary/30 bg-white text-primary px-3.5 py-1 text-xs font-semibold tracking-wide"
            >
              <Landmark className="mr-1.5 h-3.5 w-3.5" />
              Financial Services Solution · Pakistan &amp; MENA
            </Badge>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Banking, Fintech &amp; AMC CRM Built for{" "}
              <span className="text-gradient">KYC, 4-Level TAT &amp; On-Premise Governance</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Designed to support regulated banking, fintech, and AMC compliance workflows —
              uniting gated KYC access, accounts &amp; cards servicing, multi-level complaint
              turnaround tracking, SetAI reporting, and bilingual Voice AI &amp; WhatsApp support.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button size="lg" className="rounded-full px-7 h-11 shadow-md shadow-primary/20" asChild>
                <Link to="/contact">
                  Book Regulated-Ops Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-7 h-11 bg-white border-slate-200 hover:bg-slate-50"
                asChild
              >
                <Link to="/products/set-crm">Explore SetCRM Modules</Link>
              </Button>
            </div>
          </div>

          {/* KYC Screenshot */}
          <div className="mt-10 lg:mt-14 max-w-5xl mx-auto">
            <figure className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)]">
              <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 text-[11px] font-medium text-slate-500">
                  SetCRM · KYC Identity Verification &amp; Complaint Overview
                </span>
              </div>
              <img
                src="/crm/customers-kyc.webp"
                width={1600}
                height={689}
                alt="SetCRM KYC Information screen showing identity verification status, CNIC expiry tracking, and linked complaint overview"
                className="w-full h-auto block"
              />
            </figure>
            <p className="mt-2.5 text-center text-xs text-slate-500">
              Sample/masked demo data — Identity verification panel paired with live complaint status counts.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Pain Points */}
      <section className="section-padding border-y border-slate-200/80 bg-slate-50/70">
        <div className="container-width">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-slate-300 text-slate-700 bg-white">
              <AlertTriangle className="mr-1.5 h-3.5 w-3.5 text-primary" />
              Operational Gaps
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              Why regional financial institutions outgrow generic CRMs
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Sales-pipeline CRMs require heavy custom engineering before they can safely run a banking or AMC service desk.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 mb-1.5">{p.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capability Matrix Table */}
      <section className="section-padding">
        <div className="container-width max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              Governance Matrix
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              Regulated Operations Capability Matrix
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              How SetCRM and SETCONNEQ map to everyday banking, fintech, and AMC servicing controls.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">Operational Requirement</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">SetCRM + SETCONNEQ Capability</th>
                  <th className="py-3.5 px-5 font-semibold text-primary">Audit &amp; Governance Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  [
                    "Identity & KYC",
                    "Verification panels, CNIC expiry tracking & Customer 360°",
                    "Time-boxed KYC Data Access sessions with agent attribution",
                  ],
                  [
                    "Accounts, Cards & Loans",
                    "Balances, branch codes, card freeze/replace & transaction logs",
                    "Role-scoped quick actions with activity trail",
                  ],
                  [
                    "4-Level TAT Complaint Escalations",
                    "Guided intake wizard (Product → Issue → Details) & workflow routing",
                    "Live overdue counters, attachments, notes & case history",
                  ],
                  [
                    "Agent Session Auditing",
                    "Searchable session playback at 1×–8× speed with skip-inactive",
                    "Automatic privacy masking on sensitive input fields",
                  ],
                  [
                    "Bilingual Omnichannel Desk",
                    "Voice/SIP, Visual IVR (en-US/ur-PK), WhatsApp (WABA) & Web Chat",
                    "HD call recording, Listen/Whisper/Barge & AI QA ratings",
                  ],
                  [
                    "Natural-Language Reporting",
                    "SetAI queries across live customer, complaint & SLA data",
                    "RBAC-scoped query access respecting KYC permissions",
                  ],
                  [
                    "Data Residency",
                    "Cloud, Private VPC, or dedicated Pakistan & MENA On-Premise",
                    "Keeps records, recordings & replays within approved boundary",
                  ],
                ].map(([req, cap, ctrl]) => (
                  <tr key={req} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-medium text-slate-900">{req}</td>
                    <td className="py-3.5 px-5 text-slate-700">{cap}</td>
                    <td className="py-3.5 px-5 text-slate-800 font-medium">{ctrl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Embedded Omnichannel Desk */}
      <section className="section-padding bg-slate-50 border-y border-slate-200/80">
        <div className="container-width">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="outline" className="border-primary/25 text-primary bg-white">
                Unified Frontline Desk
              </Badge>
              <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                Live SetCRM KYC &amp; accounts embedded inside every call and chat
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                With SETCONNEQ powering telephony, Visual IVR, WhatsApp Business API, and bilingual
                Voice AI agents, frontline representatives handle calls and complaints on one screen
                without copying CNICs or account numbers between windows.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Live softphone, call notes &amp; channel toggles alongside Customer 360°</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>One-click escalation from active call into 4-level TAT complaint intake</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Supports local Tier-III private-cloud or on-premise hosting</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button className="rounded-full px-6" asChild>
                  <Link to="/compare/setcrm-vs-generic-crm">
                    Compare vs. Horizontal CRMs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-full px-5 bg-white" asChild>
                  <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                    SETCONNEQ <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg">
                <img
                  src="/screenshots/setconneq-agent-workspace-1024w.webp"
                  srcSet="/screenshots/setconneq-agent-workspace-640w.webp 640w, /screenshots/setconneq-agent-workspace-1024w.webp 1024w, /screenshots/setconneq-agent-workspace.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 640px"
                  width={1600}
                  height={1000}
                  loading="lazy"
                  alt="SETCONNEQ agent workspace embedding SetCRM investor KYC and compliance panel during a live voice call"
                  className="w-full h-auto block"
                />
              </div>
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
              Banking &amp; AMC CRM FAQ
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Practical answers on institutional fit, data residency, and governance workflows.
            </p>
          </div>

          <div className="space-y-3">
            {BANKING_CRM_FAQS.map((faq, idx) => {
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
                Plan your cloud or on-premise rollout
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Meet our product team to review KYC access flows, 4-level TAT escalation matrices,
                core API integrations, and deployment options for your institution.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button size="lg" className="rounded-full px-8 h-11 bg-primary hover:bg-orange-600 text-white" asChild>
                  <Link to="/contact">
                    Request Architecture Walkthrough <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7 h-11 bg-transparent border-slate-700 text-slate-100 hover:bg-slate-800 hover:text-white"
                  asChild
                >
                  <Link to="/products/set-crm">Explore SetCRM</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
