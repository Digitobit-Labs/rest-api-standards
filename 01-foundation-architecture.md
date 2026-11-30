# 01 — Foundation and Architecture

## 1. Purpose and scope

DAES standardizes the design, implementation, testing and operation of Digitobit REST APIs across CodeIgniter 4, Spring Boot, Node.js and future stacks. The API contract is framework-independent; framework guides map it to implementation idioms.

## 2. Core principles

APIs and implementations MUST prioritize consistency, explicit contracts, separation of concerns, secure defaults, least privilege, stateless HTTP, backward compatibility, bounded resource use, observability and testability. Avoid over-engineering: patterns and abstractions must solve a real problem.

## 3. Architecture

Adopt a **hybrid modular-layered architecture**:
- Organize by business capability/domain (users, products, orders, billing).
- Within each module, separate transport/controller, application/service and persistence/repository responsibilities.
- Typical flow: Controller → Service → Repository.
- Add DTOs, validators, policies, domain components, events and adapters where justified.
- Business rules MUST NOT depend on HTTP request/response objects.
- Modules MUST NOT access another module's private repositories or internal models. Use public services, interfaces, events or APIs.
- Avoid circular module dependencies.

### Responsibilities

| Component | Responsibility | Must not |
|---|---|---|
| Controller | Parse HTTP, invoke use case, map response | Contain business rules or SQL |
| Service | Business workflow, invariants, transaction coordination | Depend on HTTP transport |
| Repository | Persistence and queries | Make HTTP responses or client authorization decisions |
| DTO/Schema | Explicit accepted/returned data shape | Expose arbitrary entity fields |
| Policy | Function/object/property access decisions | Rely on hidden UI-only checks |

## 4. Suggested project layout

```text
src/
  modules/
    users/
      controllers/
      services/
      repositories/
      dto/
      validators/
      policies/
      models/
    products/
  shared/
    http/
    errors/
    security/
    pagination/
    validation/
    logging/
  infrastructure/
    database/
    cache/
    messaging/
    external-services/
  bootstrap/
tests/
  unit/
  integration/
  contract/
  security/
docs/
  openapi/
  decisions/
  operations/
database/
  migrations/
```

Framework conventions may change physical paths but MUST preserve responsibilities and module boundaries. Small projects MAY simplify folders without collapsing transport, business and persistence responsibilities.

## 5. Naming and conventions

- Paths: lowercase, plural resource nouns, kebab-case for multiword segments.
- JSON properties: lower camelCase.
- Query parameters: lowercase snake_case.
- Timestamps: ISO 8601/RFC 3339, UTC (`Z`) preferred for instants.
- Date-only values: `YYYY-MM-DD`.
- IDs: treat as opaque strings in clients unless contract specifies otherwise.
- Currency: decimal-safe amount plus currency code; never use binary floating point for financial calculations.
- Do not expose database table/column names or framework-specific types in public contracts.

## 6. Dependency and configuration rules

Dependencies point inward toward application/domain rules. External infrastructure should be replaceable where practical. Environment configuration MUST be externalized; secrets MUST NOT be committed. Provide a safe `.env.example` containing names and placeholders only.

## 7. Requirement language

MUST/MUST NOT are mandatory. SHOULD/SHOULD NOT require documented rationale when deviated from. MAY is optional. All exceptions must be recorded using `08-templates.md`.
