# Architecture

The browser communicates only with the API Gateway. The gateway routes `/api/auth`, `/api/users` and `/api/projects` to separate services. Each service owns its HTTP routes and persistence model. MongoDB is shared in this learning edition to reduce setup complexity; strict database-per-service isolation is a recommended next step.

## Service boundaries
- Auth Service: account registration, password hashing and signed JWT issuance.
- User Service: authenticated profile and admin-only user listing.
- Project Service: authenticated project CRUD scoped to the JWT subject.
- API Gateway: single client-facing entry point, routing, request logging and coarse rate limiting.

## Security controls
Helmet headers, CORS allow-list, JSON body size limits, rate limiting, express-validator checks, bcrypt password hashing, JWT expiration, role check for admin listing, and owner-scoped project operations.

## Known limitations
No refresh-token rotation, email verification, password reset, distributed tracing, message broker, per-service database isolation, production secrets manager, or full resilience policy. Add these before production use.
