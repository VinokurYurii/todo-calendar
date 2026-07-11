<!--
Sync Impact Report
==================
Version change: (template, unratified) → 1.0.0
Modified principles: N/A (initial ratification)
Added principles:
  - I. Code Quality
  - II. Testing Standards (NON-NEGOTIABLE)
  - III. User Experience Consistency
  - IV. Performance Requirements
Added sections:
  - Additional Constraints
  - Development Workflow
  - Governance
Removed sections: none
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ no changes needed (Constitution Check gate already generic)
  - .specify/templates/spec-template.md ✅ no changes needed (already technology-agnostic)
  - .specify/templates/tasks-template.md ✅ no changes needed (test tasks already conditional/optional)
  - .specify/templates/checklist-template.md ✅ no changes needed (generic template)
Follow-up TODOs: none
-->

# Short Todos Constitution

## Core Principles

### I. Code Quality

Code MUST be simple, readable, and self-explanatory before it is clever. Naming MUST
convey intent so that comments explaining "what" are unnecessary; comments are reserved
for non-obvious "why" (a constraint, workaround, or invariant). Every function and module
MUST have a single clear responsibility — no speculative abstractions or configuration
options for hypothetical future needs (YAGNI). All code MUST pass an automated linter and
formatter with zero warnings before merge, and public functions/CLI entry points MUST
carry type hints that a type checker can verify. Duplication of more than a couple of
similar lines does not by itself justify a new abstraction; an abstraction is only
introduced once a second real use case demands it.

**Rationale**: A todo application lives or dies on how quickly a contributor (including a
future version of the current author) can trust and modify it. Enforcing readability and
restraint at commit time is far cheaper than untangling accumulated complexity later.

### II. Testing Standards (NON-NEGOTIABLE)

No behavior is considered complete until it is covered by an automated test that fails
without the change and passes with it. Every bug fix MUST add a regression test
reproducing the failure before the fix is applied. The full test suite MUST pass locally
before a change is proposed for merge, and MUST run automatically on every push; a change
that breaks the suite MUST NOT be merged regardless of urgency. Tests MUST be
deterministic and independent — no shared mutable state, ordering dependencies, or
reliance on wall-clock time or external network access. Tests describe expected behavior
first; implementation follows.

**Rationale**: This project has no manual QA step. Automated tests are the only guardrail
against regressions, so they must be trustworthy (deterministic) and mandatory
(non-negotiable), not aspirational.

### III. User Experience Consistency

All user-facing surfaces (CLI commands, flags, prompts, output formatting, and error
messages) MUST follow one consistent vocabulary and structure across the entire tool —
the same verb means the same action everywhere, and the same noun means the same entity
everywhere. Error messages MUST state what went wrong and what the user can do about it;
a stack trace or bare exception is never an acceptable end-user-facing error. Output MUST
be predictable for scripting: human-readable formatting by default, with any
machine-readable mode (e.g., JSON) kept structurally stable across releases. Any change
that alters existing command syntax, flags, or output shape is a breaking change and MUST
be called out explicitly (e.g., in the changelog or PR description) rather than shipped
silently.

**Rationale**: A todo tool is used in short, frequent bursts; inconsistency in commands or
confusing errors costs the user more, proportionally, than in a tool used in long
sessions. Consistency and clear errors are what make the tool fast to use without
re-reading documentation.

### IV. Performance Requirements

Everyday operations (adding, listing, completing, and searching todos) MUST feel
instantaneous to a human — target under 100ms perceived latency for typical data sizes
on typical hardware. Any change touching a hot path (startup, list rendering, storage
read/write) MUST be measured before and after the change when there is reason to suspect
a regression; a change that measurably regresses a common operation MUST NOT be merged
without an explicit, documented justification. Implementations MUST avoid unbounded
loading of full datasets into memory when an incremental or streaming approach is
available, so performance does not silently degrade as a user's todo list grows.

**Rationale**: The entire value proposition of a "short todos" tool is speed of capture
and review. A slow todo tool defeats its own purpose, so performance is a first-class
requirement, not an afterthought optimization pass.

## Additional Constraints

The project targets Python and MUST keep its dependency footprint minimal — a new
runtime dependency MUST be justified by a capability that would otherwise require
substantial custom code, not by convenience alone. Persisted user data (the todo store)
MUST remain in a plain, inspectable, human-recoverable format so a user is never locked
out of their own data by the tool. Any new dependency or storage format MUST be
compatible with running fully offline, since a todo list MUST remain usable without
network access.

## Development Workflow

Every change MUST go through review (self-review is acceptable for a solo contributor,
but MUST explicitly re-check this constitution's principles before merge) covering: code
quality (readability, no unjustified abstraction), passing tests plus any newly required
regression tests, no unflagged user-facing behavior changes, and no unaddressed
performance regression on a hot path. A change that violates a principle MUST either be
revised to comply or MUST document the violation and its justification in the relevant
plan's Complexity Tracking section before proceeding.

## Governance

This constitution supersedes any conflicting practice, template default, or ad-hoc
convention used elsewhere in the repository. Amendments MUST be made by editing this
file, incrementing the version per semantic versioning (MAJOR for incompatible principle
removals/redefinitions, MINOR for new principles or materially expanded guidance, PATCH
for wording/clarification fixes), and updating the Sync Impact Report at the top of this
file. Every feature plan MUST pass the Constitution Check gate defined in
`.specify/templates/plan-template.md` before implementation begins, and again after
design; unresolved violations MUST be justified in that plan's Complexity Tracking table
or the plan MUST be revised until compliant.

**Version**: 1.0.0 | **Ratified**: 2026-07-11 | **Last Amended**: 2026-07-11
