# Digitobit REST API Engineering Standard (DAES)

**Version:** 1.2.0  
**Purpose:** A compact, authoritative standard for engineers and AI coding agents building Digitobit APIs.

## Start here

1. Read `AGENTS.md` before planning or changing API code.
2. Read the relevant standard files below.
3. Follow MUST requirements. Record any necessary deviation.
4. Update the API contract, tests and documentation with implementation changes.

## Files

| File | Authority |
|---|---|
| `AGENTS.md` | Instructions for AI coding agents and contributors |
| `01-foundation-architecture.md` | Principles, modular architecture, project structure and naming |
| `02-api-contract.md` | URLs, HTTP semantics, request/response envelope, errors and versioning |
| `03-data-operations.md` | CRUD, pagination, filtering, search, sorting, field selection, indexing and bulk operations |
| `04-security.md` | Authentication, authorization, validation, tenant isolation and abuse protection |
| `05-engineering-operations.md` | Transactions, caching, files, jobs, idempotency, concurrency, logging and deployment |
| `06-quality-delivery.md` | OpenAPI, tests, reviews, compatibility and release requirements |
| `07-implementation-guides.md` | CodeIgniter 4, Spring Boot, Node.js and database guidance |
| `08-templates.md` | Endpoint spec, architecture decision, exception and review templates |
| `09-configuration-standard.md` | Configuration contracts, environment profiles, secrets, validation and safe defaults |
| `config/` | Framework-neutral reference configuration and environment-variable template |
| `examples/` | Starter configuration examples for CodeIgniter 4, Spring Boot and Node.js |

## Normative language

- **MUST / MUST NOT:** mandatory.
- **SHOULD / SHOULD NOT:** recommended; deviations require a reason.
- **MAY:** optional.

## Baseline decisions

- Framework-independent API contract.
- Hybrid modular architecture with layered internals.
- URI major versioning: `/api/v1`.
- JSON over HTTPS for ordinary API resources.
- Consistent success envelope and structured errors informed by RFC 9457.
- Offset and cursor pagination, selected by use case.
- Explicit allowlists for filters, sorting, search and selectable fields.
- Deny-by-default authorization and tenant isolation.
- OpenAPI is the machine-readable API contract.
- Configuration is centralized, environment-driven, validated at startup and safe by default.

## Adoption

Each project MUST declare its DAES version, framework guide, authentication model, tenant model and any approved exceptions. Keep this directory in the repository or pin the exact DAES release used by the project.
