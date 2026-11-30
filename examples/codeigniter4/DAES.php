<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

/**
 * Illustrative DAES configuration mapping for CodeIgniter 4.
 * Adapt namespaces and validation to the installed CI4 version/project.
 * Keep secrets in environment variables, never in this file.
 */
class DAES extends BaseConfig
{
    public string $environment;
    public bool $debug;
    public array $cors;
    public array $rateLimit;
    public array $pagination;
    public array $security;

    public function __construct()
    {
        parent::__construct();

        $this->environment = (string) env('APP_ENV', ENVIRONMENT);
        $this->debug = (bool) env('APP_DEBUG', false);

        $this->cors = [
            'enabled' => (bool) env('CORS_ENABLED', true),
            'allowedOrigins' => array_values(array_filter(array_map(
                'trim',
                explode(',', (string) env('CORS_ALLOWED_ORIGINS', 'http://localhost:3000'))
            ))),
            'allowedMethods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
            'allowedHeaders' => ['Authorization', 'Content-Type', 'Accept', 'X-Request-ID'],
            'allowCredentials' => (bool) env('CORS_ALLOW_CREDENTIALS', false),
            'maxAgeSeconds' => (int) env('CORS_MAX_AGE_SECONDS', 600),
        ];

        $this->rateLimit = [
            'enabled' => (bool) env('RATE_LIMIT_ENABLED', true),
            'storage' => (string) env('RATE_LIMIT_STORAGE', 'redis'),
            'defaultRequests' => (int) env('RATE_LIMIT_DEFAULT_REQUESTS', 120),
            'windowSeconds' => (int) env('RATE_LIMIT_WINDOW_SECONDS', 60),
            'authRequests' => (int) env('RATE_LIMIT_AUTH_REQUESTS', 10),
        ];

        $this->pagination = [
            'defaultPageSize' => (int) env('API_DEFAULT_PAGE_SIZE', 20),
            'maxPageSize' => (int) env('API_MAX_PAGE_SIZE', 100),
        ];

        $this->security = [
            'defaultAuthorizationPolicy' => 'deny',
            'tenantIsolationRequired' => true,
            'trustedProxies' => array_values(array_filter(array_map(
                'trim',
                explode(',', (string) env('TRUSTED_PROXIES', ''))
            ))),
        ];

        $this->validateConfiguration();
    }

    private function validateConfiguration(): void
    {
        if ($this->pagination['defaultPageSize'] < 1
            || $this->pagination['maxPageSize'] < $this->pagination['defaultPageSize']) {
            throw new \\RuntimeException('Invalid DAES pagination configuration.');
        }

        if ($this->rateLimit['defaultRequests'] < 1 || $this->rateLimit['windowSeconds'] < 1) {
            throw new \\RuntimeException('Invalid DAES rate-limit configuration.');
        }

        if ($this->cors['allowCredentials'] && in_array('*', $this->cors['allowedOrigins'], true)) {
            throw new \\RuntimeException('Credentialed CORS cannot use wildcard origins.');
        }

        if ($this->environment === 'production' && $this->debug) {
            throw new \\RuntimeException('APP_DEBUG must be false in production.');
        }
    }
}
