import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import PropertyStatusDropdown from '../components/host/PropertyStatusDropdown'
import { updateProperty } from '../api/properties'

vi.mock('../api/properties', () => ({
  updateProperty: vi.fn(),
}))

function renderDropdown(props) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })
  return render(
    <QueryClientProvider client={queryClient}>
      <PropertyStatusDropdown {...props} />
    </QueryClientProvider>,
  )
}

describe('PropertyStatusDropdown', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('updates status when selecting a different option', async () => {
    updateProperty.mockResolvedValueOnce({})

    renderDropdown({ propertyId: 3, status: 'draft' })

    fireEvent.click(screen.getByRole('button', { name: 'published' }))

    await waitFor(() => {
      expect(updateProperty).toHaveBeenCalledWith(3, { status: 'published' })
    })
  })

  it('does not call updateProperty when selecting current status', () => {
    renderDropdown({ propertyId: 3, status: 'draft' })

    fireEvent.click(screen.getAllByRole('button', { name: /draft/i })[1])

    expect(updateProperty).not.toHaveBeenCalled()
  })
})