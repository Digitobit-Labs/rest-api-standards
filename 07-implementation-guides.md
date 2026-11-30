# 07 — Framework and Database Implementation Guides

The framework guide maps DAES to a stack. It MUST NOT redefine public API contracts, security requirements or response semantics.

## 1. CodeIgniter 4

Suggested mapping:

```text
app/
  Controllers/Api/V1/
  Modules/
    Users/
      Services/
      Repositories/
      DTO/
      Validators/
      Policies/
      Entities/
    Products/
  Libraries/Api/
    Response/
    Pagination/
    Exceptions/
  Filters/
  Database/Migrations/
```

- Keep controllers thin; use services for workflows and repositories for persistence.
- Use CI4 validation or dedicated validators; separate create/update rules.
- Explicitly map validated fields; never pass arbitrary request data to `Model::save()`.
- Use filters for authentication and route-level checks, plus service/policy checks for object and tenant authorization.
- Use centralized response/exception mapping.
- Use Query Builder or parameterized queries; review generated SQL.
- Use migrations and CI4/PHPUnit tests.
- Disable debug toolbar/detailed errors in production; configure trusted proxies, CORS, HTTPS and log redaction deliberately.

## 2. Spring Boot

Suggested packages:

```text
com.example.app/
  config/
  shared/{api,error,security,pagination,observability}/
  users/{controller,service,repository,dto,mapper,policy,domain}/
  products/{...}/
```

- Use `@RestController`, DTOs and `@Service`; controllers must not contain business logic.
- Use Spring Data/JPA or explicit repositories; do not expose JPA entities as API schemas.
- Use Bean Validation plus service-level business validation.
- Use centralized `@ControllerAdvice` for DAES error mapping.
- Use Spring Security/OAuth2 Resource Server where appropriate; add object and tenant authorization beyond URL matchers.
- Restrict public sort fields; do not pass arbitrary client property paths to persistence.
- Use service-level transactions and Flyway/Liquibase; do not auto-mutate production schemas.
- Test with JUnit/Spring test support; expose actuator endpoints safely.

## 3. Node.js

Suggested structure:

```text
src/
  config/
  shared/{middleware,errors,http,security,pagination,observability}/
  modules/
    users/{routes,controller,service,repository,schema,policy,mapper}/
    products/{...}/
  infrastructure/{database,cache,messaging}/
```

- Use a supported Node.js LTS release. TypeScript SHOULD be preferred for larger/long-lived services; JavaScript MAY be used with strict linting and runtime schemas.
- Keep route handlers/controllers thin.
- Validate params, query and body separately with a maintained schema validator.
- Explicitly construct persistence DTOs; never spread arbitrary `req.body` into writes.
- Use centralized async error middleware and safe production errors.
- Use maintained authentication libraries; validate token issuer/audience/expiry/signature.
- Configure CORS explicitly, rate-limit sensitive routes and prevent unsafe dynamic property merges/prototype pollution.
- Use parameterized database access, bounded pools/timeouts and transactions.
- Handle graceful shutdown, readiness/liveness, structured logs and process failure safely.

## 4. Database-agnostic rules

- Public APIs MUST NOT expose SQL dialect, ORM types, physical table names or query objects.
- Use keys, foreign keys, unique/check constraints where supported.
- Prefer portable SQL/data types for shared behavior; document engine-specific dependencies.
- Use UTC instants and explicit date-only values.
- Understand engine-specific isolation, locking, DDL and migration behavior.
- JSON, generated columns and full-text features differ by engine; preserve API semantics and test the chosen implementation.
- Use versioned migrations and test clean install plus supported upgrades.
- Tune indexes from measured plans; account for connection pools, replicas, lag and failover.

## 5. Guide-specific additions

A project MUST record its framework and version, runtime version, database engine/version, authentication integration and deviations from these examples. Use maintained libraries and verify current framework documentation before adopting version-specific APIs.

## 6. DAES configuration examples

- `config/daes.example.yaml` is the framework-neutral reference contract.
- `config/.env.example` lists environment variable names and safe local placeholders.
- `examples/codeigniter4/DAES.php`, `examples/spring-boot/application-daes.yml` and `examples/node/daes.config.example.js` are starter mappings, not drop-in production packages.
- Framework implementations MUST add startup validation, secret-manager integration and the framework-specific CORS/rate-limit middleware or filters.
- Verify framework and library APIs against the versions actually installed before copying implementation details.
