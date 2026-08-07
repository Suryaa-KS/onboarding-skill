# Onboarding Guide Skill

Generates a single onboarding document for a codebase — what it does, how to run
it, architecture, folder structure, entry points, data flow, dependencies,
configuration, developer workflows, and gotchas — by exploring the actual repo
rather than guessing from its name.

Trigger phrase: "Onboard me to this repository."

## Requirements

- Codex CLI installed and working (`codex`)
- Python 3.8+
- `pip install -r requirements.txt` (only needed for DOCX export)

## Install

Copy this whole folder into the Codex skills directory:

Windows:
`C:\Users\<username>\.codex\skills\onboarding-guide\`

macOS/Linux:
`~/.codex/skills/onboarding-guide/`

Then restart Codex so it re-scans the skills directory.

## Test on this machine

1. Start Codex from inside a repo you want onboarded, or point it at one.
2. Ask: "Onboard me to this repository."
3. Compare the output's structure against the closest matching fixture in
   `assets/` — section order and coverage should match; exact wording will vary
   since every repo is different.
4. Try it against `assets/fixture-repos/task-manager-api/`, a small self-contained
   fake Node/Express API included specifically for testing this skill, and
   compare against `assets/task-manager-api-onboarding-expected-output.md`.

## Test on a second machine

1. Push this folder to a Git repo (GitHub/GitLab/etc.), or otherwise copy it over.
2. On the second machine, clone/copy the folder into its `.codex/skills/`
   directory.
3. Restart Codex.
4. Run the same test against `assets/fixture-repos/task-manager-api/`.
5. Confirm the output has the same section coverage as on the first machine.

## Files

- `SKILL.md` — required; tells Codex what this skill does and how to run it
- `references/` — discovery checklist (where to look for each section), writing
  guidelines, output template, glossary
- `assets/` — a self-contained fake fixture repo
  (`fixture-repos/task-manager-api/`) plus expected-output onboarding guides,
  used for testing
- `scripts/` — export_docx.py (Markdown to DOCX)
