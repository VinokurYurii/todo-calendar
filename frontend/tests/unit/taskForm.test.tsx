import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskForm } from '../../src/components/TaskForm'

describe('TaskForm', () => {
  it('calls onSubmit with the trimmed title when submitted', async () => {
    const onSubmit = vi.fn()
    render(<TaskForm onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByRole('textbox'), '  Buy groceries  ')
    await userEvent.click(screen.getByRole('button', { name: /add/i }))

    expect(onSubmit).toHaveBeenCalledWith('Buy groceries')
  })

  it('shows a validation message and does not submit when the title is blank', async () => {
    const onSubmit = vi.fn()
    render(<TaskForm onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.click(screen.getByRole('button', { name: /add/i }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText(/title is required/i)).toBeInTheDocument()
  })

  it('calls onCancel when the cancel control is activated', async () => {
    const onCancel = vi.fn()
    render(<TaskForm onSubmit={vi.fn()} onCancel={onCancel} />)

    await userEvent.click(screen.getByRole('button', { name: /cancel/i }))

    expect(onCancel).toHaveBeenCalled()
  })
})
