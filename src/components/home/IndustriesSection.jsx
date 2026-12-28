import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Landmark,
  Laptop,
  Radio,
  Plus,
  Factory,
} from "lucide-react";

const industries = [
  {
    id: "bfsi",
    label: "BFSI / Fintech",
    icon: <Landmark className="w-4 h-4" />,
    title: "Audit-ready for regulators, continuously",
    pain: "Banks, NBFCs and fintechs face overlapping mandates and frequent inspections — with heavy penalties for gaps in data protection and vendor oversight.",
    frameworks: ["RBI guidelines", "PCI DSS", "ISO 27001", "India DPDP", "SOC 2"],
    solves: [
      { n: "1", t: "Continuous control evidence", d: "Stay inspection-ready year-round, not just pre-audit." },
      { n: "2", t: "Outsourcing & vendor risk", d: "Track every vendor against RBI outsourcing expectations." },
      { n: "3", t: "DPDP & data-privacy posture", d: "Map privacy controls and prove consent & retention." },
    ],
  },
  {
    id: "saas",
    label: "IT / SaaS",
    icon: <Laptop className="w-4 h-4" />,
    title: "Win enterprise deals with a live Trust Center",
    pain: "SaaS vendors lose deals to security questionnaires and slow SOC 2 / ISO evidence requests. Prospects want proof, fast.",
    frameworks: ["SOC 2", "ISO 27001", "ISO 27701", "GDPR", "CIS v8"],
    solves: [
      { n: "1", t: "Shareable Trust Center", d: "Buyers self-serve your evidence and posture." },
      { n: "2", t: "Questionnaire automation", d: "LOKO drafts answers from your existing evidence." },
      { n: "3", t: "SOC 2 continuous readiness", d: "The Type II window is never a surprise." },
    ],
  },
  {
    id: "telecom",
    label: "Telecom",
    icon: <Radio className="w-4 h-4" />,
    title: "Scale compliance across a complex network",
    pain: "Telecom and messaging providers juggle licensing obligations, CERT-In timelines and large vendor ecosystems across critical infrastructure.",
    frameworks: ["CERT-In", "ISO 27001", "DoT / licence", "India DPDP", "PCI DSS"],
    solves: [
      { n: "1", t: "CERT-In incident timelines", d: "Track and evidence reporting obligations centrally." },
      { n: "2", t: "Vendor & supply-chain risk", d: "Assess a large partner network continuously." },
      { n: "3", t: "Multi-entity reporting", d: "Isolate group companies yet report across them." },
    ],
  },
  {
    id: "health",
    label: "Healthcare",
    icon: <Plus className="w-4 h-4" />,
    title: "Protect patient data, prove it on demand",
    pain: "Hospitals, diagnostics and health-tech handle highly sensitive data under strict privacy rules, with growing ransomware exposure.",
    frameworks: ["HIPAA", "ISO 27001", "India DPDP", "NIST CSF"],
    solves: [
      { n: "1", t: "PHI-focused controls", d: "Map safeguards to HIPAA & DPDP in one set." },
      { n: "2", t: "Access reviews for clinical systems", d: "Certify who can touch patient data." },
      { n: "3", t: "Incident & BIA readiness", d: "Rank critical systems and rehearse recovery." },
    ],
  },
  {
    id: "mfg",
    label: "Manufacturing",
    icon: <Factory className="w-4 h-4" />,
    title: "Secure IT and OT under one program",
    pain: "Manufacturers face converging IT/OT risk, supply-chain scrutiny and customer security requirements across plants and sites.",
    frameworks: ["ISO 27001", "IEC 62443", "NIST CSF", "CIS v8"],
    solves: [
      { n: "1", t: "IT + OT control coverage", d: "One framework across corporate and plant systems." },
      { n: "2", t: "Supplier assessments", d: "Push questionnaires and score the supply chain." },
      { n: "3", t: "Site-level BIA", d: "Prioritise recovery for the most critical lines." },
    ],
  },
  {
    id: "gov",
    label: "Government / PSU",
    icon: <Building2 className="w-4 h-4" />,
    title: "Transparent, accountable, on-prem ready",
    pain: "Public-sector bodies need strong accountability, data-residency control and the ability to run fully on-premise.",
    frameworks: ["CERT-In", "ISO 27001", "India DPDP", "NIST"],
    solves: [
      { n: "1", t: "On-prem deployment", d: "Run entirely within your own data centre." },
      { n: "2", t: "Immutable audit trail", d: "Full accountability for every action." },
      { n: "3", t: "Role-based access", d: "Granular, least-privilege control per department." },
    ],
  },
];

export default function IndustriesSection() {
  const [activeInd, setActiveInd] = useState("bfsi");
  const currentInd = industries.find((i) => i.id === activeInd) || industries[0];

  return (
    <section className="py-16" id="industries">
      <div className="max-w-[1120px] mx-auto px-5">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full">
            <Building2 className="w-4 h-4" /> Use cases by industry
          </span>
          <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-slate-900 mt-4 mb-3">
            Real compliance pressure, solved{" "}
            <span className="text-sky-600">sector by sector</span>
          </h2>
          <p className="text-[16.5px] text-slate-500 max-w-[620px] mx-auto">
            The same platform, tuned to the frameworks and risks each industry actually faces.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mt-8">
          {industries.map((ind) => {
            const isOn = ind.id === activeInd;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveInd(ind.id)}
                className={`inline-flex items-center gap-2 text-[14px] font-bold px-5 py-2.5 rounded-full border transition-all cursor-pointer ${
                  isOn
                    ? "bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-600/30"
                    : "bg-white text-slate-500 border-slate-200 hover:border-sky-300"
                }`}
              >
                {ind.icon}
                {ind.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentInd.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            whileHover={{ y: -3, rotateX: 1, rotateY: -1 }}
            className="audit-depth-card mt-7 grid md:grid-cols-2 border border-slate-100 rounded-[24px] overflow-hidden shadow-[0_14px_40px_-22px_rgba(15,23,42,0.28)]"
          >
            <div
              className="p-9"
              style={{ background: "linear-gradient(160deg, #f5faff, #fff)" }}
            >
              <div className="text-[11.5px] font-extrabold tracking-wider uppercase text-sky-600">
                {currentInd.label}
              </div>
              <h3 className="text-[23px] font-extrabold mt-2 mb-2.5 tracking-tight">
                {currentInd.title}
              </h3>
              <p className="text-[14.5px] text-slate-500 mb-4 leading-relaxed">
                {currentInd.pain}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {currentInd.frameworks.map((fw) => (
                  <span
                    key={fw}
                    className="text-[11.5px] font-bold bg-white border border-slate-200 rounded-full px-3 py-1.5"
                  >
                    {fw}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-9 bg-white border-t md:border-t-0 md:border-l border-slate-100">
              <h4 className="text-[13px] font-extrabold uppercase tracking-wider text-slate-500 mb-4">
                How SecMento helps
              </h4>
              <div className="space-y-4">
                {currentInd.solves.map((s) => (
                  <div key={s.n} className="flex gap-3">
                    <div className="w-[30px] h-[30px] rounded-[9px] bg-sky-50 text-sky-600 grid place-items-center font-extrabold text-[14px] shrink-0">
                      {s.n}
                    </div>
                    <div>
                      <b className="text-[14px] block">{s.t}</b>
                      <span className="text-[13px] text-slate-500">{s.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
