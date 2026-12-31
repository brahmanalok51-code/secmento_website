import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function AuditTrail() {
  return (
    <ModuleDetailLayout
      theme="audit"
      activeHref="/audit-trail.html"
      title="Audit Trail"
      subtitle="Defensible, tamper-evident history"
      description="An immutable, timestamped activity log across every module records who changed what and when — giving reviewers a defensible history they can trust."
      items={[
        "Who / what / when on every change",
        "Tamper-evident, append-only history",
        "Available to internal and external reviewers",
      ]}
      outcome="Defensible, dispute-proof records"
    />
  );
}
