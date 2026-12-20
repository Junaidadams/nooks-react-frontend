import { useQuery } from '@tanstack/react-query'
import { ApiError } from '@/api/errors'
import { fetchListing } from './api'

export function useListing(slug: string) {
  return useQuery({
    queryKey: ['listing', slug],
    queryFn: () => fetchListing(slug),
    retry: (failureCount, error) => !(error instanceof ApiError && error.status === 404) && failureCount < 1,
  })
}
