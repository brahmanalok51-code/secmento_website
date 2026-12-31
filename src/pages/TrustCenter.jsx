import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function TrustCenter() {
  return (
    <ModuleDetailLayout
      theme="compliance"
      activeHref="/trust-center.html"
      title="Trust Center"
      subtitle="Share your security posture"
      description="A live, shareable security posture and customer portal — so prospects and customers can see your compliance standing without the back-and-forth."
      items={[
        "Live, shareable security posture",
        "Customer-facing portal",
        "Backed by your real evidence and controls",
      ]}
      outcome="Answer trust questions faster"
    />
  );
}
