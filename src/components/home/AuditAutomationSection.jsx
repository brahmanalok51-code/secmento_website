import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

// Assets import (extension .svg / .png apni file ke hisaab se adjust kar lein)
import home1Img from "../../assets/home_1.svg";
import home3Img from "../../assets/home_3.svg";
import home4Img from "../../assets/home_4.svg";
import home5Img from "../../assets/home_5.svg";
import home6Img from "../../assets/home_6.svg";
import home7Img from "../../assets/home_7.svg";

const AUDIT_IMAGES = [
  {
    id: 1,
    src: home1Img,
    label: "Live Control Monitoring",
    tag: "ISO 27001",
  },
  {
    id: 2,
    src: home3Img,
    label: "Automated Evidence Vault",
    tag: "SOC 2 Type II",
  },
  {
    id: 3,
    src: home4Img,
    label: "Shared Framework Mapping",
    tag: "DPDP Ready",
  },
  {
    id: 4,
    src: home5Img,
    label: "Audit Cycle Tracking",
    tag: "Continuous",
  },
  {
    id: 5,
    src: home6Img,
    label: "Reviewer Sign-Off Flow",
    tag: "Timestamped",
  },
  {
    id: 6,
    src: home7Img,
    label: "Export-Ready Audit Packs",
    tag: "One-Click",
  },
];

const ROTATING_WORDS = [
  "run it with us",
  "self-serve GRC",
  "practitioner-led audits",
  "one shared workspace",
];

const CHECKLIST_ITEMS = [
  "The platform A single GRC workspace: Continuous controls monitoring, audits, risk, third-party risk, vulnerability & cloud security and privacy one control library, one evidence vault, one audit trail.",
  "Map a control once, satisfy many frameworks",
  "Live compliance health with drift alerts",
  "LOKO AI co-pilot assists, never auto-approves",
  "The services Practitioner-led audit assistance: Our security & compliance consultants help you scope, remediate, run internal audits and get certified across ISO 27001, SOC 2, GDPR, India's DPDP Act and more.",
  "Gap assessment to certification support",
  "We work inside your SecMento workspace",
  "You keep the platform and evidence afterward",
];

