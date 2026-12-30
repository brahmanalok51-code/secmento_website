import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Target,
  Users,
  Award,
  ArrowRight,
  Cpu,
  Globe2,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Layers,
  ClipboardCheck,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageLoader from "../components/PageLoader";
import WhySecMentoSection from "../components/home/WhySecMentoSection";
import IndustriesSection from "../components/home/IndustriesSection";
import SecMento3DBackground from "../components/SecMento3DBackground";

import about1Img from "../assets/about-1.svg";
import about2Img from "../assets/about-2.svg";

const figtreeStyle = { fontFamily: "'Figtree', sans-serif" };

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const heroWords = [
  "trust every day",
  "audit with proof",
  "scale effortlessly",
  "rely on 24/7",
];

const heroPillars = [
  "ISO 27001 Mapped",
  "SOC 2 Readiness",
  "DPDP & CAPA",
  "Tenant-Isolated",
];

const liveStatsData = [
  {
    label: "Active Businesses",
    values: ["5,000+", "5,420+", "5,890+", "6,150+"],
  },
  {
    label: "Uptime Reliability",
    values: ["99.9%", "99.95%", "99.98%", "99.92%"],
  },
  {
    label: "Workflows Automated",
    values: ["1M+", "1.3M+", "1.8M+", "2.1M+"],
  },
  {
    label: "Support Response",
    values: ["< 2 hrs", "< 1 hr", "< 45 min", "< 90 min"],
  },
];

const values = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-sky-600" />,
    title: "Reliability by Design",
    desc: "We engineer every API, workflow, and dashboard for stability and bank-grade data security so your team never faces unexpected downtime.",
  },
  {
    icon: <Cpu className="w-5 h-5 text-sky-600" />,
    title: "Smart Simplicity",
    desc: "Complex enterprise power doesn't need a cluttered interface. SecMento turns intricate operations into clean, intuitive clicks.",
  },
  {
    icon: <Users className="w-5 h-5 text-sky-600" />,
    title: "Customer-First Culture",
    desc: "Every roadmap milestone is shaped by real teams using SecMento daily—focusing on speed, clarity, and measurable ROI.",
  },
  {
    icon: <Globe2 className="w-5 h-5 text-sky-600" />,
    title: "Built to Scale",
    desc: "Whether you're a fast-moving startup or a multi-region enterprise, our modular cloud architecture grows seamlessly with you.",
  },
];

const milestones = [
  {
    year: "2024",
    title: "The Foundation",
    desc: "Started with a focused goal: replace fragmented legacy software with a single, fast, and reliable automation platform.",
  },
  {
    year: "2025",
    title: "Enterprise Security & APIs",
    desc: "Introduced zero-trust architecture, role-based access control (RBAC), and real-time webhook pipelines for high-volume teams.",
  },
  {
    year: "2026",
    title: "Next-Gen Intelligent Workflows",
    desc: "Expanded SecMento with multi-tenant isolation, live telemetry dashboards, and scalable cloud automation trusted globally.",
  },
];

