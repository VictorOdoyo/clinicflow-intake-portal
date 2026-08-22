import type { IntakeDraft, TriageLevel } from '../types'

const urgentSymptoms = new Set(['Shortness of breath', 'Chest discomfort'])

export function getTriageLevel(draft: IntakeDraft): TriageLevel {
  if (draft.symptoms.some((symptom) => urgentSymptoms.has(symptom)) || draft.painLevel >= 8) {
    return 'urgent'
  }

  if (draft.painLevel >= 5 || draft.accessibilityNeeds.length > 0) {
    return 'priority'
  }

  return 'routine'
}

export function getTriageSummary(draft: IntakeDraft) {
  const level = getTriageLevel(draft)

  return {
    action:
      level === 'urgent'
        ? 'Route to same-day nurse review'
        : level === 'priority'
          ? 'Confirm access needs before scheduling'
          : 'Schedule in standard intake queue',
    level,
    score: draft.painLevel + draft.symptoms.length * 2 + draft.accessibilityNeeds.length,
  }
}
