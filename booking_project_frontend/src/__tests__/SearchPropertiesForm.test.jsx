import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import SearchPropertiesForm from '../components/forms/SearchPropertiesForm'
import usePropertySearchFilters from '../hooks/usePropertySearchFilters'

vi.mock('../hooks/usePropertySearchFilters')

describe('SearchPropertiesForm', () => {
  it('updates filters on submit', () => {
    const updateFilters = vi.fn()
    usePropertySearchFilters.mockReturnValue({
      filters: {
        search: '',
        check_in_date: '',
        check_out_date: '',
        guests: '',
      },
      updateFilters,
    })

    render(<SearchPropertiesForm />)

    fireEvent.change(screen.getByLabelText('Location'), { target: { value: 'Edmonton' } })
    fireEvent.change(screen.getByLabelText('Check-in'), { target: { value: '2027-01-10' } })
    fireEvent.change(screen.getByLabelText('Check-out'), { target: { value: '2027-01-15' } })
    fireEvent.change(screen.getByLabelText('Guests'), { target: { value: '3' } })
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))

    expect(updateFilters).toHaveBeenCalledWith({
      search: 'Edmonton',
      check_in_date: '2027-01-10',
      check_out_date: '2027-01-15',
      guests: '3',
      page: 1,
    })
  })
})