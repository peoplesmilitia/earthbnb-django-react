import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cancelBooking, getMyBookings } from '../api/bookings'
import { useNotification } from './useNotification'

export function useMyBookings() {
  return useQuery({
    queryKey: ['my-bookings'],
    queryFn: async () => {
      const res = await getMyBookings()
      const data = await res.json().catch(() => [])
      if (!res.ok) {
        throw new Error(data.detail || 'Failed to load bookings.')
      }
      return Array.isArray(data) ? data : data.results ?? []
    },
  })
}

export function useCancelBooking() {
  const queryClient = useQueryClient()
  const showNotification = useNotification()

  return useMutation({
    mutationFn: async (bookingId) => {
      const res = await cancelBooking(bookingId)
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.detail || 'Failed to cancel booking.')
      }
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-bookings'] })
      queryClient.invalidateQueries({ queryKey: ['host-stats'] })
      showNotification('Booking cancelled.', 'success')
    },
    onError: (error) => {
      showNotification(error.message, 'error')
    },
  })
}