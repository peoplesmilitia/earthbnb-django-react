import usePropertySearchFilters from '../../../hooks/usePropertySearchFilters'

const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'condo', label: 'Condo' },
  { value: 'cabin', label: 'Cabin' },
  { value: 'villa', label: 'Villa' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'cottage', label: 'Cottage' },
  { value: 'studio', label: 'Studio' },
  { value: 'room', label: 'Room' },
  { value: 'other', label: 'Other' },
]

function PropertyTypeFilter() {
  const { filters, updateFilters } = usePropertySearchFilters()

  function handleChange(e) {
    updateFilters({ property_type: e.target.value, page: 1 })
  }

  return (
    <div className="form-control w-full">
      <label className="label" htmlFor="property-type-filter">
        <span className="label-text">Property type</span>
      </label>
      <select
        id="property-type-filter"
        className="select select-bordered w-full"
        value={filters?.property_type ?? ''}
        onChange={handleChange}
      >
        <option value="">All types</option>
        {PROPERTY_TYPES.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default PropertyTypeFilter