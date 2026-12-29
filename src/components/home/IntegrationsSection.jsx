import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, Cloud, Bug, Users, RefreshCw, ShieldCheck } from "lucide-react";

const integrationsRow1 = [
  { b: "AWS", rest: "" },
  { b: "Microsoft", rest: " Azure" },
  { b: "Google", rest: " Workspace" },
  { b: "", rest: "Google Cloud" },
  { b: "", rest: "Microsoft 365" },
];

const integrationsRow2 = [
  { b: "", rest: "Jira" },
  { b: "", rest: "ServiceNow" },
  { b: "", rest: "Freshservice" },
  { b: "", rest: "Webhooks" },
  { b: "AWS", rest: "" },
  { b: "Microsoft", rest: " Azure" },
];

const ROTATING_STATUS = [
  "continuously",
  "in real time",
  "automatically",
  "24/7 live",
];

const cards = [
  {
    icon: <Cloud className="w-6 h-6" />,
    iconBg: "bg-sky-100/90 text-sky-600 border-sky-200/70",
    glow: "from-sky-400/20 via-cyan-400/10 to-transparent",
    bar: "from-sky-500 to-cyan-500",
    status: "Syncing cloud posture",
    title: "Cloud posture monitoring",
    desc: "Continuously check AWS, Azure and GCP configurations against your controls and flag drift the moment it happens.",
  },
  {
    icon: <Bug className="w-6 h-6" />,
    iconBg: "bg-rose-100/90 text-rose-600 border-rose-200/70",
    glow: "from-rose-400/15 via-orange-300/10 to-transparent",
    bar: "from-rose-500 to-amber-500",
    status: "Scanning findings",
    title: "Vulnerability detection",
    desc: "Ingest vulnerability and misconfiguration findings from connected platforms and route them straight to remediation.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    iconBg: "bg-teal-100/90 text-teal-600 border-teal-200/70",
    glow: "from-teal-400/20 via-emerald-300/10 to-transparent",
    bar: "from-teal-500 to-emerald-500",
    status: "Syncing identities",
    title: "Identity & workspace sync",
    desc: "Pull users and access from Google Workspace & Microsoft 365 to power access reviews and joiner-mover-leaver checks.",
  },
];

function MarqueePill({ item }) {
  return (
    <div className="shrink-0 inline-flex items-center gap-2 text-[13.5px] font-semibold text-slate-800 bg-white/70 backdrop-blur-xl border border-white/90 rounded-full px-5 py-2.5 shadow-[0_8px_24px_-12px_rgba(14,116,144,0.22)] whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      <span>
        {item.b && <b className="text-sky-600">{item.b}</b>}
        {item.rest}
      </span>
    </div>
  );
}

export default function IntegrationsSection() {
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % ROTATING_STATUS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="integrations"
      className="relative py-20 lg:py-24 overflow-hidden"
      style={{
        fontFamily: "'Figtree', sans-serif",
        background:
          "linear-gradient(180deg, #f8fcff 0%, #eef6ff 50%, #ffffff 100%)",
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

      {/* Continuously Moving Aurora Orbs */}
      <motion.div
        animate={{ x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-10 left-[6%] w-80 h-80 rounded-full bg-sky-300/30 blur-[105px]"
      />
      <motion.div
        animate={{ x: [0, -32, 0], y: [0, 26, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 right-[6%] w-96 h-96 rounded-full bg-teal-200/35 blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Glass Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 bg-white/75 backdrop-blur-xl border border-sky-200/80 text-sky-700 font-semibold text-xs px-4 py-1.5 rounded-full shadow-sm"
        >
          <Link2 className="w-3.5 h-3.5 text-sky-600" />
          Integrations · Continuous monitoring
          <RefreshCw className="w-3 h-3 text-emerald-500 animate-spin" style={{ animationDuration: "6s" }} />
        </motion.div>

        {/* Heading with Continuously Changing Text */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-tight text-slate-900 mt-4 mb-3.5 leading-[1.2]"
        >
          Connect your cloud — detect risk{" "}
          <span className="inline-block relative align-bottom min-w-[180px] sm:min-w-[230px] text-left overflow-hidden h-[1.25em]">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROTATING_STATUS[statusIdx]}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent font-semibold whitespace-nowrap"
              >
                {ROTATING_STATUS[statusIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h2>

        {/* Original Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-sm sm:text-[16px] text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          SecMento integrates with your cloud and productivity platforms to pull
          configuration, posture and vulnerability signals automatically — so
          control status and findings stay live, with no manual uploads.
        </motion.p>

        {/* Dual Infinite Moving Glass Marquee */}
        <div
          className="relative mt-10 space-y-3.5 overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          {/* Row 1: Moves Left */}
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="flex gap-3.5 w-max"
          >
            {[...integrationsRow1, ...integrationsRow1, ...integrationsRow1, ...integrationsRow1].map(
              (item, idx) => (
                <MarqueePill key={`r1-${idx}`} item={item} />
              )
            )}
          </motion.div>

          {/* Row 2: Moves Right */}
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-3.5 w-max"
          >
            {[...integrationsRow2, ...integrationsRow2, ...integrationsRow2, ...integrationsRow2].map(
              (item, idx) => (
                <MarqueePill key={`r2-${idx}`} item={item} />
              )
            )}
          </motion.div>
        </div>

        {/* 3 Glassmorphic Animated Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
          {cards.map((v, idx) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -7, scale: 1.015 }}
              className="group relative rounded-[26px] p-7 bg-white/60 backdrop-blur-2xl border border-white/90 shadow-[0_20px_50px_-24px_rgba(14,116,144,0.22)] hover:shadow-[0_28px_65px_-22px_rgba(2,132,199,0.28)] hover:border-sky-200/90 transition-all overflow-hidden"
            >
              {/* Soft Hover Gradient Glow */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${v.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Top Animated Shimmer Line */}
              <motion.div
                animate={{ x: ["-100%", "150%"] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  repeatDelay: idx * 0.8 + 1.2,
                  ease: "easeInOut",
                }}
                className={`pointer-events-none absolute top-0 left-0 h-[2.5px] w-1/2 bg-gradient-to-r ${v.bar} opacity-70`}
              />

              <div className="relative z-10">
                {/* Icon + Live Status */}
                <div className="flex items-center justify-between mb-5">
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      delay: idx * 0.4,
                      ease: "easeInOut",
                    }}
                    className={`w-[52px] h-[52px] rounded-2xl border grid place-items-center shadow-sm ${v.iconBg}`}
                  >
                    {v.icon}
                  </motion.div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 bg-white/80 border border-slate-200/70 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {v.status}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-[18px] font-semibold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                  {v.title}
                </h3>
                <p className="text-[14.5px] text-slate-600 leading-relaxed">
                  {v.desc}
                </p>

                {/* Subtle Live Sync Progress Bar */}
                <div className="mt-5 pt-4 border-t border-slate-200/60">
                  <div className="h-1 w-full rounded-full bg-slate-200/60 overflow-hidden">
                    <motion.div
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        delay: idx * 0.5,
                        ease: "easeInOut",
                      }}
                      className={`h-full w-1/2 rounded-full bg-gradient-to-r ${v.bar}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subtle Bottom Trust Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-slate-500"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Read-only API connectors · encrypted in transit
        </motion.div>
      </div>
    </section>
  );
}
