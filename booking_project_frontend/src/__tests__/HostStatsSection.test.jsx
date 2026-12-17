import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import HostStatsSection from '../components/host/HostStatsSection'
import useHostStats from '../hooks/useHostStats'

vi.mock('../hooks/useHostStats')

describe('HostStatsSection', () => {
  it('shows loading spinner when loading', () => {
    useHostStats.mockReturnValue({
      totalListings: 0,
      bookingsLast30Days: 0,
      earningsLast30Days: 0,
      isLoading: true,
      isError: false,
      error: null,
    })

    const { container } = render(<HostStatsSection />)
    expect(container.querySelector('.loading-spinner')).toBeInTheDocument()
  })

  it('shows error message when loading stats fails', () => {
    useHostStats.mockReturnValue({
      totalListings: 0,
      bookingsLast30Days: 0,
      earningsLast30Days: 0,
      isLoading: false,
      isError: true,
      error: new Error('Stats failed'),
    })

    render(<HostStatsSection />)
    expect(screen.getByText('Stats failed')).toBeInTheDocument()
  })

  it('renders stat cards with host metrics', () => {
    useHostStats.mockReturnValue({
      totalListings: 4,
      bookingsLast30Days: 9,
      earningsLast30Days: 1250,
      isLoading: false,
      isError: false,
      error: null,
    })

    render(<HostStatsSection />)
    expect(screen.getByText('Total Listings')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('Bookings')).toBeInTheDocument()
    expect(screen.getByText('9')).toBeInTheDocument()
    expect(screen.getByText('Earnings')).toBeInTheDocument()
  })
})