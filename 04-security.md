# 04 — Security

## 1. Security baseline

Security is mandatory throughout design and delivery. Use HTTPS, deny-by-default authorization, server-side validation, least privilege, safe errors, request limits, secret protection and security logging. Use current OWASP API Security guidance as a threat-review checklist.

## 2. Authentication

Every endpoint MUST declare whether it is public, user-authenticated or service-only. Prefer established standards: OAuth 2.0 for delegated authorization, OpenID Connect for identity, bearer access tokens where appropriate, and workload identity/client credentials or mTLS for service-to-service use. Do not invent a token protocol.

If using JWT, validate signature, allowed algorithm, issuer, audience, expiry and not-before. Reject unsigned/weak tokens. Do not trust claims before verification. Access tokens SHOULD be short-lived. Refresh tokens MUST be protected, rotated and revocable with replay detection appropriate to the system.

Send tokens only in `Authorization`; never in URLs. Never log tokens. Passwords, if managed, MUST use a modern adaptive hash such as Argon2id or appropriately configured bcrypt. Never store plaintext/reversible passwords. Protect login and recovery against enumeration, brute force and credential stuffing.

## 3. Authorization

Authentication is not authorization. Evaluate:
1. Function permission: may the actor perform the action?
2. Object permission: may they access this record?
3. Property permission: may they read/change these fields?
4. Tenant scope: is the resource inside the authorized tenant?

Use centralized policies/guards plus application-level checks. Every protected object, relationship, include, bulk item, export and background operation must be authorized. IDs are not access credentials. Use `403` for denied access or consistent `404` concealment where existence disclosure is a risk.

Roles group permissions; permissions should represent actions such as `orders.read` or `products.update`. Restrict role/permission assignment and audit privilege changes.

## 4. Multi-tenancy

Tenant identity MUST come from trusted authenticated context or validated membership, never from an untrusted request field alone. Every query, relationship, update, delete, search, export, cache key, file path and job MUST preserve tenant scope. Missing tenant context fails closed. Test cross-tenant list/read/write/search/cache/export/bulk paths. Database-per-tenant, schema-per-tenant and shared-schema models are implementation choices; none removes the need for authorization.

## 5. Input validation and injection

Validate path, query, headers, JSON, multipart, webhook and imported data server-side. Validate type, format, length, bounds, enums, date/time, array size, nesting and business constraints. Use explicit DTO allowlists; reject or safely handle unknown properties consistently.

Use parameterized SQL or safe ORM APIs. Never concatenate user input into SQL, sort clauses, identifiers or query expressions. Validation is not output encoding: encode output for its context. If the server fetches user-supplied URLs, defend against SSRF (scheme/host/IP checks, private/metadata range blocking, redirect revalidation and egress controls).

## 6. Browser and transport protections

CORS is not authentication. Use explicit allowed origins, methods and headers; do not combine wildcard origins with credentials. Cookie-authenticated browser APIs MUST use CSRF defenses appropriate to the deployment (SameSite, anti-CSRF token and origin checks). Bearer-header APIs have a different CSRF profile but remain vulnerable to XSS/token theft. Configure HSTS and suitable security headers at the application or trusted edge.

## 7. Rate limiting and abuse

Apply limits by suitable combinations of IP, user, client, tenant and operation. Use stricter limits for login, recovery, search, exports, uploads and bulk work. Distributed deployments need a shared/atomic limiter. Return `429` and `Retry-After` when known. Monitor enumeration, credential failures, expensive queries and abnormal exports.

## 8. Files and secrets

Validate actual file content, size and allowed types; do not trust filenames/MIME headers. Store outside executable web roots or in private object storage with server-generated names. Scan/sandbox where risk requires. Use short-lived scoped signed URLs for private files.

Secrets MUST not be committed, shipped to clients or logged. Use protected environment configuration/secret stores, least privilege, environment separation and rotation. Redact tokens, passwords, payment credentials and sensitive payloads. Return only fields consumers are authorized to see.

## 9. Errors, audit and testing

Production errors MUST NOT disclose stack traces, SQL, paths or secrets. Log security events with request IDs and sanitized context. Audit privileged changes and sensitive actions. Automated tests MUST cover unauthenticated, unauthorized, IDOR, mass assignment, cross-tenant access, injection, rate limiting and relevant file/webhook risks.
