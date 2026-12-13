import useHostProperties from '../../hooks/useHostProperties'
import PropertyStatusDropdown from './PropertyStatusDropdown'

function HostPropertyTable() {
  const { properties, isLoading, isError, error } = useHostProperties()

  if (isLoading) {
    return (
      <div className="flex justify-center my-12">
        <span className="loading loading-spinner loading-lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="alert alert-error">
        <span>{error?.message || 'Failed to load your properties. Please try again later.'}</span>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Price / Night</th>
            <th>Max Guests</th>
            <th>Beds / Baths</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {properties.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center text-base-content/60 py-8">
                You have no properties yet.
              </td>
            </tr>
          ) : (
            properties.map((property) => (
              <tr key={property.id}>
                <td className="font-medium">{property.name}</td>
                <td>{property.city}, {property.country}</td>
                <td>${Number(property.price_per_night).toFixed(2)}</td>
                <td>{property.max_guests}</td>
                <td>{property.bedrooms} bd / {property.bathrooms} ba</td>
                <td>
                  <PropertyStatusDropdown propertyId={property.id} status={property.status} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default HostPropertyTable
