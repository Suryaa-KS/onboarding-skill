---
name: onboarding-guide
description: Generate a comprehensive onboarding guide for a codebase — what it does, how to run it, architecture, folder structure, entry points, data flow, dependencies, configuration, workflows, and gotchas.
---

# Onboarding Guide Skill

## Goal
Given a repository, produce a single onboarding document that tells a new
developer everything an existing developer on the project would want them to
know before they start.

Trigger phrase: "Onboard me to this repository."

## Workflow
1. Identify the repo root (the path the user points to, or the current working
   directory if none is given).
2. Gather evidence by exploring the repo, following
   references/discovery-checklist.md — for each of the 10 required sections, look
   in the specific files/locations that checklist names (README, manifest files,
   entry points, CI config, .env.example, etc.). Read actual file contents; don't
   guess from folder/file names alone.
3. For each of the 10 sections, write it using only what was found in step 2. If a
   section has no evidence anywhere in the repo, say so explicitly (see
   references/writing-guidelines.md, "Handling missing information") instead of
   inventing plausible-sounding content.
4. Fill in references/onboarding-template.md, keeping all 10 sections in order —
   never drop a section, even if its content is just "Not determined."
5. Output the finished guide as Markdown in the chat response.
6. If the user asks to save it:
   - Markdown: write the guide directly to `ONBOARDING.md` in the repo root.
   - DOCX: save the Markdown to a file (e.g. `ONBOARDING.md`) and run
     `python scripts/export_docx.py ONBOARDING.md Onboarding_Guide.docx`.

## Rules
- Never invent an architecture, dependency, config value, or workflow that isn't
  actually present in the repo. A wrong guess is worse than an honest gap — mark
  it "Not determined" instead (see references/discovery-checklist.md).
- Never include secrets or literal values from a real `.env` file — describe
  configuration by variable name and purpose only, the same way you'd read
  `.env.example`, never a populated `.env`.
- Always produce all 10 sections, in the fixed order given in
  references/onboarding-template.md, even when some are thin.
- Keep each section to what a new developer needs on day one — link to deeper
  docs in the repo rather than reproducing them in full.
- Use Markdown output, matching references/onboarding-template.md exactly, so
  onboarding guides stay consistent across different repos and different runs.

## Test
`assets/` contains one real fixture (a pointer to this project's sibling
repo, `sop-generator`) and one self-contained fake fixture
(`assets/fixture-repos/task-manager-api/`), each with a matching
`*-onboarding-expected-output.md`. After generating a guide for either, compare
its structure and section content against the matching expected output — section
order and coverage should match; exact wording may vary slightly between runs.
