# API Documentation

Base URL: `http://localhost:4000`

All protected endpoints require `Authorization: Bearer <JWT>`.

| Method | Route | Purpose |
|---|---|---|
| POST | /api/auth/register | Register account |
| POST | /api/auth/login | Login |
| GET | /api/users/me | Current profile |
| GET | /api/users | Admin-only user list |
| GET | /api/projects | List own projects |
| POST | /api/projects | Create project |
| PATCH | /api/projects/:id | Update own project |
| DELETE | /api/projects/:id | Delete own project |
| GET | /health | Gateway health |

Registration requires name, valid email and password of at least 10 characters. The first account is assigned admin in this demo; change this behavior for any real deployment.
