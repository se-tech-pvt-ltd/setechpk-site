import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  ExternalLink,
  GitBranch,
  Landmark,
  LayoutDashboard,
  Maximize2,
  MessageSquareWarning,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

interface ModuleItem {
  id: string;
  label: string;
  shortDesc: string;
  icon: typeof LayoutDashboard;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  screens: {
    src: string;
    alt: string;
    caption: string;
    tag: string;
    width: number;
    height: number;
    srcSet?: string;
    sizes?: string;
  }[];
}

const MODULES: ModuleItem[] = [
  {
    id: "dashboard",
    label: "Dashboards",
    shortDesc: "Live KPIs & modular widgets",
    icon: LayoutDashboard,
    badge: "Operations Command Center",
    title: "Real-time visibility across leads, teams, and SLAs",
    description:
      "Give managers and branch teams a live view of pipeline performance, lead sources, agent workload, and daily conversion targets — with a drag-and-drop widget library tailored to each role.",
    highlights: [
      "Live KPI summary cards for daily, monthly, and total conversions",
      "Sales funnel, source attribution, and agent performance charts",
      "Customizable widget library to add, reorder, or remove blocks",
      "Role-based workspace views for operations, sales, and supervisors",
    ],
    screens: [
      {
        src: "/crm/dashboard.webp",
        srcSet: "/crm/dashboard-640w.webp 640w, /crm/dashboard-1024w.webp 1024w, /crm/dashboard.webp 1600w",
        sizes: "(max-width: 1024px) 100vw, 640px",
        width: 1600,
        height: 699,
        alt: "SetCRM Main Dashboard showing KPI summary cards, sales funnel, leads by source, and leads by agent charts",
        caption: "Main operations dashboard with live KPI cards and funnel breakdowns",
        tag: "Main Dashboard",
      },
      {
        src: "/crm/dashboard-add-widget.webp",
        width: 1600,
        height: 689,
        alt: "SetCRM Widget Library panel allowing users to drag and drop analytical widgets onto the dashboard",
        caption: "Modular Widget Library for role-specific dashboards",
        tag: "Widget Builder",
      },
    ],
  },
  {
    id: "kyc",
    label: "KYC & 360°",
    shortDesc: "Identity & full customer dossier",
    icon: UserCheck,
    badge: "Compliance & Onboarding",
    title: "Complete Customer 360° profiles with gated KYC access",
    description:
      "Consolidate identity verification, CNIC expiry tracking, contact records, digital banking status, and complaint history into a single profile — with time-limited, audit-logged KYC access.",
    highlights: [
      "Dedicated Identity Verification panel with CNIC & expiry tracking",
      "Time-boxed KYC Data Access sessions logged with user attribution",
      "Unified tabs for Personal Details, Accounts, Cards, Loans, Complaints & E-Forms",
      "Clear status badges for internet, phone, and mobile banking channels",
    ],
    screens: [
      {
        src: "/crm/customers-kyc.webp",
        width: 1600,
        height: 689,
        alt: "SetCRM KYC Information screen displaying identity verification status and complaint overview",
        caption: "KYC identity verification view with complaint summary sidebar",
        tag: "KYC Verification",
      },
      {
        src: "/crm/customer-full-details.webp",
        width: 1600,
        height: 693,
        alt: "SetCRM Customer 360 profile showing personal details, contact information, and digital banking status",
        caption: "Customer 360° dossier with active audit-logged KYC session banner",
        tag: "Customer 360°",
      },
    ],
  },
  {
    id: "banking",
    label: "Accounts & Cards",
    shortDesc: "Balances, limits & card controls",
    icon: CreditCard,
    badge: "Financial Operations",
    title: "Manage bank accounts and card lifecycles without switching tools",
    description:
      "Let service agents inspect live savings or checking balances, review linked transactions, and execute card controls like unlock or replace directly from the customer's record.",
    highlights: [
      "Current and available balance summaries with open date & branch code",
      "One-click actions for Freeze Account, Download Statement, and Transfer Funds",
      "Visual debit/credit card preview with status, expiry, PIN state & linked account",
      "Filterable transaction history with Approved / Declined status indicators",
    ],
    screens: [
      {
        src: "/crm/customer-accounts.webp",
        width: 1600,
        height: 689,
        alt: "SetCRM Account Details screen showing financial summary, branch code, customer info, and quick account actions",
        caption: "Account Details workspace with balance summary and quick actions",
        tag: "Bank Accounts",
      },
      {
        src: "/crm/customer-cards.webp",
        width: 1600,
        height: 689,
        alt: "SetCRM Card Details screen showing blocked debit card preview, linked account, and recent transaction history",
        caption: "Card lifecycle view with controls and live transaction feed",
        tag: "Card Controls",
      },
    ],
  },
  {
    id: "complaints",
    label: "Complaints & TAT",
    shortDesc: "Guided intake & SLA escalations",
    icon: MessageSquareWarning,
    badge: "Service Desk & SLA",
    title: "Structured complaint resolution with multi-level escalation tracking",
    description:
      "Replace scattered spreadsheets and email threads with a guided complaint wizard, automated assignment, customer-linked histories, and clear 4-level turnaround time (TAT) deadline banners.",
    highlights: [
      "Step-by-step complaint creation wizard (Product → Issue → Details)",
      "4-level escalation deadlines with overdue day/hour/minute counters",
      "Full history, file attachments, internal notes & customer notification tabs",
      "Every complaint linked directly inside the customer's 360° profile",
    ],
    screens: [
      {
        src: "/crm/complaint-details.webp",
        width: 1600,
        height: 692,
        alt: "SetCRM Complaint Details page displaying 4-level TAT escalation deadlines, assignment, status, and case notes",
        caption: "Case investigation workspace with 4-level escalation timers",
        tag: "TAT & Escalations",
      },
      {
        src: "/crm/complaint-creation.webp",
        width: 1600,
        height: 693,
        alt: "SetCRM guided complaint registration wizard showing customer lookup, channel, branch, and product selection",
        caption: "Guided multi-step complaint intake linked to customer accounts",
        tag: "Case Intake",
      },
      {
        src: "/crm/customer-linked-complaints.webp",
        width: 1600,
        height: 642,
        alt: "SetCRM Customer Complaints tab listing historical tickets with status badges, priority, and assignee",
        caption: "Historical complaints tab inside the customer dossier",
        tag: "Ticket History",
      },
    ],
  },
  {
    id: "automation",
    label: "Workflows",
    shortDesc: "No-code trigger–condition–action",
    icon: GitBranch,
    badge: "Process Orchestration",
    title: "Automate routing, approvals, and alerts visually",
    description:
      "Build conditional business rules using a clean Trigger → Conditions → Actions canvas — no engineering sprint required whenever your escalation policy or team assignment changes.",
    highlights: [
      "Module-level event triggers (e.g., Complaint Created, Status Changed)",
      "Multi-condition AND/OR logic rules across case fields and priorities",
      "Automated user/queue assignment and notification actions",
      "Easy versioning for policy updates across branches and departments",
    ],
    screens: [
      {
        src: "/crm/workflow-creator.webp",
        width: 1600,
        height: 693,
        alt: "SetCRM visual workflow creator showing Trigger, Conditions, and Assign User action nodes",
        caption: "No-code Trigger → Conditions → Action workflow editor",
        tag: "Workflow Builder",
      },
    ],
  },
  {
    id: "audit",
    label: "Audit Replay",
    shortDesc: "Privacy-masked session playback",
    icon: ShieldCheck,
    badge: "Security & Governance",
    title: "Review agent sessions with built-in input privacy masking",
    description:
      "Support internal audits, QA reviews, and incident investigations with searchable session playback that shows duration, timestamps, and user actions while automatically masking sensitive input fields.",
    highlights: [
      "Playback timeline with 1× / 2× / 4× / 8× speed and skip-inactive toggle",
      "Automatic privacy masking enabled on sensitive form input fields",
      "Metadata sidebar tracking anonymized user ID, duration, and start timestamp",
      "Designed to support internal audit reviews and compliance workflows",
    ],
    screens: [
      {
        src: "/crm/session-recording-audit.webp",
        width: 1600,
        height: 692,
        alt: "SetCRM Session Recording Audit viewer with playback controls, speed selector, and privacy masking note",
        caption: "Privacy-masked session replay player with skip-inactive playback",
        tag: "Session Replay",
      },
    ],
  },
];

const FAQS = [
  {
    question: "What is SetAI inside SetCRM?",
    answer:
      "SetAI is SetCRM's built-in AI assistant that lets banking, compliance, and operations teams ask questions in plain language over live Customer 360°, account, complaint, and SLA data without writing SQL or waiting for custom BI reports — respecting role-based access control and KYC permissions.",
  },
  {
    question: "What is SetCRM and who is it built for?",
    answer:
      "SetCRM is an enterprise Customer Relationship Management platform engineered by SE TECH for banks, fintechs, microfinance institutions, AMCs, and compliance-driven service operations. It combines Customer 360° profiles, KYC verification, accounts and cards management, complaint SLA tracking, visual workflow automation, and session replay audits in one workspace.",
  },
  {
    question: "How does SetCRM handle KYC privacy and access control?",
    answer:
      "Sensitive customer profiles are protected behind gated, time-limited KYC access sessions that attribute every view to the signed-in agent. Combined with role-based access and privacy-masked session replay, operations teams can monitor service quality without exposing raw credentials or input secrets.",
  },
  {
    question: "Can SetCRM integrate with core banking, card systems, and contact centers?",
    answer:
      "Yes. SetCRM is built to integrate with core banking ledgers, card management systems, E-Forms, and external automation platforms via APIs — and pairs seamlessly with SETCONNEQ (SE TECH's omnichannel Voice, IVR, WhatsApp, and chat platform) so agents see calls, chats, and complaints together.",
  },
  {
    question: "How does complaint escalation (TAT) tracking work?",
    answer:
      "Every complaint tracks up to four configurable turnaround time (TAT) escalation levels with live overdue counters, status transitions, linked customer accounts/cards, internal investigation notes, attachments, and full audit history.",
  },
  {
    question: "Can operations teams customize workflows and dashboards without code?",
    answer:
      "Yes. Managers can customize dashboard layouts using the modular Widget Library and configure routing, condition checks, and automated assignments through the visual Trigger → Conditions → Actions Workflow Creator.",
  },
  {
    question: "Is SetCRM available on cloud or on-premise?",
    answer:
      "SetCRM supports both cloud and dedicated on-premise / private-VPC deployments to align with internal IT security and data-residency requirements. Contact our team to discuss architecture and sandbox access.",
  },
];

function BrowserFrame({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  caption,
  tag,
  onExpand,
  priority = false,
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  tag?: string;
  onExpand?: () => void;
  priority?: boolean;
}) {
  return (
    <figure className="group">
      <div
        onClick={onExpand}
        role={onExpand ? "button" : undefined}
        tabIndex={onExpand ? 0 : undefined}
        onKeyDown={
          onExpand
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onExpand();
                }
              }
            : undefined
        }
        aria-label={onExpand ? `Enlarge screenshot: ${alt}` : undefined}
        className={`relative rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)] transition-all duration-300 ${
          onExpand ? "cursor-zoom-in hover:shadow-[0_24px_60px_-20px_rgba(15,23,42,0.28)] hover:border-primary/40" : ""
        }`}
      >
        {/* Chrome topbar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200/80">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-3 hidden sm:inline-block rounded-md bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
              app.setcrm · {tag || "SetCRM"}
            </span>
          </div>
          {onExpand && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 group-hover:text-primary transition-colors">
              <Maximize2 className="h-3 w-3" />
              <span className="hidden sm:inline">Expand</span>
            </span>
          )}
        </div>

        {/* Screenshot */}
        <div className="bg-slate-50">
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            width={width}
            height={height}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            className="w-full h-auto block object-cover object-top"
          />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center text-xs text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function SetCrm() {
  const [activeTab, setActiveTab] = useState<string>(MODULES[0].id);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  } | null>(null);

  const activeModule = MODULES.find((m) => m.id === activeTab) ?? MODULES[0];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <SEO
        title="SetCRM — Banking, KYC & Complaint CRM with SetAI | SE TECH"
        description="SetCRM unifies Customer 360°, gated KYC, bank accounts & cards, 4-level TAT complaint escalations, no-code workflows, session replay, and SetAI querying."
        keywords="SetCRM, SetAI, banking CRM, fintech CRM Pakistan, KYC CRM, complaint management system, TAT escalation CRM, workflow automation CRM, session replay audit, SE TECH"
      />

      {/* Hero Section */}
      <section className="relative pt-10 pb-14 lg:pt-14 lg:pb-20 overflow-hidden bg-gradient-to-b from-orange-50/60 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,88,12,0.10),_transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(15,23,42,0.04),_transparent_55%)]" />

        <div className="container-width relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <Badge
              variant="outline"
              className="border-primary/30 bg-white/80 text-primary px-3.5 py-1 text-xs font-semibold tracking-wide"
            >
              <Landmark className="mr-1.5 h-3.5 w-3.5" />
              Enterprise Banking &amp; Service CRM
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              SetCRM — Banking, KYC &amp;{" "}
              <span className="text-gradient">Complaint Management CRM</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              SetCRM helps banks, fintechs, and regulated service teams manage KYC verification,
              accounts &amp; cards, 4-level SLA escalations, no-code workflows, and privacy-masked
              session audits — with <strong className="font-semibold text-slate-900">SetAI</strong> for instant natural-language data querying.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button size="lg" className="rounded-full px-7 h-11 shadow-md shadow-primary/20" asChild>
                <Link to="/contact">
                  Book Sandbox Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-7 h-11 bg-white border-slate-200 hover:bg-slate-50"
                asChild
              >
                <a href="#modules">Explore Modules</a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Cloud &amp; On-Premise Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Time-Boxed KYC Access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 4-Level TAT Escalations
              </span>
            </div>
          </div>

          {/* Hero Product Preview */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 lg:mt-14 max-w-5xl mx-auto"
          >
            <BrowserFrame
              src="/crm/dashboard.webp"
              srcSet="/crm/dashboard-640w.webp 640w, /crm/dashboard-1024w.webp 1024w, /crm/dashboard.webp 1600w"
              sizes="(max-width: 1024px) 100vw, 1024px"
              width={1600}
              height={699}
              alt="SetCRM Main Dashboard displaying live KPI summary cards, sales funnel, leads by source, and agent breakdown"
              tag="Main Dashboard"
              priority
              onExpand={() =>
                setLightbox({
                  src: "/crm/dashboard.webp",
                  alt: "SetCRM Main Dashboard",
                  caption: "Main Operations Dashboard — KPI summary, sales funnel, lead sources & agent metrics",
                  width: 1600,
                  height: 699,
                })
              }
            />
          </motion.div>
        </div>
      </section>

      {/* Key Capabilities Strip */}
      <section className="py-10 border-y border-slate-200/80 bg-slate-50/70">
        <div className="container-width">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { value: "SetAI", label: "Natural-Language Querying", sub: "Ask live CRM & SLA data" },
              { value: "4-Level", label: "TAT Escalation Tracking", sub: "Live overdue timers" },
              { value: "No-Code", label: "Workflow Orchestrator", sub: "Trigger → Condition → Action" },
              { value: "Masked", label: "Session Replay Audits", sub: "Sensitive inputs hidden" },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-800 mt-0.5">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Module Showcase */}
      <section id="modules" className="py-16 lg:py-24 scroll-mt-20">
        <div className="container-width">
          <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-12">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              Interactive Product Tour
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              Inside SetCRM, module by module
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Pick a module below to inspect real screens from the platform. Click any screenshot to view it full-size.
            </p>
          </div>

          {/* Pill Tab Bar */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-10 no-scrollbar justify-start lg:justify-center">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === activeTab;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveTab(mod.id)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold border transition-all duration-200 ${
                    isActive
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-primary/40 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-orange-400" : "text-primary"}`} />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Module Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8 lg:p-10"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Text Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {activeModule.badge}
                    </span>
                    <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mt-2 tracking-tight leading-snug">
                      {activeModule.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeModule.description}
                  </p>

                  <ul className="space-y-3 pt-1">
                    {activeModule.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex flex-wrap gap-3">
                    <Button className="rounded-full px-6" asChild>
                      <Link to="/contact">
                        Request Live Demo <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Screenshots Column */}
                <div className="lg:col-span-7 space-y-6">
                  {activeModule.screens.length === 1 ? (
                    <BrowserFrame
                      src={activeModule.screens[0].src}
                      srcSet={activeModule.screens[0].srcSet}
                      sizes={activeModule.screens[0].sizes}
                      width={activeModule.screens[0].width}
                      height={activeModule.screens[0].height}
                      alt={activeModule.screens[0].alt}
                      caption={activeModule.screens[0].caption}
                      tag={activeModule.screens[0].tag}
                      onExpand={() => setLightbox(activeModule.screens[0])}
                    />
                  ) : (
                    <>
                      <BrowserFrame
                        src={activeModule.screens[0].src}
                        srcSet={activeModule.screens[0].srcSet}
                        sizes={activeModule.screens[0].sizes}
                        width={activeModule.screens[0].width}
                        height={activeModule.screens[0].height}
                        alt={activeModule.screens[0].alt}
                        caption={activeModule.screens[0].caption}
                        tag={activeModule.screens[0].tag}
                        onExpand={() => setLightbox(activeModule.screens[0])}
                      />
                      <div
                        className={`grid gap-4 ${
                          activeModule.screens.length > 2 ? "sm:grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {activeModule.screens.slice(1).map((shot) => (
                          <BrowserFrame
                            key={shot.src}
                            src={shot.src}
                            srcSet={shot.srcSet}
                            sizes={shot.sizes}
                            width={shot.width}
                            height={shot.height}
                            alt={shot.alt}
                            caption={shot.caption}
                            tag={shot.tag}
                            onExpand={() => setLightbox(shot)}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Visual Gallery Grid — See Everything at a Glance */}
      <section className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="container-width">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <Badge variant="outline" className="mb-2 border-slate-300 text-slate-700 bg-white">
                Platform Highlights
              </Badge>
              <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                Built for regulated teams &amp; high-volume desks
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              Every screen is designed around speed for frontline agents and complete traceability for compliance reviewers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "KYC & Governance First",
                desc: "Time-boxed KYC viewing sessions, CNIC expiry visibility, and anonymized input masking during audit playback help protect customer records.",
              },
              {
                icon: Activity,
                title: "Zero-Miss Escalations",
                desc: "Built-in 4-level TAT timers, structured intake wizards, and automatic workflow assignment keep complaints from stalling in inboxes.",
              },
              {
                icon: Landmark,
                title: "Banking-Ready Data Model",
                desc: "Native objects for Customers, Bank Accounts, Cards, Loans, E-Forms, and Linked Complaints — ready to connect with your core systems.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Pairs with SETCONNEQ banner */}
          <div className="mt-10 rounded-2xl bg-white border border-orange-200/70 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-primary border border-orange-200/70">
                Better Together
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                Pair SetCRM with SETCONNEQ Omnichannel Contact Center
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Connect Voice/SIP trunks, visual IVR Designer, official WhatsApp Business API,
                Web Chat, Email, and English/Urdu AI directly to your SetCRM customer &amp; complaint workflows.
              </p>
            </div>
            <Button variant="outline" className="rounded-full px-6 shrink-0 border-primary/30 text-primary hover:bg-orange-50 hover:text-primary" asChild>
              <a href="https://setconneq.com" target="_blank" rel="noopener noreferrer">
                Explore SETCONNEQ <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison Table (GEO / AI-Citable HTML Table) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="container-width max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3 border-primary/25 text-primary bg-primary/5">
              Why Purpose-Built Matters
            </Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              SetCRM vs. Generic Sales CRMs
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Built natively for banks, fintechs, AMCs, and compliance-driven service operations — not retrofitted from a basic sales pipeline.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-5 font-semibold text-slate-900">Capability</th>
                  <th className="py-3.5 px-5 font-semibold text-primary">SetCRM (SE TECH)</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-600">Generic Sales CRM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ["Natural-language data querying", "SetAI built in (RBAC & PII-masked)", "Separate BI add-on or manual SQL"],
                  ["KYC & identity verification", "Native time-boxed, audit-logged KYC access", "Custom fields / manual plugins"],
                  ["Accounts, cards & loans model", "Native banking entities & quick actions", "Not included out of the box"],
                  ["Complaint TAT & escalations", "4-level overdue timers & guided intake", "Basic single-tier ticket status"],
                  ["Auditability & session replay", "Privacy-masked agent session playback", "Text-only change logs"],
                  ["Omnichannel Voice / IVR / WhatsApp", "Native SETCONNEQ + bilingual Voice AI", "Requires third-party CTI apps"],
                  ["Deployment & data residency", "Cloud, Private VPC, or On-Premise", "Public multi-tenant cloud only"],
                ].map(([cap, setcrm, generic]) => (
                  <tr key={cap} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-medium text-slate-900">{cap}</td>
                    <td className="py-3.5 px-5 text-slate-800 font-medium">{setcrm}</td>
                    <td className="py-3.5 px-5 text-slate-500">{generic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Contextual deep-dive links */}
          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            <Link
              to="/products/set-ai"
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-primary/40 hover:bg-orange-50/40 transition-colors"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">AI Layer</div>
              <div className="font-bold text-slate-900 group-hover:text-primary transition-colors flex items-center gap-1">
                Explore SetAI Natural-Language Querying <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </div>
            </Link>
            <Link
              to="/solutions/banking-crm"
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-primary/40 hover:bg-orange-50/40 transition-colors"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Industry Fit</div>
              <div className="font-bold text-slate-900 group-hover:text-primary transition-colors flex items-center gap-1">
                Banking, Fintech &amp; AMC Architecture <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </div>
            </Link>
            <Link
              to="/compare/setcrm-vs-generic-crm"
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-primary/40 hover:bg-orange-50/40 transition-colors"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Comparison</div>
              <div className="font-bold text-slate-900 group-hover:text-primary transition-colors flex items-center gap-1">
                Full Comparison: SetCRM vs. Horizontal CRMs <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </div>
            </Link>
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
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Straight answers on deployment, KYC governance, integrations, and workflows.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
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
                See SetCRM with your own workflows
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Request a private sandbox walkthrough with our engineering team — we&apos;ll map
                your KYC stages, complaint TAT levels, and core integrations live.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button size="lg" className="rounded-full px-8 h-11 bg-primary hover:bg-orange-600 text-white" asChild>
                  <Link to="/contact">
                    Request Sandbox Access <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7 h-11 bg-transparent border-slate-700 text-slate-100 hover:bg-slate-800 hover:text-white"
                  asChild
                >
                  <Link to="/products">All Products</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for full-size screenshot inspection */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3 bg-slate-50 border-b border-slate-200">
                <p className="text-xs sm:text-sm font-medium text-slate-700 truncate">
                  {lightbox.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close screenshot preview"
                  className="shrink-0 p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="max-h-[82vh] overflow-auto bg-slate-100">
                <img
                  src={lightbox.src}
                  width={lightbox.width}
                  height={lightbox.height}
                  alt={lightbox.alt}
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
