import { describe, expect, it } from 'vitest'

import { initialDraft } from '../data/seed'
import { validateIntake } from './validation'

describe('intake validation', () => {
  it('accepts a complete intake draft', () => {
    expect(validateIntake(initialDraft)).toEqual([])
  })

  it('reports actionable field-level issues', () => {
    const issues = validateIntake({
      ...initialDraft,
      insuranceMemberId: 'bad',
      patientName: '',
      reason: 'pain',
      symptoms: [],
    })

    expect(issues.map((issue) => issue.field)).toEqual([
      'patientName',
      'reason',
      'symptoms',
      'insuranceMemberId',
    ])
  })
})
