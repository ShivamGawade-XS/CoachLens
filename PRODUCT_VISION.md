# CoachLens Product Vision

## Purpose

CoachLens is an open-source cricket intelligence platform for amateur coaches, players, academies, and researchers. It turns an imperfect scorecard into transparent match facts, understandable interpretations, and cautious coaching actions.

The primary user is a grassroots coach who has a pasted scorecard or OCR text but little time or analytical infrastructure. The first product promise is not “AI expertise”; it is **faster, reviewable, evidence-linked decisions**.

## Product principles

1. **Measured facts come first.** Player and team records must be separated from model interpretation.
2. **Missing data stays missing.** The system must not convert unavailable evidence into a number or recommendation.
3. **Recommendations are reviewable.** Every coaching statement should identify the underlying fact or explicitly state that it is an interpretation.
4. **Synthetic data is always labeled.** Demo records must never enter real rankings or player history.
5. **Low infrastructure cost.** Features must work with the current React/Vite and Vercel/Supabase architecture before introducing a data platform.
6. **Community verifiability.** Cricket fixtures, scoring rules, and parser behavior need visible tests and reproducible examples.

## Current target users

- **Amateur coaches and team captains:** scorecard understanding and post-match actions.
- **Players:** one-to-one feedback grounded in their own match record.
- **Academies:** consistent coach workflows across squads and sessions.
- **Researchers and developers:** transparent schemas and adapters, once the core model is stable.

## Unique differentiation

CoachLens should differentiate through **evidence provenance**, **coaching workflow**, and **grassroots accessibility**, rather than by replicating a professional broadcast-scoreboard interface.

The intended wedge is a scorecard-to-coaching workflow that:

- normalizes different pasted scorecard formats;
- calculates verifiable cricket facts;
- preserves source text and field completeness;
- separates raw facts, interpretations, model predictions, and recommendations;
- makes limitations visible to coaches and players;
- enables shared team history without requiring proprietary match data.

## Proposed feature ranking

| Priority | Feature | Problem solved | User | Data needed | Main limitation | Success measure |
|---|---|---|---|---|---|---|
| P0 | Canonical scorecard intake | Different formats make analysis slow and inconsistent | Coaches | Source text, innings, player, dismissal, over records | OCR and third-party formats are imperfect | >95% fixture agreement for fixtures; lower correction/time rate |
| P0 | Verified match facts | Coaches cannot trust broad AI claims | Coaches, players | Validated innings/batting/bowling facts | Small samples and missing balls | Fact citation correctness; unsupported claim rate |
| P1 | Evidence-linked coaching summaries | Generic feedback does not change behavior | Coaches | Verified facts, coach context | Tactics are context dependent | Coach-rated usefulness; recommendation acceptance |
| P1 | Player development history | Post-match feedback is lost | Coaches, players | Consistent player identity, goals, session notes | Identity matching and participation | Goal completion; repeat weekly use |
| P1 | Protected team workspaces | Coaches need shared, private team records | Academies, teams | Roster, membership, match history | Access control and membership complexity | Returning team adoption; permission incidents |
| P2 | Dataset adapters and public API | Cricket data remains trapped in local tools | Developers, researchers | Versioned schemas and adapter contracts | Data licensing and quality vary | Adapter coverage; API reliability |
| P3 | Video feedback | Visual technique problems need time-coded coaching | Coaches, players | Consented video and pose/technique annotations | Angle, lighting, occlusion, hardware | Expert agreement; useful feedback per clip |

## Long-term stages

1. Foundation: reliable app, tests, security boundaries, and accurate documentation.
2. Cricket intelligence: canonical scorecard model and deterministic analytics.
3. AI coaching: facts, retrieval, explainability, and evidence-linked recommendations.
4. Player development: goals, sessions, feedback, and progress history.
5. Team and academy: protected squads, scheduling, and reports.
6. Open ecosystem: versioned APIs, adapters, integrations, and community modules.
7. Sustainability: governance, stable releases, maintainer succession, and research partnerships.
