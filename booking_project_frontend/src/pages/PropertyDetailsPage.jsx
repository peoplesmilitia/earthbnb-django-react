import { useParams } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import usePropertyDetails from '../hooks/usePropertyDetails'
import BookingForm from '../components/forms/BookingForm'

export default function PropertyDetailsPage() {
  const { id } = useParams()
  const { property, isLoading, isError, error } = usePropertyDetails(id)

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </MainLayout>
    )
  }

  if (isError || !property) {
    return (
      <MainLayout>
        <div role="alert" className="alert alert-error m-6">
          <span>{error?.message ?? 'Failed to load property.'}</span>
        </div>
      </MainLayout>
    )
  }

  const photos = property.photos ?? []
  const amenities = property.amenities ?? []
  const hostName = property.host?.username ?? property.host_username ?? 'Unknown host'

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto p-4 md:p-6 flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold">{property.name}</h1>
          <p className="text-gray-500">
            {property.city}, {property.country} ·{' '}
            <span className="capitalize">{property.property_type}</span>
            {property.average_rating != null && (
              <span className="text-green-600 font-semibold ml-2">
                ★ {Number(property.average_rating).toFixed(1)}
              </span>
            )}
          </p>
        </div>

        {photos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {photos.map((photo) => (
              <img
                key={photo.id ?? photo.image}
                src={photo.image}
                alt={property.name}
                className="w-full h-56 object-cover rounded-box"
              />
            ))}
          </div>
        ) : (
          <div className="h-56 flex items-center justify-center bg-base-200 rounded-box text-gray-500">
            No photos available
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex flex-wrap gap-4 text-sm">
              <span>{property.bedrooms} bedrooms</span>
              <span>{property.bathrooms} bathrooms</span>
              <span>Up to {property.max_guests} guests</span>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-1">Hosted by {hostName}</h2>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">About this place</h2>
              <p className="whitespace-pre-line">{property.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Amenities</h2>
              {amenities.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {amenities.map((amenity) => (
                    <li key={amenity.id ?? amenity} className="badge badge-outline">
                      {amenity.name ?? amenity}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No amenities listed.</p>
              )}
            </div>
          </div>

          <div>
            <BookingForm property={property} />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}