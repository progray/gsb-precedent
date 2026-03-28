import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import NavBar from '../../../components/layout/navbar'

// 模拟 useScroll hook
vi.mock('@/lib/hooks/use-scroll', () => ({
  default: vi.fn().mockReturnValue(false),
}))

describe('NavBar', () => {
  it('should render logo and title', () => {
    render(<NavBar />)
    expect(screen.getByAltText('Precedent logo')).toBeInTheDocument()
    expect(screen.getByText('Precedent')).toBeInTheDocument()
  })

  it('should render sign in button when user is signed out', () => {
    render(<NavBar />)
    expect(screen.getByText('Sign In')).toBeInTheDocument()
  })
})
