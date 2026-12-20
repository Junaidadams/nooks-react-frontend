import type { components } from '@/api/schema'
import type { ListingCategory } from '@/features/discover/categories'
import type { HalaalStatus } from '@/features/discover/types'

export type DayName = components['schemas']['DayOfWeek']

export type OpeningPeriod = {
  day: DayName
  opensAt: string
  closesAt: string
}

export type Listing = {
  id: string
  slug: string
  name: string
  description: string | null
  category: ListingCategory
  addressLine: string | null
  suburb: string | null
  latitude: number
  longitude: number
  phone: string | null
  email: string | null
  website: string | null
  halaalStatus: HalaalStatus
  certifierName: string | null
  certifierShortName: string | null
  certificateExpiresOn: string | null
  halaalNote: string | null
  lastVerifiedAt: string | null
  ratingAverage: number
  ratingCount: number
  likeCount: number
  isOpenNow: boolean | null
  openingPeriods: OpeningPeriod[]
}
