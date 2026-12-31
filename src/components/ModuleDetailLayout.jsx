import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  ClipboardCheck,
  Lock,
  Sparkles,
  Bot,
  Layers,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const MODULE_CONFIG = {
  governance: {
    label: "Governance",
    anchor: "/services.html#governance",
    sidebarTitle: "MORE IN GOVERNANCE",
    icon: ShieldCheck,
    lightHero: false,
    heroGradient: "from-[#071c3a] via-[#0b3a63] to-[#0d6e7a]",
    accentText: "text-sky-600",
    accentBadge: "bg-sky-500/15 text-sky-100 border-sky-300/30",
    cardBar: "from-sky-500 to-cyan-400",
    activeNav: "bg-slate-900 text-white shadow-xs",
    navItems: [
      { title: "Internal Controls (CCM)", href: "/internal-controls-ccm.html" },
      { title: "Policy Management", href: "/policy-management.html" },
      { title: "Control Mapping", href: "/control-mapping.html" },
      { title: "Access Reviews", href: "/access-reviews.html" },
      { title: "Governance Dashboard", href: "/governance-dashboard.html" },
    ],
  },
  risk: {
    label: "Risk",
    anchor: "/services.html#risk",
    sidebarTitle: "MORE IN RISK",
    icon: AlertTriangle,
    lightHero: true,
    heroGradient: "from-indigo-50 via-sky-50 to-slate-100",
    accentText: "text-indigo-600",
    accentBadge: "bg-indigo-100 text-indigo-800 border-indigo-200",
    cardBar: "from-indigo-500 to-sky-400",
    activeNav: "bg-indigo-600 text-white shadow-xs",
    navItems: [
      {
        title: "Risk Register & Treatment",
        href: "/risk-register-treatment.html",
      },
      {
        title: "Business Impact Analysis (BIA)",
        href: "/business-impact-analysis.html",
        badge: "NEW",
      },
      { title: "IT & Cyber Risk", href: "/it-cyber-risk.html" },
      {
        title: "Third-Party Risk (TPRM)",
        href: "/third-party-risk.html",
        badge: "NEW",
      },
    ],
  },
  compliance: {
    label: "Compliance",
    anchor: "/services.html#compliance",
    sidebarTitle: "MORE IN COMPLIANCE",
    icon: FileCheck2,
    lightHero: false,
    heroGradient: "from-[#062b26] via-[#0a5449] to-[#0f766e]",
    accentText: "text-emerald-600",
    accentBadge: "bg-emerald-400/15 text-emerald-100 border-emerald-300/30",
    cardBar: "from-emerald-500 to-teal-400",
    activeNav: "bg-emerald-950 text-white shadow-xs",
    navItems: [
      { title: "Framework Management", href: "/framework-management.html" },
      { title: "Evidence Vault", href: "/evidence-vault.html" },
      {
        title: "Privacy by Design (GDPR & DPDP)",
        href: "/privacy-by-design.html",
        badge: "NEW",
      },
      { title: "Trust Center", href: "/trust-center.html" },
    ],
  },
  audit: {
    label: "Audit",
    anchor: "/services.html#audit",
    sidebarTitle: "MORE IN AUDIT",
    icon: ClipboardCheck,
    lightHero: false,
    heroGradient: "from-[#091e3a] via-[#0d4d73] to-[#0284c7]",
    accentText: "text-cyan-600",
    accentBadge: "bg-cyan-400/15 text-cyan-100 border-cyan-300/30",
    cardBar: "from-cyan-500 to-sky-400",
    activeNav: "bg-cyan-950 text-white shadow-xs",
    navItems: [
      {
        title: "Internal & External Audits",
        href: "/internal-external-audits.html",
      },
      { title: "Gap Findings", href: "/gap-finding.html" },
      { title: "Audit Trail", href: "/audit-trail.html" },
      { title: "Export-Ready Packs", href: "/export-ready-packs.html" },
      {
        title: "Audit Assistance",
        href: "/audit-assistance.html",
        badge: "SERVICE",
      },
    ],
  },
  "security-privacy": {
    label: "Security & Privacy",
    anchor: "/services.html#security-privacy",
    sidebarTitle: "MORE IN SECURITY & PRIVACY",
    icon: Lock,
    lightHero: false,
    heroGradient: "from-[#042f2e] via-[#0f5e59] to-[#059669]",
    accentText: "text-teal-600",
    accentBadge: "bg-teal-400/15 text-teal-100 border-teal-300/30",
    cardBar: "from-teal-500 to-emerald-400",
    activeNav: "bg-teal-950 text-white shadow-xs",
    navItems: [
      {
        title: "Vulnerability & Cloud Security",
        href: "/vulnerability-cloud-security.html",
      },
      { title: "Zero-Trust Verification", href: "/zero-trust-verification.html" },
      {
        title: "Privacy by Design (GDPR & DPDP)",
        href: "/privacy-by-design.html",
        badge: "NEW",
      },
      {
        title: "Incident Management (ITSM)",
        href: "/incident-management-itsm.html",
      },
      { title: "Integrations", href: "/integrations.html" },
    ],
  },
};

