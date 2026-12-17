import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import PropertyCard from '../components/property/PropertyCard'

const baseProperty = {
  id: 1,
  name: 'Lakeview Cabin',
  city: 'Jasper',
  country: 'Canada',
  price_per_night: 180,
  property_type: 'cabin',
  bedrooms: 1,
  bathrooms: 1,
  photos: [],
}

function renderCard(props = {}) {
  return render(
    <MemoryRouter>
      <PropertyCard {...baseProperty} {...props} />
    </MemoryRouter>,
  )
}

describe('PropertyCard', () => {
  it('renders property details and link', () => {
    renderCard({ average_rating: '4.75' })

    expect(screen.getByText('Lakeview Cabin')).toBeInTheDocument()
    expect(screen.getByText('Jasper, Canada')).toBeInTheDocument()
    expect(screen.getByText('★ 4.8')).toBeInTheDocument()
    expect(screen.getByText('1 bed · 1 bath')).toBeInTheDocument()
    expect(screen.getByText('No photo available')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View' })).toHaveAttribute('href', '/properties/1')
  })

  it('hides rating when average_rating is null and pluralizes rooms', () => {
    renderCard({
      name: undefined,
      title: 'Fallback Loft',
      average_rating: null,
      bedrooms: 3,
      bathrooms: 2,
    })

    expect(screen.getByText('Fallback Loft')).toBeInTheDocument()
    expect(screen.queryByText(/★/)).not.toBeInTheDocument()
    expect(screen.getByText('3 beds · 2 baths')).toBeInTheDocument()
  })

  it('renders the primary photo when available', () => {
    renderCard({
      photos: [
        { image: 'https://example.com/other.jpg', is_primary: false },
        { image: 'https://example.com/primary.jpg', is_primary: true },
      ],
    })

    const img = screen.getByRole('img', { name: 'Lakeview Cabin' })
    expect(img).toHaveAttribute('src', 'https://example.com/primary.jpg')
  })
})