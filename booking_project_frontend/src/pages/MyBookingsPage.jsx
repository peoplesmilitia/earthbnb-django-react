import { Link } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import { useCancelBooking, useMyBookings } from '../hooks/useBookings'
import formatCurrency from '../utils/formatCurrency'
import { toLocalDateString } from '../utils/dates'

function BookingCard({ booking, canCancel, onCancel, isCancelling }) {
  const statusStyles = {
    confirmed: 'badge-success',
    pending: 'badge-warning',
    cancelled: 'badge-error',
    completed: 'badge-ghost',
  }

  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm">
      <div className="card-body flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to={`/properties/${booking.property}`}
              className="text-lg font-semibold hover:text-green-600"
            >
              {booking.property_name}
            </Link>
            <span className={`badge badge-sm capitalize ${statusStyles[booking.status] || 'badge-ghost'}`}>
              {booking.status}
            </span>
          </div>

          <p className="text-sm text-base-content/70">
            {booking.property_city}, {booking.property_country}
          </p>

          <p className="text-sm">
            {booking.check_in_date} to {booking.check_out_date} &middot; {booking.num_guests} guest{booking.num_guests === 1 ? '' : 's'}
          </p>

          <p className="text-sm font-semibold">
            Total: {formatCurrency(booking.total_price)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to={`/properties/${booking.property}`} className="btn btn-outline btn-sm">
            View Property
          </Link>
          {canCancel && (
            <button
              type="button"
              className="btn btn-error btn-outline btn-sm"
              disabled={isCancelling}
              onClick={() => onCancel(booking.id)}
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function MyBookingsPage() {
  const { data: bookings = [], isLoading, error } = useMyBookings()
  const { mutate: cancelBooking, isPending: isCancelling } = useCancelBooking()

  const today = toLocalDateString()

  const upcomingBookings = bookings.filter(
    (b) => b.check_in_date >= today && (b.status === 'pending' || b.status === 'confirmed')
  )
  const pastBookings = bookings.filter(
    (b) => b.check_in_date < today || b.status === 'cancelled' || b.status === 'completed'
  )

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold">My Bookings</h1>
          <p className="text-sm text-base-content/70">
            View your upcoming and past reservations.
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg text-green-600" />
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <span>{error.message}</span>
          </div>
        )}

        {!isLoading && !error && (
          <>
            <section className="space-y-4">
              <h2 className="text-lg font-semibold">Upcoming Bookings</h2>
              {upcomingBookings.length === 0 ? (
                <div className="card bg-base-100 border border-base-300 p-6 text-center space-y-3">
                  <p className="text-base-content/70">You have no upcoming bookings.</p>
                  <div>
                    <Link to="/" className="btn btn-sm bg-green-600 hover:bg-green-700 text-white border-none">
                      Explore Properties
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingBookings.map((booking) => (
                    <BookingCard
                      key={booking.id}
                      booking={booking}
                      canCancel
                      onCancel={cancelBooking}
                      isCancelling={isCancelling}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold">Past &amp; Cancelled Bookings</h2>
              {pastBookings.length === 0 ? (
                <p className="text-sm text-base-content/70">No past or cancelled bookings.</p>
              ) : (
                <div className="space-y-3">
                  {pastBookings.map((booking) => (
                    <BookingCard
                      key={booking.id}
                      booking={booking}
                      canCancel={false}
                      onCancel={cancelBooking}
                      isCancelling={isCancelling}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </MainLayout>
  )
}

export default MyBookingsPage