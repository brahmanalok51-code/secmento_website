import React from "react";
import { motion } from "framer-motion";
import { CheckSquare } from "lucide-react";

const frameworks = [
  { b: "ISO", rest: " 27001" },
  { b: "ISO", rest: " 27701" },
  { b: "SOC", rest: " 2" },
  { b: "PCI", rest: " DSS" },
  { b: "", rest: "HIPAA" },
  { b: "", rest: "GDPR" },
  { b: "India DPDP", rest: "" },
  { b: "NIST", rest: " CSF" },
  { b: "CERT-In", rest: "" },
  { b: "", rest: "CIS v8" },
];

export default function FrameworksSection() {
  return (
    <section
      className="relative overflow-hidden bg-transparent py-16"
      id="frameworks"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mx-auto max-w-[1120px] px-5 text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-50/80 px-3.5 py-1.5 text-[13px] font-bold text-sky-600 backdrop-blur-sm">
          <CheckSquare className="h-4 w-4" /> Compliance coverage
        </span>
        <h2 className="mt-4 mb-3 text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-[38px]">
          Map once, comply with <span className="text-sky-600">many</span>
        </h2>
        <p className="mx-auto max-w-[620px] text-[16.5px] text-slate-600">
          A shared control library satisfies overlapping frameworks out of the box.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          {frameworks.map((f) => (
            <motion.span
              key={f.b + f.rest}
              whileHover={{ y: -2, borderColor: "#0284c7" }}
              className="rounded-full border border-white/70 bg-white/75 px-5 py-2 text-[14px] font-bold text-slate-900 shadow-sm backdrop-blur-md transition-colors"
            >
              {f.b && <b className="text-sky-600">{f.b}</b>}
              {f.rest}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
