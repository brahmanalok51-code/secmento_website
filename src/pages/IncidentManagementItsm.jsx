import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function IncidentManagementItsm() {
  return (
    <ModuleDetailLayout
      theme="security-privacy"
      activeHref="/incident-management-itsm.html"
      title="Incident Management (ITSM)"
      subtitle="Incidents & breach handling"
      description="ITSM incident management with priority, SLA and status — including data-breach handling with regulator-notification tracking for the GDPR supervisory authority and India's Data Protection Board."
      items={[
        "Incident management with priority, SLA and status",
        "Data-breach handling & regulator-notification tracking",
        "Two-way sync with Jira, ServiceNow and Freshservice",
      ]}
      outcome="Close the loop on incidents"
    />
  );
}
