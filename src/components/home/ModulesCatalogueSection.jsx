import React from "react";
import { motion } from "framer-motion";
import {
  Folder,
  Check,
  LayoutGrid,
  RefreshCw,
  ClipboardList,
  CheckSquare,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  Award,
  ShieldAlert,
  Users,
  GraduationCap,
  Mail,
  Link2,
  Monitor,
  Layout,
  Lock,
  Clock,
  Layers,
  MinusCircle,
  ListChecks,
  User,
  BarChart3,
} from "lucide-react";

const CheckItem = ({ text }) => (
  <li className="flex items-start gap-2.5 text-[15px] font-semibold text-slate-900">
    <span className="w-[22px] h-[22px] rounded-full bg-sky-50 text-sky-600 grid place-items-center shrink-0 mt-0.5">
      <Check className="w-3.5 h-3.5 stroke-[3]" />
    </span>
    <span>{text}</span>
  </li>
);

const modulesMap = [
 
  { icon: <ClipboardList className="w-[18px] h-[18px]" />, bg: "bg-teal-50 text-teal-600", title: "Policy Management", desc: "Author, version & attest." },
  { icon: <AlertTriangle className="w-[18px] h-[18px]" />, bg: "bg-red-50 text-red-600", title: "Risk Register", desc: "Score, treat & track." },
  { icon: <Check className="w-[18px] h-[18px]" />, bg: "bg-teal-50 text-teal-600", title: "Internal Audits", desc: "Plan, evidence & findings." },
  { icon: <Award className="w-[18px] h-[18px]" />, bg: "bg-sky-50 text-sky-600", title: "External Audits", desc: "Certification support." },
  { icon: <Users className="w-[18px] h-[18px]" />, bg: "bg-sky-50 text-sky-600", title: "Access Reviews", desc: "Periodic certification." },
  { icon: <Monitor className="w-[18px] h-[18px]" />, bg: "bg-teal-50 text-teal-600", title: "Endpoints / DLP", desc: "Device posture & data loss." },
  { icon: <Lock className="w-[18px] h-[18px]" />, bg: "bg-amber-50 text-amber-600", title: "Evidence Vault", desc: "Secure, versioned evidence." },
  { icon: <Clock className="w-[18px] h-[18px]" />, bg: "bg-sky-50 text-sky-600", title: "Audit Trail", desc: "Immutable activity log." },

];

