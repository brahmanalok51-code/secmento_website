import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function FrameworkManagement() {
  return (
    <ModuleDetailLayout
      theme="compliance"
      activeHref="/framework-management.html"
      title="Framework Management"
      subtitle="ISO, SOC 2, GDPR, DPDP — one library"
      description="Run every framework from one shared control library. Satisfy overlapping requirements across ISO 27001, ISO 27701, SOC 2, GDPR and India's DPDP Act without duplicating spreadsheets."
      items={[
        "One shared control library across frameworks",
        "Coverage for ISO 27001, ISO 27701, SOC 2, GDPR, DPDP",
        "Cross-framework gap detection",
        "LOKO-suggested mappings, human-approved",
      ]}
      outcome="One effort, many frameworks"
    />
  );
}
