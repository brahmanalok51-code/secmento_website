import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Maximize2, X, ShieldCheck } from "lucide-react";

const AUDIT_SLIDES = [
  {
    id: 1,
    pill: "ISO 27001",
    caption: "Automated control mapping & gap tracking",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    pill: "SOC 2",
    caption: "Continuous evidence collection for Type II",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    pill: "Risk Audit",
    caption: "Real-time anomaly & variance detection",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    pill: "DPDP Ready",
    caption: "Privacy controls & consent governance",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 5,
    pill: "GRC Vault",
    caption: "Timestamped, auditor-ready evidence packs",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 6,
    pill: "Financial",
    caption: "Streamlined reconciliation & tax readiness",
    image:
      "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function ServicesHero({ displayText = "Zero-Trust Audits" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-change audit image every 3 seconds (pauses while fullscreen is open)
  useEffect(() => {
    if (isFullscreen) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AUDIT_SLIDES.length);
    }, 3000);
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

  const activeSlide = AUDIT_SLIDES[activeIndex];

  return (
    <>
      <section
        className="relative overflow-hidden pt-44 pb-14 lg:pt-52 lg:pb-20"
        style={{
          fontFamily: "'Figtree', sans-serif",
          background:
            "linear-gradient(135deg, #f0f7ff 0%, #ffffff 48%, #e8f3ff 100%)",
        }}
      >
        {/* Subtle Decorative Light-Blue Ring */}
        <div className="pointer-events-none hidden lg:block absolute -top-24 left-[36%] w-72 h-72 rounded-full border border-sky-200/80" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-sky-200/35 blur-[100px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-12 items-center">
          {/* LEFT: Compact Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-left"
          >
            {/* Uppercase Eyebrow */}
            <div className="text-[11px] font-semibold tracking-[0.15em] uppercase text-sky-600 mb-3">
              SecMento Audit &amp; Compliance Lab
            </div>

            {/* Smaller Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-tight text-slate-900 leading-[1.2]">
              Run Enterprise Audits With{" "}
              <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                {displayText}
              </span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
                className="inline-block w-[2.5px] h-[0.82em] bg-sky-500 ml-1 align-middle rounded-full"
              />
            </h1>

            {/* Compact Subtitle */}
            <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 max-w-md leading-[1.68]">
              Modular, high-reliability audit services engineered to automate
              evidence collection, map controls to ISO 27001 &amp; SOC 2, and
              give your compliance team total clarity.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="/contact.html"
                className="px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold shadow-[0_10px_24px_-10px_rgba(2,132,199,0.55)] inline-flex items-center gap-2 transition-colors"
              >
                Get a demo <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#flip-services"
                className="px-5 py-2.5 rounded-full bg-white text-slate-700 text-xs sm:text-sm font-semibold border border-sky-200 hover:border-sky-400 hover:text-sky-700 transition-colors shadow-sm"
              >
                Explore Capabilities
              </motion.a>
            </div>

            {/* Compact Trust Line */}
            <div className="mt-6 flex items-center gap-2.5 text-xs text-slate-500 font-medium">
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-sky-100 text-sky-600 border border-sky-200 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <span>Trusted for ISO 27001, SOC 2 &amp; DPDP readiness</span>
            </div>
          </motion.div>

          {/* RIGHT: Smaller Rounded Audit Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[520px] lg:ml-auto"
          >
            <div
              onClick={() => setIsFullscreen(true)}
              className="group relative w-full h-[270px] sm:h-[320px] lg:h-[340px] rounded-[24px] overflow-hidden border border-sky-100 bg-sky-50 shadow-[0_24px_60px_-26px_rgba(14,116,144,0.28)] cursor-zoom-in"
            >
              {/* Auto-Changing Image */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSlide.id}
                  src={activeSlide.image}
                  alt={activeSlide.pill}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Subtle Bottom Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/5 to-transparent" />

              {/* Top-Right Hover Expand Hint */}
              <div className="absolute top-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-semibold shadow-md">
                <Maximize2 className="w-3 h-3 text-sky-600" />
                Click to view full screen
              </div>

              {/* Active Slide Caption */}
              <div className="absolute bottom-14 left-4 right-4 text-white pointer-events-none">
                <div className="text-[11px] font-medium text-sky-200">
                  0{activeIndex + 1} / 0{AUDIT_SLIDES.length}
                </div>
                <div className="text-xs sm:text-sm font-semibold truncate">
                  {activeSlide.caption}
                </div>
              </div>

              {/* Bottom Floating Pill Strip */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              >
                {AUDIT_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                        isActive
                          ? "bg-sky-600 text-white border-sky-500 shadow-md"
                          : "bg-white/80 text-slate-700 border-white/70 hover:bg-white"
                      }`}
                    >
                      {slide.pill}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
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
