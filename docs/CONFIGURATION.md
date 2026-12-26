# Workload configuration

PulseForge accepts a JSON file passed with --config. See [staging-health.json](../examples/staging-health.json) for a complete example.

| Property | Type | Required | Constraints |
|---|---|---|---|
| name | string | no | Display name; defaults to PulseForge run |
| target | URL string | yes | HTTP or HTTPS; do not embed credentials |
| method | string | no | GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS |
| headers | object | no | String key/value request headers |
| body | string | no | Request body sent as-is |
| durationSeconds | integer | yes | 1–600 seconds |
| concurrency | integer | yes | 1–100 workers |
| timeoutMs | integer | yes | 100–60000 milliseconds |
| maxRequests | integer | yes | 1–100000 total requests |
| thresholds.p95Ms | number | no | Fail run if p95 exceeds this value |
| thresholds.errorRatePercent | number | no | Fail run if error rate exceeds 0–100 percent |

Validate a file without sending network traffic:

    node dist/cli.js validate --config examples/staging-health.json

Never commit access tokens, cookies, private customer URLs, or production secrets in configuration files. Use local untracked files for sensitive values.
