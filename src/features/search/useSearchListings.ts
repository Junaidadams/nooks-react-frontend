import { useInfiniteQuery } from '@tanstack/react-query'
import { searchListings } from './api'
import type { SearchFilters } from './api'

export function useSearchListings(term: string, filters: SearchFilters) {
  return useInfiniteQuery({
    queryKey: ['listings', 'search', term, filters],
    queryFn: ({ pageParam }) => searchListings(term, filters, pageParam),
    initialPageParam: 1,
    enabled: term.length >= 2,
    getNextPageParam: (last) => (last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined),
  })
}
