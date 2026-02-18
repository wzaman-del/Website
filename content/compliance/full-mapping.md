# FedRAMP 2.0 → NIST / CIS Mapping (Starter)

This file gives a starter mapping for common control families. Expand this into a traceability matrix (CSV) when ready.

## Account & Access Controls

- FedRAMP: AC-2 (Account Management)
  - NIST SP 800-53: AC-2
  - CIS: CIS Control 16 (Account Monitoring and Control)
  - Evidence: user provisioning logs, IAM reports, access recertification schedules

## Boundary Protection

- FedRAMP: SC-7 (Boundary Protection)
  - NIST: SC-7
  - CIS: CIS Control 13 (Data Protection)
  - Evidence: firewall rules, network ACLs, segmentation diagrams

## Configuration & Hardening

- FedRAMP: CM-2 (Baseline Configuration)
  - NIST: CM-2
  - CIS: CIS Controls 4, 5 (Boundary Protections / Configuration)
  - Evidence: hardened images, configuration management records

## Logging & Monitoring

- FedRAMP: AU family (Audit and Accountability)
  - NIST: AU-2, AU-6
  - CIS: CIS Control 6 (Audit Log Management)
  - Evidence: centralized logs, retention policy, alerting configs

---

Next actions I can take:
- Expand this into a CSV/Excel traceability matrix
- Link each control to implementation evidence and test procedures
- Generate a compliance checklist per baseline (Moderate/High)
