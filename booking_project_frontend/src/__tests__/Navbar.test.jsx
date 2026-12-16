import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import Navbar from '../components/layout/Navbar'
import useAuth from '../hooks/useAuth'

vi.mock('../hooks/useAuth')

describe('Navbar', () => {
  const mockLogout = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders Sign In link when user is not authenticated', () => {
    useAuth.mockReturnValue({ user: null, logout: mockLogout })

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    )

    expect(screen.getByText('EarthBnB')).toBeInTheDocument()
    const signInLink = screen.getByRole('link', { name: /sign in/i })
    expect(signInLink).toBeInTheDocument()
    expect(signInLink).toHaveAttribute('href', '/login')
  })

  it('renders user menu without host link for a regular guest user', () => {
    useAuth.mockReturnValue({
      user: { id: 12, username: 'alex', role: 'guest' },
      logout: mockLogout,
    })

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    )

    expect(screen.getByRole('button', { name: /user menu/i })).toBeInTheDocument()
    expect(screen.getByText('alex')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /my host profile/i })).not.toBeInTheDocument()
  })

  it('renders My Host Profile link for a host user and calls logout on Sign out', async () => {
    const user = userEvent.setup()
    useAuth.mockReturnValue({
      user: { id: 7, username: 'jordan', role: 'host' },
      logout: mockLogout,
    })

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    )

    const hostLink = screen.getByRole('link', { name: /my host profile/i })
    expect(hostLink).toBeInTheDocument()
    expect(hostLink).toHaveAttribute('href', '/hosts/7')

    await user.click(screen.getByRole('button', { name: /sign out/i }))
    expect(mockLogout).toHaveBeenCalledTimes(1)
  })
})