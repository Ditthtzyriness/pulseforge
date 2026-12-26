# PulseForge

**API performance testing for developers who want evidence, not guesses.**

PulseForge is a local-first, open-source CLI for measuring HTTP endpoint behavior under controlled concurrency. It runs bounded virtual-user workloads, records latency and throughput, evaluates explicit thresholds, and writes portable JSON and HTML reports.

> **Authorized testing only.** Run PulseForge only against systems you own or have explicit permission to test. The default safety model requires an authorization acknowledgement, rejects private and loopback destinations, limits concurrency and duration, and does not follow redirects.

## Highlights

- **Real concurrent workers** with bounded in-flight requests.
- **Controlled duration and request limits** to keep test runs finite.
- **Latency statistics**: min, mean, max, p50, p90, p95, and p99.
- **Throughput metrics**: requests/second and response bytes/second.
- **HTTP status and error breakdowns**.
- **Threshold gates** for latency and error rate; useful in CI.
- **JSON and self-contained HTML reports** with no external assets.
- **Portable runtime**: Node.js built-ins only at runtime; no Docker, database, or native addon.
- **JSON workload files** keep repeatable test plans in version control.

## Requirements

- Node.js 20.11 or newer
- npm 10 or newer

## Install from source

```bash
git clone https://github.com/Ditthtzyriness/pulseforge.git
cd pulseforge
npm install
npm run build
node dist/cli.js --help
```

Termux:

```bash
pkg update && pkg install nodejs-lts git
git clone https://github.com/Ditthtzyriness/pulseforge.git
cd pulseforge
npm install
npm run build
node dist/cli.js --help
```

## Quick start

Create `pulseforge.json`:

```json
{
  "name": "staging-api-check",
  "target": "https://staging.example.com/health",
  "method": "GET",
  "headers": {
    "Accept": "application/json"
  },
  "durationSeconds": 20,
  "concurrency": 5,
  "timeoutMs": 5000,
  "maxRequests": 500,
  "thresholds": {
    "p95Ms": 800,
    "errorRatePercent": 2
  }
}
```

Run only after confirming that you are authorized to test the target:

```bash
node dist/cli.js run --config pulseforge.json --i-own-this-target
```

To inspect a configuration without sending traffic:

```bash
node dist/cli.js validate --config pulseforge.json
```

Reports are written to `./pulseforge-reports/` by default. Override with `--out ./artifacts`.

## Configuration

| Field | Type | Default | Description |
|---|---|---:|---|
| `name` | string | `PulseForge run` | Human-readable test name |
| `target` | URL | required | HTTP or HTTPS endpoint |
| `method` | string | `GET` | HTTP method |
| `headers` | object | `{}` | Request headers |
| `body` | string | — | Optional request body |
| `durationSeconds` | integer | required | Maximum workload duration (1–600) |
| `concurrency` | integer | required | Concurrent workers (1–100) |
| `timeoutMs` | number | `5000` | Per-request timeout (100–60000) |
| `maxRequests` | number | `1000` | Hard request ceiling (1–100000) |
| `thresholds.p95Ms` | number | — | Fail if p95 exceeds this value |
| `thresholds.errorRatePercent` | number | — | Fail if error rate exceeds this percentage |

The request body is sent as provided. Do not place real credentials in committed scenario files. Use local untracked config files and rotate any credential that is accidentally exposed. A ready-to-edit sample is available at `examples/staging-health.json`.

## CLI

```text
pulseforge run --config <file> [--out <directory>] --i-own-this-target
pulseforge validate --config <file>
pulseforge --version
pulseforge --help
```

The authorization flag is mandatory for `run`. Private, loopback, link-local, and reserved destinations are blocked by default. Redirects are not followed. These controls reduce accidental misuse; they are not a substitute for network-level authorization or an isolated test environment.

## Reports

Each run produces:
- `<timestamp>-summary.json`: machine-readable result, configuration summary, latency percentiles, status counts, and errors.
- `<timestamp>-report.html`: self-contained report suitable for sharing internally.

No report is uploaded anywhere. PulseForge does not phone home.

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [documentation](docs/).

## Roadmap

- [x] Bounded concurrency and finite workload limits
- [x] Percentile latency statistics
- [x] JSON and HTML reporting
- [x] Threshold-based exit status
- [ ] Multi-step scenario workflows
- [ ] CSV export and time-series charts
- [ ] Authentication helpers and secret redaction
- [ ] GitHub Actions example workflow

## License

MIT. See [LICENSE](LICENSE).
