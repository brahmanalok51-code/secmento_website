import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function EvidenceVault() {
  return (
    <ModuleDetailLayout
      theme="compliance"
      activeHref="/evidence-vault.html"
      title="Evidence Vault"
      subtitle="Versioned, access-controlled evidence"
      description="A single, versioned home for every piece of evidence, access-controlled and tied to the requirement it supports — so you never chase screenshots across folders and inboxes again."
      items={[
        "Version history with reviewer notes",
        "Role-based access to each item",
        "Linked directly to controls and audits",
      ]}
      outcome="Evidence ready the moment it's asked for"
    />
  );
}
