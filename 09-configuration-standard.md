# 09 — Configuration Standard

**Status:** Normative  
**Purpose:** Define how every DAES-compliant API declares, loads, validates and operates configuration across environments and frameworks.

## 1. Core rules

1. Configuration MUST be centralized. Business code MUST NOT read environment variables directly throughout the application.
2. Configuration MUST be separated from application code and supplied through the framework's configuration system.
3. Environment-specific values MUST be externalized. The same build artifact SHOULD be promotable from development to staging to production.
4. Secrets MUST NOT be committed to source control, embedded in images, written to logs or exposed through API responses.
5. Security-sensitive settings MUST use safe defaults. Missing or invalid production security configuration MUST fail startup rather than silently disable protection.
6. Configuration MUST be validated once during startup and exposed to application components through typed/configuration objects.
7. Every setting MUST have a documented name, type, purpose, default (if safe), allowed range and environment override.
8. Configuration changes that affect API behavior MUST be reviewed and tested like code changes.

## 2. Configuration groups

Projects SHOULD organize settings into these logical groups. These are logical domains, not mandatory filenames.

| Group | Typical settings |
|---|---|
| `app` | Environment, debug mode, base URL, timezone, locale |
| `api` | API prefix/version, request size, timeout, response behavior |
| `security` | Trusted proxies, security headers, TLS assumptions, cookie policy |
| `cors` | Allowed origins, methods, headers, exposed headers, credentials, preflight max age |
| `authentication` | Issuer, audience, JWKS/introspection endpoint, access-token policy, clock tolerance |
| `authorization` | Policy mode, role/permission integration, tenant enforcement |
| `rate_limiting` | Enablement, algorithm, limits, windows, identity keys, storage backend |
| `pagination` | Default page size, maximum page size, cursor limits |
| `uploads` | Storage driver, maximum size, MIME allowlist, temporary path |
| `database` | Driver/URL, pool bounds, connect/query timeouts |
| `cache` | Driver, default TTL, key prefix, connection |
| `logging` | Level, format, redaction, retention/export |
| `observability` | Request ID, tracing, metrics, health endpoints |
| `integrations` | External service endpoints, timeouts, retry policy |

A project MAY split these groups into multiple native files or combine them in one typed configuration module.

## 3. Environment and precedence

Supported environment names SHOULD be `development`, `test`, `staging` and `production`. Additional names MAY be introduced when documented.

Recommended precedence, highest first:

1. Explicit runtime/secret-manager injection.
2. Deployment environment variables.
3. Environment-specific configuration file.
4. Shared application configuration.
5. Safe application defaults.

A local `.env` file MAY be used for development. It MUST NOT be required in production when the platform provides environment injection. Production secrets SHOULD come from a secret manager or protected deployment secret store.

The application MUST NOT expose its effective configuration or environment variables through a public endpoint. A restricted diagnostics facility MAY expose a sanitized allowlist of non-secret settings.

## 4. Naming and types

- Environment variable names MUST use uppercase `SCREAMING_SNAKE_CASE` and a project prefix, for example `APP_CORS_ALLOWED_ORIGINS`.
- Configuration keys SHOULD use lowercase `snake_case` consistently.
- Boolean values MUST be parsed as booleans, not treated as arbitrary non-empty strings.
- Durations MUST include units in configuration names or values, for example `REQUEST_TIMEOUT_MS=5000` or `ACCESS_TOKEN_TTL=15m`.
- Lists MUST have an unambiguous representation. Prefer JSON arrays or a documented comma-separated format with escaping rules.
- URLs MUST be validated for scheme and host. Production service endpoints MUST use HTTPS unless an explicitly approved internal transport exception exists.
- Unknown configuration keys SHOULD trigger a warning in development and SHOULD be rejected in strict production validation where practical.

## 5. Mandatory security configuration

### 5.1 CORS

- CORS MUST be disabled or restrictive by default; it MUST NOT default to wildcard origins for credentialed requests.
- Production origins MUST be an explicit allowlist of exact origins (scheme, host and port).
- `Access-Control-Allow-Credentials: true` MUST NOT be combined with `Access-Control-Allow-Origin: *`.
- Allowed methods and headers MUST be allowlisted and limited to actual API needs.
- Exposed headers SHOULD include only required values, such as `X-Request-ID` and pagination headers when used.
- CORS is a browser access policy, not authentication or authorization.

