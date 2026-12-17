import apiClient from './client'

export async function fetchFavorites() {
  const response = await apiClient('/favorites/')
  if (!response.ok) {
    throw new Error('Failed to load favorites.')
  }
  return response.json()
}

export async function addFavorite(propertyId) {
  const response = await apiClient('/favorites/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ property: propertyId }),
  })
  if (!response.ok) {
    throw new Error('Failed to add favorite.')
  }
  return response.json()
}

export async function removeFavorite(favoriteId) {
  const response = await apiClient(`/favorites/${favoriteId}/`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error('Failed to remove favorite.')
  }
}