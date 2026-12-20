import type { components } from '@/api/schema'
import type { ListingCategory } from './categories'

export type HalaalStatus = components['schemas']['HalaalStatus']

export type NearbyListing = {
  id: string
  slug: string
  name: string
  category: ListingCategory
  suburb: string | null
  latitude: number
  longitude: number
  distanceMeters: number
  ratingAverage: number
  ratingCount: number
  halaalStatus: HalaalStatus
  certifierShortName: string | null
  likeCount: number
  isOpenNow: boolean | null
}

export type NearbyPage = {
  items: NearbyListing[]
  page: number
  pageSize: number
  totalCount: number
}

export type Coordinates = {
  latitude: number
  longitude: number
}
