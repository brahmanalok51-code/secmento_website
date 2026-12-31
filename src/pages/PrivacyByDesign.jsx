import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function PrivacyByDesign() {
  return (
    <ModuleDetailLayout
      theme="compliance"
      activeHref="/privacy-by-design.html"
      title="Privacy by Design (GDPR & DPDP)"
      subtitle="GDPR & India DPDP, end to end"
      badge="NEW"
      description="A complete privacy program scoped to GDPR and India's DPDP Act, with ISO 27701 and SOC 2 control mapping — so privacy sits inside the same evidence-backed workspace as the rest of your compliance."
      items={[
        "Data-subject requests (DSAR) with a statutory clock & secure release",
        "Records of Processing (RoPA) and a live Data Inventory",
        "DPIA with risk scoring and review workflow",
        "International transfers with SCCs / TIA and DPDP restricted-country checks",
        "Consent register, framework assessments and vendor privacy reviews",
        "Breach handling that opens an incident and tracks regulator notification",
      ]}
      outcome="A defensible privacy program"
    />
  );
}
