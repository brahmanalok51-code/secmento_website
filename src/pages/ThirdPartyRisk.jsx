import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function ThirdPartyRisk() {
  return (
    <ModuleDetailLayout
      theme="risk"
      activeHref="/third-party-risk.html"
      title="Third-Party Risk (TPRM)"
      subtitle="Vendor risk, end to end"
      badge="NEW"
      description="Your vendors are part of your attack surface and your compliance scope. SecMento tracks each one from onboarding through continuous monitoring, with risk followed to closure."
      items={[
        "Risk-tiered vendor inventory with profiles & contacts",
        "Security & privacy questionnaires with scoring",
        "Inherent vs residual risk, tracked over time",
        "Risk treatment, remediation & scheduled reassessment",
        "Vendor privacy assessments linked to your privacy program",
      ]}
      outcome="Residual vendor risk, tracked to closure"
    />
  );
}
