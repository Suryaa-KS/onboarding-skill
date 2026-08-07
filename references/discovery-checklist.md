# Discovery Checklist

For each section, look in the listed locations, in order, and use the first ones
that actually exist in the repo. Every project is different — a repo may have
only some of these; that's expected, not a failure.

## 1. What does this project do?
- Root `README.md` — title, tagline, first paragraph
- `package.json` "description", `pyproject.toml` "description", or equivalent
  manifest field
- Repo/org description if visible in config files

## 2. How do I run it locally?
- README "Getting Started," "Installation," "Usage," or "Quick Start" sections
- `package.json` "scripts" (dev/start/build/test), `Makefile` targets,
  `pyproject.toml` / `setup.py` entry points
- `Dockerfile`, `docker-compose.yml`
- Version pins: `.nvmrc`, `.python-version`, `.tool-versions`, `engines` field
- `CONTRIBUTING.md` setup steps

## 3. Architecture overview
- `docs/architecture*`, `ARCHITECTURE.md`, any `docs/adr/` (Architecture
  Decision Records)
- Diagrams in README or docs/
- If no explicit doc exists: infer the high-level shape (e.g. "a REST API with a
  routes → controllers → services → data-access layer") from folder structure and
  entry-point code — state plainly that this is inferred, not documented, when
  that's the case.

## 4. Folder structure
- Top-level directory listing (one level deep is usually enough; go deeper only
  for folders whose purpose isn't clear from the name)
- One line per folder stating its purpose, based on its contents — not a name
  guess

## 5. Important entry points
- Manifest "main"/"bin" fields, framework-conventional entry files (`main.py`,
  `index.js`, `app.py`, `cmd/*/main.go`, `Program.cs`, `src/main.*`)
- Where a server starts listening, where a CLI's argument parser is defined,
  where a frontend's root component mounts

## 6. Request / data flow
- Trace one representative path through the code: for a service, router → handler
  → business logic → data layer; for a CLI/pipeline tool, input → processing
  step(s) → output
- Base this on actually reading the entry point and what it calls, not a
  framework's typical convention alone

## 7. External dependencies
- Manifest files: `package.json`, `requirements.txt`, `pyproject.toml`, `go.mod`,
  `Gemfile`, `pom.xml`, etc. — list the notable ones (frameworks, databases, cloud
  SDKs, third-party API clients), not every transitive package
- Third-party services referenced in code or config (e.g. Stripe, S3, Auth0)

## 8. Configuration and environment variables
- `.env.example` / `.env.sample` (never a populated `.env`)
- `config/` files, `settings.py`, framework config modules
- Env vars actually read in code (e.g. `process.env.X`, `os.environ["X"]`,
  `os.getenv`) — cross-check against `.env.example` so nothing is missed

## 9. Common developer workflows
- `package.json` scripts, `Makefile`, CI workflow files (`.github/workflows/*.yml`,
  `.gitlab-ci.yml`) — what CI actually runs (lint, test, build, deploy) is a
  reliable source for "how the team works"
- `CONTRIBUTING.md` branch/PR conventions

## 10. Things to know before making changes
- `CONTRIBUTING.md` gotchas, explicit warnings in README or code comments
- Generated/vendored files that shouldn't be hand-edited
- Required CI checks, migration steps, non-obvious coupling between parts of the
  codebase — anything an existing developer would say out loud to a new hire on
  day one, if it's written down somewhere in the repo

## Handling missing information
If a section turns up nothing after checking its listed locations, write "Not
determined — no [README / architecture doc / CI config / etc.] found in this
repo" for that section. Do not fill the gap with a plausible-sounding guess.
