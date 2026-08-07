# Task Manager API

A small REST API for managing tasks and assignees, used internally by the mobile
app team.

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your local MongoDB URI and a JWT
   secret.
3. Start MongoDB locally (or point `MONGO_URI` at a hosted instance).
4. Run the dev server:
   ```
   npm run dev
   ```
5. The API is available at `http://localhost:4000`.

## Scripts

- `npm run dev` — start with auto-reload (nodemon)
- `npm start` — start in production mode
- `npm test` — run the Jest test suite
- `npm run lint` — run ESLint

## API Overview

- `POST /auth/login` — authenticate, returns a JWT
- `GET /tasks` — list tasks for the authenticated user
- `POST /tasks` — create a task
- `PATCH /tasks/:id` — update a task's status or assignee
- `DELETE /tasks/:id` — delete a task

All `/tasks` routes require a valid `Authorization: Bearer <token>` header.
