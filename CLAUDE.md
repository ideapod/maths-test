# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A weekly times tables test app for a 12-year-old. She sets a countdown timer, answers 20 randomised multiplication questions (1–12 × 1–12) via multiple-choice, then sees her score and a breakdown of wrong answers. Results are stored in localStorage (last 10 tests). Pure static SPA — no backend.

**Planned future work:** shared data store + parent/child accounts with an invite flow, so a parent can review results from a separate device. Keep `TestResult` (in `src/types/index.ts`) serialisable and backend-friendly in anticipation of this.

## Commands

All commands run from `frontend/`:

```bash
npm run dev       # local dev server (Vite HMR)
npm run build     # tsc type-check + production build → dist/
npm run lint      # ESLint
npm run preview   # serve the production build locally
```

There are no tests yet.

## Architecture

State is managed in `App.tsx` with a `Screen` union type (`home | setup | test | results`). No router — screen transitions are plain state changes. Each screen is a full-page component in `src/pages/`.

```
App.tsx  (screen state, question generation, result hand-off)
  ├── HomePage      — history list from localStorage + start button
  ├── SetupPage     — countdown timer picker (presets + custom mm:ss)
  ├── TestPage      — live test: timer, progress dots, multiple-choice
  └── ResultsPage   — score, time, wrong-answer breakdown
```

**Key utilities:**
- `src/utils/quiz.ts` — `generateQuestions()` (shuffle + pick 20 pairs, generate 3 plausible distractors per answer), `calcScore()`, `formatTime()`
- `src/utils/storage.ts` — `loadResults()` / `saveResult()` against `localStorage` key `maths-test-results`, capped at 10 entries
- `src/types/index.ts` — `Question` and `TestResult` types

**Distractor generation** (`quiz.ts`): wrong choices are `answer ± small offsets` (from a fixed set), shuffled and capped at 3, ensuring no negatives or duplicates. The four choices (correct + 3 distractors) are then shuffled before rendering.

**Timer** (`TestPage`): a `useEffect` tick decrements `timeLeft` every second. When it hits 0 the test ends immediately; unanswered questions get `null` in `userAnswers`. On the results screen `null` entries show as "not reached" with the correct answer alongside.

## Deployment

Static site → S3 + CloudFront via Terraform (`infra/`). Region: `ap-southeast-2`.

**First-time setup:**
```bash
aws s3 mb s3://maths-test-tfstate --region ap-southeast-2
cd infra && terraform init && terraform apply
```

**Every deploy:**
```bash
./scripts/deploy_frontend.sh   # builds frontend, syncs to S3, invalidates CloudFront
```

The script reads `s3_bucket_name`, `cloudfront_distribution_id`, and `cloudfront_url` from Terraform outputs — no hardcoded IDs. Terraform state lives in `s3://maths-test-tfstate`.

See `suburb-historian` in the same dev directory for a reference implementation of the same S3/CloudFront pattern with a backend added.
