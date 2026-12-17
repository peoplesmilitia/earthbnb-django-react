import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import HostPropertyTable from '../components/host/HostPropertyTable'
import useHostProperties from '../hooks/useHostProperties'

vi.mock('../hooks/useHostProperties')
vi.mock('../components/host/PropertyStatusDropdown', () => ({
  default: ({ status }) => <span>{status}</span>,
}))

describe('HostPropertyTable', () => {
  it('shows loading spinner when loading', () => {
    useHostProperties.mockReturnValue({
      properties: [],
      isLoading: true,
      isError: false,
      error: null,
    })

    const { container } = render(
      <MemoryRouter>
        <HostPropertyTable />
      </MemoryRouter>,
    )
    expect(container.querySelector('.loading-spinner')).toBeInTheDocument()
  })

  it('shows error message when request fails', () => {
    useHostProperties.mockReturnValue({
      properties: [],
      isLoading: false,
      isError: true,
      error: new Error('Load failed'),
    })

    render(
      <MemoryRouter>
        <HostPropertyTable />
      </MemoryRouter>,
    )
    expect(screen.getByText('Load failed')).toBeInTheDocument()
  })

  it('shows empty state when host has no properties', () => {
    useHostProperties.mockReturnValue({
      properties: [],
      isLoading: false,
      isError: false,
      error: null,
    })

    render(
      <MemoryRouter>
        <HostPropertyTable />
      </MemoryRouter>,
    )
    expect(screen.getByText('You have no properties yet.')).toBeInTheDocument()
  })

  it('renders rows for host properties', () => {
    useHostProperties.mockReturnValue({
      properties: [
        {
          id: 7,
          name: 'Sunny Loft',
          city: 'Calgary',
          country: 'Canada',
          price_per_night: 150,
          max_guests: 4,
          bedrooms: 2,
          bathrooms: 1,
          status: 'published',
        },
      ],
      isLoading: false,
      isError: false,
      error: null,
    })

    render(
      <MemoryRouter>
        <HostPropertyTable />
      </MemoryRouter>,
    )
    expect(screen.getByText('Sunny Loft')).toBeInTheDocument()
    expect(screen.getByText('Calgary, Canada')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Edit' })).toHaveAttribute('href', '/listings/7/edit')
  })
})