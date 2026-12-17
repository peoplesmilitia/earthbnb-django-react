import { useState } from 'react'
import usePropertySearchFilters from '../../hooks/usePropertySearchFilters'
import useCreateBooking from '../../hooks/useCreateBooking'
import formatCurrency from '../../utils/formatCurrency'
import { addDays, toLocalDateString } from '../../utils/dates'

function BookingForm({ property }) {
  const { filters } = usePropertySearchFilters()
  const { mutate, isPending, isSuccess, error, reset } = useCreateBooking()

  const [checkInDate, setCheckInDate] = useState(filters.check_in_date)
  const [checkOutDate, setCheckOutDate] = useState(filters.check_out_date)
  const [numGuests, setNumGuests] = useState(filters.guests || 1)

  const nights = checkInDate && checkOutDate
    ? Math.max(0, (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))
    : 0
  const totalPrice = nights * Number(property.price_per_night)
  const today = toLocalDateString()
  const minCheckOut = addDays(checkInDate || today, 1)

  function handleChange(setter) {
    return (e) => {
      setter(e.target.value)
      reset()
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    mutate({
      propertyId: property.id,
      checkInDate,
      checkOutDate,
      numGuests: Number(numGuests),
    })
  }

  return (
    <div className="card bg-base-100 border border-base-200 shadow-md w-full">
      <div className="card-body gap-4">
        <div className="flex items-baseline justify-between border-b border-base-200 pb-4">
          <span className="text-2xl font-bold text-green-600">
            {formatCurrency(property.price_per_night)}
          </span>
          <span className="text-xs font-medium text-base-content/50">/ night</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSuccess && (
            <div className="alert alert-success text-sm">
              <span>Your booking was created!</span>
            </div>
          )}

          {error && (
            <div className="alert alert-error text-sm">
              <span>{error.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label py-1" htmlFor="booking-check-in">
                <span className="label-text text-xs font-semibold uppercase tracking-wide text-base-content/60">
                  Check-in
                </span>
              </label>
              <input
                id="booking-check-in"
                type="date"
                className="input input-bordered input-sm w-full"
                value={checkInDate}
                min={today}
                onChange={handleChange(setCheckInDate)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label py-1" htmlFor="booking-check-out">
                <span className="label-text text-xs font-semibold uppercase tracking-wide text-base-content/60">
                  Check-out
                </span>
              </label>
              <input
                id="booking-check-out"
                type="date"
                className="input input-bordered input-sm w-full"
                value={checkOutDate}
                min={minCheckOut}
                onChange={handleChange(setCheckOutDate)}
                required
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label py-1" htmlFor="booking-guests">
              <span className="label-text text-xs font-semibold uppercase tracking-wide text-base-content/60">
                Guests
              </span>
            </label>
            <input
              id="booking-guests"
              type="number"
              className="input input-bordered input-sm w-full"
              min={1}
              max={property.max_guests}
              value={numGuests}
              onChange={handleChange(setNumGuests)}
              required
            />
          </div>

          <div className="form-control">
            <div className="flex justify-between items-center py-1">
              <span className="text-xs font-semibold uppercase tracking-wide text-base-content/60">
                Total Price
              </span>
              {nights > 0 && (
                <span className="text-xs text-base-content/50">
                  {formatCurrency(property.price_per_night)} × {nights} night{nights === 1 ? '' : 's'}
                </span>
              )}
            </div>
            <div className="bg-base-200/70 border border-base-300 rounded-lg px-3 py-2 text-sm font-semibold text-base-content/80">
              {nights > 0 ? formatCurrency(totalPrice) : '—'}
            </div>
          </div>

          <button
            type="submit"
            className="btn bg-green-600 hover:bg-green-700 text-white border-none disabled:opacity-50 disabled:cursor-not-allowed w-full mt-1"
            disabled={isPending || nights === 0}
          >
            {isPending ? <span className="loading loading-spinner loading-sm" /> : 'Reserve'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingForm