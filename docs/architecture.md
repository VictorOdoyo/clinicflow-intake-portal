# Architecture

ClinicFlow is a client-only React app that keeps intake behavior testable through small domain helpers.

## Layers

- `src/data` stores fictional seed intake and review queue data.
- `src/lib/validation.ts` owns form validation rules.
- `src/lib/triage.ts` owns urgency classification and admin action summaries.
- `src/App.tsx` renders the intake form, triage panel, access needs, and review queue.

## Data Safety

The project intentionally avoids network APIs, databases, credentials, and real patient information. Future work should keep sample data fictional and separate any integration boundary from validation and triage rules.
