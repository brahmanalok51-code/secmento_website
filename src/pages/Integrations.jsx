import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function Integrations() {
  return (
    <ModuleDetailLayout
      theme="security-privacy"
      activeHref="/integrations.html"
      title="Integrations"
      subtitle="Connect your cloud, read-only"
      description="Read-only API connectors pull configuration, posture and identity signals automatically, so control status and findings stay live with no manual uploads."
      items={[
        "Cloud posture (CSPM) across AWS, Azure & GCP",
        "Identity & workspace: Google Workspace & Microsoft 365",
        "ITSM: Jira, ServiceNow, Freshservice",
        "Read-only, encrypted in transit",
      ]}
      outcome="Live signals, no manual uploads"
    />
  );
}
