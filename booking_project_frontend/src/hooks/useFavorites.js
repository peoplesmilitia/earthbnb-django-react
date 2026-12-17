import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addFavorite, fetchFavorites, removeFavorite } from '../api/favorites'
import useAuth from './useAuth'
import useNotification from './useNotification'

export default function useFavorites() {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const { showNotification } = useNotification()

  const favoritesQuery = useQuery({
    queryKey: ['favorites'],
    queryFn: fetchFavorites,
    enabled: Boolean(user),
  })

  const addMutation = useMutation({
    mutationFn: addFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: (err) => {
      showNotification(err.message || 'Failed to add favorite.', 'error')
    },
  })

  const removeMutation = useMutation({
    mutationFn: removeFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: (err) => {
      showNotification(err.message || 'Failed to remove favorite.', 'error')
    },
  })

  const favorites = Array.isArray(favoritesQuery.data)
    ? favoritesQuery.data
    : favoritesQuery.data?.results ?? []

  function getFavoriteForProperty(propertyId) {
    return favorites.find((fav) => fav.property === propertyId)
  }

  function isFavorited(propertyId) {
    return Boolean(getFavoriteForProperty(propertyId))
  }

  return {
    favorites,
    isLoading: favoritesQuery.isLoading,
    isError: favoritesQuery.isError,
    error: favoritesQuery.error,
    addFavorite: addMutation.mutate,
    removeFavorite: removeMutation.mutate,
    isMutating: addMutation.isPending || removeMutation.isPending,
    getFavoriteForProperty,
    isFavorited,
  }
}