### 5.2 Rate limiting

- Rate limiting MUST be configurable by route group and identity dimension (for example IP, authenticated subject, API key, tenant or a combination).
- Sensitive operations MUST have stricter policies than ordinary reads. Examples include login, password reset, OTP, token exchange, search-heavy endpoints and expensive exports.
- Limits MUST define a window, quota, key strategy, storage backend and behavior when the limiter backend is unavailable.
- Distributed deployments MUST use shared/distributed limiter storage. In-memory counters are suitable only for local development or explicitly single-instance deployments.
- The API SHOULD return `429 Too Many Requests` and `Retry-After` when a request is throttled.
- The response SHOULD include rate-limit metadata where appropriate, without leaking internal identity or infrastructure details.
- Limits MUST be configurable; numeric values are project/product decisions, not universal DAES constants.

### 5.3 Authentication and authorization

- Token issuer, audience and signing/JWKS configuration MUST be explicit and validated.
- Access-token lifetime, accepted clock skew and permitted algorithms MUST be configured deliberately.
- Algorithms MUST be allowlisted; the application MUST NOT trust an algorithm selected solely from an untrusted token header.
- Tenant enforcement and authorization MUST remain enabled in production. Missing tenant context MUST NOT cause an unrestricted query.
- Development-only bypasses MUST be impossible to enable accidentally in production.

### 5.4 Other security settings

- Request body and upload size limits MUST be bounded.
- Database, cache and outbound HTTP clients MUST have connection and operation timeouts.
- Outbound destinations MUST be constrained where SSRF is a risk.
- Logs MUST redact credentials, authorization headers, session identifiers, personal data and other configured sensitive fields.
- Debug mode and verbose error output MUST be disabled in production.
- Trusted proxy configuration MUST list only actual trusted proxy networks; do not trust arbitrary forwarded headers.

## 6. Recommended baseline configuration contract

`config/daes.example.yaml` provides a framework-neutral example. It is a reference schema/example, not a requirement to use YAML at runtime.

Projects MUST explicitly decide values for:
- CORS origins and credentials.
- Rate limits for ordinary, authentication and expensive routes.
- Authentication issuer, audience and key discovery.
- Pagination default and maximum page size.
- Request and upload size limits.
- Database/cache timeouts and pool limits.
- Logging level and redaction.
- Health/readiness endpoint exposure.

A value marked `CHANGE_ME` or `REPLACE_ME` MUST be replaced before deployment. Placeholder secrets MUST cause production startup validation to fail.

## 7. Startup validation

At startup, validate at minimum:

- Required variables exist and are non-empty.
- URLs and allowed origins are syntactically valid.
- Numeric limits are positive and within safe bounds.
- `default_page_size <= max_page_size`.
- Rate-limit windows and quotas are positive.
- Credentialed CORS does not use wildcard origins.
- Production debug mode is false.
- Production secrets are not known placeholders or development defaults.
- Token issuer/audience/key configuration is complete when authentication is enabled.
- Storage/database/cache drivers are supported and required connection settings are present.

Validation errors MUST identify the setting and corrective action but MUST NOT print secret values.

## 8. Change management

- Configuration changes MUST be reviewed, tested and documented.
- Security-impacting changes (CORS, auth, rate limits, trusted proxies, upload limits, secrets) MUST receive security review.
- Defaults MUST be conservative. Any relaxation MUST be justified in project documentation.
- Runtime reload MAY be supported for non-secret operational settings, but the application MUST define whether changes take effect immediately or after restart.
- Secrets SHOULD be rotated without exposing old/new values in logs or deployment output.

## 9. Project adoption checklist

- [ ] Framework-native configuration maps to the DAES logical groups.
- [ ] `.env.example` contains names and safe placeholders only.
- [ ] Real secrets and local `.env` files are ignored by version control.
- [ ] Development, test, staging and production behavior is documented.
- [ ] Startup validation covers required and security-critical settings.
- [ ] CORS uses explicit production origins.
- [ ] Rate limiting uses shared storage for multi-instance deployments.
- [ ] Authentication and tenant enforcement cannot be bypassed in production.
- [ ] Request, upload, connection and operation limits are bounded.
- [ ] Logs redact secrets and sensitive data.
- [ ] No public endpoint reveals secrets or full runtime configuration.
