# NOTES.md: hand-built components vs shadcn/ui

Disclosure: the three components, their tests and these notes were written with an AI assistant (Claude, in a chat environment, not the Claude Code CLI or Cursor). I did not test in a real browser or with a screen reader. Keyboard behaviour is checked with `@testing-library/user-event` in jsdom (3 tests, passing), and `tsc --strict` compiles with no `any`.

## What I built (playground/src)

- `Modal.tsx`: `role="dialog"`, `aria-modal`, labelled by its title. Focus moves in on open, Tab and Shift+Tab wrap, Escape closes, focus returns to the opener.
- `Tabs.tsx`: tablist/tab/tabpanel roles, roving tabindex, ArrowLeft/ArrowRight with wrap, Home/End.
- `Disclosure.tsx`: a button with `aria-expanded` and `aria-controls`.

## What I did to compare

In a throwaway project I ran `npx shadcn@latest add dialog tabs` (new-york style). It generated `components/ui/dialog.tsx` (156 lines) and `tabs.tsx` (90 lines). Both are thin styling wrappers over `radix-ui` primitives (`Dialog as DialogPrimitive`, `Tabs as TabsPrimitive`), so the behaviour lives in `@radix-ui/react-dialog` and `@radix-ui/react-tabs`. I read the generated files and grepped the Radix dist code. I did not copy shadcn into this repo.

## Concrete gaps in my version

1. **Background is not hidden from assistive tech.** My modal traps Tab, but the page behind it is still in the accessibility tree. Radix Dialog calls `hideOthers` (from `aria-hidden`) and also uses `RemoveScroll`, so it hides the page and locks scrolling. Mine does neither.
2. **No description wiring and no portal.** Radix wires `aria-describedby` to a `DialogDescription` when one exists, and renders through a Portal with an Overlay. Mine renders inline, so a parent with `overflow: hidden` or a z-index can clip it, and it has no click-outside close.
3. **Tabs ignore text direction.** Radix Tabs use `useDirection`/`dir`, so ArrowLeft and ArrowRight swap in right-to-left layouts. Mine always treats ArrowRight as next. This matters for Arabic interfaces.
4. **Tabs lack options.** Radix supports `orientation` (vertical tabs use Up/Down) and `activationMode` (manual activation, where arrows move focus and Enter/Space selects). Mine is horizontal, automatic only.
5. **Focus trap details.** Radix uses focus guards and a FocusScope that handles focus leaving the window and dynamic content. Mine only wraps on the first and last node found at keydown time.

## What I got right on my own

Roving tabindex, `aria-controls`/`aria-labelledby` pairing, wrap-around arrows, Home/End, Escape, and returning focus to the opener.

## Not checked

Real browser behaviour, screen reader output, and visual focus styles. The tests only prove the keyboard logic in jsdom.
