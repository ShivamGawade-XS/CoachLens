# CoachLens Engineering Roadmap

## Milestone 1: Foundation

- close authentication and persistence inconsistencies;
- add Supabase migrations and row-level security;
- remove client-only authorization;
- add parser fixture tests and API boundary tests;
- make demo data unmistakably synthetic;
- establish CI and dependency review;
- align README and architecture claims with source.

**Exit criteria:** reproducible setup, meaningful automated checks, no secrets in source, and no unauthenticated privileged action.

## Milestone 2: Cricket intelligence

- introduce canonical match, innings, batting, bowling, and player models;
- implement deterministic cricket calculations;
- preserve source text and field-completeness metadata;
- create a licensed/public fixture corpus;
- compare parser output against expected fixtures.

**Exit criteria:** documented fact accuracy on a fixed fixture set and explicit handling for missing fields.

## Milestone 3: AI coaching

- feed only validated facts to AI;
- require evidence references in structured output;
- distinguish facts, interpretations, predictions, and recommendations;
- implement confidence and insufficient-data states;
- add coach-reviewed evaluation fixtures.

**Exit criteria:** low unsupported-claim rate and useful, reviewed recommendations without fabricated scores.

## Milestone 4: Player development

- player identity and coach feedback history;
- session goals and progress tracking;
- protected player/team views;
- longitudinal comparisons only after sufficient sample sizes.

**Exit criteria:** no cross-user data access and clear minimum-sample labels.

## Milestone 5: Video research

- assess camera, consent, storage, pose-estimation, and expert-review needs;
- build a constrained internal feasibility prototype;
- do not expose video-derived conclusions as validated facts initially.

**Exit criteria:** expert agreement and useful feedback meet approved thresholds.

## Milestone 6: Open ecosystem

- stable scorecard schema;
- documented data adapters;
- public read-only API;
- plugin boundaries based on community demand.

**Exit criteria:** backward-compatible versioning and documented licensing/data responsibilities.
