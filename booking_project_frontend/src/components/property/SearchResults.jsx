import useProperties from '../../hooks/useProperties'
import PropertyCard from './PropertyCard'
import SearchResultsPagination from './SearchResultsPagination'

export default function SearchResults() {
  const { properties, count, isLoading, isError, error, hasNext, hasPrevious } = useProperties()

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (isError) {
    return (
      <div role="alert" className="alert alert-error">
        <span>{error?.message ?? 'Failed to load properties.'}</span>
      </div>
    )
  }

  return (
    <section>
      <p className="mb-4 text-sm opacity-70">{count} properties found</p>
      {properties.length === 0 ? (
        <p className="py-12 text-center">No properties match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
      <SearchResultsPagination hasNext={hasNext} hasPrevious={hasPrevious} />
    </section>
  )
}