import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the Counter inside main', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /counter/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /increment count/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /decrement count/i })).toBeInTheDocument()
  })
})
