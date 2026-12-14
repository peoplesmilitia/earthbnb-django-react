import { Link } from 'react-router-dom'
import DrawerLayout from '../components/layout/DrawerLayout'
import HostStatsSection from '../components/host/HostStatsSection'
import HostPropertyTable from '../components/host/HostPropertyTable'
import SearchResultsPagination from '../components/property/SearchResultsPagination'
import useHostDetails from '../hooks/useHostDetails'
import useHostProperties from '../hooks/useHostProperties'
import usePropertySearchFilters from '../hooks/usePropertySearchFilters'

const STATUS_TABS = [
  { label: 'All', value: '' },
  { label: 'Published', value: 'published' },
  { label: 'Draft', value: 'draft' },
  { label: 'Paused', value: 'paused' },
  { label: 'Archived', value: 'archived' },
]

function HostDetailsPage() {
  const { host, isLoading, isError, error } = useHostDetails()
  const { filters, updateFilters } = usePropertySearchFilters()
  const { hasNext, hasPrevious } = useHostProperties()

  const activeStatus = filters.status || ''

  function handleStatusChange(status) {
    updateFilters({ status, page: 1 })
  }

  const sidebar = (
    <ul className="menu w-full">
      {STATUS_TABS.map((tab) => (
        <li key={tab.label}>
          <button
            className={activeStatus === tab.value ? 'active' : ''}
            onClick={() => handleStatusChange(tab.value)}
          >
            {tab.label}
          </button>
        </li>
      ))}
    </ul>
  )

  if (isLoading) {
    return (
      <div className="flex justify-center my-12">
        <span className="loading loading-spinner loading-lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="alert alert-error m-6">
        <span>
          {error?.message || 'Failed to load host details, try again later'}
        </span>
      </div>
    )
  }

  return (
    <DrawerLayout title="My Listings" sidebar={sidebar}>
      <div className="p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content w-16 rounded-full">
                <span className="text-2xl">{host?.username?.charAt(0).toUpperCase()}</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{host?.username}</h1>
              <p className="text-base-content/60">{host?.email}</p>
            </div>
          </div>

          <Link to="/listings/add" className="btn btn-primary">
            Add New Listing
          </Link>
        </div>

        <HostStatsSection />

        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">Your Properties</h2>
            <HostPropertyTable />
            <SearchResultsPagination hasNext={hasNext} hasPrevious={hasPrevious} />
          </div>
        </div>
      </div>
    </DrawerLayout>
  )
}

export default HostDetailsPage
