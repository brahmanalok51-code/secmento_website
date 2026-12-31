import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  ClipboardCheck,
  Lock,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const PRODUCT_SECTIONS = [
  {
    id: "governance",
    eyebrow: "GOVERNANCE",
    title: "Governance",
    icon: ShieldCheck,
    accentDot: "bg-sky-600",
    accentRing: "hover:border-sky-300/90",
    accentGlow: "from-sky-500/12 via-cyan-500/5 to-transparent",
    linkColor: "text-sky-700 group-hover:text-sky-800",
    cards: [
      {
        title: "Internal Controls (CCM)",
        description:
          "Instead of checking controls once a year, SecMento re-tests them on a schedule — combining automated signals from your connected tools with manual checks.",
        href: "/internal-controls-ccm.html",
      },
      {
        title: "Policy Management",
        description:
          "Author, version and publish policies, map them to the controls they support, and track employee attestations.",
        href: "/policy-management.html",
      },
      {
        title: "Control Mapping",
        description:
          "Define a control once and reuse it across every framework. A shared library links each control to the matching clauses.",
        href: "/control-mapping.html",
      },
      {
        title: "Access Reviews",
        description:
          "Run periodic access-certification campaigns with clear owner accountability, so you can prove who had access to what.",
        href: "/access-reviews.html",
      },
      {
        title: "Governance Dashboard",
        description:
          "A single, board-ready view of compliance health across every team. SecMento surfaces drift early so remediation stays on track.",
        href: "/governance-dashboard.html",
      },
    ],
  },
  {
    id: "risk",
    eyebrow: "RISK",
    title: "Risk",
    icon: AlertTriangle,
    accentDot: "bg-indigo-600",
    accentRing: "hover:border-indigo-300/90",
    accentGlow: "from-indigo-500/12 via-sky-500/5 to-transparent",
    linkColor: "text-indigo-700 group-hover:text-indigo-800",
    cards: [
      {
        title: "Risk Register & Treatment",
        description:
          "A living register where risks are identified, scored on likelihood and impact, assigned an owner and a treatment.",
        href: "/risk-register-treatment.html",
      },
      {
        title: "Business Impact Analysis (BIA)",
        description:
          "Rank business processes by how critical they are and how quickly they must recover, so continuity planning and risk treatment stay focused.",
        href: "/business-impact-analysis.html",
        badge: "NEW",
        badgeStyle:
          "bg-sky-50 text-sky-700 border-sky-200/90",
      },
      {
        title: "IT & Cyber Risk",
        description:
          "Vulnerability management with cloud posture built in — so technical risk flows into the same workspace as your controls.",
        href: "/it-cyber-risk.html",
      },
      {
        title: "Third-Party Risk (TPRM)",
        description:
          "Your vendors are part of your attack surface and your compliance scope. SecMento tracks each one from onboarding through continuous monitoring.",
        href: "/third-party-risk.html",
        badge: "NEW",
        badgeStyle:
          "bg-sky-50 text-sky-700 border-sky-200/90",
      },
    ],
  },
  {
    id: "compliance",
    eyebrow: "COMPLIANCE",
    title: "Compliance",
    icon: FileCheck2,
    accentDot: "bg-emerald-600",
    accentRing: "hover:border-emerald-300/90",
    accentGlow: "from-emerald-500/12 via-teal-500/5 to-transparent",
    linkColor: "text-emerald-700 group-hover:text-emerald-800",
    cards: [
      {
        title: "Framework Management",
        description:
          "Run every framework from one shared control library. Satisfy overlapping requirements across ISO 27001, ISO 27701, SOC 2, and more.",
        href: "/framework-management.html",
      },
      {
        title: "Evidence Vault",
        description:
          "A single, versioned home for every piece of evidence, access-controlled and tied to the requirement it supports.",
        href: "/evidence-vault.html",
      },
      {
        title: "Privacy by Design (GDPR & DPDP)",
        description:
          "A complete privacy program scoped to GDPR and India's DPDP Act, with ISO 27701 and SOC 2 control mapping.",
        href: "/privacy-by-design.html",
        badge: "NEW",
        badgeStyle:
          "bg-sky-50 text-sky-700 border-sky-200/90",
      },
      {
        title: "Trust Center",
        description:
          "A live, shareable security posture and customer portal — so prospects and customers can see your compliance status.",
        href: "/trust-center.html",
      },
    ],
  },
  {
    id: "audit",
    eyebrow: "AUDIT",
    title: "Audit",
    icon: ClipboardCheck,
    accentDot: "bg-cyan-600",
    accentRing: "hover:border-cyan-300/90",
    accentGlow: "from-cyan-500/12 via-sky-500/5 to-transparent",
    linkColor: "text-cyan-700 group-hover:text-cyan-800",
    cards: [
      {
        title: "Internal & External Audits",
        description:
          "Run the full audit lifecycle in one place — scope the engagement, sample evidence, record findings, and give external auditors a clean walkthrough.",
        href: "/internal-external-audits.html",
      },
      {
        title: "Gap Findings",
        description:
          "Every gap or finding becomes a tracked action with an owner, a due date and a status — followed from the moment it is raised to closure.",
        href: "/gap-findings.html",
      },
      {
        title: "Audit Trail",
        description:
          "An immutable, timestamped activity log across every module records who changed what and when — giving reviewers a defensible history.",
        href: "/audit-trail.html",
      },
      {
        title: "Export-Ready Packs",
        description:
          "Generate clean, structured evidence packs for an auditor in one click, so a request that used to take days is answered in minutes.",
        href: "/export-ready-packs.html",
      },
      {
        title: "Audit Assistance",
        description:
          "Beyond the software, our security & compliance consultants help you scope, remediate, and run internal audits inside your workspace.",
        href: "/audit-assistance.html",
        badge: "SERVICE",
        badgeStyle:
          "bg-emerald-50 text-emerald-700 border-emerald-200/90",
      },
    ],
  },
  {
    id: "security-privacy",
    eyebrow: "SECURITY & PRIVACY",
    title: "Security & Privacy",
    icon: Lock,
    accentDot: "bg-teal-600",
    accentRing: "hover:border-teal-300/90",
    accentGlow: "from-teal-500/12 via-emerald-500/5 to-transparent",
    linkColor: "text-teal-700 group-hover:text-teal-800",
    cards: [
      {
        title: "Vulnerability & Cloud Security",
        description:
          "Vulnerability management with cloud posture built in — scan assets and web apps and pull cloud posture from AWS, Azure, and GCP.",
        href: "/vulnerability-cloud-security.html",
      },
      {
        title: "Zero-Trust Verification",
        description:
          "Validate role-based access, encryption standards and third-party vendor compliance in one unified security audit workflow.",
        href: "/zero-trust-verification.html",
      },
      {
        title: "Privacy by Design (GDPR & DPDP)",
        description:
          "A complete privacy program scoped to GDPR and India's DPDP Act, with ISO 27701 and SOC 2 control mapping.",
        href: "/privacy-by-design.html",
        badge: "NEW",
        badgeStyle:
          "bg-sky-50 text-sky-700 border-sky-200/90",
      },
      {
        title: "Incident Management (ITSM)",
        description:
          "ITSM incident management with priority, SLA and status — including data-breach handling with regulator-notification tracking.",
        href: "/incident-management-itsm.html",
      },
      {
        title: "Integrations",
        description:
          "Read-only API connectors pull configuration, posture and identity signals automatically, so control status stays live.",
        href: "/integrations.html",
      },
    ],
  },
];

