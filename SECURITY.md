# Security Policy

## Supported versions

The `main` branch is the supported development target. Releases are not yet formally defined.

## Reporting a vulnerability

Do not open a public issue for a suspected vulnerability. Contact the maintainer privately through the support channel listed in `SUPPORT.md`.

Include:

- affected component and environment
- reproduction steps
- impact assessment
- suggested remediation, if available

## Security expectations

- Never commit API keys, passwords, private URLs, or player data.
- Server secrets must remain server-side.
- Authentication and plan authorization must be enforced by the backend, not only the browser.
- Scorecard, OCR, URL, and video inputs must be treated as untrusted.
- Synthetic data must be clearly separated from real match data.
