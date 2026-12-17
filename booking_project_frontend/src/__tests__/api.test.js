import { beforeEach, describe, expect, it, vi } from 'vitest'
import apiClient from '../api/client'
import { addFavorite, fetchFavorites, removeFavorite } from '../api/favorites'
import { fetchHostDetails, fetchHostProperties, fetchHostStats } from '../api/hosts'
import { cancelBooking, createBooking, getMyBookings } from '../api/bookings'

vi.mock('../api/client', () => ({
  default: vi.fn(),
}))

describe('api helpers', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('handles favorites api calls', async () => {
    apiClient.mockResolvedValueOnce({ ok: true, json: async () => [{ id: 1 }] })
    expect(await fetchFavorites()).toEqual([{ id: 1 }])

    apiClient.mockResolvedValueOnce({ ok: true, json: async () => ({ id: 2 }) })
    expect(await addFavorite(5)).toEqual({ id: 2 })

    apiClient.mockResolvedValueOnce({ ok: true })
    await removeFavorite(2)
    expect(apiClient).toHaveBeenLastCalledWith('/favorites/2/', { method: 'DELETE' })
  })

  it('throws on failed favorites requests', async () => {
    apiClient.mockResolvedValueOnce({ ok: false })
    await expect(fetchFavorites()).rejects.toThrow('Failed to load favorites.')

    apiClient.mockResolvedValueOnce({ ok: false })
    await expect(addFavorite(5)).rejects.toThrow('Failed to add favorite.')

    apiClient.mockResolvedValueOnce({ ok: false })
    await expect(removeFavorite(2)).rejects.toThrow('Failed to remove favorite.')
  })

  it('handles hosts api calls', async () => {
    apiClient.mockResolvedValueOnce({ ok: true, json: async () => ({ username: 'host' }) })
    expect(await fetchHostDetails()).toEqual({ username: 'host' })

    apiClient.mockResolvedValueOnce({ ok: true, json: async () => ({ results: [] }) })
    expect(await fetchHostProperties(2, 'published')).toEqual({ results: [] })
    expect(apiClient).toHaveBeenLastCalledWith('/properties/host_properties/?page=2&status=published')

    apiClient.mockResolvedValueOnce({ ok: true, json: async () => ({ total_listings: 3 }) })
    expect(await fetchHostStats()).toEqual({ total_listings: 3 })
  })

  it('throws on failed hosts requests', async () => {
    apiClient.mockResolvedValueOnce({ ok: false })
    await expect(fetchHostDetails()).rejects.toThrow('Failed to fetch host details.')

    apiClient.mockResolvedValueOnce({ ok: false })
    await expect(fetchHostProperties()).rejects.toThrow('Failed to fetch host properties.')

    apiClient.mockResolvedValueOnce({ ok: false })
    await expect(fetchHostStats()).rejects.toThrow('Failed to fetch host stats.')
  })

  it('handles bookings api calls', async () => {
    apiClient.mockResolvedValueOnce({ ok: true })
    await getMyBookings()
    expect(apiClient).toHaveBeenLastCalledWith('/bookings/')

    apiClient.mockResolvedValueOnce({ ok: true })
    await cancelBooking(10)
    expect(apiClient).toHaveBeenLastCalledWith('/bookings/10/cancel/', { method: 'POST' })

    apiClient.mockResolvedValueOnce({ ok: true })
    await createBooking({
      propertyId: 4,
      checkInDate: '2027-02-01',
      checkOutDate: '2027-02-05',
      numGuests: 2,
    })
    expect(apiClient).toHaveBeenLastCalledWith('/bookings/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        property: 4,
        check_in_date: '2027-02-01',
        check_out_date: '2027-02-05',
        num_guests: 2,
      }),
    })
  })
})