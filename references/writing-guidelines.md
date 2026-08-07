Always:
- Write for a developer who has never seen this codebase — no assumed context.
- Keep each section to what's needed on day one; link to a deeper doc in the repo
  rather than reproducing it in full.
- Use imperative, concrete language for "How do I run it locally?" — exact
  commands in a fenced code block, not paraphrased steps.
- State folder purposes based on what's actually in them, not a guess from the
  name alone (e.g. don't assume `utils/` just because it's a common name — check
  what's in it).
- Use a fenced code block for command sequences and folder-tree listings.
- Keep section headings exactly as in references/onboarding-template.md, in the
  same order, for every repo.

Never:
- Invent an architecture, dependency, config variable, or workflow not actually
  present in the repo.
- Include values from a real, populated `.env` file — describe configuration by
  variable name and purpose only (see references/discovery-checklist.md, section
  8).
- Pad a thin section with generic advice that isn't specific to this repo (e.g.
  "follow good coding practices") — an honest "Not determined" is more useful
  than filler.
- Drop a section because it's thin — keep all 10, mark what's missing instead of
  omitting the heading.

## Handling missing information

When references/discovery-checklist.md turns up nothing for a section, write:
"Not determined — no [specific thing checked] found in this repo." Name what you
looked for, so a reader knows the gap was checked for, not skipped.

## Folder structure section

List top-level folders only, one line each, unless a folder's purpose genuinely
needs a nested breakdown to be useful (e.g. `src/` in a small app is often worth
one level deeper). Don't reproduce a full recursive file tree — that's what the
reader's own file explorer is for.
