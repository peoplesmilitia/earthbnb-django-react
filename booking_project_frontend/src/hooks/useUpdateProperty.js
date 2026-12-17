import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProperty } from '../api/properties'

export default function useUpdateProperty() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }) => updateProperty(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] })
      queryClient.invalidateQueries({ queryKey: ['host-properties'] })
    },
  })
}
