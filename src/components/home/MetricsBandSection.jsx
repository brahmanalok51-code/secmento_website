import React from "react";
import { motion } from "framer-motion";

const metrics = [
  { n: "20+", l: "Integrated GRC modules" },
  { n: "35+", l: "Frameworks mapped" },
  { n: "1", l: "Source of truth for All Audits" },
  { n: "24/7", l: "Continues Compliance Monitoring" },
];

export default function MetricsBandSection() {
  return (
    <section
      className="py-16 border-y border-slate-100"
      style={{ background: "radial-gradient(900px 400px at 50% 0, #eaf3fe, #fff)" }}
    >
      <div className="max-w-[1120px] mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
        {metrics.map((m, idx) => (
          <motion.div
            key={m.l}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
            className="audit-depth-card rounded-2xl border border-sky-100 bg-white/70 px-4 py-5 shadow-sm"
          >
            <div className="text-[42px] font-extrabold text-sky-600 tracking-tight">
              {m.n}
            </div>
            <div className="text-[14px] text-slate-500 font-semibold mt-1">
              {m.l}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
