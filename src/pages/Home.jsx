import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  BarChart3,
  Cpu,
  FileCheck2,
  ClipboardCheck,
  AlertTriangle,
  FolderCheck,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageLoader from "../components/PageLoader";
import SecMento3DBackground from "../components/SecMento3DBackground";

import home2Img from "../assets/home_2.svg";
import HeroSection from "../components/home/HeroSection";
import FrameworksSection from "../components/home/FrameworksSection";
import AiCopilotSection from "../components/home/AiCopilotSection";
import MetricsBandSection from "../components/home/MetricsBandSection";
import CtaBannerSection from "../components/home/CtaBannerSection";
import AuditAutomationSection from "../components/home/AuditAutomationSection";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const auditPillars = [
  {
    id: "evidence",
    label: "Evidence Vault",
    badge: "Versioned & Linked",
    summary: "Every screenshot, log export, and attestation stays bound to its control and audit window.",
    cards: [
      {
        icon: <FolderCheck className="w-5 h-5 text-[#0284c7]" />,
        title: "Immutable Artifact Hashing",
        meta: "SHA-256 Trail",
        detail: "Detect silent edits before external reviewers request re-uploads.",
      },
      {
        icon: <Lock className="w-5 h-5 text-[#0284c7]" />,
        title: "Tenant-Scoped Access",
        meta: "RBAC Ready",
        detail: "Expose only scoped evidence packs to auditors without sharing internal workspaces.",
      },
      {
        icon: <FileCheck2 className="w-5 h-5 text-[#0284c7]" />,
        title: "Expiry & Refresh Alerts",
        meta: "30-Day Window",
        detail: "Flag stale policies and expired access reviews ahead of fieldwork.",
      },
    ],
  },
  {
    id: "testing",
    label: "Control Testing",
    badge: "Continuous Sampling",
    summary: "Combine automated cloud checks with reviewer sign-offs so drift never hides until year-end.",
    cards: [
      {
        icon: <ClipboardCheck className="w-5 h-5 text-[#0284c7]" />,
        title: "Scheduled Test Runs",
        meta: "Daily / Weekly",
        detail: "Re-verify identity, encryption, and logging controls with zero spreadsheet lag.",
      },
      {
        icon: <BarChart3 className="w-5 h-5 text-[#0284c7]" />,
        title: "Cross-Framework Mapping",
        meta: "ISO · SOC 2 · DPDP",
        detail: "Reuse one verified control test across overlapping assurance mandates.",
      },
      {
        icon: <ShieldCheck className="w-5 h-5 text-[#0284c7]" />,
        title: "No-Evidence Guardrail",
        meta: "Strict Pass Rule",
        detail: "Missing artifacts cannot auto-pass a control during readiness scoring.",
      },
    ],
  },
  {
    id: "capa",
    label: "CAPA Closure",
    badge: "Human-in-the-Loop",
    summary: "Route observations into owners, track root-cause notes, and verify remediation before closing.",
    cards: [
      {
        icon: <AlertTriangle className="w-5 h-5 text-[#0284c7]" />,
        title: "Finding Triage & Severity",
        meta: "Impact × Likelihood",
        detail: "Prioritize high-risk audit observations with clear SLA countdowns.",
      },
      {
        icon: <Zap className="w-5 h-5 text-[#0284c7]" />,
        title: "Remediation Playbooks",
        meta: "Owner Assigned",
        detail: "Link corrective tasks directly to engineering tickets and vendor owners.",
      },
      {
        icon: <CheckCircle2 className="w-5 h-5 text-[#0284c7]" />,
        title: "Independent Sign-Off",
        meta: "Dual Approval",
        detail: "Require reviewer verification before any CAPA item moves to closed.",
      },
    ],
  },
];

