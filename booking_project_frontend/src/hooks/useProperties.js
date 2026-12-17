import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createProperty, fetchProperties } from '../api/properties'
import usePropertySearchFilters from './usePropertySearchFilters'

export default function useProperties() {
  const { filters } = usePropertySearchFilters()
  const queryClient = useQueryClient()
  const searchFilters = { ...filters, status: '' }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['properties', searchFilters],
    queryFn: () => fetchProperties(searchFilters),
  })

  const submitCreateProperty = useMutation({
    mutationFn: createProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] })
    },
  })

  return {
    properties: data?.results ?? [],
    count: data?.count ?? 0,
    isLoading,
    isError,
    error,
    submitCreateProperty,
    hasNext: Boolean(data?.next),
    hasPrevious: Boolean(data?.previous),
  }
}
