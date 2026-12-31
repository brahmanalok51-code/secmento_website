import React from "react";
import ModuleDetailLayout from "../components/ModuleDetailLayout";

export default function ZeroTrustVerification() {
  return (
    <ModuleDetailLayout
      theme="security-privacy"
      activeHref="/zero-trust-verification.html"
      title="Zero-Trust Verification"
      subtitle="Verify access to sensitive data"
      description="Validate role-based access, encryption standards and third-party vendor compliance in one unified security audit workspace."
      items={[
        "Role-based access validation",
        "Encryption-standards checks",
        "Third-party / vendor compliance",
        "Unified security audit workspace",
      ]}
      outcome="Zero-trust, verified"
    />
  );
}