export default function ModulesCatalogueSection() {
  return (
    <section
      className="py-20"
      id="catalogue"
      style={{ background: "linear-gradient(180deg, #f7fbff, #fff)" }}
    >
      <div className="max-w-[1120px] mx-auto px-5">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full">
            <Folder className="w-4 h-4" /> Module coverage · Product catalogue
          </span>
          <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-slate-900 mt-4 mb-3">
            Depth in every pillar of <span className="text-sky-600">GRC</span>
          </h2>
          <p className="text-[16.5px] text-slate-500 max-w-[620px] mx-auto">
            A tour of the core modules — each with its own workflows, evidence and reporting.
          </p>
        </div>

        {/* CCM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid lg:grid-cols-[1fr_1.08fr] gap-12 items-center mt-12"
        >
          <div>
            <div className="text-[12.5px] font-extrabold tracking-wider uppercase text-sky-600">
              Compliance &amp; audit
            </div>
            <h3 className="text-[25px] font-extrabold tracking-tight mt-2 mb-3">
              Continuous Controls Monitoring
            </h3>
            <p className="text-[15px] text-slate-500 mb-4">
              Turn a static control list into a living program. SecMento re-tests
              controls on a schedule, shows live pass/fail status, and surfaces
              drift before it becomes a finding.
            </p>
            <ul className="space-y-2.5">
              <CheckItem text="Automated & manual control tests" />
              <CheckItem text="Shared mapping library across frameworks" />
              <CheckItem text="Missing evidence never counts as pass" />
            </ul>
          </div>
          <div className="rounded-[20px] border border-slate-100 bg-white shadow-[0_30px_60px_-28px_rgba(15,23,42,0.35)] overflow-hidden">
            <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#f1f5fb] border-b border-slate-100">
              <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
              <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
              <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
              <span className="ml-2 text-[11.5px] font-bold text-slate-500">
                Controls · CCM
              </span>
            </div>
            <div className="p-4 bg-[#f7fafd]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[13.5px] font-extrabold">Control health</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600">
                  94% passing
                </span>
              </div>
              <div className="grid sm:grid-cols-[100px_1fr] gap-4 items-center">
                <div
                  className="w-[92px] h-[92px] rounded-full grid place-items-center mx-auto"
                  style={{ background: "conic-gradient(#16a34a 0 78%, #e5edf6 78% 100%)" }}
                >
                  <div className="w-[66px] h-[66px] rounded-full bg-white grid place-items-center font-extrabold text-[18px]">
                    94%
                  </div>
                </div>
                <div className="space-y-1.5">
                  {[
                    { code: "AC-2", nm: "Access provisioning", st: "Pass", cls: "bg-emerald-50 text-emerald-600" },
                    { code: "CP-9", nm: "Backup restoration", st: "Pass", cls: "bg-emerald-50 text-emerald-600" },
                    { code: "RA-5", nm: "Vuln scan cadence", st: "Review", cls: "bg-amber-50 text-amber-600" },
                    { code: "SI-4", nm: "Log monitoring", st: "Fail", cls: "bg-red-50 text-red-600" },
                  ].map((r) => (
                    <div key={r.code} className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-3 py-2 text-[11.5px]">
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-600">{r.code}</span>
                      <span className="flex-1 font-semibold">{r.nm}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${r.cls}`}>{r.st}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TPRM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid lg:grid-cols-[1.08fr_1fr] gap-12 items-center mt-14"
        >
          <div className="rounded-[20px] border border-slate-100 bg-white shadow-[0_30px_60px_-28px_rgba(15,23,42,0.35)] overflow-hidden order-2 lg:order-1">
            <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#f1f5fb] border-b border-slate-100">
              <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
              <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
              <i className="w-2.5 h-2.5 rounded-full bg-[#cfd9e8]" />
              <span className="ml-2 text-[11.5px] font-bold text-slate-500">
                Vendors · TPRM
              </span>
            </div>
            <div className="p-4 bg-[#f7fafd]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[13.5px] font-extrabold">Vendor inventory</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-600">42 vendors</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 mb-3">
                <div className="bg-white border border-slate-100 rounded-xl p-2.5"><div className="text-[9px] text-slate-500 font-bold uppercase">Critical</div><div className="text-xl font-extrabold text-red-600">6</div></div>
                <div className="bg-white border border-slate-100 rounded-xl p-2.5"><div className="text-[9px] text-slate-500 font-bold uppercase">High</div><div className="text-xl font-extrabold text-amber-600">11</div></div>
                <div className="bg-white border border-slate-100 rounded-xl p-2.5"><div className="text-[9px] text-slate-500 font-bold uppercase">Active</div><div className="text-xl font-extrabold text-teal-600">38</div></div>
              </div>
              {[
                { nm: "AWS — Cloud hosting", t: "Critical", cls: "bg-red-50 text-red-600" },
                { nm: "Zoho — CRM", t: "High", cls: "bg-amber-50 text-amber-600" },
                { nm: "Freshworks — Support", t: "Low", cls: "bg-sky-50 text-sky-600" },
              ].map((v) => (
                <div key={v.nm} className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-3 py-2 mb-1.5 text-[11.5px]">
                  <span className="flex-1 font-semibold">{v.nm}</span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${v.cls}`}>{v.t}</span>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600">Active</span>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-[12.5px] font-extrabold tracking-wider uppercase text-sky-600">
              Third-party risk
            </div>
            <h3 className="text-[25px] font-extrabold tracking-tight mt-2 mb-3">
              Vendor management &amp; TPRM
            </h3>
            <p className="text-[15px] text-slate-500 mb-4">
              Manage third-party risk end to end — onboard, assess, score and
              continuously monitor every vendor, with residual risk tracked to
              closure.
            </p>
            <ul className="space-y-2.5">
              <CheckItem text="Risk-tiered vendor inventory & profiles" />
              <CheckItem text="Questionnaires, scoring & inherent vs residual risk" />
              <CheckItem text="Risk treatment, remediation & reassessment" />
            </ul>
          </div>
        </motion.div>

        {/* FULL MODULE MAP */}
        <div className="text-center mt-20">
          <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full">
            <LayoutGrid className="w-4 h-4" /> Full module coverage
          </span>
          <h2 className="text-[28px] font-extrabold tracking-tight text-slate-900 mt-4">
            20+ modules, <span className="text-sky-600">one platform</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {modulesMap.map((m, idx) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
              whileHover={{ y: -3 }}
              className="border border-slate-100 rounded-[18px] p-5 bg-white hover:shadow-md transition-all"
            >
              <div className={`w-[38px] h-[38px] rounded-[11px] grid place-items-center mb-2.5 ${m.bg}`}>
                {m.icon}
              </div>
              <h4 className="text-[14px] font-extrabold">{m.title}</h4>
              <p className="text-[12px] text-slate-500 mt-0.5">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
