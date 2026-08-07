Entry point: The file or function where execution of a program actually begins
(e.g. `main.py`, `index.js`, a server's `listen()` call)

Manifest file: A project's dependency/metadata file (`package.json`,
`pyproject.toml`, `go.mod`, `Gemfile`, `pom.xml`)

Data flow: The path a piece of input takes through a system from entry to output
(e.g. request → router → controller → service → database → response)

ADR (Architecture Decision Record): A short document recording a significant
architectural decision and its reasoning, usually kept in `docs/adr/`

.env.example: A template listing the environment variables a project needs,
without real values — the reference for the "Configuration" section; a real,
populated `.env` file is never read for this purpose

Not determined: The explicit marker used when a section has no evidence anywhere
in the repo, instead of inventing plausible-sounding content
