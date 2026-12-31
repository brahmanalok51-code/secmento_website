import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function ItCyberRisk() {
  return (
    <ModuleDetailLayout
      theme="risk"
      activeHref="/it-cyber-risk.html"
      title="IT & Cyber Risk"
      subtitle="Technical risk, in one place"
      description="Vulnerability management with cloud posture built in — so technical risk flows into the same workspace as your controls and findings."
      items={[
        "Vulnerability scanning for assets & web apps",
        "Cloud posture (CSPM) across AWS, Azure & GCP",
        "Severity-based SLAs with escalation",
        "Findings routed to remediation and linked to controls",
      ]}
      outcome="Technical risk, managed and linked"
    />
  );
}
