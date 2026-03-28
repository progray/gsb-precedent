import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer from '../../../components/layout/footer'

describe('Footer', () => {
  it('should render footer text', () => {
    render(<Footer />)
    expect(screen.getByText(/A project by/)).toBeInTheDocument()
  })

  it('should render buy me a coffee link', () => {
    render(<Footer />)
    expect(screen.getByText('Buy me a coffee')).toBeInTheDocument()
  })
})
