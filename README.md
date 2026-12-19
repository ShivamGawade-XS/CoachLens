# CoachLens

Open-source cricket scorecard analysis and AI-assisted coaching prototypes for players, coaches, and researchers.

CoachLens explores how match records can support more specific coaching conversations. It combines scorecard input, experimental analysis workflows, and browser-based coaching tools. The project is early-stage: the product is not a source of official statistics or validated coaching advice.

## Implementation status

| Area | Current status |
|---|---|
| Scorecard paste and OCR | Prototype available; scorecard formats vary and OCR text must be checked |
| Groq-backed match analysis | Available when configured; generated text is unverified and may be wrong |
| Player/team history | Browser storage is used; optional Supabase integration is not production-validated |
| Coach tools | Browser workflows exist; calculations and generated recommendations are not independently validated |
| Authentication and authorization | Integration exists, but production persistence, access control, and RLS are not verified |
| Canonical cricket data model and validated statistics | Not implemented |
| Video and pose analysis | Not implemented |
| Public API and plugin ecosystem | Not implemented |

Demo fixtures are synthetic and must not be presented as real player performance. Do not use generated output as official statistics, selection decisions, or training prescriptions without independent review. Avoid uploading sensitive athlete data.

Read [PRODUCT_VISION.md](PRODUCT_VISION.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/ROADMAP.md](docs/ROADMAP.md) for the product and engineering direction.

CoachLens is a collaborative project led by Shivam Mahesh Gawade, built alongside Ashwith Ashok Shetty, with Rahul Ravi Rathod as part of the project team. It is not a solo project; the open-source roadmap is intended to welcome contributors beyond the founding team.

---

## Product direction

The project is focused on making cricket analysis more accessible to grassroots players and coaches. Its differentiator is an evidence-first workflow: distinguish scorecard facts from heuristics and AI-generated interpretation, make uncertainty visible, and help a coach decide what to verify next. That approach is a goal, not a capability the current prototype fully delivers.

---

## What the prototype contains

- Scorecard paste, URL import, and browser-based OCR. Imports and extracted text need human review.
- AI-generated match summaries and coaching suggestions through server-side Groq API routes. These are drafts, not verified facts.
- Match, player, and team views with charts and coaching workflows. Some displayed interpretations are heuristic or model-generated rather than validated cricket metrics.
- Browser-based storage and an optional Supabase integration. Multi-user access control and cloud persistence are not ready for production use.

