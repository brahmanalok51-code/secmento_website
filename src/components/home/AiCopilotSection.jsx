import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ShieldCheck,
  Check,
  AlertTriangle,
  FileText,
  Layers,
  SearchCheck,
  Lock,
  Sparkles,
  Bot,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const ROTATING_PHRASES = [
  "GRC co-pilot",
  "policy drafting partner",
  "control mapping engine",
  "evidence gap finder",
];

const CAPABILITIES = [
  { icon: FileText, label: "Policy Drafting" },
  { icon: Layers, label: "Control Mapping" },
  { icon: SearchCheck, label: "Gap Detection" },
  { icon: Lock, label: "Tenant-Isolated" },
];

const MAPPINGS = [
  {
    code: "A.5.15",
    title: "Access control",
    status: "covered",
    detail: "Matched with Sec 2.1",
  },
  {
    code: "A.5.18",
    title: "Access rights",
    status: "covered",
    detail: "Matched with Sec 3.4",
  },
  {
    code: "A.8.2",
    title: "Privileged access",
    status: "missing",
    detail: "MFA log pending",
  },
];

export default function AiCopilotSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("mapping");
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rightY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const orbOneY = useTransform(scrollYProgress, [0, 1], [-14, 18]);

  return (
    <section
      ref={sectionRef}
      id="ai"
      className="relative py-10 sm:py-12 overflow-hidden"
      style={{
        fontFamily: "'Figtree', sans-serif",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(241,247,255,0.68) 55%, rgba(255,255,255,0.78) 100%)",
      }}
    >
      {/* Subtle Ambient Glow */}
      <motion.div
        style={{ y: orbOneY }}
        animate={{ opacity: [0.22, 0.36, 0.22] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-8 right-[12%] w-72 h-72 rounded-full bg-sky-200/40 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Compact Editorial Stack */}
        <div className="lg:col-span-6 space-y-4 min-w-0">
         

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48 }}
            className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-slate-900 leading-[1.22]"
          >
            <span>Meet </span>
            <span className="bg-gradient-to-r from-[#0284c7] to-emerald-600 bg-clip-text text-transparent">
              LOKO
            </span>
            <span> — your </span>
            <span className="inline-block align-bottom overflow-hidden h-[1.25em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_PHRASES[phraseIndex]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block text-[#0369a1] font-bold whitespace-nowrap"
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h2>

          {/* Original Content Preserved with Clean Line Rhythm */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="space-y-2.5 text-slate-600 text-sm sm:text-[15px] leading-relaxed border-l-2 border-sky-200 pl-4"
          >
            <p>
              LOKO drafts policies, maps controls to frameworks, suggests risk
              treatments and{" "}
              <span className="text-slate-900 font-semibold">
                auto-fills security questionnaires
              </span>{" "}
              from your evidence — grounded in your own tenant&apos;s data.
            </p>
            <p>
              Crucially, it{" "}
              <span className="text-slate-900 font-semibold">
                suggests, it never auto-declares compliant
              </span>
              . A human always reviews and approves, and missing evidence is
              never counted as a pass.
            </p>
          </motion.div>

          {/* Capability Pills */}
          <div className="flex flex-wrap gap-2 pt-0.5">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white/92 backdrop-blur-md border border-sky-100 rounded-full px-3 py-1.5 shadow-sm"
                >
                  <Icon className="w-3.5 h-3.5 text-[#0284c7]" />
                  {item.label}
                </span>
              );
            })}
          </div>

          {/* Trust Bar */}
          <div className="inline-flex items-center gap-2.5 bg-white/92 backdrop-blur-md border border-sky-100 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 shadow-sm max-w-full">
            <div className="w-7 h-7 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="truncate">
              Human-in-the-loop by design · tenant-isolated
            </span>
          </div>
        </div>

        {/* Right Column: Clean Frosted Console */}
        <motion.div
          style={{ y: rightY }}
          className="lg:col-span-6 relative min-w-0"
        >
          {/* Floating Badges Only on Wide Desktop so Small Screens Stay Clean */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden xl:flex items-center gap-2 absolute -top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-white/95 border border-sky-100 shadow-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">
              7 Annex A controls found
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden xl:flex items-center gap-2 absolute -bottom-4 left-4 z-20 px-3 py-1.5 rounded-full bg-white/95 border border-sky-100 shadow-md"
          >
            <Lock className="w-3.5 h-3.5 text-[#0284c7]" />
            <span className="text-xs font-semibold text-slate-700">
              Zero cross-tenant leakage
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative w-full rounded-3xl p-4 sm:p-6 bg-white/92 backdrop-blur-xl border border-sky-100 shadow-[0_22px_55px_-26px_rgba(15,23,42,0.22)]"
          >
            {/* Header + Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-slate-200/70">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#0284c7] to-emerald-600 flex items-center justify-center text-white shadow-sm shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 leading-tight truncate">
                    LOKO Assistant
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    ISO 27001 · Live Workspace
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-full bg-slate-100 border border-slate-200/70 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab("mapping")}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "mapping"
                      ? "bg-white text-[#0369a1] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Mapping
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("autofill")}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "autofill"
                      ? "bg-white text-emerald-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Auto-fill
                </button>
              </div>
            </div>

            {/* Tab Body */}
            <AnimatePresence mode="wait">
              {activeTab === "mapping" ? (
                <motion.div
                  key="mapping"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="bg-sky-50/90 border border-sky-200/70 text-[#0369a1] font-medium text-xs sm:text-[13px] leading-relaxed rounded-2xl rounded-tl-sm px-3.5 py-2.5 mb-3">
                    “Map our new access-control policy to ISO 27001 and flag any
                    gaps.”
                  </div>

                  <div className="text-xs sm:text-[13px] text-slate-600 mb-2">
                    I found{" "}
                    <span className="text-slate-900 font-semibold">
                      7 relevant Annex A controls
                    </span>
                    . Suggested mappings:
                  </div>

                  <div className="space-y-2">
                    {MAPPINGS.map((row) => {
                      const isMissing = row.status === "missing";
                      return (
                        <div
                          key={row.code}
                          className={`flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 border ${
                            isMissing
                              ? "bg-amber-50/80 border-amber-200/80"
                              : "bg-slate-50/90 border-slate-200/70"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                                isMissing
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-sky-100 text-[#0369a1]"
                              }`}
                            >
                              {isMissing ? (
                                <AlertTriangle className="w-3.5 h-3.5" />
                              ) : (
                                <Check className="w-3.5 h-3.5" />
                              )}
                            </div>
                            <span className="text-xs sm:text-[13px] text-slate-800 font-semibold truncate">
                              {row.code} {row.title}
                            </span>
                          </div>
                          <span
                            className={`text-[11px] font-semibold shrink-0 ${
                              isMissing ? "text-amber-700" : "text-emerald-700"
                            }`}
                          >
                            {isMissing ? "Evidence missing" : "Covered"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="autofill"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="bg-emerald-50/90 border border-emerald-200/70 text-emerald-800 font-medium text-xs sm:text-[13px] rounded-2xl rounded-tl-sm px-3.5 py-2.5">
                    “Draft answers for Vendor Security Questionnaire (18 items).”
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/70 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                      <span className="text-slate-700 font-medium flex items-center gap-1.5 min-w-0 truncate">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        Encryption at rest (AES-256)
                      </span>
                      <span className="text-[11px] text-slate-500 shrink-0">
                        Cited: Sec 4.2
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                      <span className="text-slate-700 font-medium flex items-center gap-1.5 min-w-0 truncate">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        Role-based access review
                      </span>
                      <span className="text-[11px] text-slate-500 shrink-0">
                        Cited: IAM Log
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                      <span className="text-slate-700 font-medium flex items-center gap-1.5 min-w-0 truncate">
                        <Sparkles className="w-4 h-4 text-[#0284c7] shrink-0" />
                        DR drill report
                      </span>
                      <span className="text-[11px] text-amber-700 font-semibold shrink-0">
                        Upload needed
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer Review Note */}
            <div className="mt-3.5 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-semibold bg-amber-50 border border-amber-200/80 text-amber-700 px-2 py-0.5 rounded-full shrink-0">
                  Needs review
                </span>
                <span className="truncate">
                  Suggestions only — a human approves before anything is marked
                  compliant.
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
