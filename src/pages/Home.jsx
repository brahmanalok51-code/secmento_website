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
import AuditWorkflowSection from "../components/AuditWorkflowSection";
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
<AuditWorkflowSection/>

        {/* ================= SECTION 2: AUDIT AUTOMATION ================= */}
        <AuditAutomationSection />

        <AiCopilotSection />
        <MetricsBandSection />

        {/* ================= SECTION 3: ASSURANCE & TELEMETRY (home_2.svg) ================= */}
       <section
  data-scroll-depth
  className="py-10 lg:py-12 bg-white/85 backdrop-blur-[1px]"
  style={{ fontFamily: "'Figtree', sans-serif" }}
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
        alt="Assurance and architecture — defensible by design"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ rotateY: 4, rotateX: 3 }}
        className="w-full max-w-md rounded-3xl shadow-xl border border-sky-100 object-cover bg-white/95 p-3.5"
      />
    </motion.div>

    {/* Right Text */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={fadeInUp}
      className="order-1 lg:order-2 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 p-5 sm:p-6 shadow-sm"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-[11px] font-semibold mb-2.5">
        <ShieldCheck className="w-3.5 h-3.5" /> Assurance &amp; architecture
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
        Defensible by <span className="text-sky-600">design</span>
      </h2>
      <p className="mt-3 text-slate-600 leading-relaxed text-sm sm:text-[15px]">
        From a single-entity readiness check to enterprise-wide reviews, every
        sign-off stays traceable. SecMento surfaces drift early so remediation
        happens before findings escalate.
      </p>

      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-2xl bg-sky-50/85 border border-sky-100 hover:border-sky-200 transition-colors">
          <BarChart3 className="w-5 h-5 text-sky-600 mb-1.5" />
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
            Single sign-on (SSO)
          </h3>
          <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
            Sign in through your existing identity provider.
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-sky-50/85 border border-sky-100 hover:border-sky-200 transition-colors">
          <Zap className="w-5 h-5 text-sky-600 mb-1.5" />
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
            Role-based approvals
          </h3>
          <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
            Maker–checker review chains before anything is finalised.
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-sky-50/85 border border-sky-100 hover:border-sky-200 transition-colors">
          <ShieldCheck className="w-5 h-5 text-sky-600 mb-1.5" />
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
            Immutable audit trail
          </h3>
          <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
            Every change timestamped and traceable for reviewers.
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-sky-50/85 border border-sky-100 hover:border-sky-200 transition-colors">
          <BarChart3 className="w-5 h-5 text-sky-600 mb-1.5" />
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
            Read-only connectors
          </h3>
          <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
            Cloud &amp; identity signals pulled read-only, encrypted in transit.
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
