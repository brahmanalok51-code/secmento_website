import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function PolicyManagement() {
  return (
    <ModuleDetailLayout
      theme="governance"
      activeHref="/policy-management.html"
      title="Policy Management"
      subtitle="Author, map and attest policies"
      description="Author, version and publish policies, map them to the controls they support, and track employee attestations — with LOKO available to draft and refine the wording."
      items={[
        "Drafting & version control",
        "Review / approval workflow",
        "Employee attestation tracking",
        "Mapped to the controls they support",
      ]}
      outcome="Policies that stay current and mapped"
    />
  );
}
