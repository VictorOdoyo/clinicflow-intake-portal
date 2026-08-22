import type { IntakeDraft, ReviewItem } from '../types'

export const symptomOptions = [
  'Shortness of breath',
  'Chest discomfort',
  'Fever',
  'Medication refill',
  'New mobility limitation',
  'Follow-up question',
]

export const accessibilityOptions = [
  'Wheelchair access',
  'Large-print forms',
  'Interpreter requested',
  'Quiet waiting area',
]

export const initialDraft: IntakeDraft = {
  accessibilityNeeds: ['Large-print forms'],
  dateOfBirth: '1984-04-18',
  insuranceMemberId: 'LC-49281',
  painLevel: 6,
  patientName: 'Maya Ellis',
  preferredTime: 'Morning',
  reason: 'Recurring knee pain after physical therapy',
  symptoms: ['New mobility limitation', 'Follow-up question'],
}

export const reviewQueue: ReviewItem[] = [
  {
    ...initialDraft,
    id: 'INT-2048',
    notes: 'Needs accessibility confirmation before scheduling.',
    status: 'reviewing',
    submittedAt: '2026-08-22T08:20:00Z',
    triageLevel: 'priority',
  },
  {
    accessibilityNeeds: ['Interpreter requested'],
    dateOfBirth: '1972-11-03',
    id: 'INT-2049',
    insuranceMemberId: 'LC-81540',
    notes: 'Escalate if breathing symptoms worsen.',
    painLevel: 8,
    patientName: 'Daniel Ortiz',
    preferredTime: 'Afternoon',
    reason: 'Fever with shortness of breath',
    status: 'new',
    submittedAt: '2026-08-22T09:05:00Z',
    symptoms: ['Shortness of breath', 'Fever'],
    triageLevel: 'urgent',
  },
  {
    accessibilityNeeds: [],
    dateOfBirth: '1996-01-28',
    id: 'INT-2050',
    insuranceMemberId: 'LC-22109',
    notes: 'Routine refill review.',
    painLevel: 2,
    patientName: 'Priya Shah',
    preferredTime: 'Evening',
    reason: 'Medication refill request',
    status: 'scheduled',
    submittedAt: '2026-08-21T15:40:00Z',
    symptoms: ['Medication refill'],
    triageLevel: 'routine',
  },
]
