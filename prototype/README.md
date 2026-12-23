# Prototype

Unofficial concept. 900 made-up jobs and employers (12 written by hand, 888 generated from a fixed seed). Nothing typed is sent anywhere; the SSN field only accepts the demo value 000-00-0000 and is never stored.

Flows (approved 17 Dec 2026): guest search and job page, register on a phone in 4 steps, apply or save from a job page.

```
npm install
npm run dev          # local site
npx vitest run       # unit and flow tests
npm run build && npx vite preview --port 4173 &
node e2e/check.cjs   # axe (WCAG 2.2 AA tags), one-H1, no sideways scroll at 320 px, keyboard skip link; saves screenshots
```

Measured on 17 Dec 2026 (this prototype only, not a comparison claim): production build about 360 KB uncompressed, including 2 font files; 0 axe violations on 8 pages at 320 px and 1280 px; 14 of 14 tests pass (re-run 22 Dec after adding 888 generated jobs and the fit check).

Fonts: Public Sans from USWDS, SIL Open Font License.
