import { api } from '@/api/client'
import { ApiError } from '@/api/errors'
import type { Listing } from './types'

export async function fetchListing(slug: string): Promise<Listing> {
  const { data, response } = await api.GET('/listings/{slug}', { params: { path: { slug } } })

  if (!data) throw new ApiError('Could not load listing', response.status)

  return {
    id: data.id,
    slug: data.slug,
    name: data.name,
    description: data.description ?? null,
    category: data.category,
    addressLine: data.addressLine ?? null,
    suburb: data.suburb ?? null,
    latitude: Number(data.latitude),
    longitude: Number(data.longitude),
    phone: data.phone ?? null,
    email: data.email ?? null,
    website: data.website ?? null,
    halaalStatus: data.halaalStatus,
    certifierName: data.certifierName ?? null,
    certifierShortName: data.certifierShortName ?? null,
    certificateExpiresOn: data.certificateExpiresOn ?? null,
    halaalNote: data.halaalNote ?? null,
    lastVerifiedAt: data.lastVerifiedAt ?? null,
    ratingAverage: Number(data.ratingAverage),
    ratingCount: Number(data.ratingCount),
    likeCount: Number(data.likeCount),
    isOpenNow: data.isOpenNow ?? null,
    openingPeriods: data.openingPeriods.map((period) => ({
      day: period.day,
      opensAt: period.opensAt,
      closesAt: period.closesAt,
    })),
  }
}