export default function About() {
  const [heroWordIdx, setHeroWordIdx] = useState(0);
  const [statIdx, setStatIdx] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(2);
  const [heroTilt, setHeroTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setHeroWordIdx((prev) => (prev + 1) % heroWords.length);
    }, 2600);
    return () => clearInterval(wordTimer);
  }, []);

  useEffect(() => {
    const statTimer = setInterval(() => {
      setStatIdx((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(statTimer);
  }, []);

  const handleHeroMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ rotateX: -y * 4, rotateY: x * 5 });
  };

  return (
    <div
      style={figtreeStyle}
      className="relative min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden"
    >
      <PageLoader />

      {/* Shared 3D Audit Layer — visible behind frosted surfaces */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-85">
        <SecMento3DBackground />
      </div>

      {/* Floating Header */}
      <div className="relative z-50">
        <Header activePage="about" />
      </div>

      <main className="relative z-10 flex-grow -mt-[84px]">
        {/* ================= SECTION 1: OPEN 3D AUDIT HERO ================= */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-100/75 via-sky-50/55 to-white/75 pt-35 pb-14 lg:pt-40 lg:pb-16 mt-13">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              onMouseMove={handleHeroMove}
              onMouseLeave={() => setHeroTilt({ rotateX: 0, rotateY: 0 })}
              animate={{ rotateX: heroTilt.rotateX, rotateY: heroTilt.rotateY }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              style={{ perspective: "1300px", transformStyle: "preserve-3d" }}
              className="text-center"
            >
             

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-slate-900 leading-[1.15]">
                We build compliance software teams
                <br />
                <span className="inline-flex items-center justify-center h-[1.22em] overflow-hidden align-top text-sky-600 mt-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={heroWords[heroWordIdx]}
                      initial={{ y: 26, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -26, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="inline-block"
                    >
                      {heroWords[heroWordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                SecMento replaces scattered audit trackers with versioned evidence
                packs, role-based controls, and reliable automation across every
                tenant.
              </p>

              {/* Compact Audit Chips */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {heroPillars.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/92 border border-slate-200/80 text-[11px] sm:text-xs font-semibold text-slate-700 shadow-sm"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5 text-sky-600" />
                    {chip}
                  </span>
                ))}
              </div>

              {/* Hero CTAs */}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="/contact.html"
                  className="px-6 py-2.5 rounded-full bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors shadow-md inline-flex items-center gap-2"
                >
                  Book a Demo <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="#our-story"
                  className="px-6 py-2.5 rounded-full bg-white/95 text-slate-700 text-sm font-semibold border border-sky-200 hover:border-sky-400 hover:text-sky-700 transition-colors"
                >
                  Explore Our Story
                </motion.a>
              </div>
            </motion.div>

            {/* Live Changing Animated Stats Strip */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {liveStatsData.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4, borderColor: "rgb(56, 189, 248)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setStatIdx((prev) => (prev + 1) % 4)}
                  title="Click to refresh metric"
                  className="p-4 sm:p-5 rounded-2xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-sm cursor-pointer text-center"
                >
                  <div className="h-9 overflow-hidden flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${item.label}-${statIdx}`}
                        initial={{ y: 18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -18, opacity: 0 }}
                        transition={{ duration: 0.32, ease: "easeInOut" }}
                        className="text-2xl sm:text-3xl font-bold text-sky-600"
                      >
                        {item.values[statIdx]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: OUR STORY (TEXT LEFT + about-1.svg RIGHT) ================= */}
        <section id="our-story" className="py-16 lg:py-20 bg-white/75 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold mb-3.5">
                <Target className="w-4 h-4" /> Our Mission &amp; Story
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 leading-tight">
                Engineered to remove{" "}
                <span className="text-sky-600">operational friction</span>
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                Modern teams waste countless hours juggling brittle spreadsheets,
                slow internal portals, and disconnected SaaS tools. We built
                SecMento to change that—giving businesses a unified foundation
                that just works.
              </p>
              <p className="mt-2.5 text-slate-600 leading-relaxed text-sm">
                From automated workflow pipelines to strict multi-tenant data
                isolation, every layer of SecMento is designed with clarity,
                speed, and long-term reliability at its core.
              </p>

              <ul className="mt-5 space-y-2.5">
                {[
                  "Modular architecture tailored for fast-growing teams",
                  "End-to-end security with continuous audit readiness",
                  "Transparent dashboards delivering real-time visibility",
                ].map((point) => (
                  <motion.li
                    key={point}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-2.5 text-slate-700 font-medium text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right Image: about-1.svg */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="relative flex justify-center"
            >
              <motion.img
                src={about1Img}
                alt="SecMento team mission and smart architecture"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.02 }}
                className="w-full max-w-lg rounded-3xl p-4 bg-white/92 backdrop-blur-md border border-sky-100 shadow-lg object-contain cursor-pointer"
              />
            </motion.div>
          </div>
        </section>

        <WhySecMentoSection />

{/* ================= SECTION 3: CORE VALUES (3D FLIP ON HOVER) ================= */}
<section
  className="py-16 bg-sky-50/70 backdrop-blur-[1px] border-y border-sky-100"
  style={{ fontFamily: "'Figtree', sans-serif" }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      className="text-center max-w-2xl mx-auto mb-10"
    >
      <p className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-1.5">
        What Drives Us
      </p>
      <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900">
        Core values behind <span className="text-sky-600">SecMento</span>
      </h2>
      <p className="mt-2 text-slate-600 text-sm sm:text-base">
        The principles that guide every line of code we ship and every
        partnership we build.
      </p>
    </motion.div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {values.map((val, idx) => (
        <motion.div
          key={val.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: idx * 0.06 }}
          className="group h-[230px] cursor-pointer [perspective:1100px]"
        >
          {/* Inner 3D Rotating Wrapper */}
          <div className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* FRONT FACE */}
            <div className="absolute inset-0 p-6 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-sm flex flex-col justify-between [backface-visibility:hidden]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-4">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                  {val.short || "Hover to explore how we practice this value."}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-600">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                Hover to flip
              </div>
            </div>

            {/* BACK FACE (Reveals full details on hover) */}
            <div className="absolute inset-0 p-6 rounded-3xl bg-gradient-to-br from-sky-600 via-sky-700 to-cyan-700 text-white border border-sky-400/40 shadow-[0_20px_45px_-16px_rgba(2,132,199,0.5)] flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-sky-100 mb-2">
                  <span>0{idx + 1}</span>
                  <span>·</span>
                  <span>{val.title}</span>
                </div>
                <p className="text-xs sm:text-[13.5px] text-white/95 leading-relaxed">
                  {val.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-medium text-sky-100">
                <span>SecMento Principle</span>
                <span>{val.tag || "Always-on"}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


        {/* ================= SECTION 4: INTERACTIVE TIMELINE ================= */}
        <section className="py-16 lg:py-20 bg-white/75 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              className="text-center mb-10"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold mb-3">
                <TrendingUp className="w-4 h-4" /> Our Journey
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900">
                Milestones of steady <span className="text-sky-600">innovation</span>
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                Tap any milestone below to highlight it
              </p>
            </motion.div>

            <div className="relative border-l-2 border-sky-200 ml-4 sm:ml-6 space-y-6 pl-7 sm:pl-9 max-w-5xl">
              {milestones.map((item, idx) => {
                const isSelected = activeMilestone === idx;
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveMilestone(idx)}
                    className={`relative p-5 sm:p-6 rounded-2xl border backdrop-blur-md cursor-pointer transition-all ${
                      isSelected
                        ? "bg-white/95 border-sky-400 shadow-lg ring-2 ring-sky-100"
                        : "bg-white/88 border-sky-100 hover:border-sky-300"
                    }`}
                  >
                    <span
                      className={`absolute -left-[37px] sm:-left-[45px] top-6 w-4 h-4 rounded-full ring-4 transition-colors ${
                        isSelected
                          ? "bg-sky-600 ring-sky-200"
                          : "bg-sky-300 ring-sky-100"
                      }`}
                    />
                    <span
                      className={`inline-block px-3 py-0.5 rounded-full text-xs font-bold mb-2 ${
                        isSelected
                          ? "bg-sky-600 text-white"
                          : "bg-sky-100 text-sky-700"
                      }`}
                    >
                      {item.year}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <IndustriesSection />

        {/* ================= SECTION 5: VISION & FUTURE (about-2.svg LEFT + TEXT RIGHT) ================= */}
       <section
  className="py-16 lg:py-20 bg-gradient-to-b from-sky-50/70 to-white/80 backdrop-blur-[1px] border-t border-sky-100/80"
  style={{ fontFamily: "'Figtree', sans-serif" }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
   <motion.div
  initial={{ opacity: 0, x: -24 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.55 }}
  className="relative flex justify-center items-center order-2 lg:order-1 w-full"
>
  <motion.img
    src={about2Img}
    alt="SecMento mission — evolving from Ektara to unified GRC"
    animate={{ y: [0, 10, 0] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    whileHover={{ scale: 1.02 }}
    className="w-full max-w-xl lg:max-w-2xl rounded-3xl p-4 sm:p-5 bg-white/92 backdrop-blur-md border border-sky-100 shadow-lg object-contain cursor-pointer"
  />
</motion.div>

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={fadeInUp}
      className="order-1 lg:order-2"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold mb-3">
        Our mission
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 leading-tight">
        Remove the friction from{" "}
        <span className="text-sky-600">staying compliant</span>
      </h2>

      <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
        Most teams run GRC across brittle spreadsheets, slow portals and
        disconnected tools — and hire a separate consultant every audit season.
        We built SecMento — evolving from our earlier product, Ektara — to
        bring the whole lifecycle into a single, evidence-backed workspace, and
        to offer the hands-on audit assistance that usually comes from a
        different vendor entirely.
      </p>

      <ul className="mt-4 space-y-1.5 text-slate-700 text-xs sm:text-sm font-medium">
        <li>• Continuous control monitoring, not point-in-time</li>
        <li>• Versioned evidence with a full audit trail</li>
        <li>• AI that assists — a human always approves</li>
        <li>• Consultants who work inside the same platform you keep</li>
      </ul>

      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          What we optimise for
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <motion.div
            whileHover={{ y: -3 }}
            className="p-4 rounded-2xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-sm"
          >
            <ShieldCheck className="w-5 h-5 text-sky-600 mb-1.5" />
            <h4 className="font-bold text-slate-900 text-sm">Reliability</h4>
            <p className="text-xs text-slate-600 mt-1">
              Stability and strict data security so sign-offs hold up.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -3 }}
            className="p-4 rounded-2xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-sm"
          >
            <Layers className="w-5 h-5 text-sky-600 mb-1.5" />
            <h4 className="font-bold text-slate-900 text-sm">Simplicity</h4>
            <p className="text-xs text-slate-600 mt-1">
              Enterprise power without a cluttered interface.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -3 }}
            className="p-4 rounded-2xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-sm"
          >
            <ShieldCheck className="w-5 h-5 text-sky-600 mb-1.5" />
            <h4 className="font-bold text-slate-900 text-sm">Honesty</h4>
            <p className="text-xs text-slate-600 mt-1">
              No control is &ldquo;compliant&rdquo; until a human approves it.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -3 }}
            className="p-4 rounded-2xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-sm"
          >
            <Layers className="w-5 h-5 text-sky-600 mb-1.5" />
            <h4 className="font-bold text-slate-900 text-sm">Scale</h4>
            <p className="text-xs text-slate-600 mt-1">
              From a single entity to enterprise-wide reviews.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-3.5">
        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.95 }}
          href="/contact.html"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-all shadow-md"
        >
          Work With Us <ArrowRight className="w-4 h-4" />
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.95 }}
          href="/services.html"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-sky-300 hover:bg-sky-50 transition-all"
        >
          Explore Services
        </motion.a>
      </div>
    </motion.div>
  </div>
</section>

      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
