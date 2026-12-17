import useHostStats from '../../hooks/useHostStats'
import HostStatsCard from './HostStatsCard'
import formatCurrency from '../../utils/formatCurrency'

function HostStatsSection() {
	const { totalListings, bookingsLast30Days, earningsLast30Days, isLoading, isError, error } = useHostStats()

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
				<span>{error?.message || 'Failed to load your stats. Please try again later.'}
				</span>
			</div>
		)
	}

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <HostStatsCard
        title="Total Listings"
        value={totalListings}
        description="Properties you have listed"
      />
      <HostStatsCard
        title="Bookings"
        value={bookingsLast30Days}
        description="In the last 30 days"
      />
      <HostStatsCard
        title="Earnings"
        value={formatCurrency(earningsLast30Days)}
        description="In the last 30 days"
      />
    </section>

	)
}

export default HostStatsSection
