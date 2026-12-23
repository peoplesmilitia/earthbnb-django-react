import { useState } from 'react'
import usePropertySearchFilters from '../../hooks/usePropertySearchFilters'
import { addDays, toLocalDateString } from '../../utils/dates'

function SearchPropertiesForm() {
  const { filters, updateFilters } = usePropertySearchFilters()
  const [location, setLocation] = useState(filters?.search ?? '')
  const [checkIn, setCheckIn] = useState(filters?.check_in_date ?? '')
  const [checkOut, setCheckOut] = useState(filters?.check_out_date ?? '')
  const [guests, setGuests] = useState(filters?.guests ?? '')
  const today = toLocalDateString()
  const minCheckOut = addDays(checkIn || today, 1)

  function handleSubmit(e) {
    e.preventDefault()
    updateFilters({
      search: location,
      check_in_date: checkIn,
      check_out_date: checkOut,
      guests,
      page: 1,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-base-100 border border-base-200 rounded-xl shadow-sm p-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_0.7fr_auto] gap-3 items-end">
        <div className="form-control">
          <label className="label py-1" htmlFor="search-location">
            <span className="label-text text-xs font-medium text-base-content/70">
              Location
            </span>
          </label>
          <input
            id="search-location"
            type="text"
            placeholder="City or country"
            className="input input-bordered h-11 w-full text-sm focus:outline-none focus:border-green-600"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="form-control">
          <label className="label py-1" htmlFor="search-check-in">
            <span className="label-text text-xs font-medium text-base-content/70">
              Check-in
            </span>
          </label>
          <input
            id="search-check-in"
            type="date"
            className="input input-bordered h-11 w-full text-sm focus:outline-none focus:border-green-600"
            value={checkIn}
            min={today}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        <div className="form-control">
          <label className="label py-1" htmlFor="search-check-out">
            <span className="label-text text-xs font-medium text-base-content/70">
              Check-out
            </span>
          </label>
          <input
            id="search-check-out"
            type="date"
            className="input input-bordered h-11 w-full text-sm focus:outline-none focus:border-green-600"
            value={checkOut}
            min={minCheckOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        <div className="form-control">
          <label className="label py-1" htmlFor="search-guests">
            <span className="label-text text-xs font-medium text-base-content/70">
              Guests
            </span>
          </label>
          <input
            id="search-guests"
            type="number"
            min="1"
            placeholder="1"
            className="input input-bordered h-11 w-full text-sm focus:outline-none focus:border-green-600"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn h-11 min-h-0 px-6 bg-green-600 hover:bg-green-700 text-white border-none rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Search
        </button>
      </div>
    </form>
  )
}

export default SearchPropertiesForm