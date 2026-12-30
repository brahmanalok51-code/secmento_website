import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Compass,
  FolderKanban,
  Repeat,
  FolderLock,
  FileText,
  CheckCircle2,
  ReceiptText,
  PackageCheck,
  Scale,
  Building2,
  Handshake,
  ScanSearch,
  LockKeyhole,
  Headphones,
  Cloud,
  KeyRound,
  Webhook,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const EASE = [0.22, 1, 0.36, 1];

const COMPLIANCE_MODULES = [
  {
    id: "ccm",
    emoji: "📈",
    title: "Continuous Controls Monitoring",
    short: "CCM",
    icon: TrendingUp,
    description:
      "Instead of checking controls once a year, SecMento re-tests them on a schedule — combining automated signals from your connected tools with manual checks — and shows a live control-health score.",
    bullets: [
      "Automated & manual tests tied to a cadence",
      "Live pass / review / fail status per control",
      "Drift alerts the moment a control slips",
      "Missing or failing evidence never counts as a pass",
    ],
    outcome: "inspection-ready all year",
  },
  {
    id: "mapping",
    emoji: "🧭",
    title: "Control Mapping",
    short: "Mapping",
    icon: Compass,
    description:
      "Define a control once and reuse it across every framework. A shared library links each control to the matching clauses, so overlapping requirements are satisfied without duplicate work.",
    bullets: [
      "Cross-framework reuse (ISO 27001, ISO 27701, SOC 2, GDPR, DPDP)",
      "Gap detection across all mapped frameworks at once",
      "LOKO suggests mappings; a reviewer approves them",
    ],
    outcome: "one effort, many frameworks",
  },
  {
    id: "audits",
    emoji: "🗂️",
    title: "Internal & External Audits",
    short: "Audits",
    icon: FolderKanban,
    description:
      "Run the full audit lifecycle in one place — scope the engagement, sample evidence, record findings, and give external auditors a clean, read-only walkthrough.",
    bullets: [
      "Audit planning, scheduling & scoping",
      "Evidence sampling with reviewer sign-off",
      "Certification & auditor walkthrough support",
    ],
    outcome: "shorter, calmer audit cycles",
  },
  {
    id: "gaps",
    emoji: "🔁",
    title: "Gap Findings",
    short: "Gap Findings",
    icon: Repeat,
    description:
      "Every gap or finding becomes a tracked action with an owner, a due date and a status — followed from the moment it's raised all the way to verified closure with evidence.",
    bullets: [
      "Owner, due date & current status on every gap",
      "Root-cause notes and remediation steps",
      "Verified closure, backed by evidence",
    ],
    outcome: "nothing falls through the cracks",
  },
  {
    id: "vault",
    emoji: "📁",
    title: "Evidence Vault",
    short: "Vault",
    icon: FolderLock,
    description:
      "A single, versioned home for every piece of evidence, access-controlled and tied to the requirement it supports — so you never chase screenshots across folders and inboxes again.",
    bullets: [
      "Version history with reviewer notes",
      "Role-based access to each item",
      "Linked directly to controls and audits",
    ],
    outcome: "evidence ready the moment it's asked for",
  },
  {
    id: "policies",
    emoji: "📝",
    title: "Policy Management",
    short: "Policies",
    icon: FileText,
    description:
      "Author, version and publish policies, map them to the controls they support, and track employee attestations — with LOKO available to draft and refine the wording.",
    bullets: [
      "Drafting & version control",
      "Review / approval workflow",
      "Employee attestation tracking",
    ],
    outcome: "policies that stay current and mapped",
  },
  {
    id: "access",
    emoji: "✅",
    title: "Access Reviews",
    short: "Access",
    icon: CheckCircle2,
    description:
      "Run periodic access-certification campaigns with clear owner accountability, so you can prove who had access to what, and that it was reviewed and approved.",
    bullets: [
      "Scheduled review campaigns",
      "Per-system owner sign-off",
      "Evidence retained for the audit trail",
    ],
    outcome: "least-privilege, provably reviewed",
  },
  {
    id: "trail",
    emoji: "🧾",
    title: "Audit Trail",
    short: "Audit Trail",
    icon: ReceiptText,
    description:
      "An immutable, timestamped activity log across every module records who changed what and when — giving reviewers a defensible history they can trust.",
    bullets: [
      "Who / what / when on every change",
      "Tamper-evident, append-only history",
      "Available to internal and external reviewers",
    ],
    outcome: "defensible, dispute-proof records",
  },
  {
    id: "packs",
    emoji: "📦",
    title: "Export-ready Packs",
    short: "Export Packs",
    icon: PackageCheck,
    description:
      "Generate clean, structured evidence packs for an auditor in one click, so a request that used to take days of collation is answered in minutes.",
    bullets: [
      "One-click PDF / ZIP export",
      "Scoped to a framework, audit or date range",
      "Includes evidence, status and sign-offs",
    ],
    outcome: "fast, self-contained handovers",
  },
];

const RISK_MODULES = [
  {
    id: "risk-register",
    emoji: "⚖️",
    title: "Risk Register",
    icon: Scale,
    description:
      "A living register where risks are identified, scored on likelihood and impact, assigned an owner and a treatment, and tracked until the residual risk is acceptable.",
    bullets: [
      "Likelihood × impact scoring with a clear heat view",
      "Treatment plans (accept, mitigate, transfer, avoid)",
      "Owners, due dates and reassessment reminders",
      "Links risks to the controls that reduce them",
    ],
    outcome: "a defensible, current risk picture",
  },
  {
    id: "bia",
    emoji: "🏢",
    title: "Business Impact Analysis (BIA)",
    icon: Building2,
    description:
      "Rank business processes by how critical they are and how quickly they must recover, so continuity planning and risk treatment focus on what truly matters.",
    bullets: [
      "Process criticality & dependency mapping",
      "Recovery priorities (RTO / RPO context)",
      "Owner sign-off and approval workflow",
    ],
    outcome: "resilience effort spent where it counts",
  },
];

const PILLAR_TABS = [
  {
    id: "tprm",
    label: "Third-party risk",
    heading: "Manage vendor risk end to end",
    icon: Handshake,
    description:
      "Your vendors are part of your attack surface and your compliance scope. SecMento tracks each one from onboarding through continuous monitoring, with risk followed to closure.",
    bullets: [
      "Risk-tiered vendor inventory with full profiles and contacts",
      "Security & privacy questionnaires with scoring",
      "Inherent vs residual risk, tracked over time",
      "Risk treatment, remediation & scheduled reassessment",
      "Contracts, certifications and data-access on record",
      "Vendor privacy assessments linked to your privacy program",
    ],
    accent: "from-sky-600 to-cyan-600",
  },
  {
    id: "secops",
    label: "Security operations",
    heading: "Find and fix risk continuously",
    icon: ScanSearch,
    description:
      "Vulnerability management with cloud posture built in — so technical risk flows into the same workspace as your controls and findings.",
    bullets: [
      "Vulnerability scanning for assets & web apps, on a cadence",
      "SSL/TLS, web and configuration checks",
      "Cloud posture (CSPM) across AWS, Azure & GCP",
      "Severity-based SLAs with escalation & reminders",
      "Findings routed to remediation and linked to controls",
      "Endpoint posture visibility",
    ],
    accent: "from-indigo-600 to-sky-600",
  },
  {
    id: "privacy",
    label: "Privacy by design",
    heading: "Run GDPR & DPDP in one module",
    icon: LockKeyhole,
    description:
      "A complete privacy program scoped to GDPR and India's DPDP Act, with ISO 27701 and SOC 2 control mapping — so privacy sits inside the same evidence-backed workspace as the rest of your compliance.",
    bullets: [
      "Data-subject / data-principal requests (DSAR) with a statutory clock, identity verification and secure response release",
      "Records of Processing (RoPA) and a live Data Inventory",
      "DPIA with risk scoring and review workflow",
      "International transfers with SCCs / TIA and DPDP restricted-country checks",
      "Consent register, framework assessments and vendor privacy reviews",
      "Breach handling that opens an incident and tracks regulator notification",
    ],
    accent: "from-emerald-600 to-teal-600",
  },
  {
    id: "itsm",
    label: "Service management & delivery",
    heading: "Incidents, Trust Center & deliverables",
    icon: Headphones,
    description:
      "Close the loop between findings, incidents and what you share with customers.",
    bullets: [
      "ITSM incident management with priority, SLA and status",
      "Data-breach handling with regulator-notification tracking (GDPR supervisory authority & India's Data Protection Board)",
      "Trust Center — a live, shareable security posture and customer portal",
      "Customer deliverables & commitments tracked to due dates",
      "Two-way sync with Jira, ServiceNow and Freshservice",
    ],
    accent: "from-cyan-600 to-emerald-600",
  },
];

const INTEGRATIONS = [
  {
    title: "Cloud posture (CSPM)",
    description:
      "Continuously checks AWS, Microsoft Azure and Google Cloud configurations against your controls and flags drift the moment it happens.",
    icon: Cloud,
  },
  {
    title: "Vulnerability signals",
    description:
      "Ingests vulnerability and misconfiguration findings from connected platforms and routes them straight to remediation.",
    icon: ShieldAlert,
  },
  {
    title: "Identity & workspace",
    description:
      "Pulls users and access from Google Workspace & Microsoft 365 to power access reviews and joiner–mover–leaver checks.",
    icon: KeyRound,
  },
  {
    title: "ITSM & ticketing",
    description:
      "Two-way sync with Jira, ServiceNow and Freshservice so remediation and incidents live where your team already works.",
    icon: Headphones,
  },
  {
    title: "Webhooks & API",
    description:
      "Event-driven webhooks and an API connect SecMento to the rest of your stack.",
    icon: Webhook,
  },
  {
    title: "Security by default",
    description:
      "Connectors are read-only, encrypted in transit, with credentials stored securely and encrypted at rest.",
    icon: ShieldCheck,
  },
];

const ONBOARDING_STEPS = [
  {
    num: "1",
    title: "Connect & configure",
    description:
      "Link cloud, identity and ticketing tools with read-only connectors, and pick your frameworks (ISO 27001, SOC 2, DPDP…).",
  },
  {
    num: "2",
    title: "Map controls & evidence",
    description:
      "Link signals and policies to requirements with owners and due dates — LOKO suggests mappings, reviewers approve.",
  },
  {
    num: "3",
    title: "Monitor & stay audit-ready",
    description:
      "Track live compliance health, catch drift early, and export clean packs for external auditors.",
  },
];

export default function Platform() {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [activePillarId, setActivePillarId] = useState("tprm");
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const heroOrbY = useTransform(scrollYProgress, [0, 0.3], [0, -70]);
  const activeModule = COMPLIANCE_MODULES[activeModuleIdx];
  const ActiveModuleIcon = activeModule.icon;
  const activePillar =
    PILLAR_TABS.find((p) => p.id === activePillarId) ?? PILLAR_TABS[0];
  const ActivePillarIcon = activePillar.icon;

  return (
    <>
    <Header/>
    <div
      ref={containerRef}
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="relative min-h-screen bg-gradient-to-b from-slate-50 via-white to-sky-50/50 text-slate-900 overflow-x-clip"
    >
      {/* Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 z-50"
      />

      {/* Ambient Moving Background Glows */}
      <motion.div
        style={{ y: heroOrbY }}
        animate={{ x: [0, 24, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed top-20 left-[8%] w-96 h-96 rounded-full bg-sky-200/35 blur-[120px] z-0"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed bottom-16 right-[8%] w-[28rem] h-[28rem] rounded-full bg-emerald-200/30 blur-[130px] z-0"
      />

      {/* 1. HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-16 lg:pt-40 lg:pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-sky-200/80 text-sky-700 text-xs font-bold tracking-widest uppercase shadow-sm backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            THE PLATFORM
          </span>

          <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] max-w-3xl mx-auto">
            Depth in every pillar of{" "}
            <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent">
              GRC
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A connected set of modules — each with its own workflows, evidence
            and reporting — sharing one control library across every framework.
            Below is what each module does, the capabilities inside it, and the
            outcome it delivers.
          </p>
        </motion.div>

        {/* Smooth Scrolling Quick-Jump Chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {[
            { label: "Compliance & Audit", href: "#compliance-audit" },
            { label: "Risk & Resilience", href: "#risk-resilience" },
            { label: "TPRM, SecOps & Privacy", href: "#pillars" },
            { label: "Integrations", href: "#integrations" },
            { label: "Onboarding", href: "#onboarding" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full bg-white/85 border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700 shadow-xs backdrop-blur-md transition-all"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      </section>

      {/* 2. COMPLIANCE & AUDIT — Interactive Swapping Explorer */}
      <section
        id="compliance-audit"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-3xl mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider">
            Compliance &amp; audit
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Turn a static control list into a{" "}
            <span className="text-sky-600">living program</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            The core of SecMento: one control library, continuously tested, with
            every requirement backed by versioned evidence and a clear owner.
          </p>
        </motion.div>

        {/* Interactive Swapping Spotlight */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clickable Module Selector List */}
          <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-2">
            {COMPLIANCE_MODULES.map((mod, idx) => {
              const isActive = idx === activeModuleIdx;
              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleIdx(idx)}
                  whileHover={{ x: 4 }}
                  className={`relative text-left px-4 py-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isActive
                      ? "bg-white border-sky-400 shadow-md shadow-sky-500/10 text-slate-900"
                      : "bg-white/60 border-slate-200/70 text-slate-600 hover:bg-white/90 hover:border-sky-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeComplianceIndicator"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-gradient-to-b from-sky-500 to-emerald-500"
                    />
                  )}
                  <span className="text-lg shrink-0">{mod.emoji}</span>
                  <span className="text-xs sm:text-sm font-semibold">
                    {mod.title}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Animated Swapping Detail Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="rounded-3xl bg-white/92 backdrop-blur-xl border border-sky-100 p-6 sm:p-8 shadow-xl shadow-slate-900/5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200/80 flex items-center justify-center text-sky-600">
                    <ActiveModuleIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700">
                    0{activeModuleIdx + 1} / 0{COMPLIANCE_MODULES.length}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {activeModule.emoji} {activeModule.title}
                </h3>

                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {activeModule.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {activeModule.bullets.map((bullet, i) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.25 }}
                      className="flex items-start gap-2.5 text-sm text-slate-700 font-medium"
                    >
                      <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Outcome: {activeModule.outcome}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. RISK & RESILIENCE */}
      <section
        id="risk-resilience"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            Risk &amp; resilience
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Know your risks — and what matters most{" "}
            <span className="text-sky-600">if things break</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Beyond controls, SecMento helps you record and treat risk, and
            understand which processes are business-critical.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {RISK_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.1, duration: 0.5, ease: EASE }}
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white/92 backdrop-blur-md border border-sky-100 p-6 sm:p-8 shadow-lg shadow-slate-900/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {mod.emoji} {mod.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {mod.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {mod.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-bold text-emerald-700">
                  Outcome: {mod.outcome}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. SWAPPING PILLAR TABS (TPRM, SecOps, Privacy, Service Management) */}
      <section
        id="pillars"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20"
      >
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {PILLAR_TABS.map((tab) => {
            const isSelected = tab.id === activePillarId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePillarId(tab.id)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? "text-white"
                    : "text-slate-700 bg-white/80 border border-slate-200 hover:border-sky-300"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activePillarTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${tab.accent} shadow-md`}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="rounded-3xl bg-white/92 backdrop-blur-xl border border-slate-200/80 p-6 sm:p-10 shadow-xl shadow-slate-900/5 grid lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-5">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mb-4">
                <ActivePillarIcon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                {activePillar.label}
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                {activePillar.heading}
              </h3>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                {activePillar.description}
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {activePillar.bullets.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.25 }}
                  className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 flex items-start gap-2.5 text-sm text-slate-700 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 5. INTEGRATIONS */}
      <section
        id="integrations"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider">
            Integrations
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Connect your cloud —{" "}
            <span className="text-sky-600">detect risk continuously</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Read-only API connectors pull configuration, posture and identity
            signals automatically, so control status and findings stay live with
            no manual uploads. Here&apos;s what each type of connector does.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INTEGRATIONS.map((int, idx) => {
            const Icon = int.icon;
            return (
              <motion.div
                key={int.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm hover:border-sky-300 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {int.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {int.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 6. ONBOARDING */}
      <section
        id="onboarding"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            Onboarding
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold text-slate-900">
            Launch in three steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ONBOARDING_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="relative p-6 sm:p-7 rounded-3xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-lg shadow-slate-900/5"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-sky-600 to-cyan-600 text-white font-extrabold flex items-center justify-center shadow-md mb-4">
                {step.num}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="/services.html"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-4"
          >
            Want us to run it with you? See our services
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-24 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 text-center shadow-2xl border border-slate-800"
        >
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Ready to see the modules on your own program?
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            We&apos;ll tailor the walkthrough to your frameworks and current
            gaps.
          </p>
          <div className="mt-7">
            <a
              href="/contact.html"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold text-sm sm:text-base shadow-lg hover:scale-[1.03] transition-transform"
            >
              Book a demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </section>
    </div>
    <Footer/>
    </>
  );
}
