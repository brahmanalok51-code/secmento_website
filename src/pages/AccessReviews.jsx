import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function AccessReviews() {
  return (
    <ModuleDetailLayout
      theme="governance"
      activeHref="/access-reviews.html"
      title="Access Reviews"
      subtitle="Periodic access certification"
      description="Run periodic access-certification campaigns with clear owner accountability, so you can prove who had access to what, and that it was reviewed and approved."
      items={[
        "Scheduled review campaigns",
        "Per-system owner sign-off",
        "Evidence retained for the audit trail",
      ]}
      outcome="Least-privilege, provably reviewed"
    />
  );
}
