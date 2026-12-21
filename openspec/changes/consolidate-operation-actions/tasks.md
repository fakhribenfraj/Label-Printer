# Tasks

## 1. Setup

- [ ] 1.1 Add `@radix-ui/react-dropdown-menu` dependency to package.json and install — verify: `npm install` succeeds and package appears in package.json dependencies

## 2. Core Implementation

- [ ] 2.1 Replace the three-button actions row in OperationCards.tsx with selected-item count, Print button, and 3-dots trigger — verify: actions bar shows count, print button, and 3-dots when ≥1 item selected; hidden when nothing selected
- [ ] 2.2 Implement dropdown menu with Mark prepared and Mark unprepared items, wired to existing handlers — verify: clicking 3-dots opens menu; menu items mark selected orders prepared/unprepared correctly

## 3. Verification

- [ ] 3.1 Run `npm run build` to verify no TypeScript or build errors — verify: build completes successfully
- [ ] 3.2 Verify menu accessibility: Escape closes menu, click outside closes menu — verify: both interactions close the open menu

## Workflow follow-up

- Run `/opsx-propose` to move this change from planning to implementation-ready state.
- Run `/opsx-apply` to implement the change once tasks exist.
