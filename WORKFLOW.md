# WORKFLOW.md: vague prompt vs precise prompt

Disclosure: this drill was done with an AI assistant (Claude, working from a chat environment, not the Claude Code CLI or Cursor). Both rounds came from the same assistant and the same conversation, so the brief's "fresh session" condition was NOT met. The round-one prompt was kept to one sentence, but the assistant already had project context, so the gap below is probably smaller than it would be in a truly independent session.

## The two rounds

- Round 1 (branch `round-1-vague`): prompt was one sentence, "make a settings form". Output accepted as is: one HTML file, 3 inputs, a `required` attribute on two, a Save button that shows `alert('Saved')`.
- Round 2 (branch `round-2-precise`): prompt named the fields (name, email, optional age), the rules (name 2-60 chars, email shape, age 13-120 whole number), accessibility constraints, a pure `validateSettings` function, and a verification step: write tests and run them.

## Diff, with specifics

- Correctness: round 1 has no validation code. A name of three spaces passes `required`. Round 2 trims and rejects it. `a@b` also passes native email checks in round 1 but fails `validateSettings`.
- Accessibility: round 1 uses placeholders as the only labels and reports success through `alert()`. Round 2 adds `<label for>`, `role="alert"` error spans, `aria-invalid`, an `aria-live` status line, and moves focus to the first invalid field.
- Edge cases: round 2 handles an empty optional age, `2.5`, `-3`, `abc`, `12`, `121`. Round 1 accepts all of them.
- Review effort: round 1 is 12 lines and quick to read, but a reviewer has to find everything missing. Round 2 is larger (a validator, a page and 5 tests) but the tests state the rules, so review is about checking those rules.

## Mistakes caught

- My first test command, `node --test test/`, failed with a bare "test failed" because it treated the folder as a file. I reran with the file path and all 5 tests passed. I did not hide this.
- Round 1's own flaw: it looks finished, but the form never checks anything beyond non-empty.
- Not caught: I did not test the page in a real browser, only the validator with Node. The HTML and focus behaviour are unverified.

## Rules added

Four rules went into `CLAUDE.md` under "Rules learned from the workflow drill": pure tested validators, label plus alert plus aria-invalid on every input, do not trust native required/email checks alone, and write prompts that name files, constraints, examples and a check.