export default function ProductCatalogSections() {
  return (
    <div
      style={{ fontFamily: "'Figtree', sans-serif" }}
      className="relative bg-gradient-to-b from-white via-sky-50/35 to-white py-16 sm:py-24 mt-30"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20 sm:space-y-24">
        {PRODUCT_SECTIONS.map((section) => {
          const SectionIcon = section.icon;

          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-36 sm:scroll-mt-40"
            >
              {/* Section Header */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mb-8 flex flex-col gap-2"
              >
                <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.16em] uppercase text-sky-800">
                  <span className={`w-2 h-2 rounded-full ${section.accentDot}`} />
                  <SectionIcon className="w-3.5 h-3.5 text-sky-700" />
                  <span>{section.eyebrow}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  {section.title}
                </h2>
              </motion.div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.cards.map((card, idx) => (
                  <motion.a
                    key={`${section.id}-${card.title}`}
                    href={card.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.06, 0.24),
                      ease: EASE,
                    }}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.99 }}
                    className={`group relative rounded-2xl bg-white/95 border border-slate-200/90 ${section.accentRing} p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.14)] hover:shadow-[0_20px_44px_-16px_rgba(2,132,199,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                  >
                    {/* Subtle Hover Gradient Overlay */}
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${section.accentGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg sm:text-[19px] font-bold tracking-tight text-slate-900 leading-snug">
                          {card.title}
                        </h3>
                        {card.badge && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wider uppercase border ${card.badgeStyle}`}
                          >
                            {card.badge}
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div
                      className={`relative z-10 mt-6 pt-2 inline-flex items-center gap-1.5 text-sm font-semibold ${section.linkColor} transition-colors`}
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
