import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Maximize2,
  X,
  ShieldCheck,
  Lock,
  CheckCircle2,
} from "lucide-react";

const SECURITY_SLIDES = [
  {
    id: 1,
    pill: "AppSec · SAST",
    eyebrow: "Shift-Left Application Security",
    headline: "Catch Code Risks Before Production",
    subtitle:
      "Automate SAST, secret scanning, and dependency checks inside every pull request so vulnerabilities never reach your users or delay releases.",
    highlights: ["PR Security Gates", "Zero Hardcoded Secrets"],
    caption: "Automated pull-request & pipeline security gates",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    pill: "ISO 27001",
    eyebrow: "Continuous Compliance",
    headline: "Map Controls to ISO\u00A027001 & SOC\u00A02",
    subtitle:
      "Connect your cloud and repo signals to live compliance controls with automated evidence collection, real-time scoring, and zero spreadsheet chaos.",
    highlights: ["Auto Evidence Sync", "Cross-Framework Mapping"],
    caption: "Real-time control health & audit evidence mapping",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    pill: "DAST & API",
    eyebrow: "Runtime & API Protection",
    headline: "Harden APIs & Cloud Workloads",
    subtitle:
      "Continuously scan running APIs, containers, and cloud configurations to spot drift, exposed endpoints, and misconfigurations in real time.",
    highlights: ["Live API Discovery", "Container Posture Checks"],
    caption: "Continuous API discovery & posture monitoring",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    pill: "Zero-Trust IAM",
    eyebrow: "Identity & Access Governance",
    headline: "Enforce Least-Privilege Access",
    subtitle:
      "Run automated access reviews, MFA enforcement checks, and joiner-mover-leaver audits across Google Workspace, Azure, and AWS seamlessly.",
    highlights: ["MFA Coverage Checks", "Quarterly Access Reviews"],
    caption: "Automated access reviews & identity hygiene",
    image:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 5,
    pill: "SOC 2 Type II",
    eyebrow: "Audit-Ready Assurance",
    headline: "Close Enterprise Audits Faster",
    subtitle:
      "Store pentest reports, scan logs, and reviewer sign-offs in a timestamped vault ready for internal teams and external auditors anytime.",
    highlights: ["Immutable Vault Logs", "One-Click Export Packs"],
    caption: "Immutable audit trails & one-click export packs",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 6,
    pill: "DPDP & GDPR",
    eyebrow: "Privacy & Risk Governance",
    headline: "Stay Ahead of Global Privacy Laws",
    subtitle:
      "Track data flows, vendor security risks, and consent controls from one unified workspace built for GDPR and India\u00A0DPDP readiness.",
    highlights: ["Vendor Risk Tracking", "Consent & Data Maps"],
    caption: "Unified risk register & privacy governance",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  },
];

// 2 seconds per slide
const SLIDE_INTERVAL = 2000;

