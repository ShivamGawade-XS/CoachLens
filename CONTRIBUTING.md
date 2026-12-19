# Contributing to CoachLens

Thank you for helping make cricket coaching analysis more accessible.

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

Read `README.md`, `PRD.md`, `DESIGN_DOC.md`, and `TECH_STACK.md`. Open an issue for architecture changes or new product surfaces. Keep changes reviewable and preserve existing behavior.

## Development standards

- Add or update focused tests for behavior changes.
- Keep AI output separate from measured facts.
- Do not present synthetic demo data as real player performance.
- Validate untrusted input at API boundaries.
- Do not add dependencies without reviewing maintenance, license, bundle size, and security advisories.
- Run `npm test`, `npm run lint`, and `npm run build` before submission.

## Pull requests

Describe the user problem, implementation, tests, and known limitations. Include screenshots for visible UI changes. Link the relevant issue and disclose any data/privacy implications.
