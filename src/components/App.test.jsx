import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import { emptyForm } from '../lib/forms.js'

describe('emptyForm', () => {
  it('wishlist entries have no applied date; applied entries default to today', () => {
    expect(emptyForm('wishlist').appliedDate).toBe('')
    expect(emptyForm('applied').appliedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('App flow', () => {
  it('shows demo banner, adds an application, clears sample data', async () => {
    localStorage.clear()
    const user = userEvent.setup()
    render(<App />)

    // Seeded demo data is labelled.
    expect(screen.getByText(/viewing sample data/i)).toBeInTheDocument()
    expect(screen.getByText('Stripe')).toBeInTheDocument()

    // Add a new application (defaults to Wishlist, no applied date).
    await user.click(screen.getAllByRole('button', { name: /new application/i })[0])
    await user.type(screen.getByPlaceholderText('e.g. Stripe'), 'Acme')
    await user.type(screen.getByPlaceholderText('e.g. Frontend Engineer'), 'React Developer')
    await user.click(screen.getByRole('button', { name: /add application/i }))
    expect(screen.getByText('Acme')).toBeInTheDocument()
    expect(screen.getByText(/added acme/i)).toBeInTheDocument()

    // Clearing sample data keeps the real entry.
    await user.click(screen.getByRole('button', { name: /clear sample data/i }))
    expect(screen.queryByText('Stripe')).not.toBeInTheDocument()
    expect(screen.getByText('Acme')).toBeInTheDocument()
    expect(screen.queryByText(/viewing sample data/i)).not.toBeInTheDocument()
  })

  it('rejects an unsafe job link', async () => {
    localStorage.clear()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: /new application/i })[0])
    await user.type(screen.getByPlaceholderText('e.g. Stripe'), 'Evil Co')
    await user.type(screen.getByPlaceholderText('e.g. Frontend Engineer'), 'Dev')
    await user.type(screen.getByPlaceholderText('https://...'), 'javascript:alert(1)')
    await user.click(screen.getByRole('button', { name: /add application/i }))
    expect(screen.getByText(/valid web link/i)).toBeInTheDocument()
  })
})

describe('export buttons', () => {
  it('are present in the footer', () => {
    localStorage.clear()
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:x')
    render(<App />)
    expect(screen.getByRole('button', { name: /export csv/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /export json/i })).toBeInTheDocument()
  })
})
