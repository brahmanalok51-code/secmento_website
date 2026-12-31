import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  Share2,
  Camera,
  MessageCircle,
  AtSign,
  Globe,
  Send,
  CheckCircle2,
} from "lucide-react";

import secmentoLogo from "../assets/logo.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const complianceTags = [
  "ISO 27001",
  "SOC 2 Type II",
  "GDPR",
  "India DPDP",
  "PCI DSS",
  "CERT-In",
];

const figtreeStyle = { fontFamily: "'Figtree', sans-serif" };

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const companyLinks = [
    { name: "Home", href: "/index.html" },
    { name: "About Us", href: "/about.html" },
    { name: "Services", href: "/services.html" },
    { name: "Contact", href: "/contact.html#demo-form" },
  ];

  const moduleLinks = [
    { name: "Continuous Controls (CCM)", href: "/internal-controls-ccm.html" },
    { name: "Vendor & TPRM", href: "/third-party-risk.html" },
    { name: "Risk Register & BIA", href: "/risk-register-treatment.html" },
    { name: "Audit & Evidence Vault", href: "/evidence-vault.html" },
    { name: "LOKO AI Co-pilot", href: "/loko.html" },
  ];

  const contactItems = [
    {
      icon: <Mail className="w-4 h-4 text-sky-300" />,
      text: "info@secmento.com",
      href: "mailto:info@secmento.com",
    },
    {
      icon: <Phone className="w-4 h-4 text-sky-300" />,
      text: "+91 9540162789",
      href: "tel:+919540162789",
    },
    {
      icon: <MapPin className="w-4 h-4 text-sky-300" />,
      text: "Noida, Uttar Pradesh, India",
      href: "/contact.html#demo-form",
    },
  ];

  const socialLinks = [
    {
      icon: <Share2 className="w-4 h-4" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/secmento",
      hoverClass:
        "hover:bg-sky-500/20 hover:border-sky-400/60 hover:text-sky-200",
    },
    {
      icon: <Camera className="w-4 h-4" />,
      label: "Instagram",
      href: "https://www.instagram.com/secmento",
      hoverClass:
        "hover:bg-pink-500/20 hover:border-pink-400/60 hover:text-pink-200",
    },
    {
      icon: <MessageCircle className="w-4 h-4" />,
      label: "WhatsApp",
      href: "https://wa.me/919540162789",
      hoverClass:
        "hover:bg-emerald-500/20 hover:border-emerald-400/60 hover:text-emerald-200",
    },
    {
      icon: <AtSign className="w-4 h-4" />,
      label: "X (Twitter)",
      href: "https://x.com/secmento",
      hoverClass:
        "hover:bg-cyan-500/20 hover:border-cyan-400/60 hover:text-cyan-200",
    },
    {
      icon: <Globe className="w-4 h-4" />,
      label: "Website",
      href: "/index.html",
      hoverClass:
        "hover:bg-teal-500/20 hover:border-teal-400/60 hover:text-teal-200",
    },
  ];


  return (
    <footer
      className="relative overflow-hidden bg-gradient-to-br from-[#061830] via-[#092b4f] to-[#083b46] text-white border-t border-sky-400/20 font-['Figtree',sans-serif]"
      style={figtreeStyle}
    >
      {/* Animated Ambient Glow Orbs */}
      <motion.div
        animate={{ x: [0, 28, 0], y: [0, -16, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 left-8 w-80 h-80 rounded-full bg-sky-500/20 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -28, 0], y: [0, 16, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-20 right-8 w-80 h-80 rounded-full bg-teal-400/20 blur-3xl"
      />

      {/* Inner Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-0">
        {/* Top Row: Logo + Newsletter Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 mb-12 border-b border-white/10"
        >
          <div className="space-y-3">
            <motion.a
              href="/index.html"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="inline-flex items-center rounded-2xl bg-white/95 px-4 py-2 shadow-lg"
            >
              <img
                src={secmentoLogo}
                alt="SecMento"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </motion.a>
            <p className="text-sm text-sky-100/80 max-w-md leading-relaxed">
              The unified GRC workspace — policies, controls, audits, third-party
              risk, and security awareness in one reliable platform.
            </p>
          </div>

          {/* Newsletter Box */}
          <div className="w-full lg:w-[410px] p-5 rounded-3xl bg-white/8 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.5)]">
            <p className="text-sm font-bold text-white mb-1">
              Stay ahead of compliance updates
            </p>
            <p className="text-xs text-sky-200/75 mb-3.5">
              Monthly GRC insights, framework changes, and product notes.
            </p>
            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-sm font-semibold text-emerald-300 py-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Subscribed! Thanks for joining.
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubscribe}
                  className="flex items-center gap-2"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="flex-1 px-4 py-2.5 rounded-full border border-white/15 bg-slate-950/55 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    className="p-2.5 rounded-full bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 hover:from-sky-300 hover:to-teal-300 transition-all shadow-sm shrink-0 cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <Send className="w-4 h-4" />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Main 4-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Column 1: Trust & Socials */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-sky-200/80">
              Reliability &amp; Trust
            </h3>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-400/12 border border-emerald-300/30 text-xs font-semibold text-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              99.95% Uptime Reliability
            </div>
            <div className="flex flex-wrap gap-1.5">
              {complianceTags.map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ y: -2 }}
                  className="px-2.5 py-1 rounded-full bg-white/8 border border-white/12 text-[11px] font-semibold text-sky-100/90 hover:border-sky-300/50 transition-colors cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={s.label}
                  title={s.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className={`w-9 h-9 rounded-full bg-white/8 border border-white/15 grid place-items-center text-sky-100 transition-colors ${s.hoverClass}`}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Company Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-sky-200/80 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-sky-100/75">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="group inline-flex items-center gap-1.5 hover:text-white font-medium transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-sky-300" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Core Modules */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-sky-200/80 mb-4">
              Platform Modules
            </h3>
            <ul className="space-y-2.5 text-sm text-sky-100/75">
              {moduleLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="group inline-flex items-center gap-1.5 hover:text-white font-medium transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-teal-300" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Get in Touch */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-sky-200/80 mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-sky-100/80">
              {contactItems.map((item) => (
                <motion.li
                  key={item.text}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                >
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-3 group hover:text-white transition-colors"
                  >
                    <span className="p-2 rounded-xl bg-white/8 border border-white/15 group-hover:border-sky-300/60 group-hover:bg-sky-400/15 transition-colors">
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.text}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-sky-200/70"
        >
          <p>© {new Date().getFullYear()} SecMento. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="/contact.html#demo-form"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/contact.html#demo-form"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/contact.html#demo-form"
              className="hover:text-white transition-colors"
            >
              Security
            </a>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Scroll back to top"
              className="p-2 rounded-full bg-white/10 border border-white/20 text-sky-200 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* Broad 3D Wordmark with Ambient Glow & Soft Reflection */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6 pt-4 pb-8 w-full select-none text-center overflow-hidden"
        >
          <motion.div
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [0.97, 1.03, 0.97] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] max-w-5xl h-28 rounded-full bg-gradient-to-r from-sky-400/25 via-cyan-300/25 to-teal-400/25 blur-3xl"
          />

          <div className="relative z-10 text-[clamp(3.2rem,12vw,9.5rem)] font-extrabold leading-none tracking-[0.08em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-white/35 via-sky-200/18 to-white/5">
            SE<span className="text-sky-300/25">C</span>MENTO
          </div>

          <div
            className="pointer-events-none mx-auto mt-2 h-[2px] w-[72%] max-w-3xl rounded-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(45,212,191,0.55) 50%, rgba(56,189,248,0) 100%)",
            }}
          />
        </motion.div>
      </div>
    </footer>
  );
}
