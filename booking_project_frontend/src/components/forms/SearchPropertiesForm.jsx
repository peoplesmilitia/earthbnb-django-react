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
      className="flex flex-col md:flex-row gap-3 items-stretch md:items-end"
    >
      <div className="form-control flex-1">
        <label className="label" htmlFor="search-location">
          <span className="label-text">Location</span>
        </label>
        <input
          id="search-location"
          type="text"
          placeholder="City or country"
          className="input input-bordered w-full"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="form-control">
        <label className="label" htmlFor="search-check-in">
          <span className="label-text">Check-in</span>
        </label>
        <input
          id="search-check-in"
          type="date"
          className="input input-bordered w-full"
          value={checkIn}
          min={today}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>

      <div className="form-control">
        <label className="label" htmlFor="search-check-out">
          <span className="label-text">Check-out</span>
        </label>
        <input
          id="search-check-out"
          type="date"
          className="input input-bordered w-full"
          value={checkOut}
          min={minCheckOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      <div className="form-control md:w-28">
        <label className="label" htmlFor="search-guests">
          <span className="label-text">Guests</span>
        </label>
        <input
          id="search-guests"
          type="number"
          min="1"
          className="input input-bordered w-full"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white border-none disabled:opacity-50 disabled:cursor-not-allowed">
        Search
      </button>
    </form>
  )
}

export default SearchPropertiesForm
