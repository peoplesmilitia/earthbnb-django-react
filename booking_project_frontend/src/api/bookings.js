import apiClient from './client'

export async function getMyBookings() {
    return apiClient('/bookings/')
}

export async function cancelBooking(bookingId) {
    return apiClient(`/bookings/${bookingId}/cancel/`, {
        method: 'POST',
    })
}

export async function createBooking(bookingData) {
    const {
        propertyId,
        property,
        checkInDate,
        check_in_date,
        checkOutDate,
        check_out_date,
        numGuests,
        num_guests,
    } = bookingData

    return apiClient('/bookings/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            property: propertyId ?? property,
            check_in_date: checkInDate ?? check_in_date,
            check_out_date: checkOutDate ?? check_out_date,
            num_guests: numGuests ?? num_guests,
        }),
    })
}