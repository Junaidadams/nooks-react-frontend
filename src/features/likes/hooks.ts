import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  fetchLikeSettings,
  fetchListingLikes,
  fetchMyLikedIds,
  fetchMyLikes,
  likeListing,
  unlikeListing,
  updateLikeSettings,
} from './api'

export function useListingLikes(slug: string) {
  return useQuery({
    queryKey: ['likes', 'listing', slug],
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
      queryClient.invalidateQueries({ queryKey: ['listings'] })
      queryClient.invalidateQueries({ queryKey: ['listing'] })
    },
  })
}

export function useMyLikes() {
  return useInfiniteQuery({
    queryKey: ['likes', 'mine', 'list'],
    queryFn: ({ pageParam }) => fetchMyLikes(pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined),
  })
}

export function useLikeSettings() {
  return useQuery({
    queryKey: ['likes', 'settings'],
    queryFn: fetchLikeSettings,
  })
}

export function useUpdateLikeSettings() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateLikeSettings,
    onSuccess: (_result, isAnonymous) => {
      queryClient.setQueryData(['likes', 'settings'], { isAnonymous })
      queryClient.invalidateQueries({ queryKey: ['likes', 'listing'] })
    },
  })
}
