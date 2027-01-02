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
  CheckCircle2,
} from "lucide-react";
import img1 from "../../assets/home-audit-1.jpeg";
import img2 from "../../assets/home-audit-2.jpeg";
import img3 from "../../assets/home-audit-3.jpeg";
import img4 from "../../assets/gome-risk.jpeg";

const SLIDES = [
  {
    id: 1,
    badge: "AUDIT-READY REPORTING",
    title: "Audit-Ready Reports in One Single Click",
    highlight: "Audit-Ready Reports",
    description:
      "Transform your audit and compliance reporting with intelligent automation. Consolidate audit evidence, monitor control effectiveness, identify compliance gaps, and generate structured audit reports instantly. Gain centralized visibility across subsidiaries and business units, simplify regulatory reporting, eliminate manual documentation, and stay audit-ready for internal and external audits anytime, anywhere with SecMento.",
    highlights: [
      "Consolidate audit evidence & monitor control effectiveness",
      "Centralized visibility across subsidiaries and business units",
      "Generate structured audit reports instantly with SecMento",
    ],
    image: img1,
    statValue: "1 Click",
    statLabel: "Audit-Ready Reports",
    ctaPrimary: "Explore Reporting",
    ctaSecondary: "Watch Demo",
    icon: FileCheck2,
    accent: "from-emerald-600 to-teal-600",
    badgeStyle: "bg-emerald-50 border-emerald-200 text-emerald-700",
  },
  {
    id: 2,
    badge: "ENTERPRISE GOVERNANCE",
    title: "Strengthen Governance Across Every Team",
    highlight: "Strengthen Governance",
    description:
      "Bring policies, controls, and accountability together on a single platform. Map organisational policies to compliance frameworks, assign control owners, track implementation, and monitor governance activities in real time. SecMento replaces fragmented spreadsheets with structured workflows, centralized oversight, and traceable audit records to drive consistent governance and compliance across your enterprise.",
    highlights: [
      "Map organisational policies to compliance frameworks",
      "Assign control owners & track implementation in real time",
      "Structured workflows with traceable audit records",
    ],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80",
    statValue: "100%",
    statLabel: "Policy Accountability",
    ctaPrimary: "View Governance",
    ctaSecondary: "See Workflow",
    icon: ClipboardCheck,
    accent: "from-sky-600 to-indigo-600",
    badgeStyle: "bg-sky-50 border-sky-200 text-sky-700",
  },
  {
    id: 3,
    badge: "PROACTIVE RISK PREVENTION",
    title: "Detect Anomalies Before They Become Risks",
    highlight: "Detect Anomalies",
    description:
      "Turn continuous monitoring into proactive risk prevention. Identify compliance gaps, control deviations, and emerging risks early. Empower your GRC teams with timely risk insights, automated alerts, and actionable intelligence to strengthen internal controls, mitigate potential penalties, and maintain continuous audit readiness across your organisation from SecMento GRC application.",
    highlights: [
      "Identify compliance gaps and control deviations early",
      "Timely risk insights with automated deviation alerts",
      "Strengthen internal controls & prevent regulatory violations",
    ],
    image: img4,
    statValue: "24/7",
    statLabel: "Risk Monitoring",
    ctaPrimary: "Book Walkthrough",
    ctaSecondary: "View Scope",
    icon: TrendingUp,
    accent: "from-teal-600 to-emerald-600",
    badgeStyle: "bg-teal-50 border-teal-200 text-teal-700",
  },
  {
    id: 4,
    badge: "GOVERNANCE. RISK. COMPLIANCE. CONTROL.",
    title: "Unified GRC for Modern Enterprises",
    highlight: "Unified GRC",
    description:
      "Transform the way your organization manages governance, risk, and compliance with a unified, intelligent GRC platform. Centralize policies, streamline risk assessments, automate compliance workflows, and strengthen internal controls through a single integrated solution. Enhance your teams with actionable insights, structured accountability, and continuous audit readiness while reducing manual effort and improving operational efficiency.",
    highlights: [
      "Centralize policies & streamline risk assessments",
      "Automate compliance workflows in one integrated solution",
      "Reduce manual effort & improve operational efficiency",
    ],
    image: img3,
    statValue: "Unified",
    statLabel: "GRC Platform",
    ctaPrimary: "Explore Platform",
    ctaSecondary: "Controls Guide",
    icon: BarChart3,
    accent: "from-indigo-600 to-blue-600",
    badgeStyle: "bg-indigo-50 border-indigo-200 text-indigo-700",
  },
  {
    id: 5,
    badge: "INTERNAL CONTROLS MANAGEMENT",
    title: "Define, Map & Monitor Internal Controls",
    highlight: "Internal Controls",
    description:
      "Define, map, and monitor internal controls across business processes and compliance frameworks. Track control owners, testing schedules, effectiveness, and exceptions while maintaining evidence and remediation records. Improve accountability, reduce control gaps, and strengthen operational assurance. In SecMento you can assign a control task to relevant team and manage them as per compliance.",
    highlights: [
      "Track control owners, testing schedules & effectiveness",
      "Maintain evidence, exceptions & remediation records",
      "Assign control tasks directly to relevant teams",
    ],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80",
    statValue: "Control",
    statLabel: "Operational Assurance",
    ctaPrimary: "Check Controls",
    ctaSecondary: "Security Notes",
    icon: Lock,
    accent: "from-emerald-600 to-cyan-600",
    badgeStyle: "bg-cyan-50 border-cyan-200 text-cyan-700",
  },
  {
    id: 6,
    badge: "CYBERSECURITY & INFORMATION SECURITY",
    title: "Turn Security Into Strategic Growth",
    highlight: "Strategic Growth",
    description:
      "Integrate cybersecurity risk management with governance and compliance processes. Monitor security controls, manage information security risks, track vulnerabilities and corrective actions, and align security practices with relevant frameworks and regulatory requirements to strengthen enterprise security posture.",
    highlights: [
      "Integrate cybersecurity risk with governance & compliance",
      "Track vulnerabilities and corrective actions end to end",
      "Align security practices with regulatory frameworks",
    ],
    image: img2,
    statValue: "InfoSec",
    statLabel: "Enterprise Posture",
    ctaPrimary: "Schedule Demo",
    ctaSecondary: "Talk to Us",
    icon: ShieldCheck,
    accent: "from-blue-600 to-teal-600",
    badgeStyle: "bg-blue-50 border-blue-200 text-blue-700",
  },
];

