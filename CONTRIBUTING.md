# Contributing to CoachLens

Thank you for helping make cricket coaching analysis more accessible.

CoachLens is a collaborative transformation led by Shivam Mahesh Gawade, built alongside
Ashwith Ashok Shetty, with Rahul Ravi Rathod as part of the original project team. New
contributors are welcome to shape the product and implementation; participation is not limited
to the founding team.

## Development setup

Requirements:

- Node.js 20+
- npm

```bash
npm ci
npm run dev
```

Create a `.env.local` for local provider credentials. Never commit credentials.

## Before a change

Read `README.md`, `PRODUCT_VISION.md`, `PRD.md`, `DESIGN_DOC.md`, and `TECH_STACK.md`.
Browse the [open issues](https://github.com/ShivamGawade-XS/CoachLens/issues) for scoped work.
For a new feature or architectural change, open a proposal issue first so the user need, data,
limitations, and acceptance criteria can be discussed. Do not start major architecture changes
without maintainer agreement.

## Good first contributions

- Start with [parser fixtures](https://github.com/ShivamGawade-XS/CoachLens/issues/4) or another issue labeled `good first issue`.
- Improve [scorecard demo-data labeling](https://github.com/ShivamGawade-XS/CoachLens/issues/6) or [keyboard/screen-reader access](https://github.com/ShivamGawade-XS/CoachLens/issues/8).
- Add [metric glossary documentation](https://github.com/ShivamGawade-XS/CoachLens/issues/9) or [run-rate parser tests](https://github.com/ShivamGawade-XS/CoachLens/issues/10).
- Improve keyboard navigation, labels, contrast, or responsive behavior.
- Add focused tests for an existing pure utility.
- Clarify a setup or limitation in documentation.
- Reproduce a parser edge case and file it with a minimal, anonymized example.

## Current transformation work

These are real, scoped pieces of the open-source roadmap:

- [#4 Parser fixture tests](https://github.com/ShivamGawade-XS/CoachLens/issues/4) — newcomer-friendly, testing.
- [#2 Versioned cricket scorecard model](https://github.com/ShivamGawade-XS/CoachLens/issues/2) — intermediate, data model.
- [#1 Deterministic cricket statistics](https://github.com/ShivamGawade-XS/CoachLens/issues/1) — intermediate, analytics; builds on the agreed schema.
- [#3 Supabase schema and access policies](https://github.com/ShivamGawade-XS/CoachLens/issues/3) — advanced, backend/security.
- [#5 Evidence-linked AI insights](https://github.com/ShivamGawade-XS/CoachLens/issues/5) — advanced, AI/evaluation.

These issues define proposed work, not completed features. Ask questions or volunteer in the issue
before beginning substantial implementation. If you are new to cricket analytics or the codebase,
pair with a maintainer and start with tests, docs, or a minimal fixture contribution.

The wider backlog is organized in issue titles by level: **Beginner** (focused tests, accessibility,
documentation, and demo clarity), **Intermediate** (cricket scoring rules, input quality, adapters,
localization, and offline workflow), **Advanced** (security, identity, team permissions, AI
evaluation, player development, CI, and API design), and **Research** (coach discovery and video
feasibility). Browse the [full open backlog](https://github.com/ShivamGawade-XS/CoachLens/issues)
and choose work that matches your interests; levels describe expected scope, not contributor worth.

Avoid adding real player data. Use synthetic fixtures that are clearly marked as synthetic or
data that is explicitly licensed for reuse.

## Issue and review workflow

1. Pick an open issue with clear acceptance criteria; ask a question in the issue if anything is
   unclear.
2. Keep the change focused and make a draft pull request early if collaboration would help.
3. Link the issue, explain the user impact, and include tests, limitations, and privacy notes.
4. A maintainer reviews correctness, test coverage, data provenance, accessibility, and security.
5. Contributors should not merge their own pull requests unless maintainers explicitly delegate
   that responsibility.

## Development standards

- Add or update focused tests for behavior changes.
- Keep AI output separate from measured facts.
- Do not present synthetic demo data as real player performance.
- Validate untrusted input at API boundaries.
- Do not add dependencies without reviewing maintenance, license, bundle size, and security advisories.
- Run `npm test`, `npm run lint`, and `npm run build` before submission.

## Pull requests

Describe the user problem, implementation, tests, and known limitations. Include screenshots for visible UI changes. Link the relevant issue and disclose any data/privacy implications.

## Maintainer responsibilities

The project lead/maintainer coordinates triage, architecture decisions, review, releases, and
security reports. Review should be respectful, timely, and focused on acceptance criteria.
Contributors can propose roadmap changes through issues; maintainers should explain decisions
and preserve project history in documentation.
