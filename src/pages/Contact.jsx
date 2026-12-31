import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  MessageSquare,
  Clock,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Copy,
  Check,
  FileCheck2,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageLoader from "../components/PageLoader";
import SecMento3DBackground from "../components/SecMento3DBackground";

import contact1Img from "../assets/contact-1.svg";

const fadeInUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const faqs = [
  {
    q: "How quickly does the SecMento audit desk respond?",
    a: "Our compliance and solutions team responds to audit walkthroughs and evidence requests within 2 to 24 business hours.",
  },
  {
    q: "Can we request a custom demo for ISO 27001, SOC 2, or DPDP?",
    a: "Yes! Share your target frameworks and CAPA workflow in the message box and we will tailor the live session for your team.",
  },
  {
    q: "How is inquiry and evidence-scope data protected?",
    a: "All submissions stay tenant-isolated and confidential under SecMento's role-based security and audit-trail controls.",
  },
];

const auditHighlights = [
  { label: "Evidence Vault", value: "Versioned" },
  { label: "CAPA Tracking", value: "End-to-End" },
  { label: "Control Checks", value: "Automated" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);
  const [svgTilt, setSvgTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [messageLen, setMessageLen] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = (key, value) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleSvgMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setSvgTilt({ rotateX: -y * 12, rotateY: x * 14 });
  };

  const handleSvgLeave = () => {
    setSvgTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className="relative min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      {/* Full-Screen SecMento Loader */}
      <PageLoader />

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 via-sky-600 to-cyan-500 origin-left z-[60] pointer-events-none"
      />

      {/* Background 3D Layer — balanced visibility behind translucent surfaces */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-90">
        <SecMento3DBackground />
      </div>

      {/* Floating Header */}
      <div className="relative z-50">
        <Header activePage="contact" />
      </div>

      <main className="relative z-10 flex-grow -mt-[65px]">
        {/* ================= SECTION 1: AUDIT HERO (CLEAR HEADER GAP + COMPACT SVG) ================= */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-100/75 via-sky-50/55 to-white/75 pt-36 pb-16 lg:pt-44 lg:pb-20 mt-10">
          {/* Ambient Moving Orbs */}
          <motion.div
            animate={{ x: [0, 26, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-[5%] w-64 h-64 bg-sky-200/40 rounded-full blur-3xl pointer-events-none"
          />
          <motion.div
            animate={{ x: [0, -26, 0], y: [0, 20, 0], scale: [1.05, 0.98, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-6 right-[5%] w-72 h-72 bg-cyan-200/35 rounded-full blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Audit Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-sky-200/90 text-sky-700 text-xs font-semibold shadow-sm mb-5"
              >
                <MessageSquare className="w-4 h-4 text-sky-500" /> Audit Desk &amp; Demos
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-slate-900 leading-[1.12]">
                Plan your next{" "}
                <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                  audit with confidence
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                Connect with SecMento for tailored readiness reviews, continuous
                control mapping, evidence vault walkthroughs, and CAPA closure
                workflows.
              </p>

              {/* Quick Info Badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 border border-sky-100 shadow-sm text-xs sm:text-sm font-medium text-slate-800"
                >
                  <Clock className="w-4 h-4 text-sky-500" /> Audit desk replies in 24 hrs
                </motion.div>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 border border-sky-100 shadow-sm text-xs sm:text-sm font-medium text-slate-800"
                >
                  <ShieldCheck className="w-4 h-4 text-sky-500" /> Evidence-grade privacy
                </motion.div>
              </div>

              {/* Animated Audit Micro-Strip */}
              <div className="mt-7 grid grid-cols-3 gap-3 max-w-lg">
                {auditHighlights.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.18 + idx * 0.08 }}
                    whileHover={{ y: -4, borderColor: "rgb(125, 211, 252)" }}
                    className="px-3.5 py-3 rounded-2xl bg-white/85 backdrop-blur-md border border-sky-100 shadow-sm"
                  >
                    <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <FileCheck2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      {item.label}
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                      {item.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Image: Compact 3D Tilt contact-1.svg */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              style={{ perspective: "1200px" }}
              className="lg:col-span-5 relative flex justify-center"
            >
              <div className="absolute -inset-3 bg-sky-200/35 rounded-full blur-3xl -z-10" />
              <motion.div
                onMouseMove={handleSvgMove}
                onMouseLeave={handleSvgLeave}
                animate={{
                  y: [0, -8, 0],
                  rotateX: svgTilt.rotateX,
                  rotateY: svgTilt.rotateY,
                }}
                transition={{
                  y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                  rotateX: { type: "spring", stiffness: 220, damping: 20 },
                  rotateY: { type: "spring", stiffness: 220, damping: 20 },
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[400px] rounded-3xl p-4 bg-white/90 backdrop-blur-md border border-sky-100 shadow-[0_24px_50px_-20px_rgba(2,132,199,0.28)] cursor-pointer"
              >
                <img
                  src={contact1Img}
                  alt="Contact SecMento audit and compliance specialists"
                  className="w-full h-auto max-h-[290px] object-contain rounded-2xl"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ================= SECTION 2: CONTACT CARDS + INTERACTIVE FORM ================= */}
<section
  id="demo-form"
  className="py-16 lg:py-24 bg-white/70 backdrop-blur-[1px] scroll-mt-32 sm:scroll-mt-36"
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10 items-start">
            {/* Left Info Cards */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
              className="lg:col-span-2 space-y-5"
            >
              <div className="mb-6 bg-white/92 backdrop-blur-md p-5 rounded-2xl border border-sky-100 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-1.5">
                  Audit Channels
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Direct lines to our team
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Reach out for pre-audit readiness checks, vendor scoping, or
                  live platform demos.
                </p>
              </div>

              {[
                {
                  key: "email",
                  icon: <Mail className="w-5 h-5 text-sky-600" />,
                  title: "Audit & Demo Desk",
                  value: "info@secmento.com",
                  sub: "Framework scoping, demos & proposals",
                  copyable: true,
                },
                {
                  key: "phone",
                  icon: <Phone className="w-5 h-5 text-sky-600" />,
                  title: "Call Specialists",
                  value: "+91 9540162789",
                  sub: "Mon–Fri, 10:00 AM – 6:30 PM IST",
                  copyable: true,
                },
                {
                  key: "office",
                  icon: <MapPin className="w-5 h-5 text-sky-600" />,
                  title: "Office",
                  value: "Noida, Uttar Pradesh, India",
                  sub: "Available for remote & onsite briefings",
                  copyable: false,
                },
              ].map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5, scale: 1.015 }}
                  className="p-5 rounded-2xl bg-white/92 backdrop-blur-md border border-sky-100 hover:border-sky-300 shadow-md hover:shadow-xl transition-all flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.4 }}
                      className="p-3 rounded-xl bg-sky-50 border border-sky-100 shrink-0"
                    >
                      {card.icon}
                    </motion.div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{card.title}</p>
                      <p className="text-sm font-semibold text-sky-700 mt-0.5">{card.value}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{card.sub}</p>
                    </div>
                  </div>
                  {card.copyable && (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCopy(card.key, card.value)}
                      title={`Copy ${card.title}`}
                      className="p-2 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-sky-600 border border-slate-200/80 transition-colors cursor-pointer shrink-0"
                    >
                      {copiedKey === card.key ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Right Interactive Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 26, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              style={{ perspective: "1200px" }}
              className="lg:col-span-3 p-8 sm:p-10 rounded-3xl bg-white/92 backdrop-blur-md border border-sky-100 shadow-[0_24px_60px_-24px_rgba(2,132,199,0.28)]"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="text-center py-14 space-y-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="w-16 h-16 mx-auto rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600"
                    >
                      <CheckCircle2 className="w-9 h-9" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      Audit Request Logged!
                    </h3>
                    <p className="text-slate-600 max-w-sm mx-auto text-sm sm:text-base">
                      Thanks for contacting SecMento. Our compliance specialists
                      will review your scope and follow up shortly.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setSubmitted(false);
                        setMessageLen(0);
                      }}
                      className="mt-3 px-6 py-2.5 rounded-full bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors shadow-sm cursor-pointer"
                    >
                      Send another message
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="mb-2">
                      <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-sky-500" /> Request an audit walkthrough
                      </h2>
                      <p className="text-sm text-slate-500 mt-1">
                        Share your target frameworks, timeline, and evidence goals.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Rahul Sharma"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm text-slate-900 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Work Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm text-slate-900 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Audit Scope / Subject
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ISO 27001 & SOC 2 readiness demo"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm text-slate-900 transition-all"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-sm font-semibold text-slate-800">
                          Message
                        </label>
                        <span className="text-[11px] font-medium text-slate-400">
                          {messageLen} chars
                        </span>
                      </div>
                      <textarea
                        rows={4}
                        required
                        onChange={(e) => setMessageLen(e.target.value.length)}
                        placeholder="Tell us about your audit cycle, control gaps, or CAPA tracking needs..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm text-slate-900 resize-none transition-all"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-900 hover:bg-sky-600 text-white font-semibold transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Send Audit Request <Send className="w-4 h-4" />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ================= SECTION 3: INTERACTIVE FAQ ACCORDION ================= */}
        <section className="py-16 lg:py-20 bg-sky-50/70 backdrop-blur-[1px] border-t border-sky-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              className="text-center mb-10"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
                Audit FAQs
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Frequently asked questions
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={item.q}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className={`relative rounded-2xl border bg-white/92 backdrop-blur-md transition-all overflow-hidden ${
                      isOpen ? "border-sky-300 shadow-md" : "border-sky-100 shadow-sm"
                    }`}
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="activeFaqBar"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-sky-600"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-sky-600 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm text-slate-700 leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: QUICK CTA STRIP ================= */}
        <section className="py-16 bg-white/80 backdrop-blur-[1px]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -4, scale: 1.005 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="rounded-3xl bg-gradient-to-r from-sky-600 to-sky-500 px-8 py-12 text-white shadow-xl"
            >
              <h2 className="text-2xl sm:text-3xl font-bold">
                Want to inspect our audit modules first?
              </h2>
              <p className="mt-3 text-sky-100 max-w-xl mx-auto text-sm sm:text-base">
                Explore how SecMento connects continuous control testing, vendor
                risk, and auditor-ready evidence packs.
              </p>
              <motion.a
                href="/services.html"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 mt-6 px-7 py-3 rounded-full bg-white text-sky-700 font-bold hover:bg-sky-50 transition-colors shadow-sm"
              >
                Explore Services <ArrowRight className="w-4 h-4" />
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
