import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function RiskRegisterTreatment() {
  return (
    <ModuleDetailLayout
      theme="risk"
      activeHref="/risk-register-treatment.html"
      title="Risk Register & Treatment"
      subtitle="Score, treat and track risk"
      description="A living register where risks are identified, scored on likelihood and impact, assigned an owner and a treatment, and tracked until the residual risk is acceptable."
      items={[
        "Likelihood × impact scoring with a clear heat view",
        "Treatment plans (accept, mitigate, transfer, avoid)",
        "Owners, due dates and reassessment reminders",
        "Links risks to the controls that reduce them",
      ]}
      outcome="A defensible, current risk picture"
    />
  );
}