export default function ServicesHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-advance every 2 seconds (pauses while fullscreen modal is open)
  useEffect(() => {
    if (isFullscreen) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SECURITY_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isFullscreen]);

  // Close fullscreen on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const total = SECURITY_SLIDES.length;
  const activeSlide = SECURITY_SLIDES[activeIndex];

  const getRelativePos = (idx) => {
    let diff = idx - activeIndex;
    if (diff < -1) diff += total;
    if (diff > total - 2) diff -= total;
    return diff;
  };

  return (
    <>
      <section
        className="relative overflow-hidden pt-40 pb-16 lg:pt-48 lg:pb-24 mt-5"
        style={{
          fontFamily: "'Figtree', sans-serif",
          background:
            "linear-gradient(135deg, #eef6ff 0%, #ffffff 48%, #e6f2ff 100%)",
        }}
      >
        {/* Subtle Dot Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Ambient Orbs */}
        <div className="pointer-events-none hidden lg:block absolute -top-24 left-[36%] w-72 h-72 rounded-full border border-sky-200/80" />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-sky-200/40 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -18, 0], y: [0, 16, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-20 right-[4%] w-72 h-72 rounded-full bg-cyan-200/35 blur-[95px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
          {/* LEFT: Glassmorphic Card with Consistent Spacing & Left-Slide Text */}
          <div className="relative rounded-[28px] p-6 sm:p-8 bg-white/60 backdrop-blur-2xl border border-white/90 shadow-[0_24px_60px_-28px_rgba(14,116,144,0.22)] overflow-hidden">
            {/* Soft Inner Glass Highlight */}
            <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-200/35 blur-3xl" />

            <div className="relative z-10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${activeSlide.id}`}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between min-h-[215px] sm:min-h-[225px]"
                >
                  <div>
                    {/* Eyebrow Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-sky-200/80 text-[11px] font-semibold tracking-[0.12em] uppercase text-sky-700 shadow-sm mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {activeSlide.eyebrow}
                    </div>

                    {/* Consistent, Balanced Headline (Zero Awkward Wrapping) */}
                    <h1 className="text-[24px] sm:text-[30px] lg:text-[34px] font-semibold tracking-tight text-slate-900 leading-[1.22] text-balance">
                      <span className="bg-gradient-to-r from-slate-900 via-sky-800 to-cyan-600 bg-clip-text text-transparent">
                        {activeSlide.headline}
                      </span>
                    </h1>

                    {/* Expanded Subtitle */}
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-[1.65] max-w-xl">
                      {activeSlide.subtitle}
                    </p>
                  </div>

                  {/* Slide-Specific Highlight Pills */}
                  <div className="flex flex-wrap items-center gap-2">
                    {activeSlide.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-sky-100 text-slate-700 text-[11.5px] font-medium shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Static Buttons Row */}
            <div className="relative z-10 pt-5 border-t border-sky-100/80 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="/contact.html"
                className="group px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white text-xs sm:text-sm font-semibold shadow-[0_10px_24px_-10px_rgba(2,132,199,0.55)] inline-flex items-center gap-2 transition-all"
              >
                <span>Get a demo</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#flip-services"
                className="px-5 py-2.5 rounded-full bg-white/90 text-slate-700 text-xs sm:text-sm font-semibold border border-sky-200 hover:border-sky-400 hover:text-sky-700 transition-colors shadow-sm"
              >
                Explore Capabilities
              </motion.a>
            </div>

            {/* Compact Trust Line */}
            <div className="relative z-10 mt-4 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-sky-100 text-sky-600 border border-sky-200 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <span>Continuous AppSec for ISO 27001, SOC 2 &amp; DPDP</span>
            </div>
          </div>

          {/* RIGHT: Zero-Blink Vertical Scroll Stack */}
          <div className="relative w-full max-w-[500px] lg:ml-auto">
            {/* Floating Mini Glass Badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2 absolute -top-3.5 -left-3.5 z-30 px-3 py-1.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white shadow-[0_14px_30px_-14px_rgba(14,116,144,0.3)]"
            >
              <Lock className="w-3.5 h-3.5 text-sky-600" />
              <span className="text-[11px] font-semibold text-slate-800">
                {activeSlide.pill}
              </span>
            </motion.div>

            {/* Main Image Frame */}
            <div
              onClick={() => setIsFullscreen(true)}
              className="group relative w-full h-[290px] sm:h-[340px] lg:h-[360px] rounded-[24px] overflow-hidden border-2 border-white bg-slate-900 shadow-[0_26px_65px_-26px_rgba(14,116,144,0.32)] cursor-zoom-in"
            >
              {SECURITY_SLIDES.map((slide, idx) => {
                const pos = getRelativePos(idx);
                const isCurrent = pos === 0;
                const isExitingUp = pos === -1;
                const isNextPeek = pos === 1;

                return (
                  <motion.div
                    key={slide.id}
                    initial={false}
                    animate={{
                      y: isCurrent
                        ? "0%"
                        : isExitingUp
                          ? "-100%"
                          : isNextPeek
                            ? "92%"
                            : "110%",
                      scale: isCurrent ? 1 : isNextPeek ? 0.86 : 0.94,
                      opacity: isCurrent ? 1 : isNextPeek ? 0.6 : 0,
                      zIndex: isCurrent
                        ? 10
                        : isNextPeek
                          ? 12
                          : isExitingUp
                            ? 8
                            : 1,
                      borderRadius: isCurrent ? "0px" : "20px",
                    }}
                    transition={{
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 overflow-hidden will-change-transform"
                  >
                    <img
                      src={slide.image}
                      alt={slide.pill}
                      className="w-full h-full object-cover select-none"
                    />
                  </motion.div>
                );
              })}

              {/* Top Auto-Progress Bar (2s) */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-white/25 z-20">
                <motion.div
                  key={`bar-${activeIndex}-${isFullscreen}`}
                  initial={{ width: "0%" }}
                  animate={{ width: isFullscreen ? "50%" : "100%" }}
                  transition={{
                    duration: SLIDE_INTERVAL / 1000,
                    ease: "linear",
                  }}
                  className="h-full bg-gradient-to-r from-sky-400 to-emerald-400"
                />
              </div>

              {/* Clean Bottom Gradient */}
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-slate-950/75 via-slate-900/10 to-transparent" />

              {/* Hover Expand Hint */}
              <div className="absolute top-3.5 right-3.5 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-semibold shadow-md">
                <Maximize2 className="w-3 h-3 text-sky-600" />
                View full screen
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 z-20 text-white pointer-events-none">
                <div className="text-[11px] font-medium text-sky-200">
                  0{activeIndex + 1} / 0{total} · {activeSlide.pill}
                </div>
                <div className="text-xs sm:text-sm font-semibold truncate">
                  {activeSlide.caption}
                </div>
              </div>
            </div>

            {/* Clean Dot Indicators */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {SECURITY_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${slide.pill}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-7 bg-sky-600"
                        : "w-1.5 bg-slate-300 hover:bg-sky-400"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FULLSCREEN IMAGE MODAL */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsFullscreen(false)}
            style={{ fontFamily: "'Figtree', sans-serif" }}
            className="fixed inset-0 z-[9999] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen image"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full max-h-[88vh] rounded-3xl overflow-hidden shadow-2xl border border-white/15"
            >
              <img
                src={activeSlide.image}
                alt={activeSlide.pill}
                className="w-full max-h-[88vh] object-contain bg-slate-900"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-slate-950/90 to-transparent text-white flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                    {activeSlide.pill}
                  </span>
                  <p className="text-sm sm:text-base font-medium mt-0.5">
                    {activeSlide.caption}
                  </p>
                </div>
                <span className="text-xs text-slate-300">
                  Press ESC or click outside to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
