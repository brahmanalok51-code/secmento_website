import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export const RISK_NAV = [
  {
    title: "Risk Register & Treatment",
    href: "/risk-register-treatment.html",
  },
  {
    title: "Business Impact Analysis (BIA)",
    href: "/business-impact-analysis.html",
    badge: "NEW",
  },
  {
    title: "IT & Cyber Risk",
    href: "/it-cyber-risk.html",
  },
  {
    title: "Third-Party Risk (TPRM)",
    href: "/third-party-risk.html",
    badge: "NEW",
  },
];

export default function RiskDetailPage({
  activeHref,
  title,
  subtitle,
  badge,
  description,
  items,
  outcome,
}) {
  return (
    <div
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50/35 text-slate-900 pt-28 sm:pt-32 pb-20"
    >
      {/* Top Hero Band */}
      <section className="relative overflow-hidden border-b border-indigo-100/90 bg-white/80 backdrop-blur-md">
        <div className="pointer-events-none absolute -top-24 right-[8%] w-80 h-80 rounded-full bg-indigo-200/35 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-24 left-[6%] w-80 h-80 rounded-full bg-sky-200/35 blur-[110px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <motion.nav
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500 mb-4"
          >
            <a
              href="/services.html"
              className="hover:text-indigo-700 transition-colors"
            >
              Products
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <a
              href="/services.html#risk"
              className="hover:text-indigo-700 transition-colors"
            >
              Risk
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">{title}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold tracking-wider uppercase mb-3">
              <AlertTriangle className="w-3.5 h-3.5" />
              Risk Module
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                {title}
              </h1>
              {badge && (
                <span className="px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wider uppercase bg-sky-50 text-sky-700 border border-sky-200/90">
                  {badge}
                </span>
              )}
            </div>

            <p className="mt-2.5 text-base sm:text-lg font-medium text-slate-600">
              {subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Narrative, Capabilities & Outcome */}
        <div className="lg:col-span-8 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
            className="rounded-3xl bg-white/95 border border-slate-200/85 p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.16)]"
          >
            <p className="text-base sm:text-[17px] text-slate-700 leading-relaxed">
              {description}
            </p>

            <div className="mt-8">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-800 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                What you get
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {items.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.1 + idx * 0.06,
                      ease: EASE,
                    }}
                    whileHover={{ y: -3 }}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/75 hover:border-indigo-300/80 hover:bg-indigo-50/45 transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-[15px] font-semibold text-slate-800 leading-snug">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25, ease: EASE }}
              className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/70 to-indigo-50/60 border border-emerald-200/90 px-5 py-4 flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <p className="text-sm sm:text-base font-bold text-emerald-950">
                Outcome: {outcome}
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Sticky Navigation + Featured Demo Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
          <div className="rounded-3xl bg-white/95 border border-slate-200/85 p-5 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.16)]">
            <div className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-slate-500 px-2.5 mb-3">
              MORE IN RISK
            </div>
            <div className="divide-y divide-slate-100">
              {RISK_NAV.map((nav) => {
                const isCurrent = nav.href === activeHref;
                return (
                  <a
                    key={nav.href}
                    href={nav.href}
                    className={`group flex items-center justify-between px-3 py-3 text-sm transition-colors ${
                      isCurrent
                        ? "text-indigo-700 font-bold bg-indigo-50/70 rounded-xl"
                        : "text-slate-700 font-semibold hover:text-indigo-700"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{nav.title}</span>
                      {nav.badge && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-sky-100 text-sky-700">
                          {nav.badge}
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isCurrent
                          ? "text-indigo-600 translate-x-0.5"
                          : "text-slate-400 group-hover:translate-x-1 group-hover:text-indigo-600"
                      }`}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="rounded-3xl bg-gradient-to-br from-[#0b2a5b] via-[#0c5a7a] to-[#0f766e] p-6 text-white shadow-xl"
          >
            <h2 className="text-lg font-extrabold tracking-tight">
              See it on your program
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-sky-100/95 leading-relaxed">
              Book a walkthrough tailored to your frameworks.
            </p>
            <a
              href="/contact.html"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-[#0b3b66] text-sm font-extrabold hover:bg-sky-50 transition-colors shadow-sm"
            >
              Book a demo
            </a>
          </motion.div>
        </aside>
      </section>
    </div>
  );
}
