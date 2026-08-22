import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App'

describe('ClinicFlow portal', () => {
  it('shows validation issues before allowing submission', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.clear(screen.getByLabelText(/patient name/i))

    expect(screen.getByText('Patient name is required.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit intake/i })).toBeDisabled()
  })

  it('adds a valid intake to the review queue', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /submit intake/i }))

    expect(screen.getByText(/INT-2054 Maya Ellis/)).toBeInTheDocument()
  })
})