The interface also contains experimental tools for in-match suggestions, target estimates, squad selection, and player comparisons. They are not validated decision systems. Video analysis, a canonical scorecard model, official data integrations, a stable public API, and a plugin system are not shipped.

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/ShivamGawade-XS/CoachLens.git
cd CoachLens
npm ci
```

### Environment variables

Copy `.env.example` to `.env.local` and add only the services you configure. `GROQ_API_KEY` is a server-side secret and must never use a `VITE_` prefix. Vite exposes `VITE_*` values in browser bundles; only put public configuration there. A Supabase anon key is public by design and is safe only when database policies are configured correctly. Never expose a Supabase service-role key.

For production AI endpoints, configure `GROQ_API_KEY` and both Upstash rate-limit values (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) in the hosting provider. Configure Supabase only if its URL, public anon key, and database policies are set up. Environment files are ignored by Git.

### Run Locally

The Vite server runs the browser application only; it does not serve the Vercel API routes. To exercise AI features locally, run the project with the Vercel CLI (`vercel dev`) from a linked project and configure the required server-side environment variables.

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## Tech Stack

| Layer | Tool |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| AI integration | Groq via Vercel API routes (optional; generated output is unverified) |
| OCR | Tesseract.js in the browser |
| Visualisation and exports | Recharts, html2canvas, jsPDF, Canvas API |
| Persistence/auth integration | Browser storage; optional Supabase integration (not production-validated) |
| Deployment target | Vercel configuration is present; live deployment health has not been verified |

---

## Project Structure

```
CoachLens/
├── public/
├── src/
│   ├── components/
│   │   ├── BestXISelector/         # AI squad selection
│   │   ├── ChatAssistant/          # Floating AI coach chat
│   │   ├── ChokeDetector/          # Big-match pressure dropoff analysis
│   │   ├── CoachBrief/             # Pre-match decision document
│   │   ├── Dashboard/              # Match history + season form
│   │   ├── FormalReportModal/      # Full AI coaching report
│   │   ├── InstagramCard/          # Canvas 1080×1080 shareable graphic
│   │   ├── LiveMatchAssistant/     # Ball-by-ball dugout tool
│   │   ├── MomentumChart/          # Over-by-over momentum visualisation
│   │   ├── PlayerCard/             # Individual player analysis cards
│   │   ├── PlayerComparison/       # Head-to-head selection tool
│   │   ├── RunRateChart/           # Run rate line chart with turning point
│   │   ├── ScoreboardInput/        # Paste + load sample + import URL
│   │   ├── ScorecardScanner/       # Tesseract.js OCR photo scanner
│   │   ├── ShotWeaknessMapper/     # Dismissal pattern + opponent brief
│   │   ├── SquadRotationPlanner/   # Tournament workload AI planner
│   │   ├── TargetScoreAdvisor/     # Live par score calculator
│   │   ├── TeamReport/             # Team-level pattern summary
│   │   └── WhatsAppModal/          # Player message generator
│   │
│   ├── pages/
│   │   ├── AnalysisFlow.jsx        # Step-by-step match analysis flow
│   │   ├── AppPages.jsx            # Teams + Settings components
│   │   ├── CoachTools.jsx          # All 8 live tools hub
│   │   ├── LandingPage.jsx         # Marketing home page
│   │   ├── MatchResults.jsx        # Per-match analysis view
│   │   ├── PlayerProfile.jsx       # Cross-match player profile
│   │   └── TeamProfile.jsx         # Team management page
│   │
│   ├── services/
│   │   ├── groqService.js          # Groq API calls + tone + progress callbacks
│   │   └── storageService.js       # localStorage + demo seeding
│   │
│   └── utils/
│       ├── coachingMetrics.js      # Clutch factor, pressure index
│       ├── fallbackData.js         # Pre-cached demo responses
│       ├── mismatchLogic.js        # Role/position mismatch detection
│       ├── parseScorecard.js       # Input preprocessing
│       └── seasonScoring.js        # Cross-match season form engine
│
├── .env.example
├── .gitignore
├── package.json
├── PRD.md
├── DESIGN_DOC.md
├── TECH_STACK.md
└── README.md
```

---

## How It Works

### Post-Match Flow
1. **Paste** a CricHeroes scorecard (or click "Load Sample")
2. **Select** format (T20/ODI) and phase focus
3. **Analyze** — configured API routes request generated analysis from Groq
4. Review the player, team, and coach views; verify every factual statement against the source scorecard

Experimental tools may provide model-generated or heuristic suggestions. Treat them as ideas for human review, not as measured performance or validated tactical advice.

---

## AI Prompt Design

Prompts request evidence-linked and uncertainty-aware responses, but prompt instructions do not guarantee factual accuracy:

```
Rules:
✓ Prefer facts explicitly present in the supplied scorecard
✓ Flag missing or ambiguous information
✓ Separate observations from recommendations
✓ Ask a coach to verify generated content
```

The app does not yet have a validated evaluation set or reliable hallucination measurements. Model and prompt changes require testing against reviewed scorecard fixtures before their output can be trusted.

---

## Demo

The app may seed synthetic sample teams and matches for demonstration. They are not real clubs or player records.

---

## Deployment (Vercel)

The repository is configured for Vercel-style API routes and has a homepage URL configured in GitHub. The live site and automatic deployment integration have not been independently verified. Before exposing the app publicly, configure server-side `GROQ_API_KEY` and Upstash rate limiting, review Supabase RLS if enabled, and verify the deployment and API protections.

---

## Roadmap

The detailed staged plan is in [docs/ROADMAP.md](docs/ROADMAP.md).

Current priority:

1. Foundation, security, and persistence boundaries
2. Canonical cricket scorecard facts
3. Evidence-linked AI coaching
4. Player development history
5. Protected team and academy workspaces
6. Research-grade video feasibility
7. Stable public APIs and community adapters

---

## Development Team

| Member | Role |
|---|---|
| **Shivam Mahesh Gawade** | Project lead and intended lead maintainer; coordinates product direction, architecture, engineering, AI/analytics, security, documentation, and releases across the project |
| **Ashwith Ashok Shetty** | Project collaborator who built CoachLens alongside Shivam, including frontend and product UI work |
| **Rahul Ravi Rathod** | Member of the original project team, contributing research and documentation |

These are shared project efforts, not a claim that one person built CoachLens alone. Contributions from the founding team and the wider open-source community are welcome.

## Contribute to the transformation

CoachLens is being transformed in the open. Start with the [contribution guide](CONTRIBUTING.md), browse [open issues](https://github.com/ShivamGawade-XS/CoachLens/issues), or propose a focused task using the feature-request template. The backlog includes beginner, intermediate, advanced, and research tasks across cricket data, analytics, accessibility, AI evaluation, security, player development, video feasibility, localization, and APIs. It distinguishes proposed work from implemented features; larger changes should be discussed in an issue before implementation.

The issue tracker is the working backlog—not a list of claimed completed features. Each issue should explain the user problem, scope, acceptance criteria, data/privacy considerations, and tests. Maintainers will label suitable independent work for newcomers and review contributions against those criteria.

---

## License

The repository previously described itself as MIT licensed, but no license file is present. License adoption or confirmation is pending owner and contributor approval. No license grant should be inferred until that approval is documented.

---

*CoachLens — Amateur cricket is India's most played and least served sport. We're changing what it means to coach at the grassroots level.*
