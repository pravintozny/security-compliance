// Sample control data. Replace with real evidence exports.
// status: implemented | partial | not-implemented | not-applicable
// severity: critical | high | medium | low
window.SECURITY_CONTROLS = [
  { id: "AC-01", name: "Multi-factor authentication", framework: "NIST 800-53", family: "Access Control", severity: "critical", status: "implemented", owner: "IAM team", lastReviewed: "2026-11-02", notes: "Enforced for all workforce accounts." },
  { id: "AC-02", name: "Least-privilege access reviews", framework: "NIST 800-53", family: "Access Control", severity: "high", status: "partial", owner: "IAM team", lastReviewed: "2026-09-15", notes: "Quarterly review done for 70% of systems." },
  { id: "AU-01", name: "Centralized audit logging", framework: "SOC 2", family: "Audit", severity: "high", status: "implemented", owner: "Platform", lastReviewed: "2026-10-20", notes: "" },
  { id: "AU-02", name: "Log retention (365 days)", framework: "SOC 2", family: "Audit", severity: "medium", status: "not-implemented", owner: "Platform", lastReviewed: "2026-08-01", notes: "Currently 90 days." },
  { id: "CM-01", name: "Baseline configuration management", framework: "ISO 27001", family: "Configuration", severity: "medium", status: "partial", owner: "Infra", lastReviewed: "2026-10-05", notes: "" },
  { id: "IR-01", name: "Incident response plan tested", framework: "ISO 27001", family: "Incident Response", severity: "high", status: "implemented", owner: "Security", lastReviewed: "2026-11-20", notes: "Tabletop completed." },
  { id: "RA-01", name: "Vulnerability scanning", framework: "NIST 800-53", family: "Risk Assessment", severity: "high", status: "partial", owner: "Security", lastReviewed: "2026-11-10", notes: "Container images not yet covered." },
  { id: "SC-01", name: "Encryption at rest", framework: "SOC 2", family: "System Protection", severity: "critical", status: "implemented", owner: "Infra", lastReviewed: "2026-10-28", notes: "" },
  { id: "SC-02", name: "Encryption in transit (TLS 1.2+)", framework: "SOC 2", family: "System Protection", severity: "critical", status: "implemented", owner: "Infra", lastReviewed: "2026-10-28", notes: "" },
  { id: "PE-01", name: "Physical access controls", framework: "ISO 27001", family: "Physical", severity: "low", status: "not-applicable", owner: "Facilities", lastReviewed: "2026-06-30", notes: "Fully cloud hosted." }
];
