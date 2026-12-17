import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIconUrl from 'leaflet/dist/images/marker-icon.png'
import markerIconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png'
import useProperties from '../../hooks/useProperties'
import SearchResultsPagination from './SearchResultsPagination'
import formatCurrency from '../../utils/formatCurrency'

const DEFAULT_CENTER = [20, 0]
const DEFAULT_ZOOM = 2
const SINGLE_MARKER_ZOOM = 12

const markerIcon = L.icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIconRetinaUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

function hasCoordinates(property) {
  return (
    property.latitude !== null &&
    property.latitude !== undefined &&
    property.longitude !== null &&
    property.longitude !== undefined &&
    Number.isFinite(Number(property.latitude)) &&
    Number.isFinite(Number(property.longitude))
  )
}

function FitToMarkers({ positions }) {
  const map = useMap()

  useEffect(() => {
    if (positions.length === 0) {
      map.setView(DEFAULT_CENTER, DEFAULT_ZOOM)
    } else if (positions.length === 1) {
      map.setView(positions[0], SINGLE_MARKER_ZOOM)
    } else {
      map.fitBounds(positions, { padding: [40, 40] })
    }
  }, [map, positions])

  return null
}

export default function PropertyMap() {
  const { properties, isLoading, isError, error, hasNext, hasPrevious } = useProperties()

  const mappedProperties = useMemo(() => properties.filter(hasCoordinates), [properties])
  const positions = useMemo(
    () => mappedProperties.map((property) => [Number(property.latitude), Number(property.longitude)]),
    [mappedProperties]
  )

  if (isError) {
    return (
      <div role="alert" className="alert alert-error">
        <span>{error?.message ?? 'Failed to load properties.'}</span>
      </div>
    )
  }

  return (
    <section>
      <p className="mb-4 text-sm opacity-70">
        {isLoading
          ? 'Loading map…'
          : `${mappedProperties.length} of ${properties.length} properties on this page have a map location`}
      </p>
      <div className="relative z-0 overflow-hidden rounded-box border border-base-200">
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={DEFAULT_ZOOM}
          scrollWheelZoom={false}
          className="h-80 w-full md:h-[28rem] lg:h-[32rem]"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {!isLoading && <FitToMarkers positions={positions} />}
          {mappedProperties.map((property, index) => (
            <Marker key={property.id} position={positions[index]} icon={markerIcon}>
              <Popup>
                <div className="flex flex-col gap-1 min-w-40">
                  <div className="font-semibold text-base">{property.name}</div>
                  <div className="text-gray-500">
                    {property.city}, {property.country}
                  </div>
                  <div className="font-bold text-green-600">
                    {formatCurrency(property.price_per_night)}
                    <span className="text-sm font-normal text-gray-500"> / night</span>
                  </div>
                  <Link
                    to={`/properties/${property.id}`}
                    className="btn btn-sm bg-green-600 hover:bg-green-700 text-white! border-none mt-1"
                  >
                    View
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        {isLoading && (
          <div className="absolute inset-0 z-[1000] flex items-center justify-center bg-base-100/60">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        )}
      </div>
      <SearchResultsPagination hasNext={hasNext} hasPrevious={hasPrevious} />
    </section>
  )
}
