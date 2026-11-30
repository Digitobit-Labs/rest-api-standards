/**
 * Illustrative Node.js configuration module.
 * Validate with a runtime schema library (for example, Zod/Joi) at startup.
 * This file intentionally contains no real credentials.
 */
'use strict';

function csv(value, fallback = '') {
  return (value ?? fallback).split(',').map((item) => item.trim()).filter(Boolean);
}

const config = {
  app: {
    environment: process.env.APP_ENV ?? 'development',
    debug: process.env.APP_DEBUG === 'true',
    baseUrl: process.env.APP_BASE_URL ?? 'http://localhost:8000',
  },

  api: {
    prefix: '/api',
    version: 'v1',
    requestTimeoutMs: Number(process.env.API_REQUEST_TIMEOUT_MS ?? 15000),
    maxRequestBytes: Number(process.env.API_MAX_REQUEST_BYTES ?? 1048576),
  },

  cors: {
    enabled: process.env.CORS_ENABLED !== 'false',
    allowedOrigins: csv(process.env.CORS_ALLOWED_ORIGINS, 'http://localhost:3000'),
    allowedMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type', 'Accept', 'X-Request-ID'],
    exposedHeaders: ['X-Request-ID', 'Retry-After'],
    allowCredentials: process.env.CORS_ALLOW_CREDENTIALS === 'true',
    maxAgeSeconds: Number(process.env.CORS_MAX_AGE_SECONDS ?? 600),
  },

  authentication: {
    enabled: process.env.AUTH_ENABLED !== 'false',
    issuer: process.env.AUTH_ISSUER ?? 'CHANGE_ME',
    audience: process.env.AUTH_AUDIENCE ?? 'CHANGE_ME',
    jwksUrl: process.env.AUTH_JWKS_URL ?? '',
    accessTokenTtlSeconds: Number(process.env.ACCESS_TOKEN_TTL_SECONDS ?? 900),
    allowedAlgorithms: ['RS256'],
  },

  authorization: {
    defaultPolicy: 'deny',
    tenantIsolationRequired: true,
  },

  rateLimiting: {
    enabled: process.env.RATE_LIMIT_ENABLED !== 'false',
    storage: process.env.RATE_LIMIT_STORAGE ?? 'redis',
    defaultRequests: Number(process.env.RATE_LIMIT_DEFAULT_REQUESTS ?? 120),
    windowSeconds: Number(process.env.RATE_LIMIT_WINDOW_SECONDS ?? 60),
    authenticationRequests: Number(process.env.RATE_LIMIT_AUTH_REQUESTS ?? 10),
    backendFailureMode: 'fail-closed-for-sensitive-routes',
  },

  pagination: {
    defaultPageSize: Number(process.env.API_DEFAULT_PAGE_SIZE ?? 20),
    maxPageSize: Number(process.env.API_MAX_PAGE_SIZE ?? 100),
  },

  uploads: {
    maxFileBytes: Number(process.env.UPLOAD_MAX_FILE_BYTES ?? 10485760),
    allowedMimeTypes: ['image/jpeg', 'image/png', 'application/pdf'],
    storageDriver: process.env.UPLOAD_STORAGE_DRIVER ?? 'private',
  },

  database: {
    url: process.env.DATABASE_URL,
    connectionTimeoutMs: Number(process.env.DB_CONNECTION_TIMEOUT_MS ?? 5000),
    poolMax: Number(process.env.DB_POOL_MAX ?? 10),
  },

  cache: {
    driver: process.env.CACHE_DRIVER ?? 'redis',
    url: process.env.REDIS_URL,
    defaultTtlSeconds: Number(process.env.CACHE_DEFAULT_TTL_SECONDS ?? 300),
  },

  logging: {
    level: process.env.LOG_LEVEL ?? 'info',
    format: 'json',
    redactFields: ['authorization', 'cookie', 'password', 'token', 'secret', 'api_key'],
  },
};

function validateConfig(value) {
  if (!Number.isInteger(value.pagination.defaultPageSize)
      || !Number.isInteger(value.pagination.maxPageSize)
      || value.pagination.defaultPageSize < 1
      || value.pagination.maxPageSize < value.pagination.defaultPageSize) {
    throw new Error('Invalid DAES pagination configuration');
  }

  if (value.rateLimiting.defaultRequests < 1 || value.rateLimiting.windowSeconds < 1) {
    throw new Error('Invalid DAES rate-limit configuration');
  }

  if (value.cors.allowCredentials && value.cors.allowedOrigins.includes('*')) {
    throw new Error('Credentialed CORS cannot use wildcard origins');
  }

  if (value.app.environment === 'production' && value.app.debug) {
    throw new Error('APP_DEBUG must be false in production');
  }

  if (value.app.environment === 'production'
      && value.authentication.enabled
      && [value.authentication.issuer, value.authentication.audience].includes('CHANGE_ME')) {
    throw new Error('Production authentication issuer/audience must be configured');
  }
}

validateConfig(config);
module.exports = Object.freeze(config);
