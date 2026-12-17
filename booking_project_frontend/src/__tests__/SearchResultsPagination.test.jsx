import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import SearchResultsPagination from '../components/property/SearchResultsPagination'
import usePropertySearchFilters from '../hooks/usePropertySearchFilters'

vi.mock('../hooks/usePropertySearchFilters')

describe('SearchResultsPagination', () => {
  it('calls updateFilters when clicking Next and Previous', () => {
    const updateFilters = vi.fn()
    usePropertySearchFilters.mockReturnValue({
      filters: { page: 2 },
      updateFilters,
    })

    render(<SearchResultsPagination hasNext={true} hasPrevious={true} />)

    expect(screen.getByText('Page 2')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(updateFilters).toHaveBeenCalledWith({ page: 1 })

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(updateFilters).toHaveBeenCalledWith({ page: 3 })
  })

  it('disables buttons when no next or previous page', () => {
    usePropertySearchFilters.mockReturnValue({
      filters: { page: 1 },
      updateFilters: vi.fn(),
    })

    render(<SearchResultsPagination hasNext={false} hasPrevious={false} />)

    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })
})