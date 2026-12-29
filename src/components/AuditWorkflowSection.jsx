import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck,
  ShieldCheck,
  FileSearch,
  Layers,
  Activity,
  Lock,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const AUDIT_CARDS = [
  {
    id: 1,
    stage: "planning",
    title: "Control Mapping",
    meta: "ISO 27001 · SOC 2",
    shortLabel: "Mapping",
    detail:
      "Automatically map internal policies and cloud controls across ISO 27001, SOC 2 Type II, GDPR, and India DPDP frameworks without duplicating spreadsheet work.",
    highlights: ["Cross-framework reuse", "Gap detection alerts"],
    icon: Layers,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    stage: "evidence",
    title: "Evidence Vault",
    meta: "Versioned · Vaulted",
    shortLabel: "Evidence",
    detail:
      "Centralize screenshots, system logs, and signed approvals in a timestamped vault with full version history, retention rules, and zero last-minute chases.",
    highlights: ["Immutable audit trail", "Instant link sharing"],
    icon: Lock,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    stage: "evidence",
    title: "Automated Testing",
    meta: "Continuous CCM",
    shortLabel: "Testing",
    detail:
      "Run scheduled control checks directly against your cloud, identity, and repository signals to catch policy drift before external auditors arrive.",
    highlights: ["Daily health checks", "Auto-remediation tasks"],
    icon: Activity,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    stage: "planning",
    title: "Risk Assessment",
    meta: "BIA · Risk Register",
    shortLabel: "Risk",
    detail:
      "Score likelihood and business impact inside a living risk register linked directly to compensating controls, mitigation owners, and executive due dates.",
    highlights: ["Heat-map scoring", "Owner accountability"],
    icon: FileSearch,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    stage: "signoff",
    title: "Reviewer Sign-Off",
    meta: "Human-in-the-loop",
    shortLabel: "Review",
    detail:
      "Route completed evidence packs through structured maker-checker reviews so every control is formally verified with comments and timestamps.",
    highlights: ["Multi-level approval", "Comment threads"],
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    stage: "signoff",
    title: "Audit-Ready Packs",
    meta: "One-Click Export",
    shortLabel: "Exports",
    detail:
      "Generate clean, auditor-friendly evidence bundles and executive assurance summaries in one click—making internal and external walkthroughs effortless.",
    highlights: ["PDF & ZIP exports", "Read-only auditor view"],
    icon: ClipboardCheck,
    image:
      "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80",
  },
];

const STAGE_TABS = [
  { id: "all", label: "All 6 Stages" },
  { id: "planning", label: "Planning" },
  { id: "evidence", label: "Evidence" },
  { id: "signoff", label: "Sign-Off" },
];

export default function AuditWorkflowSection() {
  const [activeStage, setActiveStage] = useState("all");
  const [hoveredId, setHoveredId] = useState(AUDIT_CARDS[0].id);

  const visibleCards =
    activeStage === "all"
      ? AUDIT_CARDS
      : AUDIT_CARDS.filter((c) => c.stage === activeStage);

  const handleStageChange = (stageId) => {
    setActiveStage(stageId);
    const nextCards =
      stageId === "all"
        ? AUDIT_CARDS
        : AUDIT_CARDS.filter((c) => c.stage === stageId);
    if (nextCards.length > 0) {
      setHoveredId(nextCards[0].id);
    }
  };

  return (
    <section
      data-scroll-depth
      className="relative py-16 lg:py-20 overflow-hidden bg-gradient-to-b from-white via-sky-50/65 to-white"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      {/* Soft Ambient Background Glows */}
      <div className="pointer-events-none absolute top-10 left-[5%] w-72 h-72 rounded-full bg-sky-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-10 right-[6%] w-80 h-80 rounded-full bg-cyan-200/25 blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row + Stage Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-sky-200/80 text-[#0369a1] text-xs font-semibold shadow-sm mb-3">
              <ClipboardCheck className="w-4 h-4 text-[#0284c7]" />
              Interactive Audit Deck
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
              Switch stages, inspect{" "}
              <span className="bg-gradient-to-r from-[#0284c7] to-cyan-600 bg-clip-text text-transparent">
                live assurance
              </span>
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl text-sm sm:text-[15px] leading-relaxed">
              Hover over any card to expand its full audit details, evidence
              controls, and live assurance workflow.
            </p>
          </div>

          {/* Stage Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-sky-100 shadow-sm w-fit">
            {STAGE_TABS.map((tab) => {
              const isSelected = tab.id === activeStage;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleStageChange(tab.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-slate-600 hover:text-[#0369a1]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="auditDeckActiveTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#0284c7] shadow-sm -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Arranged Expanding Image Cards */}
        <motion.div
          layout
          className="flex flex-col lg:flex-row gap-3.5 min-h-[380px] lg:h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {visibleCards.map((card, idx) => {
              const Icon = card.icon;
              const isActive = hoveredId === card.id;

              return (
                <motion.div
                  layout
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredId(card.id)}
                  onClick={() => setHoveredId(card.id)}
                  className={`group relative rounded-[26px] overflow-hidden border cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "lg:flex-[3.4] min-h-[300px] lg:min-h-0 border-sky-300 shadow-[0_24px_60px_-24px_rgba(2,132,199,0.32)]"
                      : "lg:flex-[1] min-h-[84px] lg:min-h-0 border-sky-100/90 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.18)] hover:border-sky-200"
                  }`}
                >
                  {/* Full Background Image (Clear when active, subtle blur when collapsed) */}
                  <img
                    src={card.image}
                    alt={card.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      isActive
                        ? "scale-100 blur-0 opacity-100"
                        : "scale-105 blur-[2px] opacity-85"
                    }`}
                  />

                  {/* Bottom-Focused Light Overlay (keeps top image clear & bottom text crisp) */}
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-white/95 via-white/60 to-transparent"
                        : "bg-gradient-to-t from-white/90 via-white/40 to-white/10 backdrop-blur-[1px]"
                    }`}
                  />

                  {/* Card Content */}
                  <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                    {/* Top Row: Icon + Index/Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center border shadow-sm shrink-0 transition-colors ${
                          isActive
                            ? "bg-sky-600 text-white border-sky-500"
                            : "bg-white/90 text-sky-600 border-sky-100"
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>

                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                          className="px-3 py-1 rounded-full bg-white/95 border border-sky-200/80 text-[#0369a1] text-[11px] font-semibold shadow-sm whitespace-nowrap"
                        >
                          {card.meta}
                        </motion.span>
                      )}
                    </div>

                    {/* Collapsed View Label */}
                    {!isActive && (
                      <div className="mt-2 lg:mt-auto flex items-center justify-between lg:flex-col lg:items-start gap-1">
                        <span className="text-[11px] font-bold text-sky-700">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-bold text-slate-900 truncate drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                          {card.shortLabel}
                        </span>
                      </div>
                    )}

                    {/* Expanded View Detailed Content */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.35, delay: 0.08 }}
                          className="mt-auto space-y-3"
                        >
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                              {card.title}
                            </h3>
                            <p className="mt-1.5 text-sm font-medium text-slate-700 leading-relaxed max-w-lg">
                              {card.detail}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {card.highlights.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-sky-100 text-slate-800 text-[11.5px] font-medium shadow-sm"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                                {item}
                              </span>
                            ))}

                            <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                              Explore <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
