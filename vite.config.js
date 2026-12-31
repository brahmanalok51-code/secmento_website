import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss(),],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        services: resolve(__dirname, 'services.html'),
        contact: resolve(__dirname, 'contact.html'),
        platform: resolve(__dirname,'platform.html'),
         internalControlsCcm: resolve(__dirname, "internal-controls-ccm.html"),
  policyManagement: resolve(__dirname, "policy-management.html"),
  controlMapping: resolve(__dirname, "control-mapping.html"),
  accessReviews: resolve(__dirname, "access-reviews.html"),
  governanceDashboard: resolve(__dirname, "governance-dashboard.html"),
   riskRegisterTreatment: resolve(__dirname, "risk-register-treatment.html"),
  businessImpactAnalysis: resolve(__dirname, "business-impact-analysis.html"),
  itCyberRisk: resolve(__dirname, "it-cyber-risk.html"),
  thirdPartyRisk: resolve(__dirname, "third-party-risk.html"),
  frameworkManagement: resolve(__dirname, "framework-management.html"),
  evidenceVault: resolve(__dirname, "evidence-vault.html"),
  privacyByDesign: resolve(__dirname, "privacy-by-design.html"),
  trustCenter: resolve(__dirname, "trust-center.html"),
  internalExternalAudits: resolve(__dirname, "internal-external-audits.html"),
  gapFindings: resolve(__dirname, "gap-findings.html"),
  auditTrail: resolve(__dirname, "audit-trail.html"),
  exportReadyPacks: resolve(__dirname, "export-ready-packs.html"),
  auditAssistance: resolve(__dirname, "audit-assistance.html"),
   vulnerabilityCloudSecurity: resolve(__dirname, "vulnerability-cloud-security.html"),
  zeroTrustVerification: resolve(__dirname, "zero-trust-verification.html"),
  privacyByDesign: resolve(__dirname, "privacy-by-design.html"),
  incidentManagementItsm: resolve(__dirname, "incident-management-itsm.html"),
  integrations: resolve(__dirname, "integrations.html"),
      },
    },
  },
});
