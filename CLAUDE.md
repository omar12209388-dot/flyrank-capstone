# CLAUDE.md

Rules for AI assistants working in this repository.

## Stack

- Next.js (App Router), TypeScript in strict mode
- Tailwind CSS, no separate CSS framework
- Vercel for hosting
- Node.js LTS

## Conventions

- Commits follow Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`. One intent per commit.
- Components live in `components/`, one component per file, PascalCase filenames.
- Routes live in `app/`, folders lowercase, `page.tsx` and `layout.tsx` per route.
- Shared helpers live in `lib/`. No business logic inside components.
- Server components by default. Add `"use client"` only when state or browser APIs are needed.
- No secrets in code, prompts or commits. Environment values come from `.env.local`, which is gitignored.
- Every AI-assisted change is disclosed in the pull request or commit body.
- Accessibility: semantic HTML first, labels on every input, visible focus states, contrast checked before merge.

## Working style

- Read the file before editing it.
- Keep diffs small and explain the reasoning in the commit body when the change is not obvious.
- Run `npm run build` before proposing a merge.

## Rules learned from the workflow drill

- Validation logic lives in a pure function (`src/validate.js`) with unit tests, never inline in the page script. Run `node --test test/validate.test.js` before committing.
- Every form input has a `<label for>`, an error element with `role="alert"`, and `aria-invalid` set on failure. Placeholders are not labels.
- Do not rely on native `required` or `type="email"` alone. They accept whitespace-only names and `a@b`. Use `novalidate` and our own checks.
- Prompts must name files, constraints, example inputs and a verification step ("write the code, then write tests and run them").
