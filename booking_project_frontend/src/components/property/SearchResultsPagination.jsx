import usePropertySearchFilters from '../../hooks/usePropertySearchFilters'

export default function SearchResultsPagination({ hasNext, hasPrevious }) {
  const { filters, updateFilters } = usePropertySearchFilters()
  const page = filters?.page ?? 1

  return (
    <div className="join flex justify-center mt-6">
      <button
        className="join-item btn"
        disabled={!hasPrevious || page <= 1}
        onClick={() => updateFilters({ page: page - 1 })}
      >
        Previous
      </button>
      <button className="join-item btn pointer-events-none">Page {page}</button>
      <button
        className="join-item btn"
        disabled={!hasNext}
        onClick={() => updateFilters({ page: page + 1 })}
      >
        Next
      </button>
    </div>
  )
}