export default function AuditHeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    SLIDES.forEach((slide) => {
      const loader = new Image();
      loader.decoding = "sync";
      loader.src = slide.image;
      if (typeof loader.decode === "function") {
        loader.decode().catch(() => {});
      }
    });
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  const activeSlide = SLIDES[current];

  return (
    <section
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="relative w-full h-[calc(100vh-4.5rem)] min-h-[560px] max-h-[820px] bg-slate-50 text-slate-900 overflow-hidden flex items-center mt-25"
    >
      {/* Background Sliding Images with Soft Light Overlay (Pre-mounted for instant swap) */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.03,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ pointerEvents: "none" }}
              className={`absolute inset-0 ${isActive ? "z-10" : "z-0"}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                loading="eager"
                decoding="sync"
                fetchPriority={index === 0 ? "high" : "auto"}
                className="w-full h-full object-cover object-center opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-slate-50/55" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-white/60" />
            </motion.div>
          );
        })}
      </div>

      {/* Subtle Soft Pastel Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-emerald-200/40 rounded-full blur-[120px] z-0" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-sky-200/45 rounded-full blur-[140px] z-0" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-16 md:pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Changing Audit Text */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Dynamic Headline */}
              <h1 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[31px] font-extrabold leading-tight tracking-tight text-slate-900 mb-3 lg:whitespace-nowrap">
                <span
                  className={`bg-gradient-to-r ${activeSlide.accent} bg-clip-text text-transparent`}
                >
                  {activeSlide.highlight}
                </span>{" "}
                {activeSlide.title.replace(activeSlide.highlight, "").trim()}
              </h1>

              {/* Dynamic Subtitle */}
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed mb-3.5">
                {activeSlide.description}
              </p>

              {/* Expanded Pillar Points */}
              <ul className="space-y-1.5 max-w-xl mb-5">
                {activeSlide.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/platform.html"
                  className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${activeSlide.accent} text-white font-semibold text-xs sm:text-sm shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/35 hover:scale-[1.02] transition-all cursor-pointer`}
                >
                  {activeSlide.ctaPrimary}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="/contact.html"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/80 border border-slate-200 backdrop-blur-md text-slate-800 font-semibold text-xs sm:text-sm shadow-sm hover:bg-white hover:border-slate-300 transition-all cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                  {activeSlide.ctaSecondary}
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Sliding Image Card Preview + Floating Light Glass Stat */}
        <div className="lg:col-span-5 relative hidden md:block">
          <div className="relative">
            {/* Framed Sliding Image (Pre-mounted for instant swap) */}
            <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-xl shadow-slate-900/15 aspect-[16/11] max-h-[320px] w-full bg-white">
              {SLIDES.map((slide, index) => {
                const isActive = index === current;
                return (
                  <motion.div
                    key={slide.id}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.03,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{ pointerEvents: isActive ? "auto" : "none" }}
                    className={`absolute inset-0 ${isActive ? "z-10" : "z-0"}`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      loading="eager"
                      decoding="sync"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white text-slate-800 shadow-sm">
                        0{slide.id} / 0{SLIDES.length} — Live Assurance
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Floating Light Glass Stat Badge */}
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute -bottom-4 -left-4 z-20 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 shadow-lg shadow-slate-900/10"
            >
              <div
                className={`text-2xl font-extrabold bg-gradient-to-r ${activeSlide.accent} bg-clip-text text-transparent`}
              >
                {activeSlide.statValue}
              </div>
              <div className="text-[11px] text-slate-600 font-semibold mt-0.5">
                {activeSlide.statLabel}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Controls: 6 Slide Selector Bars + Prev/Next Arrows (Manual Only) */}
      <div className="absolute bottom-4 left-0 right-0 z-20 max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-1 max-w-md">
          {SLIDES.map((slide, index) => {
            const isActive = index === current;
            const isPassed = index < current;

            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                className="relative h-2 flex-1 rounded-full bg-slate-300/80 overflow-hidden cursor-pointer transition-colors hover:bg-slate-400/80"
              >
                {isActive && (
                  <div
                    className={`h-full w-full bg-gradient-to-r ${activeSlide.accent}`}
                  />
                )}
                {isPassed && (
                  <div className="h-full w-full bg-slate-500/70" />
                )}
              </button>
            );
          })}
        </div>

        {/* Prev / Next Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
