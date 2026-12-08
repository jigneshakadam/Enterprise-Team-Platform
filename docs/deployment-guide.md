# Deployment Guide

## Local Docker
1. Install Docker Desktop and start it.
2. Copy `.env.example` to `.env`.
3. Replace JWT_SECRET and local database password.
4. Run `docker compose up --build`.
5. Visit `http://localhost:5173` and test registration, login and project creation.

## Kubernetes learning steps
1. Build and publish each service image.
2. Replace `YOUR_REGISTRY` in manifests.
3. Create namespace: `kubectl apply -f kubernetes/namespace.yaml`.
4. Create Secrets for database and JWT values.
5. Apply service manifests and verify with `kubectl get pods -n enterprise-platform`.

The included Kubernetes YAML is a starting point. It does not yet include MongoDB, frontend, ingress, probes, autoscaling, persistent volumes, network policies or production secrets wiring.
