import { useQuery } from '@tanstack/react-query'
import { fetchHostProperties } from '../api/hosts'
import usePropertySearchFilters from './usePropertySearchFilters'

export default function useHostProperties(status) {
  const { filters } = usePropertySearchFilters()
  const page = filters?.page ?? 1
  const activeStatus = status ?? filters?.status

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['host-properties', page, activeStatus],
    queryFn: () => fetchHostProperties(page, activeStatus),
  })

  return {
    properties: data?.results ?? [],
    count: data?.count ?? 0,
    hasNext: Boolean(data?.next),
    hasPrevious: Boolean(data?.previous),
    isLoading,
    isError,
    error,
  }
}