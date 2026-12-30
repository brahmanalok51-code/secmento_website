import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckSquare,
  Sparkles,
  ShieldCheck,
  UserCheck,
  Users,
  Lock,
  ScanSearch,
  Database,
} from "lucide-react";

const frameworks = [
  { b: "ISO", rest: " 27001", label: "ISO 27001" },
  { b: "ISO", rest: " 27701", label: "ISO 27701" },
  { b: "SOC", rest: " 2", label: "SOC 2" },
  { b: "PCI", rest: " DSS", label: "PCI DSS" },
  { b: "", rest: "HIPAA", label: "HIPAA" },
  { b: "", rest: "GDPR", label: "GDPR" },
  { b: "India DPDP", rest: "", label: "India DPDP" },
  { b: "NIST", rest: " CSF", label: "NIST CSF" },
  { b: "CERT-In", rest: "", label: "CERT-In" },
  { b: "", rest: "CIS v8", label: "CIS v8" },
];

const highlightedFrameworks = [
  "ISO 27001",
  "ISO 27701",
  "SOC 2",
  "GDPR",
  "India DPDP",
];

const mappingByFramework = {
  "ISO 27001": {
    prompt: "Map our access-control policy to ISO 27001 and flag any gaps.",
    controls: [
      {
        code: "A.5.15",
        title: "Access control",
        status: "Covered",
        icon: Lock,
      },
      {
        code: "A.5.18",
        title: "Access rights",
        status: "Covered",
        icon: Users,
      },
      {
        code: "A.8.2",
        title: "Privileged access",
        status: "Evidence missing",
        icon: ShieldCheck,
      },
      {
        code: "A.8.8",
        title: "Technical vulnerabilities",
        status: "Needs review",
        icon: ScanSearch,
      },
    ],
  },
  "ISO 27701": {
    prompt: "Map privacy access & retention rules to ISO 27701 PIMS controls.",
    controls: [
      {
        code: "7.2.6",
        title: "PII access & logging",
        status: "Covered",
        icon: Lock,
      },
      {
        code: "7.4.2",
        title: "Data subject rights",
        status: "Covered",
        icon: Users,
      },
      {
        code: "7.4.5",
        title: "Retention & disposal proof",
        status: "Evidence missing",
        icon: Database,
      },
      {
        code: "8.2.1",
        title: "Privacy impact verification",
        status: "Needs review",
        icon: ScanSearch,
      },
    ],
  },
  "SOC 2": {
    prompt: "Check access & vulnerability controls against SOC 2 Trust Services.",
    controls: [
      {
        code: "CC6.1",
        title: "Logical access security",
        status: "Covered",
        icon: Lock,
      },
      {
        code: "CC6.2",
        title: "User provisioning & deprovisioning",
        status: "Covered",
        icon: Users,
      },
      {
        code: "CC6.3",
        title: "Privileged role attestation",
        status: "Evidence missing",
        icon: ShieldCheck,
      },
      {
        code: "CC7.1",
        title: "Vulnerability detection & review",
        status: "Needs review",
        icon: ScanSearch,
      },
    ],
  },
  GDPR: {
    prompt: "Map access governance and breach readiness to GDPR Articles.",
    controls: [
      {
        code: "Art. 25",
        title: "Data protection by design",
        status: "Covered",
        icon: Lock,
      },
      {
        code: "Art. 30",
        title: "Records of processing activities",
        status: "Covered",
        icon: Users,
      },
      {
        code: "Art. 32",
        title: "Privileged encryption logs",
        status: "Evidence missing",
        icon: ShieldCheck,
      },
      {
        code: "Art. 33",
        title: "Incident & vulnerability triage",
        status: "Needs review",
        icon: ScanSearch,
      },
    ],
  },
  "India DPDP": {
    prompt: "Align access controls and security safeguards with India DPDP Act.",
    controls: [
      {
        code: "Sec. 4",
        title: "Lawful purpose & access scope",
        status: "Covered",
        icon: Lock,
      },
      {
        code: "Sec. 8(5)",
        title: "Reasonable security safeguards",
        status: "Covered",
        icon: Users,
      },
      {
        code: "Sec. 8(6)",
        title: "Breach reporting evidence",
        status: "Evidence missing",
        icon: ShieldCheck,
      },
      {
        code: "Sec. 8(7)",
        title: "Erasure & vulnerability review",
        status: "Needs review",
        icon: ScanSearch,
      },
    ],
  },
};

