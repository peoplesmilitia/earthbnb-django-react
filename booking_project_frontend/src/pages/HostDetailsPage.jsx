import { Link } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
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
  const activeTabLabel =
    STATUS_TABS.find((tab) => tab.value === activeStatus)?.label || 'All'

  function handleStatusChange(status) {
    updateFilters({ status, page: 1 })
  }

  const sidebar = (
    <ul className="menu w-full gap-1">
      {STATUS_TABS.map((tab) => {
        const isActive = activeStatus === tab.value
        return (
          <li key={tab.label}>
            <button
              className={
                isActive
                  ? 'bg-emerald-50 text-emerald-700 font-semibold'
                  : 'text-base-content/70 hover:bg-base-200'
              }
              onClick={() => handleStatusChange(tab.value)}
            >
              {tab.label}
            </button>
          </li>
        )
      })}
    </ul>
  )

  if (isLoading) {
    return (
      <MainLayout title="Listings" sidebar={sidebar}>
        <div className="flex justify-center my-12">
          <span className="loading loading-spinner loading-lg text-success" />
        </div>
      </MainLayout>
    )
  }

  if (isError) {
    return (
      <MainLayout title="Listings" sidebar={sidebar}>
        <div className="alert alert-error">
          <span>
            {error?.message || 'Failed to load host details, try again later'}
          </span>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout title="Listings" sidebar={sidebar}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="avatar placeholder">
              <div className="bg-emerald-600 text-white w-14 h-14 rounded-full flex items-center justify-center">
                <span className="text-2xl font-semibold">
                  {host?.username?.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{host?.username}</h1>
              <p className="text-sm text-base-content/60">
                {activeTabLabel} Listings
              </p>
            </div>
          </div>

          <Link
            to="/listings/add"
            className="btn bg-emerald-600 hover:bg-emerald-700 text-white border-none"
          >
            + Add New Listing
          </Link>
        </div>

        <HostStatsSection />

        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body p-0">
            <HostPropertyTable />
          </div>
        </div>

        <SearchResultsPagination hasNext={hasNext} hasPrevious={hasPrevious} />
      </div>
    </MainLayout>
  )
}

export default HostDetailsPage