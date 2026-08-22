import { describe, expect, it } from 'vitest'

import { initialDraft } from '../data/seed'
import { getTriageLevel, getTriageSummary } from './triage'

describe('intake triage', () => {
  it('routes urgent symptoms to urgent review', () => {
    expect(getTriageLevel({ ...initialDraft, painLevel: 3, symptoms: ['Chest discomfort'] })).toBe('urgent')
  })

  it('prioritizes accessibility needs even when pain is moderate', () => {
    expect(getTriageLevel({ ...initialDraft, painLevel: 4, symptoms: ['Follow-up question'] })).toBe('priority')
  })

  it('returns a patient-safe action summary', () => {
    expect(getTriageSummary({ ...initialDraft, painLevel: 9 }).action).toBe('Route to same-day nurse review')
  })
})
