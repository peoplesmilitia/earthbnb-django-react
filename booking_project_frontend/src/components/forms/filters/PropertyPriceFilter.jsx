import usePropertySearchFilters from '../../../hooks/usePropertySearchFilters'

const MIN = 0
const MAX = 10000
const STEP = 50

function PropertyPriceFilter() {
  const { filters, updateFilters } = usePropertySearchFilters()
  const minPrice = Number(filters?.min_price || MIN)
  const maxPrice = Number(filters?.max_price || MAX)

  function handleMinChange(e) {
    const value = Math.min(Number(e.target.value), maxPrice - STEP)
    updateFilters({ min_price: value, page: 1 })
  }

  function handleMaxChange(e) {
    const value = Math.max(Number(e.target.value), minPrice + STEP)
    updateFilters({ max_price: value, page: 1 })
  }

  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text">Price per night</span>
        <span className="label-text-alt">
          ${minPrice} - ${maxPrice}
        </span>
      </label>
      <input
        type="range"
        aria-label="Minimum price"
        min={MIN}
        max={MAX}
        step={STEP}
        value={minPrice}
        onChange={handleMinChange}
        className="range range-sm text-green-600"
      />
      <input
        type="range"
        aria-label="Maximum price"
        min={MIN}
        max={MAX}
        step={STEP}
        value={maxPrice}
        onChange={handleMaxChange}
        className="range range-sm text-green-600 mt-2"
      />
    </div>
  )
}

export default PropertyPriceFilter