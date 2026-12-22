# Changelog

All notable project changes will be documented in this file.

This project follows a deliberate, reviewable release process. Breaking changes will be called out explicitly before a stable `1.0.0` release.

## Unreleased

- Added GitHub Actions checks for tests, lint, build, and production dependency audits.
- Updated the public README and interface copy to distinguish implemented prototypes from validated capabilities.
- Upgraded Vite and remediated reported direct and transitive dependency vulnerabilities; the complete dependency audit is clean.
- Removed the browser-prefixed Groq secret fallback, require production rate limiting, and validate AI proxy request size, message shape, models, and generation limits.
- Updated jsPDF and React Router to versions with fixes for reported production dependency advisories.
- Added API proxy validation tests.
- Removed client-only promo bypass codes.
- Corrected local match session lookup to use the existing session storage key.
- Removed the fixed fake player match-impact assignment and return a null/unknown value unless the model supplies one.
- Restricted URL imports from following redirects.
- Added baseline normalization and scorecard parser tests.
- Added contributor, conduct, security, and support documentation.
