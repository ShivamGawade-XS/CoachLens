# Changelog

All notable project changes will be documented in this file.

This project follows a deliberate, reviewable release process. Breaking changes will be called out explicitly before a stable `1.0.0` release.

## Unreleased

- Removed client-only promo bypass codes.
- Corrected local match session lookup to use the existing session storage key.
- Removed the fixed fake player match-impact assignment and return a null/unknown value unless the model supplies one.
- Restricted URL imports from following redirects.
- Added baseline normalization and scorecard parser tests.
- Added contributor, conduct, security, and support documentation.
