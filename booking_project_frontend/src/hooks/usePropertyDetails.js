import { useQuery } from '@tanstack/react-query'
import { fetchPropertyDetails } from '../api/properties'

export default function usePropertyDetails(id) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['properties', id],
    queryFn: () => fetchPropertyDetails(id),
    enabled: Boolean(id),
  })

  return {
    property: data,
    isLoading,
    isError,
    error,
  }
}
