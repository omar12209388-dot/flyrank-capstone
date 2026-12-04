# AUDIT.md: accessibility and performance audit of the settings page

Disclosure: the page changes and this write-up were made with an AI assistant (Claude, chat environment, not Claude Code or Cursor). The Lighthouse numbers below come from real runs; I did not edit them.

## Scope, stated plainly

This repo has no deployed capstone app yet. I audited the small settings form from the FE-03 drill instead, served locally (`python3 -m http.server`, Chrome headless, Lighthouse 13.7.0, categories: performance, accessibility, best practices, SEO). Production-URL numbers, real network conditions and a real app are NOT covered.

- Before: `audit/before.html`, the round-1 (vague prompt) page exactly as generated.
- After: `audit/after.html`, the round-2 form with `audit/validate.js`, wrapped in a proper document (doctype, `lang`, charset, viewport, title, `<main>`, `<h1>`, visible focus style).

## Results

| Category | Before | After |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 72 | 100 |
| Best practices | 88 | 96 |
| SEO | 80 | 90 |

Screenshots of the two Lighthouse reports (`lh-before.png`, `lh-after.png`) are attached to the portal submission.

## What was failing before, and what fixed it

- Accessibility: no `<title>` (document-title), no `lang` on `<html>` (html-has-lang), no `<main>` landmark (landmark-one-main). Fixed by the document wrapper.
- Best practices: no doctype (quirks mode) and no charset declaration. Fixed.
- SEO: no `<title>` and no meta description. Title fixed.

## Still failing after

- SEO meta-description: not added, because this is a form page, not a public page.
- Console error in both runs: a 404 for `/favicon.ico` from the local test server. It is a side effect of my test setup, not a page bug.

## Limits of this audit

Lighthouse only runs automated checks, so the 100 does not prove the page is accessible. The label, error and focus changes from round 2 did not move the score because the placeholder-only inputs in round 1 already passed Lighthouse's label check; I believe they are still worse for real users (a placeholder disappears when typing) but that belief is not measured here. No screen reader or manual keyboard pass was done on this page. Performance was already 100 for a page this small, so there was nothing to improve.
