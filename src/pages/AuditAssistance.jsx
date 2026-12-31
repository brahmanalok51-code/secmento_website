import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function AuditAssistance() {
  return (
    <ModuleDetailLayout
      theme="audit"
      activeHref="/audit-assistance.html"
      title="Audit Assistance"
      subtitle="The experts, inside your platform"
      badge="SERVICE"
      description="Beyond the software, our security & compliance consultants help you scope, remediate, run internal audits and get certified — working inside the same SecMento workspace your team keeps afterward."
      items={[
        "Gap assessment to certification support",
        "Internal audit as a service",
        "Work done inside your SecMento tenant",
        "Liaison with your certification body / CPA",
      ]}
      outcome="You keep the platform and evidence afterward"
    />
  );
}
