import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createBooking } from '../api/bookings'
import { useNotification } from './useNotification'

export function useCreateBooking() {
	const queryClient = useQueryClient()
	const showNotification = useNotification()

	return useMutation({
		mutationFn: async (bookingData) => {
			const res = await createBooking(bookingData)
			const data = await res.json().catch(() => ({}))

			if (!res.ok) {
				const message = Object.values(data).flat().join(' ')
				throw new Error(message || 'Failed to create booking.')
			}
			return data
		},

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['properties'] })
			queryClient.invalidateQueries({ queryKey: ['host-stats'] })
			queryClient.invalidateQueries({ queryKey: ['my-bookings'] })
			showNotification('Booking confirmed!', 'success')
		},
		onError: (error) => {
			showNotification(error.message, 'error')
		}
	})
}

export default useCreateBooking
