# 03 — Data Operations

## 1. CRUD

| Action | Method | Route | Success |
|---|---|---|---|
| List | GET | `/resources` | 200 |
| Create | POST | `/resources` | 201 |
| Read | GET | `/resources/{id}` | 200 |
| Replace | PUT | `/resources/{id}` | 200 or 204 |
| Partial update | PATCH | `/resources/{id}` | 200 or 204 |
| Delete | DELETE | `/resources/{id}` | 204 |

Create MUST validate and explicitly map writable fields. Derive owner and tenant from trusted context. PUT means replacement of the writable representation; PATCH means partial modification. Define omitted/null behavior. Delete semantics (hard, soft, archive or state transition) MUST be documented. Repeated delete behavior must be stable.

All list endpoints MUST be bounded. Apply authorization and tenant scope before returning data. Multi-record invariants require transactions. Use optimistic locking/ETags or version fields where lost updates are possible.

## 2. Pagination

Every collection endpoint MUST document pagination type, parameter names, defaults, maximum, ordering and metadata. Enforce limits server-side.

### Offset

```http
GET /api/v1/products?page=2&per_page=20
```

Recommended default `page=1`, `per_page=20`, maximum `100`. Both must be positive integers. Prefer rejecting explicitly invalid or excessive values with `400` rather than silently changing them. Stable ordering MUST include a unique tie-breaker.

```json
"pagination": {
  "type": "offset",
  "page": 2,
  "perPage": 20,
  "totalItems": 145,
  "totalPages": 8,
  "hasNextPage": true,
  "hasPreviousPage": true
}
```

Exact totals MAY be omitted when expensive, but the contract must say so and provide reliable continuation indicators.

### Cursor

```http
GET /api/v1/events?limit=50&cursor=opaque_token
```

```json
"pagination": {
  "type": "cursor",
  "limit": 50,
  "nextCursor": "opaque_next_token",
  "previousCursor": null,
  "hasMore": true
}
```

Recommended default limit 20 or 50; maximum 100. Cursor MUST be opaque, validated, integrity-protected or server-backed, and bound to endpoint, tenant/scope, filters and sort. Use deterministic keyset ordering with a unique tie-breaker. Do not expose secrets in cursor data. Changing filters or sort invalidates the cursor.

Use offset for page-number navigation and bounded/admin datasets. Prefer cursor for large, frequently changing collections, feeds and sequential traversal. Do not promise arbitrary page jumps with cursor pagination.

## 3. Filtering

Use explicit allowlisted fields and operators. Recommended syntax:

```http
GET /api/v1/products?filter[status][eq]=active&filter[price][gte]=100&filter[price][lt]=500
```

Supported operators where meaningful: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `between`, `contains`. Distinct filters combine with AND; values inside `in` are alternatives. Each endpoint MUST document allowed fields/operators, types, null/case behavior, maximum list size and cost.

Reject unsupported fields/operators. Never accept raw SQL, column names, ORM paths or client query fragments. Parameterize values. Apply tenant/visibility constraints independently of client filters. Prefer half-open date ranges (`from` inclusive, `to` exclusive`) and document timezone semantics.

## 4. Search

`search` is relevance/text matching, not a replacement for structured filters:

```http
GET /api/v1/products?search=wireless%20keyboard
```

Document searchable fields, matching mode, case/diacritic behavior, minimum/maximum length, tokenization and relevance ordering. Search fields MUST be allowlisted and authorized; sensitive/private fields must not be searchable by unauthorized callers. Bound query complexity and rate-limit expensive searches. Use database full-text or a dedicated search service when justified; document indexing delay if asynchronous.

## 5. Sorting

Use comma-separated fields; prefix `-` means descending:

```http
GET /api/v1/products?sort=-created_at,name
```

Sortable fields MUST be allowlisted. Reject unknown fields and raw expressions. Document default order, null placement and collation where relevant. Paginated ordering MUST be deterministic and include a unique tie-breaker. Cursor tokens are bound to sort definition.

## 6. Field selection and includes

Optional sparse fields: `?fields=id,name,price`. Optional relationships: `?include=customer,items.product`. These features SHOULD be implemented only where useful. Allowlist fields and include paths; enforce property/object/tenant authorization; bound include depth and query count; prevent N+1 queries. Never expose secrets or internal fields.

## 7. Indexing and query performance

Index from observed query patterns and execution plans, not by blindly indexing every field. Evaluate primary/unique keys, foreign keys, common filter/sort combinations and joins. Consider composite index column order and write/storage cost. Use query plans for critical endpoints. Avoid N+1, unbounded counts, deep offsets and unnecessary selected columns. Migrations MUST manage indexes; assess production lock/online-build implications.

## 8. Bulk operations

Bulk endpoints MUST define maximum items/payload, authorization per item, atomic versus partial success semantics, error format and audit behavior. Large work SHOULD be asynchronous (`202`) with an access-controlled operation resource. Jobs must be retry-safe/idempotent. Never expose a generic SQL-like bulk interface.
