import { useParams } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import usePropertyDetails from '../hooks/usePropertyDetails'
import useAuth from '../hooks/useAuth'
import useFavorites from '../hooks/useFavorites'
import BookingForm from '../components/forms/BookingForm'
import NotFoundPage from './NotFoundPage'

export default function PropertyDetailsPage() {
  const { id } = useParams()
  const { property, isLoading, isError, error } = usePropertyDetails(id)
  const { user } = useAuth()
  const {
    addFavorite,
    removeFavorite,
    getFavoriteForProperty,
    isMutating,
  } = useFavorites()

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </MainLayout>
    )
  }

  if (error?.status === 404) {
    return (
      <NotFoundPage
        title="Property not found"
        message="This property doesn't exist or is no longer available."
      />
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
  const existingFavorite = getFavoriteForProperty(property.id)

  function handleToggleFavorite() {
    if (existingFavorite) {
      removeFavorite(existingFavorite.id)
    } else {
      addFavorite(property.id)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto p-4 md:p-6 flex flex-col gap-6">
        {photos.length > 0 && (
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
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-3xl font-bold">{property.name}</h1>
                  <p className="text-base-content/60 mt-1">
                    {property.city}, {property.country}
                  </p>
                </div>
                {user && (
                  <button
                    type="button"
                    disabled={isMutating}
                    onClick={handleToggleFavorite}
                    className={`btn btn-sm ${
                      existingFavorite
                        ? 'btn-error btn-outline'
                        : 'btn-outline'
                    }`}
                  >
                    {existingFavorite ? '♥ Saved' : '♡ Save'}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-base-content/70 mt-3">
                <span className="px-2.5 py-0.5 border border-base-300 rounded-md capitalize text-base-content">
                  {property.property_type}
                </span>
                <span>{property.bedrooms} beds</span>
                <span>{property.bathrooms} baths</span>
                <span>Up to {property.max_guests} guests</span>
                {property.average_rating != null && (
                  <span className="text-green-600 font-semibold">
                    ★ {Number(property.average_rating).toFixed(1)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 py-5 border-y border-base-200">
              <div className="bg-green-600 text-white w-11 h-11 rounded-full flex items-center justify-center font-semibold">
                {hostName.charAt(0).toUpperCase()}
              </div>
              <span className="font-semibold">Hosted by {hostName}</span>
            </div>

            <div className="pb-5 border-b border-base-200">
              <h2 className="text-base font-bold text-green-600 mb-2">About this listing</h2>
              <p className="whitespace-pre-line text-base-content/80 text-sm leading-relaxed">
                {property.description}
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-green-600 mb-3">Amenities</h2>
              {amenities.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {amenities.map((amenity) => (
                    <li key={amenity.id ?? amenity} className="flex items-center gap-2 text-sm text-base-content/80">
                      <span className="w-4 h-4 rounded-full bg-green-200 text-green-700 flex items-center justify-center text-xs font-bold">
                        ✓
                      </span>
                      <span>{amenity.name ?? amenity}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-base-content/60 text-sm">No amenities listed.</p>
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