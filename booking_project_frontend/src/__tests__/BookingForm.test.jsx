import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import BookingForm from '../components/forms/BookingForm'
import useCreateBooking from '../hooks/useCreateBooking'
import usePropertySearchFilters from '../hooks/usePropertySearchFilters'

vi.mock('../hooks/usePropertySearchFilters')
vi.mock('../hooks/useCreateBooking')

const sampleProperty = {
  id: 42,
  price_per_night: '150.00',
  max_guests: 4,
}

describe('BookingForm', () => {
  const mockMutate = vi.fn()
  const mockReset = vi.fn()

  beforeEach(() => {
    vi.resetAllMocks()
    usePropertySearchFilters.mockReturnValue({
      filters: { check_in_date: '', check_out_date: '', guests: 1 },
    })
    useCreateBooking.mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      isSuccess: false,
      error: null,
      reset: mockReset,
    })
  })

  test('disables Reserve button until valid check-in and check-out dates are entered', () => {
    render(<BookingForm property={sampleProperty} />)

    expect(screen.getByText('$150.00')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /reserve/i })).toBeDisabled()
  })

  test('calculates total price for selected nights and submits booking payload', async () => {
    const user = userEvent.setup()
    render(<BookingForm property={sampleProperty} />)

    await user.type(screen.getByLabelText(/check-in/i), '2026-07-10')
    await user.type(screen.getByLabelText(/check-out/i), '2026-07-13')

    expect(screen.getByText('$150.00 × 3 nights')).toBeInTheDocument()
    expect(screen.getByText('$450.00')).toBeInTheDocument()

    const submitButton = screen.getByRole('button', { name: /reserve/i })
    expect(submitButton).toBeEnabled()

    await user.click(submitButton)

    expect(mockMutate).toHaveBeenCalledWith({
      propertyId: 42,
      checkInDate: '2026-07-10',
      checkOutDate: '2026-07-13',
      numGuests: 1,
    })
  })
})