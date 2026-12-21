# Tasks

## 1. App background token + white header

- [x] 1.1 Add `--color-background` (light gray, reuse `#f7f9f9`) to the `@theme` block in `app/globals.css` — verify the CSS variable is declared in `@theme`.
- [x] 1.2 Switch `ShellHeader` from `bg-background` to `bg-card` in `components/ShellHeader.tsx` — verify the header element uses `bg-card`.
- [x] 1.3 Verify the app renders with light gray body background and white header/sidebar/sections — verify by running `next build` (or `tsc --noEmit`) and confirming the two changed files compile without errors.
