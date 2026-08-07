# Onboarding Guide: task-manager-api

## What This Project Does
A small REST API for managing tasks and assignees, used internally by the
mobile app team (package.json "description", README.md). It exposes endpoints
to authenticate and to create, list, update, and delete tasks.

## Running It Locally
```
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
# start MongoDB locally, or point MONGO_URI at a hosted instance
npm run dev             # auto-reload, http://localhost:4000
```
Requires Node.js >= 18 (package.json "engines"). Production start: `npm start`.
Tests: `npm test`. Lint: `npm run lint`.

## Architecture Overview
Inferred from code structure — no ARCHITECTURE.md or docs/ found. A layered
Express REST API: routes define endpoints and attach middleware, controllers
handle request/response, services contain business logic, and Mongoose models
handle persistence to MongoDB. Authentication is JWT-based, enforced by
`src/middleware/auth.middleware.js` on all `/tasks` routes.

## Folder Structure
- `src/` — application code
  - `index.js` — process entry point; connects to MongoDB then starts the server
  - `app.js` — Express app setup and route mounting
  - `routes/` — endpoint definitions (`auth.routes.js`, `tasks.routes.js`)
  - `controllers/` — request/response handling per route
  - `services/` — business logic, called by controllers
  - `models/` — Mongoose schemas (`Task`, `User`)
  - `middleware/` — JWT verification (`auth.middleware.js`)
  - `config/` — MongoDB connection setup (`db.js`)
- `tests/` — Jest + Supertest tests
- `.github/workflows/` — CI pipeline (lint + test on every pull request)
- `Dockerfile`, `docker-compose.yml` — containerized run, including a MongoDB service
- `CONTRIBUTING.md` — contributor gotchas (see "Things to Know")

## Important Entry Points
`src/index.js` is the process entry point (package.json "main", and both
`npm start`/`npm run dev` point here): it loads environment variables,
connects to MongoDB (`src/config/db.js`), then starts the Express app
(`src/app.js`) listening on `PORT`. `src/app.js` is where routes are mounted.

## Request / Data Flow
An HTTP request (e.g. `GET /tasks`) → `src/app.js` routes it to
`src/routes/tasks.routes.js` → `src/middleware/auth.middleware.js` verifies the
JWT and attaches `req.user` → `src/controllers/tasks.controller.js` handles the
request → `src/services/tasks.service.js` contains the actual logic →
`src/models/task.model.js` (Mongoose) reads/writes MongoDB → the controller
sends the JSON response.

## External Dependencies
- `express` — HTTP server/routing
- `mongoose` — MongoDB ODM
- `jsonwebtoken`, `bcryptjs` — authentication (JWT issuing/verification, password hashing)
- `dotenv` — loads `.env` into `process.env`
- MongoDB — external database (via docker-compose's `mongo` service or a hosted instance)
- Dev-only: `jest`, `supertest`, `nodemon`, `eslint`

## Configuration & Environment Variables
From `.env.example`:
- `PORT` — HTTP port the server listens on (default 4000)
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret used to sign/verify auth tokens (must be set; left empty in `.env.example`)
- `JWT_EXPIRES_IN` — token lifetime (e.g. `1d`)

## Common Developer Workflows
- `npm run dev` — local development with auto-reload
- `npm test` — Jest test suite (`tests/`)
- `npm run lint` — ESLint
- CI (`.github/workflows/ci.yml`) runs on every pull request: install deps,
  lint, then test — both must pass before merging.
- `docker-compose up` — run the API plus a MongoDB instance together in containers.

## Things to Know Before Making Changes
(From `CONTRIBUTING.md`)
- Run lint and tests before opening a PR — CI blocks merges on either failing.
- `Task.assignee` is a required reference to `User`; do not make it optional
  without also updating `tasks.service.js`, which assumes every task has an
  assignee.
- `JWT_SECRET` must be identical across all running instances in an environment
  (including docker-compose) — a mismatch silently invalidates existing tokens
  rather than raising an obvious error.
- There is no database migration tool set up yet — schema changes to existing
  collections must be applied manually against any shared environment.
