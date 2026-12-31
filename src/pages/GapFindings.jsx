import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function GapFindings() {
  return (
    <ModuleDetailLayout
      theme="audit"
      activeHref="/gap-findings.html"
      title="Gap Findings"
      subtitle="Finding to verified closure"
      description="Every gap or finding becomes a tracked action with an owner, a due date and a status — followed from the moment it's raised all the way to verified closure with evidence."
      items={[
        "Owner, due date & current status on every gap",
        "Root-cause notes and remediation steps",
        "Verified closure, backed by evidence",
      ]}
      outcome="Nothing falls through the cracks"
    />
  );
}
