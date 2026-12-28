import React from "react";
import { motion } from "framer-motion";
import { PlusSquare, Check } from "lucide-react";

const checks = [
  "Continuous control monitoring, not point-in-time",
  "Versioned evidence with a full audit trail",
  "AI that assists — a human always approves",
];

export default function WhySecMentoSection() {
  return (
    <section
      className="py-20"
      id="platform"
      style={{ background: "linear-gradient(180deg, #f7fbff, #fff)" }}
    >
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-[1fr_1.05fr] gap-12 items-center -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full mb-4">
            <PlusSquare className="w-4 h-4" /> Why SecMento
          </span>
          <h3 className="text-[30px] font-extrabold tracking-tight leading-tight mb-3.5">
            Replace spreadsheets &amp; silos with{" "}
            <span className="text-sky-600">one source of truth</span>
          </h3>
          <p className="text-[15.5px] text-slate-500 mb-4 leading-relaxed">
            Modern teams run GRC across brittle spreadsheets, slow portals and
            disconnected tools. SecMento brings the full lifecycle into a single,
            evidence-backed workspace built for clarity, speed and long-term
            reliability.
          </p>
          <ul className="space-y-2.5 mt-2">
            {checks.map((text) => (
              <li
                key={text}
                className="flex items-start gap-2.5 text-[15px] font-semibold text-slate-900"
              >
                <span className="w-[22px] h-[22px] rounded-full bg-sky-50 text-sky-600 grid place-items-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-[20px] border border-slate-100 bg-white shadow-[0_30px_60px_-28px_rgba(15,23,42,0.35)] overflow-hidden"
        >
          <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#f1f5fb] border-b border-slate-100">
            <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
            <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
            <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
            <span className="ml-2 text-[11.5px] font-bold text-slate-500">
              app.secmento.com/dashboard
            </span>
          </div>
          <div className="p-4 bg-[#f7fafd] min-h-[255px]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[13.5px] font-extrabold">
                Compliance overview
              </span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600">
                ● Live monitoring
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 mb-3">
              <div className="bg-white border border-slate-100 rounded-xl p-2.5">
                <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">
                  Controls
                </div>
                <div className="text-xl font-extrabold mt-0.5">312</div>
              </div>
              <div className="bg-white border border-slate-100 rounded-xl p-2.5">
                <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">
                  Passing
                </div>
                <div className="text-xl font-extrabold mt-0.5 text-emerald-600">
                  94%
                </div>
              </div>
              <div className="bg-white border border-slate-100 rounded-xl p-2.5">
                <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">
                  Open risks
                </div>
                <div className="text-xl font-extrabold mt-0.5 text-amber-600">
                  7
                </div>
              </div>
            </div>
            <div className="bg-white border border-slate-100 rounded-xl p-3">
              <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wide mb-2">
                Control health · 7 months
              </div>
              <div className="flex items-end gap-2 h-[72px]">
                {[48, 60, 54, 72, 84, 78, 94].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-sky-600 to-sky-400"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
