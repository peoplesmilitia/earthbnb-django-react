import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import useProperties from '../hooks/useProperties'
import usePropertySearchFilters from '../hooks/usePropertySearchFilters'
import { fetchProperties } from '../api/properties'

vi.mock('../hooks/usePropertySearchFilters')
vi.mock('../api/properties')

function wrapper({ children }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

describe('useProperties', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    fetchProperties.mockResolvedValue({ results: [], count: 0, next: null, previous: null })
  })

  test('ignores the host dashboard status filter when searching public listings', async () => {
    usePropertySearchFilters.mockReturnValue({
      filters: { search: 'paris', status: 'draft', page: 1 },
    })

    renderHook(() => useProperties(), { wrapper })

    await waitFor(() => expect(fetchProperties).toHaveBeenCalled())
    expect(fetchProperties).toHaveBeenCalledWith({ search: 'paris', status: '', page: 1 })
  })
})
