<!--
Sync Impact Report:

- Version change: none → 1.0.0
- Added sections:
    - Principle 1: Lightweight & Maintainable Code
    - Principle 2: Code Structure and Standards
    - Principle 3: Dependency Management
    - Principle 4: Quality Assurance
- Removed sections: None
- Templates requiring updates:
    - ✅ .specify/templates/plan-template.md (No changes needed)
    - ✅ .specify/templates/spec-template.md (No changes needed)
    - ✅ .specify/templates/tasks-template.md (No changes needed)
    - ✅ .gemini/commands/analyze.toml (No changes needed)
    - ✅ .gemini/commands/clarify.toml (No changes needed)
    - ✅ .gemini/commands/constitution.toml (No changes needed)
    - ✅ .gemini/commands/implement.toml (No changes needed)
    - ✅ .gemini/commands/plan.toml (No changes needed)
    - ✅ .gemini/commands/specify.toml (No changes needed)
    - ✅ .gemini/commands/tasks.toml (No changes needed)
- Follow-up TODOs: None
-->

# discord-msg-resender Constitution

## Core Principles

### I. Lightweight & Maintainable Code
This project MUST prioritize lightweight and maintainable code as its foundational principle. All decisions should be weighed against their impact on simplicity and long-term maintenance.

### II. Code Structure and Standards
- HTML, CSS, and JavaScript MUST be separated into distinct files and folders.
- All HTML MUST adhere strictly to HTML5 standards with semantic markup.
- All CSS MUST be vanilla CSS, following a desktop-first approach.
- All functionality MUST be written in vanilla JavaScript (ES6+).
- Global variables MUST be avoided, and the use of the `var` keyword SHOULD be minimized in favor of `let` and `const`.

### III. Dependency Management
There is a zero-tolerance policy for large frameworks. Only the absolute minimum number of third-party libraries necessary for core functionality MAY be included, and each MUST be justified.

### IV. Quality Assurance
- All images MUST be optimized for fast loading before being added to the project.
- All features MUST be manually tested for proper functionality and mobile responsiveness on at least two major browsers (e.g., Chrome, Firefox) before deployment.

## Governance

Amendments to this constitution require a pull request and approval from the project owner. All code reviews MUST verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2025-09-29 | **Last Amended**: 2025-09-29
