import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Counter from './Counter'

describe('Counter', () => {
  it('renders + and - buttons and hides the count initially', () => {
    render(<Counter />)

    expect(screen.getByRole('heading', { name: /counter/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /increment count/i })).toHaveTextContent('+')
    expect(screen.getByRole('button', { name: /decrement count/i })).toHaveTextContent('-')
    expect(screen.queryByText('0')).not.toBeInTheDocument()
  })

  it('reveals and increments the count when + is clicked', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementBtn = screen.getByRole('button', { name: /increment count/i })
    await user.click(incrementBtn)
    expect(screen.getByText('1')).toBeInTheDocument()

    await user.click(incrementBtn)
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('reveals and decrements the count when - is clicked first', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const decrementBtn = screen.getByRole('button', { name: /decrement count/i })
    await user.click(decrementBtn)

    expect(screen.getByText('-1')).toBeInTheDocument()
  })

  it('keeps the count visible even if count returns to 0 after interaction', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementBtn = screen.getByRole('button', { name: /increment count/i })
    const decrementBtn = screen.getByRole('button', { name: /decrement count/i })

    await user.click(incrementBtn)
    expect(screen.getByText('1')).toBeInTheDocument()

    await user.click(decrementBtn)
    expect(screen.getByText('0')).toBeInTheDocument()
  })
})
