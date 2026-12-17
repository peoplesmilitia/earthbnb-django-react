import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HostStatsCard from '../components/host/HostStatsCard'

describe('HostStatsCard', () => {
  it('renders title, value, and description', () => {
    render(
      <HostStatsCard
        title="Total Listings"
        value={5}
        description="Properties you have listed"
      />,
    )

    expect(screen.getByText('Total Listings')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Properties you have listed')).toBeInTheDocument()
  })

  it('omits description when not provided', () => {
    render(<HostStatsCard title="Bookings" value={12} />)

    expect(screen.getByText('Bookings')).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.queryByText('Properties you have listed')).not.toBeInTheDocument()
  })
})