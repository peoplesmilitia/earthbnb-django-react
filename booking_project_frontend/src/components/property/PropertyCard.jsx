import { Link } from 'react-router-dom'
import formatCurrency from '../../utils/formatCurrency'

export default function PropertyCard({
  id,
  name,
  title,
  average_rating,
  city,
  country,
  price_per_night,
  property_type,
  bedrooms,
  bathrooms,
  photos = [],
}) {
  const primaryPhoto = photos.find((photo) => photo.is_primary === true) ?? photos[0] ?? null
  const displayTitle = name ?? title

  return (
    <div className="card card-compact bg-base-100 shadow">
      <figure className="h-48 overflow-hidden">
        {primaryPhoto ? (
          <img src={primaryPhoto.image} alt={displayTitle} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-base-200 text-gray-500">
            No photo available
          </div>
        )}
      </figure>
      <div className="card-body">
        <div className="flex items-start justify-between gap-2">
          <h2 className="card-title text-base">{displayTitle}</h2>
          {average_rating != null && (
            <span className="text-green-600 font-semibold shrink-0">
              ★ {Number(average_rating).toFixed(1)}
            </span>
          )}
        </div>
        <p className="text-gray-500">
          {city}, {country}
        </p>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="badge badge-outline capitalize">{property_type}</span>
          <span>
            {bedrooms} {bedrooms === 1 ? 'bed' : 'beds'} · {bathrooms}{' '}
            {Number(bathrooms) === 1 ? 'bath' : 'baths'}
          </span>
        </div>
        <div className="card-actions items-center justify-between mt-2">
          <p className="text-lg font-bold text-green-600">
            {formatCurrency(price_per_night)}
            <span className="text-sm font-normal text-gray-500"> / night</span>
          </p>
          <Link
            to={`/properties/${id}`}
            className="btn btn-sm bg-green-600 hover:bg-green-700 text-white border-none"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  )
}