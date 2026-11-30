# 08 — Reusable Templates

Copy the relevant template into the project and fill every applicable section.

---

## A. Endpoint specification

```markdown
# [Operation] [Resource]

- Module:
- Method/path:
- DAES version:
- Owner/status:

## Purpose
## Authentication
## Required permissions
## Object/tenant scope
## Path parameters
| Name | Type | Required | Constraints |
|---|---|---|---|

## Query parameters
| Name | Type | Default | Allowlist/limits |
|---|---|---|---|

## Headers
## Request body
## Success response and status
## Error codes and statuses
## Pagination/filter/search/sort behavior
## Transaction/concurrency/idempotency
## Side effects and audit
## Rate/resource limits
## Examples
## Tests
```

## B. Architecture decision record

```markdown
# ADR-[ID]: [Title]
- Status: Proposed / Accepted / Rejected / Superseded
- Date:
- Owner:

## Context
## Requirements and constraints
## Options considered
## Decision
## Consequences and trade-offs
## Security/privacy impact
## Migration/operational impact
## Review triggers
```

## C. DAES exception

```markdown
# DAES Exception [ID]
- Project:
- DAES version:
- Requirement/file/section:
- Requested by:
- Risk owner/approver:
- Status:
- Review/expiry date:

## Reason and scope
## Security, privacy, reliability and compatibility risks
## Compensating controls
## Remediation/migration plan
## Approval and conditions
```

Exceptions to MUST requirements require explicit approval by the responsible project/risk owner. Security exceptions require explicit security risk acceptance.

## D. API review checklist

- [ ] Resource routes, methods and status codes follow DAES.
- [ ] Request/response envelopes and error codes are consistent.
- [ ] OpenAPI and examples are current.
- [ ] CRUD semantics and writable fields are explicit.
- [ ] Collections are bounded; pagination is stable.
- [ ] Filters, search and sort fields are allowlisted.
- [ ] Queries are parameterized and critical plans/indexes reviewed.
- [ ] Authentication and function/object/property authorization are tested.
- [ ] Tenant isolation is tested where applicable.
- [ ] Validation, mass-assignment protection and safe errors are implemented.
- [ ] Rate/body/upload/bulk limits are defined.
- [ ] Transactions, concurrency and idempotency are addressed.
- [ ] Logs, metrics, alerts and runbooks are updated.
- [ ] Migrations and rollback/forward-recovery are reviewed.
- [ ] Deviations are documented and approved.

## E. Release review

**Release/version:**  
**API compatibility:** Compatible / Breaking / Not applicable  
**Security review:** Passed / Conditional / Failed  
**Tests and CI:** Passed / Conditional / Failed  
**Migration plan:**  
**Rollback/forward-recovery:**  
**Deprecations:**  
**Approvals:**
