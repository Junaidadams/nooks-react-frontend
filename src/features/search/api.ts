import { api } from '@/api/client'
import { ApiError } from '@/api/errors'
import type { components } from '@/api/schema'
import type { ListingCategory } from '@/features/discover/categories'
import type { HalaalStatus } from '@/features/discover/types'

export const searchPageSize = 20

export type SearchListing = {
  id: string
  slug: string
  name: string
  category: ListingCategory
  suburb: string | null
  ratingAverage: number
  ratingCount: number
  halaalStatus: HalaalStatus
  certifierShortName: string | null
  likeCount: number
}

export type SearchPage = {
  items: SearchListing[]
  page: number
  pageSize: number
  totalCount: number
}

export type SearchFilters = {
  category: ListingCategory | null
  includeNotCertified: boolean
}

type ListingShortDto = components['schemas']['ListingShortDto']

export function toSearchListing(item: ListingShortDto): SearchListing {
  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    category: item.category,
    suburb: item.suburb ?? null,
    ratingAverage: Number(item.ratingAverage),
    ratingCount: Number(item.ratingCount),
    halaalStatus: item.halaalStatus,
    certifierShortName: item.certifierShortName ?? null,
    likeCount: Number(item.likeCount),
  }
}

export async function searchListings(term: string, filters: SearchFilters, page: number): Promise<SearchPage> {
  const { data, response } = await api.GET('/listings/search', {
    params: {
      query: {
        Q: term,
        Category: filters.category ?? undefined,
        IncludeNotCertified: filters.includeNotCertified,
        Page: page,
        PageSize: searchPageSize,
      },
    },
  })

  if (!data) throw new ApiError('Search failed', response.status)

  return {
    page: Number(data.page),
    pageSize: Number(data.pageSize),
    totalCount: Number(data.totalCount),
    items: data.items.map(toSearchListing),
  }
}