export default function ModuleDetailLayout({
  theme = "governance",
  activeHref,
  title,
  subtitle,
  badge,
  description,
  items = [],
  outcome,
  ctaHref = "/contact.html#demo-form",
}) {
  const cfg = MODULE_CONFIG[theme] || MODULE_CONFIG.governance;
  const ModuleIcon = cfg.icon;
  const isLight = Boolean(cfg.lightHero);

  return (
    <div
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="min-h-screen bg-slate-50 text-slate-900 pt-28 sm:pt-32 pb-20"
    >
      {/* Hero Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${
            cfg.heroGradient
          } ${
            isLight
              ? "text-slate-900 border border-indigo-200/80 shadow-[0_14px_36px_-20px_rgba(79,70,229,0.22)]"
              : "text-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.4)]"
          } px-5 py-6 sm:px-9 sm:py-8`}
        >
          <div className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-8 w-56 h-56 rounded-full bg-emerald-300/15 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className={`flex flex-wrap items-center gap-1 text-xs mb-3 ${
                  isLight ? "text-slate-600" : "text-white/75"
                }`}
              >
                <a
                  href="/services.html"
                  className={isLight ? "hover:text-slate-950" : "hover:text-white"}
                >
                  Products
                </a>
                <ChevronRight
                  className={`w-3 h-3 ${isLight ? "text-slate-400" : "text-white/50"}`}
                />
                <a
                  href={cfg.anchor}
                  className={isLight ? "hover:text-slate-950" : "hover:text-white"}
                >
                  {cfg.label}
                </a>
                <ChevronRight
                  className={`w-3 h-3 ${isLight ? "text-slate-400" : "text-white/50"}`}
                />
                <span className={isLight ? "text-slate-900 font-semibold" : "text-white font-medium"}>
                  {title}
                </span>
              </nav>

              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold tracking-wider uppercase ${cfg.accentBadge}`}
                >
                  <ModuleIcon className="w-3 h-3" />
                  {cfg.label} Module
                </span>
                {badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase ${
                      isLight
                        ? "bg-slate-900 text-white"
                        : "bg-white text-slate-900"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                {title}
              </h1>
              <p
                className={`mt-1.5 text-sm sm:text-base font-normal ${
                  isLight ? "text-slate-700" : "text-white/85"
                }`}
              >
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={ctaHref}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-sm ${
                  isLight
                    ? "bg-slate-900 text-white hover:bg-indigo-700"
                    : "bg-white text-slate-950 hover:bg-sky-50"
                }`}
              >
                Book a demo <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={cfg.anchor}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isLight
                    ? "bg-white/90 border border-indigo-200 text-slate-800 hover:bg-white"
                    : "bg-white/12 border border-white/25 text-white hover:bg-white/20"
                }`}
              >
                All {cfg.label}
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-7 grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-5">
          {/* Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
            className="rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.16)]"
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
              <Layers className={`w-3.5 h-3.5 ${cfg.accentText}`} />
              Overview
            </div>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-normal">
              {description}
            </p>
          </motion.div>

          {/* Numbered Capability Cards */}
          <div className="rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.16)]">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-800">
                <Sparkles className={`w-3.5 h-3.5 ${cfg.accentText}`} />
                What you get
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {items.length} capabilities
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {items.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + idx * 0.05,
                    ease: EASE,
                  }}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-xl bg-slate-50/85 border border-slate-200/80 p-4 hover:bg-white hover:border-slate-300 hover:shadow-[0_12px_26px_-18px_rgba(15,23,42,0.22)] transition-all"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${cfg.cardBar} opacity-80 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold tracking-wider text-slate-400">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-800 leading-snug">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Outcome Banner */}
            {outcome && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.2, ease: EASE }}
                className="mt-5 rounded-xl bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-300/30 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                      Outcome
                    </div>
                    <p className="text-sm font-medium text-white">
                      {outcome}
                    </p>
                  </div>
                </div>
                <a
                  href={ctaHref}
                  className="text-xs font-semibold text-emerald-200 hover:text-white inline-flex items-center gap-1 shrink-0"
                >
                  Walkthrough <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200/85 p-4 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.16)]">
            <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 px-2.5 mb-2">
              {cfg.sidebarTitle}
            </div>
            <div className="space-y-1">
              {cfg.navItems.map((nav) => {
                const isCurrent = nav.href === activeHref;
                return (
                  <a
                    key={nav.href}
                    href={nav.href}
                    className={`group flex items-center justify-between px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-all ${
                      isCurrent
                        ? `${cfg.activeNav} font-medium`
                        : "text-slate-700 font-medium hover:bg-slate-100/80 hover:text-slate-950"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{nav.title}</span>
                      {nav.badge && (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase ${
                            isCurrent
                              ? "bg-white/20 text-white"
                              : nav.badge === "SERVICE"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-sky-100 text-sky-700"
                          }`}
                        >
                          {nav.badge}
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isCurrent
                          ? "translate-x-0.5"
                          : "text-slate-400 group-hover:translate-x-0.5"
                      }`}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* LOKO + Demo Card */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25, ease: EASE }}
            className={`rounded-2xl bg-gradient-to-br ${cfg.heroGradient} ${
              isLight
                ? "text-slate-900 border border-indigo-200/80 shadow-[0_12px_28px_-18px_rgba(79,70,229,0.2)]"
                : "text-white shadow-lg"
            } p-5`}
          >
            <div
              className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest mb-1.5 ${
                isLight ? "text-indigo-700" : "text-white/80"
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              LOKO Co-Pilot Ready
            </div>
            <h2 className="text-base sm:text-lg font-semibold tracking-tight">
              See it on your program
            </h2>
            <p
              className={`mt-1 text-xs leading-relaxed font-normal ${
                isLight ? "text-slate-600" : "text-white/85"
              }`}
            >
              Book a walkthrough tailored to your frameworks with human-in-the-loop guidance.
            </p>
            <a
              href={ctaHref}
              className={`mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                isLight
                  ? "bg-slate-900 text-white hover:bg-indigo-700"
                  : "bg-white text-slate-950 hover:bg-sky-50"
              }`}
            >
              Book a demo <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </aside>
      </section>
    </div>
  );
}
