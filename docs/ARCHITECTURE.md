# Architecture

PulseForge is a local-first TypeScript CLI with five layers:

1. **Configuration** loads and validates a version-controlled JSON workload file.
2. **Safety gate** requires an explicit authorization acknowledgement and blocks local/private literal destinations unless local testing is explicitly enabled.
3. **Execution engine** runs a fixed number of asynchronous workers. Each worker awaits one response before starting another; a hard request ceiling and duration limit bound the run.
4. **Metrics** aggregates latency percentiles, throughput, status distribution, and errors.
5. **Reporting** writes a machine-readable JSON summary and a self-contained HTML report to a local directory.

## Execution lifecycle

Configuration -> validation -> authorization gate -> bounded worker pool -> HTTP requests -> samples -> aggregate -> JSON/HTML reports.

## Design decisions

- Node.js built-in fetch is used; no native addon or runtime package is required.
- Redirects are rejected rather than followed.
- Each request has an AbortController timeout.
- The worker count is fixed by the configured concurrency.
- The request ceiling prevents an unexpectedly fast endpoint from receiving unlimited requests.
- Threshold failures return a non-zero process exit code for CI use.

## Current limitations

The initial engine retains request samples in memory. DNS addresses are not pinned after resolution, so hostname-based private-network and DNS-rebinding protections are incomplete. The current scheduler is a closed worker model, not an open arrival-rate model. These limitations are documented rather than presented as supported features.
