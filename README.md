# ClinicFlow Intake Portal

ClinicFlow Intake Portal is a React and TypeScript app for patient intake forms, validation, appointment triage, accessibility needs, and admin review queues.

The app uses fictional local data only. It does not store protected health information, connect to an EHR, or require credentials.

## Features

- Patient intake form with demographic, insurance, reason, symptom, and accessibility fields
- Validation for required fields and member ID format
- Triage summary that routes routine, priority, and urgent cases
- Accessibility need selection for admin review
- Review queue with triage badges, notes, and status context
- Tests for validation, triage, and dashboard submission behavior

## Tech Stack

- React
- TypeScript
- Vite
- Vitest
- Testing Library
- oxlint
- pnpm

## Requirements

- Node.js 20 or later
- pnpm 9 or later

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Run tests:

```bash
pnpm test
```

Run lint:

```bash
pnpm lint
```

Run a production build:

```bash
pnpm build
```

## Project Structure

```text
src/
  data/
    seed.ts
  lib/
    triage.ts
    validation.ts
  test/
    setup.ts
  App.tsx
  types.ts
```
