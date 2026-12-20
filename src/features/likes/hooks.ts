import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchListingLikes, fetchMyLikedIds, likeListing, unlikeListing } from './api'

export function useListingLikes(slug: string) {
  return useQuery({
    queryKey: ['likes', slug],
    queryFn: () => fetchListingLikes(slug),
  })
}

export function useMyLikedIds() {
  return useQuery({
    queryKey: ['likes', 'mine'],
    queryFn: fetchMyLikedIds,
    retry: false,
  })
}

export function useToggleLike(slug: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (shouldLike: boolean) => (shouldLike ? likeListing(slug) : unlikeListing(slug)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['likes'] })
    },
  })
}
