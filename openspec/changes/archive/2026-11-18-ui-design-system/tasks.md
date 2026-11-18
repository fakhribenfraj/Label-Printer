# Tasks

## 1. Design tokens

- [x] 1.1 Create CSS variable design tokens (colors, spacing, radius, shadow) in a shared token file and verify all four token categories are defined
- [x] 1.2 Configure Tailwind v4 theme to consume the CSS variables and verify `npm run build` succeeds without theme errors

## 2. Brand color

- [x] 2.1 Define primary brand color from fasthull logo (#e55a20) as a design token and verify WCAG AA contrast for text-on-primary and primary-on-background

## 3. Home page refactor (OrdersTable)

- [x] 3.1 Replace inline styles in OrdersTable with shadcn/ui Card/Table/Button components and Tailwind classes and verify page renders with zero inline `style={{...}}` attributes
- [x] 3.2 Replace hand-rolled toggle buttons with shadcn/ui components and verify all toggle states render correctly

## 4. Cross-page consistency

- [x] 4.1 Apply design tokens to ConfirmationTable where colors drift from the home standard and verify visual consistency across home, Confirmation, and Operation pages
- [x] 4.2 Apply design tokens to OperationCards where colors drift from the home standard and verify visual consistency across all three pages

## 5. Verification

- [x] 5.1 Run `npm run build` and verify no TypeScript or build errors across all modified files
- [x] 5.2 Verify thermal label (`app/print/vertical.css`) is unchanged and print output is unaffected
