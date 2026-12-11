// Imports needed: apiClient (default) from './client'

// Bookings API functions

// TODO: Export an async function `createBooking({ propertyId, checkInDate, checkOutDate, numGuests })` that
// sends a POST request to /bookings/ with the following JSON body:
//   { property: propertyId, check_in_date: checkInDate, check_out_date: checkOutDate, num_guests: numGuests }
// Return the raw response so the caller can check .ok and parse .json().

const queryClient = useQueryClient()
const showNotification = useNotification()

return useMutation({
  mutationFn: async (bookingData) => {
    const res = await createBooking(bookingData)
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      // Same flattening as getErrorMessage in properties.js
      throw new Error(Object.values(data).flat().join(' ') || 'Failed to create booking.')
    }
    return data
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['properties'] })
    queryClient.invalidateQueries({ queryKey: ['host'] })
    showNotification('Booking confirmed!', 'success')
  },
  onError: (error) => {
    showNotification(error.message, 'error')
    },
  })
}

Your branch is based on an old commit, so hooks/useNotification.js, NotificationContext and the finished client.js aren't on it. Run 
