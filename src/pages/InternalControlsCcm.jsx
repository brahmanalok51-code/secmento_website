import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function InternalControlsCcm() {
  return (
    <ModuleDetailLayout
      theme="governance"
      activeHref="/internal-controls-ccm.html"
      title="Internal Controls (CCM)"
      subtitle="Continuous controls monitoring"
      description="Instead of checking controls once a year, SecMento re-tests them on a schedule — combining automated signals from your connected tools with manual checks — and shows a live control-health score."
      items={[
        "Automated & manual tests tied to a cadence",
        "Live pass / review / fail status per control",
        "Drift alerts the moment a control slips",
        "Missing or failing evidence never counts as a pass",
      ]}
      outcome="Inspection-ready all year"
    />
  );
}
