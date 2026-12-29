import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  PlugZap,
  Layers,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";

const DEFAULT_STEPS = [
  {
    step: "01",
    title: "Connect & Configure",
    desc: "Link your cloud, identity, and ticketing tools with read-only API connectors in minutes.",
    duration: "Day 1 · ~15 mins",
    outcome: "Ready workspace",
    icon: <PlugZap className="w-5 h-5 text-sky-600" />,
    bullets: [
      "Connect AWS, Azure, GCP & Workspace",
      "Pick ISO 27001, SOC 2, or DPDP",
    ],
    hoverDetail:
      "SecMento instantly imports your assets, users, and baseline policies without touching production code or requiring manual CSV uploads.",
    hoverPoints: [
      "Zero-downtime OAuth & IAM setup",
      "Role-based team invites ready",
      "Auto-detected cloud inventory",
    ],
    gradient: "from-sky-600 via-sky-700 to-cyan-700",
  },
  {
    step: "02",
    title: "Map Controls & Evidence",
    desc: "Link automated signals and policies to framework requirements with clear owner accountability.",
    duration: "Week 1 · Guided",
    outcome: "Mapped controls",
    icon: <Layers className="w-5 h-5 text-sky-600" />,
    bullets: [
      "Auto-link policies & evidence",
      "Assign owners with due dates",
    ],
    hoverDetail:
      "Use pre-built control libraries and LOKO AI suggestions to eliminate duplicate work across ISO 27001, SOC 2, and DPDP audits.",
    hoverPoints: [
      "Cross-framework control reuse",
      "Smart gap & missing-evidence alerts",
      "Maker-checker reviewer queues",
    ],
    gradient: "from-cyan-600 via-sky-700 to-indigo-700",
  },
  {
    step: "03",
    title: "Monitor & Stay Audit-Ready",
    desc: "Track live compliance health, catch drift early, and export clean packs for external auditors.",
    duration: "Ongoing · Automated",
    outcome: "Audit-ready",
    icon: <ShieldCheck className="w-5 h-5 text-sky-600" />,
    bullets: [
      "Continuous drift & gap alerts",
      "One-click auditor export packs",
    ],
    hoverDetail:
      "Replace last-minute screenshot chases with continuous testing, timestamped sign-offs, and read-only auditor portals.",
    hoverPoints: [
      "Daily automated control checks",
      "Immutable evidence version history",
      "PDF & ZIP walkthrough exports",
    ],
    gradient: "from-teal-600 via-cyan-700 to-sky-700",
  },
];

export default function OnboardingStepsSection({
  processSteps = DEFAULT_STEPS,
  autoCycle = true,
}) {
  const [activeStep, setActiveStep] = useState(0);

  // Optional auto-cycle every 3.8 seconds
  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % processSteps.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [autoCycle, processSteps.length]);

  return (
    <section
      className="relative py-20 lg:py-24 overflow-hidden"
      style={{
        fontFamily: "'Figtree', sans-serif",
        background:
          "linear-gradient(180deg, #f8fcff 0%, #eef6ff 50%, #ffffff 100%)",
      }}
    >
      {/* Subtle Dot Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Ambient Moving Aurora Orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-12 left-[6%] w-72 h-72 rounded-full bg-sky-300/30 blur-[95px]"
      />
      <motion.div
        animate={{ x: [0, -26, 0], y: [0, 22, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 right-[6%] w-80 h-80 rounded-full bg-cyan-200/35 blur-[100px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-sky-200/80 text-sky-700 text-xs font-semibold shadow-sm mb-3.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Simple Onboarding · Zero Friction
          </motion.div>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-semibold tracking-tight text-slate-900 leading-tight">
            Launch smoothly in{" "}
            <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
              3 simple steps
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15.5px] text-slate-600 leading-relaxed">
            Hover over any step to reveal detailed setup milestones, or click to
            highlight your progress along the onboarding timeline.
          </p>
        </motion.div>

        {/* Connecting Animated Progress Line (Desktop only) */}
        <div className="hidden md:block relative max-w-4xl mx-auto mb-8">
          <div className="h-[3px] w-full rounded-full bg-sky-100 overflow-hidden">
            <motion.div
              animate={{
                width: `${((activeStep + 1) / processSteps.length) * 100}%`,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500"
            />
          </div>
          <div className="flex justify-between -mt-[9px]">
            {processSteps.map((s, i) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(i)}
                aria-label={`Select step ${s.step}`}
                className={`w-4 h-4 rounded-full border-2 transition-all cursor-pointer ${
                  i <= activeStep
                    ? "bg-sky-600 border-white shadow-md scale-110"
                    : "bg-white border-sky-200 hover:border-sky-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3 Interactive Cards with Top-Down Color Curtain Reveal */}
        <div className="grid md:grid-cols-3 gap-6">
          {processSteps.map((item, idx) => {
            const isActive = activeStep === idx;
            const gradientClass =
              item.gradient || "from-sky-600 via-sky-700 to-cyan-700";

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => setActiveStep(idx)}
                className={`group relative rounded-[28px] border backdrop-blur-2xl cursor-pointer transition-all overflow-hidden min-h-[340px] ${
                  isActive
                    ? "bg-white/85 border-sky-400/80 shadow-[0_24px_60px_-22px_rgba(2,132,199,0.32)] ring-2 ring-sky-200/70"
                    : "bg-white/60 border-white/85 hover:border-sky-300 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.16)]"
                }`}
              >
                {/* Active Top Progress Bar (visible before hover) */}
                {isActive && (
                  <motion.div
                    layoutId="activeOnboardingTopBar"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 z-10"
                  />
                )}

                {/* === BASE (DEFAULT) CARD CONTENT === */}
                <div className="relative z-10 p-6 sm:p-7 h-full flex flex-col transition-opacity duration-300 group-hover:opacity-0">
                  {/* Icon + Step Number */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <motion.div
                      animate={isActive ? { y: [0, -4, 0] } : { y: 0 }}
                      transition={{
                        duration: 2.6,
                        repeat: isActive ? Infinity : 0,
                        ease: "easeInOut",
                      }}
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-sm transition-colors ${
                        isActive
                          ? "bg-sky-600 text-white border-sky-500 [&>svg]:text-white"
                          : "bg-sky-50/90 border-sky-100"
                      }`}
                    >
                      {item.icon}
                    </motion.div>

                    <span
                      className={`text-3xl font-extrabold tracking-tight ${
                        isActive
                          ? "bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent"
                          : "text-sky-200"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  {/* Meta Duration Pill */}
                  <div className="w-fit inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50/90 border border-sky-100 text-[11px] font-semibold text-sky-700 mb-3">
                    <Clock className="w-3 h-3" />
                    {item.duration}
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>

                  {/* Default Bullets */}
                  <ul className="mt-4 pt-4 border-t border-slate-200/60 space-y-2">
                    {(item.bullets || []).map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isActive ? "bg-emerald-500" : "bg-sky-400"
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Hint */}
                  <div className="mt-auto pt-4 flex items-center justify-between text-[11.5px] font-semibold">
                    <span
                      className={isActive ? "text-emerald-600" : "text-slate-400"}
                    >
                      Outcome: {item.outcome}
                    </span>
                    <span className="text-sky-600">Hover for details →</span>
                  </div>
                </div>

                {/* === TOP-TO-BOTTOM COLOR CURTAIN OVERLAY ON HOVER === */}
                <div
                  className={`absolute inset-0 z-20 p-6 sm:p-7 flex flex-col justify-between text-white bg-gradient-to-b ${gradientClass} -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                >
                  {/* Subtle Top Glow */}
                  <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/15 blur-2xl" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold">
                        <Sparkles className="w-3 h-3" />
                        Step {item.step} · Deep Dive
                      </span>
                      <span className="text-xs font-medium text-sky-100">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-sky-50/95 leading-relaxed">
                      {item.hoverDetail || item.desc}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-white/20 space-y-2">
                      {(item.hoverPoints || item.bullets || []).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-medium text-white/95"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-3 flex items-center justify-between border-t border-white/20 text-xs font-semibold">
                    <span className="text-emerald-200">
                      Outcome: {item.outcome}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white">
                      Start step <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Hint */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="mt-8 text-center text-xs font-medium text-slate-500"
        >
          Hover any step card to slide in detailed milestones, or click timeline
          dots above.
        </motion.div>
      </div>
    </section>
  );
}
