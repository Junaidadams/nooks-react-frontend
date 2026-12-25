import { api } from '@/api/client'
import { ApiError } from '@/api/errors'
import { toSearchListing } from '@/features/search/api'
import type { SearchPage } from '@/features/search/api'

export type ListingLikes = {
  likeCount: number
  likers: string[]
}

export async function fetchListingLikes(slug: string): Promise<ListingLikes> {
  const { data, response } = await api.GET('/listings/{slug}/likes', { params: { path: { slug } } })

  if (!data) throw new ApiError('Could not load likes', response.status)

  return { likeCount: Number(data.likeCount), likers: data.likers }
}

export async function fetchMyLikedIds(): Promise<string[] | null> {
  const { data, response } = await api.GET('/me/likes/ids')

  if (response.status === 401) return null
  if (!data) throw new ApiError('Could not load your likes', response.status)

  return data
}

export async function likeListing(slug: string) {
  const { response } = await api.POST('/listings/{slug}/like', { params: { path: { slug } } })
  if (!response.ok) throw new ApiError('Could not like this place', response.status)
}

export async function unlikeListing(slug: string) {
  const { response } = await api.DELETE('/listings/{slug}/like', { params: { path: { slug } } })
  if (!response.ok) throw new ApiError('Could not remove your like', response.status)
}

export async function fetchMyLikes(page: number): Promise<SearchPage> {
  const { data, response } = await api.GET('/me/likes', {
    params: { query: { Page: page, PageSize: 20 } },
  })

  if (!data) throw new ApiError('Could not load your likes', response.status)

  return {
    page: Number(data.page),
    pageSize: Number(data.pageSize),
    totalCount: Number(data.totalCount),
    items: data.items.map(toSearchListing),
  }
}

export async function fetchLikeSettings(): Promise<{ isAnonymous: boolean }> {
  const { data, response } = await api.GET('/me/likes/settings')

  if (!data) throw new ApiError('Could not load your settings', response.status)

  return { isAnonymous: data.isAnonymous }
}

export async function updateLikeSettings(isAnonymous: boolean) {
  const { response } = await api.PUT('/me/likes/settings', { body: { isAnonymous } })
  if (!response.ok) throw new ApiError('Could not save your settings', response.status)
}
