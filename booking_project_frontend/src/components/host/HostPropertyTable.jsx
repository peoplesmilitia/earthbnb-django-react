import { Link } from 'react-router-dom'
import useHostProperties from '../../hooks/useHostProperties'
import PropertyStatusDropdown from './PropertyStatusDropdown'
import formatCurrency from '../../utils/formatCurrency'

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
    <div className="overflow-x-auto rounded-lg border border-base-200">
      <table className="table w-full">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="font-semibold">Property Name</th>
            <th className="font-semibold">Location</th>
            <th className="font-semibold">Price / Night</th>
            <th className="font-semibold">Guests</th>
            <th className="font-semibold">Bedrooms</th>
            <th className="font-semibold">Bathrooms</th>
            <th className="font-semibold">Manage Status</th>
            <th className="font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center text-base-content/60 py-8">
                You have no properties yet.
              </td>
            </tr>
          ) : (
            properties.map((property) => (
              <tr key={property.id} className="hover">
                <td className="font-medium">{property.name}</td>
                <td className="text-base-content/70">{property.city}, {property.country}</td>
                <td className="font-medium">{formatCurrency(property.price_per_night)}</td>
                <td className="text-base-content/70">{property.max_guests}</td>
                <td className="text-base-content/70">{property.bedrooms}</td>
                <td className="text-base-content/70">{property.bathrooms}</td>
                <td>
                  <PropertyStatusDropdown propertyId={property.id} status={property.status} />
                </td>
                <td>
                  <Link
                    to={`/listings/${property.id}/edit`}
                    className="btn btn-sm btn-outline border-green-600 text-green-700 hover:bg-green-600 hover:text-white hover:border-green-600"
                  >
                    Edit
                  </Link>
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