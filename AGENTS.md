# Instructions for AI Coding Agents

You are implementing or modifying a Digitobit API governed by DAES. These instructions are mandatory unless the user explicitly approves a documented exception.

## Before coding

1. Read `README.md` and the relevant DAES files.
2. Inspect the existing project structure, framework version, routes, authentication, authorization, database schema, tests and conventions.
3. Do not assume the project is greenfield. Preserve compatible existing behavior unless a migration is requested.
4. Identify the adopted DAES version and framework guide.
5. If a requirement is ambiguous and materially affects security, data integrity or public API compatibility, ask before making an irreversible decision. Otherwise choose the safest consistent option and document the assumption.

## Implementation rules

- Follow the hybrid modular architecture: business modules with clear controller, service and repository responsibilities.
- Keep controllers thin. Business rules belong in services/domain logic; persistence belongs in repositories/data-access components.
- Do not expose ORM/database entities directly as public API responses.
- Use explicit request/response DTOs or schemas. Never mass-assign arbitrary request properties.
- Use the standard API route, response and error contracts.
- Use allowlists for filterable, sortable, searchable and selectable fields. Never accept raw SQL, column names or query fragments from clients.
- Enforce authentication, function authorization, object authorization, property authorization and tenant scope as applicable.
- Validate all untrusted input on the server.
- Use parameterized queries or safe ORM/query-builder APIs.
- Bound collection results, request bodies, uploads, search complexity and bulk operations.
- Use transactions for multi-record invariants; design external side effects for retries and partial failure.
- Do not add dependencies, abstractions, layers or infrastructure without a concrete need.
- Do not change public behavior or schema silently.

## Required work with every API change

1. Update or create the endpoint specification and OpenAPI definition.
2. Add/update automated tests, including negative authorization tests.
3. Review validation, error mapping, pagination and query limits.
4. Review tenant isolation and object-level access where applicable.
5. Add/update migrations when needed; never mutate production schema automatically.
6. Update relevant operational notes and examples.
7. Run the available formatter, linter, tests and contract validation.
8. Report changed files, behavior, tests run, assumptions and unresolved risks.

## Do not

- Put business logic or SQL in controllers.
- Trust client-supplied user, owner, role or tenant identifiers.
- Treat an unguessable ID as authorization.
- Return stack traces, SQL errors, secrets or sensitive internal data.
- Log passwords, tokens, credentials or full sensitive payloads.
- Use GET for state changes.
- Introduce unbounded list endpoints or arbitrary dynamic query capabilities.
- Claim tests passed unless they were actually run.

## Completion response

Summarize:
- What changed.
- Endpoints/contracts affected.
- Security and data-integrity controls applied.
- Tests and checks actually run (and failures/skips).
- Migrations/configuration required.
- Any DAES deviations or assumptions.

## Configuration requirements

- Read `09-configuration-standard.md` before adding or changing configuration.
- Treat `config/daes.example.yaml` as the framework-neutral reference contract, not as a mandatory runtime format.
- Use the native configuration mechanism of the selected framework while preserving the DAES setting names, meanings and safe defaults.
- Keep secrets out of source control. Commit placeholders in `.env.example`; never commit real `.env` files, tokens, passwords, private keys or production credentials.
- Validate required settings and incompatible combinations during application startup. Fail startup for invalid security-critical configuration; do not silently weaken security.
- Do not hardcode environment-specific URLs, credentials, quotas, CORS origins, token secrets or storage credentials.
- Document every project-specific setting and any deviation from the reference configuration.
