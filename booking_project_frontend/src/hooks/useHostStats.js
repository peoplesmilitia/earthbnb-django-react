import { useQuery } from '@tanstack/react-query'
import { fetchHostStats } from '../api/hosts'

export default function useHostStats() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['host-stats'],
    queryFn: fetchHostStats,
  })

  return {
    totalListings: data?.total_listings ?? 0,
    bookingsLast30Days: data?.bookings_last_30_days ?? 0,
    earningsLast30Days: data?.earnings_last_30_days ?? 0,
    isLoading,
    isError,
    error,
  }
}