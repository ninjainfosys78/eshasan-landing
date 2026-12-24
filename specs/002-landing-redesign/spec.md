# Feature Specification: landing page redesign

**Created**: 2026-12-22 | **Status**: Awaiting owner review

## User story (P1)
A visitor understands within the first screen what eShasan is and that the company works with local governments.

## Requirements
- FR-001: Content stays as before, in English and Nepali: design changes only.
- FR-003: No national emblem, and nothing implying eShasan is a government body.
- FR-005: The hero animates how information moves between citizens, eShasan's six modules and the palika office, with pause and reduced-motion support.
- FR-004: Only the landing page changes; follows `DESIGN.md` and site-kit.

## Open
Owner review. Other pages follow after approval.

## Tasks
- [x] T001 New sections in `src/components/landing/`, styles in `src/styles/landing.css`
- [x] T002 Browser check, mobile and desktop
- [ ] T003 Owner review
- [ ] T004 Remove the old landing components once approved

## Second page: Products (owner asked)
Same content and order as before (hero, modules, highlights, reasons, closing banner), in the home page style.
- [x] T005 Redesign `/products`
- [ ] T006 Owner review

## Remaining pages (owner asked)
Solutions, Resources, About, Contact, Privacy, Terms: same content and section order, home page style.
- [x] T007 Redesign the remaining pages
- [ ] T008 Owner review

## Distinct layouts (owner asked)
Same theme and content; every inner page has its own composition (`src/styles/pages.css`).
- [x] T009 Redesign layouts per page
- [ ] T010 Owner review
