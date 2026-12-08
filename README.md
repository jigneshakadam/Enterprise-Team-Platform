# Enterprise Team Platform — Month 6

A learning/demo full-stack microservices project built with TypeScript, Express, React, MongoDB, Docker Compose and GitHub Actions.

## Included
- API Gateway (port 4000)
- Auth Service (port 4001): registration, login, JWT verification
- User Service (port 4002): protected user listing/profile
- Project Service (port 4003): protected project CRUD
- React + TypeScript frontend (port 5173)
- MongoDB database
- Helmet, CORS, rate limiting, input validation and password hashing
- Basic unit tests, Dockerfiles, Docker Compose, GitHub Actions workflow
- Kubernetes starter manifests and architecture/deployment docs

> This is a working educational MVP, not a production-certified system. Kubernetes manifests are starter examples; cloud deployment, real monitoring stack, refresh-token rotation, full E2E coverage, secrets management and high-availability configuration still require environment-specific work. Do not claim performance, uptime or coverage targets unless measured.

## Prerequisites
- Node.js 20+
- npm
- Docker Desktop (recommended)

## Run with Docker
1. Copy `.env.example` to `.env` and change `JWT_SECRET`.
2. In the project root run:
   ```bash
   docker compose up --build
   ```
3. Open http://localhost:5173
4. API health: http://localhost:4000/health

Demo registration: create your own account in the UI. The first registered account receives the `admin` role in this demo; subsequent accounts receive `member`.

## Run locally without Docker
Start MongoDB locally, then in separate terminals:
```bash
cd services/auth-service && npm install && npm run dev
cd services/user-service && npm install && npm run dev
cd services/project-service && npm install && npm run dev
cd services/api-gateway && npm install && npm run dev
cd frontend && npm install && npm run dev
```
Create each service `.env` using its `.env.example`. The gateway expects service URLs on ports 4001–4003. Set `VITE_API_URL=http://localhost:4000` in `frontend/.env`.

## API
- `POST /api/auth/register` `{ "name":"Demo User", "email":"demo@example.com", "password":"Password123!" }`
- `POST /api/auth/login` `{ "email":"demo@example.com", "password":"Password123!" }`
- `GET /api/users/me` with `Authorization: Bearer <token>`
- `GET /api/users` admin only
- `GET /api/projects` authenticated
- `POST /api/projects` `{ "name":"Website Redesign", "description":"..." }`
- `PATCH /api/projects/:id`
- `DELETE /api/projects/:id`

## Project structure
```text
services/
  api-gateway/
  auth-service/
  user-service/
  project-service/
frontend/
kubernetes/
docs/
.github/workflows/
docker-compose.yml
```

## Important
Use a unique long JWT secret. Never commit `.env`, real credentials, database passwords or production secrets. Replace demo defaults before any public deployment.
