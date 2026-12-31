import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function BusinessImpactAnalysis() {
  return (
    <ModuleDetailLayout
      theme="risk"
      activeHref="/business-impact-analysis.html"
      title="Business Impact Analysis (BIA)"
      subtitle="Know what matters most"
      badge="NEW"
      description="Rank business processes by how critical they are and how quickly they must recover, so continuity planning and risk treatment focus on what truly matters."
      items={[
        "Process criticality & dependency mapping",
        "Recovery priorities (RTO / RPO context)",
        "Owner sign-off and approval workflow",
      ]}
      outcome="Resilience effort spent where it counts"
    />
  );
}
