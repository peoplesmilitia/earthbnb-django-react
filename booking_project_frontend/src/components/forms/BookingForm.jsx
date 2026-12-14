import { useState } from 'react'
import usePropertySearchFilters from '../../hooks/usePropertySearchFilters'
import useCreateBooking from '../../hooks/useCreateBooking'

function BookingForm({ property }) {
  const { filters } = usePropertySearchFilters()
  const { mutate, isPending, isSuccess, error, reset } = useCreateBooking()

  // Pre-populate from the search filters
  const [checkInDate, setCheckInDate] = useState(filters.check_in_date)
  const [checkOutDate, setCheckOutDate] = useState(filters.check_out_date)
  const [numGuests, setNumGuests] = useState(filters.guests || 1)

  // Date inputs give 'YYYY-MM-DD' strings, which parse as midnight UTC,
  // so the difference is always a whole number of days.
  const nights = checkInDate && checkOutDate
    ? Math.max(0, (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))
    : 0
  const totalPrice = nights * Number(property.price_per_night)

  function handleChange(setter) {
    return (e) => {
      setter(e.target.value)
      // Clear the old success/error message once the user edits the form
      reset()
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    // useCreateBooking shows the success and error toasts
    mutate({
      propertyId: property.id,
      checkInDate,
      checkOutDate,
      numGuests: Number(numGuests),
    })
  }

  return (
    <div className="card bg-base-100 shadow-md w-full">
      <div className="card-body gap-4">
        <p className="text-2xl font-bold">
          ${property.price_per_night}
          <span className="text-sm font-normal text-base-content/60"> / night</span>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSuccess && (
            <div className="alert alert-success">
              <span>Your booking was created!</span>
            </div>
          )}

          {error && (
            <div className="alert alert-error">
              <span>{error.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label" htmlFor="booking-check-in">
                <span className="label-text">Check-in</span>
              </label>
              <input
                id="booking-check-in"
                type="date"
                className="input input-bordered w-full"
                value={checkInDate}
                onChange={handleChange(setCheckInDate)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label" htmlFor="booking-check-out">
                <span className="label-text">Check-out</span>
              </label>
              <input
                id="booking-check-out"
                type="date"
                className="input input-bordered w-full"
                value={checkOutDate}
                min={checkInDate}
                onChange={handleChange(setCheckOutDate)}
                required
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label" htmlFor="booking-guests">
              <span className="label-text">Guests</span>
            </label>
            <input
              id="booking-guests"
              type="number"
              className="input input-bordered w-full"
              min={1}
              max={property.max_guests}
              value={numGuests}
              onChange={handleChange(setNumGuests)}
              required
            />
          </div>

          {nights > 0 && (
            <div className="flex justify-between border-t border-base-300 pt-4">
              <span className="text-base-content/60">
                ${property.price_per_night} x {nights} night{nights === 1 ? '' : 's'}
              </span>
              <span className="font-semibold">${totalPrice.toFixed(2)}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary w-full mt-2" disabled={isPending || nights === 0}>
            {isPending ? <span className="loading loading-spinner loading-sm" /> : 'Reserve'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingForm
