# 06 — Quality, Documentation and Delivery

## 1. OpenAPI

Every production API MUST maintain a valid OpenAPI specification. Document servers, authentication, endpoints, parameters, request/response schemas, status/error codes, pagination, filters, sorting, search, limits, examples and deprecation. Use reusable components for common envelopes, errors, identifiers and pagination metadata. Update OpenAPI in the same change as implementation. Validate it in CI; compare released contracts for breaking changes.

## 2. Testing

Use layered tests:
- Unit: business rules and pure logic.
- Integration: database, cache, queues and external adapters.
- API/functional: routes, middleware, serialization and status codes.
- Contract: OpenAPI schema and consumer/provider compatibility.
- Security: authentication, authorization, tenant isolation and abuse.
- Performance: critical endpoints under representative volume/concurrency.

Critical workflows MUST have automated tests. Every protected endpoint MUST test unauthenticated, unauthorized and authorized cases. Tenant APIs MUST test cross-tenant denial. CRUD tests cover validation, not-found and conflict behavior. Tests must use isolated deterministic data, never production secrets/data.

## 3. Code quality and review

Use consistent formatting, linting, static analysis and dependency scanning. Peer review SHOULD be required for production changes. Review contract compatibility, security, tenant scope, validation, mass assignment, query safety/performance, transaction/concurrency, tests, migrations and operations. Avoid god controllers/services, duplicated rules, hidden global state and needless abstractions.

## 4. CI/CD gates

CI SHOULD run build, formatter/linter, unit/integration tests, OpenAPI validation, contract diff, migration checks and dependency/security scans. Production release MUST satisfy project-defined quality and security gates. Do not report checks as passing unless they were actually executed.

## 5. Compatibility and deprecation

Treat published OpenAPI and documented behavior as a consumer commitment. Review even additive changes for strict clients. Breaking changes require a major version or agreed migration. Deprecation includes replacement, reason, migration guide, timeline and support/sunset policy. Archive released specifications.

## 6. Definition of done

An API change is complete only when:
- Implementation follows architecture and contract.
- Authentication/authorization and tenant checks are tested.
- Validation, error mapping and resource limits are covered.
- OpenAPI and examples are updated.
- Automated tests and required checks pass.
- Migrations and recovery plan are reviewed.
- Logs/metrics/alerts/runbooks are updated where needed.
- Deviations are recorded and approved.
