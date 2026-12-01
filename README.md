# GaiaGro

GaiaGro is a sustainability companion for Dubai that turns everyday travel choices into measurable action. It combines an eco-friendly places map, guided EcoMissions, a public CityWatch reporting system, EcoCoins rewards, and redeemable coupons.

**Live demo:** [https://gaiagro.vercel.app](https://gaiagro.vercel.app)

## Problem and chosen track

### Problem
Visitors and residents can struggle to identify environmentally responsible places, understand the impact of their travel choices, and report local environmental issues through the right channels. City problems also become harder to act on when reporting information is fragmented and resolution progress is not visible to the public.

GaiaGro addresses these gaps in one experience:

- Find eco-certified and lower-impact attractions, hotels, food venues, shops, refill stations, transit stops, and workshops.
- Complete practical missions and earn EcoCoins.
- Report city issues and follow their status from submission to resolution.
- Avoid duplicate reports by identifying an open, nearby issue in the same category.
- Make community impact visible through resolution rates, response times, trends, and category breakdowns.

### Chosen track
**Sustainability and Civic Innovation / Smart Cities**

The project focuses on sustainable tourism and civic participation in Dubai, encouraging greener travel while improving public issue visibility.

## Solution

GaiaGro provides a bilingual, mobile-friendly web experience:

- **Eco Map:** filters and maps sustainability-focused places and displays an explainable four-part sustainability score.
- **EcoMissions:** presents ordered check-in tasks, tracks progress, awards EcoCoins, and unlocks badges.
- **CityWatch:** lets users submit and upvote reports, routes reports conceptually to authorities, and shows a public status timeline.
- **Authority dashboard:** gives a role-based view of report volume, status, case actions, and resolution workflow.
- **Wallet and rewards:** stores EcoCoins, daily earning limits, coupons, and redemption state.
- **Data insights:** calculates resolution rates, average resolution time, report category distribution, and seven-day trends.

## Architecture

```text
Browser
  |
  v
TanStack Start application
  |-- React + TypeScript UI
  |-- TanStack Router / SSR
  |-- EcoMap built with React Leaflet
  |-- In-memory React Context state and seed datasets
  |-- Data/analytics rules for scoring, matching, rewards, and reporting
  |
  v
Vite + Nitro deployment
  |
  v
Vercel production hosting

External services:
- OpenStreetMap tile server for map rendering
- Google Fonts for typography
- Browser local application state for the prototype
```

The current prototype uses typed seed data and in-browser state. It does not require a database or API key for the core demo. Missions, reports, wallet balances, and coupons are available through the client session.

## AI / Data Component

GaiaGro uses an on-device, trainable AI-style place recommender plus explainable data-and-rule analytics. It does not call an external AI API.

### 1. Personal place recommendation model
The Eco Map trains a binary logistic preference model from GaiaGro interaction data. The model uses:

- renewable-energy, waste, local-sourcing, and certification scores
- place type: hotel, attraction, food, shop, refill, transit, or workshop
- positive examples from user check-ins, started missions, completed missions, and mission progress
- logistic regression with repeated positive examples and gradient descent

The map ranks places by predicted preference probability and exposes an **AI match** sort option. Every match is also linked to the place's visible eco score and category. The model runs locally in the browser and is retrained as interaction data changes.

### 2. Eco-location scoring
Each place has four sustainability components: renewable energy, waste reduction, local sourcing, and certification. Each component contributes up to 25 points. The application sums these values into a score of up to 100 and divides places into high, medium, or low bands.

This gives users a transparent reason for why a place appears sustainable instead of exposing only an opaque label.

### 3. Geospatial duplicate detection
Before a CityWatch report is created, the system compares it with open reports:

- Same report category
- Not resolved or rejected
- Within a 300-metre radius

Distance is calculated using the Haversine formula, implemented in `src/lib/eco-rules.ts`. A nearby duplicate is matched before creating a new report, so the user can upvote the existing case.

### 4. Civic impact analytics
The CityWatch dashboard turns report records into decisions:

- Resolution rate
- Average resolution time
- Average first response time
- Reports by category
- Seven-day submission trend
- Personally affected report counts

These metrics are calculated in `src/lib/report-stats.ts` and displayed through the public dashboard.

### 5. Reward and mission logic
The system applies daily EcoCoin earning caps, one-time badges, accepted-report rewards, mission completion validation, and coupon affordability checks. This reward engine encourages participation while limiting duplicate or excessive daily claims.

### Testing
The implemented eco-rules are covered by Vitest tests:

- Daily EcoCoin earning is capped at 200
- Spending does not count toward the earning cap
- Only in-progress or resolved reports earn confirmation rewards
- Nearby, same-category open reports are identified for upvoting
- Reward tiers are calculated correctly
- The root route is matched successfully
- A trained place preference ranks a preferred place above an unrelated low-match place
- The model returns a valid probability with no interaction data

Run the tests with:

```bash
npm test
```

## Datasets, models, libraries, and APIs

### Datasets

| Data | Source / role | License or terms |
|---|---|---|
| Eco places and sustainability scores | GaiaGro project-authored seed dataset in `src/lib/data.ts` | Project data; verify locations and partner claims before production use |
| EcoMissions and mission steps | GaiaGro project-authored seed dataset | Project data |
| CityWatch reports and timeline records | GaiaGro project-authored demonstration data | Project data |
| Rewards, coupons, badges, and categories | GaiaGro project-authored configuration data | Project data |
| Map tiles | [OpenStreetMap](https://www.openstreetmap.org/) tile server | ODbL; map data attribution required |

The prototype does not currently claim real municipal authority integration or imply that the seeded report records are official public records.

### Models
GaiaGro includes an implemented multinomial logistic place-preference model in `src/lib/place-recommender.ts`. It trains locally in the browser from interaction data and predicts a place match probability. GaiaGro does not download or call a third-party ML model or external AI API.

### Libraries and APIs

| Technology | Purpose | License |
|---|---|---|
| React 19 | UI rendering | MIT |
| TypeScript | Type-safe application code | Apache-2.0 |
| TanStack Start / TanStack Router | SSR application and routing | MIT |
| Vite | Development and production build | MIT |
| Nitro | Server/output runtime | MIT |
| Tailwind CSS | Utility-first styling | MIT |
| Radix UI | Accessible interface primitives | MIT |
| Leaflet / React Leaflet | Interactive maps | BSD-2-Clause |
| OpenStreetMap | Map tiles and geographic display | ODbL |
| Recharts | Charting primitives | MIT |
| Lucide React | Icons | ISC |
| Vitest | Unit testing | MIT |
| Testing Library | DOM/component testing utilities | MIT |
| Zod | Runtime data validation | MIT |
| Sonner | Toast notifications | MIT |

All trademarks and third-party names remain the property of their respective owners.

### Project license
The repository does not currently declare a project license. Third-party dependencies remain under their respective licenses. A project license should be added before open reuse or commercial distribution.

## Team

| Member | Role |
|---|---|
| Sandra | Website building, UI/UX, animation |
| Darshitha | Features and pitch content |
| Sanvi | Ideation and concept |
| Smredhi | Website building and ideation |

## Getting started

### Requirements
- Node.js 20 or newer
- npm

### Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, typically `http://127.0.0.1:8080`.

### Build and preview

```bash
npm run build
npm run preview
```

### Available scripts

```text
npm run dev       Start the development server
npm run build     Create a production build
npm run preview   Preview the production build
npm test          Run Vitest once
npm run lint      Run ESLint
```
