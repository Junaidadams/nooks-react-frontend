import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchNearby } from './api'
import type { DiscoverFilters } from './filterParams'
import type { Coordinates } from './types'

export function useNearbyListings(origin: Coordinates, filters: DiscoverFilters) {
  const latitude = Number(origin.latitude.toFixed(4))
  const longitude = Number(origin.longitude.toFixed(4))

  return useInfiniteQuery({
    queryKey: ['listings', 'nearby', latitude, longitude, filters],
    queryFn: ({ pageParam }) => fetchNearby({ latitude, longitude }, filters, pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined),
  })
}
