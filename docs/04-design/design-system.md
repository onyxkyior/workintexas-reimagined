# Design system (concept)

Built on U.S. Web Design System (USWDS) tokens and patterns, written as plain CSS so the whole page stays small. Tokens live in `prototype/src/index.css`.

| Token | Value | USWDS name | Use |
| --- | --- | --- | --- |
| Action | #005ea2 | blue-60v | The only color for buttons, links, the current step and selected filters |
| Action hover / active | #1a4480 / #162e51 | blue-70v / blue-80v | Hover and press |
| Focus ring | #2491ff | blue-40v | 4 px outline on every focusable element |
| Ink / muted ink | #1b1b1b / #565c65 | gray-90 / gray-cool-60 | Text, hints |
| Lines | #dfe1e2 / #71767a | gray-cool-10 / gray-50 | Card borders / input borders |
| Error | #b50909 | red-60v | Field errors |
| Concept banner | #faf3d1 with #ffbe2e | yellow-5 / gold-20v | Unofficial notice on every page |

Type: Public Sans (USWDS font, SIL Open Font License), regular and bold only. Scale 0.94, 1.06, 1.34, 1.95 rem.

Patterns used: one H1 per page that names the page; labels above fields with a hint line; error summary at the top that takes focus, plus the error next to each field; step indicator with text for screen readers; touch targets at least 44 px tall; filters as one row of toggle buttons and selects.

Deliberately not used: the official USWDS "An official website of the United States government" banner, because this is not an official site.

## Screens
`screens/` holds full-page captures at 320 px (phone) and 1280 px (desktop) for each flow, taken by `prototype/e2e/check.cjs` on 17 December 2026.
