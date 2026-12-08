# Development Guide

Use Node.js 20+. Each service is independently installable and starts with `npm run dev`. The gateway proxies traffic to the services. Keep business logic inside its owning service and expose stable HTTP contracts. Validate all external input and never trust user-supplied ownership IDs; derive ownership from the verified JWT.

## Suggested next improvements
- Add integration tests for each route and E2E browser tests.
- Add service-specific MongoDB databases and credentials.
- Add structured logs, metrics and tracing (e.g. OpenTelemetry).
- Add CI jobs for all services, dependency scanning and container scanning.
- Add refresh tokens, revocation, email verification and password reset.
- Add Kubernetes readiness/liveness probes, ingress, resource limits and secrets.
