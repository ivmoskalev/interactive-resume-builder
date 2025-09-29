# Tasks: Interactive Resume Builder

**Input**: Design documents from `/specs/001-interactive-resume-builder/`
**Prerequisites**: plan.md (required), research.md, data-model.md, quickstart.md

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `src/`, `tests/` at repository root

## Phase 3.1: Setup
- [X] T001 Create the project structure in the `src` directory with `index.html`, `css/style.css`, and `js/main.js` files.

## Phase 3.2: Core Implementation
- [X] T002 Implement the basic HTML structure of the resume and the customization panel in `src/index.html`.
- [X] T003 Implement the CSS for the resume and the customization panel in `src/css/style.css`.
- [X] T004 [P] Implement the JavaScript functionality for in-place editing in `src/js/main.js`.
- [X] T005 [P] Implement the JavaScript functionality for the customization panel (colors, fonts, sizes) in `src/js/main.js`.
- [X] T006 [P] Implement the JavaScript functionality for photo upload, removal, and styling in `src/js/main.js`.
- [X] T007 Implement the print functionality in `src/js/main.js`.
- [X] T008 Implement the responsive design using media queries in `src/css/style.css`.

## Phase 3.3: Polish
- [X] T009 Manually test all functionality described in `quickstart.md` on Chrome and Firefox.
- [X] T010 Review and refactor the code for clarity, performance, and adherence to the constitution.

## Dependencies
- T001 must be completed before all other tasks.
- T002 and T003 should be completed before T004, T005, T006, T007, and T008.
- T004, T005, and T006 can be worked on in parallel.
- T009 and T010 should be completed after all other tasks.

## Parallel Example
```
# Launch T004, T005, and T006 together:
Task: "Implement the JavaScript functionality for in-place editing in src/js/main.js."
Task: "Implement the JavaScript functionality for the customization panel (colors, fonts, sizes) in src/js/main.js."
Task: "Implement the JavaScript functionality for photo upload, removal, and styling in src/js/main.js."
```
