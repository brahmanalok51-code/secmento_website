import React from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  RefreshCw,
  CheckSquare,
  FileText,
  Clock,
  Users,
  Link2,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const capabilities = [
  { icon: <RefreshCw className="w-5 h-5" />, title: "Continuous controls monitoring", desc: "Automated checks re-test controls and flag drift in real time." },
  { icon: <CheckSquare className="w-5 h-5" />, title: "Framework mapping", desc: "One control satisfies many frameworks via a shared library." },
  { icon: <FileText className="w-5 h-5" />, title: "Evidence vault", desc: "Versioned, access-controlled evidence tied to each requirement." },
  { icon: <Clock className="w-5 h-5" />, title: "Trust Center & deliverables", desc: "A live, shareable posture with a customer portal and status pages." },
  { icon: <Users className="w-5 h-5" />, title: "Approval workflows", desc: "L1/L2 chains, CAB reviews and change-freeze windows." },
  { icon: <Link2 className="w-5 h-5" />, title: "Integrations & ITSM sync", desc: "Two-way sync with Jira, ServiceNow, Freshservice & webhooks." },
  { icon: <TrendingUp className="w-5 h-5" />, title: "Dashboards & reports", desc: "Executive dashboards and export-ready auditor reports." },
  { icon: <Sparkles className="w-5 h-5" />, title: "AI assistant (LOKO)", desc: "Drafts policies, maps controls & auto-fills questionnaires." },
];

export default function CapabilitiesSection() {
  return (
    <section className="py-16 -mt-15">
      <div className="max-w-[1120px] mx-auto px-5 text-center">
        <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full">
          <LayoutGrid className="w-4 h-4" /> Platform capabilities
        </span>
        <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-slate-900 mt-4 mb-3">
          Everything a GRC team needs,{" "}
          <span className="text-sky-600">built in</span>
        </h2>
        <p className="text-[16.5px] text-slate-500 max-w-[620px] mx-auto">
          A connected set of capabilities that work across every module and tenant.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 text-left">
          {capabilities.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
              className="audit-depth-card border border-slate-100 rounded-[18px] p-5 bg-white hover:shadow-md transition-all"
            >
              <div className="w-[42px] h-[42px] rounded-xl grid place-items-center mb-3 bg-sky-50 text-sky-600">
                {c.icon}
              </div>
              <h4 className="text-[15px] font-extrabold mb-1">{c.title}</h4>
              <p className="text-[13px] text-slate-500 leading-relaxed">
                {c.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
