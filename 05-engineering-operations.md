# 05 — Engineering and Operations

## 1. Validation and data integrity

Use boundary/schema validation for shape and format, service/domain validation for business invariants, and database constraints for final integrity. Pre-checks do not prevent concurrent uniqueness races; enforce uniqueness in the database and map conflicts to stable errors. Do not duplicate business rules in generic shared utilities.

## 2. Transactions and external side effects

Multi-record invariants MUST use database transactions. Keep transactions short; do not wait for slow network calls or user input while holding locks. A database rollback cannot undo an email, payment or message already sent. Use an outbox, saga or compensating action for reliable cross-system workflows. Choose isolation/locking deliberately and test deadlocks and retries.

## 3. Idempotency and concurrency

GET/HEAD/PUT/DELETE should be idempotent in effect. POST operations that clients may retry SHOULD support `Idempotency-Key`. Scope keys by client/tenant/operation; store request fingerprint and outcome; same key/same request replays outcome; same key/different payload conflicts; define expiry and protect concurrent reservation. Never expose another actor's stored response.

Use ETags/`If-Match` or version fields for lost-update protection. Return `412` for failed HTTP preconditions or documented `409` for application-level stale state. Do not claim distributed exactly-once processing without a defensible mechanism; design for duplicate delivery.

## 4. Caching

Cache only when measured value justifies it. Define key, scope, TTL, invalidation and stale-data tolerance. User/tenant/permission-sensitive data must not enter shared cache without correct identity-aware keys and invalidation. Use HTTP `Cache-Control`/`ETag` where appropriate; sensitive responses default to `private` or `no-store`. Correctness must survive cache outage.

## 5. Files

Enforce size/count/type limits and inspect content where appropriate. Generate server-side names, prevent traversal/overwrite, store privately and outside executable web roots. Authorize upload/read/replace/delete. Use scoped, expiring signed URLs for private downloads. Define scanning, retention and deletion.

## 6. Background jobs

Use jobs for long exports/imports, reports, media processing and workflows exceeding safe request time. Return `202` with an access-controlled operation resource. Assume at-least-once delivery unless proven otherwise; jobs SHOULD be idempotent, use bounded exponential backoff with jitter, classify permanent/transient errors and support dead-letter handling. Carry correlation and verified tenant context, never serialized access tokens. Monitor queue depth, wait, retries and failures.

## 7. Logging, metrics and tracing

Use structured logs with timestamp, severity, service, environment, route template, method, status, duration and request/correlation ID. Return or expose a request ID. Never log credentials, tokens or full sensitive bodies. Track request volume, latency percentiles, error rate, database/cache/queue health and saturation. Use low-cardinality metric labels. Propagate trace context across services but never use it for authorization.

Keep audit logs for security/business events separate from diagnostic logs and protect them according to risk. Health endpoints should separate liveness from readiness and reveal no secrets/topology.

## 8. Deployment and configuration

Separate development, test/staging and production credentials/data. Externalize configuration; validate required settings at startup. Run with least privilege and debug disabled in production. Use reviewed CI/CD, dependency patching and traceable releases.

Migrations MUST be versioned and reviewed. Prefer expand-and-contract changes for rolling deployments. Define rollback or forward-recovery; test backup restoration. Never silently mutate production schema at application startup. Configure health checks, alerts, runbooks and incident escalation.
