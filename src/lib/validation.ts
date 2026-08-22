import type { IntakeDraft, ValidationIssue } from '../types'

export function validateIntake(draft: IntakeDraft): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  if (!draft.patientName.trim()) {
    issues.push({ field: 'patientName', message: 'Patient name is required.' })
  }

  if (!draft.dateOfBirth) {
    issues.push({ field: 'dateOfBirth', message: 'Date of birth is required.' })
  }

  if (draft.reason.trim().length < 10) {
    issues.push({ field: 'reason', message: 'Reason must explain the visit in at least 10 characters.' })
  }

  if (draft.symptoms.length === 0) {
    issues.push({ field: 'symptoms', message: 'Select at least one symptom or request type.' })
  }

  if (!/^[A-Z]{2}-\d{5}$/.test(draft.insuranceMemberId)) {
    issues.push({ field: 'insuranceMemberId', message: 'Member ID must use the format LC-12345.' })
  }

  return issues
}
