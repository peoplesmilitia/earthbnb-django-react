import apiClient from './client'

const FILTER_PARAMS = {
  search: 'search',
  city: 'city',
  country: 'country',
  status: 'status',
  bedrooms: 'bedrooms',
  min_price: 'min_price',
  max_price: 'max_price',
  property_type: 'property_type',
  check_in_date: 'check_in_date',
  check_out_date: 'check_out_date',
  guests: 'max_guests',
  host: 'host',
  page: 'page',
}

async function getErrorMessage(res, fallback) {
  const errorData = await res.json().catch(() => ({}))
  const message = Object.values(errorData).flat().join(' ')
  return message || fallback
}

export async function fetchProperties(filters = {}) {
  const params = new URLSearchParams()
  Object.entries(FILTER_PARAMS).forEach(([key, param]) => {
    if (filters[key]) params.append(param, filters[key])
  })
  ;(filters.amenities ?? []).forEach((id) => params.append('amenities', id))
  const res = await apiClient(`/properties/?${params}`)
  if (!res.ok) throw new Error('Failed to fetch properties.')
  return res.json()
}

export async function fetchPropertyDetails(id) {
  const res = await apiClient(`/properties/${id}/`)
  if (!res.ok) {
    const error = new Error(res.status === 404 ? 'Property not found.' : 'Failed to fetch property details.')
    error.status = res.status
    throw error
  }
  return res.json()
}

export async function updateProperty(id, data) {
  const res = await apiClient(`/properties/${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await getErrorMessage(res, 'Failed to update property.'))
  return res.json()
}

export async function createProperty(data) {
  const res = await apiClient('/properties/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await getErrorMessage(res, 'Failed to create property.'))
  return res.json()
}