export default function AuditAutomationSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const sectionRef = useRef(null);

  const total = AUDIT_IMAGES.length;

  // Swap left image into the center phone every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }, 2000);
    return () => clearInterval(timer);
  }, [total]);

  // Rotate heading phrase every 2.8 seconds
  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2800);
    return () => clearInterval(wordTimer);
  }, []);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rightY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const orbOneY = useTransform(scrollYProgress, [0, 1], [-20, 30]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [30, -20]);

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const activeItem = AUDIT_IMAGES[activeIndex];
  const prevItem = AUDIT_IMAGES[prevIndex];
  const nextItem = AUDIT_IMAGES[nextIndex];

  return (
    <section
      ref={sectionRef}
      data-scroll-depth
      id="audit-automation"
      className="relative py-16 sm:py-24 lg:py-28 overflow-x-clip"
      style={{
        fontFamily: "'Figtree', sans-serif",
        background:
          "linear-gradient(180deg, #f8fcff 0%, #eef6ff 48%, #ffffff 100%)",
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

      {/* Ambient Floating Glass Orbs */}
      <motion.div
        style={{ y: orbOneY }}
        animate={{ x: [0, 18, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-14 left-[8%] w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-sky-300/30 blur-[100px]"
      />
      <motion.div
        style={{ y: orbTwoY }}
        animate={{ x: [0, -16, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-12 right-[10%] w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-emerald-200/35 blur-[110px]"
      />

      {/* Main 7xl Open Grid (No Heavy Outer Box) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-10 lg:gap-12 xl:gap-16 items-center">
        {/* Left Column: Open Glass Typography */}
        <div className="space-y-4 max-w-lg lg:max-w-none min-w-0">
          {/* Smaller, Clean Heading — Responsive Wrap on Mobile */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.08, duration: 0.55 }}
            className="text-[22px] sm:text-[26px] xl:text-[30px] font-bold tracking-tight text-slate-900 leading-[1.25] sm:whitespace-nowrap"
          >
            <span>Run it yourself, or </span>
            <span className="inline-block relative overflow-hidden h-[1.25em] align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent font-semibold whitespace-nowrap"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.14, duration: 0.55 }}
            className="space-y-2.5 text-slate-800 leading-[1.65] text-sm sm:text-[15px] font-normal max-w-lg"
          >
            <p className="text-pretty">
              Most GRC vendors sell you software and leave you to find a separate
              consultant and auditor. SecMento does both so you can self-serve, or
              bring in our practitioners for as much of the journey as you need.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="pt-1 space-y-2.5 max-w-lg"
          >
            {CHECKLIST_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-slate-700 font-medium text-[13px] sm:text-[14px] leading-[1.55] text-pretty"
              >
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
                <span className="flex-1 min-w-0">{item}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.28, duration: 0.5 }}
            className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="/services.html"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-sky-600 shadow-lg shadow-slate-900/15 transition-all"
            >
              Explore audit modules
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Continuous audit readiness
            </span>
          </motion.div>
        </div>

        {/* Right Column: Center Phone Frame + Left & Right Swapping Preview Cards */}
        <motion.div
          style={{ y: rightY }}
          className="relative flex flex-col items-center justify-center w-full min-w-0"
        >
          {/* Stage Area */}
          <div className="relative w-full max-w-[600px] h-[360px] sm:h-[410px] md:h-[430px] flex items-center justify-center">
            {/* Diagonal Corner Ribbon (subtle accent like screenshot) */}
            <div className="hidden md:block pointer-events-none absolute top-7 -right-1 z-30 rotate-12 bg-gradient-to-r from-sky-500 to-emerald-500 text-white text-[10.5px] font-semibold tracking-wide px-3.5 py-1 rounded-full shadow-md">
              Live Evidence
            </div>

            {/* LEFT Side Upcoming Image Card */}
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label={`Show ${prevItem.label}`}
              className="hidden md:flex absolute left-0 z-10 w-[170px] lg:w-[190px] xl:w-[205px] h-[240px] lg:h-[265px] xl:h-[275px] rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)] p-3 flex-col justify-between overflow-hidden cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 0.78, x: 0, scale: 0.9, rotate: -3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl bg-slate-50/70 p-2">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`left-${prevItem.id}`}
                    src={prevItem.src}
                    alt={prevItem.label}
                    initial={{ opacity: 0, scale: 0.9, x: -16 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, x: 24 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-contain select-none"
                  />
                </AnimatePresence>
              </div>
              <span className="mt-2 text-[10.5px] font-medium text-slate-500 truncate text-center">
                {prevItem.label}
              </span>
            </motion.button>

            {/* RIGHT Side Outgoing / Next Image Card */}
            <motion.button
              type="button"
              onClick={handleNext}
              aria-label={`Show ${nextItem.label}`}
              className="hidden md:flex absolute right-0 z-10 w-[170px] lg:w-[190px] xl:w-[205px] h-[240px] lg:h-[265px] xl:h-[275px] rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)] p-3 flex-col justify-between overflow-hidden cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 0.78, x: 0, scale: 0.9, rotate: 3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl bg-slate-50/70 p-2">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`right-${nextItem.id}`}
                    src={nextItem.src}
                    alt={nextItem.label}
                    initial={{ opacity: 0, scale: 0.9, x: 16 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, x: -24 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-contain select-none"
                  />
                </AnimatePresence>
              </div>
              <span className="mt-2 text-[10.5px] font-medium text-slate-500 truncate text-center">
                {nextItem.label}
              </span>
            </motion.button>

            {/* CENTER Phone Mockup Frame */}
            <div className="relative z-20 w-[220px] sm:w-[245px] xl:w-[255px] h-[355px] sm:h-[400px] xl:h-[420px] rounded-[36px] bg-slate-900 p-[9px] shadow-[0_32px_75px_-24px_rgba(14,116,144,0.38)] border border-slate-700/70">
              {/* Phone Screen */}
              <div className="relative w-full h-full rounded-[28px] bg-gradient-to-b from-sky-50 via-white to-slate-50 overflow-hidden flex flex-col">
                {/* Top Dynamic Island / Speaker Notch */}
                <div className="flex items-center justify-center pt-2.5 pb-1.5 shrink-0">
                  <div className="w-16 h-3.5 rounded-full bg-slate-900" />
                </div>

                {/* Active Tag inside Phone */}
                <div className="px-3 pb-2 flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-sky-700 bg-sky-100/80 px-2 py-0.5 rounded-full">
                    {activeItem.tag}
                  </span>
                  <span className="text-slate-400 font-medium">
                    0{activeIndex + 1} / 0{total}
                  </span>
                </div>

                {/* Swapping Image Inside Phone (Slides in from Left -> Center -> Out Right) */}
                <div className="relative flex-1 flex items-center justify-center px-3 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`center-${activeItem.id}`}
                      src={activeItem.src}
                      alt={activeItem.label}
                      initial={{ opacity: 0, x: -75, scale: 0.88 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 75, scale: 0.88 }}
                      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-contain select-none"
                    />
                  </AnimatePresence>
                </div>

                {/* Phone Bottom Label + Home Bar */}
                <div className="px-3 pt-2 pb-2.5 text-center shrink-0">
                  <div className="text-[11.5px] font-semibold text-slate-800 truncate mb-2">
                    {activeItem.label}
                  </div>
                  <div className="mx-auto w-20 h-1 rounded-full bg-slate-300/90" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Dots & Arrow Controls */}
          <div className="relative z-20 mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous audit view"
              className="p-2 rounded-full bg-white/85 border border-slate-200/80 text-slate-700 hover:bg-white shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {AUDIT_IMAGES.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to ${item.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-gradient-to-r from-sky-500 to-emerald-500"
                      : "w-1.5 bg-slate-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next audit view"
              className="p-2 rounded-full bg-white/85 border border-slate-200/80 text-slate-700 hover:bg-white shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
