# Comparative Product Research

This review is limited to public repositories that were accessible through GitHub in December
2026. It identifies patterns and gaps; it does not claim that these projects are production
systems or copying their proprietary implementations.

## Public comparison set

| Project | Public pattern | CoachLens relevance | Limitation |
|---|---|---|---|
| [CricScope](https://github.com/Arnav-Singh-5080/CricScope) | Win-probability dashboard using historical ball-by-ball delivery data | Demonstrates the value of an explicit model pipeline, evaluated features, and probability presentation | IPL-style dataset scope; deployment and data licensing need separate review |
| [CricketLytics](https://github.com/akshaybahadur21/CricketLytics) | MediaPipe-based batting/bowling front/side view analysis | Confirms lightweight pose-analysis interest | Prototype-oriented; camera angle, coaching validity, and longitudinal evidence are not established |
| [Cricket Analytics Studio](https://github.com/nerellabharath007-oss/Cricket-Analytics-Studio) | Wicket detection, delivery segmentation, trajectory, and spatial analysis | Shows plausible later-stage video modules | Public description alone does not prove model accuracy or accessibility |
| [cricket-scorecard-parser](https://github.com/STYOP2122/cricket-scorecard-parser) | Node/Puppeteer scorecard parsing | Reinforces parser and ingestion as a necessary subsystem | Source scope and maintenance status are limited; no evidence of multi-format coverage |

## Patterns observed

### Ball-by-ball prediction

The more credible public projects begin with a defined dataset, feature schema, and evaluation
workflow. Match prediction is not the same as coaching advice. A probability should include
dataset scope and confidence; it should not become a prescriptive “coach action” without a
separate tactical model.

### Video analysis

Public cricket video repositories overwhelmingly show isolated prototypes: pose detection,
camera/view selection, shot or delivery detection, and demonstration videos. Most do not establish
expert agreement, longitudinal player outcomes, consent, or production hardware requirements.
CoachLens should therefore treat video as a research stage, not as the foundation for launch.

### User workflow

Existing public examples often optimize an analysis artifact or dashboard. They provide less
evidence around coach follow-through: session plans, goals, feedback, player history, or whether
the insight changes behavior. That workflow is the strongest underserved opportunity for
CoachLens.

## Underserved opportunity

CoachLens should avoid becoming a “dashboard clone” or an unrestricted LLM layer. Its most
credible differentiation is:

1. grassroots scorecard intake;
2. a visible and reviewable cricket fact model;
3. coaching actions linked to those facts;
4. player-development history;
5. protected team/academy workspaces;
6. adapter-friendly open data contracts.

## Feature trade-off conclusions

| Candidate | User value | Feasibility now | Cost | Recommendation |
|---|---|---:|---:|---|
| Verified scorecard fact model | High | Medium | Medium | Build first |
| Evidence-linked match summary | High | Medium | Medium | Build with validated facts |
| Player development history | High | Medium | Medium | Build after identity and persistence |
| Team workspace | High | Medium | Medium | Build after RLS/auth foundations |
| Ball-by-ball live coaching | Medium-high | Medium | Medium | Prototype only after canonical over data |
| Public API/adapters | Medium-high | Medium | Medium | Add after schemas stabilize |
| Video/pose coaching | High potential | Low-medium | High | Research-only first |
| Multi-sport expansion | Low initially | Medium | High | Defer |

## Research limitations

- README descriptions do not verify implementation quality.
- Public repository names and stars are not a measure of market fit.
- Proprietary cricket platforms and private academy tools could not be evaluated.
- No coach interviews or field studies are recorded in this repository.
- Any market size or monetization figure remains unvalidated until user research exists.
