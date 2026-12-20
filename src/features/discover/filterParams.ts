import { listingCategories } from './categories'
import type { ListingCategory } from './categories'

export const radiusOptions = [1, 2, 5, 10, 20] as const

export type DiscoverFilters = {
  category: ListingCategory | null
  includeNotCertified: boolean
  openNow: boolean
  radiusKm: number
}

export const defaultRadiusKm = 5

export function parseFilters(params: URLSearchParams): DiscoverFilters {
  const category = params.get('category')
  const radius = Number(params.get('radius'))

  return {
    category: listingCategories.find((value) => value === category) ?? null,
    includeNotCertified: params.get('notCertified') === '1',
    openNow: params.get('openNow') === '1',
    radiusKm: radiusOptions.find((value) => value === radius) ?? defaultRadiusKm,
  }
}

export function serializeFilters(filters: DiscoverFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.category) params.set('category', filters.category)
  if (filters.includeNotCertified) params.set('notCertified', '1')
  if (filters.openNow) params.set('openNow', '1')
  if (filters.radiusKm !== defaultRadiusKm) params.set('radius', String(filters.radiusKm))
  return params
}
