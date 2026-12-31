import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function InternalExternalAudits() {
  return (
    <ModuleDetailLayout
      theme="audit"
      activeHref="/internal-external-audits.html"
      title="Internal & External Audits"
      subtitle="Run the full audit lifecycle"
      description="Run the full audit lifecycle in one place — scope the engagement, sample evidence, record findings, and give external auditors a clean, read-only walkthrough."
      items={[
        "Audit planning, scheduling & scoping",
        "Evidence sampling with reviewer sign-off",
        "Certification & auditor walkthrough support",
      ]}
      outcome="Shorter, calmer audit cycles"
    />
  );
}
