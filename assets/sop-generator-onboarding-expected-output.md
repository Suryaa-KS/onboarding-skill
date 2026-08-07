# Onboarding Guide: sop-generator

## What This Project Does
A Codex CLI skill (not a standalone application) that converts a raw meeting or
support-call transcript into a structured Standard Operating Procedure (SOP). It
follows a fixed template and writing rules so the generated SOP's structure stays
consistent across different transcripts, runs, and machines.

## Running It Locally
This isn't run directly — it's installed as a Codex skill and invoked through
Codex CLI.
```
# Install
copy this folder to ~/.codex/skills/sop-generator
(Windows: C:\Users\<user>\.codex\skills\sop-generator)
restart Codex CLI

# Use
codex
> Generate an SOP from assets/sample-transcript.txt

# Optional — only needed for DOCX export
pip install -r requirements.txt
python scripts/export_docx.py SOP.md Generated_SOP.docx
```

## Architecture Overview
Documented directly in SKILL.md's Workflow section (not inferred): there's no
runtime application — the "system" is a prompt-driven pipeline. Codex reads a
raw transcript, optionally cleans it with `scripts/preprocess.py`, applies the
rules in `references/extraction-rules.md`, writes the result following
`references/writing-guidelines.md` into the structure fixed by
`references/sop-template.md`, and returns Markdown.

## Folder Structure
- `SKILL.md` — the skill definition Codex reads: goal, workflow, rules, test instructions
- `README.md` — human-facing install and test instructions
- `references/` — the rules the skill follows: extraction-rules.md, writing-guidelines.md, sop-template.md, glossary.md
- `assets/` — sample transcripts (a linear one, a two-party one, and 10 helpdesk fixtures) with their matching expected-output SOPs, used for testing
- `scripts/` — preprocess.py (clean a transcript) and export_docx.py (Markdown SOP → DOCX)
- `requirements.txt` — python-docx, only needed for DOCX export
- `.claude/settings.local.json` — local Claude Code permission settings for this folder; unrelated to Codex itself

## Important Entry Points
`SKILL.md` is the entry point — it's what Codex reads to know this skill exists
and how to run it. There's no application code to execute directly; the only
two executable files are `scripts/preprocess.py` and `scripts/export_docx.py`,
both run directly from the command line, not imported as libraries.

## Request / Data Flow
A transcript file (`assets/*.txt`) → optionally cleaned by
`scripts/preprocess.py` (strips filler words/banter) → extracted against
`references/extraction-rules.md` → written into the structure fixed by
`references/sop-template.md` following `references/writing-guidelines.md` →
returned as a Markdown SOP in the chat → optionally passed to
`scripts/export_docx.py` to produce a `.docx` file.

## External Dependencies
`python-docx` (requirements.txt) — only required for the optional DOCX export
step. The core skill has no code dependencies otherwise; extraction is
performed by the Codex model reading the reference files, not by a script.

## Configuration & Environment Variables
Not determined — no `.env` file, config file, or environment variable
references found anywhere in SKILL.md, references/, or scripts/.

## Common Developer Workflows
No build, lint, or CI step. The documented workflow (SKILL.md, "## Test") is:
run the skill against each `assets/*.txt` fixture and compare the result's
structure to the matching `*-expected-output.md` file — section headings,
section order, and step order should match, though exact wording may vary
between runs.

## Things to Know Before Making Changes
- `SKILL.md`'s rules and section order drive every SOP Codex generates —
  changing it changes future output directly, not just documentation.
- `references/sop-template.md`'s section order is authoritative;
  extraction-rules.md and writing-guidelines.md must stay consistent with it.
- Never let PII (names, emails, phone numbers, employee/account IDs, case
  numbers) leak into a generated SOP — an explicit rule in
  `references/extraction-rules.md` ("Personally identifiable information"),
  added because early test fixtures exposed the risk.
- An Escalation section (this attempt failed, hand off now) is easy to confuse
  with a Notes bullet (the same issue recurring later, after this attempt
  already worked) — extraction-rules.md has an explicit rule for telling them
  apart, and several `assets/helpdesk-*.txt` fixtures test it directly.
