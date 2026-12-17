import { Link } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import useFavorites from '../hooks/useFavorites'
import formatCurrency from '../utils/formatCurrency'

export default function FavoritesPage() {
  const { favorites, isLoading, isError, error, removeFavorite, isMutating } = useFavorites()

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg text-green-600"></span>
        </div>
      </MainLayout>
    )
  }

  if (isError) {
    return (
      <MainLayout>
        <div role="alert" className="alert alert-error m-6">
          <span>{error?.message ?? 'Failed to load favorites.'}</span>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto p-4 md:p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <span className="text-sm text-base-content/60">
            {favorites.length} saved {favorites.length === 1 ? 'listing' : 'listings'}
          </span>
        </div>

        {favorites.length === 0 ? (
          <div className="card bg-base-100 border border-base-200 p-8 text-center">
            <p className="text-base-content/70 mb-4">
              You have not saved any properties yet.
            </p>
            <Link
              to="/"
              className="btn bg-green-600 hover:bg-green-700 text-white border-none mx-auto"
            >
              Browse Properties
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {favorites.map((fav) => {
              const property = fav.property_details
              if (!property) return null

              return (
                <div
                  key={fav.id}
                  className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="card-body gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="card-title text-lg">{property.name}</h2>
                        <p className="text-sm text-base-content/60">
                          {property.city}, {property.country}
                        </p>
                      </div>
                      <span className="badge badge-outline capitalize">
                        {property.property_type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-base-content/70">
                      <span>{property.bedrooms} beds</span>
                      <span>{property.bathrooms} baths</span>
                      <span>Up to {property.max_guests} guests</span>
                    </div>

                    <div className="text-lg font-bold text-green-600">
                      {formatCurrency(property.price_per_night)}{' '}
                      <span className="text-xs font-normal text-base-content/50">/ night</span>
                    </div>

                    <div className="card-actions justify-between items-center mt-2">
                      <Link
                        to={`/properties/${property.id}`}
                        className="btn btn-sm bg-green-600 hover:bg-green-700 text-white border-none"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline btn-error"
                        disabled={isMutating}
                        onClick={() => removeFavorite(fav.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </MainLayout>
  )
}