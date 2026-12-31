import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function GovernanceDashboard() {
  return (
    <ModuleDetailLayout
      theme="governance"
      activeHref="/governance-dashboard.html"
      title="Governance Dashboard"
      subtitle="Board-ready compliance health"
      description="A single, board-ready view of compliance health across every team. SecMento surfaces drift early so remediation happens before findings escalate — from a single-entity readiness check to enterprise-wide reviews."
      items={[
        "Live compliance health across teams",
        "Drift surfaced early",
        "Traceable, defensible sign-offs",
        "Enterprise-wide reviews",
      ]}
      outcome="A defensible, board-ready view"
    />
  );
}