export default function Home() {
  const [activePillar, setActivePillar] = useState("evidence");
  const currentPillar =
    auditPillars.find((item) => item.id === activePillar) || auditPillars[0];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="relative isolate min-h-screen flex flex-col bg-white text-slate-900 antialiased overflow-x-hidden"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <PageLoader />

      {/* Top Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 via-[#0284c7] to-cyan-500 origin-left z-[60] pointer-events-none"
      />

      {/* Shared 3D Audit Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-85">
        <SecMento3DBackground />
      </div>

      {/* Floating Header */}
      <div className="relative z-50">
        <Header activePage="home" />
      </div>

      <main className="relative z-10 flex-grow -mt-[84px]">
        <HeroSection />
        <FrameworksSection />

        {/* ================= INTERACTIVE AUDIT WORKFLOW SWITCHER ================= */}
        <section
          data-scroll-depth
          className="py-10 lg:py-12 bg-gradient-to-b from-white/75 via-sky-50/70 to-white/80 backdrop-blur-[1px]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-sky-200/80 text-[#0369a1] text-xs font-bold shadow-sm mb-2.5">
                  <ClipboardCheck className="w-4 h-4 text-[#0284c7]" />
                  Interactive Audit Deck
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  Switch stages, inspect{" "}
                  <span className="text-[#0284c7]">live assurance</span>
                </h2>
                <p className="mt-1.5 text-slate-600 max-w-2xl text-sm sm:text-base">
                  {currentPillar.summary}
                </p>
              </div>

              {/* Interactive Stage Buttons */}
              <div className="flex flex-wrap gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-sky-100 shadow-sm w-fit">
                {auditPillars.map((pillar) => {
                  const isSelected = pillar.id === activePillar;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "text-white"
                          : "text-slate-700 hover:text-[#0369a1]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="auditPillarActiveTab"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#0284c7] shadow-sm -z-10"
                        />
                      )}
                      {pillar.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPillar.id}
                initial={{ opacity: 0, y: 16, rotateX: 6 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -12, rotateX: -6 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                style={{ perspective: "1200px" }}
                className="grid md:grid-cols-3 gap-5"
              >
                {currentPillar.cards.map((card, idx) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    whileHover={{ y: -6 }}
                    className="rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 p-5 shadow-[0_18px_42px_-24px_rgba(15,23,42,0.22)] hover:border-sky-300 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 grid place-items-center">
                        {card.icon}
                      </div>
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                        {card.meta}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {card.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ================= SECTION 2: AUDIT AUTOMATION ================= */}
        <AuditAutomationSection />

        <AiCopilotSection />
        <MetricsBandSection />

        {/* ================= SECTION 3: ASSURANCE & TELEMETRY (home_2.svg) ================= */}
        <section
          data-scroll-depth
          className="py-10 lg:py-12 bg-white/85 backdrop-blur-[1px]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Image: home_2.svg */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              style={{ perspective: "1200px" }}
              className="relative flex justify-center order-2 lg:order-1"
            >
              <motion.img
                src={home2Img}
                alt="Audit telemetry and enterprise governance"
                animate={{ y: [0, 12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ rotateY: 4, rotateX: 3 }}
                className="w-full max-w-lg rounded-3xl shadow-xl border border-sky-100 object-cover bg-white/95 p-4"
              />
            </motion.div>

            {/* Right Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
              className="order-1 lg:order-2 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 p-6 sm:p-8 shadow-sm"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold mb-3">
                <ShieldCheck className="w-4 h-4" /> Assurance &amp; Telemetry
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                Built for fieldwork, backed by{" "}
                <span className="text-sky-600">defensible logs</span>
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-base sm:text-lg">
                Protect every audit trail with tenant isolation, role-based
                approvals, and immutable activity histories. SecMento surfaces
                drift early so remediation happens before findings escalate.
              </p>
              <p className="mt-2.5 text-slate-600 leading-relaxed text-sm sm:text-base">
                From single-entity readiness checks to multi-tenant enterprise
                reviews, every sign-off stays traceable.
              </p>

              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-sky-50/85 border border-sky-100 hover:border-sky-200 transition-colors">
                  <BarChart3 className="w-6 h-6 text-sky-600 mb-2" />
                  <h3 className="font-bold text-slate-900 text-sm">Live Drift Signals</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Instant visibility into control exceptions and overdue evidence.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-sky-50/85 border border-sky-100 hover:border-sky-200 transition-colors">
                  <Zap className="w-6 h-6 text-sky-600 mb-2" />
                  <h3 className="font-bold text-slate-900 text-sm">Faster Sign-Offs</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Structured review queues that cut pre-audit prep cycles.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <CtaBannerSection />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
