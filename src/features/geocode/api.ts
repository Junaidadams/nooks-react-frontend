import { api } from '@/api/client'
import { ApiError } from '@/api/errors'
import type { components } from '@/api/schema'
import type { GeocodeResult } from './types'

type GeocodeDto = components['schemas']['GeocodeResultDto']

function toResult(dto: GeocodeDto): GeocodeResult {
  return {
    displayName: dto.displayName,
    latitude: Number(dto.latitude),
    longitude: Number(dto.longitude),
    addressLine: dto.addressLine ?? null,
    suburb: dto.suburb ?? null,
    city: dto.city ?? null,
    postcode: dto.postcode ?? null,
  }
}

export async function geocodeSearch(term: string): Promise<GeocodeResult[]> {
  const { data, response } = await api.GET('/geocode/search', { params: { query: { Q: term } } })
  if (!data) throw new ApiError('Address lookup failed', response.status)
  return data.map(toResult)
}

export async function geocodeReverse(latitude: number, longitude: number): Promise<GeocodeResult | null> {
  const { data, response } = await api.GET('/geocode/reverse', {
    params: { query: { Latitude: latitude, Longitude: longitude } },
  })
  if (response.status === 404) return null
  if (!data) throw new ApiError('Reverse lookup failed', response.status)
  return toResult(data)
}
