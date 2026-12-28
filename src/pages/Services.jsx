import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Zap,
  BarChart3,
  ShieldCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Layers,
  Cpu,
  Workflow,
  Rocket,
  RotateCw,
  Code2,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageLoader from "../components/PageLoader";
import CapabilitiesSection from "../components/home/CapabilitiesSection";
import ModulesCatalogueSection from "../components/home/ModulesCatalogueSection";
import IntegrationsSection from "../components/home/IntegrationsSection";
import SecMento3DBackground from "../components/SecMento3DBackground";
import ServicesHero from "../components/ServicesHero";
import service1Img from "../assets/services-1.svg";
import service2Img from "../assets/service-2.svg";

const figtreeStyle = { fontFamily: "'Figtree', sans-serif" };

const typewriterPhrases = [
  "Smart Automation.",
  "Unified Cloud CRM.",
  "Real-Time Analytics.",
  "Zero-Trust Security.",
];

const flipServices = [
  {
    icon: <Zap className="w-6 h-6 text-sky-600" />,
    title: "Smart Automation",
    short: "Automate repetitive workflows, triggers, and client follow-ups effortlessly.",
    backTitle: "What You Get",
    points: [
      "Event-driven webhook pipelines",
      "Automated SLA & alert triggers",
      "Zero-code rule builder",
      "Real-time execution logs",
    ],
  },
  {
    icon: <Users className="w-6 h-6 text-sky-600" />,
    title: "Unified CRM",
    short: "Keep every lead, conversation, and deal pipeline synced in one hub.",
    backTitle: "What You Get",
    points: [
      "Visual multi-stage pipelines",
      "Smart contact segmentation",
      "Role-based team workspaces",
      "Instant activity timelines",
    ],
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-sky-600" />,
    title: "Live Analytics",
    short: "Turn operational data into crisp, actionable dashboards in real time.",
    backTitle: "What You Get",
    points: [
      "Custom KPI telemetry boards",
      "Exportable audit-ready reports",
      "Conversion funnel tracking",
      "Automated weekly summaries",
    ],
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-sky-600" />,
    title: "Enterprise Security",
    short: "Protect mission-critical data with modern encryption and RBAC.",
    backTitle: "What You Get",
    points: [
      "End-to-end TLS encryption",
      "Multi-tenant data isolation",
      "Automated daily backups",
      "99.9% uptime SLA monitoring",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    icon: <Code2 className="w-5 h-5 text-sky-600" />,
    title: "Connect & Configure",
    desc: "Plug SecMento into your existing APIs, databases, and tools in minutes with clean modular connectors.",
  },
  {
    step: "02",
    icon: <Workflow className="w-5 h-5 text-sky-600" />,
    title: "Automate Workflows",
    desc: "Set up smart triggers, approval flows, and role permissions so your team moves faster without manual bottlenecks.",
  },
  {
    step: "03",
    icon: <Rocket className="w-5 h-5 text-sky-600" />,
    title: "Monitor & Scale",
    desc: "Track live performance, audit trails, and system health while scaling effortlessly as your business grows.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: "easeOut" } },
};

export default function Services() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const currentPhrase = typewriterPhrases[phraseIndex];
    const typingSpeed = isDeleting ? 45 : 95;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentPhrase.slice(0, displayText.length - 1)
            : currentPhrase.slice(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex]);

  return (
    <div
      style={figtreeStyle}
      className="relative min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden"
    >
      <PageLoader />

      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 via-[#0284c7] to-cyan-500 origin-left z-[60] pointer-events-none"
      />

      {/* Shared 3D Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-85">
        <SecMento3DBackground />
      </div>

      {/* Floating Header */}
      <div className="relative z-50">
        <Header activePage="services" />
      </div>

      <main className="relative z-10 flex-grow -mt-[84px]">
      {/* ================= SECTION 1: HERO (ANIMATED GLASSMORPHIC) ================= */}
<ServicesHero/>


        {/* ================= SECTION 2: TEXT LEFT + COMPACT service-1.svg RIGHT ================= */}
        <section className="py-14 lg:py-20 bg-white/75 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold mb-3.5">
                <Cpu className="w-4 h-4" /> Intelligent Engineering
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 leading-tight">
                Custom workflows tailored to{" "}
                <span className="text-sky-600">your business</span>
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                Every organization moves differently. SecMento replaces rigid
                templates with flexible automation pipelines, clean APIs, and
                real-time sync across all your operational tools.
              </p>
              <p className="mt-2.5 text-slate-600 leading-relaxed text-sm">
                From lead capture and ticketing to compliance alerts and analytics,
                every process runs predictably with minimal manual effort.
              </p>

              <ul className="mt-5 space-y-2.5">
                {[
                  "Modular integrations with CRM, ERP, and cloud apps",
                  "Low-latency processing designed for high throughput",
                  "Dedicated technical support and onboarding guidance",
                ].map((pt) => (
                  <motion.li
                    key={pt}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-2.5 text-slate-700 font-medium text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right Image: Smaller service-1.svg */}
            <motion.div
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              style={{ perspective: "1200px" }}
              className="relative flex justify-center"
            >
              <motion.img
                src={service1Img}
                alt="SecMento intelligent automation services"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.03, rotateY: -4, rotateX: 2 }}
                className="w-full max-w-sm lg:max-w-md max-h-[320px] rounded-3xl p-4 bg-white/92 backdrop-blur-md border border-sky-100 shadow-lg object-contain cursor-pointer"
              />
            </motion.div>
          </div>
        </section>

        {/* ================= SECTION 3: 3D FLIP CARDS ================= */}
        <section
          id="flip-services"
          className="py-14 lg:py-20 bg-sky-50/70 backdrop-blur-[1px] border-y border-sky-100"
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
                Core Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900">
                Hover to explore <span className="text-sky-600">each service</span>
              </h2>
              <p className="mt-2 text-slate-600 text-sm">
                Every card flips smoothly to reveal what&apos;s included inside SecMento.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {flipServices.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.08 }}
                  className="group h-72 [perspective:1200px] cursor-pointer"
                >
                  <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    {/* FRONT SIDE */}
                    <div className="absolute inset-0 p-6 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-sm flex flex-col justify-between [backface-visibility:hidden]">
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center mb-5">
                          {card.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">
                          {card.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {card.short}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-600">
                        <RotateCw className="w-3.5 h-3.5" /> Hover to flip
                      </div>
                    </div>

                    {/* BACK SIDE */}
                    <div className="absolute inset-0 p-6 rounded-3xl bg-gradient-to-br from-sky-600 to-sky-700 text-white shadow-xl flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
                      <div>
                        <h3 className="text-base font-bold mb-3 text-sky-100">
                          {card.backTitle}
                        </h3>
                        <ul className="space-y-2">
                          {card.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs sm:text-sm text-white/95"
                            >
                              <CheckCircle2 className="w-4 h-4 text-sky-200 shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a
                        href="/contact.html"
                        className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-full bg-white text-sky-700 text-xs sm:text-sm font-bold hover:bg-sky-50 transition-colors"
                      >
                        Request Demo <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CapabilitiesSection />
        <ModulesCatalogueSection />
        <IntegrationsSection />

        {/* ================= SECTION 4: INTERACTIVE 3-STEP FLOW ================= */}
        <section className="py-14 lg:py-20 bg-white/75 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              className="text-center max-w-2xl mx-auto mb-10"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-1.5">
                Simple Onboarding
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900">
                Launch smoothly in{" "}
                <span className="text-sky-600">3 simple steps</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-5">
              {processSteps.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveStep(idx)}
                    className={`relative p-6 rounded-3xl border backdrop-blur-md cursor-pointer transition-all overflow-hidden ${
                      isActive
                        ? "bg-white/95 border-sky-400 shadow-lg ring-2 ring-sky-100"
                        : "bg-white/90 border-sky-100 hover:border-sky-300 shadow-sm"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProcessTopBar"
                        className="absolute top-0 left-0 right-0 h-1 bg-sky-600"
                      />
                    )}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-2xl font-extrabold text-sky-200">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 5: COMPACT service-2.svg LEFT + TEXT RIGHT ================= */}
        <section className="py-14 lg:py-20 bg-gradient-to-b from-sky-50/70 to-white/80 backdrop-blur-[1px] border-t border-sky-100/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              style={{ perspective: "1200px" }}
              className="relative flex justify-center order-2 lg:order-1"
            >
              <motion.img
                src={service2Img}
                alt="SecMento security and cloud scalability"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.03, rotateY: 4, rotateX: 2 }}
                className="w-full max-w-sm lg:max-w-md max-h-[320px] rounded-3xl p-4 bg-white/92 backdrop-blur-md border border-sky-100 shadow-lg object-contain cursor-pointer"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold mb-3.5">
                <ShieldCheck className="w-4 h-4" /> Security &amp; Scale
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 leading-tight">
                Dependable infrastructure that{" "}
                <span className="text-sky-600">grows with you</span>
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                Whether you&apos;re automating hundreds or millions of monthly actions,
                SecMento keeps latency low, data strictly isolated, and backups
                continuously verified.
              </p>
              <p className="mt-2.5 text-slate-600 leading-relaxed text-sm">
                Focus on shipping value to your customers while our cloud engine
                handles reliability, monitoring, and compliance readiness behind
                the scenes.
              </p>

              <div className="mt-6 flex flex-wrap gap-3.5">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="/contact.html"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors shadow-md"
                >
                  Talk to Our Team <ArrowRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= SECTION 6: FINAL CTA BANNER ================= */}
        <section className="py-14 pb-20 bg-white/80 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-gradient-to-r from-sky-600 to-sky-500 px-8 py-12 sm:px-12 text-center text-white shadow-xl"
            >
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to see SecMento in action?
              </h2>
              <p className="mt-3 text-sky-100 max-w-xl mx-auto text-sm sm:text-base">
                Book a quick personalized walkthrough and discover how our services
                can streamline your team&apos;s daily operations.
              </p>
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="/contact.html"
                className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-full bg-white text-sky-700 text-sm font-bold hover:bg-sky-50 transition-colors shadow-md"
              >
                Book a Free Demo <ArrowRight className="w-4 h-4" />
              </motion.a>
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
