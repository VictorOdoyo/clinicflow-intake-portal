export type TriageLevel = 'routine' | 'priority' | 'urgent'

export interface IntakeDraft {
  patientName: string
  dateOfBirth: string
  reason: string
  symptoms: string[]
  painLevel: number
  accessibilityNeeds: string[]
  preferredTime: string
  insuranceMemberId: string
}

export interface ReviewItem extends IntakeDraft {
  id: string
  submittedAt: string
  triageLevel: TriageLevel
  status: 'new' | 'reviewing' | 'scheduled'
  notes: string
}

export interface ValidationIssue {
  field: keyof IntakeDraft
  message: string
}
