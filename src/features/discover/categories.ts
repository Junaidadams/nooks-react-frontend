import type { components } from '@/api/schema'

export type ListingCategory = components['schemas']['ListingCategory']

export const categoryLabels: Record<ListingCategory, string> = {
  Restaurant: 'Restaurant',
  Takeaway: 'Takeaway',
  Cafe: 'Café',
  Bakery: 'Bakery',
  Dessert: 'Dessert',
  Deli: 'Deli',
  FastFood: 'Fast food',
}

export const listingCategories = Object.keys(categoryLabels) as ListingCategory[]
