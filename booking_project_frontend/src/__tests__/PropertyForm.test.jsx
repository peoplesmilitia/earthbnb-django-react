import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import PropertyForm from '../components/forms/PropertyForm'

const existingProperty = {
  id: 7,
  name: 'Lake Cabin',
  description: 'Quiet cabin by the lake.',
  property_type: 'cabin',
  address: '5 Shore Rd',
  city: 'Jasper',
  country: 'Canada',
  bedrooms: 3,
  bathrooms: 2,
  max_guests: 6,
  price_per_night: '200.00',
  latitude: null,
  longitude: null,
  status: 'published',
  host: { id: 1, username: 'host' },
}

describe('PropertyForm', () => {
  test('pre-populates fields from initialValues', () => {
    render(<PropertyForm initialValues={existingProperty} onSubmit={vi.fn()} submitLabel="Save Changes" />)

    expect(screen.getByLabelText('Title')).toHaveValue('Lake Cabin')
    expect(screen.getByLabelText('Description')).toHaveValue('Quiet cabin by the lake.')
    expect(screen.getByLabelText('Property type')).toHaveValue('cabin')
    expect(screen.getByLabelText('City')).toHaveValue('Jasper')
    expect(screen.getByLabelText('Bathrooms')).toHaveValue(2)
    expect(screen.getByLabelText('Price per night')).toHaveValue(200)
    expect(screen.getByLabelText('Latitude (optional)')).toHaveValue(null)
    expect(screen.getByLabelText('Status')).toHaveValue('published')
    expect(screen.getByRole('button', { name: 'Save Changes' })).toBeInTheDocument()
  })

  test('submits updated values with numeric fields converted', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<PropertyForm initialValues={existingProperty} onSubmit={handleSubmit} submitLabel="Save Changes" />)

    await user.clear(screen.getByLabelText('Title'))
    await user.type(screen.getByLabelText('Title'), 'Updated Cabin')
    await user.clear(screen.getByLabelText('Bedrooms'))
    await user.type(screen.getByLabelText('Bedrooms'), '4')
    await user.type(screen.getByLabelText('State / Province'), 'AB')
    await user.type(screen.getByLabelText('Postal code'), 'T0E 1E0')
    await user.type(screen.getByLabelText('Latitude (optional)'), '52.873')
    await user.selectOptions(screen.getByLabelText('Status'), 'paused')
    await user.click(screen.getByRole('button', { name: 'Save Changes' }))

    expect(handleSubmit).toHaveBeenCalledWith({
      name: 'Updated Cabin',
      description: 'Quiet cabin by the lake.',
      property_type: 'cabin',
      address: '5 Shore Rd',
      city: 'Jasper',
      country: 'Canada',
      bedrooms: 4,
      bathrooms: 2,
      max_guests: 6,
      price_per_night: '200.00',
      latitude: '52.873',
      longitude: null,
      status: 'paused',
    })
  })

  test('shows the error message when one is passed in', () => {
    render(
      <PropertyForm
        initialValues={existingProperty}
        onSubmit={vi.fn()}
        error={new Error('You do not have permission to perform this action.')}
      />
    )

    expect(screen.getByRole('alert')).toHaveTextContent('You do not have permission to perform this action.')
  })
})
