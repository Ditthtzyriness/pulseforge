# Safety and responsible testing

PulseForge is intended for performance testing on infrastructure you own or have explicit permission to test. It is not a denial-of-service tool or a vulnerability scanner.

## Required operator steps

- Obtain approval and agree on a test window.
- Confirm the target and expected traffic envelope with the service owner.
- Begin with low concurrency and a short duration.
- Monitor application, database, and infrastructure health throughout the run.
- Stop immediately if service health degrades.

## Built-in controls

- Every run requires --i-own-this-target.
- Localhost and literal private/link-local IP destinations are blocked by default.
- --allow-private-target is a separate opt-in for local development environments.
- Duration is capped at 600 seconds.
- Concurrency is capped at 100 workers.
- Request count is capped at 100000.
- Per-request timeout is capped at 60000 ms.
- Redirects are rejected.

## Important limitations

The current version does not pin DNS results or re-check the resolved address before connecting. A hostname resolving to a private address may bypass literal-host checks. Only use trusted hostnames and known infrastructure; do not feed arbitrary user-controlled URLs into PulseForge. Run tests from an isolated environment where possible.

The authorization flag is an operator acknowledgement, not proof of permission. The operator remains responsible for obtaining and respecting authorization.
