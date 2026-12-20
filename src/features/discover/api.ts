import { api } from '@/api/client'
import type { Coordinates, NearbyPage } from './types'
import type { DiscoverFilters } from './filterParams'

export const nearbyPageSize = 20

export async function fetchNearby(
  origin: Coordinates,
  filters: DiscoverFilters,
  page: number,
): Promise<NearbyPage> {
  const { data } = await api.GET('/listings/nearby', {
    params: {
      query: {
        Latitude: origin.latitude,
        Longitude: origin.longitude,
        RadiusKm: filters.radiusKm,
        Category: filters.category ?? undefined,
        IncludeNotCertified: filters.includeNotCertified,
        OpenNow: filters.openNow || undefined,
        Page: page,
        PageSize: nearbyPageSize,
      },
    },
  })

  if (!data) throw new Error('Could not load listings')

  return {
    page: Number(data.page),
    pageSize: Number(data.pageSize),
    totalCount: Number(data.totalCount),
    items: data.items.map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      category: item.category,
      suburb: item.suburb ?? null,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
      distanceMeters: Number(item.distanceMeters),
      ratingAverage: Number(item.ratingAverage),
      ratingCount: Number(item.ratingCount),
      halaalStatus: item.halaalStatus,
      certifierShortName: item.certifierShortName ?? null,
      likeCount: Number(item.likeCount),
      isOpenNow: item.isOpenNow ?? null,
    })),
  }
}
