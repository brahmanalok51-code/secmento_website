import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  BarChart3,
  FileCheck2,
  ClipboardCheck,
  Lock,
  TrendingUp,
  Play,
} from "lucide-react";

const SLIDES = [
  {
    id: 1,
    badge: "ISO 27001 & SOC 2 READY",
    title: "Precision Audit for Modern Enterprises",
    highlight: "Precision Audit",
    description:
      "Automate risk assessments, streamline compliance workflows, and deliver board-ready financial assurance with real-time accuracy.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80",
    statValue: "99.9%",
    statLabel: "Compliance Accuracy",
    ctaPrimary: "Start Free Audit",
    ctaSecondary: "Watch Demo",
    icon: ShieldCheck,
    accent: "from-emerald-600 to-teal-600",
    badgeStyle: "bg-emerald-50 border-emerald-200 text-emerald-700",
  },
  {
    id: 2,
    badge: "REAL-TIME RISK INTELLIGENCE",
    title: "Detect Anomalies Before They Become Risks",
    highlight: "Detect Anomalies",
    description:
      "Continuous ledger monitoring and variance analysis help your audit team uncover discrepancies in seconds, not weeks.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80",
    statValue: "10x",
    statLabel: "Faster Reconciliation",
    ctaPrimary: "Explore Analytics",
    ctaSecondary: "View Case Study",
    icon: BarChart3,
    accent: "from-sky-600 to-indigo-600",
    badgeStyle: "bg-sky-50 border-sky-200 text-sky-700",
  },
  {
    id: 3,
    badge: "REGULATORY ASSURANCE",
    title: "Audit-Ready Reports in One Single Click",
    highlight: "Audit-Ready Reports",
    description:
      "Centralize evidence, track internal controls, and generate regulator-approved documentation across all your subsidiaries effortlessly.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80",
    statValue: "500+",
    statLabel: "Global Audits Passed",
    ctaPrimary: "Book Consultation",
    ctaSecondary: "Download Brochure",
    icon: FileCheck2,
    accent: "from-teal-600 to-emerald-600",
    badgeStyle: "bg-teal-50 border-teal-200 text-teal-700",
  },
  {
    id: 4,
    badge: "INTERNAL CONTROLS & GRC",
    title: "Strengthen Governance Across Every Team",
    highlight: "Strengthen Governance",
    description:
      "Map policies directly to control frameworks, assign owners, and maintain complete audit trails with zero manual spreadsheet chaos.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80",
    statValue: "60%",
    statLabel: "Less Manual Effort",
    ctaPrimary: "Explore GRC Suite",
    ctaSecondary: "See Controls Map",
    icon: ClipboardCheck,
    accent: "from-indigo-600 to-blue-600",
    badgeStyle: "bg-indigo-50 border-indigo-200 text-indigo-700",
  },
  {
    id: 5,
    badge: "SECURITY & DATA PRIVACY",
    title: "Zero-Trust Verification for Sensitive Data",
    highlight: "Zero-Trust Verification",
    description:
      "Validate role-based access, encryption standards, and third-party vendor compliance in one unified security audit workspace.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1920&q=80",
    statValue: "24/7",
    statLabel: "Control Monitoring",
    ctaPrimary: "Run Security Check",
    ctaSecondary: "Read Whitepaper",
    icon: Lock,
    accent: "from-emerald-600 to-cyan-600",
    badgeStyle: "bg-cyan-50 border-cyan-200 text-cyan-700",
  },
  {
    id: 6,
    badge: "FINANCIAL & TAX ASSURANCE",
    title: "Turn Financial Reviews into Strategic Growth",
    highlight: "Financial Reviews",
    description:
      "Go beyond ticking boxes with executive-level insights that highlight cost leakages, tax readiness, and operational efficiencies.",
    image:
      "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1920&q=80",
    statValue: "3.2x",
    statLabel: "Faster Audit Close",
    ctaPrimary: "Schedule Review",
    ctaSecondary: "Talk to Experts",
    icon: TrendingUp,
    accent: "from-blue-600 to-teal-600",
    badgeStyle: "bg-blue-50 border-blue-200 text-blue-700",
  },
];

const SLIDE_DURATION = 3000; // 3 seconds per slide

export default function AuditHeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [current]);

  const activeSlide = SLIDES[current];
  const IconComponent = activeSlide.icon;

  return (
    <section className="relative w-full min-h-[92vh] bg-slate-50 text-slate-900 overflow-hidden flex items-center mt-13">
      {/* Background Sliding Images with Soft Light Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.06, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 1.02, x: -30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.title}
            className="w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-slate-50/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-white/60" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Soft Pastel Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-emerald-200/40 rounded-full blur-[120px] z-0" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-sky-200/45 rounded-full blur-[140px] z-0" />

      {/* Main Content Container (added pt-32 md:pt-36 so it clears the fixed header) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 md:pt-36 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Changing Audit Text */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Animated Light Badge */}
              <div
                className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border backdrop-blur-md shadow-sm mb-6 ${activeSlide.badgeStyle}`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <IconComponent className="w-4 h-4" />
                <span className="text-xs font-bold tracking-widest uppercase">
                  {activeSlide.badge}
                </span>
              </div>

              {/* Dynamic Headline (Slightly more compact) */}
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.14] tracking-tight text-slate-900 mb-6">
                <span
                  className={`bg-gradient-to-r ${activeSlide.accent} bg-clip-text text-transparent`}
                >
                  {activeSlide.highlight}
                </span>{" "}
                <br className="hidden sm:block" />
                {activeSlide.title.replace(activeSlide.highlight, "").trim()}
              </h1>

              {/* Dynamic Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8">
                {activeSlide.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/services.html"
                  className={`group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r ${activeSlide.accent} text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/35 hover:scale-[1.02] transition-all cursor-pointer`}
                >
                  {activeSlide.ctaPrimary}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="/contact.html"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/80 border border-slate-200 backdrop-blur-md text-slate-800 font-semibold text-sm sm:text-base shadow-sm hover:bg-white hover:border-slate-300 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                  {activeSlide.ctaSecondary}
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Sliding Image Card Preview + Floating Light Glass Stat */}
        <div className="lg:col-span-5 relative hidden md:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, x: 50, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Framed Sliding Image */}
              <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-2xl shadow-slate-900/15 aspect-[4/3] bg-white">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white text-slate-800 shadow-sm">
                    0{activeSlide.id} / 0{SLIDES.length} — Live Assurance
                  </span>
                </div>
              </div>

              {/* Floating Light Glass Stat Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="absolute -bottom-6 -left-6 px-5 py-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl shadow-slate-900/10"
              >
                <div
                  className={`text-3xl font-extrabold bg-gradient-to-r ${activeSlide.accent} bg-clip-text text-transparent`}
                >
                  {activeSlide.statValue}
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">
                  {activeSlide.statLabel}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls: 6 Slide Progress Bars + Prev/Next Arrows */}
      <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        {/* Progress Dots / Bars */}
        <div className="flex items-center gap-2.5 flex-1 max-w-md">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="relative h-2 flex-1 rounded-full bg-slate-300/80 overflow-hidden cursor-pointer"
            >
              {index === current && (
                <motion.div
                  key={`progress-${current}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: SLIDE_DURATION / 1000,
                    ease: "linear",
                  }}
                  className={`h-full bg-gradient-to-r ${activeSlide.accent}`}
                />
              )}
              {index < current && (
                <div className="h-full w-full bg-slate-500/70" />
              )}
            </button>
          ))}
        </div>

        {/* Prev / Next Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
