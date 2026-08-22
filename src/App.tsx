import { useMemo, useState } from 'react'

import './App.css'

import { accessibilityOptions, initialDraft, reviewQueue, symptomOptions } from './data/seed'
import { getTriageSummary } from './lib/triage'
import { validateIntake } from './lib/validation'
import type { IntakeDraft, ReviewItem } from './types'

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}

function App() {
  const [draft, setDraft] = useState<IntakeDraft>(initialDraft)
  const [queue, setQueue] = useState<ReviewItem[]>(reviewQueue)
  const issues = useMemo(() => validateIntake(draft), [draft])
  const triage = useMemo(() => getTriageSummary(draft), [draft])

  function updateDraft<K extends keyof IntakeDraft>(field: K, value: IntakeDraft[K]) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function submitDraft() {
    if (issues.length > 0) return

    setQueue((current) => [
      {
        ...draft,
        id: `INT-${2051 + current.length}`,
        notes: triage.action,
        status: 'new',
        submittedAt: new Date('2026-08-22T10:30:00Z').toISOString(),
        triageLevel: triage.level,
      },
      ...current,
    ])
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <div className="brand">C</div>
        <strong>ClinicFlow</strong>
        <span>Intake portal</span>
        <nav aria-label="Portal sections">
          <a href="#intake">Intake</a>
          <a href="#triage">Triage</a>
          <a href="#queue">Review queue</a>
          <a href="#access">Access needs</a>
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p>PATIENT ACCESS WORKSPACE</p>
            <h1>ClinicFlow Intake Portal</h1>
            <span>Validate patient forms, triage requests, and keep admin review states visible.</span>
          </div>
          <button type="button" onClick={submitDraft} disabled={issues.length > 0}>Submit intake</button>
        </header>

        <section className="metrics" aria-label="Intake metrics">
          <article><span>Open reviews</span><strong>{queue.filter((item) => item.status !== 'scheduled').length}</strong></article>
          <article><span>Urgent cases</span><strong>{queue.filter((item) => item.triageLevel === 'urgent').length}</strong></article>
          <article><span>Access requests</span><strong>{queue.filter((item) => item.accessibilityNeeds.length > 0).length}</strong></article>
          <article><span>Form issues</span><strong>{issues.length}</strong></article>
        </section>

        <section className="grid">
          <form className="panel" id="intake">
            <h2>Patient intake</h2>
            <label>
              Patient name
              <input value={draft.patientName} onChange={(event) => updateDraft('patientName', event.target.value)} />
            </label>
            <label>
              Date of birth
              <input type="date" value={draft.dateOfBirth} onChange={(event) => updateDraft('dateOfBirth', event.target.value)} />
            </label>
            <label>
              Insurance member ID
              <input value={draft.insuranceMemberId} onChange={(event) => updateDraft('insuranceMemberId', event.target.value.toUpperCase())} />
            </label>
            <label>
              Reason for visit
              <textarea value={draft.reason} onChange={(event) => updateDraft('reason', event.target.value)} rows={4} />
            </label>
            <label>
              Pain level: {draft.painLevel}
              <input type="range" min="0" max="10" value={draft.painLevel} onChange={(event) => updateDraft('painLevel', Number(event.target.value))} />
            </label>
          </form>

          <section className="panel" id="triage">
            <h2>Triage summary</h2>
            <div className={`triage triage-${triage.level}`}>
              <span>{triage.level}</span>
              <strong>{triage.action}</strong>
              <small>Score {triage.score}</small>
            </div>
            <h3>Validation</h3>
            {issues.length === 0 ? (
              <p className="ok">Ready for admin review.</p>
            ) : (
              <ul className="issues">
                {issues.map((issue) => <li key={`${issue.field}-${issue.message}`}>{issue.message}</li>)}
              </ul>
            )}
          </section>
        </section>

        <section className="grid">
          <section className="panel" id="access">
            <h2>Symptoms and access needs</h2>
            <div className="chips">
              {symptomOptions.map((symptom) => (
                <button
                  className={draft.symptoms.includes(symptom) ? 'selected' : ''}
                  key={symptom}
                  onClick={() => updateDraft('symptoms', toggleValue(draft.symptoms, symptom))}
                  type="button"
                >
                  {symptom}
                </button>
              ))}
            </div>
            <div className="chips">
              {accessibilityOptions.map((need) => (
                <button
                  className={draft.accessibilityNeeds.includes(need) ? 'selected' : ''}
                  key={need}
                  onClick={() => updateDraft('accessibilityNeeds', toggleValue(draft.accessibilityNeeds, need))}
                  type="button"
                >
                  {need}
                </button>
              ))}
            </div>
          </section>

          <section className="panel" id="queue">
            <h2>Admin review queue</h2>
            <div className="queue">
              {queue.map((item) => (
                <article key={item.id}>
                  <div>
                    <strong>{item.id} {item.patientName}</strong>
                    <span>{item.reason}</span>
                  </div>
                  <span className={`badge badge-${item.triageLevel}`}>{item.triageLevel}</span>
                  <small>{item.notes}</small>
                </article>
              ))}
            </div>
          </section>
        </section>
      </section>
    </main>
  )
}

export default App
