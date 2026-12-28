import React from "react";
import { motion } from "framer-motion";
import { Link2, Cloud, Bug, Users } from "lucide-react";

const integrations = [
  { b: "AWS", rest: "" },
  { b: "Microsoft", rest: " Azure" },
  { b: "Google", rest: " Workspace" },
  { b: "", rest: "Google Cloud" },
  { b: "", rest: "Microsoft 365" },
  { b: "", rest: "Jira" },
  { b: "", rest: "ServiceNow" },
  { b: "", rest: "Freshservice" },
  { b: "", rest: "Webhooks" },
];

const cards = [
  {
    icon: <Cloud className="w-6 h-6" />,
    bg: "bg-sky-50 text-sky-600",
    title: "Cloud posture monitoring",
    desc: "Continuously check AWS, Azure and GCP configurations against your controls and flag drift the moment it happens.",
  },
  {
    icon: <Bug className="w-6 h-6" />,
    bg: "bg-red-50 text-red-600",
    title: "Vulnerability detection",
    desc: "Ingest vulnerability and misconfiguration findings from connected platforms and route them straight to remediation.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    bg: "bg-teal-50 text-teal-600",
    title: "Identity & workspace sync",
    desc: "Pull users and access from Google Workspace & Microsoft 365 to power access reviews and joiner-mover-leaver checks.",
  },
];

export default function IntegrationsSection() {
  return (
    <section className="py-16" id="integrations">
      <div className="max-w-[1120px] mx-auto px-5 text-center">
        <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full">
          <Link2 className="w-4 h-4" /> Integrations · Continuous monitoring
        </span>
        <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-slate-900 mt-4 mb-3">
          Connect your cloud — detect risk{" "}
          <span className="text-sky-600">continuously</span>
        </h2>
        <p className="text-[16.5px] text-slate-500 max-w-[620px] mx-auto">
          SecMento integrates with your cloud and productivity platforms to pull
          configuration, posture and vulnerability signals automatically — so
          control status and findings stay live, with no manual uploads.
        </p>

        <div className="flex flex-wrap gap-2.5 justify-center mt-7">
          {integrations.map((item) => (
            <span
              key={item.b + item.rest}
              className="text-[14px] font-bold text-slate-900 border border-slate-200 rounded-full px-5 py-2 bg-white"
            >
              {item.b && <b className="text-sky-600">{item.b}</b>}
              {item.rest}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-9 text-left">
          {cards.map((v, idx) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="border border-slate-100 rounded-[22px] p-7 bg-white shadow-[0_10px_30px_-24px_rgba(15,23,42,0.3)] hover:shadow-[0_14px_40px_-22px_rgba(15,23,42,0.28)] transition-all"
            >
              <div className={`w-[52px] h-[52px] rounded-[15px] grid place-items-center mb-4 ${v.bg}`}>
                {v.icon}
              </div>
              <h3 className="text-[18px] font-extrabold mb-1.5">{v.title}</h3>
              <p className="text-[14.5px] text-slate-500">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
