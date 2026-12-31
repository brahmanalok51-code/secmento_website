import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function ControlMapping() {
  return (
    <ModuleDetailLayout
      theme="governance"
      activeHref="/control-mapping.html"
      title="Control Mapping"
      subtitle="One control, many frameworks"
      description="Define a control once and reuse it across every framework. A shared library links each control to the matching clauses, so overlapping requirements are satisfied without duplicate work."
      items={[
        "Cross-framework reuse (ISO 27001, ISO 27701, SOC 2, GDPR, DPDP)",
        "Gap detection across all mapped frameworks at once",
        "LOKO suggests mappings; a reviewer approves them",
      ]}
      outcome="One effort, many frameworks"
    />
  );
}
