# 02 — API Contract

## 1. Transport and base path

- Production and non-local traffic MUST use HTTPS.
- Versioned routes use `/api/v{major}`; initial version is `/api/v1`.
- Ordinary resource APIs use UTF-8 JSON with `Content-Type` and `Accept: application/json`.
- Unsupported request media type: `415`; unacceptable representation: `406` where negotiation is supported.
- Streaming, downloads, webhooks with third-party schemas and binary responses MAY use documented exceptions to the JSON envelope.

## 2. Resource routes

Use plural nouns, not action names:

```http
GET    /api/v1/products
POST   /api/v1/products
GET    /api/v1/products/{productId}
PUT    /api/v1/products/{productId}
PATCH  /api/v1/products/{productId}
DELETE /api/v1/products/{productId}
GET    /api/v1/orders/{orderId}/items
```

Keep nesting shallow. Use a subresource for genuine domain commands, e.g. `POST /api/v1/orders/{orderId}/cancellations`. Never use GET for state changes.

## 3. HTTP methods and status codes

| Method | Semantics | Idempotent |
|---|---|---|
| GET / HEAD | Read | Yes |
| POST | Create or command | Not by default |
| PUT | Full replacement | Yes |
| PATCH | Partial update | Depends on patch semantics |
| DELETE | Delete | Yes in intended effect |

Common statuses:
- `200` successful retrieval/update with body.
- `201` created; include `Location` where practical.
- `202` accepted for asynchronous work; expose operation status.
- `204` successful with no body.
- `400` malformed request/parameter.
- `401` missing/invalid authentication.
- `403` authenticated but not permitted.
- `404` missing resource or deliberate concealment.
- `405` method unsupported; include `Allow`.
- `409` state/uniqueness conflict.
- `412` failed HTTP precondition.
- `413` content too large; `415` unsupported media.
- `422` semantic validation failure.
- `429` rate limited; include `Retry-After` when known.
- `500` unexpected server failure; `503` temporary unavailability.

Never return `200` for a failed operation. Do not return a body with `204`. Use status codes by HTTP semantics, not convenience.

## 4. Standard success envelope

```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [],
  "meta": {},
  "errors": null
}
```

- `success`: boolean true.
- `message`: short human-readable summary; normally present.
- `data`: object, array or operation result; always present. Empty collections are `[]`.
- `meta`: object; always present, `{}` when unused.
- `errors`: null on success.

## 5. Standard error envelope

```json
{
  "success": false,
  "message": "Validation failed",
  "data": null,
  "meta": {"requestId": "req_123"},
  "errors": {
    "code": "VALIDATION_ERROR",
    "type": "https://api.example.com/problems/validation-error",
    "title": "Validation failed",
    "status": 422,
    "details": [
      {"field": "email", "code": "REQUIRED", "message": "Email is required."}
    ]
  }
}
```

Errors use stable machine-readable codes and safe human-readable messages. The `type`, `title` and `status` concepts are inspired by RFC 9457; the enclosing structure is the Digitobit envelope, not a standalone RFC 9457 document.

Do not expose stack traces, SQL, internal paths, credentials or raw exception messages. Centralize exception mapping. HTTP status and `errors.status` MUST agree. Include request ID where available. Field-level details SHOULD identify field and rule without echoing secrets.

## 6. Request and response rules

- Use explicit request/response DTOs or schemas.
- Server-managed fields (ID, owner, tenant, roles, timestamps, computed totals) MUST NOT be mass assignable.
- Define omitted versus null semantics, especially for PATCH.
- JSON booleans and numbers MUST use correct JSON types, not strings.
- Null, omitted and empty array have distinct meanings; document them.
- Do not serialize database entities directly.
- Responses MUST contain only fields the caller is allowed to read.

## 7. Versioning and compatibility

Use URI major versioning (`/api/v1`). Additive changes are generally compatible but can break strict generated clients; assess consumers. Removing/renaming fields, changing types/meaning/nullability/defaults, making optional input required, or changing authorization/status semantics are breaking changes and require a new major version or explicitly agreed migration plan.

Deprecation MUST include replacement, migration instructions, support window and sunset communication. Archive released OpenAPI specifications. Use `Deprecation`/`Sunset` headers where appropriate.