function getStatusBadge(status) {
  switch (status) {
    case "Covered":
      return {
        classes: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
        dot: "bg-emerald-500",
      };
    case "Evidence missing":
      return {
        classes: "bg-rose-50 text-rose-700 border-rose-200/80",
        dot: "bg-rose-500",
      };
    case "Needs review":
      return {
        classes: "bg-amber-50 text-amber-700 border-amber-200/80",
        dot: "bg-amber-500",
      };
  }
}

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export default function FrameworksSection() {
  const [selectedFramework, setSelectedFramework] = useState("ISO 27001");

  const activeMapping =
    mappingByFramework[selectedFramework] ?? mappingByFramework["ISO 27001"];

  const coveredCount = activeMapping.controls.filter(
    (c) => c.status === "Covered"
  ).length;

  return (
    <section
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="relative overflow-hidden bg-transparent py-16 sm:py-24"
      id="frameworks"
    >
      {/* Ambient floating glows */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 18, -12, 0],
          y: [0, -14, 10, 0],
          scale: [1, 1.04, 0.98, 1],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-12 left-1/2 -z-0 h-72 w-full max-w-7xl -translate-x-1/2 rounded-full bg-sky-200/45 opacity-55 blur-3xl motion-reduce:transform-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-1/4 bottom-8 -z-0 h-56 w-full max-w-5xl translate-x-1/4 rounded-full bg-emerald-200/35 blur-3xl motion-reduce:opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Compliance Coverage Header & Chips */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_SMOOTH }}
          className="text-center"
        >
          <motion.span
            whileHover={{ scale: 1.04 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-200/70 bg-sky-50/95 px-4 py-1.5 text-[13px] font-bold text-sky-600 shadow-xs backdrop-blur-sm"
          >
            <CheckSquare className="h-4 w-4" /> Compliance coverage
          </motion.span>

          <h2 className="mt-4 mb-3 text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-[42px]">
            Map once, comply with{" "}
            <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
              many
            </span>
          </h2>

          <p className="mx-auto max-w-3xl text-[17px] leading-relaxed text-slate-600">
            A shared control library satisfies overlapping frameworks out of the
            box.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {frameworks.map((f, index) => {
              const isSelected = selectedFramework === f.label;
              const hasLiveDemo = Boolean(mappingByFramework[f.label]);

              return (
                <motion.button
                  key={f.label}
                  type="button"
                  layout
                  aria-pressed={hasLiveDemo ? isSelected : undefined}
                  aria-disabled={!hasLiveDemo || undefined}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.32,
                    delay: index * 0.035,
                    ease: EASE_SMOOTH,
                  }}
                  whileHover={hasLiveDemo ? { y: -3, scale: 1.03 } : undefined}
                  whileTap={hasLiveDemo ? { scale: 0.96 } : undefined}
                  onClick={() => {
                    if (hasLiveDemo) {
                      setSelectedFramework(f.label);
                    }
                  }}
                  className={`relative inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-[14px] font-bold shadow-sm backdrop-blur-md transition-colors ${
                    isSelected
                      ? "border-sky-500 text-white shadow-md shadow-sky-500/25"
                      : hasLiveDemo
                      ? "border-white/85 bg-white/85 text-slate-900 hover:border-sky-400 hover:bg-white"
                      : "border-white/70 bg-white/65 text-slate-700"
                  } ${hasLiveDemo ? "cursor-pointer" : "cursor-default"}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="frameworkActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-sky-600 to-cyan-600"
                    />
                  )}
                  <span className="relative z-10">
                    {f.b && (
                      <b className={isSelected ? "text-sky-100" : "text-sky-600"}>
                        {f.b}
                      </b>
                    )}
                    {f.rest}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* GRC Platform + Audit Assistance & LOKO Live Control Mapping */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_SMOOTH }}
          className="mt-12 grid items-stretch gap-7 rounded-3xl border border-slate-200/85 bg-white/90 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-9 lg:grid-cols-12"
        >
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:pr-3">
            <div>
              <motion.div
                whileHover={{ x: 2 }}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-wider text-sky-700 uppercase"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                GRC PLATFORM + AUDIT ASSISTANCE
              </motion.div>

              <h3 className="mt-4 text-2xl leading-snug font-extrabold tracking-tight text-slate-900 sm:text-[30px]">
                Compliance software — and the experts to pass your audit
              </h3>

              <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                SecMento brings audits, controls, risk, vendors, vulnerabilities
                and privacy into one evidence-backed workspace. And when you want
                hands-on help, our consultants run the audit with you — inside
                the same platform your team keeps afterward.
              </p>

              {/* Core Highlighted Frameworks Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {highlightedFrameworks.map((item) => {
                  const active = selectedFramework === item;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedFramework(item)}
                      className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? "border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-600/25"
                          : "border-slate-200 bg-slate-50/95 text-slate-700 hover:border-sky-300 hover:bg-sky-50/70"
                      }`}
                    >
                      {item}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              <motion.span
                animate={{ rotate: [0, 12, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="shrink-0"
              >
                <Sparkles className="h-4 w-4 text-sky-600" />
              </motion.span>
              <span>
                Click any core framework pill or chip to preview live control
                mapping in LOKO.
              </span>
            </div>
          </div>

          {/* Right Column: Animated LOKO Live Control Mapping Card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-950 p-5 text-white shadow-xl ring-1 ring-white/5 sm:p-6">
              <div>
                {/* Header bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                      LOKO · LIVE CONTROL MAPPING
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                      {coveredCount}/{activeMapping.controls.length} covered
                    </span>
                    <motion.span
                      key={selectedFramework}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-md bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200"
                    >
                      {selectedFramework}
                    </motion.span>
                  </div>
                </div>

                {/* Animated Prompt & Mapped Controls */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedFramework}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                    className="mt-4"
                  >
                    <div className="rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-sm font-medium text-slate-100 italic">
                      “{activeMapping.prompt}”
                    </div>

                    <div className="mt-3.5 space-y-2">
                      {activeMapping.controls.map((ctrl, idx) => {
                        const Icon = ctrl.icon;
                        const badge = getStatusBadge(ctrl.status);

                        return (
                          <motion.div
                            key={ctrl.code}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.24,
                              delay: idx * 0.055,
                              ease: EASE_SMOOTH,
                            }}
                            whileHover={{ x: 4 }}
                            className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition-colors hover:border-sky-400/35 hover:bg-white/[0.09]"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <Icon className="h-4 w-4 shrink-0 text-sky-400 transition-transform duration-200 group-hover:scale-110" />
                              <span className="shrink-0 font-mono text-xs font-bold text-sky-300">
                                {ctrl.code}
                              </span>
                              <span className="truncate text-sm font-medium text-slate-100">
                                {ctrl.title}
                              </span>
                            </div>

                            <span
                              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.classes}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                              />
                              {ctrl.status}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Human-in-the-loop footer */}
              <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5 text-xs text-slate-300">
                <UserCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Suggestions only — a human approves before anything is marked
                  compliant.
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
