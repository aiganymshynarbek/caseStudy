# UniEnroll — MVP Prototype (Assignment 4)

A minimum-viable prototype of the **course-reviews** half of UniEnroll, built to test one falsifiable hypothesis about user behaviour. Built for *Software Development Case Study*, Assignment 4 — Product Thinking & MVP Development.

> Team: Ansat (backend) & Aiganym (frontend). This MVP is a frontend-only slice — no backend, no DB, no auth — because the riskiest assumption is about **user behaviour**, not infrastructure.

## The hypothesis this prototype tests

> *If we build a course-review browser that surfaces peer ratings + a "my plan" shortlist, then ≥40% of pilot students will add or remove at least one course from their tentative plan after using it, because they currently lack any structured peer signal at enrollment time.*

The "Add to my plan" / "Remove from my plan" interaction **is** the measurement. The plan-counter in the header changes only when a user's enrollment intent shifts — that's what we want to observe.

## What's intentionally missing

(See Assignment 4 report Part 1.1 — "What the MVP is NOT" — for full reasoning.)

- No university SSO / login (auth was Assignment 3's design — left out here on purpose to avoid scope creep).
- No real database — `src/data/*.json` is the seed.
- No admin moderation queue.
- No career-roadmap engine.
- No analytics pipeline / no tracking pixels / no third-party fonts. Privacy-by-design is partly *what we did not build*.

## Run it

Requires Node 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually <http://localhost:5173>).

To build a static bundle:

```bash
npm run build
npm run preview
```

## How to use it as a hypothesis test

1. Open the app — the header shows **My plan: 0 courses**.
2. Skim the course list. Pick 3 courses you'd *tentatively* want to take next semester (no reading reviews yet) and click **Add to my plan** on each.
3. Now click into each one. Read the peer reviews. Optionally write one of your own (the average updates live).
4. Based on what you read, **remove** any course you no longer want — and **add** one you'd dismissed.
5. The plan-counter delta is the hypothesis test signal.

Run this with 5–10 pilot students; if ≥40% changed at least one course, the riskiest assumption survives the first build–measure–learn loop.

## Project layout

```
prototype/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx                 React entry, wraps app in PlanProvider
    ├── App.tsx                  Header, layout, list ↔ detail switch
    ├── styles.css               Single stylesheet, no UI library
    ├── state/PlanContext.tsx    Plan + reviews state, average rating, etc.
    ├── data/courses.json        12 mock courses across 5 faculties
    ├── data/reviews.json        26 mock reviews, written in real student voice
    ├── pages/
    │   ├── CourseListPage.tsx   Filters + grid of course cards
    │   └── CourseDetailPage.tsx Reviews list + review form + add/remove
    └── components/
        ├── CourseCard.tsx
        ├── Filters.tsx
        ├── ReviewItem.tsx
        ├── ReviewForm.tsx
        └── MyPlanPanel.tsx      Sticky sidebar showing the plan
```

## Privacy in the code, not just the report

- Reviews never display a username — only year-of-study and date. (Default = private, opt-in to identify.)
- The `Review` type stores `courseId, rating, year, text, date` — no faculty, no transcript, no IP. Data minimisation visible in `src/state/PlanContext.tsx`.
- No external scripts, no fonts loaded from CDNs, no tracking. Inspect the `index.html` to verify.
