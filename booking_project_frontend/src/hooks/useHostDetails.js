import { useQuery } from '@tanstack/react-query'
import { fetchHostDetails } from '../api/hosts'

export default function useHostDetails() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['host-details'],
    queryFn: fetchHostDetails,
  })

  return {
    host: data,
    isLoading,
    isError,
    error,
  }
}