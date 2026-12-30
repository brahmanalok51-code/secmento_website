import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ClipboardList,
  FolderKanban,
  Scale,
  Handshake,
  ShieldAlert,
  LockKeyhole,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const SECURITY_CARDS = [
  {
    id: 1,
    badge: "📋 Continuous Controls",
    title: "Continuous Controls Monitoring",
    detail:
      "Re-test controls on a schedule with automated and manual checks. Live pass/fail status and drift alerts keep you inspection-ready, and missing evidence never counts as a pass.",
    tag: "Inspection-Ready",
    icon: ClipboardList,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    badge: "🗂️ Audits & Findings",
    title: "Audits & Gap Findings",
    detail:
      "Plan internal and external audits, sample versioned evidence, and record findings. Every gap becomes a tracked action with an owner and due date, followed to verified closure.",
    tag: "Verified Closure",
    icon: FolderKanban,
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    badge: "⚖️ Risk & BIA",
    title: "Risk Register & BIA",
    detail:
      "Maintain a scored risk register with treatments and owners, and run Business Impact Analysis to rank processes by criticality and recovery priority.",
    tag: "Prioritised Recovery",
    icon: Scale,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    badge: "🤝 Vendor Risk",
    title: "Third-Party Risk (TPRM)",
    detail:
      "Onboard, assess and score vendors, then monitor them continuously. Inherent vs residual risk is tracked to closure with questionnaires and reassessments.",
    tag: "Continuous Scoring",
    icon: Handshake,
    image:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    badge: "🛡️ Cloud & AppSec",
    title: "Vulnerability & Cloud Security",
    detail:
      "Scan assets and web apps and pull cloud posture (CSPM) from AWS, Azure and GCP. Findings are prioritised and driven to remediation on an SLA.",
    tag: "SLA Remediated",
    icon: ShieldAlert,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    badge: "🔐 Privacy GRC",
    title: "Privacy by Design",
    detail:
      "Run GDPR & India DPDP programs end to end: data-subject requests, records of processing, DPIA, transfers, consent and breach handling.",
    tag: "GDPR & DPDP",
    icon: LockKeyhole,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function AuditWorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = SECURITY_CARDS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      data-scroll-depth
      className="relative py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-white via-sky-50/60 to-white"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      {/* Subtle Ambient Light Glows */}
      <div className="pointer-events-none absolute top-12 left-[6%] w-80 h-80 rounded-full bg-sky-200/35 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-10 right-[6%] w-80 h-80 rounded-full bg-cyan-200/30 blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200/80 text-sky-700 text-xs font-semibold shadow-sm mb-3">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            The platform
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
            Everything a GRC team needs,{" "}
            <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
              in one place
            </span>
          </h2>
          <p className="mt-2.5 text-slate-600 text-sm sm:text-[15.5px] leading-relaxed">
            Connected modules that share one control library, one evidence vault
            and one audit trail. Here&apos;s the overview — the Platform page
            covers each in depth.
          </p>
        </motion.div>

        {/* 3D Perspective Carousel Stage */}
        <div className="relative flex items-center justify-center">
          {/* PREV BUTTON */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous platform module card"
            className="absolute left-0 sm:left-2 lg:-left-2 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-sky-600 text-slate-700 hover:text-white border border-slate-200 hover:border-sky-600 shadow-lg flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Persistent 3D Track */}
          <div
            className="relative w-full max-w-[1140px] h-[390px] sm:h-[420px] flex items-center justify-center overflow-visible"
            style={{ perspective: "1300px" }}
          >
            {SECURITY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const offset = getOffset(idx);
              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isVisible = isCenter || isLeft || isRight;

              return (
                <motion.div
                  key={card.id}
                  onClick={() => {
                    if (isLeft) handlePrev();
                    if (isRight) handleNext();
                  }}
                  initial={false}
                  animate={{
                    x: isCenter
                      ? "0%"
                      : isLeft
                        ? "-84%"
                        : isRight
                          ? "84%"
                          : offset < -1
                            ? "-145%"
                            : "145%",
                    scale: isCenter ? 1 : isVisible ? 0.86 : 0.72,
                    rotateY: isCenter
                      ? 0
                      : isLeft
                        ? 22
                        : isRight
                          ? -22
                          : offset < 0
                            ? 32
                            : -32,
                    opacity: isCenter ? 1 : isVisible ? 0.85 : 0,
                    zIndex: isCenter ? 30 : isVisible ? 20 : 10,
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className={`absolute w-[82%] sm:w-[430px] lg:w-[460px] h-[360px] sm:h-[400px] rounded-[26px] overflow-hidden border transition-shadow ${
                    isCenter
                      ? "border-sky-300 shadow-[0_30px_70px_-24px_rgba(2,132,199,0.38)]"
                      : "border-slate-200/80 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.28)] cursor-pointer hover:opacity-100"
                  }`}
                >
                  {/* Crisp Background Image */}
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover select-none"
                  />

                  {/* Rich Bottom Scrim Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isCenter
                        ? "bg-gradient-to-t from-slate-950/92 via-slate-900/52 to-slate-900/10"
                        : "bg-gradient-to-t from-slate-950/88 via-slate-900/45 to-slate-900/20"
                    }`}
                  />

                  {/* Card Content */}
                  <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between text-white">
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-md border transition-colors duration-300 ${
                          isCenter
                            ? "bg-sky-500/90 border-sky-300/60 text-white"
                            : "bg-white/20 border-white/30 text-white"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-semibold tracking-wide text-sky-100">
                        {card.badge}
                      </span>
                    </div>

                    {/* Bottom Text Content */}
                    <div className="space-y-2">
                      <h3
                        className={`font-semibold tracking-tight text-white transition-all duration-300 ${
                          isCenter
                            ? "text-xl sm:text-2xl"
                            : "text-lg truncate"
                        }`}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={`text-slate-200 leading-relaxed transition-all duration-300 ${
                          isCenter ? "text-sm" : "text-xs line-clamp-2"
                        }`}
                      >
                        {card.detail}
                      </p>

                      {isCenter && (
                        <div className="pt-2 flex items-center justify-between text-xs font-medium text-sky-200">
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            {card.tag}
                          </span>
                          <span className="text-slate-300">
                            0{idx + 1} / 0{total}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next platform module card"
            className="absolute right-0 sm:right-2 lg:-right-2 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-sky-600 text-slate-700 hover:text-white border border-slate-200 hover:border-sky-600 shadow-lg flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom 6 Dot Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {SECURITY_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${card.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-7 bg-sky-600"
                    : "w-2 bg-slate-300 hover:bg-sky-300"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
