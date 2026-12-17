import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SearchResults from '../components/property/SearchResults'
import useProperties from '../hooks/useProperties'
import usePropertySearchFilters from '../hooks/usePropertySearchFilters'

vi.mock('../hooks/useProperties')
vi.mock('../hooks/usePropertySearchFilters')

describe('SearchResults', () => {
  beforeEach(() => {
    usePropertySearchFilters.mockReturnValue({
      filters: { page: 1 },
      updateFilters: vi.fn(),
    })
  })

  it('shows loading spinner when loading', () => {
    useProperties.mockReturnValue({
      properties: [],
      count: 0,
      isLoading: true,
      isError: false,
      error: null,
      hasNext: false,
      hasPrevious: false,
    })

    const { container } = render(
      <MemoryRouter>
        <SearchResults />
      </MemoryRouter>,
    )

    expect(container.querySelector('.loading-spinner')).toBeInTheDocument()
  })

  it('shows error message when request fails', () => {
    useProperties.mockReturnValue({
      properties: [],
      count: 0,
      isLoading: false,
      isError: true,
      error: new Error('Network error'),
      hasNext: false,
      hasPrevious: false,
    })

    render(
      <MemoryRouter>
        <SearchResults />
      </MemoryRouter>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Network error')
  })

  it('shows empty state when no properties match', () => {
    useProperties.mockReturnValue({
      properties: [],
      count: 0,
      isLoading: false,
      isError: false,
      error: null,
      hasNext: false,
      hasPrevious: false,
    })

    render(
      <MemoryRouter>
        <SearchResults />
      </MemoryRouter>,
    )

    expect(screen.getByText('0 properties found')).toBeInTheDocument()
    expect(screen.getByText('No properties match your search.')).toBeInTheDocument()
  })

  it('renders property cards when results exist', () => {
    useProperties.mockReturnValue({
      properties: [
        {
          id: 1,
          name: 'Downtown Condo',
          city: 'Edmonton',
          country: 'Canada',
          price_per_night: 120,
          property_type: 'condo',
          bedrooms: 2,
          bathrooms: 1,
          photos: [],
        },
      ],
      count: 1,
      isLoading: false,
      isError: false,
      error: null,
      hasNext: true,
      hasPrevious: false,
    })

    render(
      <MemoryRouter>
        <SearchResults />
      </MemoryRouter>,
    )

    expect(screen.getByText('1 properties found')).toBeInTheDocument()
    expect(screen.getByText('Downtown Condo')).toBeInTheDocument()
  })
})