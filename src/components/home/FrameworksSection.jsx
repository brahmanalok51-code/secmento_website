import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  UserCheck,
  Users,
  Lock,
  ScanSearch,
  Database,
  Layers,
} from "lucide-react";

const frameworks = [
  { b: "ISO", rest: " 27001", label: "ISO 27001" },
  { b: "ISO", rest: " 27701", label: "ISO 27701" },
  { b: "SOC", rest: " 2", label: "SOC 2" },
  { b: "", rest: "GDPR", label: "GDPR" },
  { b: "India DPDP", rest: "", label: "India DPDP" },
  { b: "+35 More", rest: "", label: "+35 More" },
];

const highlightedFrameworks = [
  "ISO 27001",
  "ISO 27701",
  "SOC 2",
  "GDPR",
  "India DPDP",
  "+35 More",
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
        classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
        dot: "bg-emerald-500",
      };
    case "Evidence missing":
      return {
        classes: "bg-rose-50 text-rose-700 border-rose-200",
        dot: "bg-rose-500",
      };
    case "Needs review":
    default:
      return {
        classes: "bg-amber-50 text-amber-700 border-amber-200",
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
  const totalCount = activeMapping.controls.length;
  const coveragePct = Math.round((coveredCount / totalCount) * 100);

  return (
    <section
      id="frameworks"
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="relative overflow-hidden pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-10 lg:pb-18 bg-gradient-to-b from-slate-50 via-white to-sky-50/40"
    >
      {/* Subtle Top Border Accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Clean Editorial Header + Framework Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-8 border-b border-slate-200/80"
        >
          <div className="text-left max-w-xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-tight text-slate-900 leading-[1.16]">
              Map once, comply with{" "}
              <span className="text-sky-600">many</span>
            </h2>
            <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-slate-600">
              A shared control library satisfies overlapping frameworks out of
              the box.
            </p>
          </div>

          {/* Segmented Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-slate-100/80 p-1 w-fit">
            {frameworks.map((f) => {
              const isSelected = selectedFramework === f.label;
              const hasLiveDemo = Boolean(mappingByFramework[f.label]);

              return (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={hasLiveDemo ? isSelected : undefined}
                  aria-disabled={!hasLiveDemo || undefined}
                  onClick={() => {
                    if (hasLiveDemo) setSelectedFramework(f.label);
                  }}
                  className={`relative rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? "text-slate-900"
                      : hasLiveDemo
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-slate-400 cursor-default"
                  } ${hasLiveDemo ? "cursor-pointer" : "cursor-default"}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="frameworkActiveTab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm border border-slate-200/70"
                    />
                  )}
                  <span className="relative z-10">
                    {f.b && (
                      <b className={isSelected ? "text-sky-600" : "font-semibold"}>
                        {f.b}
                      </b>
                    )}
                    {f.rest}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Split Layout (No Heavy Outer Box) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE_SMOOTH }}
          className="mt-8 grid items-start gap-8 lg:gap-12 lg:grid-cols-12"
        >
          {/* Left Column: Clean Editorial Info */}
          <div className="lg:col-span-5 flex flex-col justify-between pt-1">
            <div className="inline-flex w-fit items-center gap-2 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-sky-700 uppercase">
              <Layers className="h-3.5 w-3.5 text-sky-600" />
              GRC PLATFORM + AUDIT ASSISTANCE
            </div>

            <h3 className="mt-4 text-xl sm:text-2xl lg:text-[26px] leading-[1.26] font-semibold tracking-tight text-slate-900">
              Compliance software and the experts to pass your audit
            </h3>

            <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-slate-600">
              SecMento brings audits, controls, risk, vendors, vulnerabilities
              and privacy into one evidence-backed workspace. And when you want
              hands-on help, our consultants run the audit with you inside the
              same platform your team keeps afterward.
            </p>

            {/* Clean Framework Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {highlightedFrameworks.map((item) => {
                const hasLiveDemo = Boolean(mappingByFramework[item]);
                const active = selectedFramework === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={hasLiveDemo ? active : undefined}
                    aria-disabled={!hasLiveDemo || undefined}
                    onClick={() => {
                      if (hasLiveDemo) setSelectedFramework(item);
                    }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                        : hasLiveDemo
                        ? "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:text-sky-700 cursor-pointer"
                        : "border-slate-200/80 bg-slate-50 text-slate-500 cursor-default"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Clean Light-Theme Live Control Mapping Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-28px_rgba(15,23,42,0.16)] overflow-hidden">
              {/* Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 sm:px-6 py-4 bg-slate-50/80 border-b border-slate-200/80">
                <div className="flex items-center gap-2">
                
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] text-slate-700 uppercase">
                    LOKO · LIVE CONTROL MAPPING
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {coveredCount}/{totalCount} covered
                  </span>
                  <motion.span
                    key={selectedFramework}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700"
                  >
                    {selectedFramework}
                  </motion.span>
                </div>
              </div>

              {/* Coverage Progress Line */}
              <div className="h-1 w-full bg-slate-100">
                <motion.div
                  initial={false}
                  animate={{ width: `${coveragePct}%` }}
                  transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                  className="h-full bg-gradient-to-r from-sky-500 to-emerald-500"
                />
              </div>

              {/* Body */}
              <div className="p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedFramework}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  >
                    {/* Prompt Row */}
                    <div className="rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3 text-xs sm:text-sm font-medium text-slate-700 italic">
                      “{activeMapping.prompt}”
                    </div>

                    {/* Control Table Rows */}
                    <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200/80 overflow-hidden">
                      {activeMapping.controls.map((ctrl, idx) => {
                        const Icon = ctrl.icon;
                        const badge = getStatusBadge(ctrl.status);

                        return (
                          <motion.div
                            key={ctrl.code}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.2,
                              delay: idx * 0.04,
                              ease: EASE_SMOOTH,
                            }}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 bg-white px-4 py-3 transition-colors hover:bg-slate-50/90"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sky-600">
                                <Icon className="h-4 w-4" />
                              </div>
                              <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                                {ctrl.code}
                              </span>
                              <span className="truncate text-xs sm:text-sm font-medium text-slate-900">
                                {ctrl.title}
                              </span>
                            </div>

                            <span
                              className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.classes}`}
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

                {/* Footer */}
                <div className="mt-4 flex items-start sm:items-center gap-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <UserCheck className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5 sm:mt-0" />
                  <span>
                    Suggestions only a human approves before anything is marked
                    compliant.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
