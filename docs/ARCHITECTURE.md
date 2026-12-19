# Current and target architecture

## Current implementation

CoachLens is currently a client-heavy React/Vite application:

- React Router serves public, authenticated, and share routes.
- Supabase is an optional authentication and persistence provider.
- localStorage and sessionStorage provide fallback/demo/local behavior.
- Vercel Edge functions proxy AI and URL-import operations.
- Groq inference is used for match summaries and coach tools.
- Tesseract OCR runs in the browser.
- Recharts, html2canvas, jsPDF, and Canvas generate visual outputs.

The repository does not yet provide a canonical cricket scorecard database model. Current analysis is primarily generated from raw text through an LLM.

## Target boundaries

```text
Scorecard/video source
        |
        v
Ingestion adapters -> completeness/source metadata
        |
        v
Validated cricket facts (versioned domain model)
        |
        +--> Deterministic match/player/team analytics
        |
        +--> Retrieval -> constrained AI interpretation
        |
        v
Verified UI output: facts, interpretations, predictions, recommendations
```

## Domain model

The first stable domain entities should be:

- `Match`: format, source, phase, teams, dates, completeness.
- `Innings`: batting team, bowling team, total, wickets, overs, source.
- `BattingInning`: player, runs, balls, fours, sixes, dismissal, innings position.
- `BowlingInning`: player, overs, maidens, runs, wickets, economy.
- `PlayerAppearance`: player identity, match, role, team, verified facts.
- `CoachingObservation`: linked facts, interpretation, recommendation, confidence, provenance.

No SQL migration or video storage should be introduced until a real use case and data model are approved.

## Trust boundaries

1. API routes validate HTTP method, body size, enums, and request shape.
2. Provider credentials remain server-only.
3. AI output is JSON-validated and fact-cited.
4. Supabase row-level security defines all cross-user access.
5. Shared links have explicit expiration or revocation policy.
6. Demo and production records are separated in UI and persistence.

## Deferred infrastructure

Do not introduce a queue, worker cluster, cache, vector database, or dedicated ML service for the next foundation stage. Add them only when measured load or a real background-video workflow requires them.
