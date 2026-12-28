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
  MessageCircle,
  Globe,
  Send,
  CheckCircle2,
} from "lucide-react";
import secmentoLogo from "../assets/logo.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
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
    { name: "Contact", href: "/contact.html" },
  ];

  const moduleLinks = [
    { name: "Continuous Controls (CCM)", href: "/services.html" },
    { name: "Vendor & TPRM", href: "/services.html" },
    { name: "Risk Register & BIA", href: "/services.html" },
    { name: "Audit & Evidence Vault", href: "/services.html" },
    { name: "LOKO AI Co-pilot", href: "/index.html#ai" },
  ];

  const contactItems = [
    {
      icon: <Mail className="w-4 h-4 text-sky-600" />,
      text: "hello@secmento.com",
      href: "mailto:hello@secmento.com",
    },
    {
      icon: <Phone className="w-4 h-4 text-sky-600" />,
      text: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: <MapPin className="w-4 h-4 text-sky-600" />,
      text: "Noida, Uttar Pradesh, India",
      href: "/contact.html",
    },
  ];

  return (
    <footer
      className="relative overflow-hidden bg-gradient-to-b from-sky-50/80 via-white to-sky-50/70 border-t border-sky-100 font-['Figtree',sans-serif]"
      style={figtreeStyle}
    >
      {/* Subtle Animated Ambient Glows */}
      <motion.div
        animate={{ x: [0, 24, 0], y: [0, -14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-16 left-10 w-72 h-72 bg-sky-200/35 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -24, 0], y: [0, 14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-12 right-10 w-64 h-64 bg-sky-100/60 rounded-full blur-3xl pointer-events-none"
      />

      {/* Inner Container (pb-0 so wordmark touches the bottom) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-0">
        {/* Top Row: Larger Logo + Newsletter Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 mb-12 border-b border-sky-100"
        >
          <div className="space-y-3">
            <motion.a
              href="/index.html"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="inline-block"
            >
              <img
                src={secmentoLogo}
                alt="SecMento"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </motion.a>
            <p
              className="text-sm text-slate-600 max-w-md leading-relaxed"
              style={figtreeStyle}
            >
              The unified GRC workspace — policies, controls, audits, third-party
              risk, and security awareness in one reliable platform.
            </p>
          </div>

          {/* Newsletter Box */}
          <div className="w-full lg:w-[400px] p-5 rounded-3xl bg-white/90 backdrop-blur-md border border-sky-100 shadow-sm">
            <p
              className="text-sm font-bold text-slate-900 mb-1"
              style={figtreeStyle}
            >
              Stay ahead of compliance updates
            </p>
            <p className="text-xs text-slate-500 mb-3.5" style={figtreeStyle}>
              Monthly GRC insights, framework changes, and product notes.
            </p>
            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-sm font-semibold text-emerald-600 py-2"
                  style={figtreeStyle}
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
                    style={figtreeStyle}
                    className="flex-1 px-4 py-2.5 rounded-full border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    className="p-2.5 rounded-full bg-sky-600 text-white hover:bg-sky-700 transition-colors shadow-sm shrink-0 cursor-pointer"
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
            <h3
              className="text-xs font-bold uppercase tracking-wider text-slate-900"
              style={figtreeStyle}
            >
              Reliability &amp; Trust
            </h3>
            <div
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-sky-100 shadow-sm text-xs font-semibold text-sky-700"
              style={figtreeStyle}
            >
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              99.95% Uptime Reliability
            </div>
            <div className="flex flex-wrap gap-1.5">
              {complianceTags.map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ y: -2, borderColor: "#0284c7" }}
                  style={figtreeStyle}
                  className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-600 transition-colors cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: <Share2 className="w-4 h-4" />, label: "LinkedIn" },
                { icon: <MessageCircle className="w-4 h-4" />, label: "Twitter" },
                { icon: <Globe className="w-4 h-4" />, label: "Website" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href="/contact.html"
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-9 h-9 rounded-full bg-white border border-sky-100 shadow-sm grid place-items-center text-slate-600 hover:text-sky-600 hover:border-sky-300 transition-colors"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Company Links */}
          <motion.div variants={itemVariants}>
            <h3
              className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4"
              style={figtreeStyle}
            >
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600" style={figtreeStyle}>
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="group inline-flex items-center gap-1.5 hover:text-sky-600 font-medium transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-sky-500" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Core Modules */}
          <motion.div variants={itemVariants}>
            <h3
              className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4"
              style={figtreeStyle}
            >
              Platform Modules
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600" style={figtreeStyle}>
              {moduleLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="group inline-flex items-center gap-1.5 hover:text-sky-600 font-medium transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-sky-500" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Get in Touch */}
          <motion.div variants={itemVariants}>
            <h3
              className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4"
              style={figtreeStyle}
            >
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-slate-600" style={figtreeStyle}>
              {contactItems.map((item) => (
                <motion.li
                  key={item.text}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                >
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-3 group hover:text-sky-700 transition-colors"
                  >
                    <span className="p-2 rounded-xl bg-white border border-sky-100 shadow-sm group-hover:border-sky-300 group-hover:bg-sky-50 transition-colors">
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
          style={figtreeStyle}
          className="mt-12 pt-6 border-t border-sky-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500"
        >
          <p>© {new Date().getFullYear()} SecMento. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="/contact.html" className="hover:text-sky-600 transition-colors">
              Privacy Policy
            </a>
            <a href="/contact.html" className="hover:text-sky-600 transition-colors">
              Terms of Service
            </a>
            <a href="/contact.html" className="hover:text-sky-600 transition-colors">
              Security
            </a>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Scroll back to top"
              className="p-2 rounded-full bg-white border border-sky-200 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-sm transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* 3D Script Wordmark: Bottom-Touched with Soft Bottom Blur Fade */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 pt-4 -mb-4 sm:-mb-6 lg:-mb-8 select-none text-center overflow-hidden"
        >
          {/* Soft Ambient Glow behind Wordmark */}
          <motion.div
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [0.97, 1.03, 0.97] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[72%] h-28 rounded-full bg-gradient-to-r from-sky-200/60 via-cyan-200/50 to-sky-300/50 blur-3xl"
          />

          {/* Main 3D Extruded Script Text */}
          <motion.span
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            style={{
              fontFamily: "'Kaushan Script', cursive",
              color: "#f8fafc",
              WebkitTextStroke: "2px #0284c7",
              textShadow: `
                1px 1px 0px #0369a1,
                2px 2px 0px #0369a1,
                3px 3px 0px #075985,
                4px 4px 0px #0c4a6e,
                5px 5px 0px #082f49,
                6px 6px 0px #082f49,
                0px 14px 28px rgba(2, 132, 199, 0.28)
              `,
              lineHeight: 0.92,
            }}
            className="relative inline-block text-[72px] sm:text-[118px] lg:text-[168px] font-bold tracking-normal cursor-default"
          >
            SecMento
          </motion.span>

          {/* Bottom Soft Blur / Fade Overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 lg:h-20"
            style={{
              background:
                "linear-gradient(to top, rgba(240, 249, 255, 0.96) 0%, rgba(240, 249, 255, 0.55) 45%, rgba(240, 249, 255, 0) 100%)",
              backdropFilter: "blur(1.5px)",
              WebkitBackdropFilter: "blur(1.5px)",
            }}
          />
        </motion.div>
      </div>
    </footer>
  );
}
