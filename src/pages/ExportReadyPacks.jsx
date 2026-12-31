import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function ExportReadyPacks() {
  return (
    <ModuleDetailLayout
      theme="audit"
      activeHref="/export-ready-packs.html"
      title="Export-Ready Packs"
      subtitle="Auditor packs in one click"
      description="Generate clean, structured evidence packs for an auditor in one click, so a request that used to take days of collation is answered in minutes."
      items={[
        "One-click PDF / ZIP export",
        "Scoped to a framework, audit or date range",
        "Includes evidence, status and sign-offs",
      ]}
      outcome="Fast, self-contained handovers"
    />
  );
}
